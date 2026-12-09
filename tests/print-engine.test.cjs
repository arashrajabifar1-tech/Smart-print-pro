const test=require('node:test'),assert=require('node:assert/strict');require('../www/print-engine.js');const e=globalThis.SPPPrintEngine;
test('recognizes ML-1610 only from model evidence',()=>{const r=e.assessDevice({productName:'ML-1610',manufacturerName:'Samsung',vendorId:1256,deviceName:'usb1',permissionGranted:true,interfaces:[{class:7,endpoints:[{direction:'out',type:2}]}]});assert.equal(r.profileId,'samsung-ml1610');assert.equal(r.confidence,'high');assert.equal(r.readyForDirectPrint,false)});
test('does not claim driver certainty from printer class alone',()=>{const r=e.assessDevice({deviceName:'usb1',interfaces:[{class:7}]});assert.equal(r.profileId,null);assert.equal(r.confidence,'low')});
test('unknown USB device warns about permission',()=>{const r=e.assessDevice({deviceName:'usb1',permissionGranted:false});assert.equal(r.permissionRequired,true);assert.ok(r.warnings.length)});
test('job defaults are valid',()=>assert.equal(e.validateJob().valid,true));
test('rejects invalid paper, copies and dpi',()=>{const r=e.validateJob({paper:'B0',copies:100,dpi:333});assert.equal(r.valid,false);assert.deepEqual(r.errors,['paper','copies','dpi'])});
test('accepts common paper sizes and orientations',()=>{for(const paper of Object.keys(e.PAPERS))assert.equal(e.validateJob({paper,orientation:'landscape'}).valid,true)});
test('warns for duplex and color capability',()=>{const r=e.validateJob({duplex:'long-edge',colorMode:'color'});assert.equal(r.warnings.length,2)});
test('raster estimate is predictable for A4 at 300 dpi',()=>{const r=e.estimateRasterBytes(210,297,300);assert.equal(r.widthPx,2481);assert.equal(r.heightPx,3508)});
test('band planner respects memory budget',()=>{const r=e.planRasterBands(2481,3508,1,1024*1024);assert.ok(r.peakBytes<=1024*1024);assert.ok(r.bandCount>1)});
test('band planner handles very wide rows',()=>{const r=e.planRasterBands(200000,10,4,1024);assert.equal(r.rowsPerBand,1);assert.equal(r.peakBytes,800000)});
test('mono profile downgrades color without lying',()=>{const p=e.PROFILES[0],r=e.compatibleOptions(p,{colorMode:'color',dpi:1200});assert.equal(r.options.colorMode,'grayscale');assert.equal(r.options.dpi,600);assert.equal(r.warnings.length,2)});
test('does not mutate requested job',()=>{const j={paper:'A4',copies:2};e.validateJob(j);assert.deepEqual(j,{paper:'A4',copies:2})});

test('rejects invalid raster dimensions instead of producing misleading estimates',()=>{assert.throws(()=>e.estimateRasterBytes(-1,297,300),RangeError);assert.throws(()=>e.estimateRasterBytes(210,297,300,0),RangeError)});
test('reports when one raster row exceeds the memory budget',()=>{const r=e.planRasterBands(200000,10,4,1024);assert.equal(r.budgetExceeded,true);assert.equal(r.peakBytes,800000);assert.equal(r.rowsPerBand,1)});
test('rejects invalid raster band budgets',()=>{assert.throws(()=>e.planRasterBands(100,100,1,0),RangeError);assert.throws(()=>e.planRasterBands(100,100,5,1024),RangeError)});

test('queue records start queued and are immutable',()=>{const q=e.createQueueEntry({id:'q1',name:'Photo print',createdAt:10});assert.equal(q.state,'queued');assert.equal(q.createdAt,10);assert.ok(Object.isFrozen(q))});
test('queue accepts handoff and records timestamp',()=>{const q=e.transitionQueueEntry(e.createQueueEntry({createdAt:1}),'handed-off',null,2);assert.equal(q.state,'handed-off');assert.equal(q.updatedAt,2)});
test('queue rejects impossible transitions and allows retry after failure',()=>{const q=e.createQueueEntry({createdAt:1});assert.throws(()=>e.transitionQueueEntry(q,'handed-off','',2)===null?null: e.transitionQueueEntry(e.transitionQueueEntry(q,'handed-off',null,2),'queued',null,3),/Invalid print queue transition/);const failed=e.transitionQueueEntry(q,'failed','USB permission missing',2);const retry=e.transitionQueueEntry(failed,'queued',null,3);assert.equal(retry.attempt,1);assert.equal(retry.state,'queued');assert.equal(retry.error,null)});
test('ML-1610 name alone is not enough for high USB identity confidence',()=>{const r=e.assessDevice({productName:'ML-1610',manufacturerName:'Samsung',vendorId:9999,deviceName:'usb1',permissionGranted:true});assert.equal(r.confidence,'medium')});

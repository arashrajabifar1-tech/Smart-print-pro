const test=require('node:test'),assert=require('node:assert/strict');require('../www/print-core.js');const c=globalThis.SPPPrintCore;
test('reorder moves item without mutating source',()=>{const a=['a','b','c'];assert.deepEqual(c.reorder(a,0,2),['b','c','a']);assert.deepEqual(a,['a','b','c'])});
test('invalid reorder is safe',()=>assert.deepEqual(c.reorder(['a'],3,0),['a']));
test('page count rounds up and handles empty input',()=>{assert.equal(c.pageCount(10,4),3);assert.equal(c.pageCount(0,4),0)});
test('grid columns remain positive',()=>{assert.equal(c.gridColumns(1),1);assert.equal(c.gridColumns(9),3)});

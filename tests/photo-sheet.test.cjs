const test=require('node:test');
const assert=require('node:assert/strict');
require('../www/photo-sheet.js');
const photo=globalThis.SPPPhotoSheet;

function fakeJpeg(seed){
  return Uint8Array.from([0xff,0xd8,0xff,0xdb,seed&255,0xff,0xd9]);
}
function text(bytes){return new TextDecoder('latin1').decode(bytes)}

test('photo pages split into stable batches without mutating source order',()=>{
  const items=Array.from({length:10},(_,i)=>({id:i}));
  const pages=photo.paginate(items,4);
  assert.deepEqual(pages.map(p=>p.items.map(x=>x.id)),[[0,1,2,3],[4,5,6,7],[8,9]]);
  assert.deepEqual(pages.map(p=>[p.columns,p.rows]),[[2,2],[2,2],[2,1]]);
  assert.deepEqual(items.map(x=>x.id),[0,1,2,3,4,5,6,7,8,9]);
});

test('layout choices are bounded and unsupported choices fall back safely',()=>{
  assert.deepEqual(photo.PAGE_LAYOUTS,[1,2,4,6,9]);
  assert.equal(photo.normalizeLayout(6),6);
  assert.equal(photo.normalizeLayout(100),4);
  assert.equal(photo.columnsFor(9),3);
  assert.equal(photo.columnsFor(6),2);
  assert.equal(photo.paginate([],4).length,0);
});

test('image input caps protect mobile memory and reject invalid items',()=>{
  assert.throws(()=>photo.paginate(new Array(photo.MAX_IMAGES+1).fill({}),4),/too-many-images/);
  assert.throws(()=>photo.paginate([{},null],4),/invalid-image-item/);
  assert.throws(()=>photo.paginate({},4),/array/);
});

test('PDF builder creates a one-page PDF with an embedded JPEG stream',()=>{
  const pdf=photo.buildPdfFromJpegs([{jpegBytes:fakeJpeg(7),width:1200,height:1600}],{pageWidthPt:595.28,pageHeightPt:841.89});
  const source=text(pdf);
  assert.ok(source.startsWith('%PDF-1.4'));
  assert.ok(source.includes('/Count 1'));
  assert.ok(source.includes('/Subtype /Image'));
  assert.ok(source.includes('/Filter /DCTDecode'));
  assert.ok(source.includes('/MediaBox [0 0 595.28 841.89]'));
  assert.ok(source.endsWith('%%EOF'));
});

test('PDF builder preserves all pages and builds byte-accurate cross-reference offsets',()=>{
  const pdf=photo.buildPdfFromJpegs([
    {jpegBytes:fakeJpeg(1),width:600,height:800},
    {jpegBytes:fakeJpeg(2),width:600,height:800},
    {jpegBytes:fakeJpeg(3),width:600,height:800}
  ],{pageWidthPt:612,pageHeightPt:792});
  const source=text(pdf);
  assert.ok(source.includes('/Count 3'));
  assert.equal(source.split('/Type /Page ').length-1,3);
  const marker='startxref\n';
  const markerAt=source.lastIndexOf(marker);
  assert.ok(markerAt>=0);
  const start=Number(source.slice(markerAt+marker.length).split('\n')[0]);
  assert.equal(source.slice(start,start+7),'xref\n0 1');
  const rows=source.slice(start).split('\n');
  for(let id=1;id<=11;id++){
    const entry=rows[2+id];
    const offset=Number(entry.slice(0,10));
    assert.ok(source.slice(offset).startsWith(id+' 0 obj'));
  }
});

test('PDF builder rejects invalid JPEGs, page sizes and page counts',()=>{
  assert.throws(()=>photo.buildPdfFromJpegs([{jpegBytes:new Uint8Array([1,2,3,4]),width:10,height:10}],{pageWidthPt:595,pageHeightPt:842}),/invalid-jpeg/);
  assert.throws(()=>photo.buildPdfFromJpegs([{jpegBytes:fakeJpeg(1),width:0,height:10}],{pageWidthPt:595,pageHeightPt:842}),/invalid-image-width/);
  assert.throws(()=>photo.buildPdfFromJpegs([], {pageWidthPt:595,pageHeightPt:842}),/invalid-page-count/);
  assert.throws(()=>photo.buildPdfFromJpegs([{jpegBytes:fakeJpeg(1),width:10,height:10}],{pageWidthPt:0,pageHeightPt:842}),/invalid-page-width/);
});

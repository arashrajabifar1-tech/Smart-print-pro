(function(root){
  'use strict';

  const PAGE_LAYOUTS=Object.freeze([1,2,4,6,9]);
  const MAX_IMAGES=36;
  const MAX_PDF_BYTES=30*1024*1024;

  function normalizeLayout(value){
    const n=Number(value);
    return PAGE_LAYOUTS.includes(n)?n:4;
  }

  function columnsFor(layout){
    const n=normalizeLayout(layout);
    return n===1?1:n===9?3:2;
  }

  function paginate(items,layout){
    if(!Array.isArray(items))throw new TypeError('images-must-be-array');
    if(items.length>MAX_IMAGES)throw new RangeError('too-many-images');
    if(items.some(item=>!item))throw new TypeError('invalid-image-item');
    const perPage=normalizeLayout(layout);
    const columns=columnsFor(perPage);
    const pages=[];
    for(let offset=0;offset<items.length;offset+=perPage){
      const pageItems=items.slice(offset,offset+perPage);
      pages.push(Object.freeze({
        index:pages.length,
        items:pageItems,
        columns,
        rows:Math.ceil(pageItems.length/columns)
      }));
    }
    return pages;
  }

  function toBytes(value){
    if(value instanceof Uint8Array)return value;
    if(value instanceof ArrayBuffer)return new Uint8Array(value);
    if(ArrayBuffer.isView(value))return new Uint8Array(value.buffer,value.byteOffset,value.byteLength);
    throw new TypeError('jpeg-bytes-required');
  }

  function ascii(value){
    const s=String(value);
    const out=new Uint8Array(s.length);
    for(let i=0;i<s.length;i++){
      const code=s.charCodeAt(i);
      if(code>0x7f)throw new Error('pdf-ascii-only');
      out[i]=code;
    }
    return out;
  }

  function concat(chunks){
    const size=chunks.reduce((sum,chunk)=>sum+chunk.length,0);
    const out=new Uint8Array(size);
    let offset=0;
    for(const chunk of chunks){out.set(chunk,offset);offset+=chunk.length}
    return out;
  }

  function finiteRange(value,min,max,label){
    const n=Number(value);
    if(!Number.isFinite(n)||n<min||n>max)throw new RangeError('invalid-'+label);
    return n;
  }

  function buildPdfFromJpegs(pages,options){
    if(!Array.isArray(pages)||pages.length<1||pages.length>MAX_IMAGES)throw new RangeError('invalid-page-count');
    const opts=options||{};
    const widthPt=finiteRange(opts.pageWidthPt,72,3000,'page-width');
    const heightPt=finiteRange(opts.pageHeightPt,72,3000,'page-height');
    const objects=[];
    objects[1]=ascii('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    const pageIds=pages.map((_,i)=>3+i*3);
    objects[2]=ascii('2 0 obj\n<< /Type /Pages /Count '+pages.length+' /Kids ['+pageIds.map(id=>id+' 0 R').join(' ')+'] >>\nendobj\n');

    pages.forEach((page,index)=>{
      const jpeg=toBytes(page&&page.jpegBytes);
      const width=finiteRange(page&&page.width,1,20000,'image-width');
      const height=finiteRange(page&&page.height,1,20000,'image-height');
      if(jpeg.length<4||jpeg[0]!==0xff||jpeg[1]!==0xd8||jpeg[jpeg.length-2]!==0xff||jpeg[jpeg.length-1]!==0xd9)throw new Error('invalid-jpeg');
      const pageId=3+index*3,imageId=pageId+1,contentId=pageId+2;
      const w=widthPt.toFixed(2),h=heightPt.toFixed(2);
      objects[pageId]=ascii(pageId+' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /Im0 '+imageId+' 0 R >> >> /Contents '+contentId+' 0 R >>\nendobj\n');
      const imageHead=ascii(imageId+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n');
      objects[imageId]=concat([imageHead,jpeg,ascii('\nendstream\nendobj\n')]);
      const stream=ascii('q\n'+w+' 0 0 '+h+' 0 0 cm\n/Im0 Do\nQ\n');
      objects[contentId]=concat([
        ascii(contentId+' 0 obj\n<< /Length '+stream.length+' >>\nstream\n'),
        stream,
        ascii('endstream\nendobj\n')
      ]);
    });

    const maxId=objects.length-1;
    const chunks=[new Uint8Array([0x25,0x50,0x44,0x46,0x2d,0x31,0x2e,0x34,0x0a,0x25,0xe2,0xe3,0xcf,0xd3,0x0a])];
    const offsets=new Array(maxId+1).fill(0);
    let length=chunks[0].length;
    for(let id=1;id<=maxId;id++){
      const object=objects[id];
      if(!(object instanceof Uint8Array))throw new Error('missing-pdf-object');
      offsets[id]=length;
      chunks.push(object);
      length+=object.length;
    }
    const xrefOffset=length;
    let xref='xref\n0 '+(maxId+1)+'\n0000000000 65535 f \n';
    for(let id=1;id<=maxId;id++)xref+=String(offsets[id]).padStart(10,'0')+' 00000 n \n';
    chunks.push(ascii(xref+'trailer\n<< /Size '+(maxId+1)+' /Root 1 0 R >>\nstartxref\n'+xrefOffset+'\n%%EOF'));
    const result=concat(chunks);
    if(result.length>MAX_PDF_BYTES)throw new RangeError('photo-pdf-too-large');
    return result;
  }

  root.SPPPhotoSheet=Object.freeze({
    PAGE_LAYOUTS,MAX_IMAGES,MAX_PDF_BYTES,
    normalizeLayout,columnsFor,paginate,buildPdfFromJpegs
  });
})(typeof globalThis!=='undefined'?globalThis:this);

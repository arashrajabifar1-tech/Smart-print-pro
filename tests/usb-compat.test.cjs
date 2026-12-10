const test=require('node:test');
const assert=require('node:assert/strict');
require('../www/printer-compat.js');
const compat=globalThis.SPPPrinterCompat;

test('Samsung ML-1610 exact USB identifier is safely mapped to SPL2',()=>{
  const r=compat.classifyUsb({vendorId:0x04e8,productId:0x3268,printerInterface:true});
  assert.equal(r.model,'Samsung ML-1610');assert.equal(r.protocolHint,'Samsung SPL2');assert.equal(r.escPosCompatible,false);assert.equal(r.directUsbSupported,false);assert.equal(r.confidence,100);
});

test('known USB manufacturers are identified without inventing exact model',()=>{
  for(const [id,name] of [[0x03f0,'HP'],[0x040a,'Kodak'],[0x043d,'Lexmark'],[0x0482,'Kyocera'],[0x04a5,'BenQ'],[0x04a9,'Canon'],[0x04b8,'Epson'],[0x04c8,'Konica'],[0x04f9,'Brother'],[0x0550,'Fuji Xerox'],[0x05ca,'Ricoh']]){
    const r=compat.classifyUsb({vendorId:id,productId:1,printerInterface:true});assert.equal(r.manufacturer,name);assert.equal(r.model,'');assert.equal(r.compatibility,'protocol-unverified');
  }
});

test('unknown USB printers are never auto-labeled ESC/POS',()=>{
  const r=compat.classifyUsb({vendorId:0x1234,productId:0x5678,printerInterface:true});assert.equal(r.escPosCompatible,null);assert.equal(r.directUsbSupported,false);
});

test('YHK Classic SPP name remains an experimental candidate',()=>{
  for(const name of ['YHK-061F','YHK 061F','YHK_AB12']){const r=compat.classifyBluetooth({name});assert.equal(r.driverFamily,'yhk-spp-candidate');assert.equal(r.compatibility,'transport-candidate');}
});

test('generic printer-like Bluetooth name does not claim a protocol',()=>{
  const r=compat.classifyBluetooth({name:'Thermal Printer 58mm'});assert.equal(r.driverFamily,'bluetooth-profile-unknown');assert.equal(r.compatibility,'transport-unverified');
});

test('IPP identity and advertised document formats are detected',()=>{
  const r=compat.classifyNetwork('HP OfficeJet Pro 9020 Series',['application/pdf','image/jpeg']);assert.equal(r.manufacturer,'HP');assert.equal(r.formats.pdf,true);assert.equal(r.formats.jpeg,true);assert.equal(r.compatibility,'ipp-capability-probed');
});

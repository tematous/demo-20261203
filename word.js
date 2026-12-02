/* Minimal uncompressed OOXML package. No dependency, network or server upload.
   Export the confirmed snapshot, not a fixed asset or an HTML file renamed .docx. */
function makeWord(lines) {
  const enc=new TextEncoder();
  const xml=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const files={
    '[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
    '_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
    'word/document.xml':'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+lines.flatMap(([label,content])=>content.split(/\r?\n/).map((s,i)=>'<w:p>'+(!i&&label?'<w:r><w:rPr><w:b/></w:rPr><w:t>'+xml(label)+'：</w:t></w:r>':'')+'<w:r><w:t xml:space="preserve">'+xml(s)+'</w:t></w:r></w:p>')).join('')+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:bottom="1440" w:left="1440" w:right="1440"/></w:sectPr></w:body></w:document>'
  };
  const header=(size,entries)=>{const b=new Uint8Array(size),v=new DataView(b.buffer);for(const [pos,val,long] of entries)v[long?'setUint32':'setUint16'](pos,val,true);return b};
  const local=[],central=[];let offset=0;
  for(const [path,value] of Object.entries(files)){
    const name=enc.encode(path),data=enc.encode('<?xml version="1.0" encoding="UTF-8"?>'+value);let crc=-1;
    for(const byte of data){crc^=byte;for(let i=0;i<8;i++)crc=crc>>>1^(crc&1?0xedb88320:0)}crc=(crc^-1)>>>0;
    local.push(header(30,[[0,0x04034b50,1],[4,20],[12,33],[14,crc,1],[18,data.length,1],[22,data.length,1],[26,name.length]]),name,data);
    central.push(header(46,[[0,0x02014b50,1],[4,20],[6,20],[14,33],[16,crc,1],[20,data.length,1],[24,data.length,1],[28,name.length],[42,offset,1]]),name);
    offset+=30+name.length+data.length;
  }
  const end=header(22,[[0,0x06054b50,1],[8,3],[10,3],[12,central.reduce((n,x)=>n+x.length,0),1],[16,offset,1]]);
  return new Blob([...local,...central,end],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}

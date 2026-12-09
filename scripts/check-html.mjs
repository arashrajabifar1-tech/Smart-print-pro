import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../www/index.html',import.meta.url),'utf8');
if(!html.includes('app-version\" content=\"1.6.0\"')) throw new Error('Expected app version 1.6.0');
const scripts=[...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)].map(x=>x[1]).filter(x=>x.trim());
if(scripts.length<2) throw new Error('Expected inline bootstrap and application scripts');
for(let i=0;i<scripts.length;i++) new vm.Script(scripts[i],{filename:'inline-'+(i+1)+'.js'});
for(const id of ['view-home','view-studio','view-assistant','view-queue','view-printers','view-settings','fileInput','previewStage']) if(!html.includes('id=\"'+id+'\"')) throw new Error('Missing required UI element: '+id);
console.log('HTML v1.6.0: inline JavaScript syntax and core UI checks passed.');

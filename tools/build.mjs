import {mkdir,cp,readFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const name of ['index.html','app.js','styles.css','engine.js','storage.js','sw.js','data','assets','vendor','exports','kinshicho','ginza'])await cp(name,'dist/'+name,{recursive:true});
JSON.parse(await readFile('kinshicho/manifest.json','utf8'));JSON.parse(await readFile('ginza/manifest.json','utf8'));
console.log('Static build ready: dist/ (two independent app entries)');

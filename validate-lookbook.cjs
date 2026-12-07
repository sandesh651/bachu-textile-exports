const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=fs.existsSync('docs/index.html')?'docs':'dist';
for(const file of ['colourways-data.js','lookbook-app.js','cloth.js'])new vm.Script(fs.readFileSync(path.join(root,file),'utf8'),{filename:file});
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'colourways-data.js'),'utf8'),ctx);const {colourways,sourcePalette}=ctx.window;
const expected={ivory:1,floral:5,eyelet:4,zigzag:4,check:4},palettes={ivory:1,floral:5,eyelet:10,zigzag:15,check:10};
if(colourways.length!==18||new Set(colourways.map(x=>x.id)).size!==18)throw Error('Expected 18 distinct model looks');
const assets=new Set(colourways.map(x=>x.model));
for(const [family,count] of Object.entries(expected)){
 if(colourways.filter(x=>x.family===family).length!==count)throw Error('Missing model coverage: '+family);
 if(sourcePalette.filter(x=>x.family===family).length!==palettes[family])throw Error('Source palette coverage changed: '+family);
 assets.add('assets/lookbook/use-'+family+'.jpg');
}
for(const item of sourcePalette)assets.add('assets/'+item.source);
for(const ref of ['assets/check-presentation.jpg','assets/blue-floral-product.jpg','assets/lookbook/zigzag-bedding.jpg'])assets.add(ref);
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){const ref=match[1];if(!ref.startsWith('#')&&!ref.startsWith('http'))assets.add(ref)}
for(const ref of assets)if(!fs.existsSync(path.join(root,ref)))throw Error('Missing asset: '+ref);
const ids=[...html.matchAll(/id="([^"]+)"/g)].map(x=>x[1]);if(ids.length!==new Set(ids).size)throw Error('Duplicate HTML ids');
console.log('Coverage passed: 5 fabric families, 18 model looks, 6 other-use concepts, 41 source colourways and '+assets.size+' asset references.');
async function checkLive(base){const urls=[...assets];let next=0,checked=0;async function worker(){for(;;){const i=next++;if(i>=urls.length)return;const ref=urls[i],url=new URL(ref,base.endsWith('/')?base:base+'/');const response=await fetch(url,{signal:AbortSignal.timeout(30000),cache:'no-store'});if(!response.ok)throw Error(response.status+' '+url);const remote=Buffer.from(await response.arrayBuffer()),local=fs.readFileSync(path.join(root,ref));const hash=b=>crypto.createHash('sha256').update(b).digest('hex');if(hash(remote)!==hash(local))throw Error('Content mismatch: '+url);checked++}}await Promise.all(Array.from({length:4},worker));console.log('HTTP checks passed: all '+checked+' served files exactly match the verified local assets, including blue and yellow check images.');}
const urlIndex=process.argv.indexOf('--url');if(urlIndex>=0){if(!process.argv[urlIndex+1])throw Error('--url requires a base URL');checkLive(process.argv[urlIndex+1]).catch(e=>{console.error(e.message);process.exitCode=1})}

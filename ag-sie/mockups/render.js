// Exporta las pantallas de ejemplo a PNG: node ag-sie/mockups/render.js
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:2,viewport:{width:900,height:900}});
await p.goto('file://'+path.join(__dirname,'pantallas.html'));await p.waitForTimeout(800);
const out=[['s1','hero-comederos'],['s2','compras'],['s3','bascula'],['s4','planta'],['s5','kardex']];
for(const [id,n] of out){await p.locator('#'+id).screenshot({path:path.join(__dirname,'..','img',n+'.png')});console.log(n)}
await b.close()})();

const fs=require('fs');
const sharp=require('/Users/macbookd/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const root='/Users/macbookd/Documents/ChatGPT/skinboost-V2';
const font=fs.readFileSync(root+'/output/brand-color-study/fonts/Inter-Regular.ttf').toString('base64');
const fontBold=fs.readFileSync(root+'/output/brand-color-study/fonts/Inter-Bold.ttf').toString('base64');
const css=`<style>@font-face{font-family:Inter;src:url(data:font/ttf;base64,${font})} @font-face{font-family:Inter;font-weight:700;src:url(data:font/ttf;base64,${fontBold})} text{font-family:Inter,sans-serif}</style>`;
function mark(type,color,x,y,w){
 const file=root+'/outputs/brand/'+(type==='symbol'?'skinboost-simbolo-':'skinboost-')+(color==='light'?'seda':'ameixa-profunda')+'.svg';
 const use=type==='symbol'?file.replace('ameixa-profunda','ameixa'):file;
 let src=fs.readFileSync(use,'utf8').replace(/<\?xml[^>]*\?>/g,'').replace(/<metadata>[\s\S]*?<\/metadata>/g,'').replace(/<defs>[\s\S]*?<\/defs>/g,'');
 const fill=color==='light'?'#F4EFE9':'#352333';
 src=src.replace(/class="cls-1"/g,`fill="${fill}"`).replace(/<svg[^>]*>/,`<svg x="${x}" y="${y}" width="${w}" height="${type==='symbol'?w:w*211.16/1145.09}" viewBox="${type==='symbol'?'0 0 133.21 133.21':'0 0 1145.09 211.16'}">`);
 return src;
}
function img(p,w,h){return `<image href="data:image/png;base64,${fs.readFileSync(p).toString('base64')}" width="${w}" height="${h}"/>`}
function label(x,y,w,bg,light,name,volume){
 const ink=light?'#F4EFE9':'#352333';
 const logoWidth=w>250?220:180;
 return mark('logo',light?'light':'dark',x+(w-logoWidth)/2,y+23,logoWidth)+`<text x="${x+w/2}" y="${y+103}" text-anchor="middle" font-size="${w>250?20:16}" fill="${ink}">${name}</text><text x="${x+w/2}" y="${y+153}" text-anchor="middle" font-size="${w>250?14:12}" fill="${ink}">${volume}</text>`;
}
async function out(name,w,h,content,dir='assets'){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${css}${content}</svg>`;
 fs.writeFileSync(root+'/outputs/'+dir+'/'+name+'.svg',svg);
 await sharp(Buffer.from(svg)).png().toFile(root+'/outputs/'+dir+'/'+name+'.png');
}
(async()=>{
 await out('skinboost-produtos',1536,1024,img(root+'/work/brandbook-v13/familia-aprovada.png',1536,1024));
 await out('skinboost-balance-material',1122,1402,img(root+'/work/brandbook-v13/balance-base.png',1122,1402)+label(415,760,276,'#F4EFE9',false,'Balance','30 ml'));
 for(const [name,bg,light,vol] of [['Balance','#F4EFE9',false,'30 ml'],['Comfort','#FFFCF8',false,'50 ml'],['Renew','#F4EFE9',false,'100 ml']]){
  const ink=light?'#F4EFE9':'#352333';
  await out('rotulo-'+name.toLowerCase(),600,900,`<rect width="600" height="900" fill="${bg}"/>`+mark('logo',light?'light':'dark',100,130,400)+`<text x="100" y="310" font-size="18" letter-spacing="2" fill="${ink}">CUIDADO FACIAL</text><text x="100" y="385" font-size="48" fill="${ink}">${name}</text><text x="100" y="450" font-size="22" fill="${ink}">${vol}</text><text x="100" y="760" font-size="14" fill="${ink}">ESTUDO CONCEITUAL</text><text x="100" y="788" font-size="14" fill="${ink}">Rotulagem final sujeita à validação.</text>`,'rotulos');
 }
 await out('skinboost-apoio-institucional',1600,1000,`<rect width="1600" height="1000" fill="#F4EFE9"/><rect x="1000" width="600" height="1000" fill="#352333"/>`+mark('logo','dark',100,110,650)+`<text x="100" y="380" font-size="46" fill="#352333">Cuidado em sua essência.</text><text x="100" y="460" font-size="26" fill="#352333">Uma experiência sua.</text><text x="100" y="870" font-size="20" fill="#352333">CASE FICTÍCIO / WORKSHOP</text>`+mark('symbol','light',1170,365,260));
 console.log('Assets e rótulos vetoriais criados.');
})();

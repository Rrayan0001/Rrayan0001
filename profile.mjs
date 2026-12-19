import {writeFileSync,readFileSync} from 'node:fs';
const rows=[["Name","Mohamed Roshan Rayan"],["Company","Cognizant"],["Focus","AI + restaurant tech"],["Languages","Python, JavaScript, Dart"],["Stack","React, Flutter, Supabase, Neon DB, Next.js"],["Email","mrrayan0407@gmail.com"],["Projects"],["Margros POS","Web and mobile point of sale"],["AI Interview Bot","Resume analysis and career reports"],["BackTap","Android gesture shortcuts"],["Currently exploring"],["Forecasting","Predicting demand by menu item"],["Loyalty","Personalizing offers for repeat visits"],["NLP","Finding recurring issues in reviews"]];
const owner=process.env.GITHUB_REPOSITORY_OWNER;
if(owner){
async function api(path){const r=await fetch('https://api.github.com/users/'+owner+path,{headers:{Authorization:'Bearer '+process.env.GH_TOKEN}});if(!r.ok)throw Error('GitHub '+r.status);return r.json();}
const user=await api('');let stars=0,forks=0,originals=0;
for(let page=1;;page++){const repos=await api('/repos?type=owner&per_page=100&page='+page);for(const repo of repos)if(!repo.fork){stars+=repo.stargazers_count;forks+=repo.forks_count;originals++;}if(repos.length<100)break;}
rows.push(['GitHub / public'],['Repositories',user.public_repos,'Followers',user.followers],['Originals',originals,'Stars',stars],['Forks received',forks,'Joined',user.created_at.slice(0,4)]);
}
const art=readFileSync('portrait.txt','utf8').trimEnd().split(/\r?\n/);
const out=['<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="HEIGHT" viewBox="0 0 1120 HEIGHT"><rect x="1" y="1" width="1118" height="INNER" rx="15" fill="#0d1117" stroke="#30363d" stroke-width="2"/><g font-family="DejaVu Sans Mono,Consolas,monospace" font-size="18" xml:space="preserve">'];
function label(x,y,s,color,size=18){out.push('<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'">'+String(s).replaceAll('&','&amp;').replaceAll('<','&lt;')+'</text>');}
const ramp='.:;-~=+x*#%MW@';
const shades=['#627893','#788ca6','#7388a1','#74889d','#7b8fa6','#859ab3','#91a6bf','#a3b5ca','#abbed1','#b6c9da','#cadaec','#d3e4f6','#e3f0fc','#ffffff'];
art.forEach((line,i)=>{const spans=line.match(/(.)\1*/g)?.map(run=>run[0]===' '?run:'<tspan fill="'+shades[ramp.indexOf(run[0])]+'">'+run+'</tspan>').join('')||'';out.push('<text x="26" y="'+((owner?138:60)+i*7.8)+'" font-size="9">'+spans+'</text>');});
function heading(y,s){label(478,y,s,'#79c0ff');out.push('<path stroke="#384350" d="M'+(498+s.length*10.85)+' '+(y-6)+' H1080"/>');}
function field(x,end,y,k,v){const right=end-String(v).length*10.84;label(x,y,k+':','#ffb86b');const start=x+(k.length+2)*10.84;label(start,y,'.'.repeat(Math.max(0,Math.floor((right-start)/10.84)-1)),'#485462');label(right,y,v,'#e6edf3');}
let y=59;heading(y,owner?owner+'@github':'Rrayan0001@github');for(const [k,v,b,w] of rows){y+=v===undefined?53:34;if(v===undefined)heading(y,'─ '+k);else if(b){field(478,774,y,k,v);field(803,1080,y,b,w)}else field(478,1080,y,k,v);}
writeFileSync('profile.svg',out.join('\n').replaceAll('HEIGHT',y+52).replace('INNER',y+50)+'</g></svg>\n');
import fs from 'node:fs';
import {newsList,writeFeed} from './news.mjs';
const data=JSON.parse(fs.readFileSync('content/profile.json','utf8'));
const base='https://'+data.account+'.github.io';
const github='https://github.com/'+data.account;
const css=fs.readFileSync('style.css','utf8');
fs.mkdirSync('dist/zh',{recursive:true});
fs.cpSync('public','dist',{recursive:true});
for(const z of [0,1]){
 const t=(a,b)=>z?b:a;
 const sections=[['research',t('Research','研究方向')],['projects',t('Projects','精选项目')],['experience',t('Education & experience','教育与经历')],['books',t('Books','个人著作')],['news',t('News','最新动态')]];
 const nav=sections.map(([id,name])=>'<a href="#'+id+'">'+name+'</a>').join('');
 const band=(i,body)=>'<section class="band" id="'+sections[i][0]+'"><h2>'+sections[i][1]+'</h2><div>'+body+'</div></section>';
 const rows=data.projects.map(p=>{
   const links=[
     [p[6],t('Project website','项目官网')],
     [p[7],t('GitHub repository','GitHub 项目仓库')],
     [p[8],t('All team repositories','团队全部仓库')]
   ].filter(([url])=>url).map(([url,label])=>'<a href="'+url+'">'+label+' ↗</a>');
   return '<article class="row"><small>'+p[2+z]+'</small><h3>'+p[z]+'</h3><p>'+p[4+z]+'</p>'+(links.length?'<div class="project-links">'+links.join('')+'</div>':'')+'</article>';
 }).join('');
 const url=base+(z?'/zh/':'/');
 const html=`<!doctype html><html lang="${t('en','zh-CN')}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${data.name} · ${t('Research & projects','研究与项目')}</title><meta name="description" content="${data.bio[z]}"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${base}/"><link rel="alternate" hreflang="zh-CN" href="${base}/zh/"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:data.name,alternateName:data.chineseName,url:base,sameAs:[github,'https://uk.linkedin.com/in/jinyi-zhang-7b096b124']})}</script><link rel="alternate" type="application/rss+xml" href="${base}/feed.xml"><meta name="twitter:card" content="summary"><meta property="og:title" content="${data.name} · MindSoul"><meta property="og:description" content="${data.bio[z]}"><meta property="og:url" content="${url}"><style>${css}</style><script>const preferred=matchMedia('(prefers-color-scheme: dark)');function theme(){document.documentElement.dataset.mode=localStorage.getItem('mode')||(preferred.matches?'dark':'light')}theme();document.documentElement.dataset.style=localStorage.getItem("style")||"neural";preferred.onchange=theme;</script><header><a href="#home"><b>Jinyi Zhang</b></a><nav class="desktop">${nav}</nav><div class="controls"><select class="style-select" aria-label="${t('Design style','视觉风格')}" onchange="document.documentElement.dataset.style=this.value;localStorage.setItem('style',this.value)"><option value="neural">MindSoul</option><option value="minimal">${t('Minimal','简约')}</option><option value="industrial">${t('Industrial','工业风')}</option></select><a lang="${t('zh','en')}" href="${t('zh/index.html','../index.html')}">${t('中文','EN')}</a><button aria-label="${t('Toggle color theme','切换明暗模式')}" onclick="localStorage.setItem('mode',document.documentElement.dataset.mode==='dark'?'light':'dark');theme()">◐</button><details class="mobile"><summary>${t('Menu','菜单')}</summary><nav>${nav}</nav></details></div></header><main id="home"><section class="hero"><div><div class="label">${t('ULSTER UNIVERSITY  /  MINDSOUL','奥斯特大学  /  MindSoul')}</div><h1>${t('Jinyi (Kevin)<br>Zhang','张晋壹')}<span>${t('张晋壹','Jinyi (Kevin) Zhang')}</span></h1><p class="intro">${t('Computer science PhD researcher and founder of MindSoul. Exploring brain–computer interfaces and spatial intelligence.','计算机科学博士研究者、MindSoul 创始人。探索脑机接口与空间智能驱动的下一代人机交互。')}</p><div class="actions"><a class="primary" href="#projects">${t('Explore projects','浏览项目')} ↓</a><a href="${github}">GitHub ↗</a></div></div><figure class="portrait"><img src="${z?'../':''}images/jinyi-zhang-720.webp" srcset="${z?'../':''}images/jinyi-zhang-360.webp 360w, ${z?'../':''}images/jinyi-zhang-720.webp 720w" sizes="(max-width: 400px) 90vw, 360px" width="720" height="720" fetchpriority="high" alt="${t('Portrait of Jinyi Zhang','张晋壹肖像')}"></figure></section><section class="band"><h2>${t('About me','关于我')}</h2><div><p>${data.bio[z]}</p><img class="life-photo" src="${z?'../':''}images/golden-gate.webp" alt="${t('At the Golden Gate Bridge in San Francisco','摄于旧金山金门大桥')}" loading="lazy" width="900" height="675"></div></section>${band(0,data.research.map(r=>'<details><summary>'+r[z]+'</summary><p>'+r[2]+'</p></details>').join(''))}${band(1,rows)}${band(2,data.education.map(e=>'<article class="row"><small>'+e[z]+'</small><h3>'+e[2+z]+'</h3><p>'+e[4+z]+'</p></article>').join('')+'<p class="row">'+t('My professional background spans product management at Migu Music, healthcare information systems, and founding MindSoul and PMTalk.','我的职业经历涵盖咪咕音乐产品管理、医疗信息化，以及创办 MindSoul 和 PMTalk。')+'</p>')}${band(3,data.books.map(b=>'<div class="row" lang="zh-CN">《'+b+'》</div>').join(''))}${band(4,newsList(z))}</main><footer><a href="${z?'../':''}cv/jinyi-zhang.pdf">CV · PDF</a> &nbsp; <a href="https://uk.linkedin.com/in/jinyi-zhang-7b096b124">LinkedIn ↗</a> &nbsp; Jinyi Zhang · 张晋壹 &nbsp; <a href="${github}">GitHub ↗</a></footer><script>document.querySelector('.style-select').value=document.documentElement.dataset.style;document.querySelector('.mobile nav').onclick=e=>{const a=e.target.closest('a');if(a){e.preventDefault();location.hash=a.hash;document.querySelector('.mobile').open=false}}</script></html>`;
 fs.writeFileSync('dist/'+(z?'zh/':'')+'index.html',html);
}
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
fs.writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/zh/'].map(s=>'<url><loc>'+base+s+'</loc></url>').join('')+'</urlset>');

writeFeed(base);

fs.cpSync('dist', 'docs', {recursive:true});
fs.writeFileSync('docs/.nojekyll', '');

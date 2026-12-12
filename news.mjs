import fs from 'node:fs';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const news=fs.readdirSync('content/news').filter(f=>f.endsWith('.md')).map(file=>{
  const [header,en,zh]=fs.readFileSync('content/news/'+file,'utf8').trim().split(/\r?\n\s*\n/);
  const [date,category,title,translation,url]=header.split(/\r?\n/);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||new URL(url).protocol!=='https:'||!zh) throw Error('Invalid news entry '+file);
  return {date,category:escape(category),title:[title,translation].map(escape),url:escape(url),body:[en,zh].map(escape)};
}).sort((a,b)=>b.date.localeCompare(a.date));
export function newsList(z){return news.slice(0,6).map(n=>'<article class="row"><small>'+n.date+' · '+n.category+'</small><h3><a href="'+n.url+'">'+n.title[z]+'</a></h3><p>'+n.body[z]+'</p></article>').join('')}
export function writeFeed(base){fs.writeFileSync('dist/feed.xml','<rss version="2.0"><channel><title>Jinyi Zhang</title><link>'+base+'/</link><description>Research and product news</description>'+news.map(n=>'<item><title>'+n.title[0]+'</title><description>'+n.body[0]+'</description><link>'+n.url+'</link><guid>'+n.url+'</guid><pubDate>'+new Date(n.date).toUTCString()+'</pubDate></item>').join('')+'</channel></rss>')}

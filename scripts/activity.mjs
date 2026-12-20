// npm-free. Uses unauthenticated public data and keeps only daily counts in the SVGs.
// Run `node scripts/activity.mjs` to refresh the 52 most recent complete weeks.
import { svg, box, txt, path, responsive, white, aqua, gold } from './svg.mjs';
import { setTimeout as wait } from 'node:timers/promises';

const day = 86400000;
const now = new Date();
now.setUTCHours(0,0,0,0);
const end = now.getTime() - now.getUTCDay()*day; // exclusive, Sunday 00:00 UTC
const start = end-364*day;
const iso = ms => new Date(ms).toISOString().slice(0,10);
const counts = Array(364).fill(0);
const commits = new Set();

async function load(from, to) {
  const q = `author:jianwang-ntu is:public author-date:${iso(from)}..${iso(to-day)}`;
  let total;
  for (let page=1; ; page++) {
    const url = new URL('https://api.github.com/search/commits');
    url.search = new URLSearchParams({ q, per_page:100, sort:'author-date', order:'desc', page });
    const response = await fetch(url,{signal:AbortSignal.timeout(30000)});
    if (!response.ok) throw new Error(`Commit search returned ${response.status}`);
    const data = await response.json();
    if (data.incomplete_results || (page>1 && data.total_count!==total)) {
      throw new Error('Incomplete search. Keep the last complete chart.');
    }
    total = data.total_count;
    if (total>1000) {
      if (to-from<=day) throw new Error('Too many results for one day');
      const mid = from + Math.floor((to-from)/day/2)*day;
      await load(from, mid);
      await load(mid, to);
      return;
    }
    if (data.items.length!==Math.min(100,total-(page-1)*100)) throw new Error('Short result page');
    for (const { repository, author, commit, sha } of data.items) {
      if (repository.private!==false || author?.login!=='jianwang-ntu' || commits.has(sha)) continue;
      const i = Math.floor((Date.parse(commit.author.date)-start)/day);
      if (i>=0 && i<counts.length) {
        counts[i]++;
        commits.add(sha);
      }
    }
    if (page*100>=total) break;
    await wait(1800);
  }
}
await load(start,end);
console.log(iso(start),iso(end-day),commits.size,'public commits on',counts.filter(Boolean).length,'days');

const colors = ['#24434d','#397477','#5eb1af',aqua,gold];
for (const zh of [false,true]) {
  const when = iso(start)+' – '+iso(end-day);
  const total = zh?`${commits.size} 次公开提交`:`${commits.size} public commits`;
  const legend = ['0','1','2–3','4–7','8+'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  let grid = '';
  counts.forEach((count,i)=>{
    const date = new Date(start+i*day), month=date.getUTCMonth();
    const x=44+Math.floor(i/7)*22, y=128+(i%7)*22;
    // Label the first Sunday of each month, leaving room for the last label.
    if (i%7===0 && date.getUTCDate()<=7 && i<=350) {
      grid+=txt(x,106,20,zh?(month+1)+'月':months[month],'#cee6e9',500,'class="wide"');
    }
    const level = count===0?0:count===1?1:count<4?2:count<8?3:4;
    grid+=box(x,y,18,18,4,colors[level]);
  });
  const key=legend.map((value,i)=>box(678+104*i,311,18,18,4,colors[i])+txt(705+104*i,328,20,value,white)).join('');
  const dates = iso(start).slice(0,7)+' – '+iso(end-day).slice(0,7);
  svg((zh?'zh':'en')+'/activity',1230,360,total+' · '+when+' UTC',
    box(0,0,1230,360,24,'#102831')+
    responsive(txt(41,58,34,total,white,650)+txt(1185,57,22,when+' UTC','#c7e4e5',500,'class="mono" text-anchor="end"'),
      txt(42,83,50,total,white,670)+txt(1184,83,38,dates,'#c7e4e5',500,'text-anchor="end"'))+
    grid+
    path('M44 294h1140','none','stroke="#31555d"')+
    responsive(txt(44,330,22,zh?'每日提交次数  ·  过去 52 个完整周':'Commits per day  ·  52 complete weeks','#c7e4e5',500)+key,
      txt(44,338,34,zh?'每日提交次数':'Commits per day','#c7e4e5')+
      legend.map((v,i)=>box(453+148*i,310,30,30,6,colors[i])+txt(499+148*i,338,34,v,white)).join('')),'',550);
}

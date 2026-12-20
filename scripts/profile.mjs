import { box, dot, path, txt, repeat, arrow, svg, responsive, palette, aqua, gold, ink, white } from './svg.mjs';
import { banner } from './banner.mjs';

// Buttons keep a fixed height in the README and wrap between links on small screens.
const buttons = {
  home: [121, 'Website', aqua, '<circle r="10"/><ellipse rx="4.4" ry="10"/><path d="M-10 0h20"/>'],
  scholar: [180, 'Google Scholar', palette[0], '<path d="M-12-3 0-10 12-3 0 4ZM-7 1v6q7 5 14 0V1M11-2v9"/>'],
  orcid: [105, 'ORCID', '#bceacc', '<circle r="11"/><path d="M-5-1v6m0-10v.2M-1-5v10h2a5 5 0 0 0 0-10Z"/>'],
  dblp: [98, 'DBLP', palette[1], '<path d="m0-10 9 5v10l-4 2M0-10v10l9 5M0 10l-9-5v-10l4-2M0 10V0l-9-5"/>'],
  mail: [100, 'Email', gold, '<rect x="-11" y="-8" width="22" height="16" rx="3"/><path d="M-10-6 0 1 10-6"/>'],
  cv: [77, 'CV', ink, '<path d="M-7-10H2L8-4V10H-7ZM2-10V-4H8M-3 0H4M-3 5H2"/>'],
};
for (const [key,[width,title,bg,icon]] of Object.entries(buttons)) {
  const color=bg===ink?white:ink;
  svg('links/'+key,width,44,title,box(0,0,width,44,22,bg)+
    `<g transform="translate(24 22)" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icon}</g>`+
    txt(43,28,16,title,color,650));
}

const line = (d,attrs='') => path(d,'none',`stroke="${ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" ${attrs}`);
const center = 'text-anchor="middle" class="mono"';
const art = [
  // Three states of the same loop, each with the same total.
  repeat(3,r=>txt(99,94+r*47,24,['0 + 8','4 + 4','8 + 0'][r],ink,550,center)
    +repeat(8,i=>box(166+25*i,74+r*47,20,21,4,i<r*4?'#11756f':'#efb54f'))),
  // Highlight the changed comparison, then route it to a passing check.
  box(43,66,220,108,11,'#37375a')+
    txt(63,109,27,'−  i <= n','#ffd3c6',600,'class="mono"')+
    txt(63,151,27,'+  i <  n','#a9f2d9',600,'class="mono"')+
    line('M263 120h36','stroke-dasharray="5 7" class="flow"')+
    dot(330,120,32,ink)+path('M315 120l11 11 18-22','none',`stroke="${aqua}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`),
  // A program trace with a single repeated point.
  line('M54 164H352M54 125H352M54 86H352','opacity=".18" stroke-dasharray="3 9"')+
    line('M64 164h56v-39h56v-39h56v39h56V86h56')+
    repeat(6,i=>{const x=64+56*i, y=[164,125,86,86,125,86][i];
      return dot(x,y,9,ink)+dot(x,y,4,i===3?gold:white);
    })+dot(232,86,17,'none',`stroke="${ink}" stroke-width="2" class="ring"`),
];
const outlines = `.flow{animation:trace 1.6s linear infinite}@keyframes trace{to{stroke-dashoffset:-24}}
.ring{animation:pulse 3s ease-in-out infinite}@keyframes pulse{50%{opacity:.15}}`;

for (const zh of [false, true]) {
  const lang=zh?'zh/':'en/';
  const pick=(en,cn)=>zh?cn:en;
  banner(zh);
  const topics = [
    ['reasoning', pick('Loop invariants','循环不变式'), pick(['What stays true','at every iteration?'],['循环的每一轮都满足','哪些性质？'])],
    ['repair', pick('Program repair','程序修复'), pick(['Can a model fix a bug','in an unfamiliar project?'],['面对陌生项目，模型','能否修复程序缺陷？'])],
    ['traces', pick('Execution traces','执行轨迹'), pick(['Do traces help models','reason about code?'],['观察程序运行过程能否','帮助模型理解代码？'])],
  ];
  topics.forEach(([slug,title,question],i)=>{
    const small = pick(title.split(' '),[title]);
    const tile = box(0,0,398,351,24,palette[i])+dot(42,41,20,ink)+
      txt(42,48,18,'0'+(i+1),white,650,center)+arrow(348,32)+art[i]+
      responsive(txt(27,247,zh?35:34,title,ink,690,'class="bold"')+
        question.map((line,j)=>txt(27,288+j*32,zh?25:26,line,ink)).join(''),
        small.map((s,j)=>txt(34,(zh?289:254)+j*57,zh?57:52,s,ink,670,'class="bold"')).join(''));
    svg(lang+slug,410,363,title+' · '+question.join(zh?'':' '),tile,outlines,195);
  });
  const papers = [
    ['ratchet', 'ISSRE 2024', pick(['Can earlier fixes guide','a new repair?'], ['检索已有补丁能否帮助','修复新的程序缺陷？'])],
    ['detectors', 'ASE 2024', pick(['How well can detectors','identify AI-generated code?'], ['检测器能否准确识别','人工智能生成的代码？'])],
  ];
  papers.forEach(([file,venue,question], i)=>{
    const name = pick(['RATCHET','Code detection'][i],['RATCHET','代码检测'][i]);
    svg(lang+file,615,188,name+' · '+venue+' · '+question.join(zh?'':' '),
      box(0,0,603,176,22,palette[2*i])+
      arrow(551,29)+responsive(txt(30,47,22,venue+'  /  '+name,ink,600)+
        question.map((s,j)=>txt(30,102+j*39,32,s,ink,660,'class="bold"')).join(''),
        txt(34,61,35,venue,ink)+txt(32,133,52,name,ink,680,'class="bold"')),'',255);
  });
  // The counts below describe the released benchmark, as reported in the 2025 paper.
  svg(lang+'defects4c',1230,286,'Defects4C · '+pick('248 buggy functions and 102 vulnerable functions, each with tests.','248 个含缺陷的函数和 102 个含漏洞的函数，均附有复现测试。'),
    box(0,0,1218,274,26,gold)+arrow(1158,36)+
    responsive(txt(38,56,23,'defects4c / defects4c',ink,550,'class="mono"')+
    txt(34,150,73,'Defects4C',ink,730,'letter-spacing="-3"')+
    txt(38,214,29,pick('A C/C++ repair benchmark with tests','附带复现测试的 C/C++ 修复基准'),ink,540)+
    path('M620 73V218M895 73V218','none',`stroke="${ink}" opacity=".24" stroke-width="2"`)+
    [248,102].map((n,i)=>txt(756+i*275,150,79,n,ink,650,'text-anchor="middle" letter-spacing="-3"')+
      txt(756+i*275,210,23,pick(['buggy functions','vulnerable functions'][i],['个含缺陷的函数','个含漏洞的函数'][i]),ink,600,'text-anchor="middle"')).join(''),
      txt(44,119,87,'Defects4C',ink,720)+txt(48,206,47,pick('C/C++ repair benchmark','C/C++ 程序修复基准'),ink,520)), '',530);

  const projects = [
    ['semenhance','SemEnhance',pick(['Add execution traces to prompts','and evaluate code models.'],['把执行轨迹加入提示词，','评估代码模型的表现。'])],
    ['paper-lens','Paper Lens',pick(['Annotate papers and link notes','to the original PDF passages.'],['标注论文，将笔记与 PDF 中','对应的原文关联起来。'])],
    ['jev','Jev Checks',pick(['Added a coding agent adapter','and tests for its behavior.'],['为编程智能体添加适配器，','并编写相应的测试。'])],
    ['npc','Neuron Path Coverage',pick(['Added an MNIST example to','reproduce the NPC study.'],['添加 MNIST 示例，帮助读者','复现 NPC 论文中的实验。'])],
  ];
  projects.forEach(([slug,name,caption],i)=>{
    const bg=['#1b4853','#285965',palette[1],'#333650'][i];
    const fg=i===2?ink:white;
    const info= ['tracewise_probing','paper-lens','reliable-era  /  PR #5','ltl7155  /  PR #1'][i];
    const rim=i<2?aqua:i===2?'#41407a':'#d6d3fa';
    svg(lang+slug,615,238,name+' · '+caption.join(zh?'':' '),
      box(0,0,603,226,23,bg)+arrow(551,32,fg)+
      responsive(txt(31,50,22,info,rim,550,'class="mono"')+
      txt(29,110,39,name,fg,670,'class="bold"')+
      caption.map((s,j)=>txt(30,159+j*35,28,s,fg,450)).join(''),
      txt(32,92,52,i===3?'NPC':name,fg,650)+
      txt(34,166,39,pick(['Trace evaluation','PDF annotations','Agent adapter','MNIST example'][i],['执行轨迹评估','论文批注','智能体适配器','MNIST 示例'][i]),rim,550)),'',265);
  });
}

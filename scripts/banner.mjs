import { txt, box, path, dot, repeat, svg, responsive, white, aqua, gold } from './svg.mjs';

// An original vector view across Marina Bay. Coordinates are in a 1280 × 520 viewBox.
function skyline() {
  const buildings = [
    [0,52,68],[53,36,95],[94,45,123],[148,64,96],[217,46,134],[267,41,95],
    [314,66,150],[382,30,85],[420,54,111],[473,47,85],[521,52,66],[575,52,47],
    [630,56,36],[692,42,63],[744,40,82],[797,46,66],[866,37,52],[922,68,47],
    [987,45,85],[1033,42,68],[1090,59,53],[1158,57,71],[1221,61,98]
  ];
  function tower([x,w,h],i) {
    const y = 446-h, color=['#18404a','#183d46','#205360','#164653'][i%4];
    return box(x,y,w,h,1,color)+box(x+2,y+1,Math.floor(w*.28),h-1,0,'#0a1d2a','opacity=".27"')
      + (i%3===1 ? path(`M${x+6} ${y}v-8h${w-12}v8`,color) : '')
      + (i%4===2 ? path(`M${x+w/2} ${y}v-16`,'none','stroke="#3b666d" stroke-width="2"') : '')
      + repeat(Math.floor(w/11)-1, col => repeat(Math.floor(h/13)-1,row=>{
        const k = (row*row*7 + i*9 + col*5 + row*col*13 + 2*row)%17;
        return box(x+9+11*col, y+10+row*12,5,5,.5,k<3 ? '#ffd797':'#71cece',`opacity="${k<3 ? .82 : k<7 ? .42 : .11}"`);
      }));
  }
  const flyer = `<g stroke="#8bd0ce" fill="none" stroke-width="2">
    <path d="M438 444l37-89 37 89m-66 0 29-89 29 89" stroke-width="4" stroke="#529ba4"/>
    <g class="wheel">
    <circle cx="475" cy="355" r="65"/>
    ${repeat(20,i=>`<g transform="rotate(${18*i} 475 355)"><path d="M475 355v-65" stroke-width=".8" opacity=".55"/>${box(470,286,10,6,2,i%4===1?gold:'#baf2ed','stroke="none"')}</g>`)}
    ${dot(475,355,6,gold,'stroke="none"')}</g></g>`;
  const sands = `<g transform="translate(712 0)">
    ${repeat(3,i=>`<g transform="translate(${i*94} 0)">
    <path d="M16 448Q47 394 42 314H88L97 448Z" fill="#3b8590"/>
    <path d="M46 317H84L93 445H53Z" fill="#133643"/>
    <path d="M16 448Q47 394 42 316M53 445L45 317H87L96 445" stroke="#aae3d9" stroke-width="3" fill="none"/>
    ${repeat(19,j=>path(`M${47+j*.38} ${321+j*6.4}h38`,'none',`stroke="${j%5===i?gold:'#61b5c3'}" stroke-width="2.3" opacity="${j%5===i?.83:.54}"`))}
    </g>`)}
    <path d="M-8 304Q115 299 229 302Q307 303 334 294Q325 314 282 317H41Q7 317-8 304Z" fill="#9ddad4"/>
    <path d="M-4 306Q146 300 328 299" fill="none" stroke="#fff2c5" stroke-width="4"/>
    <path d="M76 301v-7h27v7m122-2v-9h19v9" fill="#427780"/>
    ${repeat(22,i=>dot(28+i*12,299-(i%4)*.8,2+i%3,'#6ac9ac'))}
  </g>`;
  const museum = `<g transform="translate(1076 450)">
    <path d="M-12 -4L-22 -21Q-65 -36 -63 -69Q-43 -61 -29 -50L-32 -85Q-13 -76 -4 -53L12 -94Q29 -84 22 -48L55 -70Q59 -40 25 -23L13 -4Z" fill="#b2e2d9"/>
    <path d="M-10 -23Q-28 -46 -29 -65Q-11 -51 -5 -29L11 -76Q20 -48 10 -24Q34 -53 46 -53Q37 -25 13 -19Z" fill="#60a7ad"/>
  </g>`;
  const reflection = repeat(8,r=>repeat(36,i=>{
    const color = (i+5*r)%15===1? gold : i%3===1?'#8aced4':'#4baaba';
    return path(`M${i*37+(r*17+i*i)%25-7} ${454+9*r}h${5+(i*19+r*17)%29}`,'none',
      `stroke="${color}" stroke-width="${r%3===0?3:2}" stroke-linecap="round" opacity="${(8-r)*.055}"`);
  }));
  return `
  ${path('M0 347Q120 280 264 360T522 364T800 345Q946 390 1132 328T1320 332V485H0Z','#183945')}
  ${buildings.map(tower).join('')}
  ${flyer}${sands}${museum}
  <path d="M0 440q153 -47 300 -14t258 7t242 -3t494 1v54H0Z" fill="#0a2630"/>
  <path d="M0 421Q100 382 284 420Q340 446 590 433L670 423L730 436L1300 435" fill="none" stroke="#99c9be" stroke-width="3"/>
  ${repeat(17,i=>dot(16+23*i,408+(i-3)**2*.16+Math.sin(i*.41)*4,2,gold))}
  ${box(0,446,1280,74,0,'url(#bay)')}
  ${reflection}
  <g class="boat" transform="translate(535 469)"><path fill="#ffcf78" d="M0 0h91l-11 11h-68Z"/><path fill="#e6f8eb" d="M12-2v-10h44l20 10Z"/>${repeat(6,i=>box(16+i*7,-9,5,5,1,'#145663'))}
    <path d="M-12 7h-89m68 6h-124m80 -10h-38" stroke="#81d9d3" stroke-width="2" opacity=".6"/></g>`;
}

export function banner(zh) {
  const l=(en,cn)=>zh?cn:en;
  const example = `<g transform="translate(741 42)">
    ${box(0,0,479,210,22,'#112f39','stroke="#4c767c" stroke-width="1.5"')}
    ${responsive(`<g>
    ${txt(25,41,20,l('LOOP INVARIANT','循环不变式'),aqua,550,'class="mono" letter-spacing="2"')}
    <text x="452" y="41" class="mono" font-size="21" text-anchor="end"><tspan fill="${aqua}">x++</tspan><tspan fill="${gold}" dx="24">y--</tspan></text>
    <text x="239" y="105" class="mono" font-size="47" font-weight="650" fill="${white}" text-anchor="middle"><tspan fill="${aqua}">x</tspan> + <tspan fill="${gold}">y</tspan> = 8</text>
    </g>`,`<text x="239" y="95" class="mono" font-size="67" font-weight="650" fill="${white}" text-anchor="middle"><tspan fill="${aqua}">x</tspan> + <tspan fill="${gold}">y</tspan> = 8</text>`)}
    ${repeat(8,i=>`<g transform="translate(${31+54*i} 140)">
       ${box(0,0,40,39,8,gold)}
       ${box(0,0,40,39,8,aqua,`class="bit b${i}" opacity="${i<4?1:0}"`)}
    </g>`)}
    </g>`;
  const swap = repeat(8,i=>{
    const step=(i+1)*10;
    return `.b${i}{animation:move${i} 9s infinite}@keyframes move${i}{0%,${step-2}%,100%{opacity:0}${step}%,93%{opacity:1}}`;
  });
  svg(zh?'zh/banner':'en/banner',1280,520,l(
      'Jian Wang, PhD in Computer Science from NTU Singapore. Program reasoning above Marina Bay. As x increases and y decreases, their sum stays at eight.',
      '王剑，新加坡南洋理工大学计算机科学博士。滨海湾上空的循环示例中，x 加一、y 减一，两者之和始终为八。'),
    `<defs>
      <radialGradient id="sky" cx="76%" cy="98%" r="94%"><stop stop-color="#25616b"/><stop offset=".64" stop-color="#122f3a"/><stop offset="1" stop-color="#0a1b24"/></radialGradient>
      <linearGradient id="bay" x2="0" y2="1"><stop stop-color="#194854"/><stop offset="1" stop-color="#092330"/></linearGradient>
      <clipPath id="frame">${box(0,0,1280,520,28,'white')}</clipPath>
      <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.1" fill="#bdeff4" opacity=".115"/></pattern>
    </defs>
    <g clip-path="url(#frame)">
    ${box(0,0,1280,520,0,'url(#sky)')}${box(0,0,1280,520,0,'url(#grid)')}
    ${skyline()}
    <g class="wide">
    ${dot(61,55,6,aqua)}${txt(81,62,22,l('PhD in Computer Science  ·  NTU Singapore','新加坡南洋理工大学  ·  计算机科学博士'),'#c1e1e3',550)}
    <text x="54" y="164" fill="${white}" font-weight="700" font-size="100" letter-spacing="-4">Jian <tspan fill="${aqua}">Wang</tspan>${zh?'<tspan font-size="44" letter-spacing="0">  王剑</tspan>':''}</text>
    ${txt(56,219,32,l('I study how AI can reason about code','我研究如何让人工智能理解程序行为，'),white,500,'letter-spacing="-.55"')}
    ${txt(56,261,32,l('and check whether it works.','并检验代码是否符合预期。'),white,500,'letter-spacing="-.55"')}
    </g><g class="compact">
      ${txt(54,78,39,l('PhD  ·  NTU Singapore','新加坡南洋理工大学博士'),aqua,600)}
      ${txt(50,195,114,'Jian Wang',white,700,'letter-spacing="-4"')}
      ${txt(55,261,43,l('Neurosymbolic programming','神经符号编程'),white,500)}
    </g>${example}</g>`,
    `.wheel{transform-origin:475px 355px;animation:turn 100s linear infinite}
    @keyframes turn{to{transform:rotate(360deg)}}
    .boat{animation:sail 54s -22s linear infinite}
    @keyframes sail{0%{transform:translate(-85px,469px)}100%{transform:translate(1450px,469px)}}
    ${swap}`,550);
}

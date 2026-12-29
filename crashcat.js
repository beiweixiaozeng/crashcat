(()=>{var{hypot:j_,atan2:_d,sin:Md,cos:Sd,min:Td,max:of,abs:bd}=Math;function wd(n,t){let e=n.p;if(n.grace>0||n.mode!=="run")return;let i=n.pathHistory;if(n.strip){let m=n.strip;m.life-=t;let p=bd((e.x-m.x)*m.nx+(e.y-m.y)*m.ny);if(p>m.width+1.25&&!m.escaped&&m.life>m.burn){m.escaped=!0,n.stats.escapes++;let y=n.earn(850);n.sound("collect"),n.pop(e.x,e.y,y?"脱线 +"+y:"成功换线","#89ffed",26,.52)}if(m.life<=0){n.strip=null,i.length=0;return}if(m.life>m.burn)return;if(p<=m.width&&n.hurt(n.hard?27:18,_d(m.ny,m.nx)),m.escaped)for(let y of n.mobs)!y.hp||y.wait>0||y.zapped>n.t||bd((y.x-m.x)*m.nx+(y.y-m.y)*m.ny)>m.width||(y.zapped=n.t+.52,n.damage(y,48,0,4,"field"));return}if(n.t<n.nextSample)return;n.nextSample=n.t+.095,i.push([e.x,e.y]);let s=n.hard?30:36;if(i.length<s)return;i.length>s&&i.shift();let r=0,o=0,a=0,c=0,l=0;for(let m of i)r+=m[0],o+=m[1];r/=s,o/=s;for(let[m,p]of i)a+=(m-r)**2,c+=(m-r)*(p-o),l+=(p-o)**2;if(a+l<6*s&&n.round<6)return;let f=.5*_d(2*c,a-l),h=-Md(f),u=Sd(f),d=1/0,x=-1/0;for(let[m,p]of i){let y=(m-r)*h+(p-o)*u;d=Td(d,y),x=of(x,y)}if(x-d>4.25)return;let g=(x+d)*.5;n.strip={x:r+g*h,y:o+g*u,nx:h,ny:u,width:2.45,life:n.hard?3.35:3.95,burn:n.hard?2.22:2.46,escaped:!1},n.sound("warn")}function af(n){let t=n.field.truck,e=n.p;if(!t||n.wave!==1||n.grace||t.phase==="wait")return"";if(t.ally)return"劫车成功　重卡反向清道";let i=(e.x-t.x)*t.dir,s=t.y-e.y;if(i<=-3.9)return"";let r=t.dir>0?"左":"右";return Math.abs(s)>2.8?i<8?"保持车道外　等下一辆":(s>0?"↓ 向下":"↑ 向上")+"并线　重卡从"+r+"侧来":e.dash>0?e.dx*t.dir<-.34?"对准车头　保持方向":"冲刺中　准备避让":e.ammo<=0&&!n.rage?"冲刺充能中　离开红线":t.phase==="alert"||i>16?"已并线　等重卡靠近":i<0?"离开红线":"现在向"+r+"冲！"}function lf(n,t){let e=n.p;return!e.dash||e.dash<.075||e.dx*Sd(t.a)+e.dy*Md(t.a)>-.45||(t.x-e.x)*e.dx+(t.y-e.y)*e.dy<(t.kind===5?0:-.65)||t.kind===5&&!(t.run>0||t.hit>0&&t.hit<.31)?!1:n.perfectID===e.dashNum?t.kind===5:(n.perfectID=e.dashNum,n.stats.perfect++,n.earn(1900),e.inv=of(e.inv,.56),n.rage<=0&&(n.energy=Td(100,n.energy+13)),n.fxAdd("ring",e.x,e.y,"#80ffef",3.6,.32),n.pop(e.x,e.y-1,"完美反击！","#80ffef",37,.71),n.sound("build"),n.freeze=of(n.freeze,.046),!0)}var Ko=[["磁暴拆车厂","磁力弹球","冲撞磁球，吸怪弹射 5 次","铁钳看门犬","#ffbe27",186,491],["雨夜高架","逆行重卡","迎面冲撞红色重卡，劫车 2 次","暴风机库","#46f3ff",395,241],["焚化炉核心","熔炉扫射","撞蓝色阀门，冷却火线 2 次","拆迁大王","#ff7055",634,476],["风暴天台","雷暴引擎","撞塔把落雷引向敌人 3 次","雷冠天龙","#d095ff",814,201]],Nl=(n,t)=>Array.from({length:n},(e,i)=>t(i)).join(""),mr=(n,t,e)=>'<g transform="translate('+n+" "+t+')">'+e+"</g>",xe="#0c0825",sm=`<defs>
<linearGradient id="mapSky" x2=".8" y2="1"><stop stop-color="#39194e"/><stop offset=".55" stop-color="#152449"/><stop offset="1" stop-color="#160f32"/></linearGradient>
<linearGradient id="mapFire" x2="0" y2="1"><stop stop-color="#ff1953"/><stop offset=".6" stop-color="#ff921a"/><stop offset="1" stop-color="#fff448"/></linearGradient>
<pattern id="mapWindows" patternUnits="userSpaceOnUse" width="14" height="14" patternTransform="skewY(26.56)"><path d="M2 3h9M2 9h5" stroke="#7eb2c9" stroke-width="3" opacity=".6"/></pattern>
<pattern id="mapGrid" width="112" height="56" patternUnits="userSpaceOnUse"><path d="M0 0L112 56M0 56L112 0" stroke="#7773b8" stroke-width="1.3" opacity=".4"/></pattern>
<pattern id="mapWater" width="37" height="23" patternUnits="userSpaceOnUse"><path d="M0 3h11m3 4h16M2 18h25" stroke="#3b839e" stroke-width="2"/></pattern>
</defs>`;function Ul(n,t,e,i,s="#323257",r="#524572",o="url(#mapWindows)"){return mr(n,t,`<path d="M-${e} 0v-${i}l${e} -${e/2} ${e} ${e/2}v${i}L0 ${e/2}z" fill="${xe}" stroke="${xe}" stroke-width="2"/>
 <path fill="${s}" d="M-${e} 0v-${i}l${e} ${e/2}v${i}z"/>
 <path fill="${o}" d="M-${e} 0v-${i}l${e} ${e/2}v${i}z"/>
 <path fill="${r}" d="M-${e} -${i}l${e} -${e/2} ${e} ${e/2} -${e} ${e/2}z"/>
 <path d="M${e-6} ${8-i}v${i-12}" stroke="${r}" stroke-width="3"/>`)}function rm(){let n=381,t=()=>(n=n*48271%2147483647,n/2147483647),e=Nl(14,s=>Nl(10,r=>{let o=r*110+s%2*55,a=s*55+23;if(t()<.24||Ko.some(l=>((o-l[5])/142)**2+((a-l[6])/90)**2<1))return"";let c=17+Math.floor((a<240?100:58)*t());return Ul(o,a,13+Math.floor(t()*18),c)+(c>61?mr(o,a-c,'<path d="M0-2v-17" stroke="#7269ac" stroke-width="2"/><circle cy="-21" r="3" fill="#fc6389"/>'):"")})),i="M-40 151L188 266 511 106 751 226 1026 90M-65 684L217 543 528 698 773 575 1062 720";return`<rect width="1000" height="720" fill="url(#mapSky)"/><rect width="1000" height="720" fill="url(#mapGrid)"/>
 <path d="M-50 534L675 172 1070 369M-40 427L256 279 677 490 1030 314M142 715L370 600 626 729" stroke="#0a0b25" stroke-width="18"/>
 <g opacity=".76">${e}</g>
 <path stroke="#0c102a" stroke-width="60" d="${i}"/><path stroke="#215174" stroke-width="48" d="${i}"/><path stroke="url(#mapWater)" stroke-width="45" d="${i}"/>`}var om=[()=>`<path d="M-129 3L0-62 128 2 0 64z" fill="#8b4244"/>
 ${Nl(11,n=>mr(-102+n%4*21,7+Math.floor(n/4)*15,`<path d="M-16 0l6-9H6l7 8h8v10h-37z" fill="${["#ac3e52","#f59446","#347090"][n%3]}" stroke="${xe}" stroke-width="2"/><path d="M-8-7H5l4 5h-18z" fill="${xe}"/><circle cx="-7" cy="9" r="4" fill="${xe}"/><circle cx="12" cy="9" r="4" fill="${xe}"/>`))}
 <rect x="-76" y="-21" width="102" height="33" rx="15" fill="#231a35" stroke="${xe}" stroke-width="5"/>
 ${Nl(5,n=>mr(-61+18*n,-4,'<circle r="8" fill="#71617e"/><circle r="4" fill="#1f1d33"/>'))}
 <path d="M-85-21v-40l30-16 51 10 29 20v23L1-11z" fill="#df7822" stroke="${xe}" stroke-width="5"/>
 <path d="M-84-60l29-16 77 28-26 11z" fill="#ffe55a"/>
 <path d="M-62-48v-52l31 5 19 29v26z" fill="#ffba29" stroke="${xe}" stroke-width="5"/>
 <path d="M-55-94l19 3 14 21-33-6z" fill="#3cdaef"/><path d="M-56-86l24 7 8 9-32-5z" fill="#182d4e"/>
 <path d="M-76-38l42 7" stroke="${xe}" stroke-width="12" stroke-dasharray="6 6"/>
 <path d="M-9-52l39-93 77 33-2 17-66-26-21 79z" fill="#ffc52b" stroke="${xe}" stroke-width="5"/>
 <path d="M5-92l18 5M17-120l14 5m3-23l8 16 17-8 8 17 16-5 9 14" stroke="#943f2d" stroke-width="6"/>
 <circle cx="1" cy="-55" r="10" fill="#28233a"/><circle cx="1" cy="-55" r="5" fill="#fff8ca"/>
 <g class="cm-magnet"><path d="M91-110v59m12-56v58" stroke="${xe}" stroke-width="5"/>
 <path d="M67-36v-17l16-13h28l16 13v17z" stroke="${xe}" stroke-width="4" fill="#e63746"/>
 <path d="M65-44h64v10H65z" fill="#47faf4" stroke="${xe}" stroke-width="3"/>
 <path d="M67-21l11-9h26l10 10 13 3v13H65z" fill="#3780ad" stroke="${xe}" stroke-width="4"/>
 <path d="M82-25h16l8 6H79z" fill="#c0fff9"/><circle cx="78" cy="-4" r="7" fill="${xe}"/><circle cx="114" cy="-4" r="7" fill="${xe}"/></g>
 <path d="M62-34L43-20l6 2-12 17 21-15-7-3zm72-4 12 3-4 5 13 9-17-3 3-6z" fill="#6affff"/>`,()=>`<path fill="#13588b" d="M-135 0L0-65 135 0 0 66z"/><path fill="url(#mapWater)" d="M-135 0L0-65 135 0 0 66z"/>
 <path d="M-63 34v28M54-23v45" stroke="#74a6b8" stroke-width="19"/>
 <path fill="#1d5091" stroke="${xe}" stroke-width="4" d="M-145 44L100-75l42 21v18L-98 84l-47-22z"/>
 <path d="M-145 44L100-75l42 21L-98 66z" fill="#181e3d" stroke="#49dff1" stroke-width="5"/>
 <path stroke="#d6ffff" stroke-width="3" stroke-dasharray="14 10" d="M-122 55L121-64"/>
 <path stroke="#fd4079" stroke-width="5" d="M-98 76L138-42"/>
 <path stroke="#fff" stroke-width="5" stroke-dasharray="22 253" d="M-124 46L106-67" class="cm-traffic"/>
 <path stroke="#ff4963" stroke-width="5" stroke-dasharray="22 253" d="M128-56L-100 56" class="cm-traffic"/>
 ${[-1,1].map(n=>mr(61*n,-29*n,`<path d="M-22 16l11-100 28-13 12 86-10 5-9-74-13 8-7 81z" fill="#2984a8" stroke="${xe}" stroke-width="4"/>
 <path d="M-16 12l8-94 26-13m-18 33l14-8" stroke="#81ffff" stroke-width="5"/>
 <circle cx="-8" cy="-85" r="4" fill="#fff"/><circle cx="18" cy="-98" r="4" fill="#ff6370"/>`)).join("")}
 <path d="M-139 48Q-93 3-69-54Q-6-22 53-114Q97-65 138-58" stroke="#62feff" stroke-width="3"/>
 <path stroke="#b1f6ff" stroke-width="2" d="M-112 17V44M-93-9V35M-44-45V11M-19-45V-1M7-61V-12M30-82V-28M90-78V-55M114-66V-57"/>
 <g transform="translate(-15 8) rotate(-26)"><path fill="#f43d50" stroke="${xe}" stroke-width="3" d="M-27-17H8l9 5h13V5h-57z"/><path fill="#ff8d63" d="M-25-16H7l6 5h-33z"/><path fill="#83fbff" d="M16-9h12v6H16z"/><circle cx="-16" cy="5" r="5" fill="${xe}"/><circle cx="23" cy="5" r="5" fill="${xe}"/></g>`,()=>`<path fill="#60203b" d="M-133 3L-2-57 132 4-2 66z"/>
 ${[[-69,1],[-27,-30],[64,-13]].map(([n,t])=>mr(n,t,`<path d="M-18 0l6-87h25l8 87z" fill="#6a2242" stroke="${xe}" stroke-width="5"/>
 <path d="M-15-8l5-76h7l-2 76z" fill="#ee4229"/><path d="M-15-70h30m-30 21h30m-30 20h30" stroke="#ffad57" stroke-width="8"/>
 <g transform="translate(0 -85)"><path d="M-13 1q-15-21-5-39l6 9q-3-17 9-29-3 13 7 21l10-12q-3 12 4 22t-6 28z" class="cm-flame" fill="url(#mapFire)"/>
 <path fill="#fff89b" d="M-7 0q-4-14 4-26l3 9 7-11q7 15 0 28z"/><path d="M-18 1h36" stroke="${xe}" stroke-width="8"/></g>`)).join("")}
 <path d="M-112 19v-48q0-12 13-12h33m146 65v-55h21q11 0 11 12V9" stroke="${xe}" stroke-width="22"/>
 <path d="M-112 19v-48q0-12 13-12h33m146 65v-55h21q11 0 11 12V9" stroke="#c24a48" stroke-width="14"/>
 <path d="M-60-57L4-87 67-57 78 17 8 56-70 20z" stroke="${xe}" stroke-width="5" fill="#743044"/>
 <path d="M8-2l61-28 7 46L8 53z" fill="#331933"/>
 <path d="M-62-59v24L6-6l63-29v-24L6-30z" fill="#ff5425" stroke="${xe}" stroke-width="4"/>
 <path d="M-61-58L4-88 69-58 6-29z" fill="#fa6c1d" stroke="${xe}" stroke-width="5"/>
 <path d="M-41-58L4-79 52-58 7-38z" fill="#ffed36"/>
 <path d="M-43 33V3q6-22 33 4v40z" fill="url(#mapFire)" stroke="${xe}" stroke-width="5"/>
 <path d="M-34 32V0m12 39V5" stroke="#58182e" stroke-width="5"/>
 <path d="M15 15L67-9M15 31L67 7" stroke="#ffac33" stroke-width="6" stroke-dasharray="8 5"/>
 <path d="M-44 34l31 14-47 18-35-15z" fill="#ff4617"/><path d="M-35 37l17 8-47 18-16-7z" fill="#ffda32"/>`,()=>`${Ul(-78,-5,32,85,"#3d2765","#717fe6")}${Ul(77,-7,27,79,"#5e2959","#ed72d2")}${Ul(0,32,57,118,"#41197b","#a579f7")}
 <path d="M-80-87L0-126 80-87 0-48z" fill="#311959" stroke="#af91ff" stroke-width="5"/>
 <ellipse cx="0" cy="-88" rx="49" ry="18" fill="#763cad" stroke="#7ee6ff" stroke-width="4"/>
 <path d="M-29-87l13-26 4-35 12-31 13 31 4 35 14 26-29 11z" fill="#9a4cda" stroke="${xe}" stroke-width="4"/>
 <path d="M0-175v96l26-10-14-20-4-39z" fill="#422e88"/>
 <path d="M-22-145l21-10 25 10-25 11zM-25-121l26-10 23 10-24 11z" fill="#bdfbff" stroke="#6260ec" stroke-width="3"/>
 <g class="cm-flash"><path d="M-113-169l40 57 4-18 59 25-40-43-9 12zM115-175l-31 56-7-14-55 31 32-43 11 7z" fill="#e3f7ff" stroke="#ba73ff" stroke-width="2"/>
 <path d="M-3-141L25-183 6-178 15-197-18-166 0-165z" fill="#fff69a"/></g><circle cy="-150" r="7" fill="#efffff"/>`],cf="";function am(n,t){cf||(cf=rm());let e=["M186 491L75 435 75 401 395 241","M395 241L516 180 650 247 650 305 539 360 539 428 634 476","M634 476L919 334 919 253 814 201"].map((s,r)=>`<path stroke="${xe}" stroke-width="24" d="${s}"/><path stroke="#483660" stroke-width="15" d="${s}"/><path stroke="${t[r]?"#69ffd8":"#ffc542"}" stroke-width="5" stroke-dasharray="12 11" class="cm-track" d="${s}"/>`).join(""),i=Ko.map(([,,,,s,r,o],a)=>mr(r,o,`<g class="cm-site${n===a?" selected":""}"><path d="M-151 1v20L0 97 151 21V1" fill="#272146" stroke="${xe}" stroke-width="6"/>
 <path d="M0 94L148 19V3L0 76z" fill="#100b22"/>
 <path d="M-151 1L0-74 151 1 0 77z" stroke="${s}" fill="#252041" stroke-width="${n===a?6:3}"/>
 ${n===a?'<path d="M-164 1L0-81 164 1 0 84z" stroke="'+s+'" stroke-width="4" stroke-dasharray="16 7" class="cm-track"/>':""}
 ${om[a]()}</g>`)).join("");return`<svg class="cm-art" viewBox="0 0 1000 720" aria-hidden="true" stroke-linejoin="round">${sm}${cf}${e}${i}</svg>`}function hf(n){let t=Number.isInteger(n.zone)&&Ko[n.zone]?n.zone:0,e=n.cleared||[],i=n.zoneScores||[],[s,r,o,a,c]=Ko[t],l=Ko.map(([f,,,,h,u,d],x)=>`<button class="cm-pin" style="left:${u/10}%;top:${d/7.2}%;--pin:${h}" data-do="zone${x}" aria-pressed="${t===x}" aria-label="${f}${e[x]?"已击破":""}"><span><b>0${x+1}</b>${f}${e[x]?'<svg viewBox="0 0 24 24"><path d="M2 12l7 7L22 5" fill="none" stroke="currentColor" stroke-width="5"/></svg>':""}</span></button>`).join("");return`<div class="cm-shell" style="--hot:${c}">
 <div class="cm-street">${am(t,e)}${l}</div>
 <div class="cm-top"><button data-do="home" class="cm-back"><svg viewBox="0 0 24 24"><path d="M21 10H9l5-5-3-3L1 12l10 10 3-3-5-5h12z"/></svg>返回</button>
 <h1>街区地图</h1><span>已征服 <b>${e.filter(Boolean).length} / 4</b></span></div>
 <aside class="cm-dossier">
 <div class="cm-id">DISTRICT &nbsp; 0${t+1}<span>${e[t]?"已击破":"待挑战"}</span></div>
 <h2>${s}</h2><div class="cm-score"><span>街区最高分</span><b>${Number(i[t]||0).toLocaleString("en-US")}</b></div>
 <div class="cm-quest"><div><strong>首领</strong>${a}</div><div><strong>机关</strong>${r}</div><p>${o}</p></div>
 <div class="cm-actions"><small>${["橘焰","电鳗","野猪"][n.car]||"橘焰"} <em> / </em> ${n.hard?"狂热":"标准"}</small>
 <button class="cm-go" data-do="gozone">单区试跑 <svg viewBox="0 0 32 24"><path d="M0 2h8l9 10-9 10H0l9-10zm13 0h8l9 10-9 10h-8l9-10z"/></svg></button>
 <button class="cm-all" data-do="start">全程出击 <b>01 — 04</b></button></div></aside></div>`}var{min:eo,max:ji,cos:Ed,sin:Cd,hypot:vs,atan2:gr,abs:Qi,PI:Ad}=Math,Ri=[{name:"磁暴拆车厂",tool:"磁力弹球",hint:"冲撞青色磁球，让它吸怪弹射",verb:"弹射",goal:5,flag:"#55ffea"},{name:"雨夜高架",tool:"逆行重卡",hint:"先并线，等重卡靠近再迎头冲撞",verb:"劫车",goal:2,flag:"#5cdfff"},{name:"焚化炉核心",tool:"熔炉扫射",hint:"冲撞冰蓝阀门，冻结火线和敌群",verb:"冷却",goal:2,flag:"#64f3ff"},{name:"风暴天台",tool:"雷暴引擎",hint:"冲撞引雷塔，把红圈落雷还给敌人",verb:"引雷",goal:3,flag:"#c8a1ff"}],Qo=(n,t,e)=>eo(e,ji(t,n)),li=(n,t)=>({x:n,y:t,ox:n,oy:t,life:0,cool:0,vx:0,vy:0,last:-1});function Rd(n){let t=n.wave;n.missions||(n.missions=[0,0,0,0]);let i=[[[-25,-12],[25,12],[-3,14.5],[-20,8.6],[20,-8.6]],[[-18,-10],[18,10],[0,-14.5],[-24,5],[24,-5]],[[-27,0],[27,0],[0,15],[-12,-13.2],[12,13.2]],[[-25,12],[25,-12],[0,-13.5],[-16,-10],[16,10]]][t].map(([r,o])=>({x:r,y:o}));n.field={kind:t,lock:0,boxes:i.slice(0,3),gates:i.slice(3)};let s=n.field;t===0?s.orbs=[li(-5.4,1.4),li(5.4,1.4),li(0,-8.6),li(-20,-5),li(20,5)]:t===1?s.truck={x:0,y:0,dir:1,phase:"wait",timer:1.15,ally:!1,count:0}:t===2?(s.chill=0,s.angle=-.2,s.turn=1,s.active=!1,s.pulse=0,s.valves=[li(-7,-3.2),li(7,3.2),li(-21,2),li(21,-2)]):(s.rods=[li(-9,-5),li(9,5),li(-20,6),li(20,-6)],s.bolts=[],s.hack=0,s.timer=1.55)}function Fl(n,t,e,i){let s=n.wave,r=Ri[s],o=++n.missions[s],a=n.p,c=n.earn(i);n.sound("bonus"),o===r.goal?(n.score+=4500,a.hp=eo(a.max,a.hp+24),a.ammo=a.capacity,a.cool=0,n.pop(t,e-1.25,"达成！+4500","#ffe449",36,1.25),n.fxAdd("ring",a.x,a.y,"#8cffcb",4.8,.45),n.sound("build")):n.pop(t,e-1,r.verb+(c?" +"+c:""),r.flag,30,.86),n.cam=ji(n.cam,.24)}function lm(n,t,e){let i=n.p;for(let s of t.orbs){if(s.cool>0){s.cool-=e;continue}if(vs(s.x-i.x,s.y-i.y)<2.36&&i.dash>0&&i.dashNum!==s.last&&s.life<=2.38&&(s.vx=22*i.dx,s.vy=22*i.dy,s.last=i.dashNum,s.life=3.4,Fl(n,s.x,s.y,750),n.sparks(s.x,s.y,"#75fff9",12),n.sound("bounce")),!(s.life<=0)){if(s.life-=e,s.life<=0){n.blast(s.x,s.y,4.7,98,"#44fff5","field"),s.cool=2.1,s.vx=s.vy=0,s.x=s.ox,s.y=s.oy;continue}s.x+=s.vx*e,s.y+=s.vy*e,(Qi(s.x)>30.78||Qi(s.y)>16.78)&&(Qi(s.x)>30.78&&(s.vx*=-1),Qi(s.y)>16.78&&(s.vy*=-1),s.x=Qo(s.x,-30.78,30.78),s.y=Qo(s.y,-16.78,16.78),n.fxAdd("ring",s.x,s.y,"#69fffe",2.7,.24),n.sparks(s.x,s.y,"#ffdf5a",5),n.sound("clank"));for(let o of n.mobs){if(o.wait>0||!o.hp)continue;let a=s.x-o.x,c=s.y-o.y,l=vs(a,c)||.001;if(l<o.r+1.26&&!(o.magnet>n.t))o.magnet=n.t+.24,n.damage(o,o.kind===5?110:95,gr(s.vy,s.vx),12,"field"),n.fxAdd("bolt",s.x,s.y,"#62ffeb",.16,.14,0,o.x,o.y);else if(l<5.8&&o.kind!==5){let f=(6-l)*26*e/l;o.knx+=a*f,o.kny+=c*f}}}}}function cm(n,t,e){let i=t.truck,s=n.p;if(i.timer-=e,i.phase==="wait"){if(i.timer>0)return;i.dir=s.x>2?1:s.x<-2||i.count%2?-1:1,i.x=-i.dir*35.4,i.y=Qo(Math.round((s.y+s.vy*.09)/5)*5,-15,15),i.phase="alert",i.timer=1.26,i.ally=!1,i.count++,n.sound("horn");for(let r=0;r<5;r++)n.add(r===2?4:0,(-24+r*2.3)*i.dir,i.y+(r%2-.5)*2,.25+r*.04)}else if(i.phase==="alert")i.timer<=0&&(i.phase="run",n.sound("engine"));else{let r=!i.ally&&(s.x-i.x)*i.dir>3&&Qi(s.x-i.x)<10&&Qi(s.y-i.y)<3.3;if(i.x+=i.dir*(i.ally?31:r?n.hard?13:9.2:n.hard?22:20.5)*e,i.x*i.dir>35.7){i.phase="wait",i.timer=n.hard?.8:1.17;return}let o=(s.x-i.x)*i.dir;Qi(s.y-i.y)<(s.dash?3.18:2.15)&&o<4.62&&o>-3.9&&!i.ally&&(s.dash>0&&s.dx*i.dir<-.34?(i.ally=!0,i.dir*=-1,i.count++,Fl(n,s.x,s.y,1500),n.freeze=ji(n.freeze,.075),n.blast(s.x,s.y,6.8,140,"#66ffff","field"),s.ammo=eo(s.capacity,s.ammo+1),n.sound("hijack")):s.dash||n.hurt(n.hard?26:18,i.dir===1?0:Ad));for(let a of n.mobs)!a.hp||a.wait>0||a.truck===i.count||Qi(a.y-i.y)>a.r+(i.ally?3.7:1.1)||Qi(a.x-i.x)>a.r+3.3||(a.truck=i.count,n.damage(a,i.ally?370:37,i.dir===1?0:Ad,20,"field"),n.sparks(a.x,a.y,i.ally?"#61ffef":"#ff9758",4))}}function hm(n,t,e){let i=n.p;t.chill=ji(0,t.chill-e);for(let r of t.valves)if(r.cool=ji(0,r.cool-e),!(r.cool||!i.dash||vs(r.x-i.x,r.y-i.y)>2.32||r.last===i.dashNum)){r.last=i.dashNum,r.cool=9,t.chill=3.7,t.turn*=-1,t.pulse=1.24,Fl(n,r.x,r.y,1300),n.sound("cold"),n.fxAdd("ring",r.x,r.y,"#92ffff",21,.69),n.fxAdd("bolt",r.x,r.y,"#92ffff",.3,.31,0,0,0),n.enemyShots=[];for(let o of n.mobs)!o.hp||o.wait>0||(o.kind!==5?o.iced=n.t+2:(o.breach=n.t+2,o.heat=0,o.openUntil=n.t+.38),n.damage(o,o.kind===5?235:24,0,0,"field"))}if(t.chill>0){t.active=!1;return}if(t.pulse=(t.pulse+e)%5.5,t.active=t.pulse>=2.15,t.angle+=e*(t.active?n.hard?.62:.49:.09)*t.turn,!t.active)return;function s(r,o,a){let c=vs(r,o);if(c<1.27||c>28.5)return!1;let l=(gr(o,r)-t.angle)*3;return c*Qi(gr(Cd(l),Ed(l)))/3<a+.32}s(i.x,i.y,.43)&&n.hurt(n.hard?16:11,gr(i.y,i.x));for(let r of n.mobs)!r.hp||r.wait>0||r.melt>n.t||!s(r.x,r.y,r.r*.66)||(r.melt=n.t+.42,n.damage(r,37,gr(r.y,r.x),5,"field"))}function Ld(n,t){let e=n.field;!e||e.kind!==n.wave||n.grace>0||n.mode!=="run"||(um(n,e,t),e.kind===3&&fm(n,e,t),e.kind===0&&lm(n,e,t),e.kind===1&&cm(n,e,t),e.kind===2&&hm(n,e,t))}function fm(n,t,e){let i=n.p;t.timer-=e,t.hack=ji(0,t.hack-e);let s=()=>n.boss||n.nearest(i.x,i.y),r=(o,a,c,l)=>t.bolts.push({x:Qo(o,-31,31),y:Qo(a,-17,17),t:c,ally:l});for(let o of t.rods){if(o.cool=ji(0,o.cool-e),!i.dash||o.cool>0||vs(i.x-o.x,i.y-o.y)>2.56)continue;o.cool=7,t.hack=3.2,Fl(n,o.x,o.y,1450),n.sound("rod"),n.fxAdd("ring",o.x,o.y,"#66fffb",6,.45);let a=s();a&&n.fxAdd("bolt",o.x,o.y,"#7affff",.32,.33,0,a.x,a.y);let c=0,l=()=>{let f=c===0?a:n.mobs.filter(h=>h.hp>0&&!h.wait).at(-c)||a;return c++,f};for(let f of t.bolts)if(f.t>0&&!f.ally){let h=l();h&&(f.x=h.x,f.y=h.y),f.ally=!0}for(let f=0;f<3;f++){let h=l();r(h?.x??i.x,h?.y??i.y,.28+f*.16,!0)}n.boss&&(n.boss.breach=n.t+2,n.boss.heat=0,n.boss.openUntil=n.t+.46)}if(t.timer<=0){t.timer=n.hard?2.45:n.boss?2.85:3.45;let o=t.hack>0,a=gr(i.vy,i.vx),c=n.boss?.enraged?5:3;for(let l=0;l<c;l++){let f=o?l?n.mobs.at(-l):s():null,h=(l%2?1:-1)*Math.ceil(l/2)*4.2;r(f?.x??i.x+h*Ed(a),f?.y??i.y+h*Cd(a),1.1+l*.076,o)}o||n.sound("warn")}for(let o of t.bolts)if(o.t-=e,o.t<=0&&!o.done){o.done=!0,n.sound("thunder"),!o.ally&&vs(i.x-o.x,i.y-o.y)<3.2&&n.hurt(n.hard?28:17,gr(i.y-o.y,i.x-o.x)),n.sparks(o.x,o.y,o.ally?"#65ffff":"#eb72ff",12,1.3),n.fxAdd("ring",o.x,o.y,o.ally?"#55fffb":"#ef6388",o.ally?4.8:3.2,.31);for(let a of n.mobs)vs(a.x-o.x,a.y-o.y)<(o.ally?4.8:3.2)+a.r&&n.damage(a,o.ally?188:32,0,5,"field")}t.bolts=t.bolts.filter(o=>o.t>-.38)}function um(n,t,e){let i=n.p;t.lock=ji(0,t.lock-e);for(let o of t.boxes)o.used||vs(o.x-i.x,o.y-i.y)>2.08||(o.used=!0,n.stats.stashes++,n.sound("stash"),n.score+=1800,i.hp=eo(i.max,i.hp+20),i.ammo=i.capacity,i.cool=0,n.energy=eo(100,n.energy+23),n.pop(i.x,i.y-1,"补给到手！","#91ff88",32,.86),n.fxAdd("ring",i.x,i.y,"#c6ff63",4,.5),n.sparks(i.x,i.y,"#72ff97",10));if(!i.dash||t.lock>0)return;let s=t.gates.findIndex(o=>vs(o.x-i.x,o.y-i.y)<1.93);if(s<0)return;let r=t.gates[1-s];i.x=r.x,i.y=r.y,i.inv=ji(i.inv,.95),i.ammo=eo(i.capacity,i.ammo+1),t.lock=2.4,n.pathHistory.length=0,n.stats.gates++,n.sound("gate"),n.blast(i.x,i.y,6,98,"#cf85ff","field"),n.pop(i.x,i.y,"穿梭！","#f9bcff",32,.6),n.jump=n.stepID,n.chainTime=ji(n.chainTime,1.92)}var Te=Math.PI*2,ie=(n,t,e)=>Math.min(e,Math.max(t,n)),Nt=32,Et=18,{hypot:Qe,cos:qe,sin:$e,atan2:qn,abs:Vs,max:gn,min:_s,PI:jo}=Math,xr=[["scatter","霰弹风暴","每轮多射 2 发，扇形扫射","散射","FAN","#ffce27"],["saw","环形电锯","环绕锯片 +1，贴身切割","切割","SAW","#59f9f0"],["nitro","氮气弹射","冲刺容量 +1，充能更快","冲撞","N₂O","#ff7440"],["bomb","高爆废铁","击毁时增加 19% 连爆概率","爆破","TNT","#ff754a"],["arc","高压跳电","命中后有 64% 概率跳电","连锁","ARC","#5cdcff"],["burst","蜂巢导弹","自动发射追踪火箭，范围爆破","制导","RPG","#ff5986"],["drill","穿甲弹头","子弹多穿透 1 台，伤害 +25%","火力","AP","#fff3a3"],["gear","超频机枪","射速 +35%，子弹加速","速射","RPM","#8af05d"],["plate","装甲焊补","装甲上限 +35，立即修复 65","维修","HP","#76ef97"],["flare","燃烧尾迹","冲刺留火，灼烧追兵","灼烧","HOT","#ff7754"],["charge","爆裂车头","撞击波变大，冲刺伤害 +45%","冲撞","RAM","#ffc72b"],["collect","磁暴回收","吸附范围 +70%，每 15 件多修 4 点","吸附","MAG","#64ecf8"]],ts=[{id:"cat",name:"橘焰",title:"双涡轮",desc:"两段冲刺 · 撞穿整排",color:"#ffd22c"},{id:"shark",name:"电鳗",title:"特斯拉",desc:"自带电弧 · 射速更快",color:"#57eeff"},{id:"boar",name:"野猪",title:"铁皮重装",desc:"重装锯片 · 额外 50 甲",color:"#ff79bc"}],ci=Ri.map(n=>n.name),Hs=["铁钳看门犬","暴风机库","拆迁大王","雷冠天龙"];var Id=["#d382ff","#ff6339","#f14b80","#ff59ba","#ffc937","#ff4e33"],dm=[[15,.54,3.3,10,40],[28,.63,4.65,14,75],[80,1,2.28,20,140],[28,.65,2.9,14,105],[12,.66,2.45,9,85],[720,1.95,2.8,22,1500]],ta=class{constructor(t=728,e=0,i=!1,s=-1){this.practice=s,this.seed=t|0||42,this.car=e,this.hard=i,this.stepID=0,this.mode="run",this.age=0,this.t=0,this.wave=0,this.round=0,this.index=1,this.pulse=0,this.level=1,this.xp=0,this.goal=17,this.nextOffer=4.15,this.park={x:0,y:1.4,t:0},this.artillery=7,this.ramChain=0,this.kills=0,this.cash=0,this.score=0,this.p={x:0,y:1.4,dx:0,dy:0,vx:0,vy:0,a:-jo/2,hp:e===2?160:110,max:e===2?160:110,inv:0,dash:0,fire:0,ammo:e===0?2:1,capacity:e===0?2:1,cool:0,dashNum:0},this.mobs=[],this.shots=[],this.enemyShots=[],this.loot=[],this.mark=[],this.fx=[],this.text=[],this.patches=[],this.saws=[],this.power={},this.energy=0,this.rage=0,this.combo=0,this.chainTime=0,this.topCombo=0,this.god=0,this.slow=0,this.freeze=0,this.hurtFX=0,this.cam=0,this.flash=0,this.launch=1.5,this.spawntime=.7,this.choices=[],this.sounds=[],this.banner=null,this.reroll=1,this.boss=null,this.bosses=0,this.stats={rush:0,perfect:0,escapes:0,stashes:0,gates:0,counters:0,dashes:0,rams:0,super:0,hurt:0,k:0},this.grace=0,this.spawnCount=0,this.cancelDash=0,e===1&&(this.power.arc=1),e===2&&(this.power.saw=1),s>=0&&(this.wave=s,s===2&&(this.p.y=4.2,this.p.x=-1.65),s>=1&&(this.power.scatter=1,this.power.gear=1,this.power.charge=1),s===3&&(this.power.drill=1,this.power.scatter=2,this.power.saw=1),s>=2&&(this.power.burst=1,this.power.nitro=1,this.power.arc=1,this.p.ammo++,this.p.capacity++)),this.startWave()}rng(){return this.seed=Math.imul(1664525,this.seed)+1013904223>>>0,this.seed/4294967296}sound(t){this.sounds.length<18&&!this.sounds.includes(t)&&this.sounds.push(t)}say(t,e="",i="#ffd128",s=1.35){this.banner={big:t,small:e,color:i,time:s,max:s}}pop(t,e,i,s="#fff",r=29,o=.68){this.text.length>=34&&this.text.shift(),this.text.push({x:t,y:e,msg:i,color:s,size:r,life:o,max:o})}fxAdd(t,e,i,s,r,o,a=0,c=0,l=0,f=0){this.fx.length>430&&this.fx.splice(0,40),this.fx.push({type:t,x:e,y:i,c:s,r,a,x2:c,y2:l,v:f,life:o,max:o})}sparks(t,e,i,s=7,r=1){for(let o=0;o<s;o++)this.fxAdd("spark",t,e,o%3?i:"#fff6be",(.05+this.rng()*.16)*r,.13+this.rng()*.29,this.rng()*Te,0,0,r*(2+this.rng()*8))}add(t,e,i,s=.46){let[r,o,a,c,l]=dm[t],f=t===5,h=f?[1050,1800,2820,4380][this.wave]*(this.hard?1.34:1):r*(1+.3*this.wave)*(this.hard?1.28:1),u=qn(this.p.y-i,this.p.x-e),d={id:++this.index,kind:t,x:ie(e,-Nt+o,Nt-o),y:ie(i,-Et+o,Et-o),r:f&&this.wave===3?2.45:o,hp:h,mh:h,a:u,s:a*(.93+this.rng()*.15)*(1+this.wave*.08)*(this.hard?1.15:1),d:c*(this.hard?1.56:1),value:l,wait:s,knx:0,kny:0,glow:0,attack:f?this.wave===0?.28:.62:.65+this.rng()*1.1,cast:0,run:0,turn:0,dashID:0,sawcd:0,flame:0,bomb:t===4,hit:0};return this.mobs.push(d),f&&(this.boss=d,this.huntStart=this.t+s),d}startWave(){this.strip=null,this.pathHistory=[],this.nextSample=0,Rd(this);let t=this.p;if(this.waveScore=this.score,this.waveStart=this.age,this.wave===2&&Qe(t.x,t.y)<3.2&&(t.y=4.2),this.frenzyAt=8,this.round=0,this.grace=0,this.spawntime=1,this.pulse=0,this.spawnCount=0,this.park.t=0,this.artillery=7-this.wave,this.wave){this.say(ci[this.wave],Ri[this.wave].hint,"#67fff9");for(let e=0;e<5;e++)this.group(3)}else{for(let e=0;e<3;e++)for(let i=0;i<3;i++)this.add(e===1&&i===1?4:0,(i-1)*1.55+e%2*.45,t.y-3.5-e*1.7,0);for(let e of[-1,1])for(let i=0;i<4;i++)this.add(i===1?4:0,e*(7.5+i*.87),t.y+1.35*(i-1.2),0)}}group(t){let e=this.p,i=this.rng()*Te,s=e.x+qe(i)*14,r=e.y+$e(i)*10;if(s=ie(s,-Nt+1,Nt-1),r=ie(r,-Et+1,Et-1),Qe(s-e.x,r-e.y)<7&&(s=e.x>0?e.x-11:e.x+11,r=ie(e.y+this.rng()*13-6.5,-16,16)),this.wave===1&&(s=e.x+(e.x>0?-1:1)*(10+this.rng()*6),r=ie(Math.round(r/5)*5,-15,15)),this.wave===2&&(s=ie(s,-29,29),r=ie(e.y+(r>=e.y?10:-10),-15,15),Qe(s-e.x,r-e.y)<6.4&&(r=e.y+(e.y>=0?-10:10))),this.wave===3){let a=this.t*.65+this.index*2.4;s=ie(e.x+qe(a)*13,-29,29),r=ie(e.y+$e(a)*11,-15,15),Qe(s-e.x,r-e.y)<7&&(s=e.x+(e.x>0?-11:11))}let o=this.rng();for(let a=0;a<t&&this.mobs.length<(this.hard?74:60);a++){let c=this.rng(),l=a===0&&o<.51?4:c<.1&&this.t>8?3:c<.225&&this.t>5?2:c<.39&&this.t>3?1:0;this.add(l,s+1.65*(a%3-1),r+1.52*(Math.floor(a/3)-.5),.5+a*.026)}}inc(t){return this.power[t]||0}offer(){let t=xr.filter(e=>this.inc(e[0])<3);this.choices=[];for(let e=0;e<3;e++){let i=t.filter(r=>!this.choices.includes(r)&&(e?!0:this.level===2?["saw","burst","arc","scatter"].includes(r[0]):this.p.hp<this.p.max*.36?r[0]==="plate":r[0]!=="plate"));i.length||(i=t.filter(r=>!this.choices.includes(r)));let s=i[Math.floor(this.rng()*i.length)];this.choices.push(s)}}rerun(){this.mode==="upgrade"&&this.reroll>0&&(this.reroll--,this.offer(),this.sound("level"))}choose(t){if(this.mode!=="upgrade"||!this.choices[t])return;let[e,i,,,s,r]=this.choices[t];this.power[e]=this.inc(e)+1;let o=this.p;e==="plate"&&(o.max+=35,o.hp=_s(o.max,o.hp+65)),e==="nitro"&&(o.capacity++,o.ammo=o.capacity,o.cool=0),this.mode="run",o.inv=gn(o.inv,.7),this.fxAdd("ring",o.x,o.y,r,4,.45),this.pop(o.x,o.y,i,r,34),this.sound("build"),this.choices=[],this.launch=.34}earn(t){let e=this.boss?this.t-this.huntStart:0,i=Math.round(t*ie((24-e)/6,0,1));return this.score+=i,i}get bounty(){return this.boss?Math.max(0,Math.ceil((18-Math.max(0,this.t-this.huntStart))*10-1e-7))*240:0}get duration(){return this.practice>=0?12:[18,20,22,24][this.wave]-(this.hard?2:0)}get recharge(){return 1.48/(1+.19*this.inc("nitro"))}get phase(){return this.wave*2+ +!!this.boss+1}hurt(t,e){let i=this.p;if(i.inv>0||i.dash>0||this.mode!=="run"||this.grace>0)return;let s=Math.ceil(t*(this.rage>0?.5:1)*(this.car===2?.9:1));i.hp=gn(0,i.hp-s),this.stats.hurt+=s,i.inv=this.hard?.76:.88,this.combo=0,this.chainTime=0,this.cam=gn(this.cam,.41),this.hurtFX=.6,this.sound("hurt"),this.freeze=gn(this.freeze,.045),this.pop(i.x,i.y,"−"+s,"#ff5462",38),i.vx+=qe(e)*5,i.vy+=$e(e)*5,this.fxAdd("ring",i.x,i.y,"#ff4555",2,.36),i.hp<=0&&(this.mode="dead",this.sound("lose"),this.cam=0)}damage(t,e,i,s,r){if(t.hp<=0||t.wait>0||this.mode==="dead"||this.mode==="won")return;let o=t.kind===5;if(o){let c=this.t-(t.lastImpact??this.t);t.lastImpact=this.t,t.heat=gn(0,(t.heat||0)-c*(this.hard?.116:.145)),t.reactor>this.t&&["gun","saw","arc","burn","bomb"].includes(r)&&(e*=.27),r!=="ram"&&t.heat>.24&&!(t.openUntil>this.t)&&(e/=1+_s(6,(t.heat-.24)*22)),r==="ram"?(t.breach>this.t||this.pop(t.x,t.y-1.55,"破甲！","#fff690",30,.52),t.breach=this.t+1.6,t.coolPlate>this.t||(t.heat=0,t.openUntil=this.t+.38,t.coolPlate=this.t+1.6)):t.breach>this.t||(e*=.72),t.openUntil>this.t||(t.heat+=e/t.mh)}t.hp-=e,t.glow=.105,o&&t.hp>0&&!t.enraged&&t.hp<t.mh*.5&&(t.enraged=!0,this.pop(t.x,t.y-1.6,"过载！","#ff456e",34),this.warnAt(this.p.x,this.p.y,.96,2.44),this.sound("warn"),t.attack=_s(t.attack,.28),t.turn=.48,t.run=0,t.hit=0,t.reactor=this.t+.76);let a=s*(o?.045:t.kind===2?.5:1);t.knx+=a*qe(i),t.kny+=a*$e(i),t.hp<=0?(t.hp=0,this.kill(t,r,i)):(r==="ram"||r==="ult"||o&&this.stepID%4===0)&&this.pop(t.x,t.y,Math.round(e),r==="ram"?"#ffdb31":"#fff4c5",r==="ram"?38:25,.48)}blast(t,e,i,s,r,o,a=!0){if(this.fxAdd("boom",t,e,r,i*.71,.32),this.fxAdd("ring",t,e,r,i,.35),this.sparks(t,e,r,10,1.35),this.cam=gn(this.cam,.17),this.sound("boom"),a)for(let c of this.mobs){if(c.hp<=0||c.wait>0)continue;let l=Qe(c.x-t,c.y-e);l<=c.r+i&&this.damage(c,s*(1-.27*l/(i+1.8)),qn(c.y-e,c.x-t),10,o)}}kill(t,e,i){let s=this.p,r=t.kind===5,o=e==="ram";this.kills++,this.combo++,this.topCombo=gn(this.topCombo,this.combo),this.chainTime=2.25,o&&(this.stats.rams++,++this.ramChain===3&&!this.rage&&s.ammo<s.capacity&&(s.ammo++,this.sound("ready"),this.pop(s.x,s.y+.45,"冲刺 +1","#8fffff",28,.72)));let a=Math.round(t.value*(1+_s(5,Math.floor(this.combo/8)))*(this.rage>0?2:1)*(o?1.5:1));r?this.score+=a:this.earn(a),this.sound(o?"crack":"kill"),this.cam=gn(this.cam,o?.24:.06),this.sparks(t.x,t.y,o?"#ffe043":Id[t.kind],o?11:6,o?1.4:1),this.fxAdd("burst",t.x,t.y,Id[t.kind],t.r*1.5,.28,i),o&&(this.freeze=gn(this.freeze,.022),this.fxAdd("ring",t.x,t.y,"#fff7bc",1.69,.26)),this.rage<=0&&(this.energy=_s(100,this.energy+(o?6:1.96)+(t.kind===2?2:0)));let c=r?8:1;for(let l=0;l<c;l++){let f=this.rng()*Te;this.loot.push({x:t.x,y:t.y,vx:qe(f)*5,vy:$e(f)*5,age:0,heal:!l&&!r&&this.kills%(this.hard?103:53)===0,v:t.kind===2||t.kind===3?2:1})}if((this.combo===5||this.combo%10===0)&&(this.pop(s.x,s.y-1.33,this.combo+" 连爆!","#ffe53f",42,.86),this.sound("streak")),!r&&(t.bomb||this.inc("bomb")&&this.rng()<this.inc("bomb")*.19)&&this.mark.push({x:t.x,y:t.y,r:t.bomb?4.55:3.55,life:.083,kind:"explode",d:47+this.inc("bomb")*13}),r){let l=this.bounty;if(this.stats.rush+=l,this.score+=l,this.smash={x:t.x,y:t.y,time:this.age},this.boss=null,this.bosses++,this.sound("bossdown"),this.blast(t.x,t.y,8,190,"#ffec52","ult"),this.freeze=.12,this.cam=.8,this.flash=.47,this.enemyShots=[],this.mark=this.mark.filter(f=>f.kind==="explode"),s.inv=2,s.hp=_s(s.max,s.hp+29),s.ammo=s.capacity,s.cool=0,this.reroll++,this.say(l?"速杀 +"+l:"首领击破！",this.practice<0&&this.wave<3?"下一站　"+ci[this.wave+1]:"最后一击","#ffd521",1.92),this.clearedZone={index:this.wave,score:this.score-this.waveScore,time:this.age-this.waveStart},this.wave>=3||this.practice>=0)this.mode="won",this.score+=1e4+Math.round(s.hp*50),this.sound("win");else{this.strip=null,this.wave++,this.grace=1.92,this.round=0;for(let f of this.mobs)f.hp=0;this.shots=[],this.mark=[],this.patches=[],this.energy=_s(100,this.energy+12)}}}dash(t,e){let i=this.p;if(i.dash>.045||this.mode!=="run"||i.ammo<=0&&this.rage<=0)return!1;let s=Qe(t,e)<.15?i.a:qn(e,t);return this.rage<=0&&i.ammo--,this.ramChain=0,i.dash=.225,i.dashNum++,i.a=s,i.dx=qe(s),i.dy=$e(s),i.inv=gn(i.inv,this.rage>0?.45:.275),this.stats.dashes++,this.cam=.18,this.sound("dash"),this.fxAdd("ring",i.x,i.y,"#55ffff",2,.29),this.sparks(i.x,i.y,"#64eeff",12,1.1),!0}ult(){if(this.mode!=="run"||this.energy<100||this.rage>0||this.grace>0)return;let t=this.p;this.energy=0,this.rage=6.4,this.stats.super++,this.enemyShots=[],this.flash=.23,t.inv=1.3,this.blast(t.x,t.y,10,139,"#00ffff","ult"),this.cam=.7,this.freeze=.07,this.say("暴走！","无限冲刺　·　双倍火力","#6fffff",1),this.sound("ult")}nearest(t,e,i=0,s=100,r=null){let o=null,a=s*s;for(let c of this.mobs)if(c.wait<=0&&c.hp>0&&c.id!==i&&(!r||!r.includes(c.id))){let l=(t-c.x)**2+(e-c.y)**2;l<a&&(a=l,o=c)}return o}fire(t,e,i,s=!1,r=0){let o=s?13:24+this.inc("gear")*2;this.shots.push({x:t,y:e,a:i,v:o,rocket:s,life:s?2.5:1.21,r:s?.27:.185,hits:[],pierce:this.inc("drill"),age:-r})}spit(t,e,i,s=5.6,r=!1){this.enemyShots.push({x:t,y:e,a:i,v:s,life:6,r:r?.325:.223,d:r?17:10})}warnAt(t,e,i,s){this.mark.push({x:ie(t,-Nt,Nt),y:ie(e,-Et,Et),r:s,life:i,max:i,kind:"mine"})}barrage(t){let e=this.p,i=this.park;if(Qe(e.x-i.x,e.y-i.y)>2.9&&(i.x=e.x,i.y=e.y,i.t=0),i.t+=t,this.artillery-=t,i.t<2.3&&this.artillery>0)return;i.t=0;let s=this.hard?.77:1.02;if(this.artillery=this.hard?3.64-.5*this.wave:7.6-1.4*this.wave,this.warnAt(e.x,e.y,s,2.54),this.hard){let r=qn(e.vy,e.vx);for(let o of[-1,1]){let a=o*3.6;this.warnAt(e.x+qe(r)*6.2-$e(r)*a,e.y+$e(r)*6.2+qe(r)*a,s+.13,2.18)}}(this.hard||this.wave>0)&&this.warnAt(e.x+ie(e.vx*.56,-4,4),e.y+ie(e.vy*.56,-4,4),s+.28,2.32),this.sound("warn")}bossMove(t,e){let i=this.p,s=this.wave;if(t.hit>0){t.hit-=e,t.hit<=0&&(t.hit=0,t.run=.51,t.knx=0,t.kny=0,this.sound("growl"));return}if(t.turn>0){if(t.turn-=e,t.turn<=0){if(t.turn=0,s===1){for(let a of[-1,1]){let c=t.a+a*1.2;this.add(1,t.x+qe(c)*2.65,t.y+$e(c)*2.65,.43);for(let l=-2;l<=2;l++)this.spit(t.x,t.y,t.a+a*.7+l*.178,7.3,l===0)}this.fxAdd("ring",t.x,t.y,"#ff668d",3.2,.51),this.sound("volley");return}let o=s===3?20:10+4*s;for(let a=0;a<o;a++)this.spit(t.x,t.y,t.a+a*Te/o,5.6+s*.73,a%4===0);if(s===2)for(let a=0;a<5;a++)this.spit(t.x,t.y,t.a+(a-2)*.19,8+s);this.fxAdd("ring",t.x,t.y,"#ff668d",3.2,.51),this.sound("volley")}return}if(t.run>0){t.run-=e,t.x+=qe(t.a)*e*24,t.y+=$e(t.a)*e*24,(t.run<=0||Vs(t.x)>Nt-1.95||Vs(t.y)>Et-1.95)&&(t.run=0,this.blast(t.x,t.y,3.4,0,"#ff5945","enemy",!1),Qe(i.x-t.x,i.y-t.y)<3.85&&this.hurt(20,t.a));return}let r=qn(i.y-t.y,i.x-t.x);if(t.a=r,t.attack-=e,t.attack<=0)if(t.attack=gn(.68,1.31-s*.12-(t.enraged?.32:0)-(this.hard?.2:0)),t.cast++,s===3){let o=this.field;if(t.cast%3===1)t.hit=.84,this.sound("warn");else if(t.cast%3===2)t.turn=.52,this.sound("warn");else{o.timer=.25;let a=qn(i.y-t.y,i.x-t.x);for(let c=0;c<5;c++){let l=a+(c-2)*.44;this.add(c%2?3:1,t.x+4.4*qe(l),t.y+4.4*$e(l),.61)}this.pop(t.x,t.y-1.9,"雷群！","#bfeaff",32,.7),this.sound("warn")}}else if(s===1)if(t.cast%2===1)t.turn=.52,this.sound("warn");else{let o=ie(i.y+i.vy*.2,-16,16);for(let a=-3;a<=3;a++)this.warnAt(i.x+3.5*a,o,1.02+.085*(a+3),1.9);this.sound("warn")}else if(s===2&&t.cast%3===1){let o=this.field;o.chill<=0&&(o.turn*=-1,o.pulse=.47),t.turn=.52,this.sound("warn");for(let a=0;a<8;a++)this.warnAt(t.x+qe(a*jo/4)*5,t.y+$e(a*jo/4)*5,1.17,1.58)}else if(t.cast%3===1||s===0&&t.cast%3===2)t.hit=.84-s*.08,this.sound("warn");else if(t.cast%3===2||s===0)t.turn=.52,this.sound("warn");else{for(let o=0;o<3+s;o++)this.mark.push({x:ie(i.x+(o?this.rng()*10-5:0),-Nt,Nt),y:ie(i.y+(o?this.rng()*10-5:0),-Et,Et),r:2.21,life:.9+.12*o,max:.9+.12*o,kind:"mine"});this.sound("warn")}if(s===1){let o=ie((Qe(i.x-t.x,i.y-t.y)-6.5)*.35,-1,1),a=t.enraged?-1:1;t.x+=(qe(r)*o-$e(r)*a)*t.s*e,t.y+=($e(r)*o+qe(r)*a)*t.s*e}else Qe(i.x-t.x,i.y-t.y)>3&&(t.x+=qe(r)*t.s*e,t.y+=$e(r)*t.s*e)}updateMobs(t){let e=this.p,i=this.mobs;for(let s=0;s<i.length;s++){let r=i[s];if(r.hp<=0)continue;if(r.glow=gn(0,r.glow-t),r.sawcd-=t,r.flame-=t,r.wait>0){r.wait-=t,r.kind===5&&r.wait<=0&&(this.huntStart=this.t);continue}let o=r.kind===5,a=Qe(r.x-e.x,r.y-e.y)||.01,c=qn(e.y-r.y,e.x-r.x);if(r.iced>this.t){e.dash>0&&r.dashID!==e.dashNum&&a<2.18+r.r+.18*this.inc("charge")&&(r.dashID=e.dashNum,this.damage(r,175*(1+this.inc("charge")*.45),e.a,12,"ram"));continue}if(o)this.bossMove(r,t);else{let f=r.s;r.attack-=t,r.kind===3?r.attack<.5&&r.attack>0?f=0:r.attack<=0?(this.spit(r.x,r.y,r.a,this.hard?9:7.4),(this.wave===2||this.hard)&&(this.spit(r.x,r.y,r.a-.17,6.5),this.spit(r.x,r.y,r.a+.17,6.5)),r.attack=2.7,f=0,this.sound("spit")):(r.a=c,f*=a<6?-1:a>9?1:0):r.kind===1?r.run>0?(r.run-=t,f=15.3):r.hit>0?(r.hit-=t,f=0,r.hit<=0&&(r.hit=0,r.run=.39,r.attack=1.9)):(r.a=c,r.attack<0&&a<10&&(r.hit=.47,f=0)):r.a=c,r.x+=qe(r.a)*f*t,r.y+=$e(r.a)*f*t}r.x+=r.knx*t,r.y+=r.kny*t,r.knx*=.88,r.kny*=.88;for(let f=s+1;f<i.length;f++){let h=i[f];if(h.hp<=0||h.wait>0)continue;let u=r.x-h.x,d=r.y-h.y,x=(r.r+h.r)*.93;if(Vs(u)>x||Vs(d)>x)continue;let g=Qe(u,d)||.001;if(g>=x)continue;let m=(x-g)*.41/g;o||(r.x+=u*m,r.y+=d*m),h.kind!==5&&(h.x-=u*m,h.y-=d*m)}r.x=ie(r.x,-Nt+r.r,Nt-r.r),r.y=ie(r.y,-Et+r.r,Et-r.r);let l=Qe(r.x-e.x,r.y-e.y);if(l<2.18+r.r+.18*this.inc("charge")&&e.dash>0&&r.dashID!==e.dashNum){r.dashID=e.dashNum;let f=o&&lf(this,r);f&&(r.hit=0,r.run=0,r.attack=gn(r.attack,.68)),this.damage(r,(f?245:this.rage>0?158:98)*(1+this.inc("charge")*.45),e.a,20,"ram"),o&&(this.cam=.46,this.sound("crack"),this.freeze=.045)}else l<r.r+.84&&!e.dash&&(this.hurt(r.d,c),o||(r.knx=-qe(c)*10,r.kny=-$e(c)*10));if(this.saws.length&&r.sawcd<=0){for(let f of this.saws)if(Qe(f.x-r.x,f.y-r.y)<r.r+.65){this.damage(r,31+10*this.inc("saw"),c+jo,8,"saw"),r.sawcd=.21,this.sparks(f.x,f.y,"#6affff",4);break}}r.flame<=0&&this.patches.some(f=>Qe(r.x-f.x,r.y-f.y)<r.r+1.23)&&(r.flame=.25,this.damage(r,12+this.inc("flare")*10,c,0,"burn"))}}shoot(t){let e=this.p;if(e.fire-=t,this.launch-=t,e.fire<=0||this.launch<=0){let i=this.nearest(e.x,e.y);if(i){let s=qn(i.y-e.y,i.x-e.x);if(e.aim=s,e.fire<=0){e.fire=.221/(1+.35*this.inc("gear")+(this.car===1?.17:0))/(this.rage>0?2.2:1);let r=this.inc("scatter")+(this.rage>0?1:0);for(let o=-r;o<=r;o++)this.fire(e.x,e.y,s+o*(.144+.027*r));this.sound("gun")}if(this.inc("burst")&&this.launch<=0){let r=this.inc("burst");this.launch=1.35;for(let o=0;o<r+1;o++)this.fire(e.x,e.y,s+(o-r*.5)*.74,!0,o*.074);this.sound("missile")}}}for(let i of this.shots)if(i.age+=t,!(i.age<0)){if(i.life-=t,i.rocket){let s=this.nearest(i.x,i.y);if(s){let r=qn(s.y-i.y,s.x-i.x)-i.a;i.a+=qn($e(r),qe(r))*.15}}if(i.x+=qe(i.a)*i.v*t,i.y+=$e(i.a)*i.v*t,Vs(i.x)>Nt+1||Vs(i.y)>Et+1){i.life=0;continue}for(let s of this.mobs){if(s.hp<=0||s.wait>0||i.hits.includes(s.id)||Qe(i.x-s.x,i.y-s.y)>s.r+i.r)continue;if(i.rocket){this.blast(i.x,i.y,3.45,48+this.inc("burst")*12,"#ff8c2b","bomb"),i.life=0;break}let r=this.rng()<.105;if(this.damage(s,i.counter?i.perfect?145:65:16*(1+.25*this.inc("drill"))*(r?2:1),i.a,i.counter?8:2.62,"gun"),r&&this.pop(s.x,s.y,"暴击!","#ffce23",24,.52),this.sparks(i.x,i.y,"#ffd456",3,.7),this.inc("arc")&&this.rng()<.64){let o=s,a=[s.id];for(let c=0;c<this.inc("arc")+1;c++){let l=this.nearest(o.x,o.y,o.id,5.55,a);if(!l||a.includes(l.id))break;a.push(l.id),this.fxAdd("bolt",o.x,o.y,"#8fffff",.2,.145,0,l.x,l.y),this.damage(l,15+this.inc("arc")*3,0,0,"arc"),o=l}}if(i.hits.push(s.id),i.hits.length>i.pierce){i.life=0;break}}}for(let i of this.enemyShots)if(i.life-=t,i.x+=qe(i.a)*t*i.v,i.y+=$e(i.a)*t*i.v,(Vs(i.x)>Nt||Vs(i.y)>Et)&&(i.life=0),Qe(i.x-e.x,i.y-e.y)<i.r+(e.dash?1.43:.74))if(i.life=0,!e.dash)this.hurt(i.d*(this.hard?1.4:1),i.a);else{let s=lf(this,i),r=this.boss?.wait<=0?this.boss:this.nearest(i.x,i.y),o=r?qn(r.y-i.y,r.x-i.x):i.a+jo;this.shots.push({x:i.x,y:i.y,a:o,v:34,rocket:!1,life:1.42,r:.27,hits:[],pierce:2,age:0,counter:!0,perfect:s}),this.sparks(i.x,i.y,"#69eefd",5),this.lastCounter!==e.dashNum&&(this.perfectID!==e.dashNum&&this.pop(i.x,i.y,"反弹！","#5efeff",32,.54),this.lastCounter=e.dashNum,this.sound("bounce"),this.earn(350)),this.stats.counters++}}pickup(t){if(this.mode!=="run")return;let e=this.p;for(let i of this.loot){i.age+=t;let s=e.x-i.x,r=e.y-i.y,o=Qe(s,r)||.01;if(i.age>.08&&(this.bosses>this.wave||this.grace>0||o<6.25*(1+.7*this.inc("collect"))||i.age>3||this.rage>0)){let a=_s(24,6+25*i.age);i.vx=s/o*a,i.vy=r/o*a}else i.vx*=.93,i.vy*=.93;if(i.x+=t*i.vx,i.y+=t*i.vy,o<1.29&&i.age>.095&&(this.xp+=i.v,this.cash++,i.dead=!0,this.sound("collect"),i.heal||this.inc("collect")&&this.cash%15===0)){let a=i.heal?11:this.inc("collect")*4;e.hp<e.max&&(e.hp=_s(e.hp+a,e.max),this.pop(e.x,e.y,"+"+a,"#72ff8c",31))}}this.level>=14&&(this.xp=this.goal),this.xp>=this.goal&&this.level<14&&this.mode==="run"&&this.t>=this.nextOffer&&!e.dash&&this.freeze<=0&&!this.banner&&!this.grace&&(this.xp-=this.goal,this.level++,this.goal=16+this.level*8,this.nextOffer=this.t+6.25,this.offer(),this.mode="upgrade",this.sound("level"))}step(t,e,i){if(this.mode!=="run")return;this.age+=t,this.stepID++;let s=this.p;for(let l of["hurtFX","flash","cam"])this[l]=gn(0,this[l]-t*(l==="cam"?1.95:1));if(this.freeze>0){this.freeze-=t;return}if(this.t+=t,this.rage=gn(0,this.rage-t),this.chainTime-=t,this.chainTime<=0&&(this.combo=0),this.banner&&(this.banner.time-=t)<=0&&(this.banner=null),s.inv=gn(0,s.inv-t),s.ammo<s.capacity&&(s.cool+=t,s.cool>=this.recharge&&(s.ammo++,s.cool=0,this.sound("ready"))),this.grace>0)this.grace-=t,this.grace<=0&&this.startWave();else{if(this.round+=t,this.spawntime-=t,(!this.wave||this.wave!==3&&this.hard&&!this.boss)&&this.barrage(t),this.round>this.duration&&!this.boss&&(this.add(5,ie(s.x+(s.x>0?-11:11),-28,28),ie(s.y-4,-15,15),.76),this.sound("boss"),this.say(Hs[this.wave],["横闪躲开二连扑，掉头冲撞破甲","躲过横排轰炸，冲进机翼内侧","喷火器即将反转，盯住蓝阀","撞亮引雷塔，让天龙自食其果"][this.wave],"#ff658a",1.32)),!this.wave&&!this.boss&&this.round>=this.frenzyAt&&this.frenzyAt<18&&this.mobs.length<22){this.frenzyAt+=8;let l=s.x>0?-1:1,f=ie(s.y+s.vy*.27,-Et+2.5,Et-2.5);for(let h=0;h<8;h++)this.add(0,s.x+l*(7+1.43*(h>>1)),f+(h%2?-.76:.76),.46+.026*h)}this.spawntime<=0&&(this.group((this.boss?3:5)+this.wave+(this.hard?1:0)+Math.floor(this.rng()*3)),this.spawntime=this.boss?1.36:1.02-.096*this.wave-(this.hard?.13:0))}let r=Qe(e,i);if(s.dash>0)s.vx=s.dx*41,s.vy=s.dy*41,this.stepID%2===0&&(this.fxAdd("trail",s.x,s.y,this.rage?"#48fffd":"#ffbf12",1,.215,s.a),this.inc("flare")&&this.patches.push({x:s.x,y:s.y,angle:s.a,life:1.39+.2*this.inc("flare")}));else{r>.15&&(s.a=qn(i,e));let l=(this.car===1?8.6:this.car===2?7.25:8.25)*(this.rage>0?1.23:1),f=gn(1,r);s.vx+=(e/f*l-s.vx)*.24,s.vy+=(i/f*l-s.vy)*.24}s.x+=s.vx*t,s.y+=s.vy*t;let o=ie(s.x,-Nt+1,Nt-1),a=ie(s.y,-Et+1,Et-1);s.dash>0&&(o!==s.x||a!==s.y)&&(o!==s.x&&(s.dx*=-1),a!==s.y&&(s.dy*=-1),s.a=qn(s.dy,s.dx),this.sparks(o,a,"#fff287",12),this.sound("bounce"),this.cam=.26,this.blast(o,a,3,35,"#ffdc65","ram")),s.x=o,s.y=a,Ld(this,t),wd(this,t);let c=this.inc("saw");this.saws=Array.from({length:c},(l,f)=>{let h=f*Te/c+this.t*4.85;return{x:s.x+qe(h)*2.43,y:s.y+$e(h)*2.43,a:this.t*9}}),this.shoot(t),this.updateMobs(t);for(let l of this.mark)l.life-=t,l.life<=0&&(l.kind==="explode"?this.blast(l.x,l.y,l.r,l.d,"#ffb026","bomb"):(this.blast(l.x,l.y,l.r,0,"#ff4059","enemy",!1),Qe(s.x-l.x,s.y-l.y)<l.r+.6&&this.hurt(this.hard?38:28,qn(s.y-l.y,s.x-l.x))));this.pickup(t),s.dash>0&&(s.dash-=t,s.dash<=0&&(s.dash=0,s.vx*=.17,s.vy*=.17,this.inc("charge")&&this.blast(s.x,s.y,2.7+.8*this.inc("charge"),38*this.inc("charge"),"#ffb923","ram")));for(let l of this.fx)l.life-=t,l.x+=qe(l.a)*l.v*t,l.y+=$e(l.a)*l.v*t,l.v*=.94;for(let l of this.text)l.life-=t,l.y-=t*1.65;this.fx=this.fx.filter(l=>l.life>0),this.text=this.text.filter(l=>l.life>0),this.shots=this.shots.filter(l=>l.life>0),this.enemyShots=this.enemyShots.filter(l=>l.life>0),this.mark=this.mark.filter(l=>l.life>0),this.patches=this.patches.filter(l=>l.life>0),this.mobs=this.mobs.filter(l=>l.hp>0),this.loot=this.loot.filter(l=>!l.dead)}};var Ws="#130e29",ia="#241934",Li="#474266",ln="#8295b9",Zn="#c9e9fa",Ce="#fffbe8",es="#fa365b",Gs="#a3164e",sn="#ff7a21",$n="#ffc329",Ii="#fff483",df="#237ee9",ns="#25eaff",ea="#88f766",Dd="#159970",ft=(n,t,e=0,i=Ws)=>'<path d="'+n+'" fill="'+t+'"'+(e?' stroke="'+i+'" stroke-width="'+e+'"':"")+"/>",Be=(n,t=2,e=Ws)=>ft(n,"none",t,e),kl=(n,t,e,i,s,r=0,o=Ws)=>'<ellipse cx="'+n+'" cy="'+t+'" rx="'+e+'" ry="'+i+'" fill="'+s+'"'+(r?' stroke="'+o+'" stroke-width="'+r+'"':"")+"/>",je=(n,t,e,i,s,r)=>kl(n,t,e,e,i,s,r),Mi=(n,t)=>'<g transform="'+n+'">'+t+"</g>",hi=(n,t)=>Mi("rotate("+n+" 64 64)",t),is=n=>n+Mi("translate(128 0) scale(-1 1)",n),ff=(n,t)=>Array.from({length:n},(e,i)=>hi(360*i/n,t)).join(""),Pi=(n,t)=>je(n,t,3.2,ln,1.7)+Be("M"+(n-1)+" "+(t+1)+"l2-2",1.6,Ce),xn=(n,t,e=1,i=Ce)=>Mi("translate("+n+" "+t+") scale("+e+")",ft("M0-11L2-2L9 0L2 2L0 11L-2 2L-9 0L-2-2Z",i)),no=(n,t,e,i)=>Mi("translate("+n+" "+t+") rotate(-39)",ft("M0 0L"+e+" -2V2Z",i)),na=(n,t=ns)=>Be(n,7,Ws)+Be(n,4,t)+Be(n,1.35,Ce),pf=(n,t,e)=>Mi("translate("+n+" "+t+")",ft("M-5 4L-20-6L-7-6L-12-21L0-12L6-28L8-13L21-18L13-5L24 0L9 4L5 16L-3 10L-17 15Z",e,2.8)+ft("M-6-2L-5-11L1-6L7-16L8-6L14-8L8 0L10 8L2 4L-6 9L-3 1Z",Ii)+je(2,-2,4,Ce));function pm(){return ft("M50 41V94H48V105Q64 114 80 105V94H78V41Z",sn,4)+ft("M50 41Q64 48 78 41V89Q64 97 50 89Z",es,2.7)+ft("M68 46L77 43V88L68 91Z",Gs)+ft("M52 44L58 46V90L52 88Z",sn)+Be("M55 51V72M55 77V81",2.8,Ii)+ft("M64 53L70 69H66V79H61V69H57Z",Ce)+kl(64,41,14,5,$n,3)+kl(64,40,9,2.5,Gs)+ft("M50 87Q64 95 78 87V96Q64 104 50 96Z",$n,2.7)+Be("M54 91V95M53 101V104",3,Ce)+Be("M72 92V96M73 101V104",4,Gs)}function mm(){let n=pm();return hi(9,is(Mi("translate(-28 -5) rotate(-22 64 88)",n))+ft("M64 71L49 48L37 45L45 39L34 10L53 27L56 17L61 24L70 4L75 30L94 20L80 42L89 39Z",sn,3)+ft("M60 58L48 35L58 40L55 29L64 34L70 20L71 38L82 32L69 58Z",Ii)+Mi("translate(0 6)",n))+xn(33,19,.83)+xn(109,86,.85,Ii)}function gm(){let n=ft("M47 30L54 14L71 10L65 17L66 25L58 35Z",ln,3.6)+ft("M50 28L55 16L67 12L60 18L59 24Z",Ce),t=ff(12,n)+je(64,64,39,Zn,3.1)+je(64,64,35,ln,2)+ft("M33 48Q38 36 51 32L86 90Q76 98 68 99Z M56 30L63 29L96 75L91 84Z",Ce)+ff(6,ft("M46 43Q53 34 65 34L61 39L52 44Z",Li,1.4))+je(64,64,24,Li,3)+je(64,64,18,df,2.8)+je(64,64,15,ns)+ft("M55 60L64 54L74 59V70L65 75L55 70Z",Li,3)+ft("M57 60L64 55L71 59L65 64Z",Zn)+ff(4,je(64,43,2,Ce));return hi(18,Mi("translate(2 5)",je(64,64,44,Ws))+t)+ft("M5 73Q1 29 48 12Q10 32 5 73M123 48Q127 91 83 116Q119 88 123 48",ns)+xn(46,27)+xn(85,97,.78)}function xm(){return Mi("translate(4 5) scale(.94)",hi(34,is(ft("M41 76L25 109L28 86L21 88L37 60Z",sn,3))+ft("M45 77L43 114L56 102L62 130L75 105L84 114L84 79Z",es,3)+ft("M49 83L49 104L57 96L63 121L72 96L78 105L78 82Z",sn)+ft("M54 83L63 111L74 82Z",Ii)+ft("M56 26V12L45 11V4H83V11L72 12V26Z",ln,3.6)+Be("M49 7H64M60 15V20",2.3,Ce)+ft("M39 37Q39 26 54 21H74Q89 26 89 37V79L79 88H49L39 79Z",es,4)+ft("M73 23L82 36V71L75 81H85L87 77V35L82 27Z",Gs)+ft("M42 36Q44 26 55 24L50 36V71H42Z",sn)+ft("M38 36H90V44H38ZM38 71H90V80H38Z",ln,3)+ft("M41 38H59V41H41ZM41 73H59V77H41Z",Ce)+ft("M70 47H57L48 60H60L56 70L78 54H66Z",Ii,2.5)+is(Pi(83,40)+Pi(83,76))+Be("M45 48V56",3,Ce)))+no(10,69,24,$n)+xn(92,29,.86)+xn(88,92,.8,Ii)}function ym(){return ft("M24 73L9 51L30 50L17 30L40 37L42 15L69 38L92 23L89 50L119 54L103 73L113 94L78 88L52 120L39 96L7 99Z",sn,3.5)+Be("M66 46Q67 12 97 26",10)+Be("M66 46Q67 12 97 26",4,$n)+pf(95,29,es)+hi(16,ft("M51 47V34H77V47",ln,4)+Be("M56 38V42M63 38V42",3,Zn)+je(64,75,37,ia,4.5)+ft("M30 79Q25 50 58 40Q82 39 94 62L71 54L51 62L45 84Z",Li)+ft("M34 83Q56 105 90 77L97 64Q106 110 63 110Q42 108 34 83Z",Gs)+ft("M40 96Q80 118 97 75Q89 125 40 96Z",es)+Be("M38 63Q41 52 54 48",5,Zn)+ft("M49 77Q45 57 66 56Q85 55 83 76L78 81V89H55V81Z",Ce,3.3)+ft("M54 66L64 71L62 77L55 76ZM79 66L69 71L71 77L78 76Z M62 91V82H65V91M69 91V82H72V91Z",Ws))+xn(43,53,.7)}function vm(){let n=ft("M31 64V38H43V64Z",$n,3)+[35,43,51,59].map((t,e)=>kl(37,t,13+e*.7,4.4,e%2?df:ns,2.5)+Be("M29 "+(t-1)+"h5",1.8,Ce)).join("")+je(37,27,10,ln,3)+je(34,24,5,Zn)+je(32,23,2,Ce);return hi(12,is(n)+ft("M19 64H109L113 78L103 104L85 111H43L25 104L15 78Z",Li,4)+ft("M19 66H109L106 77H22Z",ln)+ft("M99 80L93 102L78 108H50L33 102L28 80Z",ia,2)+is(ft("M19 74L36 77L40 97L25 96Z",df,2.5)+Pi(28,84)+Be("M28 99L37 104",3,ns))+na("M38 24L51 14L57 25L73 5L71 19L91 25")+ft("M70 21L32 76H56L42 119L93 57H69L88 21Z",ns,4.3)+ft("M71 25L40 72H61L54 100L83 61H63L82 25Z",Ce))+na("M16 56L6 46L16 43L11 28")+xn(91,18,.82)}function _m(){let n=ft("M47 59L32 79V98L56 88H72L96 98V79L81 59Z",es,4)+ft("M48 70L36 82V90L48 84ZM80 70L92 82V90L80 84Z",Gs)+ft("M54 88L49 117L59 108L64 132L73 107L80 114L74 89Z",sn,3)+ft("M58 89L64 119L72 89Z",Ii)+ft("M47 77V42Q47 21 64 3Q81 21 81 42V77L74 91H54Z",Zn,4)+ft("M68 37L79 32V76L72 88H62L69 73Z",ln)+ft("M50 43H56V70H50Z",Ce)+ft("M47 36Q50 17 64 3Q78 17 81 36L66 41Z",es,3.5)+ft("M51 35Q54 20 64 8L58 34Z",sn)+ft("M46 71H82V80H46Z",Li,2.5)+Be("M50 75H62",2,Ce)+je(64,55,10,Li,2.5)+je(64,55,6,ns)+je(62,53,2.8,Ce);return hi(40,is(Mi("translate(-3 19) scale(.51)",n))+n)+xn(94,25,.85)+no(14,82,37,es)}function bm(){return hi(42,ft("M60 9L50 33L45 56L45 79H83V56L78 33L68 9L64 2Z",$n,4)+ft("M65 9L77 58L80 66H69L62 44Z",sn)+[28,42,57].map((n,t)=>Mi("translate(64 "+n+") scale("+(1+t*.32)+")",ft("M-11 5L9-8L12-1L-10 11Z",ln,2)+ft("M-10 5L8-6L-1 2Z",Ce))).join("")+ft("M40 66H88V99H91V111H37V99H40Z",sn,4)+ft("M43 68H67V97H43ZM40 102H64V108H40Z",$n)+ft("M78 68H86V97H78ZM79 102H88V108H79Z",Gs)+Be("M42 73H86M42 96H86M39 100H89",2.7)+ft("M45 77H51V94H45ZM44 103H52V107H44Z",Ce)+is(ft("M35 36L23 61L31 58L24 102L38 64L32 65Z",$n)))+xn(86,29)+no(9,66,45,Ce)+no(55,117,39,$n)}function Mm(){let n=(t,e)=>Mi("translate("+t+" "+e+")",ft("M-9 0L-9 54L9 55L9 0Z",ln,3.3)+ft("M1 3H7V52H1Z",Li)+Be("M-5 5V42",2,Zn)+je(0,0,9,ln,3.3)+je(0,0,5,Ws)+je(0,0,2,sn));return hi(43,pf(49,18,$n)+pf(75,20,sn)+ft("M41 92L28 88L34 110L54 118H75L91 108L98 88L89 83Z",ia,4)+n(46,32)+n(82,32)+n(64,23)+n(64,44)+ft("M35 54Q64 68 93 54V65Q64 82 35 65Z",Li,3.5)+ft("M39 59L57 64V69L39 63Z",Zn)+ft("M30 71L64 81L98 71V94L64 109L30 94Z",Dd,4)+ft("M33 74L64 84V105L33 92Z",ea)+ft("M39 78L46 80L51 98L44 96Z M52 82L59 84L64 104L57 101Z",ia)+Pi(89,85)+Pi(77,90))+no(8,76,38,ea)+no(57,116,34,ea)+xn(76,41,.74)}function Sm(){return hi(13,ft("M15 26L64 10L113 26L109 68Q102 99 64 119Q26 99 19 68Z",Li,4.5)+ft("M19 29L64 14L109 29L103 56L64 105L23 61Z",Zn)+ft("M64 14L109 29L105 65Q98 93 64 114Z",ln)+ft("M27 35L64 23L101 35L96 66Q89 91 64 104Q39 91 32 66Z",Dd,3.5)+ft("M30 37L64 26V100Q41 88 35 65Z",ea)+ft("M75 33L96 39L92 59L72 90Z","#1ebe91")+ft("M55 38H73V52H87V70H73V85H55V70H41V52H55Z",Zn,3.6)+ft("M57 40H71V54H85V64H71V79H57V64H43V54H57Z",Ce)+is(Pi(23,31)+Pi(29,71))+Pi(64,110))+xn(42,21,1.09)+xn(101,82,1,ea)}function Tm(){return hi(17,ft("M54 112Q21 101 17 74Q13 55 25 41L34 62Q36 40 56 29Q66 21 58 5Q89 14 91 54L105 35Q104 51 112 67Q119 87 96 106Q82 117 54 112Z",es,4.5)+ft("M35 98Q15 80 23 57L34 75Q40 48 58 41Q72 33 70 19Q90 40 79 68L99 53Q95 65 106 76Q107 106 71 112Z",sn)+ft("M40 94Q25 79 38 73L44 84Q50 60 66 53L71 39Q83 61 72 75Q92 76 92 65Q103 92 84 106L63 112Z",$n)+ft("M54 104Q43 93 56 77L59 85L67 64L73 83L85 77Q86 108 65 111Z",Ii)+ft("M28 93L64 101L100 93L94 107L64 117L34 107Z",Li,3)+Be("M34 99L64 107L94 99",3,sn)+Be("M41 101L63 107",2,Ii))+ft("M33 35Q24 26 37 14Q43 28 33 35M7 88L14 76L17 92Z",sn)+xn(89,51,.86)}function wm(){let n=ft("M25 42L8 28L13 60L25 73L46 71Z",Zn,3.8)+ft("M12 35L16 57L27 69L34 60Z",ln)+ft("M21 44L36 28L64 36V83L24 75Z",sn,3.8)+ft("M24 43L36 31L60 38L50 51Z",Ii)+ft("M24 45L60 57L57 74L27 65Z",ia,3)+ft("M31 52L54 60L53 65L33 60Z",ns)+ft("M13 69L64 83V108L11 91Z",ln,3.6)+ft("M16 72L62 85V91L15 79Z",Zn)+ft("M27 65L42 70L32 106L24 87Z",Ce,3)+ft("M40 72L32 100L32 78Z",ln)+Pi(17,85)+Pi(47,90);return hi(-13,is(n)+ft("M54 35L64 23L74 35L73 77L64 85L55 77Z",$n,3)+ft("M64 28L71 36V76L64 81Z",sn)+ft("M53 74H75L64 117Z",Zn,4)+ft("M65 77H72L64 106Z",ln)+Be("M58 79L62 92",2,Ce))+xn(37,55,.8)+ft("M84 26L94 3L97 19L116 12L101 29Z",$n)}function Am(){let n=ft("M25 24H49V71A15 15 0 0 0 79 71V24H103V71A39 39 0 0 1 25 71Z",es,4)+ft("M92 26H101V71A37 37 0 0 1 28 79A33 33 0 0 0 92 71ZM41 29V73L47 81V29Z",Gs)+is(ft("M23 20H51V48H23Z",ln,3.8)+ft("M25 23H42V39H25Z",Ce)+Be("M27 42H46",3,Zn)+Be("M29 54V68",3,sn)+Pi(38,58))+ft("M56 97L60 91H68L72 97L68 104H60Z",$n,2.8)+je(64,97,3,Ws);return hi(30,na("M38 17L46 9L58 17L69 7L78 15L91 11")+na("M17 44L7 63L14 62L9 79")+na("M110 40L119 58L111 56L119 76")+n+ft("M64 26L53 54H63L59 72L76 45H66L73 26Z",ns,2.8))+xn(71,17,1)+xn(21,77,.8,ns)}var Pd={scatter:mm,saw:gm,nitro:xm,bomb:ym,arc:vm,burst:_m,drill:bm,gear:Mm,plate:Sm,flare:Tm,charge:wm,collect:Am},uf=new Map;function mf(n){if(!Object.prototype.hasOwnProperty.call(Pd,n))return"";if(!uf.has(n)){let t='<svg class="equipment" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="0 0 128 128" stroke-linejoin="round" stroke-linecap="round">'+Pd[n]()+"</svg>";uf.set(n,t)}return uf.get(n)}var Nd={cat:"M2 4l6 3q4-1.6 8 0l6-3v10q0 7-10 7T2 14zM5 12q1 5 5 3l0-1zM19 12q-1 5-5 3l0-1zM10.5 17l1.5 1.5 1.5-1.5z",skull:"M3 12a9 9 0 1 1 18 0v4l-3 1v4h-3v-3h-2v3h-2v-3H9v3H6v-4l-3-1z M6 10v4h4v-2zm12 0-4 2v2h4z",pause:"M5 4h5v16H5zM14 4h5v16h-5z",play:"M5 2l16 10L5 22z",go:"M2 4h6l6 8-6 8H2l6-8z M11 4h6l6 8-6 8h-6l6-8z",back:"M21 10H9l5-5-3-3L1 12l10 10 3-3-5-5h12z",sound:"M1 8h5l6-5v18l-6-5H1zM15 8l1-2a7 7 0 0 1 0 12l-1-2a5 5 0 0 0 0-8M18 4l1-2a12 12 0 0 1 0 20l-1-2a10 10 0 0 0 0-16",muted:"M1 8h5l6-5v18l-6-5H1zM14 9l2-2 3 3 3-3 2 2-3 3 3 3-2 2-3-3-3 3-2-2 3-3z",full:"M2 2h8v3H5v5H2zm12 0h8v8h-3V5h-5zM2 14h3v5h5v3H2zm17 0h3v8h-8v-3h5z",cup:"M6 2h12v2h5v3q0 7-7 7l-2 2v2h5v3H5v-3h5v-2l-2-2Q1 14 1 7V4h5zM4 7q0 3 3 4L6 7zm16 0h-2l-1 4q3-1 3-4",car:"M1 11l3-7h16l3 7v9h-5v-2H6v2H1zm4-1h14l-1.6-3H6.6zM4 13v2h5v-2zm11 0v2h5v-2z",bolt:"M11 1h10l-7 9h7L5 24l4-11H3z",rotate:"M3 8l1-5 6 2-3 1a7 7 0 0 1 12 5h-3a4 4 0 0 0-7-3l2 2zM21 16l-1 5-6-2 3-1a7 7 0 0 1-12-5h3a4 4 0 0 0 7 3l-2-2z",shield:"M12 1l10 4-1 9q-2 5-9 9-7-4-9-9L2 5zm0 4v13q6-4 6-10z",star:"M10 0l4 7 9-4-5 8 6 5-8 1-1 7-6-6-8 3 4-8-5-5 9 1z",saw:"M12 0l3 4 5-1-1 5 5 4-5 3 2 6-6-1-3 4-3-5-6 2 1-6-4-3 5-3-2-6 6 1z M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0",fire:"M11 1q9 6 5 10l4-4q6 14-8 16Q1 22 3 11L7 14Q6 8 11 1M9 17q0 5 5 2l-1-6z",wrench:"M2 2l5 5 2-2-4-5q10-1 8 9l9 9-5 5-9-10Q-1 14 2 2",target:"M10 0h4v3q6 1 7 7h3v4h-3q-1 6-7 7v3h-4v-3q-6-1-7-7H0v-4h3q1-6 7-7zM6 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0 M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",magnet:"M2 3h6v10a4 4 0 0 0 8 0V3h6v10a10 10 0 0 1-20 0z M3 6v2h4V6zm14 0v2h4V6z",scatter:"M1 2l7 3 2 8-7-4zm11-2 3 5v8H9V5zm11 2-2 7-7 4 2-8zM9 15h6v8H9z",rocket:"M3 11l6-3Q15 1 23 1q0 8-7 14l-3 6-2-5-3 2-2-2 2-3z M14 8a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M1 23l3-6 3 3z"},cn=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+Nd[n]+'"/></svg>';var fi=n=>Number(n).toLocaleString("en-US"),io=n=>[Math.floor(n/60),Math.floor(n%60)].map(t=>("0"+t).slice(-2)).join(":"),Dn=(n,t,e,i="")=>'<button class="btn '+i+'" data-do="'+n+'">'+(e?cn(e):"")+"<span>"+t+"</span></button>",Ol=(n="开始暴走")=>'<button class="start" data-do="start"><span>'+n+"</span>"+cn("go")+"</button>";Object.assign(Nd,{map:"M1 5L8 2L16 5L23 2V19L16 22L8 19L1 22ZM7 6L4 7V18L7 17ZM10 6V17L15 19V8ZM18 7V18L20 17V6Z",calendar:"M3 4H6V1H9V4H15V1H18V4H21V22H3ZM6 10V19H18V10ZM11 10L13 13H17L14 15L15 18L12 16L9 18L10 15L7 13H11Z",settings:"M10 1H14L15 4L18 5L21 4L23 8L20 10V14L23 16L21 20L18 19L15 20L14 23H10L9 20L6 19L3 20L1 16L4 14V10L1 8L3 4L6 5L9 4ZM8 12A4 4 0 1 0 16 12A4 4 0 1 0 8 12",share:"M2 5H10V8H5V19H17V15H20V22H2ZM11 14Q12 7 16 6V2L23 8L16 14V10Q11 11 8 16Z"});function xf(n,t){let e=[["sound",t.muted?"muted":"sound",t.muted?"开启声音 M":"静音 M"],["full","full","全屏 F"]];return n==="home"&&e.unshift(["help","?","玩法 H"],["settings","settings","设置"]),n==="run"&&(e=[["pause","pause","暂停 Esc"]]),["upgrade","dead","won","finish","settings"].includes(n)&&(e=[]),e.map(([i,s,r])=>'<button class="tool" title="'+r+'" aria-label="'+r+'" data-do="'+i+'">'+(s==="?"?"?":cn(s))+"</button>").join("")}var Ud=n=>n.daily?"每日挑战 · "+String(n.daily).slice(4,6)+"/"+String(n.daily).slice(6,8):n.practice>=0?"单区试跑":n.hard?"狂热":"标准",gf=n=>{let t=xr.filter(([e])=>n.power?.[e]).sort((e,i)=>n.power[i[0]]-n.power[e[0]]);return t.length?'<div class="kit">'+t.map(([e,i,,,,s])=>'<span title="'+i+" · "+n.power[e]+' 级" aria-label="'+i+" "+n.power[e]+' 级" style="--part:'+s+'">'+mf(e)+"<b>"+n.power[e]+"</b></span>").join("")+"</div>":'<div class="kit empty">原厂配置</div>'};function Em(n,t,e){let i=n.p,s=n.inc(t),r=s+1,o=(c,l,f,h="")=>c+" <span>"+l+"</span> → <strong>"+f+h+"</strong>",a=(c,l=0)=>c?c+l:0;switch(t){case"scatter":return[o("齐射",1+2*s,1+2*r," 发"),"扇形扫射，贴脸连中多发。"];case"saw":return[o("锯片",s,r," 片"),"贴身绕圈，每次切割造成 "+(31+r*10)+" 点伤害。"];case"nitro":return[o("冲刺上限",i.capacity,i.capacity+1," 格"),"立即充满，之后每格约 "+(1.48/(1+.19*r)).toFixed(2)+" 秒。"];case"bomb":return[o("爆炸率",19*s+"%",19*r,"%"),"引爆残骸，波及附近敌机。"];case"arc":return[o("最多跳电",a(s,1),r+1," 次"),"子弹命中有 64% 概率电击周围敌机。"];case"burst":return[o("每轮导弹",a(s,1),r+1," 枚"),"约每 1.35 秒发射一轮，追踪目标后爆炸。"];case"drill":return[o("基础弹伤",16+s*4,16+r*4),"每发最多命中 "+(1+r)+" 台。"];case"gear":return[o("射速加成","+"+(35*s+(n.car===1?17:0))+"%","+"+(35*r+(n.car===1?17:0)),"%"),"子弹加速，更易命中快车。"];case"plate":{let c=i.max+35,l=Math.min(c,i.hp+65);return["装甲升至 <strong>"+l+" / "+c+"</strong>","上限增加 35，本次实际修复 "+(l-i.hp)+" 点。"]}case"flare":return[o("灼烧伤害",s?12+s*10:0,12+r*10),"冲刺留下火带，每 0.25 秒灼烧追兵。"];case"charge":return[o("撞伤加成","+"+s*45+"%","+"+r*45,"%"),"冲刺结束再炸一次，冲进敌阵中央。"];case"collect":return[o("每 15 件修",4*s,4*r," 点"),"螺帽吸附半径扩大到约 "+(6.25*(1+.7*r)).toFixed(1)+" 米。"];default:return["新装",e]}}function Cm(n,[t,e,i,s,r,o],a){let[c,l]=Em(n,t,i),f=n.inc(t);return`<button class="choice" data-do="p${a}" style="--color:${o}">
 <div class="kind"><kbd>${a+1}</kbd><span>${s}　${f?"LV."+f+" → "+(f+1):"新装"}</span></div>
 <div class="art"><b aria-hidden="true">${r}</b>${mf(t)}</div><h3>${e}</h3>
 <div class="metric">${c}</div><p>${l}</p>
 <div class="rank" aria-hidden="true">${[1,2,3].map(h=>'<i class="'+(h<=f?"filled":h===f+1?"next":"")+'"></i>').join("")}</div></button>`}function Rm(n){let t=n.p;return`<div class="statusStrip"><span class="${t.hp<=t.max*.36?"risk":""}">${cn("shield")}装甲 <b>${t.hp} / ${t.max}</b></span>
 <span>${cn("go")}冲刺 <b>${t.ammo} / ${t.capacity}</b></span>
 <span>${cn("bolt")}暴走 <b>${n.rage>0?n.rage.toFixed(1)+" 秒":Math.floor(n.energy)+"%"}</b></span></div>`}function Lm(n){return Ri.map((t,e)=>{if(n.practice>=0&&n.practice!==e)return"";let i=e<=n.wave,s=n.missions[e]||0;return`<div class="${i?s>=t.goal?"won":"played":"locked"}"><small>0${e+1}　${["拆车厂","高架","熔炉","天台"][e]}</small><strong>${i?t.verb+" "+(s>=t.goal?"×"+s+" ✓":s+"/"+t.goal):"未抵达"}</strong></div>`}).join("")}function Fd(n,t,e,i){let s=ts[t.car],r=t.hard,o=r?"狂热":"标准",a=Dn("garage","车库 · "+s.name,"car"),c=Dn("hard",o,r?"fire":"bolt",r?"danger":"");if(n==="home")return`
 <div class="record">${cn("cup")} <span>${o}最高分</span> <strong>${fi(t.record[+r])}</strong></div>
 <div class="home">
 <div id="brand"><div class="cheat"></div><span data-name="CRASH">CRASH</span><span data-name="CAT">CAT</span><b>暴走猫车</b><i></i></div>
 <div class="primary">${Ol()}<div class="row">${a}${c}</div>
 <div class="row routes">${Dn("map","街区地图","map")}${Dn("daily","每日挑战","calendar")}</div></div></div>
 <div class="shortcuts"><kbd>WASD</kbd> 移动 <kbd>空格</kbd> 冲撞 <kbd>E</kbd> 暴走 <kbd>↵</kbd> 开始</div>
 <div class="dayScore">${cn("calendar")} 今日最佳 <b>${t.dailyBest?fi(t.dailyBest):"—"}</b></div>`;if(n==="garage"){let l=t.exhibit>=0,f=l?t.exhibit:t.car,h=Ri[f],u=["开场两格冲刺。瞄准一排敌机，撞爆三台就能立刻再冲一次。","自带高压跳电，机枪射速更快。贴着车阵侧面开火，让电弧串起整排敌机。","多带 50 点装甲，随车装有环形电锯。绕着首领转弯，锯片能连续切割。"],d=["看门犬连续扑击，横向冲刺避开第二扑。","先并线，等重卡靠近再逆冲。","火线会反向扫回，抓住冷却的空档抢攻。","留一格冲刺，在落雷前冲出预警区。"];return`<div class="back">${Dn("home","返回","back")}</div>
 <div class="vehicles garageSelect" style="--color:${l?"#ff6882":s.color}">
 <div class="options"><button data-do="garage" class="${l?"":"active"}">${cn("car")}战车</button><button data-do="bosses" class="${l?"active":""}">${cn("skull")}首领试跑</button></div>
 <div class="tag">${l?"WANTED":"GARAGE"}　0${f+1} / 0${l?4:3}</div>
 <h1 class="${l?"bossname":""}">${l?Hs[f]:s.name}${l?"":"<small>"+s.title+"</small>"}</h1>
 <div class="spec">${l?"<span>"+ci[f]+"　/　"+h.tool+"</span>":"<span>基础装甲</span><b>"+(f===2?160:110)+"</b><span>冲刺</span><b>0"+(f===0?2:1)+"</b><span>车速</span><b>"+[8.25,8.6,7.25][f]+"</b><span>m/s</span>"}</div>
 <p class="detail">${l?h.hint+"。"+d[f]:u[f]}</p>
 <div class="row ${l?"bossList":""}">${(l?["拆车厂","高架","熔炉","天台"]:ts).map((x,g)=>Dn((l?"boss":"car")+g,l?x:x.name,l?"":["go","bolt","shield"][g],f===g?"chosen":"")).join("")}</div>
 ${l?Ol(s.name+" · 单区试跑").replace('data-do="start"','data-do="trial"'):Ol("驾驶出击")}</div>
 <div id="turntable"></div><div class="drag">${l?"":'<button class="modview '+(t.tuned?"on":"")+'" data-do="modpreview" aria-pressed="'+!!t.tuned+'">'+cn("wrench")+(t.tuned?"恢复原厂":"满改预览")+"</button>"}${cn("rotate")} 拖动旋转　<button data-do="smaller" aria-label="缩小">−</button><button data-do="resetcam">复位</button><button data-do="bigger" aria-label="放大">＋</button></div>`}if(n==="upgrade")return`<div class="modal ups">
 <div class="tag">LV.${e.level}　 /　${ci[e.wave]}</div><h2>挑一件改装</h2>
 ${Rm(e)}
 <div id="choices" class="choices">${e.choices.map((l,f)=>Cm(e,l,f)).join("")}</div>
 <div class="upgradeFoot">${gf(e)}${e.reroll?Dn("reroll","换一批 <kbd>R</kbd> ×"+e.reroll,"rotate"):"<small>击破首领可再刷新一次</small>"}</div></div>`;if(n==="pause"||n==="help"){let l=n==="pause",f=l?Ri[e.wave]:null;return`<div class="modal manual"><div class="tag">${l?Ud(e)+"　 /　 "+io(e.age):"HOW TO PLAY"}</div><h2>${l?"比赛暂停":"撞穿四个街区"}</h2>
 <div class="keys keyboard"><span><kbd>WASD</kbd> 或方向键移动</span><span><kbd>空格</kbd> 冲撞</span><span><kbd>E</kbd> 暴走</span><span><kbd>1 2 3</kbd> 改装</span></div>
 <div class="keys hand"><span>左手拖动转向</span><span>右手按住冲撞</span><span>能量满点暴走</span><span>轻点改装卡</span></div>
 <div class="tactics"><p>${cn("go")}自动瞄准开火。长按连冲，一次撞爆 3 台返还一格。</p>
 <p>${cn("target")}冲撞首领破甲。蓝圈亮起时，迎头冲刺触发完美反击。</p>
 <p>${cn("bolt")}击毁敌机蓄能。开启暴走清除敌弹，期间无限冲刺。</p></div>
 <div class="brief">${l?ci[e.wave]+"　·　"+f.hint+"　"+(e.missions[e.wave]>=f.goal?"已达成":e.missions[e.wave]+"/"+f.goal):"绿箱修车，冲进紫门穿梭。完成机关挑战再拿 4,500 分。"}</div>
 ${l?gf(e):'<div class="alt keyboard">鼠标拖动转向，右键冲撞，中键暴走。想练单关，去街区地图。</div><div class="alt">停留或直行过久会引来电网，换线甩开。速杀首领有奖励，久拖杂兵停分。</div>'}
 <div class="row">${Dn(l?"resume":"home",l?"继续比赛":"返回",l?"play":"back","gold")}${l?Dn("start","重开","rotate")+Dn("home","主页","cat"):""}${Dn("shake","震屏 "+(t.shake?"开":"关"),"bolt")}${Dn("settings","设置","settings")}</div></div>`}if(n==="dead"||n==="won"){let l=n==="won",f=e.practice>=0,h=e.stats,u=l?f?"街区击破！":e.daily?"挑战达成！":"全城制霸！":"车翻了！",d=f?"单区试跑 · "+ci[e.practice]+"　/　不计入全程最高分":e.daily?"今日最佳　"+fi(t.dailyBest||0):l?"最高分　"+fi(t.record[+e.hard])+"　 ·　"+(e.hard?"狂热赛道已征服":"试试狂热难度"):e.boss?"撞击"+Hs[e.wave]+"可以破甲，红圈亮起就冲出去":"留一格冲刺脱身，撞击油桶怪引爆整排";return`<div class="modal result ${l?"win":""}"><div class="tag">${Ud(e)}　/　${ts[e.car].name}　/　${io(e.age)}${l?"":'<span class="currentLeg">　止步'+ci[e.wave]+"</span>"}</div>
 <h2>${u}</h2><div class="bigscore">${fi(e.score)}${i?"<b>新纪录！</b>":""}</div>
 <div class="bonus">${cn("bolt")}完美反击 ×${h.perfect??0}　·　脱线 ×${h.escapes??0}　·　速杀 +${fi(h.rush||0)}</div>
 <div class="stats">${[["击毁",e.kills],["撞爆",h.rams],["最高连爆",e.topCombo],["反弹",h.counters],["暴走",h.super],["补给箱",h.stashes],["穿梭门",h.gates],["首领",e.bosses+(f?"/1":"/4")]].map(([x,g])=>"<div><strong>"+(g??0)+"</strong>"+x+"</div>").join("")}</div>
 <div class="goals">${Lm(e)}</div>
 ${gf(e)}<p>${d}</p>
 ${Ol(e.daily?"重试每日挑战":f?"重试本区":"再来一局")}<div class="row">${Dn("home","主页","back")}${a}${e.daily?Dn("map","街区地图","map"):c}${Dn("share","战报","share")}</div></div>`}return""}function kd(){let n=new Date;return""+n.getFullYear()+String(n.getMonth()+1).padStart(2,"0")+String(n.getDate()).padStart(2,"0")}var yr=(n,t,e=!1)=>'<button data-do="'+n+'" class="'+(e?"selected":"")+'">'+t+"</button>",Od=(n,t)=>'<section role="dialog" aria-modal="true" aria-label="'+n+'"><div class="tag">CRASHCAT　 /　 03.1</div><h2>'+n+"</h2>"+t+"<footer>"+yr("close","返回",!0)+"</footer></section>";function Bd(n){let t=[["music","音乐"],["fx","音效"]].map(([e,i])=>{let s=Math.round(n[e]*100);return"<label><span>"+i+'</span><input type="range" name="'+e+'" min="0" max="100" value="'+s+'"><b>'+s+"%</b></label>"}).join("");return Od("驾驶设置",t+'<div class="opts"><span>画面</span>'+["low","auto","high"].map((e,i)=>yr(e,["流畅","均衡","高清"][i],n.quality===e)).join("")+'</div><div class="opts">'+yr("toggleShake","震屏 "+(n.shake?"开":"关"),n.shake)+yr("toggleMini","雷达 "+(n.mini?"开":"关"),n.mini)+yr("toggleMute",n.muted?"已静音":"声音开启",!n.muted)+'</div><div class="opts">'+yr("assist","单指驾驶 "+(n.assist?"开":"关"),n.assist)+"</div><p>拖动或按方向键移动时自动冲撞、暴走。每日挑战保留手动操作。</p>")}function zd(n){let e=["CrashCat 暴走猫车　|　"+(n.daily?"每日挑战 "+n.daily:n.practice>=0?ci[n.practice]+" · 试跑":n.hard?"狂热全程":"标准全程"),ts[n.car].name+"　"+(n.mode==="won"?"通关":"止步"+ci[n.wave])+"　"+io(n.age)+"　"+fi(n.score)+" 分","击毁 "+n.kills+" 台 · 最高 "+n.topCombo+" 连爆 · 反弹 "+n.stats.counters+" 发 · 完美反击 "+n.stats.perfect+" 次","速杀奖励 +"+fi(n.stats.rush)+" · 电网脱线 "+n.stats.escapes+" 次","改装　"+(xr.filter(([i])=>n.inc(i)).map(([i,s])=>s+"×"+n.inc(i)).join("、")||"原厂出击")];return location.protocol==="https:"&&window.top===window&&e.push((location.origin+location.pathname).replace(/[<>&]/g,"")),Od("本局战报",'<textarea aria-label="战报正文" readonly>'+e.join(`
`)+"</textarea><output>复制后可以贴到评论区。</output>"+yr("copy","复制战报"))}var Im={gun:.05,collect:.072,kill:.058,crack:.056,boom:.094,spit:.16,dash:.095,missile:.18,ready:.2,streak:.21,bounce:.08,warn:.28,hurt:.18,growl:.24,volley:.15,click:.036,charged:.4,thunder:.22,rod:.32,stash:.39,gate:.55,clank:.15,alarm:.65},Vd={run:.64,home:.48,garage:.46,map:.48,settings:.34,help:.29,upgrade:.33,pause:.2,dead:.26,won:.52,finish:.46},Hd=[[47,30,4.55,1],[55,38,6.14,.82],[38,24,3.36,1.16]],Gd=[[182,.054,1100,.011],[680,.025,4630,.03],[109,.098,590,.042],[256,.063,1640,.024]],Pm=new Set(["gun","boom","kill","collect","streak","spit","clank"]),Bl=(n,t,e)=>Math.min(e,Math.max(t,n));function yf(n,t,e,i=.027){if(n.cancelAndHoldAtTime)n.cancelAndHoldAtTime(e);else{let s=n.value;n.cancelScheduledValues(e),n.setValueAtTime(s,e)}n.linearRampToValueAtTime(t,e+i)}var ss=(n,t)=>n+Math.random()*(t-n),zl=class{constructor(t){this.url=t,this.muted=!1,this.mode="home",this.musicLevel=.7,this.fxLevel=.8,this.last=Object.create(null),this.game=null,this.charged=!1,document.addEventListener("visibilitychange",()=>this.sync()),window.addEventListener("pagehide",()=>this.sync(!0)),window.addEventListener("pageshow",()=>this.sync())}unlock(){try{if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t({latencyHint:"interactive"}),this.init()}this.ctx.state!=="running"&&!document.hidden&&this.sync()}catch{this.ctx=null}}init(){let t=this.ctx,e=(c,l)=>{let f=t.createGain();return f.gain.value=c,f.connect(l),f};this.master=e(0,t.destination);let i=t.createDynamicsCompressor();i.threshold.value=-9,i.knee.value=7,i.ratio.value=10,i.attack.value=.002,i.release.value=.14,i.connect(this.master);let s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36,s.Q.value=.65,s.connect(i),this.fx=e(this.fxLevel,s),this.score=e(this.musicLevel,i),this.duck=e(1,this.score),this.music=e(Vd[this.mode]??.4,this.duck),this.eq=t.createBiquadFilter(),this.eq.frequency.value=this.mode==="run"?18e3:6e3,this.eq.Q.value=.52,this.eq.connect(this.music),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let r=this.noise.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=ss(-1,1);this.motor=e(0,this.fx);let o=t.createPeriodicWave(new Float32Array(10),Float32Array.from([0,.66,1,.14,.49,.12,.31,.01,.12,.08]));this.drive=t.createOscillator(),this.drive.setPeriodicWave(o),this.drive.frequency.value=47,this.drive.connect(this.motor),this.drive.start(),this.turbine=t.createOscillator(),this.whine=e(0,this.fx),this.turbine.type="triangle",this.turbine.connect(this.whine),this.turbine.start();let a=(c,l,f)=>{let h=t.createBufferSource(),u=t.createBiquadFilter();h.buffer=this.noise,h.loop=!0,h.playbackRate.value=l,u.type="bandpass",u.Q.value=f;let d=t.createStereoPanner();d.pan.value=c;let x=e(0,d);return h.connect(u),u.connect(x),d.connect(this.fx),h.start(0,Math.random()),{level:x.gain,freq:u.frequency}};this.bass=a(-.27,.83,.72),this.hiss=a(.26,1.12,.41),this.rubber=a(0,.98,1.9),this.sync(),this.url&&fetch(this.url).then(c=>c.arrayBuffer()).then(c=>t.decodeAudioData(c)).then(c=>{let l=t.createBufferSource();l.buffer=c,l.loop=!0,l.connect(this.eq),l.start(),this.track=l}).catch(()=>{})}setLevels(t=.7,e=.8){this.musicLevel=Number.isFinite(+t)?Bl(+t,0,1):.7,this.fxLevel=Number.isFinite(+e)?Bl(+e,0,1):.8;let i=this.ctx;i&&(yf(this.score.gain,this.musicLevel,i.currentTime),yf(this.fx.gain,this.fxLevel,i.currentTime))}setMuted(t){this.muted=!!t,this.sync()}sync(t=!1){let e=this.ctx;e&&(t||document.hidden?(this.master.gain.cancelScheduledValues(e.currentTime),this.master.gain.setValueAtTime(0,e.currentTime),e.suspend().catch(()=>{})):(e.state!=="running"&&e.resume().catch(()=>{}),yf(this.master.gain,this.muted?0:.87,e.currentTime,.016)))}frame(t,e,i){let s=this.ctx;if(!s)return;let r=s.currentTime;if(e!==this.mode&&(this.mode=e,this.music.gain.setTargetAtTime(Vd[e]??.4,r,.085),this.eq.frequency.setTargetAtTime(e==="run"||e==="won"?18e3:e==="pause"?900:e==="upgrade"?2100:6e3,r,.085)),t!==this.game&&(this.game=t,this.charged=!1,this.last=Object.create(null)),document.hidden)return;if(r-(this.last.engine??-1)>.052){let l=t?.p,f=l&&e==="run"&&!this.muted&&this.fxLevel>0,h=f?Math.min(1.35,Math.hypot(l.vx,l.vy)/8.5):0,[u,d,x,g]=Hd[t?.car]||Hd[0],m=f&&l.dash>0,p=f&&t.rage>0,y=u+h*d+(p?18:0)+(m?12:0),v=f&&h>.35&&!m?Math.min(1,Math.abs(l.vx*Math.sin(l.a)-l.vy*Math.cos(l.a))/7):0;this.drive.frequency.setTargetAtTime(y+1.2*Math.sin(r*19),r,m?.035:.092),this.motor.gain.setTargetAtTime(f?g*(.032+h*.042):0,r,.045),this.turbine.frequency.setTargetAtTime(y*x,r,.087),this.whine.gain.setTargetAtTime(f?.008+h*.014+(p?.011:0):0,r,.05),this.rubber.level.setTargetAtTime(v*.17,r,.035),this.rubber.freq.setTargetAtTime(1420-v*450,r,.035);let _=t?.wave||0,b=Gd[_]||Gd[0],w=1+.19*Math.sin(r*1.38)+.11*Math.sin(r*.78),T=f?_===2&&t.field?.chill>0?.23:1:0;this.bass.freq.setTargetAtTime(b[0]*w,r,.17),this.bass.level.setTargetAtTime(T*b[1]*w,r,.1),this.hiss.freq.setTargetAtTime(b[2]*(1+h*.11),r,.15),this.hiss.level.setTargetAtTime(T*b[3]*(w+.23*h),r,.105),this.last.engine=r,f&&(this.last.distant??0)<=r&&(this.last.distant=r+ss(2.5,5),this.play(["chain","rain","vent","gust"][_])),f&&l.hp>0&&l.hp<l.max*.21&&this.play("alarm")}if(!t||this.muted||!this.fxLevel)return;let o=t.energy>=100;o&&!this.charged&&this.play("charged"),this.charged=o;let a=t.sounds;if(!a?.length)return;let c=a.includes("bossdown")||a.includes("ult")||a.includes("thunder")||a.includes("hijack")||a.includes("gate");for(let l of a)c&&Pm.has(l)||l==="bonus"&&(a.includes("rod")||a.includes("stash"))||l==="kill"&&a.includes("crack")||l==="collect"&&a.includes("level")||this.play(l)}play(t){let e=this.ctx;if(!e||this.muted||!this.fxLevel||document.hidden)return;let i=e.currentTime;if(i-(this.last[t]??-2)<(Im[t]??.09))return;this.last[t]=i;let s=this.game,r=ss(.94,1.06),o=this.fx,a=(d,x=d,g=.3)=>{if(!e.createStereoPanner)return;let m=e.createStereoPanner();m.pan.setValueAtTime(Bl(d,-.85,.85),i),m.pan.linearRampToValueAtTime(Bl(x,-.85,.85),i+g),m.connect(this.fx),o=m},c=(d,x,g,m,p,y)=>{let v=e.createGain(),_=v.gain;_.setValueAtTime(1e-5,m),_.linearRampToValueAtTime(g,m+y),_.exponentialRampToValueAtTime(1e-4,m+p),x.connect(v),v.connect(o),d.buffer?d.start(m,Math.random()*.52):d.start(m),d.stop(m+p+.005)},l=(d,x,g,m,p=0,y="sine",v=.003)=>{let _=e.createOscillator(),b=i+p;_.type=y,_.frequency.setValueAtTime(d,b),_.frequency.exponentialRampToValueAtTime(x,b+g*.65),c(_,_,m,b,g,v)},f=(d,x,g,m,p=0,y=.7,v=.003)=>{let _=e.createBufferSource(),b=e.createBiquadFilter(),w=i+p;_.buffer=this.noise,b.type="bandpass",b.frequency.setValueAtTime(d,w),b.frequency.exponentialRampToValueAtTime(x,w+g*.8),b.Q.value=y,_.connect(b),c(_,b,m,w,g,v)},h=(d,x)=>{let g=this.duck.gain;g.cancelScheduledValues(i),g.setValueAtTime(Math.min(g.value,d),i),g.setTargetAtTime(1,i+x,.09)},u=(d,x=0)=>{l(169*r,41,.46*d,.5*d,x),f(960*r,90,.57*d,.68*d,x,.56),f(4350,535,.23*d,.25*d,x+.018)};switch(t){case"thunder":{let d=s?.field?.bolts?.find(g=>g.t<=.12&&g.t>-.24),x=d?(d.x-s.p.x)/19:ss(-.33,.33);a(x,x*.4,1.18),h(.59,.18),f(4800,520,.142,.56,0,.56),l(148,44,.47,.36,.012,"triangle"),f(1300,114,.51,.46,.025,.41),f(292,65,1.45,.62,.093,.61,.076),f(382,88,1.21,.32,.33,.68,.132);break}case"rod":f(5750,1200,.18,.34),l(140,1200,.31,.16,.008,"triangle"),l(980,1820,.35,.094,.13);for(let d of[.021,.075,.135])f(7e3,1940,.055,.23,d);break;case"stash":f(2370,360,.16,.29,0,.68),l(312,82,.25,.21,0,"triangle");for(let d=0;d<5;d++){let x=ss(1090,1990),g=.067+d*.041;l(x,x*.94,.25,.065,g),f(6300,2280,.12,.105,g)}break;case"gate":a(-.67,.61,.67),h(.61,.25),f(231,4200,.78,.46,0,.75,.19),l(72,640,.54,.19,0,"triangle",.18),l(410,54,.57,.22,.24,"triangle",.052),f(4700,117,.75,.42,.26,.6,.045);break;case"alarm":l(237,104,.22,.085,0,"triangle"),l(228,101,.18,.064,.136,"triangle");break;case"chain":a(ss(-.79,.79));for(let d=0;d<3;d++)f(1382,691,.16,.081,d*.077),l(690*r,628*r,.13,.016,d*.077);break;case"rain":a(ss(-.81,.81));for(let d=0;d<4;d++)f(ss(3e3,6e3),2190,.09,.053,d*.085,1.7);break;case"vent":a(ss(-.75,.75)),f(562,2100,1.2,.118,0,.6,.14);break;case"gust":a(.57,-.67,1.22),f(218,1140,1.35,.097,0,1.1,.32);break;case"cold":f(4200,1260,.61,.47,0,.78,.062),l(1880,470,.6,.093),l(810,1640,.35,.084,.09);break;case"bonus":l(442,1450,.18,.14),l(860,1820,.25,.094,.055);break;case"clank":l(281,78,.14,.11),f(2810,940,.18,.16);break;case"horn":a((s?.field?.truck?.dir||1)*-.71);for(let d of[0,.28])l(184,155,.29,.082,d,"sawtooth",.04),l(231,198,.28,.062,d,"triangle",.04);break;case"engine":{let d=s?.field?.truck?.dir||1;a(-.78*d,.78*d,2.51),f(176,440,1.36,.25,.61,.62,.34),l(72,123,1.47,.095,.76,"triangle",.42),f(140,680,.87,.31,0,.74,.23),l(88,174,.98,.17,0,"triangle",.12);break}case"hijack":u(1.23),l(210,89,.63,.17,.025,"triangle");break;case"click":l(620,930,.065,.1),f(2700,840,.049,.12);break;case"start":f(220,2900,.43,.29,0,.54,.12),l(89,450,.46,.2,0,"triangle",.05),l(387,74,.32,.31,.12);break;case"gun":l(s?.rage?368:285*r,75,.114,.19,0,"triangle"),f(2450*r,500,.111,.22),f(3800,1100,.048,.082,.038);break;case"dash":a(0,(s?.p?.dx||0)*.47,.24),f(420,4200,.33,.38,0,.61,.04),l(79,326,.31,.3,0,"triangle",.012),f(3100,280,.35,.23,.08);break;case"crack":l(310*r,49,.22,.5),f(3820*r,760,.15,.49),l(840*r,435,.122,.15,.014,"triangle"),f(2050,420,.21,.29,.045);break;case"kill":f(1790*r,335,.17,.31),l(432*r,83,.15,.24,0,"triangle");break;case"boom":u(.92);break;case"bounce":l(590,114,.21,.3,0,"triangle"),l(1310,840,.12,.072,.014),f(2750,780,.21,.24);break;case"hurt":h(.5,.12),f(2380,223,.29,.48),l(226,53,.36,.32,0,"triangle"),l(355,125,.21,.12,.082,"sawtooth");break;case"ready":l(494,697,.12,.087),l(987,996,.16,.081,.045);break;case"charged":l(264,1090,.42,.17,0,"triangle",.075),l(1190,1330,.36,.12,.17);break;case"collect":{let d=805+Math.min(18,s?.combo||0)*17;l(d,d*1.29,.102,.077),l(d*1.5,d*1.62,.116,.038,.018);break}case"streak":{let d=424+Math.min(480,(s?.combo||0)*4);l(d,d*1.5,.22,.16,0,"triangle"),l(d*1.5,d*2,.25,.12,.066);break}case"missile":f(2400,350,.42,.38),l(550,139,.32,.13,0,"triangle");break;case"spit":l(850,256,.17,.1,0,"triangle");break;case"warn":for(let d of[0,.145])l(680,633,.148,.16,d,"triangle");break;case"volley":f(2450,570,.38,.32),l(425,84,.32,.21,0,"triangle");break;case"growl":s?.wave===3&&(f(1660,381,.53,.28,0,.45,.043),l(416,77,.48,.099,.045,"triangle")),f(350,970,.38,.4,0,.5,.056),l(118,54,.43,.16,0,"sawtooth");break;case"boss":s?.wave===3&&(f(7800,830,.48,.34,.22,.48),l(82,45,.77,.25,0,"triangle")),h(.47,.36);for(let d of[0,.29])l(124,91,.47,.24,d,"triangle"),l(247,195,.48,.18,d,"triangle"),f(935,325,.37,.18,d);break;case"bossdown":h(.36,.35),u(1.04),u(.73,.097),u(1.37,.23),f(3800,210,1.16,.28,.31);break;case"ult":h(.39,.25),u(1.15),l(124,772,.71,.23,0,"triangle",.09),f(290,3600,.75,.27,0,.85,.11),l(1550,230,.66,.1,.18);break;case"level":f(900,3200,.27,.16,0,.74,.041),l(334,840,.3,.17,0,"triangle"),l(840,940,.33,.124,.086),l(1420,1450,.38,.062,.11);break;case"build":for(let d of[0,.061])f(3110,580,.098,.25,d),l(327,158,.17,.2,d,"triangle");l(760,1e3,.22,.11,.073);break;case"lose":h(.34,.35),u(1.03),l(287,59,.88,.23,.13,"triangle",.07),l(421,78,.98,.13,.15,"triangle",.07);break;case"win":f(340,4350,.92,.24,.12,.68,.24);for(let d=0;d<8;d++){let x=ss(675,1420);l(x,x*1.21,.35,.094,.24+.093*d),f(3220,910,.22,.135,.25+.093*d)}break}}};var yp=0,nu=1,vp=2;var iu=1,_p=2,hs=3,Es=0,On=1,Qn=2,Ls=0,wr=1,Wa=2,su=3,ru=4,bp=5,js=100,Mp=101,Sp=102,Tp=103,wp=104,Ap=200,Ep=201,Cp=202,Rp=203,uc=204,dc=205,Lp=206,Ip=207,Pp=208,Dp=209,Up=210,Np=211,Fp=212,kp=213,Op=214,zc=0,Vc=1,Hc=2,Ar=3,Gc=4,Wc=5,Xc=6,qc=7,Xa=0,Bp=1,zp=2,Is=0,Vp=1,Hp=2,Gp=3,Wp=4,Xp=5,qp=6,$p=7;var ou=300,Fr=301,kr=302,$c=303,Zc=304,qa=306,pc=1e3,Qs=1001,mc=1002,Kn=1003,Zp=1004;var $a=1005;var pi=1006,Yc=1007;var nr=1008;var Vi=1009,au=1010,lu=1011,Po=1012,Jc=1013,ir=1014,Hi=1015,Do=1016,Kc=1017,Qc=1018,Uo=1020,cu=35902,hu=35899,fu=1021,uu=1022,wi=1023,_o=1026,No=1027,jc=1028,th=1029,du=1030,eh=1031;var nh=1033,Za=33776,Ya=33777,Ja=33778,Ka=33779,ih=35840,sh=35841,rh=35842,oh=35843,ah=36196,lh=37492,ch=37496,hh=37808,fh=37809,uh=37810,dh=37811,ph=37812,mh=37813,gh=37814,xh=37815,yh=37816,vh=37817,_h=37818,bh=37819,Mh=37820,Sh=37821,Th=36492,wh=36494,Ah=36495,Eh=36283,Ch=36284,Rh=36285,Lh=36286;var ma=2300,gc=2301,fc=2302,Wf=2400,Xf=2401,qf=2402;var Yp=3200,Jp=3201;var Qa=0,Kp=1,Ps="",rn="srgb",Er="srgb-linear",ga="linear",Me="srgb";var Sr=7680;var $f=519,Qp=512,jp=513,t0=514,pu=515,e0=516,n0=517,i0=518,s0=519,Zf=35044,Fo=35048;var mu="300 es",Fi=2e3,xa=2001;var Cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wd=1234567,fa=Math.PI/180,bo=180/Math.PI;function Or(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function fe(n,t,e){return Math.max(t,Math.min(e,n))}function gu(n,t){return(n%t+t)%t}function Dm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Um(n,t,e){return n!==t?(e-n)/(t-n):0}function ua(n,t,e){return(1-e)*n+e*t}function Nm(n,t,e,i){return ua(n,t,1-Math.exp(-e*i))}function Fm(n,t=1){return t-Math.abs(gu(n,t*2)-t)}function km(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Om(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Bm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function zm(n,t){return n+Math.random()*(t-n)}function Vm(n){return n*(.5-Math.random())}function Hm(n){n!==void 0&&(Wd=n);let t=Wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gm(n){return n*fa}function Wm(n){return n*bo}function Xm(n){return(n&n-1)===0&&n!==0}function qm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $m(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),f=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*f,c*h,c*u,a*l);break;case"YZY":n.set(c*u,a*f,c*h,a*l);break;case"ZXZ":n.set(c*h,c*u,a*f,a*l);break;case"XZX":n.set(a*f,c*x,c*d,a*l);break;case"YXY":n.set(c*d,a*f,c*x,a*l);break;case"ZYZ":n.set(c*x,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Un(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ih={DEG2RAD:fa,RAD2DEG:bo,generateUUID:Or,clamp:fe,euclideanModulo:gu,mapLinear:Dm,inverseLerp:Um,lerp:ua,damp:Nm,pingpong:Fm,smoothstep:km,smootherstep:Om,randInt:Bm,randFloat:zm,randFloatSpread:Vm,seededRandom:Hm,degToRad:Gm,radToDeg:Wm,isPowerOfTwo:Xm,ceilPowerOfTwo:qm,floorPowerOfTwo:$m,setQuaternionFromProperEuler:Zm,normalize:Un,denormalize:yo},St=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(h!==g||c!==u||l!==d||f!==x){let m=1-a,p=c*u+l*d+f*x+h*g,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let b=Math.sqrt(v),w=Math.atan2(b,p*y);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}let _=a*y;if(c=c*m+u*_,l=l*m+d*_,f=f*m+x*_,h=h*m+g*_,m===1-a){let b=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=b,l*=b,f*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+f*h+c*d-l*u,t[e+1]=c*x+f*u+l*h-a*d,t[e+2]=l*x+f*d+a*u-c*h,t[e+3]=f*x-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),u=c(i/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*x,this._y=l*d*h-u*f*x,this._z=l*f*x+u*d*h,this._w=l*f*h-u*d*x;break;case"YXZ":this._x=u*f*h+l*d*x,this._y=l*d*h-u*f*x,this._z=l*f*x-u*d*h,this._w=l*f*h+u*d*x;break;case"ZXY":this._x=u*f*h-l*d*x,this._y=l*d*h+u*f*x,this._z=l*f*x+u*d*h,this._w=l*f*h-u*d*x;break;case"ZYX":this._x=u*f*h-l*d*x,this._y=l*d*h+u*f*x,this._z=l*f*x-u*d*h,this._w=l*f*h+u*d*x;break;case"YZX":this._x=u*f*h+l*d*x,this._y=l*d*h+u*f*x,this._z=l*f*x-u*d*h,this._w=l*f*h-u*d*x;break;case"XZY":this._x=u*f*h-l*d*x,this._y=l*d*h-u*f*x,this._z=l*f*x+u*d*h,this._w=l*f*h+u*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vf.copy(this).projectOnVector(t),this.sub(vf)}reflect(t){return this.sub(vf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vf=new z,Xd=new Nn,ee=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],x=i[8],g=s[0],m=s[3],p=s[6],y=s[1],v=s[4],_=s[7],b=s[2],w=s[5],T=s[8];return r[0]=o*g+a*y+c*b,r[3]=o*m+a*v+c*w,r[6]=o*p+a*_+c*T,r[1]=l*g+f*y+h*b,r[4]=l*m+f*v+h*w,r[7]=l*p+f*_+h*T,r[2]=u*g+d*y+x*b,r[5]=u*m+d*v+x*w,r[8]=u*p+d*_+x*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,x=e*h+i*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=h*g,t[1]=(s*l-f*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(f*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_f.makeScale(t,e)),this}rotate(t){return this.premultiply(_f.makeRotation(-t)),this}translate(t,e){return this.premultiply(_f.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_f=new ee;function xu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function r0(){let n=ya("canvas");return n.style.display="block",n}var qd={};function Mo(n){n in qd||(qd[n]=!0,console.warn(n))}function o0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $d=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){let n={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Er]:{primaries:t,whitePoint:i,transfer:ga,toXYZ:$d,fromXYZ:Zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:$d,fromXYZ:Zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var me=Ym();function As(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var so,xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{so===void 0&&(so=ya("canvas")),so.width=t.width,so.height=t.height;let s=so.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=so}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(As(e[i]/255)*255):e[i]=As(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jm=0,So=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bf(s[o].image)):r.push(bf(s[o]))}else r=bf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function bf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Km=0,Mf=new z,Fn=class n extends Cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qs,s=Qs,r=pi,o=nr,a=wi,c=Vi,l=n.DEFAULT_ANISOTROPY,f=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Or(),this.name="",this.source=new So(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mf).x}get height(){return this.source.getSize(Mf).y}get depth(){return this.source.getSize(Mf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pc:t.x=t.x-Math.floor(t.x);break;case Qs:t.x=t.x<0?0:1;break;case mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pc:t.y=t.y-Math.floor(t.y);break;case Qs:t.y=t.y<0?0:1;break;case mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=ou;Fn.DEFAULT_ANISOTROPY=1;var Ve=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(d+1)/2,b=(p+1)/2,w=(f+u)/4,T=(h+g)/4,E=(x+m)/4;return v>_&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=T/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=E/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=T/r,s=E/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(h-g)/y,this.z=(u-f)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends Cs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Fn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new So(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class extends yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},va=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vl.copy(i.boundingBox)),Vl.applyMatrix4(t.matrixWorld),this.union(Vl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sa),Hl.subVectors(this.max,sa),ro.subVectors(t.a,sa),oo.subVectors(t.b,sa),ao.subVectors(t.c,sa),Xs.subVectors(oo,ro),qs.subVectors(ao,oo),vr.subVectors(ro,ao);let e=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-vr.z,vr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,vr.z,0,-vr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-vr.y,vr.x,0];return!Sf(e,ro,oo,ao,Hl)||(e=[1,0,0,0,1,0,0,0,1],!Sf(e,ro,oo,ao,Hl))?!1:(Gl.crossVectors(Xs,qs),e=[Gl.x,Gl.y,Gl.z],Sf(e,ro,oo,ao,Hl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bs=[new z,new z,new z,new z,new z,new z,new z,new z],Di=new z,Vl=new as,ro=new z,oo=new z,ao=new z,Xs=new z,qs=new z,vr=new z,sa=new z,Hl=new z,Gl=new z,_r=new z;function Sf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){_r.fromArray(n,r);let a=s.x*Math.abs(_r.x)+s.y*Math.abs(_r.y)+s.z*Math.abs(_r.z),c=t.dot(_r),l=e.dot(_r),f=i.dot(_r);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Qm=new as,ra=new z,Tf=new z,Rs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ra.subVectors(t,this.center);let e=ra.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ra,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ra.copy(t.center).add(Tf)),this.expandByPoint(ra.copy(t.center).sub(Tf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ms=new z,wf=new z,Wl=new z,$s=new z,Af=new z,Xl=new z,Ef=new z,_a=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ms.copy(this.origin).addScaledVector(this.direction,e),Ms.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wf.copy(t).add(e).multiplyScalar(.5),Wl.copy(e).sub(t).normalize(),$s.copy(this.origin).sub(wf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wl),a=$s.dot(this.direction),c=-$s.dot(Wl),l=$s.lengthSq(),f=Math.abs(1-o*o),h,u,d,x;if(f>0)if(h=o*c-a,u=o*a-c,x=r*f,h>=0)if(u>=-x)if(u<=x){let g=1/f;h*=g,u*=g,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-x?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=x?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wf).addScaledVector(Wl,u),d}intersectSphere(t,e){Ms.subVectors(t.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ms)!==null}intersectTriangle(t,e,i,s,r){Af.subVectors(e,t),Xl.subVectors(i,t),Ef.crossVectors(Af,Xl);let o=this.direction.dot(Ef),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$s.subVectors(this.origin,t);let c=a*this.direction.dot(Xl.crossVectors($s,Xl));if(c<0)return null;let l=a*this.direction.dot(Af.cross($s));if(l<0||c+l>o)return null;let f=-a*$s.dot(Ef);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class n{constructor(t,e,i,s,r,o,a,c,l,f,h,u,d,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,h,u,d,x,g,m)}set(t,e,i,s,r,o,a,c,l,f,h,u,d,x,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/lo.setFromMatrixColumn(t,0).length(),r=1/lo.setFromMatrixColumn(t,1).length(),o=1/lo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*f,d=o*h,x=a*f,g=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+x*l,e[5]=u-g*l,e[9]=-a*c,e[2]=g-u*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*f,d=c*h,x=l*f,g=l*h;e[0]=u+g*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-x,e[6]=g+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*f,d=c*h,x=l*f,g=l*h;e[0]=u-g*a,e[4]=-o*h,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*f,e[9]=g-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*f,d=o*h,x=a*f,g=a*h;e[0]=c*f,e[4]=x*l-d,e[8]=u*l+g,e[1]=c*h,e[5]=g*l+u,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,x=a*c,g=a*l;e[0]=c*f,e[4]=g-u*h,e[8]=x*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+x,e[10]=u-g*h}else if(t.order==="XZY"){let u=o*c,d=o*l,x=a*c,g=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+g,e[5]=o*f,e[9]=d*h-x,e[2]=x*h-d,e[6]=a*f,e[10]=g*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,tg)}lookAt(t,e,i){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Zs.crossVectors(i,ui),Zs.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Zs.crossVectors(i,ui)),Zs.normalize(),ql.crossVectors(ui,Zs),s[0]=Zs.x,s[4]=ql.x,s[8]=ui.x,s[1]=Zs.y,s[5]=ql.y,s[9]=ui.y,s[2]=Zs.z,s[6]=ql.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],x=i[2],g=i[6],m=i[10],p=i[14],y=i[3],v=i[7],_=i[11],b=i[15],w=s[0],T=s[4],E=s[8],M=s[12],S=s[1],C=s[5],I=s[9],O=s[13],F=s[2],B=s[6],k=s[10],D=s[14],V=s[3],P=s[7],U=s[11],W=s[15];return r[0]=o*w+a*S+c*F+l*V,r[4]=o*T+a*C+c*B+l*P,r[8]=o*E+a*I+c*k+l*U,r[12]=o*M+a*O+c*D+l*W,r[1]=f*w+h*S+u*F+d*V,r[5]=f*T+h*C+u*B+d*P,r[9]=f*E+h*I+u*k+d*U,r[13]=f*M+h*O+u*D+d*W,r[2]=x*w+g*S+m*F+p*V,r[6]=x*T+g*C+m*B+p*P,r[10]=x*E+g*I+m*k+p*U,r[14]=x*M+g*O+m*D+p*W,r[3]=y*w+v*S+_*F+b*V,r[7]=y*T+v*C+_*B+b*P,r[11]=y*E+v*I+_*k+b*U,r[15]=y*M+v*O+_*D+b*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*c*h-s*l*h-r*a*u+i*l*u+s*a*d-i*c*d)+g*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*f-r*c*f)+m*(+e*l*h-e*a*d-r*o*h+i*o*d+r*a*f-i*l*f)+p*(-s*a*f-e*c*h+e*a*u+s*o*h-i*o*u+i*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],x=t[12],g=t[13],m=t[14],p=t[15],y=h*m*l-g*u*l+g*c*d-a*m*d-h*c*p+a*u*p,v=x*u*l-f*m*l-x*c*d+o*m*d+f*c*p-o*u*p,_=f*g*l-x*h*l+x*a*d-o*g*d-f*a*p+o*h*p,b=x*h*c-f*g*c-x*a*u+o*g*u+f*a*m-o*h*m,w=e*y+i*v+s*_+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=y*T,t[1]=(g*u*r-h*m*r-g*s*d+i*m*d+h*s*p-i*u*p)*T,t[2]=(a*m*r-g*c*r+g*s*l-i*m*l-a*s*p+i*c*p)*T,t[3]=(h*c*r-a*u*r-h*s*l+i*u*l+a*s*d-i*c*d)*T,t[4]=v*T,t[5]=(f*m*r-x*u*r+x*s*d-e*m*d-f*s*p+e*u*p)*T,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*T,t[7]=(o*u*r-f*c*r+f*s*l-e*u*l-o*s*d+e*c*d)*T,t[8]=_*T,t[9]=(x*h*r-f*g*r-x*i*d+e*g*d+f*i*p-e*h*p)*T,t[10]=(o*g*r-x*a*r+x*i*l-e*g*l-o*i*p+e*a*p)*T,t[11]=(f*a*r-o*h*r-f*i*l+e*h*l+o*i*d-e*a*d)*T,t[12]=b*T,t[13]=(f*g*s-x*h*s+x*i*u-e*g*u-f*i*m+e*h*m)*T,t[14]=(x*a*s-o*g*s-x*i*c+e*g*c+o*i*m-e*a*m)*T,t[15]=(o*h*s-f*a*s+f*i*c-e*h*c-o*i*u+e*a*u)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,x=r*h,g=o*f,m=o*h,p=a*h,y=c*l,v=c*f,_=c*h,b=i.x,w=i.y,T=i.z;return s[0]=(1-(g+p))*b,s[1]=(d+_)*b,s[2]=(x-v)*b,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(u+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(x+v)*T,s[9]=(m-y)*T,s[10]=(1-(u+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=lo.set(s[0],s[1],s[2]).length(),o=lo.set(s[4],s[5],s[6]).length(),a=lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ui.copy(this);let l=1/r,f=1/o,h=1/a;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=f,Ui.elements[5]*=f,Ui.elements[6]*=f,Ui.elements[8]*=h,Ui.elements[9]*=h,Ui.elements[10]*=h,e.setFromRotationMatrix(Ui),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Fi,c=!1){let l=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===Fi)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===xa)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Fi,c=!1){let l=this.elements,f=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===Fi)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===xa)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},lo=new z,Ui=new oe,jm=new z(0,0,0),tg=new z(1,1,1),Zs=new z,ql=new z,ui=new z,Yd=new oe,Jd=new Nn,Ye=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eg=0,Kd=new z,co=new Nn,Ss=new oe,$l=new z,oa=new z,ng=new z,ig=new Nn,Qd=new z(1,0,0),jd=new z(0,1,0),tp=new z(0,0,1),ep={type:"added"},sg={type:"removed"},ho={type:"childadded",child:null},Cf={type:"childremoved",child:null},He=class n extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Ye,i=new Nn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ee}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.multiply(co),this}rotateOnWorldAxis(t,e){return co.setFromAxisAngle(t,e),this.quaternion.premultiply(co),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(jd,t)}rotateZ(t){return this.rotateOnAxis(tp,t)}translateOnAxis(t,e){return Kd.copy(t).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(jd,t)}translateZ(t){return this.translateOnAxis(tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$l.copy(t):$l.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(oa,$l,this.up):Ss.lookAt($l,oa,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),co.setFromRotationMatrix(Ss),this.quaternion.premultiply(co.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ep),ho.child=t,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sg),Cf.child=t,this.dispatchEvent(Cf),Cf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ep),ho.child=t,this.dispatchEvent(ho),ho.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,ng),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};He.DEFAULT_UP=new z(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new z,Ts=new z,Rf=new z,ws=new z,fo=new z,uo=new z,np=new z,Lf=new z,If=new z,Pf=new z,Df=new Ve,Uf=new Ve,Nf=new Ve,Ks=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ni.subVectors(s,e),Ts.subVectors(i,e),Rf.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(Ts),c=Ni.dot(Rf),l=Ts.dot(Ts),f=Ts.dot(Rf),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(l*c-a*f)*u,x=(o*f-a*c)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ws.x),c.addScaledVector(o,ws.y),c.addScaledVector(a,ws.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Df.setScalar(0),Uf.setScalar(0),Nf.setScalar(0),Df.fromBufferAttribute(t,e),Uf.fromBufferAttribute(t,i),Nf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Df,r.x),o.addScaledVector(Uf,r.y),o.addScaledVector(Nf,r.z),o}static isFrontFacing(t,e,i,s){return Ni.subVectors(i,e),Ts.subVectors(t,e),Ni.cross(Ts).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),Ni.cross(Ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,i),uo.subVectors(r,i),Lf.subVectors(t,i);let c=fo.dot(Lf),l=uo.dot(Lf);if(c<=0&&l<=0)return e.copy(i);If.subVectors(t,s);let f=fo.dot(If),h=uo.dot(If);if(f>=0&&h<=f)return e.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(fo,o);Pf.subVectors(t,r);let d=fo.dot(Pf),x=uo.dot(Pf);if(x>=0&&d<=x)return e.copy(r);let g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(uo,a);let m=f*x-d*h;if(m<=0&&h-f>=0&&d-x>=0)return np.subVectors(r,s),a=(h-f)/(h-f+(d-x)),e.copy(s).addScaledVector(np,a);let p=1/(m+g+u);return o=g*p,a=u*p,e.copy(i).addScaledVector(fo,o).addScaledVector(uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},a0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},Zl={h:0,s:0,l:0};function Ff(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=gu(t,1),e=fe(e,0,1),i=fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ff(o,r,t+1/3),this.g=Ff(o,r,t),this.b=Ff(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=a0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return me.workingToColorSpace(En.copy(this),t),Math.round(fe(En.r*255,0,255))*65536+Math.round(fe(En.g*255,0,255))*256+Math.round(fe(En.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(En.copy(this),e);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=rn){me.workingToColorSpace(En.copy(this),t);let e=En.r,i=En.g,s=En.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ys),this.setHSL(Ys.h+t,Ys.s+e,Ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ys),t.getHSL(Zl);let i=ua(Ys.h,Zl.h,e),s=ua(Ys.s,Zl.s,e),r=ua(Ys.l,Zl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Gt;Gt.NAMES=a0;var rg=0,ki=class extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=wr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=dc,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(i.blending=this.blending),this.side!==Es&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uc&&(i.blendSrc=this.blendSrc),this.blendDst!==dc&&(i.blendDst=this.blendDst),this.blendEquation!==js&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$f&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Re=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new z,Yl=new St,og=0,Jn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zf,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yl.fromBufferAttribute(this,e),Yl.applyMatrix3(t),this.setXY(e,Yl.x,Yl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=yo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Un(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),i=Un(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),i=Un(i,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),i=Un(i,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zf&&(t.usage=this.usage),t}};var Ma=class extends Jn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sa=class extends Jn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends Jn{constructor(t,e,i){super(new Float32Array(t),e,i)}},ag=0,Si=new oe,kf=new He,po=new z,di=new as,aa=new as,hn=new z,ve=class n extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xu(t)?Sa:Ma)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,i){return Si.makeTranslation(t,e,i),this.applyMatrix4(Si),this}scale(t,e,i){return Si.makeScale(t,e,i),this.applyMatrix4(Si),this}lookAt(t){return kf.lookAt(t),kf.updateMatrix(),this.applyMatrix4(kf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(di.min,aa.min),di.expandByPoint(hn),hn.addVectors(di.max,aa.max),di.expandByPoint(hn)):(di.expandByPoint(aa.min),di.expandByPoint(aa.max))}di.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)hn.fromBufferAttribute(a,l),c&&(po.fromBufferAttribute(t,l),hn.add(po)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new z,c[E]=new z;let l=new z,f=new z,h=new z,u=new St,d=new St,x=new St,g=new z,m=new z;function p(E,M,S){l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,M),h.fromBufferAttribute(i,S),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),x.fromBufferAttribute(r,S),f.sub(l),h.sub(l),d.sub(u),x.sub(u);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(C),a[E].add(g),a[M].add(g),a[S].add(g),c[E].add(m),c[M].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,M=y.length;E<M;++E){let S=y[E],C=S.start,I=S.count;for(let O=C,F=C+I;O<F;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new z,_=new z,b=new z,w=new z;function T(E){b.fromBufferAttribute(s,E),w.copy(b);let M=a[E];v.copy(M),v.sub(b.multiplyScalar(b.dot(M))).normalize(),_.crossVectors(w,M);let C=_.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,C)}for(let E=0,M=y.length;E<M;++E){let S=y[E],C=S.start,I=S.count;for(let O=C,F=C+I;O<F;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,f=new z,h=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(f),c.add(f),l.add(f),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),d=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*f;for(let p=0;p<f;p++)u[x++]=l[d++]}return new Jn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new oe,br=new _a,Jl=new Rs,sp=new z,Kl=new z,Ql=new z,jl=new z,Of=new z,tc=new z,rp=new z,ec=new z,pe=class extends He{constructor(t=new ve,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){tc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(Of.fromBufferAttribute(h,t),o?tc.addScaledVector(Of,f):tc.addScaledVector(Of.sub(e),f))}e.add(tc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(r),br.copy(t.ray).recast(t.near),!(Jl.containsPoint(br.origin)===!1&&(br.intersectSphere(Jl,sp)===null||br.origin.distanceToSquared(sp)>(t.far-t.near)**2))&&(ip.copy(r).invert(),br.copy(t.ray).applyMatrix4(ip),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let w=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);s=nc(this,p,t,i,l,f,h,w,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=nc(this,o,t,i,l,f,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let w=_,T=_+1,E=_+2;s=nc(this,p,t,i,l,f,h,w,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let y=m,v=m+1,_=m+2;s=nc(this,o,t,i,l,f,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lg(n,t,e,i,s,r,o,a){let c;if(t.side===On?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Es,a),c===null)return null;ec.copy(a),ec.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ec);return l<e.near||l>e.far?null:{distance:l,point:ec.clone(),object:n}}function nc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Kl),n.getVertexPosition(c,Ql),n.getVertexPosition(l,jl);let f=lg(n,t,e,i,Kl,Ql,jl,rp);if(f){let h=new z;Ks.getBarycoord(rp,Kl,Ql,jl,h),s&&(f.uv=Ks.getInterpolatedAttribute(s,a,c,l,h,new St)),r&&(f.uv1=Ks.getInterpolatedAttribute(r,a,c,l,h,new St)),o&&(f.normal=Ks.getInterpolatedAttribute(o,a,c,l,h,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new z,materialIndex:0};Ks.getNormal(Kl,Ql,jl,u.normal),f.face=u,f.barycoord=h}return f}var Ge=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],u=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(h,2));function x(g,m,p,y,v,_,b,w,T,E,M){let S=_/T,C=b/E,I=_/2,O=b/2,F=w/2,B=T+1,k=E+1,D=0,V=0,P=new z;for(let U=0;U<k;U++){let W=U*C-O;for(let H=0;H<B;H++){let $=H*S-I;P[g]=$*y,P[m]=W*v,P[p]=F,l.push(P.x,P.y,P.z),P[g]=0,P[m]=0,P[p]=w>0?1:-1,f.push(P.x,P.y,P.z),h.push(H/T),h.push(1-U/E),D+=1}}for(let U=0;U<E;U++)for(let W=0;W<T;W++){let H=u+W+B*U,$=u+W+B*(U+1),ot=u+(W+1)+B*(U+1),gt=u+(W+1)+B*U;c.push(H,$,gt),c.push($,ot,gt),V+=6}a.addGroup(d,V,M),d+=V,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Br(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=Br(n[e]);for(let s in i)t[s]=i[s]}return t}function cg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var l0={clone:Br,merge:Rn},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ta=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Js=new z,op=new St,ap=new St,Yn=class extends Ta{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Js.x,Js.y).multiplyScalar(-t/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Js.x,Js.y).multiplyScalar(-t/Js.z)}getViewSize(t,e){return this.getViewBounds(t,op,ap),e.subVectors(ap,op)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mo=-90,go=1,_c=class extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(mo,go,t,e);s.layers=this.layers,this.add(s);let r=new Yn(mo,go,t,e);r.layers=this.layers,this.add(r);let o=new Yn(mo,go,t,e);o.layers=this.layers,this.add(o);let a=new Yn(mo,go,t,e);a.layers=this.layers,this.add(a);let c=new Yn(mo,go,t,e);c.layers=this.layers,this.add(c);let l=new Yn(mo,go,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},wa=class extends Fn{constructor(t=[],e=Fr,i,s,r,o,a,c,l,f){super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bc=class extends os{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ge(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Ls});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===nr&&(e.minFilter=pi),new _c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Pe=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&u>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var wo=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ao=class extends Fn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Kn,f=Kn,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Jn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xo=new oe,lp=new oe,ic=[],cp=new as,dg=new oe,la=new pe,ca=new Rs,yn=class extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xo),cp.copy(t.boundingBox).applyMatrix4(xo),this.boundingBox.union(cp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xo),ca.copy(t.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xo),lp.multiplyMatrices(i,xo),la.matrixWorld=lp,la.raycast(t,ic);for(let o=0,a=ic.length;o<a;o++){let c=ic[o];c.instanceId=r,c.object=this,e.push(c)}ic.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ao(new Float32Array(s*this.count),s,this.count,jc,Hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bf=new z,pg=new z,mg=new ee,rs=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bf.subVectors(i,e).cross(pg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||mg.getNormalMatrix(t),s=this.coplanarPoint(Bf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mr=new Rs,gg=new St(.5,.5),sc=new z,Eo=class{constructor(t=new rs,e=new rs,i=new rs,s=new rs,r=new rs,o=new rs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],x=r[8],g=r[9],m=r[10],p=r[11],y=r[12],v=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-o,d-f,p-x,b-y).normalize(),s[1].setComponents(l+o,d+f,p+x,b+y).normalize(),s[2].setComponents(l+a,d+h,p+g,b+v).normalize(),s[3].setComponents(l-a,d-h,p-g,b-v).normalize(),i)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,d-u,p-m,b-_).normalize();else if(s[4].setComponents(l-c,d-u,p-m,b-_).normalize(),e===Fi)s[5].setComponents(l+c,d+u,p+m,b+_).normalize();else if(e===xa)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let e=gg.distanceTo(t.center);return Mr.radius=.7071067811865476+e,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(sc.x=s.normal.x>0?t.max.x:t.min.x,sc.y=s.normal.y>0?t.max.y:t.min.y,sc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Co=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hp=new oe,Yf=new _a,rc=new Rs,oc=new z,Aa=class extends He{constructor(t=new ve,e=new Co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,t.ray.intersectsSphere(rc)===!1)return;hp.copy(s).invert(),Yf.copy(t.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=u,g=d;x<g;x++){let m=l.getX(x);oc.fromBufferAttribute(h,m),fp(oc,m,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=u,g=d;x<g;x++)oc.fromBufferAttribute(h,x),fp(oc,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fp(n,t,e,i,s,r,o){let a=Yf.distanceSqToPoint(n);if(a<e){let c=new z;Yf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Oi=class extends Fn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ea=class extends Fn{constructor(t,e,i=ir,s,r,o,a=Kn,c=Kn,l,f=_o,h=1){if(f!==_o&&f!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new So(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ca=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ra=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,f=new St;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=i+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],x=0,g=[],m=i/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(d,2));function y(){let _=new z,b=new z,w=0,T=(e-t)/i;for(let E=0;E<=r;E++){let M=[],S=E/r,C=S*(e-t)+t;for(let I=0;I<=s;I++){let O=I/s,F=O*c+a,B=Math.sin(F),k=Math.cos(F);b.x=C*B,b.y=-S*i+m,b.z=C*k,h.push(b.x,b.y,b.z),_.set(B,T,k).normalize(),u.push(_.x,_.y,_.z),d.push(O,1-S),M.push(x++)}g.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let S=g[M][E],C=g[M+1][E],I=g[M+1][E+1],O=g[M][E+1];(t>0||M!==0)&&(f.push(S,C,O),w+=3),(e>0||M!==r-1)&&(f.push(C,I,O),w+=3)}l.addGroup(p,w,0),p+=w}function v(_){let b=x,w=new St,T=new z,E=0,M=_===!0?t:e,S=_===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*S,0),u.push(0,S,0),d.push(.5,.5),x++;let C=x;for(let I=0;I<=s;I++){let F=I/s*c+a,B=Math.cos(F),k=Math.sin(F);T.x=M*k,T.y=m*S,T.z=M*B,h.push(T.x,T.y,T.z),u.push(0,S,0),w.x=B*.5+.5,w.y=k*.5*S+.5,d.push(w.x,w.y),x++}for(let I=0;I<s;I++){let O=b+I,F=C+I;_===!0?f.push(F,F+1,O):f.push(F+1,F,O),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class n extends Cn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mc=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new z,_=new z,b=new z;for(let w=0;w<e.length;w+=3)d(e[w+0],v),d(e[w+1],_),d(e[w+2],b),c(v,_,b,y)}function c(y,v,_,b){let w=b+1,T=[];for(let E=0;E<=w;E++){T[E]=[];let M=y.clone().lerp(_,E/w),S=v.clone().lerp(_,E/w),C=w-E;for(let I=0;I<=C;I++)I===0&&E===w?T[E][I]=M:T[E][I]=M.clone().lerp(S,I/C)}for(let E=0;E<w;E++)for(let M=0;M<2*(w-E)-1;M++){let S=Math.floor(M/2);M%2===0?(u(T[E][S+1]),u(T[E+1][S]),u(T[E][S])):(u(T[E][S+1]),u(T[E+1][S+1]),u(T[E+1][S]))}}function l(y){let v=new z;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function f(){let y=new z;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;o.push(_,1-b)}x(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],b=o[y+4],w=Math.max(v,_,b),T=Math.min(v,_,b);w>.9&&T<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function x(){let y=new z,v=new z,_=new z,b=new z,w=new St,T=new St,E=new St;for(let M=0,S=0;M<r.length;M+=9,S+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),w.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),E.set(o[S+4],o[S+5]),b.copy(y).add(v).add(_).divideScalar(3);let C=m(b);g(w,S+0,y,C),g(T,S+2,v,C),g(E,S+4,_,C)}}function g(y,v,_,b){b<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new St:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],o=[],a=new z,c=new oe;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ro=class extends mi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new St){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sc=class extends Ro{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ac=new z,zf=new vu,Vf=new vu,Hf=new vu,Ti=class extends mi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(ac.subVectors(s[0],s[1]).add(s[0]),l=ac);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(ac.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ac),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),zf.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,x,g,m),Vf.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,x,g,m),Hf.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,x,g,m)}else this.curveType==="catmullrom"&&(zf.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),Vf.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Hf.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return i.set(zf.calc(c),Vf.calc(c),Hf.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function up(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function xg(n,t){let e=1-n;return e*e*t}function yg(n,t){return 2*(1-n)*n*t}function vg(n,t){return n*n*t}function da(n,t,e,i){return xg(n,t)+yg(n,e)+vg(n,i)}function _g(n,t){let e=1-n;return e*e*e*t}function bg(n,t){let e=1-n;return 3*e*e*n*t}function Mg(n,t){return 3*(1-n)*n*n*t}function Sg(n,t){return n*n*n*t}function pa(n,t,e,i,s){return _g(n,t)+bg(n,e)+Mg(n,i)+Sg(n,s)}var Ia=class extends mi{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pa(t,s.x,r.x,o.x,a.x),pa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends mi{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pa(t,s.x,r.x,o.x,a.x),pa(t,s.y,r.y,o.y,a.y),pa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pa=class extends mi{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends mi{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends mi{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(da(t,s.x,r.x,o.x),da(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends mi{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(da(t,s.x,r.x,o.x),da(t,s.y,r.y,o.y),da(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(up(a,c.x,l.x,f.x,h.x),up(a,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:Ti,CubicBezierCurve:Ia,CubicBezierCurve3:Tc,EllipseCurve:Ro,LineCurve:Pa,LineCurve3:wc,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Ua,SplineCurve:Rr}),Ec=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ac[s.type]().fromJSON(s))}return this}},Na=class extends Ec{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Pa(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Da(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ia(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Ro(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bi=class extends Na{constructor(t){super(t),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Na().fromJSON(s))}return this}};function Tg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=c0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Rg(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let f=-1/0,h=-1/0;for(let u=e;u<s;u+=e){let d=n[u],x=n[u+1];d<a&&(a=d),x<c&&(c=x),d>f&&(f=d),x>h&&(h=x)}l=Math.max(f-a,h-c),l=l!==0?32767/l:0}return Fa(r,o,e,a,c,l,0),o}function c0(n,t,e,i,s){let r;if(s===zg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=dp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=dp(o/i|0,n[o],n[o+1],r);return r&&Lo(r,r.next)&&(Oa(r),r=r.next),r}function Lr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Lo(e,e.next)||ze(e.prev,e,e.next)===0)){if(Oa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Fa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Ug(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Ag(n,i,s,r):wg(n)){t.push(c.i,n.i,l.i),Oa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Eg(Lr(n),t),Fa(n,t,e,i,s,r,2)):o===2&&Cg(n,t,e,i,s,r):Fa(Lr(n),t,e,i,s,r,1);break}}}function wg(n){let t=n.prev,e=n,i=n.next;if(ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=Math.min(s,r,o),h=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=f&&x.x<=u&&x.y>=h&&x.y<=d&&ha(s,a,r,c,o,l,x.x,x.y)&&ze(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Ag(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ze(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,u=o.y,d=Math.min(a,c,l),x=Math.min(f,h,u),g=Math.max(a,c,l),m=Math.max(f,h,u),p=Jf(d,x,t,e,i),y=Jf(g,m,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=g&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&ha(a,f,c,h,l,u,v.x,v.y)&&ze(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&ha(a,f,c,h,l,u,_.x,_.y)&&ze(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=g&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&ha(a,f,c,h,l,u,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&ha(a,f,c,h,l,u,_.x,_.y)&&ze(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Eg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Lo(i,s)&&f0(i,e,e.next,s)&&ka(i,s)&&ka(s,i)&&(t.push(i.i,e.i,s.i),Oa(e),Oa(e.next),e=n=s),e=e.next}while(e!==n);return Lr(e)}function Cg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kg(o,a)){let c=u0(o,a);o=Lr(o,o.next),c=Lr(c,c.next),Fa(o,t,e,i,s,r,0),Fa(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Rg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=c0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Fg(l))}s.sort(Lg);for(let r=0;r<s.length;r++)e=Ig(s[r],e);return e}function Lg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ig(n,t){let e=Pg(n,t);if(!e)return t;let i=u0(e,n);return Lr(i,i.next),Lr(e,e.next)}function Pg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Lo(n,e))return e;do{if(Lo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,f=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&h0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);ka(e,n)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&Dg(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function Dg(n,t){return ze(n.prev,n,t.prev)<0&&ze(t.next,n,n.next)<0}function Ug(n,t,e,i){let s=n;do s.z===0&&(s.z=Jf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ng(s)}function Ng(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Jf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Fg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function h0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ha(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&h0(n,t,e,i,s,r,o,a)}function kg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Og(n,t)&&(ka(n,t)&&ka(t,n)&&Bg(n,t)&&(ze(n.prev,n,t.prev)||ze(n,t.prev,t))||Lo(n,t)&&ze(n.prev,n,n.next)>0&&ze(t.prev,t,t.next)>0)}function ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Lo(n,t){return n.x===t.x&&n.y===t.y}function f0(n,t,e,i){let s=cc(ze(n,t,e)),r=cc(ze(n,t,i)),o=cc(ze(e,i,n)),a=cc(ze(e,i,t));return!!(s!==r&&o!==a||s===0&&lc(n,e,t)||r===0&&lc(n,i,t)||o===0&&lc(e,n,i)||a===0&&lc(e,t,i))}function lc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function cc(n){return n>0?1:n<0?-1:0}function Og(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&f0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ka(n,t){return ze(n.prev,n,n.next)<0?ze(n,t,n.next)>=0&&ze(n,n.prev,t)>=0:ze(n,t,n.prev)<0||ze(n,n.next,t)<0}function Bg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function u0(n,t){let e=Kf(n.i,n.x,n.y),i=Kf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dp(n,t,e,i){let s=Kf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Qf=class{static triangulate(t,e,i=2){return Tg(t,e,i)}},Tr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pp(t),mp(i,t);let o=t.length;e.forEach(pp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,mp(i,e[c]);let a=Qf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function pp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ls=class n extends ve{constructor(t=new Bi([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Vg,v,_=!1,b,w,T,E;p&&(v=p.getSpacedPoints(f),_=!0,u=!1,b=p.computeFrenetFrames(f,!1),w=new z,T=new z,E=new z),u||(m=0,d=0,x=0,g=0);let M=a.extractPoints(l),S=M.shape,C=M.holes;if(!Tr.isClockWise(S)){S=S.reverse();for(let tt=0,it=C.length;tt<it;tt++){let Q=C[tt];Tr.isClockWise(Q)&&(C[tt]=Q.reverse())}}function O(tt){let Q=10000000000000001e-36,st=tt[0];for(let xt=1;xt<=tt.length;xt++){let lt=xt%tt.length,pt=tt[lt],$t=pt.x-st.x,Xt=pt.y-st.y,L=$t*$t+Xt*Xt,A=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(st.x),Math.abs(st.y)),Y=Q*A*A;if(L<=Y){tt.splice(lt,1),xt--;continue}st=pt}}O(S),C.forEach(O);let F=C.length,B=S;for(let tt=0;tt<F;tt++){let it=C[tt];S=S.concat(it)}function k(tt,it,Q){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(it,Q)}let D=S.length;function V(tt,it,Q){let st,xt,lt,pt=tt.x-it.x,$t=tt.y-it.y,Xt=Q.x-tt.x,L=Q.y-tt.y,A=pt*pt+$t*$t,Y=pt*L-$t*Xt;if(Math.abs(Y)>Number.EPSILON){let nt=Math.sqrt(A),dt=Math.sqrt(Xt*Xt+L*L),rt=it.x-$t/nt,Vt=it.y+pt/nt,Tt=Q.x-L/dt,kt=Q.y+Xt/dt,Ot=((Tt-rt)*L-(kt-Vt)*Xt)/(pt*L-$t*Xt);st=rt+pt*Ot-tt.x,xt=Vt+$t*Ot-tt.y;let vt=st*st+xt*xt;if(vt<=2)return new St(st,xt);lt=Math.sqrt(vt/2)}else{let nt=!1;pt>Number.EPSILON?Xt>Number.EPSILON&&(nt=!0):pt<-Number.EPSILON?Xt<-Number.EPSILON&&(nt=!0):Math.sign($t)===Math.sign(L)&&(nt=!0),nt?(st=-$t,xt=pt,lt=Math.sqrt(A)):(st=pt,xt=$t,lt=Math.sqrt(A/2))}return new St(st/lt,xt/lt)}let P=[];for(let tt=0,it=B.length,Q=it-1,st=tt+1;tt<it;tt++,Q++,st++)Q===it&&(Q=0),st===it&&(st=0),P[tt]=V(B[tt],B[Q],B[st]);let U=[],W,H=P.concat();for(let tt=0,it=F;tt<it;tt++){let Q=C[tt];W=[];for(let st=0,xt=Q.length,lt=xt-1,pt=st+1;st<xt;st++,lt++,pt++)lt===xt&&(lt=0),pt===xt&&(pt=0),W[st]=V(Q[st],Q[lt],Q[pt]);U.push(W),H=H.concat(W)}let $;if(m===0)$=Tr.triangulateShape(B,C);else{let tt=[],it=[];for(let Q=0;Q<m;Q++){let st=Q/m,xt=d*Math.cos(st*Math.PI/2),lt=x*Math.sin(st*Math.PI/2)+g;for(let pt=0,$t=B.length;pt<$t;pt++){let Xt=k(B[pt],P[pt],lt);Z(Xt.x,Xt.y,-xt),st===0&&tt.push(Xt)}for(let pt=0,$t=F;pt<$t;pt++){let Xt=C[pt];W=U[pt];let L=[];for(let A=0,Y=Xt.length;A<Y;A++){let nt=k(Xt[A],W[A],lt);Z(nt.x,nt.y,-xt),st===0&&L.push(nt)}st===0&&it.push(L)}}$=Tr.triangulateShape(tt,it)}let ot=$.length,gt=x+g;for(let tt=0;tt<D;tt++){let it=u?k(S[tt],H[tt],gt):S[tt];_?(T.copy(b.normals[0]).multiplyScalar(it.x),w.copy(b.binormals[0]).multiplyScalar(it.y),E.copy(v[0]).add(T).add(w),Z(E.x,E.y,E.z)):Z(it.x,it.y,0)}for(let tt=1;tt<=f;tt++)for(let it=0;it<D;it++){let Q=u?k(S[it],H[it],gt):S[it];_?(T.copy(b.normals[tt]).multiplyScalar(Q.x),w.copy(b.binormals[tt]).multiplyScalar(Q.y),E.copy(v[tt]).add(T).add(w),Z(E.x,E.y,E.z)):Z(Q.x,Q.y,h/f*tt)}for(let tt=m-1;tt>=0;tt--){let it=tt/m,Q=d*Math.cos(it*Math.PI/2),st=x*Math.sin(it*Math.PI/2)+g;for(let xt=0,lt=B.length;xt<lt;xt++){let pt=k(B[xt],P[xt],st);Z(pt.x,pt.y,h+Q)}for(let xt=0,lt=C.length;xt<lt;xt++){let pt=C[xt];W=U[xt];for(let $t=0,Xt=pt.length;$t<Xt;$t++){let L=k(pt[$t],W[$t],st);_?Z(L.x,L.y+v[f-1].y,v[f-1].x+Q):Z(L.x,L.y,h+Q)}}}K(),ct();function K(){let tt=s.length/3;if(u){let it=0,Q=D*it;for(let st=0;st<ot;st++){let xt=$[st];yt(xt[2]+Q,xt[1]+Q,xt[0]+Q)}it=f+m*2,Q=D*it;for(let st=0;st<ot;st++){let xt=$[st];yt(xt[0]+Q,xt[1]+Q,xt[2]+Q)}}else{for(let it=0;it<ot;it++){let Q=$[it];yt(Q[2],Q[1],Q[0])}for(let it=0;it<ot;it++){let Q=$[it];yt(Q[0]+D*f,Q[1]+D*f,Q[2]+D*f)}}i.addGroup(tt,s.length/3-tt,0)}function ct(){let tt=s.length/3,it=0;wt(B,it),it+=B.length;for(let Q=0,st=C.length;Q<st;Q++){let xt=C[Q];wt(xt,it),it+=xt.length}i.addGroup(tt,s.length/3-tt,1)}function wt(tt,it){let Q=tt.length;for(;--Q>=0;){let st=Q,xt=Q-1;xt<0&&(xt=tt.length-1);for(let lt=0,pt=f+m*2;lt<pt;lt++){let $t=D*lt,Xt=D*(lt+1),L=it+st+$t,A=it+xt+$t,Y=it+xt+Xt,nt=it+st+Xt;at(L,A,Y,nt)}}}function Z(tt,it,Q){c.push(tt),c.push(it),c.push(Q)}function yt(tt,it,Q){zt(tt),zt(it),zt(Q);let st=s.length/3,xt=y.generateTopUV(i,s,st-3,st-2,st-1);N(xt[0]),N(xt[1]),N(xt[2])}function at(tt,it,Q,st){zt(tt),zt(it),zt(st),zt(it),zt(Q),zt(st);let xt=s.length/3,lt=y.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);N(lt[0]),N(lt[1]),N(lt[3]),N(lt[1]),N(lt[2]),N(lt[3])}function zt(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function N(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Hg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ac[s.type]().fromJSON(s)),new n(i,t.options)}},Vg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new St(r,o),new St(a,c),new St(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],f=t[i*3+1],h=t[i*3+2],u=t[s*3],d=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new St(o,1-c),new St(l,1-h),new St(u,1-x),new St(g,1-p)]:[new St(a,1-c),new St(f,1-h),new St(d,1-x),new St(m,1-p)]}};function Hg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var cs=class n extends Mc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Fe=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=t/a,u=e/c,d=[],x=[],g=[],m=[];for(let p=0;p<f;p++){let y=p*u-o;for(let v=0;v<l;v++){let _=v*h-r;x.push(_,-y,0),g.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),b=y+1+l*(p+1),w=y+1+l*p;d.push(v,_,w),d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(g,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ba=class n extends ve{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],f=[],h=t,u=(e-t)/s,d=new z,x=new St;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,f.push(x.x,x.y)}h+=u}for(let g=0;g<s;g++){let m=g*(i+1);for(let p=0;p<i;p++){let y=p+m,v=y,_=y+i+1,b=y+i+2,w=y+1;a.push(v,_,w),a.push(_,b,w)}}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var za=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new z,u=new z,d=[],x=[],g=[],m=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let w=b/e;h.x=-t*Math.cos(s+w*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+w*r)*Math.sin(o+v*a),x.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),m.push(w+_,1-v),y.push(l++)}f.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let v=f[p][y+1],_=f[p][y],b=f[p+1][y],w=f[p+1][y+1];(p!==0||o>0)&&d.push(v,_,w),(p!==i-1||c<Math.PI)&&d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(g,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gi=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new z,h=new z,u=new z;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let g=x/s*r,m=d/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(g),h.y=(t+e*Math.cos(m))*Math.sin(g),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),f.x=t*Math.cos(g),f.y=t*Math.sin(g),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,y=(s+1)*d+x;o.push(g,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var zi=class n extends ve{constructor(t=new Ua(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new St,f=new z,h=[],u=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(d,2));function g(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),y(),p()}function m(v){f=t.getPointAt(v/e,f);let _=o.normals[v],b=o.binormals[v];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,E=Math.sin(T),M=-Math.cos(T);c.x=M*_.x+E*b.x,c.y=M*_.y+E*b.y,c.z=M*_.z+E*b.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let b=(s+1)*(v-1)+(_-1),w=(s+1)*v+(_-1),T=(s+1)*v+_,E=(s+1)*(v-1)+_;x.push(b,w,E),x.push(w,T,E)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ac[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ir=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Pr=class extends ki{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Gt(16777215),this.specular=new Gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Dr=class extends ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cc=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Gg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends Ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wf,endingEnd:Wf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xf:r=t,a=2*e-i;break;case qf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xf:o=t,c=2*i-e;break;case qf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),g=x*x,m=g*x,p=-u*m+2*u*g-u*x,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*x+1,v=(-1-d)*m+(1.5+d)*g+.5*x,_=d*m-d*g;for(let b=0;b!==a;++b)r[b]=p*o[f+b]+y*o[l+b]+v*o[c+b]+_*o[h+b];return r}},Ic=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*f;return r}},Pc=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hc(e,this.TimeBufferType),this.values=hc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:hc(t.times,Array),values:hc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ma:e=this.InterpolantFactoryMethodDiscrete;break;case gc:e=this.InterpolantFactoryMethodLinear;break;case fc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Gg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,u=h-i,d=h+i;for(let x=0;x!==i;++x){let g=e[h+x];if(g!==e[u+x]||g!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=gc;var tr=class extends xi{constructor(t,e,i){super(t,e,i)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=ma;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};Dc.prototype.ValueTypeName="color";var Uc=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};Uc.prototype.ValueTypeName="number";var Nc=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)Nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Va=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends xi{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=ma;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};Fc.prototype.ValueTypeName="vector";var kc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},d0=new kc,Oc=class{constructor(t){this.manager=t!==void 0?t:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ga=class extends Ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gf=new oe,gp=new z,xp=new z,jf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;gp.setFromMatrixPosition(t.matrixWorld),e.position.copy(gp),xp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xp),e.updateMatrixWorld(),Gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Nr=class extends Ta{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends jf{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Io=class extends Ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new tu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bc=class extends Yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _u="\\[\\]\\.:\\/",Wg=new RegExp("["+_u+"]","g"),bu="[^"+_u+"]",Xg="[^"+_u.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",bu),$g=/(WCOD+)?/.source.replace("WCOD",Xg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),Jg=new RegExp("^"+qg+$g+Zg+Yg+"$"),Kg=["material","materials","bones","map"],eu=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(t){let e=Jg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=eu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mb=new Float32Array(1);function Mu(n,t,e,i){let s=Qg(i);switch(e){case fu:return n*t;case jc:return n*t/s.components*s.byteLength;case th:return n*t/s.components*s.byteLength;case du:return n*t*2/s.components*s.byteLength;case eh:return n*t*2/s.components*s.byteLength;case uu:return n*t*3/s.components*s.byteLength;case wi:return n*t*4/s.components*s.byteLength;case nh:return n*t*4/s.components*s.byteLength;case Za:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sh:case oh:return Math.max(n,16)*Math.max(t,8)/4;case ih:case rh:return Math.max(n,8)*Math.max(t,8)/2;case ah:case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Th:case wh:case Ah:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Eh:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Rh:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(n){switch(n){case Vi:case au:return{byteLength:1,components:1};case Po:case lu:case Do:return{byteLength:2,components:1};case Kc:case Qc:return{byteLength:2,components:4};case ir:case Jc:case Hi:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function k0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function t2(n){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let f=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,f);else{h.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<h.length;d++){let x=h[u],g=h[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,x=h.length;d<x;d++){let g=h[d];n.bufferSubData(l,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var e2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,i2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,l2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,h2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,p2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,m2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,g2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,x2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,T2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,w2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,A2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,E2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I2="gl_FragColor = linearToOutputTexel( gl_FragColor );",P2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,U2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,F2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,O2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,G2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Z2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,j2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Yx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ay=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ly=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,py=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_y=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,by=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,My=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ey=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ry=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ly=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Py=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:e2,alphahash_pars_fragment:n2,alphamap_fragment:i2,alphamap_pars_fragment:s2,alphatest_fragment:r2,alphatest_pars_fragment:o2,aomap_fragment:a2,aomap_pars_fragment:l2,batching_pars_vertex:c2,batching_vertex:h2,begin_vertex:f2,beginnormal_vertex:u2,bsdfs:d2,iridescence_fragment:p2,bumpmap_pars_fragment:m2,clipping_planes_fragment:g2,clipping_planes_pars_fragment:x2,clipping_planes_pars_vertex:y2,clipping_planes_vertex:v2,color_fragment:_2,color_pars_fragment:b2,color_pars_vertex:M2,color_vertex:S2,common:T2,cube_uv_reflection_fragment:w2,defaultnormal_vertex:A2,displacementmap_pars_vertex:E2,displacementmap_vertex:C2,emissivemap_fragment:R2,emissivemap_pars_fragment:L2,colorspace_fragment:I2,colorspace_pars_fragment:P2,envmap_fragment:D2,envmap_common_pars_fragment:U2,envmap_pars_fragment:N2,envmap_pars_vertex:F2,envmap_physical_pars_fragment:$2,envmap_vertex:k2,fog_vertex:O2,fog_pars_vertex:B2,fog_fragment:z2,fog_pars_fragment:V2,gradientmap_pars_fragment:H2,lightmap_pars_fragment:G2,lights_lambert_fragment:W2,lights_lambert_pars_fragment:X2,lights_pars_begin:q2,lights_toon_fragment:Z2,lights_toon_pars_fragment:Y2,lights_phong_fragment:J2,lights_phong_pars_fragment:K2,lights_physical_fragment:Q2,lights_physical_pars_fragment:j2,lights_fragment_begin:tx,lights_fragment_maps:ex,lights_fragment_end:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ox,map_fragment:ax,map_pars_fragment:lx,map_particle_fragment:cx,map_particle_pars_fragment:hx,metalnessmap_fragment:fx,metalnessmap_pars_fragment:ux,morphinstance_vertex:dx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:xx,normal_fragment_begin:yx,normal_fragment_maps:vx,normal_pars_fragment:_x,normal_pars_vertex:bx,normal_vertex:Mx,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:Ex,opaque_fragment:Cx,packing:Rx,premultiplied_alpha_fragment:Lx,project_vertex:Ix,dithering_fragment:Px,dithering_pars_fragment:Dx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:kx,shadowmap_vertex:Ox,shadowmask_pars_fragment:Bx,skinbase_vertex:zx,skinning_pars_vertex:Vx,skinning_vertex:Hx,skinnormal_vertex:Gx,specularmap_fragment:Wx,specularmap_pars_fragment:Xx,tonemapping_fragment:qx,tonemapping_pars_fragment:$x,transmission_fragment:Zx,transmission_pars_fragment:Yx,uv_pars_fragment:Jx,uv_pars_vertex:Kx,uv_vertex:Qx,worldpos_vertex:jx,background_vert:ty,background_frag:ey,backgroundCube_vert:ny,backgroundCube_frag:iy,cube_vert:sy,cube_frag:ry,depth_vert:oy,depth_frag:ay,distanceRGBA_vert:ly,distanceRGBA_frag:cy,equirect_vert:hy,equirect_frag:fy,linedashed_vert:uy,linedashed_frag:dy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:xy,meshmatcap_vert:yy,meshmatcap_frag:vy,meshnormal_vert:_y,meshnormal_frag:by,meshphong_vert:My,meshphong_frag:Sy,meshphysical_vert:Ty,meshphysical_frag:wy,meshtoon_vert:Ay,meshtoon_frag:Ey,points_vert:Cy,points_frag:Ry,shadow_vert:Ly,shadow_frag:Iy,sprite_vert:Py,sprite_frag:Dy},Ct={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},fs={basic:{uniforms:Rn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Rn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Rn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Rn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Rn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Rn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Rn([Ct.points,Ct.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Rn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Rn([Ct.common,Ct.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Rn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Rn([Ct.sprite,Ct.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Rn([Ct.common,Ct.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Rn([Ct.lights,Ct.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};fs.physical={uniforms:Rn([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Ph={r:0,b:0,g:0},zr=new Ye,Uy=new oe;function Ny(n,t,e,i,s,r,o){let a=new Gt(0),c=r===!0?0:1,l,f,h=null,u=0,d=null;function x(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function g(v){let _=!1,b=x(v);b===null?p(a,c):b&&b.isColor&&(p(b,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,_){let b=x(_);b&&(b.isCubeTexture||b.mapping===qa)?(f===void 0&&(f=new pe(new Ge(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Br(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),zr.copy(_.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(zr)),f.material.toneMapped=me.getTransfer(b.colorSpace)!==Me,(h!==b||u!==b.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new pe(new Fe(2,2),new kn({name:"BackgroundMaterial",uniforms:Br(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=me.getTransfer(b.colorSpace)!==Me,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Ph,yu(n)),i.buffers.color.setClear(Ph.r,Ph.g,Ph.b,_,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:g,addToRenderList:m,dispose:y}}function Fy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(S,C,I,O,F){let B=!1,k=h(O,I,C);r!==k&&(r=k,l(r.object)),B=d(S,O,I,F),B&&x(S,O,I,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(S,C,I,O),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,C,I){let O=I.wireframe===!0,F=i[S.id];F===void 0&&(F={},i[S.id]=F);let B=F[C.id];B===void 0&&(B={},F[C.id]=B);let k=B[O];return k===void 0&&(k=u(c()),B[O]=k),k}function u(S){let C=[],I=[],O=[];for(let F=0;F<e;F++)C[F]=0,I[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:O,object:S,attributes:{},index:null}}function d(S,C,I,O){let F=r.attributes,B=C.attributes,k=0,D=I.getAttributes();for(let V in D)if(D[V].location>=0){let U=F[V],W=B[V];if(W===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),U===void 0||U.attribute!==W||W&&U.data!==W.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function x(S,C,I,O){let F={},B=C.attributes,k=0,D=I.getAttributes();for(let V in D)if(D[V].location>=0){let U=B[V];U===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(U=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(U=S.instanceColor));let W={};W.attribute=U,U&&U.data&&(W.data=U.data),F[V]=W,k++}r.attributes=F,r.attributesNum=k,r.index=O}function g(){let S=r.newAttributes;for(let C=0,I=S.length;C<I;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){let I=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;I[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),F[S]!==C&&(n.vertexAttribDivisor(S,C),F[S]=C)}function y(){let S=r.newAttributes,C=r.enabledAttributes;for(let I=0,O=C.length;I<O;I++)C[I]!==S[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function v(S,C,I,O,F,B,k){k===!0?n.vertexAttribIPointer(S,C,I,F,B):n.vertexAttribPointer(S,C,I,O,F,B)}function _(S,C,I,O){g();let F=O.attributes,B=I.getAttributes(),k=C.defaultAttributeValues;for(let D in B){let V=B[D];if(V.location>=0){let P=F[D];if(P===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(P=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(P=S.instanceColor)),P!==void 0){let U=P.normalized,W=P.itemSize,H=t.get(P);if(H===void 0)continue;let $=H.buffer,ot=H.type,gt=H.bytesPerElement,K=ot===n.INT||ot===n.UNSIGNED_INT||P.gpuType===Jc;if(P.isInterleavedBufferAttribute){let ct=P.data,wt=ct.stride,Z=P.offset;if(ct.isInstancedInterleavedBuffer){for(let yt=0;yt<V.locationSize;yt++)p(V.location+yt,ct.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let yt=0;yt<V.locationSize;yt++)m(V.location+yt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let yt=0;yt<V.locationSize;yt++)v(V.location+yt,W/V.locationSize,ot,U,wt*gt,(Z+W/V.locationSize*yt)*gt,K)}else{if(P.isInstancedBufferAttribute){for(let ct=0;ct<V.locationSize;ct++)p(V.location+ct,P.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ct=0;ct<V.locationSize;ct++)m(V.location+ct);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ct=0;ct<V.locationSize;ct++)v(V.location+ct,W/V.locationSize,ot,U,W*gt,W/V.locationSize*ct*gt,K)}}else if(k!==void 0){let U=k[D];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(V.location,U);break;case 3:n.vertexAttrib3fv(V.location,U);break;case 4:n.vertexAttrib4fv(V.location,U);break;default:n.vertexAttrib1fv(V.location,U)}}}}y()}function b(){E();for(let S in i){let C=i[S];for(let I in C){let O=C[I];for(let F in O)f(O[F].object),delete O[F];delete C[I]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let I in C){let O=C[I];for(let F in O)f(O[F].object),delete O[F];delete C[I]}delete i[S.id]}function T(S){for(let C in i){let I=i[C];if(I[S.id]===void 0)continue;let O=I[S.id];for(let F in O)f(O[F].object),delete O[F];delete I[S.id]}}function E(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function ky(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),e.update(f,i,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let d=0;for(let x=0;x<h;x++)d+=f[x];e.update(d,i,1)}function c(l,f,h,u){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],f[x],u[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,u,0,h);let x=0;for(let g=0;g<h;g++)x+=f[g]*u[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Oy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==wi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Do&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Vi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Hi&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function By(n){let t=this,e=null,i=0,s=!1,r=!1,o=new rs,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||x===null||x.length===0||r&&!m)r?f(null):l();else{let y=r?0:i,v=y*4,_=p.clippingState||null;c.value=_,_=f(x,u,v,d);for(let b=0;b!==v;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,x){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=d+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==g;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function zy(n){let t=new WeakMap;function e(o,a){return a===$c?o.mapping=Fr:a===Zc&&(o.mapping=kr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===Zc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Oo=4,p0=[.125,.215,.35,.446,.526,.582],Gr=20,Su=new Nr,m0=new Gt,Tu=null,wu=0,Au=0,Eu=!1,Hr=(1+Math.sqrt(5))/2,ko=1/Hr,g0=[new z(-Hr,ko,0),new z(Hr,ko,0),new z(-ko,0,Hr),new z(ko,0,Hr),new z(0,Hr,-ko),new z(0,Hr,ko),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Vy=new z,Nh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Vy}=r;Tu=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tu,wu,Au),this._renderer.xr.enabled=Eu,t.scissorTest=!1,Dh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fr||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tu=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:Do,format:wi,colorSpace:Er,depthBuffer:!1},s=x0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=x0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hy(r)),this._blurMaterial=Gy(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,Su)}_sceneToCubeUV(t,e,i,s,r){let c=new Yn(90,1,e,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(m0),h.toneMapping=Is,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new Re({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),m=new pe(new Ge,g),p=!1,y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,p=!0):(g.color.copy(m0),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[v]));let b=this._cubeSize;Dh(s,_*b,v>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Fr||t.mapping===kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=v0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=y0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Dh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Su)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=g0[(s-r-1)%g0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new pe(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gr-1),g=r/x,m=isFinite(r)?1+Math.floor(f*g):Gr;m>Gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gr}`);let p=[],y=0;for(let T=0;T<Gr;++T){let E=T/g,M=Math.exp(-E*E/2);p.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-i;let _=this._sizeLods[s],b=3*_*(s>v-Oo?s-v+Oo:0),w=4*(this._cubeSize-_);Dh(e,b,w,3*_,2*_),c.setRenderTarget(e),c.render(h,Su)}};function Hy(n){let t=[],e=[],i=[],s=n,r=n-Oo+1+p0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Oo?c=p0[o-n+Oo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,x=6,g=3,m=2,p=1,y=new Float32Array(g*x*d),v=new Float32Array(m*x*d),_=new Float32Array(p*x*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,E=w>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(M,g*x*w),v.set(u,m*x*w);let S=[w,w,w,w,w,w];_.set(S,p*x*w)}let b=new ve;b.setAttribute("position",new Jn(y,g)),b.setAttribute("uv",new Jn(v,m)),b.setAttribute("faceIndex",new Jn(_,p)),t.push(b),s>Oo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function x0(n,t,e){let i=new os(n,t,e);return i.texture.mapping=qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Gy(n,t,e){let i=new Float32Array(Gr),s=new z(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function y0(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function v0(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function ku(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===$c||c===Zc,f=c===Fr||c===kr;if(l||f){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Nh(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Nh(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Xy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Mo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qy(n,t,e,i){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){let u=h.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function l(h){let u=[],d=h.index,x=h.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let v=0,_=y.length;v<_;v+=3){let b=y[v+0],w=y[v+1],T=y[v+2];u.push(b,w,w,T,T,b)}}else if(x!==void 0){let y=x.array;g=x.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let b=v+0,w=v+1,T=v+2;u.push(b,w,w,T,T,b)}}else return;let m=new(xu(u)?Sa:Ma)(u,1);m.version=g;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function $y(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function l(u,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,u*o,x),e.update(d,i,x))}function f(u,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,i,1)}function h(u,d,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,g,0,x);let p=0;for(let y=0;y<x;y++)p+=d[y]*g[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Zy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Yy(n,t,e){let i=new WeakMap,s=new Ve;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let M=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let _=a.attributes.position.count*v,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*h),T=new va(w,_,b,h);T.type=Hi,T.needsUpdate=!0;let E=v*4;for(let S=0;S<h;S++){let C=m[S],I=p[S],O=y[S],F=_*b*4*S;for(let B=0;B<C.count;B++){let k=B*E;d===!0&&(s.fromBufferAttribute(C,B),w[F+k+0]=s.x,w[F+k+1]=s.y,w[F+k+2]=s.z,w[F+k+3]=0),x===!0&&(s.fromBufferAttribute(I,B),w[F+k+4]=s.x,w[F+k+5]=s.y,w[F+k+6]=s.z,w[F+k+7]=0),g===!0&&(s.fromBufferAttribute(O,B),w[F+k+8]=s.x,w[F+k+9]=s.y,w[F+k+10]=s.z,w[F+k+11]=O.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new St(_,b)},i.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Jy(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var O0=new Fn,_0=new Ea(1,1),B0=new va,z0=new vc,V0=new wa,b0=[],M0=[],S0=new Float32Array(16),T0=new Float32Array(9),w0=new Float32Array(4);function zo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=b0[s];if(r===void 0&&(r=new Float32Array(s),b0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kh(n,t){let e=M0[t];e===void 0&&(e=new Int32Array(t),M0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ky(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function ev(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;w0.set(i),n.uniformMatrix2fv(this.addr,!1,w0),an(e,i)}}function nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;T0.set(i),n.uniformMatrix3fv(this.addr,!1,T0),an(e,i)}}function iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;S0.set(i),n.uniformMatrix4fv(this.addr,!1,S0),an(e,i)}}function sv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function lv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function uv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_0.compareFunction=pu,r=_0):r=O0,e.setTexture2D(t||r,s)}function dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||z0,s)}function pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||V0,s)}function mv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||B0,s)}function gv(n){switch(n){case 5126:return Ky;case 35664:return Qy;case 35665:return jy;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function xv(n,t){n.uniform1fv(this.addr,t)}function yv(n,t){let e=zo(t,this.size,2);n.uniform2fv(this.addr,e)}function vv(n,t){let e=zo(t,this.size,3);n.uniform3fv(this.addr,e)}function _v(n,t){let e=zo(t,this.size,4);n.uniform4fv(this.addr,e)}function bv(n,t){let e=zo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Mv(n,t){let e=zo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Sv(n,t){let e=zo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Tv(n,t){n.uniform1iv(this.addr,t)}function wv(n,t){n.uniform2iv(this.addr,t)}function Av(n,t){n.uniform3iv(this.addr,t)}function Ev(n,t){n.uniform4iv(this.addr,t)}function Cv(n,t){n.uniform1uiv(this.addr,t)}function Rv(n,t){n.uniform2uiv(this.addr,t)}function Lv(n,t){n.uniform3uiv(this.addr,t)}function Iv(n,t){n.uniform4uiv(this.addr,t)}function Pv(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||O0,r[o])}function Dv(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||z0,r[o])}function Uv(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||V0,r[o])}function Nv(n,t,e){let i=this.cache,s=t.length,r=kh(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||B0,r[o])}function Fv(n){switch(n){case 5126:return xv;case 35664:return yv;case 35665:return vv;case 35666:return _v;case 35674:return bv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return Tv;case 35667:case 35671:return wv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Cv;case 36294:return Rv;case 36295:return Lv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}var Ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}},Lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},Iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function A0(n,t){n.seq.push(t),n.map[t.id]=t}function kv(n,t,e){let i=n.name,s=i.length;for(Cu.lastIndex=0;;){let r=Cu.exec(i),o=Cu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){A0(e,l===void 0?new Ru(a,n,t):new Lu(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Iu(a),A0(e,h)),e=h}}}var Bo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function E0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ov=37297,Bv=0;function zv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var C0=new ee;function Vv(n){me._getMatrix(C0,me.workingColorSpace,n);let t=`mat3( ${C0.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case ga:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function R0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zv(n.getShaderSource(t),a)}else return r}function Hv(n,t){let e=Vv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gv(n,t){let e;switch(t){case Vp:e="Linear";break;case Hp:e="Reinhard";break;case Gp:e="Cineon";break;case Wp:e="ACESFilmic";break;case qp:e="AgX";break;case $p:e="Neutral";break;case Xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uh=new z;function Wv(){me.getLuminanceCoefficients(Uh);let n=Uh.x.toFixed(4),t=Uh.y.toFixed(4),e=Uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function qv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $v(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ja(n){return n!==""}function L0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function I0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(n){return n.replace(Zv,Jv)}var Yv=new Map;function Jv(n,t){let e=ce[t];if(e===void 0){let i=Yv.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Pu(e)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P0(n){return n.replace(Kv,Qv)}function Qv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function D0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function jv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===iu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===_p?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hs&&(t="SHADOWMAP_TYPE_VSM"),t}function t3(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fr:case kr:t="ENVMAP_TYPE_CUBE";break;case qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e3(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case kr:t="ENVMAP_MODE_REFRACTION";break}return t}function n3(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xa:t="ENVMAP_BLENDING_MULTIPLY";break;case Bp:t="ENVMAP_BLENDING_MIX";break;case zp:t="ENVMAP_BLENDING_ADD";break}return t}function i3(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function s3(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=jv(e),l=t3(e),f=e3(e),h=n3(e),u=i3(e),d=Xv(e),x=qv(r),g=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ja).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ja).join(`
`),p.length>0&&(p+=`
`)):(m=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),p=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Is?"#define TONE_MAPPING":"",e.toneMapping!==Is?ce.tonemapping_pars_fragment:"",e.toneMapping!==Is?Gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Hv("linearToOutputTexel",e.outputColorSpace),Wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),o=Pu(o),o=L0(o,e),o=I0(o,e),a=Pu(a),a=L0(a,e),a=I0(a,e),o=P0(o),a=P0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,b=E0(s,s.VERTEX_SHADER,v),w=E0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,b),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(w)||"",B=I.trim(),k=O.trim(),D=F.trim(),V=!0,P=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,w);else{let U=R0(s,b,"vertex"),W=R0(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+U+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||D==="")&&(P=!1);P&&(C.diagnostics={runnable:V,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:D,prefix:p}})}s.deleteShader(b),s.deleteShader(w),E=new Bo(s,g),M=$v(s,g)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Ov)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var r3=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uu(t),e.set(t,i)),i}},Uu=class{constructor(t){this.id=r3++,this.code=t,this.usedTimes=0}};function o3(n,t,e,i,s,r,o){let a=new ba,c=new Du,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,C,I,O){let F=I.fog,B=O.geometry,k=M.isMeshStandardMaterial?I.environment:null,D=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),V=D&&D.mapping===qa?D.image.height:null,P=x[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let U=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,W=U!==void 0?U.length:0,H=0;B.morphAttributes.position!==void 0&&(H=1),B.morphAttributes.normal!==void 0&&(H=2),B.morphAttributes.color!==void 0&&(H=3);let $,ot,gt,K;if(P){let ye=fs[P];$=ye.vertexShader,ot=ye.fragmentShader}else $=M.vertexShader,ot=M.fragmentShader,c.update(M),gt=c.getVertexShaderID(M),K=c.getFragmentShaderID(M);let ct=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Z=O.isInstancedMesh===!0,yt=O.isBatchedMesh===!0,at=!!M.map,zt=!!M.matcap,N=!!D,tt=!!M.aoMap,it=!!M.lightMap,Q=!!M.bumpMap,st=!!M.normalMap,xt=!!M.displacementMap,lt=!!M.emissiveMap,pt=!!M.metalnessMap,$t=!!M.roughnessMap,Xt=M.anisotropy>0,L=M.clearcoat>0,A=M.dispersion>0,Y=M.iridescence>0,nt=M.sheen>0,dt=M.transmission>0,rt=Xt&&!!M.anisotropyMap,Vt=L&&!!M.clearcoatMap,Tt=L&&!!M.clearcoatNormalMap,kt=L&&!!M.clearcoatRoughnessMap,Ot=Y&&!!M.iridescenceMap,vt=Y&&!!M.iridescenceThicknessMap,It=nt&&!!M.sheenColorMap,te=nt&&!!M.sheenRoughnessMap,Wt=!!M.specularMap,Rt=!!M.specularColorMap,le=!!M.specularIntensityMap,G=dt&&!!M.transmissionMap,Mt=dt&&!!M.thicknessMap,At=!!M.gradientMap,Ut=!!M.alphaMap,_t=M.alphaTest>0,ht=!!M.alphaHash,Bt=!!M.extensions,re=Is;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(re=n.toneMapping);let Ee={shaderID:P,shaderType:M.type,shaderName:M.name,vertexShader:$,fragmentShader:ot,defines:M.defines,customVertexShaderID:gt,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:yt,batchingColor:yt&&O._colorsTexture!==null,instancing:Z,instancingColor:Z&&O.instanceColor!==null,instancingMorph:Z&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Er,alphaToCoverage:!!M.alphaToCoverage,map:at,matcap:zt,envMap:N,envMapMode:N&&D.mapping,envMapCubeUVHeight:V,aoMap:tt,lightMap:it,bumpMap:Q,normalMap:st,displacementMap:u&&xt,emissiveMap:lt,normalMapObjectSpace:st&&M.normalMapType===Kp,normalMapTangentSpace:st&&M.normalMapType===Qa,metalnessMap:pt,roughnessMap:$t,anisotropy:Xt,anisotropyMap:rt,clearcoat:L,clearcoatMap:Vt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:kt,dispersion:A,iridescence:Y,iridescenceMap:Ot,iridescenceThicknessMap:vt,sheen:nt,sheenColorMap:It,sheenRoughnessMap:te,specularMap:Wt,specularColorMap:Rt,specularIntensityMap:le,transmission:dt,transmissionMap:G,thicknessMap:Mt,gradientMap:At,opaque:M.transparent===!1&&M.blending===wr&&M.alphaToCoverage===!1,alphaMap:Ut,alphaTest:_t,alphaHash:ht,combine:M.combine,mapUv:at&&g(M.map.channel),aoMapUv:tt&&g(M.aoMap.channel),lightMapUv:it&&g(M.lightMap.channel),bumpMapUv:Q&&g(M.bumpMap.channel),normalMapUv:st&&g(M.normalMap.channel),displacementMapUv:xt&&g(M.displacementMap.channel),emissiveMapUv:lt&&g(M.emissiveMap.channel),metalnessMapUv:pt&&g(M.metalnessMap.channel),roughnessMapUv:$t&&g(M.roughnessMap.channel),anisotropyMapUv:rt&&g(M.anisotropyMap.channel),clearcoatMapUv:Vt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:It&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:te&&g(M.sheenRoughnessMap.channel),specularMapUv:Wt&&g(M.specularMap.channel),specularColorMapUv:Rt&&g(M.specularColorMap.channel),specularIntensityMapUv:le&&g(M.specularIntensityMap.channel),transmissionMapUv:G&&g(M.transmissionMap.channel),thicknessMapUv:Mt&&g(M.thicknessMap.channel),alphaMapUv:Ut&&g(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(st||Xt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(at||Ut),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:wt,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:H,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:at&&M.map.isVideoTexture===!0&&me.getTransfer(M.map.colorSpace)===Me,decodeVideoTextureEmissive:lt&&M.emissiveMap.isVideoTexture===!0&&me.getTransfer(M.emissiveMap.colorSpace)===Me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Qn,flipSided:M.side===On,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(S,M),v(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let S=x[M.type],C;if(S){let I=fs[S];C=l0.clone(I.uniforms)}else C=M.uniforms;return C}function b(M,S){let C;for(let I=0,O=f.length;I<O;I++){let F=f[I];if(F.cacheKey===S){C=F,++C.usedTimes;break}}return C===void 0&&(C=new s3(n,S,M,r),f.push(C)),C}function w(M){if(--M.usedTimes===0){let S=f.indexOf(M);f[S]=f[f.length-1],f.pop(),M.destroy()}}function T(M){c.remove(M)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:f,dispose:E}}function a3(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function l3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function U0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function N0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,u,d,x,g,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=g,p.group=m),t++,p}function a(h,u,d,x,g,m){let p=o(h,u,d,x,g,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,u,d,x,g,m){let p=o(h,u,d,x,g,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,u){e.length>1&&e.sort(h||l3),i.length>1&&i.sort(u||U0),s.length>1&&s.sort(u||U0)}function f(){for(let h=t,u=n.length;h<u;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function c3(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new N0,n.set(i,[o])):s>=r.length?(o=new N0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function h3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Gt};break;case"SpotLight":e={position:new z,direction:new z,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function f3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var u3=0;function d3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function p3(n){let t=new h3,e=f3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new oe,o=new oe;function a(l){let f=0,h=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,y=0,v=0,_=0,b=0,w=0,T=0;l.sort(d3);for(let M=0,S=l.length;M<S;M++){let C=l[M],I=C.color,O=C.intensity,F=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=I.r*O,h+=I.g*O,u+=I.b*O;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],O);T++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let D=C.shadow,V=e.get(C);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=C.shadow.matrix,y++}i.directional[d]=k,d++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(I).multiplyScalar(O),k.distance=F,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[g]=k;let D=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,D.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[g]=D.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,i.spotShadow[g]=V,i.spotShadowMap[g]=B,_++}g++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(I).multiplyScalar(O),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=k,m++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let D=C.shadow,V=e.get(C);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,V.shadowCameraNear=D.camera.near,V.shadowCameraFar=D.camera.far,i.pointShadow[x]=V,i.pointShadowMap[x]=B,i.pointShadowMatrix[x]=C.shadow.matrix,v++}i.point[x]=k,x++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(O),k.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[p]=k,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let E=i.hash;(E.directionalLength!==d||E.pointLength!==x||E.spotLength!==g||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==v||E.numSpotShadows!==_||E.numSpotMaps!==b||E.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,E.directionalLength=d,E.pointLength=x,E.spotLength=g,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=v,E.numSpotShadows=_,E.numSpotMaps=b,E.numLightProbes=T,i.version=u3++)}function c(l,f){let h=0,u=0,d=0,x=0,g=0,m=f.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function F0(n){let t=new p3(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function m3(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new F0(n),t.set(s,[a])):r>=o.length?(a=new F0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var g3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function y3(n,t,e){let i=new Eo,s=new St,r=new St,o=new Ve,a=new Cc({depthPacking:Jp}),c=new Rc,l={},f=e.maxTextureSize,h={[Es]:On,[On]:Es,[Qn]:Qn},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:g3,fragmentShader:x3}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new ve;x.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pe(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let p=this.type;this.render=function(w,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ls),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let O=p!==hs&&this.type===hs,F=p===hs&&this.type!==hs;for(let B=0,k=w.length;B<k;B++){let D=w[B],V=D.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let P=V.getFrameExtents();if(s.multiply(P),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/P.x),s.x=r.x*P.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/P.y),s.y=r.y*P.y,V.mapSize.y=r.y)),V.map===null||O===!0||F===!0){let W=this.type!==hs?{minFilter:Kn,magFilter:Kn}:{};V.map!==null&&V.map.dispose(),V.map=new os(s.x,s.y,W),V.map.texture.name=D.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let U=V.getViewportCount();for(let W=0;W<U;W++){let H=V.getViewport(W);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),I.viewport(o),V.updateMatrices(D,W),i=V.getFrustum(),_(T,E,V.camera,D,this.type)}V.isPointLightShadow!==!0&&this.type===hs&&y(V,E),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,C)};function y(w,T){let E=t.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new os(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,E,u,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,E,d,g,null)}function v(w,T,E,M){let S=null,C=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=E.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let I=S.uuid,O=T.uuid,F=l[I];F===void 0&&(F={},l[I]=F);let B=F[O];B===void 0&&(B=S.clone(),F[O]=B,T.addEventListener("dispose",b)),S=B}if(S.visible=T.visible,S.wireframe=T.wireframe,M===hs?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=n.properties.get(S);I.light=E}return S}function _(w,T,E,M,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===hs)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let O=t.update(w),F=w.material;if(Array.isArray(F)){let B=O.groups;for(let k=0,D=B.length;k<D;k++){let V=B[k],P=F[V.materialIndex];if(P&&P.visible){let U=v(w,P,M,S);w.onBeforeShadow(n,w,T,E,O,U,V),n.renderBufferDirect(E,null,O,U,w,V),w.onAfterShadow(n,w,T,E,O,U,V)}}}else if(F.visible){let B=v(w,F,M,S);w.onBeforeShadow(n,w,T,E,O,B,null),n.renderBufferDirect(E,null,O,B,w,null),w.onAfterShadow(n,w,T,E,O,B,null)}}let I=w.children;for(let O=0,F=I.length;O<F;O++)_(I[O],T,E,M,S)}function b(w){w.target.removeEventListener("dispose",b);for(let E in l){let M=l[E],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var v3={[zc]:Vc,[Hc]:Xc,[Gc]:qc,[Ar]:Wc,[Vc]:zc,[Xc]:Hc,[qc]:Gc,[Wc]:Ar};function _3(n,t){function e(){let G=!1,Mt=new Ve,At=null,Ut=new Ve(0,0,0,0);return{setMask:function(_t){At!==_t&&!G&&(n.colorMask(_t,_t,_t,_t),At=_t)},setLocked:function(_t){G=_t},setClear:function(_t,ht,Bt,re,Ee){Ee===!0&&(_t*=re,ht*=re,Bt*=re),Mt.set(_t,ht,Bt,re),Ut.equals(Mt)===!1&&(n.clearColor(_t,ht,Bt,re),Ut.copy(Mt))},reset:function(){G=!1,At=null,Ut.set(-1,0,0,0)}}}function i(){let G=!1,Mt=!1,At=null,Ut=null,_t=null;return{setReversed:function(ht){if(Mt!==ht){let Bt=t.get("EXT_clip_control");ht?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Mt=ht;let re=_t;_t=null,this.setClear(re)}},getReversed:function(){return Mt},setTest:function(ht){ht?ct(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(ht){At!==ht&&!G&&(n.depthMask(ht),At=ht)},setFunc:function(ht){if(Mt&&(ht=v3[ht]),Ut!==ht){switch(ht){case zc:n.depthFunc(n.NEVER);break;case Vc:n.depthFunc(n.ALWAYS);break;case Hc:n.depthFunc(n.LESS);break;case Ar:n.depthFunc(n.LEQUAL);break;case Gc:n.depthFunc(n.EQUAL);break;case Wc:n.depthFunc(n.GEQUAL);break;case Xc:n.depthFunc(n.GREATER);break;case qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=ht}},setLocked:function(ht){G=ht},setClear:function(ht){_t!==ht&&(Mt&&(ht=1-ht),n.clearDepth(ht),_t=ht)},reset:function(){G=!1,At=null,Ut=null,_t=null,Mt=!1}}}function s(){let G=!1,Mt=null,At=null,Ut=null,_t=null,ht=null,Bt=null,re=null,Ee=null;return{setTest:function(ye){G||(ye?ct(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(ye){Mt!==ye&&!G&&(n.stencilMask(ye),Mt=ye)},setFunc:function(ye,ys,Ki){(At!==ye||Ut!==ys||_t!==Ki)&&(n.stencilFunc(ye,ys,Ki),At=ye,Ut=ys,_t=Ki)},setOp:function(ye,ys,Ki){(ht!==ye||Bt!==ys||re!==Ki)&&(n.stencilOp(ye,ys,Ki),ht=ye,Bt=ys,re=Ki)},setLocked:function(ye){G=ye},setClear:function(ye){Ee!==ye&&(n.clearStencil(ye),Ee=ye)},reset:function(){G=!1,Mt=null,At=null,Ut=null,_t=null,ht=null,Bt=null,re=null,Ee=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,y=null,v=null,_=null,b=null,w=null,T=new Gt(0,0,0),E=0,M=!1,S=null,C=null,I=null,O=null,F=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,D=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=D>=1):V.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=D>=2);let P=null,U={},W=n.getParameter(n.SCISSOR_BOX),H=n.getParameter(n.VIEWPORT),$=new Ve().fromArray(W),ot=new Ve().fromArray(H);function gt(G,Mt,At,Ut){let _t=new Uint8Array(4),ht=n.createTexture();n.bindTexture(G,ht),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<At;Bt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(Mt+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return ht}let K={};K[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(n.DEPTH_TEST),o.setFunc(Ar),Q(!1),st(nu),ct(n.CULL_FACE),tt(Ls);function ct(G){f[G]!==!0&&(n.enable(G),f[G]=!0)}function wt(G){f[G]!==!1&&(n.disable(G),f[G]=!1)}function Z(G,Mt){return h[G]!==Mt?(n.bindFramebuffer(G,Mt),h[G]=Mt,G===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Mt),G===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function yt(G,Mt){let At=d,Ut=!1;if(G){At=u.get(Mt),At===void 0&&(At=[],u.set(Mt,At));let _t=G.textures;if(At.length!==_t.length||At[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Bt=_t.length;ht<Bt;ht++)At[ht]=n.COLOR_ATTACHMENT0+ht;At.length=_t.length,Ut=!0}}else At[0]!==n.BACK&&(At[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(At)}function at(G){return x!==G?(n.useProgram(G),x=G,!0):!1}let zt={[js]:n.FUNC_ADD,[Mp]:n.FUNC_SUBTRACT,[Sp]:n.FUNC_REVERSE_SUBTRACT};zt[Tp]=n.MIN,zt[wp]=n.MAX;let N={[Ap]:n.ZERO,[Ep]:n.ONE,[Cp]:n.SRC_COLOR,[uc]:n.SRC_ALPHA,[Up]:n.SRC_ALPHA_SATURATE,[Pp]:n.DST_COLOR,[Lp]:n.DST_ALPHA,[Rp]:n.ONE_MINUS_SRC_COLOR,[dc]:n.ONE_MINUS_SRC_ALPHA,[Dp]:n.ONE_MINUS_DST_COLOR,[Ip]:n.ONE_MINUS_DST_ALPHA,[Np]:n.CONSTANT_COLOR,[Fp]:n.ONE_MINUS_CONSTANT_COLOR,[kp]:n.CONSTANT_ALPHA,[Op]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(G,Mt,At,Ut,_t,ht,Bt,re,Ee,ye){if(G===Ls){g===!0&&(wt(n.BLEND),g=!1);return}if(g===!1&&(ct(n.BLEND),g=!0),G!==bp){if(G!==m||ye!==M){if((p!==js||_!==js)&&(n.blendEquation(n.FUNC_ADD),p=js,_=js),ye)switch(G){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wa:n.blendFunc(n.ONE,n.ONE);break;case su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ru:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case su:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,v=null,b=null,w=null,T.set(0,0,0),E=0,m=G,M=ye}return}_t=_t||Mt,ht=ht||At,Bt=Bt||Ut,(Mt!==p||_t!==_)&&(n.blendEquationSeparate(zt[Mt],zt[_t]),p=Mt,_=_t),(At!==y||Ut!==v||ht!==b||Bt!==w)&&(n.blendFuncSeparate(N[At],N[Ut],N[ht],N[Bt]),y=At,v=Ut,b=ht,w=Bt),(re.equals(T)===!1||Ee!==E)&&(n.blendColor(re.r,re.g,re.b,Ee),T.copy(re),E=Ee),m=G,M=!1}function it(G,Mt){G.side===Qn?wt(n.CULL_FACE):ct(n.CULL_FACE);let At=G.side===On;Mt&&(At=!At),Q(At),G.blending===wr&&G.transparent===!1?tt(Ls):tt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ut=G.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),lt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(G){S!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),S=G)}function st(G){G!==yp?(ct(n.CULL_FACE),G!==C&&(G===nu?n.cullFace(n.BACK):G===vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),C=G}function xt(G){G!==I&&(k&&n.lineWidth(G),I=G)}function lt(G,Mt,At){G?(ct(n.POLYGON_OFFSET_FILL),(O!==Mt||F!==At)&&(n.polygonOffset(Mt,At),O=Mt,F=At)):wt(n.POLYGON_OFFSET_FILL)}function pt(G){G?ct(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function $t(G){G===void 0&&(G=n.TEXTURE0+B-1),P!==G&&(n.activeTexture(G),P=G)}function Xt(G,Mt,At){At===void 0&&(P===null?At=n.TEXTURE0+B-1:At=P);let Ut=U[At];Ut===void 0&&(Ut={type:void 0,texture:void 0},U[At]=Ut),(Ut.type!==G||Ut.texture!==Mt)&&(P!==At&&(n.activeTexture(At),P=At),n.bindTexture(G,Mt||K[G]),Ut.type=G,Ut.texture=Mt)}function L(){let G=U[P];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(G){$.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),$.copy(G))}function te(G){ot.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ot.copy(G))}function Wt(G,Mt){let At=l.get(Mt);At===void 0&&(At=new WeakMap,l.set(Mt,At));let Ut=At.get(G);Ut===void 0&&(Ut=n.getUniformBlockIndex(Mt,G.name),At.set(G,Ut))}function Rt(G,Mt){let Ut=l.get(Mt).get(G);c.get(Mt)!==Ut&&(n.uniformBlockBinding(Mt,Ut,G.__bindingPointIndex),c.set(Mt,Ut))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},P=null,U={},h={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,y=null,v=null,_=null,b=null,w=null,T=new Gt(0,0,0),E=0,M=!1,S=null,C=null,I=null,O=null,F=null,$.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:wt,bindFramebuffer:Z,drawBuffers:yt,useProgram:at,setBlending:tt,setMaterial:it,setFlipSided:Q,setCullFace:st,setLineWidth:xt,setPolygonOffset:lt,setScissorTest:pt,activeTexture:$t,bindTexture:Xt,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:Y,texImage2D:Ot,texImage3D:vt,updateUBOMapping:Wt,uniformBlockBinding:Rt,texStorage2D:Tt,texStorage3D:kt,texSubImage2D:nt,texSubImage3D:dt,compressedTexSubImage2D:rt,compressedTexSubImage3D:Vt,scissor:It,viewport:te,reset:le}}function b3(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new St,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return d?new OffscreenCanvas(L,A):ya("canvas")}function g(L,A,Y){let nt=1,dt=Xt(L);if((dt.width>Y||dt.height>Y)&&(nt=Y/Math.max(dt.width,dt.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let rt=Math.floor(nt*dt.width),Vt=Math.floor(nt*dt.height);h===void 0&&(h=x(rt,Vt));let Tt=A?x(rt,Vt):h;return Tt.width=rt,Tt.height=Vt,Tt.getContext("2d").drawImage(L,0,0,rt,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+rt+"x"+Vt+")."),Tt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(L,A,Y,nt,dt=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let rt=A;if(A===n.RED&&(Y===n.FLOAT&&(rt=n.R32F),Y===n.HALF_FLOAT&&(rt=n.R16F),Y===n.UNSIGNED_BYTE&&(rt=n.R8)),A===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.R8UI),Y===n.UNSIGNED_SHORT&&(rt=n.R16UI),Y===n.UNSIGNED_INT&&(rt=n.R32UI),Y===n.BYTE&&(rt=n.R8I),Y===n.SHORT&&(rt=n.R16I),Y===n.INT&&(rt=n.R32I)),A===n.RG&&(Y===n.FLOAT&&(rt=n.RG32F),Y===n.HALF_FLOAT&&(rt=n.RG16F),Y===n.UNSIGNED_BYTE&&(rt=n.RG8)),A===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Y===n.UNSIGNED_INT&&(rt=n.RG32UI),Y===n.BYTE&&(rt=n.RG8I),Y===n.SHORT&&(rt=n.RG16I),Y===n.INT&&(rt=n.RG32I)),A===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Y===n.UNSIGNED_INT&&(rt=n.RGB32UI),Y===n.BYTE&&(rt=n.RGB8I),Y===n.SHORT&&(rt=n.RGB16I),Y===n.INT&&(rt=n.RGB32I)),A===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Y===n.BYTE&&(rt=n.RGBA8I),Y===n.SHORT&&(rt=n.RGBA16I),Y===n.INT&&(rt=n.RGBA32I)),A===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),A===n.RGBA){let Vt=dt?ga:me.getTransfer(nt);Y===n.FLOAT&&(rt=n.RGBA32F),Y===n.HALF_FLOAT&&(rt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(rt=Vt===Me?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(L,A){let Y;return L?A===null||A===ir||A===Uo?Y=n.DEPTH24_STENCIL8:A===Hi?Y=n.DEPTH32F_STENCIL8:A===Po&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ir||A===Uo?Y=n.DEPTH_COMPONENT24:A===Hi?Y=n.DEPTH_COMPONENT32F:A===Po&&(Y=n.DEPTH_COMPONENT16),Y}function b(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Kn&&L.minFilter!==pi?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){let A=L.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&f.delete(A)}function T(L){let A=L.target;A.removeEventListener("dispose",T),S(A)}function E(L){let A=i.get(L);if(A.__webglInit===void 0)return;let Y=L.source,nt=u.get(Y);if(nt){let dt=nt[A.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&M(L),Object.keys(nt).length===0&&u.delete(Y)}i.remove(L)}function M(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let Y=L.source,nt=u.get(Y);delete nt[A.__cacheKey],o.memory.textures--}function S(L){let A=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(A.__webglFramebuffer[nt]))for(let dt=0;dt<A.__webglFramebuffer[nt].length;dt++)n.deleteFramebuffer(A.__webglFramebuffer[nt][dt]);else n.deleteFramebuffer(A.__webglFramebuffer[nt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[nt])}else{if(Array.isArray(A.__webglFramebuffer))for(let nt=0;nt<A.__webglFramebuffer.length;nt++)n.deleteFramebuffer(A.__webglFramebuffer[nt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let nt=0;nt<A.__webglColorRenderbuffer.length;nt++)A.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[nt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Y=L.textures;for(let nt=0,dt=Y.length;nt<dt;nt++){let rt=i.get(Y[nt]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),i.remove(Y[nt])}i.remove(L)}let C=0;function I(){C=0}function O(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function F(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function B(L,A){let Y=i.get(L);if(L.isVideoTexture&&pt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Y,L,A);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+A)}function k(L,A){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){K(Y,L,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+A)}function D(L,A){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){K(Y,L,A);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+A)}function V(L,A){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){ct(Y,L,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+A)}let P={[pc]:n.REPEAT,[Qs]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},U={[Kn]:n.NEAREST,[Zp]:n.NEAREST_MIPMAP_NEAREST,[$a]:n.NEAREST_MIPMAP_LINEAR,[pi]:n.LINEAR,[Yc]:n.LINEAR_MIPMAP_NEAREST,[nr]:n.LINEAR_MIPMAP_LINEAR},W={[Qp]:n.NEVER,[s0]:n.ALWAYS,[jp]:n.LESS,[pu]:n.LEQUAL,[t0]:n.EQUAL,[i0]:n.GEQUAL,[e0]:n.GREATER,[n0]:n.NOTEQUAL};function H(L,A){if(A.type===Hi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===pi||A.magFilter===Yc||A.magFilter===$a||A.magFilter===nr||A.minFilter===pi||A.minFilter===Yc||A.minFilter===$a||A.minFilter===nr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,P[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,P[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,P[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,U[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,U[A.minFilter]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,W[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Kn||A.minFilter!==$a&&A.minFilter!==nr||A.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function $(L,A){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));let nt=A.source,dt=u.get(nt);dt===void 0&&(dt={},u.set(nt,dt));let rt=F(A);if(rt!==L.__cacheKey){dt[rt]===void 0&&(dt[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),dt[rt].usedTimes++;let Vt=dt[L.__cacheKey];Vt!==void 0&&(dt[L.__cacheKey].usedTimes--,Vt.usedTimes===0&&M(A)),L.__cacheKey=rt,L.__webglTexture=dt[rt].texture}return Y}function ot(L,A,Y){return Math.floor(Math.floor(L/Y)/A)}function gt(L,A,Y,nt){let rt=L.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Y,nt,A.data);else{rt.sort((vt,It)=>vt.start-It.start);let Vt=0;for(let vt=1;vt<rt.length;vt++){let It=rt[Vt],te=rt[vt],Wt=It.start+It.count,Rt=ot(te.start,A.width,4),le=ot(It.start,A.width,4);te.start<=Wt+1&&Rt===le&&ot(te.start+te.count-1,A.width,4)===Rt?It.count=Math.max(It.count,te.start+te.count-It.start):(++Vt,rt[Vt]=te)}rt.length=Vt+1;let Tt=n.getParameter(n.UNPACK_ROW_LENGTH),kt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let vt=0,It=rt.length;vt<It;vt++){let te=rt[vt],Wt=Math.floor(te.start/4),Rt=Math.ceil(te.count/4),le=Wt%A.width,G=Math.floor(Wt/A.width),Mt=Rt,At=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,le),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),e.texSubImage2D(n.TEXTURE_2D,0,le,G,Mt,At,Y,nt,A.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Tt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function K(L,A,Y){let nt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(nt=n.TEXTURE_3D);let dt=$(L,A),rt=A.source;e.bindTexture(nt,L.__webglTexture,n.TEXTURE0+Y);let Vt=i.get(rt);if(rt.version!==Vt.__version||dt===!0){e.activeTexture(n.TEXTURE0+Y);let Tt=me.getPrimaries(me.workingColorSpace),kt=A.colorSpace===Ps?null:me.getPrimaries(A.colorSpace),Ot=A.colorSpace===Ps||Tt===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let vt=g(A.image,!1,s.maxTextureSize);vt=$t(A,vt);let It=r.convert(A.format,A.colorSpace),te=r.convert(A.type),Wt=v(A.internalFormat,It,te,A.colorSpace,A.isVideoTexture);H(nt,A);let Rt,le=A.mipmaps,G=A.isVideoTexture!==!0,Mt=Vt.__version===void 0||dt===!0,At=rt.dataReady,Ut=b(A,vt);if(A.isDepthTexture)Wt=_(A.format===No,A.type),Mt&&(G?e.texStorage2D(n.TEXTURE_2D,1,Wt,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,Wt,vt.width,vt.height,0,It,te,null));else if(A.isDataTexture)if(le.length>0){G&&Mt&&e.texStorage2D(n.TEXTURE_2D,Ut,Wt,le[0].width,le[0].height);for(let _t=0,ht=le.length;_t<ht;_t++)Rt=le[_t],G?At&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Rt.width,Rt.height,It,te,Rt.data):e.texImage2D(n.TEXTURE_2D,_t,Wt,Rt.width,Rt.height,0,It,te,Rt.data);A.generateMipmaps=!1}else G?(Mt&&e.texStorage2D(n.TEXTURE_2D,Ut,Wt,vt.width,vt.height),At&&gt(A,vt,It,te)):e.texImage2D(n.TEXTURE_2D,0,Wt,vt.width,vt.height,0,It,te,vt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){G&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Wt,le[0].width,le[0].height,vt.depth);for(let _t=0,ht=le.length;_t<ht;_t++)if(Rt=le[_t],A.format!==wi)if(It!==null)if(G){if(At)if(A.layerUpdates.size>0){let Bt=Mu(Rt.width,Rt.height,A.format,A.type);for(let re of A.layerUpdates){let Ee=Rt.data.subarray(re*Bt/Rt.data.BYTES_PER_ELEMENT,(re+1)*Bt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,re,Rt.width,Rt.height,1,It,Ee)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,Rt.width,Rt.height,vt.depth,It,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,Wt,Rt.width,Rt.height,vt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?At&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,Rt.width,Rt.height,vt.depth,It,te,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,Wt,Rt.width,Rt.height,vt.depth,0,It,te,Rt.data)}else{G&&Mt&&e.texStorage2D(n.TEXTURE_2D,Ut,Wt,le[0].width,le[0].height);for(let _t=0,ht=le.length;_t<ht;_t++)Rt=le[_t],A.format!==wi?It!==null?G?At&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,Rt.width,Rt.height,It,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,Wt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?At&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Rt.width,Rt.height,It,te,Rt.data):e.texImage2D(n.TEXTURE_2D,_t,Wt,Rt.width,Rt.height,0,It,te,Rt.data)}else if(A.isDataArrayTexture)if(G){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Wt,vt.width,vt.height,vt.depth),At)if(A.layerUpdates.size>0){let _t=Mu(vt.width,vt.height,A.format,A.type);for(let ht of A.layerUpdates){let Bt=vt.data.subarray(ht*_t/vt.data.BYTES_PER_ELEMENT,(ht+1)*_t/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,vt.width,vt.height,1,It,te,Bt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,It,te,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Wt,vt.width,vt.height,vt.depth,0,It,te,vt.data);else if(A.isData3DTexture)G?(Mt&&e.texStorage3D(n.TEXTURE_3D,Ut,Wt,vt.width,vt.height,vt.depth),At&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,It,te,vt.data)):e.texImage3D(n.TEXTURE_3D,0,Wt,vt.width,vt.height,vt.depth,0,It,te,vt.data);else if(A.isFramebufferTexture){if(Mt)if(G)e.texStorage2D(n.TEXTURE_2D,Ut,Wt,vt.width,vt.height);else{let _t=vt.width,ht=vt.height;for(let Bt=0;Bt<Ut;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,Wt,_t,ht,0,It,te,null),_t>>=1,ht>>=1}}else if(le.length>0){if(G&&Mt){let _t=Xt(le[0]);e.texStorage2D(n.TEXTURE_2D,Ut,Wt,_t.width,_t.height)}for(let _t=0,ht=le.length;_t<ht;_t++)Rt=le[_t],G?At&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,It,te,Rt):e.texImage2D(n.TEXTURE_2D,_t,Wt,It,te,Rt);A.generateMipmaps=!1}else if(G){if(Mt){let _t=Xt(vt);e.texStorage2D(n.TEXTURE_2D,Ut,Wt,_t.width,_t.height)}At&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,te,vt)}else e.texImage2D(n.TEXTURE_2D,0,Wt,It,te,vt);m(A)&&p(nt),Vt.__version=rt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ct(L,A,Y){if(A.image.length!==6)return;let nt=$(L,A),dt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Y);let rt=i.get(dt);if(dt.version!==rt.__version||nt===!0){e.activeTexture(n.TEXTURE0+Y);let Vt=me.getPrimaries(me.workingColorSpace),Tt=A.colorSpace===Ps?null:me.getPrimaries(A.colorSpace),kt=A.colorSpace===Ps||Vt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Ot=A.isCompressedTexture||A.image[0].isCompressedTexture,vt=A.image[0]&&A.image[0].isDataTexture,It=[];for(let ht=0;ht<6;ht++)!Ot&&!vt?It[ht]=g(A.image[ht],!0,s.maxCubemapSize):It[ht]=vt?A.image[ht].image:A.image[ht],It[ht]=$t(A,It[ht]);let te=It[0],Wt=r.convert(A.format,A.colorSpace),Rt=r.convert(A.type),le=v(A.internalFormat,Wt,Rt,A.colorSpace),G=A.isVideoTexture!==!0,Mt=rt.__version===void 0||nt===!0,At=dt.dataReady,Ut=b(A,te);H(n.TEXTURE_CUBE_MAP,A);let _t;if(Ot){G&&Mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,le,te.width,te.height);for(let ht=0;ht<6;ht++){_t=It[ht].mipmaps;for(let Bt=0;Bt<_t.length;Bt++){let re=_t[Bt];A.format!==wi?Wt!==null?G?At&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,0,0,re.width,re.height,Wt,re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,le,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,0,0,re.width,re.height,Wt,Rt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt,le,re.width,re.height,0,Wt,Rt,re.data)}}}else{if(_t=A.mipmaps,G&&Mt){_t.length>0&&Ut++;let ht=Xt(It[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,le,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(vt){G?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,It[ht].width,It[ht].height,Wt,Rt,It[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,le,It[ht].width,It[ht].height,0,Wt,Rt,It[ht].data);for(let Bt=0;Bt<_t.length;Bt++){let Ee=_t[Bt].image[ht].image;G?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,0,0,Ee.width,Ee.height,Wt,Rt,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,le,Ee.width,Ee.height,0,Wt,Rt,Ee.data)}}else{G?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Wt,Rt,It[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,le,Wt,Rt,It[ht]);for(let Bt=0;Bt<_t.length;Bt++){let re=_t[Bt];G?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,0,0,Wt,Rt,re.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Bt+1,le,Wt,Rt,re.image[ht])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),rt.__version=dt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function wt(L,A,Y,nt,dt,rt){let Vt=r.convert(Y.format,Y.colorSpace),Tt=r.convert(Y.type),kt=v(Y.internalFormat,Vt,Tt,Y.colorSpace),Ot=i.get(A),vt=i.get(Y);if(vt.__renderTarget=A,!Ot.__hasExternalTextures){let It=Math.max(1,A.width>>rt),te=Math.max(1,A.height>>rt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,rt,kt,It,te,A.depth,0,Vt,Tt,null):e.texImage2D(dt,rt,kt,It,te,0,Vt,Tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),lt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,dt,vt.__webglTexture,0,xt(A)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,dt,vt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Z(L,A,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){let nt=A.depthTexture,dt=nt&&nt.isDepthTexture?nt.type:null,rt=_(A.stencilBuffer,dt),Vt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=xt(A);lt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,rt,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,rt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,rt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Vt,n.RENDERBUFFER,L)}else{let nt=A.textures;for(let dt=0;dt<nt.length;dt++){let rt=nt[dt],Vt=r.convert(rt.format,rt.colorSpace),Tt=r.convert(rt.type),kt=v(rt.internalFormat,Vt,Tt,rt.colorSpace),Ot=xt(A);Y&&lt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,kt,A.width,A.height):lt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,kt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,kt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(A.depthTexture);nt.__renderTarget=A,(!nt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);let dt=nt.__webglTexture,rt=xt(A);if(A.depthTexture.format===_o)lt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(A.depthTexture.format===No)lt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function at(L){let A=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let nt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),nt){let dt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,nt.removeEventListener("dispose",dt)};nt.addEventListener("dispose",dt),A.__depthDisposeCallback=dt}A.__boundDepthTexture=nt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let nt=L.texture.mipmaps;nt&&nt.length>0?yt(A.__webglFramebuffer[0],L):yt(A.__webglFramebuffer,L)}else if(Y){A.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[nt]),A.__webglDepthbuffer[nt]===void 0)A.__webglDepthbuffer[nt]=n.createRenderbuffer(),Z(A.__webglDepthbuffer[nt],L,!1);else{let dt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,rt)}}else{let nt=L.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Z(A.__webglDepthbuffer,L,!1);else{let dt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,rt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(L,A,Y){let nt=i.get(L);A!==void 0&&wt(nt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&at(L)}function N(L){let A=L.texture,Y=i.get(L),nt=i.get(A);L.addEventListener("dispose",T);let dt=L.textures,rt=L.isWebGLCubeRenderTarget===!0,Vt=dt.length>1;if(Vt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=A.version,o.memory.textures++),rt){Y.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[Tt]=[];for(let kt=0;kt<A.mipmaps.length;kt++)Y.__webglFramebuffer[Tt][kt]=n.createFramebuffer()}else Y.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)Y.__webglFramebuffer[Tt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Vt)for(let Tt=0,kt=dt.length;Tt<kt;Tt++){let Ot=i.get(dt[Tt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&lt(L)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Tt=0;Tt<dt.length;Tt++){let kt=dt[Tt];Y.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt]);let Ot=r.convert(kt.format,kt.colorSpace),vt=r.convert(kt.type),It=v(kt.internalFormat,Ot,vt,kt.colorSpace,L.isXRRenderTarget===!0),te=xt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,It,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Z(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),H(n.TEXTURE_CUBE_MAP,A);for(let Tt=0;Tt<6;Tt++)if(A.mipmaps&&A.mipmaps.length>0)for(let kt=0;kt<A.mipmaps.length;kt++)wt(Y.__webglFramebuffer[Tt][kt],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,kt);else wt(Y.__webglFramebuffer[Tt],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(A)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let Tt=0,kt=dt.length;Tt<kt;Tt++){let Ot=dt[Tt],vt=i.get(Ot),It=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(It=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(It,vt.__webglTexture),H(It,Ot),wt(Y.__webglFramebuffer,L,Ot,n.COLOR_ATTACHMENT0+Tt,It,0),m(Ot)&&p(It)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Tt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,nt.__webglTexture),H(Tt,A),A.mipmaps&&A.mipmaps.length>0)for(let kt=0;kt<A.mipmaps.length;kt++)wt(Y.__webglFramebuffer[kt],L,A,n.COLOR_ATTACHMENT0,Tt,kt);else wt(Y.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,Tt,0);m(A)&&p(Tt),e.unbindTexture()}L.depthBuffer&&at(L)}function tt(L){let A=L.textures;for(let Y=0,nt=A.length;Y<nt;Y++){let dt=A[Y];if(m(dt)){let rt=y(L),Vt=i.get(dt).__webglTexture;e.bindTexture(rt,Vt),p(rt),e.unbindTexture()}}}let it=[],Q=[];function st(L){if(L.samples>0){if(lt(L)===!1){let A=L.textures,Y=L.width,nt=L.height,dt=n.COLOR_BUFFER_BIT,rt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=i.get(L),Tt=A.length>1;if(Tt)for(let Ot=0;Ot<A.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);let kt=L.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Ot=0;Ot<A.length;Ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),Tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ot]);let vt=i.get(A[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,Y,nt,0,0,Y,nt,dt,n.NEAREST),c===!0&&(it.length=0,Q.length=0,it.push(n.COLOR_ATTACHMENT0+Ot),L.depthBuffer&&L.resolveDepthBuffer===!1&&(it.push(rt),Q.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let Ot=0;Ot<A.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ot]);let vt=i.get(A[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function xt(L){return Math.min(s.maxSamples,L.samples)}function lt(L){let A=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pt(L){let A=o.render.frame;f.get(L)!==A&&(f.set(L,A),L.update())}function $t(L,A){let Y=L.colorSpace,nt=L.format,dt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Er&&Y!==Ps&&(me.getTransfer(Y)===Me?(nt!==wi||dt!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function Xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=D,this.setTextureCube=V,this.rebindTextures=zt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=lt}function M3(n,t){function e(i,s=Ps){let r,o=me.getTransfer(s);if(i===Vi)return n.UNSIGNED_BYTE;if(i===Kc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===lu)return n.SHORT;if(i===Po)return n.UNSIGNED_SHORT;if(i===Jc)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===Do)return n.HALF_FLOAT;if(i===fu)return n.ALPHA;if(i===uu)return n.RGB;if(i===wi)return n.RGBA;if(i===_o)return n.DEPTH_COMPONENT;if(i===No)return n.DEPTH_STENCIL;if(i===jc)return n.RED;if(i===th)return n.RED_INTEGER;if(i===du)return n.RG;if(i===eh)return n.RG_INTEGER;if(i===nh)return n.RGBA_INTEGER;if(i===Za||i===Ya||i===Ja||i===Ka)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ih||i===sh||i===rh||i===oh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===lh||i===ch)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ah||i===lh)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ch)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hh||i===fh||i===uh||i===dh||i===ph||i===mh||i===gh||i===xh||i===yh||i===vh||i===_h||i===bh||i===Mh||i===Sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sh)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===wh||i===Ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Th)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eh||i===Ch||i===Rh||i===Lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var S3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new kn({vertexShader:S3,fragmentShader:T3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Fe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends Cs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,x=null,g=typeof XRWebGLBinding<"u",m=new Nu,p={},y=e.getContextAttributes(),v=null,_=null,b=[],w=[],T=new St,E=null,M=new Yn;M.viewport=new Ve;let S=new Yn;S.viewport=new Ve;let C=[M,S],I=new Bc,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ct=b[K];return ct===void 0&&(ct=new To,b[K]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(K){let ct=b[K];return ct===void 0&&(ct=new To,b[K]=ct),ct.getGripSpace()},this.getHand=function(K){let ct=b[K];return ct===void 0&&(ct=new To,b[K]=ct),ct.getHandSpace()};function B(K){let ct=w.indexOf(K.inputSource);if(ct===-1)return;let wt=b[ct];wt!==void 0&&(wt.update(K.inputSource,K.frame,l||o),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",D);for(let K=0;K<b.length;K++){let ct=w[K];ct!==null&&(w[K]=null,b[K].disconnect(ct))}O=null,F=null,m.reset();for(let K in p)delete p[K];t.setRenderTarget(v),d=null,u=null,h=null,s=null,_=null,gt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Z=null,yt=null;y.depth&&(yt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?No:_o,Z=y.stencil?Uo:ir);let at={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(at),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new os(u.textureWidth,u.textureHeight,{format:wi,type:Vi,depthTexture:new Ea(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new os(d.framebufferWidth,d.framebufferHeight,{format:wi,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(K){for(let ct=0;ct<K.removed.length;ct++){let wt=K.removed[ct],Z=w.indexOf(wt);Z>=0&&(w[Z]=null,b[Z].disconnect(wt))}for(let ct=0;ct<K.added.length;ct++){let wt=K.added[ct],Z=w.indexOf(wt);if(Z===-1){for(let at=0;at<b.length;at++)if(at>=w.length){w.push(wt),Z=at;break}else if(w[at]===null){w[at]=wt,Z=at;break}if(Z===-1)break}let yt=b[Z];yt&&yt.connect(wt)}}let V=new z,P=new z;function U(K,ct,wt){V.setFromMatrixPosition(ct.matrixWorld),P.setFromMatrixPosition(wt.matrixWorld);let Z=V.distanceTo(P),yt=ct.projectionMatrix.elements,at=wt.projectionMatrix.elements,zt=yt[14]/(yt[10]-1),N=yt[14]/(yt[10]+1),tt=(yt[9]+1)/yt[5],it=(yt[9]-1)/yt[5],Q=(yt[8]-1)/yt[0],st=(at[8]+1)/at[0],xt=zt*Q,lt=zt*st,pt=Z/(-Q+st),$t=pt*-Q;if(ct.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX($t),K.translateZ(pt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),yt[10]===-1)K.projectionMatrix.copy(ct.projectionMatrix),K.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let Xt=zt+pt,L=N+pt,A=xt-$t,Y=lt+(Z-$t),nt=tt*N/L*Xt,dt=it*N/L*Xt;K.projectionMatrix.makePerspective(A,Y,nt,dt,Xt,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function W(K,ct){ct===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ct.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ct=K.near,wt=K.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),I.near=S.near=M.near=ct,I.far=S.far=M.far=wt,(O!==I.near||F!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,F=I.far),I.layers.mask=K.layers.mask|6,M.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let Z=K.parent,yt=I.cameras;W(I,Z);for(let at=0;at<yt.length;at++)W(yt[at],Z);yt.length===2?U(I,M,S):I.projectionMatrix.copy(M.projectionMatrix),H(K,I,Z)};function H(K,ct,wt){wt===null?K.matrix.copy(ct.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ct.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ct.projectionMatrix),K.projectionMatrixInverse.copy(ct.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=bo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return p[K]};let $=null;function ot(K,ct){if(f=ct.getViewerPose(l||o),x=ct,f!==null){let wt=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Z=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,Z=!0);for(let N=0;N<wt.length;N++){let tt=wt[N],it=null;if(d!==null)it=d.getViewport(tt);else{let st=h.getViewSubImage(u,tt);it=st.viewport,N===0&&(t.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(_))}let Q=C[N];Q===void 0&&(Q=new Yn,Q.layers.enable(N),Q.viewport=new Ve,C[N]=Q),Q.matrix.fromArray(tt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(tt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(it.x,it.y,it.width,it.height),N===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Z===!0&&I.cameras.push(Q)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let N=h.getDepthInformation(wt[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(yt&&yt.includes("camera-access")&&g){t.state.unbindTexture(),h=i.getBinding();for(let N=0;N<wt.length;N++){let tt=wt[N].camera;if(tt){let it=p[tt];it||(it=new Ca,p[tt]=it);let Q=h.getCameraImage(tt);it.sourceTexture=Q}}}}for(let wt=0;wt<b.length;wt++){let Z=w[wt],yt=b[wt];Z!==null&&yt!==void 0&&yt.update(Z,ct,l||o)}$&&$(K,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),x=null}let gt=new k0;gt.setAnimationLoop(ot),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}},Vr=new Ye,w3=new oe;function A3(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===On&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===On&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Vr.copy(_),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),m.envMapRotation.value.setFromMatrix4(w3.makeRotationFromEuler(Vr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===On&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function E3(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(x(y),_=f(y),s[y.id]=_,y.addEventListener("dispose",m));let b=v.program;i.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function f(y){let v=h();y.__bindingPointIndex=v;let _=n.createBuffer(),b=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=s[y.id],_=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,T=_.length;w<T;w++){let E=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,S=E.length;M<S;M++){let C=E[M];if(d(C,w,M,b)===!0){let I=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],F=0;for(let B=0;B<O.length;B++){let k=O[B],D=g(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,I+F,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,F),F+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,_,b){let w=y.value,T=v+"_"+_;if(b[T]===void 0)return typeof w=="number"||typeof w=="boolean"?b[T]=w:b[T]=w.clone(),!0;{let E=b[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return b[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function x(y){let v=y.uniforms,_=0,b=16;for(let T=0,E=v.length;T<E;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,C=M.length;S<C;S++){let I=M[S],O=Array.isArray(I.value)?I.value:[I.value];for(let F=0,B=O.length;F<B;F++){let k=O[F],D=g(k),V=_%b,P=V%D.boundary,U=V+P;_+=P,U!==0&&b-U<D.storage&&(_+=b-U),I.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=D.storage}}}let w=_%b;return w>0&&(_+=b-w),y.__size=_,y.__cache={},this}function g(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Fh=class{constructor(t={}){let{canvas:e=r0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=rn;let w=0,T=0,E=null,M=-1,S=null,C=new Ve,I=new Ve,O=null,F=new Gt(0),B=0,k=e.width,D=e.height,V=1,P=null,U=null,W=new Ve(0,0,k,D),H=new Ve(0,0,k,D),$=!1,ot=new Eo,gt=!1,K=!1,ct=new oe,wt=new z,Z=new Ve,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function zt(){return E===null?V:1}let N=i;function tt(R,X){return e.getContext(R,X)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",_t,!1),N===null){let X="webgl2";if(N=tt(X,R),N===null)throw tt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let it,Q,st,xt,lt,pt,$t,Xt,L,A,Y,nt,dt,rt,Vt,Tt,kt,Ot,vt,It,te,Wt,Rt,le;function G(){it=new Xy(N),it.init(),Wt=new M3(N,it),Q=new Oy(N,it,t,Wt),st=new _3(N,it),Q.reversedDepthBuffer&&u&&st.buffers.depth.setReversed(!0),xt=new Zy(N),lt=new a3,pt=new b3(N,it,st,lt,Q,Wt,xt),$t=new zy(_),Xt=new Wy(_),L=new t2(N),Rt=new Fy(N,L),A=new qy(N,L,xt,Rt),Y=new Jy(N,A,L,xt),vt=new Yy(N,Q,pt),Tt=new By(lt),nt=new o3(_,$t,Xt,it,Q,Rt,Tt),dt=new A3(_,lt),rt=new c3,Vt=new m3(it),Ot=new Ny(_,$t,Xt,st,Y,d,c),kt=new y3(_,Y,Q),le=new E3(N,xt,Q,st),It=new ky(N,it,xt),te=new $y(N,it,xt),xt.programs=nt.programs,_.capabilities=Q,_.extensions=it,_.properties=lt,_.renderLists=rt,_.shadowMap=kt,_.state=st,_.info=xt}G();let Mt=new Fu(_,N);this.xr=Mt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=it.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=it.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(k,D,!1))},this.getSize=function(R){return R.set(k,D)},this.setSize=function(R,X,j=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,D=X,e.width=Math.floor(R*V),e.height=Math.floor(X*V),j===!0&&(e.style.width=R+"px",e.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(k*V,D*V).floor()},this.setDrawingBufferSize=function(R,X,j){k=R,D=X,V=j,e.width=Math.floor(R*j),e.height=Math.floor(X*j),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(W)},this.setViewport=function(R,X,j,et){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,X,j,et),st.viewport(C.copy(W).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(H)},this.setScissor=function(R,X,j,et){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,X,j,et),st.scissor(I.copy(H).multiplyScalar(V).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(R){st.setScissorTest($=R)},this.setOpaqueSort=function(R){P=R},this.setTransparentSort=function(R){U=R},this.getClearColor=function(R){return R.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,j=!0){let et=0;if(R){let q=!1;if(E!==null){let bt=E.texture.format;q=bt===nh||bt===eh||bt===th}if(q){let bt=E.texture.type,Lt=bt===Vi||bt===ir||bt===Po||bt===Uo||bt===Kc||bt===Qc,Ft=Ot.getClearColor(),Pt=Ot.getClearAlpha(),jt=Ft.r,ne=Ft.g,Zt=Ft.b;Lt?(x[0]=jt,x[1]=ne,x[2]=Zt,x[3]=Pt,N.clearBufferuiv(N.COLOR,0,x)):(g[0]=jt,g[1]=ne,g[2]=Zt,g[3]=Pt,N.clearBufferiv(N.COLOR,0,g))}else et|=N.COLOR_BUFFER_BIT}X&&(et|=N.DEPTH_BUFFER_BIT),j&&(et|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ot.dispose(),rt.dispose(),Vt.dispose(),lt.dispose(),$t.dispose(),Xt.dispose(),Y.dispose(),Rt.dispose(),le.dispose(),nt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Ki),Mt.removeEventListener("sessionend",pd),dr.stop()};function At(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=xt.autoReset,X=kt.enabled,j=kt.autoUpdate,et=kt.needsUpdate,q=kt.type;G(),xt.autoReset=R,kt.enabled=X,kt.autoUpdate=j,kt.needsUpdate=et,kt.type=q}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ht(R){let X=R.target;X.removeEventListener("dispose",ht),Bt(X)}function Bt(R){re(R),lt.remove(R)}function re(R){let X=lt.get(R).programs;X!==void 0&&(X.forEach(function(j){nt.releaseProgram(j)}),R.isShaderMaterial&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,j,et,q,bt){X===null&&(X=yt);let Lt=q.isMesh&&q.matrixWorld.determinant()<0,Ft=Q1(R,X,j,et,q);st.setMaterial(et,Lt);let Pt=j.index,jt=1;if(et.wireframe===!0){if(Pt=A.getWireframeAttribute(j),Pt===void 0)return;jt=2}let ne=j.drawRange,Zt=j.attributes.position,ue=ne.start*jt,Se=(ne.start+ne.count)*jt;bt!==null&&(ue=Math.max(ue,bt.start*jt),Se=Math.min(Se,(bt.start+bt.count)*jt)),Pt!==null?(ue=Math.max(ue,0),Se=Math.min(Se,Pt.count)):Zt!=null&&(ue=Math.max(ue,0),Se=Math.min(Se,Zt.count));let Xe=Se-ue;if(Xe<0||Xe===1/0)return;Rt.setup(q,et,Ft,j,Pt);let Le,we=It;if(Pt!==null&&(Le=L.get(Pt),we=te,we.setIndex(Le)),q.isMesh)et.wireframe===!0?(st.setLineWidth(et.wireframeLinewidth*zt()),we.setMode(N.LINES)):we.setMode(N.TRIANGLES);else if(q.isLine){let Yt=et.linewidth;Yt===void 0&&(Yt=1),st.setLineWidth(Yt*zt()),q.isLineSegments?we.setMode(N.LINES):q.isLineLoop?we.setMode(N.LINE_LOOP):we.setMode(N.LINE_STRIP)}else q.isPoints?we.setMode(N.POINTS):q.isSprite&&we.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))we.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Yt=q._multiDrawStarts,ke=q._multiDrawCounts,ge=q._multiDrawCount,oi=Pt?L.get(Pt).bytesPerElement:1,to=lt.get(et).currentProgram.getUniforms();for(let ai=0;ai<ge;ai++)to.setValue(N,"_gl_DrawID",ai),we.render(Yt[ai]/oi,ke[ai])}else if(q.isInstancedMesh)we.renderInstances(ue,Xe,q.count);else if(j.isInstancedBufferGeometry){let Yt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ke=Math.min(j.instanceCount,Yt);we.renderInstances(ue,Xe,ke)}else we.render(ue,Xe)};function Ee(R,X,j){R.transparent===!0&&R.side===Qn&&R.forceSinglePass===!1?(R.side=On,R.needsUpdate=!0,Dl(R,X,j),R.side=Es,R.needsUpdate=!0,Dl(R,X,j),R.side=Qn):Dl(R,X,j)}this.compile=function(R,X,j=null){j===null&&(j=R),p=Vt.get(j),p.init(X),v.push(p),j.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==j&&R.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let et=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Lt=0;Lt<bt.length;Lt++){let Ft=bt[Lt];Ee(Ft,j,q),et.add(Ft)}else Ee(bt,j,q),et.add(bt)}),p=v.pop(),et},this.compileAsync=function(R,X,j=null){let et=this.compile(R,X,j);return new Promise(q=>{function bt(){if(et.forEach(function(Lt){lt.get(Lt).currentProgram.isReady()&&et.delete(Lt)}),et.size===0){q(R);return}setTimeout(bt,10)}it.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ye=null;function ys(R){ye&&ye(R)}function Ki(){dr.stop()}function pd(){dr.start()}let dr=new k0;dr.setAnimationLoop(ys),typeof self<"u"&&dr.setContext(self),this.setAnimationLoop=function(R){ye=R,Mt.setAnimationLoop(R),R===null?dr.stop():dr.start()},Mt.addEventListener("sessionstart",Ki),Mt.addEventListener("sessionend",pd),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,X,E),p=Vt.get(R,v.length),p.init(X),v.push(p),ct.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ot.setFromProjectionMatrix(ct,Fi,X.reversedDepth),K=this.localClippingEnabled,gt=Tt.init(this.clippingPlanes,K),m=rt.get(R,y.length),m.init(),y.push(m),Mt.enabled===!0&&Mt.isPresenting===!0){let bt=_.xr.getDepthSensingMesh();bt!==null&&sf(bt,X,-1/0,_.sortObjects)}sf(R,X,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(P,U),at=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,at&&Ot.addToRenderList(m,R),this.info.render.frame++,gt===!0&&Tt.beginShadows();let j=p.state.shadowsArray;kt.render(j,R,X),gt===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){let bt=X.cameras;if(q.length>0)for(let Lt=0,Ft=bt.length;Lt<Ft;Lt++){let Pt=bt[Lt];gd(et,q,R,Pt)}at&&Ot.render(R);for(let Lt=0,Ft=bt.length;Lt<Ft;Lt++){let Pt=bt[Lt];md(m,R,Pt,Pt.viewport)}}else q.length>0&&gd(et,q,R,X),at&&Ot.render(R),md(m,R,X);E!==null&&T===0&&(pt.updateMultisampleRenderTarget(E),pt.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,X),Rt.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],gt===!0&&Tt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function sf(R,X,j,et){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ot.intersectsSprite(R)){et&&Z.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ct);let Lt=Y.update(R),Ft=R.material;Ft.visible&&m.push(R,Lt,Ft,j,Z.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ot.intersectsObject(R))){let Lt=Y.update(R),Ft=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Z.copy(R.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Z.copy(Lt.boundingSphere.center)),Z.applyMatrix4(R.matrixWorld).applyMatrix4(ct)),Array.isArray(Ft)){let Pt=Lt.groups;for(let jt=0,ne=Pt.length;jt<ne;jt++){let Zt=Pt[jt],ue=Ft[Zt.materialIndex];ue&&ue.visible&&m.push(R,Lt,ue,j,Z.z,Zt)}}else Ft.visible&&m.push(R,Lt,Ft,j,Z.z,null)}}let bt=R.children;for(let Lt=0,Ft=bt.length;Lt<Ft;Lt++)sf(bt[Lt],X,j,et)}function md(R,X,j,et){let q=R.opaque,bt=R.transmissive,Lt=R.transparent;p.setupLightsView(j),gt===!0&&Tt.setGlobalState(_.clippingPlanes,j),et&&st.viewport(C.copy(et)),q.length>0&&Pl(q,X,j),bt.length>0&&Pl(bt,X,j),Lt.length>0&&Pl(Lt,X,j),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function gd(R,X,j,et){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new os(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Do:Vi,minFilter:nr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let bt=p.state.transmissionRenderTarget[et.id],Lt=et.viewport||C;bt.setSize(Lt.z*_.transmissionResolutionScale,Lt.w*_.transmissionResolutionScale);let Ft=_.getRenderTarget(),Pt=_.getActiveCubeFace(),jt=_.getActiveMipmapLevel();_.setRenderTarget(bt),_.getClearColor(F),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),at&&Ot.render(j);let ne=_.toneMapping;_.toneMapping=Is;let Zt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),gt===!0&&Tt.setGlobalState(_.clippingPlanes,et),Pl(R,j,et),pt.updateMultisampleRenderTarget(bt),pt.updateRenderTargetMipmap(bt),it.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Se=0,Xe=X.length;Se<Xe;Se++){let Le=X[Se],we=Le.object,Yt=Le.geometry,ke=Le.material,ge=Le.group;if(ke.side===Qn&&we.layers.test(et.layers)){let oi=ke.side;ke.side=On,ke.needsUpdate=!0,xd(we,j,et,Yt,ke,ge),ke.side=oi,ke.needsUpdate=!0,ue=!0}}ue===!0&&(pt.updateMultisampleRenderTarget(bt),pt.updateRenderTargetMipmap(bt))}_.setRenderTarget(Ft,Pt,jt),_.setClearColor(F,B),Zt!==void 0&&(et.viewport=Zt),_.toneMapping=ne}function Pl(R,X,j){let et=X.isScene===!0?X.overrideMaterial:null;for(let q=0,bt=R.length;q<bt;q++){let Lt=R[q],Ft=Lt.object,Pt=Lt.geometry,jt=Lt.group,ne=Lt.material;ne.allowOverride===!0&&et!==null&&(ne=et),Ft.layers.test(j.layers)&&xd(Ft,X,j,Pt,ne,jt)}}function xd(R,X,j,et,q,bt){R.onBeforeRender(_,X,j,et,q,bt),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(_,X,j,et,R,bt),q.transparent===!0&&q.side===Qn&&q.forceSinglePass===!1?(q.side=On,q.needsUpdate=!0,_.renderBufferDirect(j,X,et,q,R,bt),q.side=Es,q.needsUpdate=!0,_.renderBufferDirect(j,X,et,q,R,bt),q.side=Qn):_.renderBufferDirect(j,X,et,q,R,bt),R.onAfterRender(_,X,j,et,q,bt)}function Dl(R,X,j){X.isScene!==!0&&(X=yt);let et=lt.get(R),q=p.state.lights,bt=p.state.shadowsArray,Lt=q.state.version,Ft=nt.getParameters(R,q.state,bt,X,j),Pt=nt.getProgramCacheKey(Ft),jt=et.programs;et.environment=R.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(R.isMeshStandardMaterial?Xt:$t).get(R.envMap||et.environment),et.envMapRotation=et.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",ht),jt=new Map,et.programs=jt);let ne=jt.get(Pt);if(ne!==void 0){if(et.currentProgram===ne&&et.lightsStateVersion===Lt)return vd(R,Ft),ne}else Ft.uniforms=nt.getUniforms(R),R.onBeforeCompile(Ft,_),ne=nt.acquireProgram(Ft,Pt),jt.set(Pt,ne),et.uniforms=Ft.uniforms;let Zt=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Zt.clippingPlanes=Tt.uniform),vd(R,Ft),et.needsLights=tm(R),et.lightsStateVersion=Lt,et.needsLights&&(Zt.ambientLightColor.value=q.state.ambient,Zt.lightProbe.value=q.state.probe,Zt.directionalLights.value=q.state.directional,Zt.directionalLightShadows.value=q.state.directionalShadow,Zt.spotLights.value=q.state.spot,Zt.spotLightShadows.value=q.state.spotShadow,Zt.rectAreaLights.value=q.state.rectArea,Zt.ltc_1.value=q.state.rectAreaLTC1,Zt.ltc_2.value=q.state.rectAreaLTC2,Zt.pointLights.value=q.state.point,Zt.pointLightShadows.value=q.state.pointShadow,Zt.hemisphereLights.value=q.state.hemi,Zt.directionalShadowMap.value=q.state.directionalShadowMap,Zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Zt.spotShadowMap.value=q.state.spotShadowMap,Zt.spotLightMatrix.value=q.state.spotLightMatrix,Zt.spotLightMap.value=q.state.spotLightMap,Zt.pointShadowMap.value=q.state.pointShadowMap,Zt.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=ne,et.uniformsList=null,ne}function yd(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=Bo.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function vd(R,X){let j=lt.get(R);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Q1(R,X,j,et,q){X.isScene!==!0&&(X=yt),pt.resetTextureUnits();let bt=X.fog,Lt=et.isMeshStandardMaterial?X.environment:null,Ft=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Er,Pt=(et.isMeshStandardMaterial?Xt:$t).get(et.envMap||Lt),jt=et.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ne=!!j.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Zt=!!j.morphAttributes.position,ue=!!j.morphAttributes.normal,Se=!!j.morphAttributes.color,Xe=Is;et.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Xe=_.toneMapping);let Le=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,we=Le!==void 0?Le.length:0,Yt=lt.get(et),ke=p.state.lights;if(gt===!0&&(K===!0||R!==S)){let Pn=R===S&&et.id===M;Tt.setState(et,R,Pn)}let ge=!1;et.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==ke.state.version||Yt.outputColorSpace!==Ft||q.isBatchedMesh&&Yt.batching===!1||!q.isBatchedMesh&&Yt.batching===!0||q.isBatchedMesh&&Yt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Yt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Yt.instancing===!1||!q.isInstancedMesh&&Yt.instancing===!0||q.isSkinnedMesh&&Yt.skinning===!1||!q.isSkinnedMesh&&Yt.skinning===!0||q.isInstancedMesh&&Yt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Yt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Yt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Yt.instancingMorph===!1&&q.morphTexture!==null||Yt.envMap!==Pt||et.fog===!0&&Yt.fog!==bt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Tt.numPlanes||Yt.numIntersection!==Tt.numIntersection)||Yt.vertexAlphas!==jt||Yt.vertexTangents!==ne||Yt.morphTargets!==Zt||Yt.morphNormals!==ue||Yt.morphColors!==Se||Yt.toneMapping!==Xe||Yt.morphTargetsCount!==we)&&(ge=!0):(ge=!0,Yt.__version=et.version);let oi=Yt.currentProgram;ge===!0&&(oi=Dl(et,X,q));let to=!1,ai=!1,Jo=!1,Oe=oi.getUniforms(),_i=Yt.uniforms;if(st.useProgram(oi.program)&&(to=!0,ai=!0,Jo=!0),et.id!==M&&(M=et.id,ai=!0),to||S!==R){st.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Oe.setValue(N,"projectionMatrix",R.projectionMatrix),Oe.setValue(N,"viewMatrix",R.matrixWorldInverse);let Xn=Oe.map.cameraPosition;Xn!==void 0&&Xn.setValue(N,wt.setFromMatrixPosition(R.matrixWorld)),Q.logarithmicDepthBuffer&&Oe.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Oe.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,ai=!0,Jo=!0)}if(q.isSkinnedMesh){Oe.setOptional(N,q,"bindMatrix"),Oe.setOptional(N,q,"bindMatrixInverse");let Pn=q.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Oe.setValue(N,"boneTexture",Pn.boneTexture,pt))}q.isBatchedMesh&&(Oe.setOptional(N,q,"batchingTexture"),Oe.setValue(N,"batchingTexture",q._matricesTexture,pt),Oe.setOptional(N,q,"batchingIdTexture"),Oe.setValue(N,"batchingIdTexture",q._indirectTexture,pt),Oe.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&Oe.setValue(N,"batchingColorTexture",q._colorsTexture,pt));let bi=j.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&vt.update(q,j,oi),(ai||Yt.receiveShadow!==q.receiveShadow)&&(Yt.receiveShadow=q.receiveShadow,Oe.setValue(N,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(_i.envMap.value=Pt,_i.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(_i.envMapIntensity.value=X.environmentIntensity),ai&&(Oe.setValue(N,"toneMappingExposure",_.toneMappingExposure),Yt.needsLights&&j1(_i,Jo),bt&&et.fog===!0&&dt.refreshFogUniforms(_i,bt),dt.refreshMaterialUniforms(_i,et,V,D,p.state.transmissionRenderTarget[R.id]),Bo.upload(N,yd(Yt),_i,pt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Bo.upload(N,yd(Yt),_i,pt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Oe.setValue(N,"center",q.center),Oe.setValue(N,"modelViewMatrix",q.modelViewMatrix),Oe.setValue(N,"normalMatrix",q.normalMatrix),Oe.setValue(N,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Pn=et.uniformsGroups;for(let Xn=0,rf=Pn.length;Xn<rf;Xn++){let pr=Pn[Xn];le.update(pr,oi),le.bind(pr,oi)}}return oi}function j1(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function tm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,X,j){let et=lt.get(R);et.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),lt.get(R.texture).__webglTexture=X,lt.get(R.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:j,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let j=lt.get(R);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0};let em=N.createFramebuffer();this.setRenderTarget=function(R,X=0,j=0){E=R,w=X,T=j;let et=!0,q=null,bt=!1,Lt=!1;if(R){let Pt=lt.get(R);if(Pt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(N.FRAMEBUFFER,null),et=!1;else if(Pt.__webglFramebuffer===void 0)pt.setupRenderTarget(R);else if(Pt.__hasExternalTextures)pt.rebindTextures(R,lt.get(R.texture).__webglTexture,lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Zt=R.depthTexture;if(Pt.__boundDepthTexture!==Zt){if(Zt!==null&&lt.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(R)}}let jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Lt=!0);let ne=lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ne[X])?q=ne[X][j]:q=ne[X],bt=!0):R.samples>0&&pt.useMultisampledRTT(R)===!1?q=lt.get(R).__webglMultisampledFramebuffer:Array.isArray(ne)?q=ne[j]:q=ne,C.copy(R.viewport),I.copy(R.scissor),O=R.scissorTest}else C.copy(W).multiplyScalar(V).floor(),I.copy(H).multiplyScalar(V).floor(),O=$;if(j!==0&&(q=em),st.bindFramebuffer(N.FRAMEBUFFER,q)&&et&&st.drawBuffers(R,q),st.viewport(C),st.scissor(I),st.setScissorTest(O),bt){let Pt=lt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt.__webglTexture,j)}else if(Lt){let Pt=X;for(let jt=0;jt<R.textures.length;jt++){let ne=lt.get(R.textures[jt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+jt,ne.__webglTexture,j,Pt)}}else if(R!==null&&j!==0){let Pt=lt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pt.__webglTexture,j)}M=-1},this.readRenderTargetPixels=function(R,X,j,et,q,bt,Lt,Ft=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(Pt=Pt[Lt]),Pt){st.bindFramebuffer(N.FRAMEBUFFER,Pt);try{let jt=R.textures[Ft],ne=jt.format,Zt=jt.type;if(!Q.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-et&&j>=0&&j<=R.height-q&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ft),N.readPixels(X,j,et,q,Wt.convert(ne),Wt.convert(Zt),bt))}finally{let jt=E!==null?lt.get(E).__webglFramebuffer:null;st.bindFramebuffer(N.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(R,X,j,et,q,bt,Lt,Ft=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Lt!==void 0&&(Pt=Pt[Lt]),Pt)if(X>=0&&X<=R.width-et&&j>=0&&j<=R.height-q){st.bindFramebuffer(N.FRAMEBUFFER,Pt);let jt=R.textures[Ft],ne=jt.format,Zt=jt.type;if(!Q.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ue),N.bufferData(N.PIXEL_PACK_BUFFER,bt.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ft),N.readPixels(X,j,et,q,Wt.convert(ne),Wt.convert(Zt),0);let Se=E!==null?lt.get(E).__webglFramebuffer:null;st.bindFramebuffer(N.FRAMEBUFFER,Se);let Xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await o0(N,Xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ue),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,bt),N.deleteBuffer(ue),N.deleteSync(Xe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,j=0){let et=Math.pow(2,-j),q=Math.floor(R.image.width*et),bt=Math.floor(R.image.height*et),Lt=X!==null?X.x:0,Ft=X!==null?X.y:0;pt.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Lt,Ft,q,bt),st.unbindTexture()};let nm=N.createFramebuffer(),im=N.createFramebuffer();this.copyTextureToTexture=function(R,X,j=null,et=null,q=0,bt=null){bt===null&&(q!==0?(Mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=q,q=0):bt=0);let Lt,Ft,Pt,jt,ne,Zt,ue,Se,Xe,Le=R.isCompressedTexture?R.mipmaps[bt]:R.image;if(j!==null)Lt=j.max.x-j.min.x,Ft=j.max.y-j.min.y,Pt=j.isBox3?j.max.z-j.min.z:1,jt=j.min.x,ne=j.min.y,Zt=j.isBox3?j.min.z:0;else{let bi=Math.pow(2,-q);Lt=Math.floor(Le.width*bi),Ft=Math.floor(Le.height*bi),R.isDataArrayTexture?Pt=Le.depth:R.isData3DTexture?Pt=Math.floor(Le.depth*bi):Pt=1,jt=0,ne=0,Zt=0}et!==null?(ue=et.x,Se=et.y,Xe=et.z):(ue=0,Se=0,Xe=0);let we=Wt.convert(X.format),Yt=Wt.convert(X.type),ke;X.isData3DTexture?(pt.setTexture3D(X,0),ke=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(pt.setTexture2DArray(X,0),ke=N.TEXTURE_2D_ARRAY):(pt.setTexture2D(X,0),ke=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);let ge=N.getParameter(N.UNPACK_ROW_LENGTH),oi=N.getParameter(N.UNPACK_IMAGE_HEIGHT),to=N.getParameter(N.UNPACK_SKIP_PIXELS),ai=N.getParameter(N.UNPACK_SKIP_ROWS),Jo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Le.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Le.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,jt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ne),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Zt);let Oe=R.isDataArrayTexture||R.isData3DTexture,_i=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let bi=lt.get(R),Pn=lt.get(X),Xn=lt.get(bi.__renderTarget),rf=lt.get(Pn.__renderTarget);st.bindFramebuffer(N.READ_FRAMEBUFFER,Xn.__webglFramebuffer),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,rf.__webglFramebuffer);for(let pr=0;pr<Pt;pr++)Oe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,lt.get(R).__webglTexture,q,Zt+pr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,lt.get(X).__webglTexture,bt,Xe+pr)),N.blitFramebuffer(jt,ne,Lt,Ft,ue,Se,Lt,Ft,N.DEPTH_BUFFER_BIT,N.NEAREST);st.bindFramebuffer(N.READ_FRAMEBUFFER,null),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||lt.has(R)){let bi=lt.get(R),Pn=lt.get(X);st.bindFramebuffer(N.READ_FRAMEBUFFER,nm),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,im);for(let Xn=0;Xn<Pt;Xn++)Oe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bi.__webglTexture,q,Zt+Xn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bi.__webglTexture,q),_i?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pn.__webglTexture,bt,Xe+Xn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pn.__webglTexture,bt),q!==0?N.blitFramebuffer(jt,ne,Lt,Ft,ue,Se,Lt,Ft,N.COLOR_BUFFER_BIT,N.NEAREST):_i?N.copyTexSubImage3D(ke,bt,ue,Se,Xe+Xn,jt,ne,Lt,Ft):N.copyTexSubImage2D(ke,bt,ue,Se,jt,ne,Lt,Ft);st.bindFramebuffer(N.READ_FRAMEBUFFER,null),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else _i?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(ke,bt,ue,Se,Xe,Lt,Ft,Pt,we,Yt,Le.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(ke,bt,ue,Se,Xe,Lt,Ft,Pt,we,Le.data):N.texSubImage3D(ke,bt,ue,Se,Xe,Lt,Ft,Pt,we,Yt,Le):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,bt,ue,Se,Lt,Ft,we,Yt,Le.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,bt,ue,Se,Le.width,Le.height,we,Le.data):N.texSubImage2D(N.TEXTURE_2D,bt,ue,Se,Lt,Ft,we,Yt,Le);N.pixelStorei(N.UNPACK_ROW_LENGTH,ge),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,oi),N.pixelStorei(N.UNPACK_SKIP_PIXELS,to),N.pixelStorei(N.UNPACK_SKIP_ROWS,ai),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Jo),bt===0&&X.generateMipmaps&&N.generateMipmap(ke),st.unbindTexture()},this.initRenderTarget=function(R){lt.get(R).__webglFramebuffer===void 0&&pt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?pt.setTextureCube(R,0):R.isData3DTexture?pt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?pt.setTexture2DArray(R,0):pt.setTexture2D(R,0),st.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,st.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var{sin:H0,cos:C3,PI:Vo,abs:dS,min:R3,max:pS}=Math;function W0(n,t,e,i,s,r,o){if(t.grace>0||t.mode!=="run"||!t.field)return;let a=t.field,c=R3(s*.137,r*.241),l=c/(Nt*2),f=l*Et;n.save(),n.translate(o?s-c*.56-12:c*.59+s*.018,o?r*.328:r*.745),n.fillStyle="#090720d4",n.strokeStyle="#ad98d690",n.lineWidth=1,n.beginPath(),n.roundRect(-c/2-2,-f-2,c+4,f*2+4,5),n.fill(),n.stroke(),n.scale(l,l);let h=t.p,[u,d]=e(0,0);n.beginPath(),n.rect(-Nt,-Et,2*Nt,2*Et),n.clip(),n.strokeStyle="#baaeef2d",n.lineWidth=.28;for(let p=-3;p<4;p++)n.beginPath(),n.moveTo(p*10,-Et),n.lineTo(p*10,Et),n.stroke();let x=-u/i,g=-d/i/.819;n.fillStyle="#b19bff20",n.strokeStyle="#e5e0ff73",n.lineWidth=.36,n.fillRect(x,g,s/i,r/i/.819),n.strokeRect(x,g,s/i,r/i/.819);function m(p,y,v,_=0){n.fillStyle=y,n.beginPath(),_===1?n.rect(p.x-v,p.y-v,v*2,v*2):n.arc(p.x,p.y,v,0,2*Vo),n.fill()}if(t.strip){let p=t.strip;n.save(),n.translate(p.x,p.y),n.rotate(Math.atan2(-p.nx,p.ny)),n.fillStyle=p.life>p.burn?"#ffe85486":"#ff355d98",n.fillRect(-80,-p.width,160,p.width*2),n.restore()}for(let p of t.mobs)p.wait<=0&&m(p,p.kind===5?"#ff295c":"#fa7198",p.kind===5?2.65:.56);for(let p of a.boxes)p.used||m(p,"#acff4d",1.28,1);for(let p of a.gates)m(p,a.lock?"#62528c":"#ca82ff",1.4);for(let p of a.rods||a.valves||a.orbs||[])(!p.cool||p.cool<0)&&m(p,"#5ffff4",1.18);a.truck&&a.truck.phase!=="wait"&&(n.fillStyle=a.truck.ally?"#51f4ea":"#ff385c88",n.fillRect(-Nt,a.truck.y-1,2*Nt,2),m(a.truck,"#fff",1.35,1)),n.translate(h.x,h.y),n.rotate(h.a),n.beginPath(),n.moveTo(3.24,0),n.lineTo(-2,-2.13),n.lineTo(-1,0),n.lineTo(-2,2.13),n.closePath(),n.lineWidth=1.6,n.strokeStyle="#23111f",n.stroke(),n.fillStyle="#ffdf18",n.fill(),n.restore()}function G0(n){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.translate(256,256),n(e);let i=new Oi(t);return i.colorSpace=rn,i.anisotropy=4,new Re({map:i,transparent:!0,depthWrite:!1,side:Qn})}function X0(n){let t=new Pe;n.add(t);let e=Array.from([1315378,3688803,8448326,15466388,6781586,7877563,13216767],(h,u)=>u===2||u===3||u===6?new Re({color:h}):new Ir({color:h,roughness:.49,metalness:.15})),i=new Ge;function s(h,u,d,x,g,m,p,y,v=0){let _=new pe(i,e[u]);_.scale.set(m,p,y),_.position.set(d,x,g),_.rotation.y=v,h.add(_)}let r=G0(h=>{h.fillStyle="#0e1019",h.fillRect(-226,-226,452,452),h.fillStyle="#98fa42",h.fillRect(-208,-208,416,416),h.fillStyle="#265a27",h.fillRect(-190,-190,380,380),h.fillStyle="#deff86";for(let u of[1,-1])h.fillRect(-54,-156,108,312),h.rotate(Vo/2)}),o=new Fe(1.31,1.31),a=Array.from({length:3},()=>{let h=new Pe;t.add(h),s(h,0,0,.52,0,1.94,1.03,1.56),s(h,1,0,.97,0,2.03,.31,1.68),s(h,2,0,.74,0,2.08,.11,1.61);for(let d of[-1,1])s(h,4,.79*d,.62,0,.21,1.18,1.76),s(h,3,.79*d,.38,.89,.17,.33,.02);let u=new pe(o,r);return u.rotation.x=-Vo/2,u.position.y=1.15,h.add(u),h}),c=G0(h=>{let u=h.createRadialGradient(0,0,20,0,0,240);u.addColorStop(0,"#310941db"),u.addColorStop(.65,"#e260ff91"),u.addColorStop(1,"#7c3ffe00"),h.fillStyle=u,h.fillRect(-256,-256,512,512);for(let d=0;d<3;d++){h.beginPath(),h.arc(0,0,142,0,1.78),h.strokeStyle="#dba1ff",h.lineWidth=13,h.stroke(),h.beginPath(),h.moveTo(166,0),h.lineTo(215,-25),h.lineTo(210,25),h.fillStyle="#ffdcff",h.fill();for(let x=0;x<4;x++)h.beginPath(),h.arc(0,0,24+x*23,x*.36,x*.36+1.8),h.lineWidth=4,h.stroke();h.rotate(2*Vo/3)}}),l=new Fe(5.2,5.2).rotateX(-Vo/2),f=Array.from({length:2},()=>{let h=new Pe,u=new pe(l,c);t.add(h),h.add(u),u.position.y=.066;for(let d=0;d<6;d++){let x=d*Vo/3;for(let g of[5,6])s(h,g,C3(x)*1.92,g===5?.13:.26,H0(x)*1.92,g===5?.32:.16,g===5?.24:.08,g===5?1.26:.83,-x)}return{o:h,q:u}});return h=>{let u=h.field;t.visible=h.grace<=0&&!!u&&u.kind===h.wave,t.visible&&(u.boxes.forEach((d,x)=>{let g=a[x];g.visible=!d.used,g.position.set(d.x,.08+.05*H0(h.t*3.1+x),d.y)}),u.gates.forEach((d,x)=>{let{o:g,q:m}=f[x];g.position.set(d.x,0,d.y),m.rotation.y=h.t*(x?2:-2),c.opacity=u.lock?.22:1}))}}function q0(n,t,e,i,s,r){let o=t.p,a=t.strip,c=.8191520443;if(a){let[l,f]=e(a.x,a.y),h=a.life<=a.burn,u=a.width;n.save();let[d,x]=e(-32,-18);n.beginPath(),n.rect(d,x,64*i,36*c*i),n.clip(),n.translate(l,f),n.scale(i,i*c),n.rotate(Math.atan2(-a.nx,a.ny)),n.fillStyle=h?"#eb125138":"#ffa92624",n.fillRect(-80,-u,160,u*2);for(let g of[-1,1]){n.save(),n.scale(1,g),n.fillStyle="#190d26",n.fillRect(-80,u-.115,160,.23),n.fillStyle=h?"#ff355d":"#ffdb35",n.fillRect(-80,u-.067,160,.134);for(let m=-80;m<80;m+=1.75){let p=h?u-.24:u-.32+.12*Math.sin(t.t*9);n.beginPath(),n.moveTo(m,p),n.lineTo(m+.27,p-.36),n.lineTo(m-.27,p-.36),n.fill()}n.restore()}if(h)for(let g=-1;g<=1;g++){n.beginPath();for(let m=-150;m<=150;m++){let p=m*.49,y=g*1.34+.28*Math.sin(m*32.81+Math.floor(t.t*12)*4.3+g*6);n.lineTo(p,y)}n.strokeStyle="#ff346f",n.lineWidth=.112,n.stroke(),n.strokeStyle="#ffe8df",n.lineWidth=.038,n.stroke()}n.restore()}if((o.ammo||t.rage)&&!o.dash){let l=[];for(let h of t.enemyShots){let u=o.x-h.x,d=o.y-h.y,x=Math.hypot(u,d);if(x<6.4&&x>1.1&&u*Math.cos(h.a)+d*Math.sin(h.a)>x*.91&&l.push(h),l.length>=4)break}let f=t.boss;f&&(f.run>0||f.hit>0&&f.hit<.31)&&Math.hypot(f.x-o.x,f.y-o.y)<13&&l.push(f);for(let h of l){let u=h.kind===5,[d,x]=e(h.x,h.y,u?1.24:.53);n.save(),n.translate(d,x),n.strokeStyle="#62fffb",n.lineWidth=Math.max(1.55,i*.06),n.rotate(t.t*2);for(let g=0;g<4;g++)n.rotate(Math.PI/2),n.beginPath(),n.arc(0,0,i*(u?h.r+1:.56),0,1.09),n.stroke();n.restore()}}}var Ds=2*Math.PI,{sin:tl,cos:Ou}=Math,vn=920608,Wi=3485768,Oh=7365760,sr=461082,rr=2170165,us=4735580,el=12216869;function nl(n,t){let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");i.scale(n/1024,n/1024),t(i);let s=new Oi(e);return s.colorSpace=rn,s.anisotropy=4,s}function _e(n,t,e,i,s,r){n.fillStyle=r,n.fillRect(t,e,i,s)}function Us(n,t,e,i,s,...r){n.save(),n.translate(t,e),n.scale(i,s);let o=n.createRadialGradient(0,0,0,0,0,1);r.forEach((a,c)=>o.addColorStop(c/(r.length-1),a)),_e(n,-1,-1,2,2,o),n.restore()}function Xi(n,t,e,i,s=0,r=Ds){n.beginPath(),n.arc(0,0,t,s,r),n.strokeStyle=i,n.lineWidth=e,n.stroke()}function Bu(n,t,e){for(let i=0;i<e;i++)_e(n,t()*1024,t()*1024,t()**4*23+1,t()*1.5+.42,i%2?"#babcff20":"#0e0d2533")}function L3(n,t){_e(n,0,0,1024,1024,"#373749"),Us(n,520,201,690,780,"#796079","#514666","#352f46","#21182e"),n.save(),n.translate(512,512);for(let e=0;e<12;e++){let i=Ds/12;Xi(n,375,135,e%2?"#09091623":"#e0ceff07",0,i),Xi(n,374,133,"#180e26",0,.007),Xi(n,374,133,"#d6acac5a",.007,.011);for(let s of[317,427])for(let r of[-1,1])n.save(),n.translate(s,r*18),Xi(n,6,5,"#9a7796"),Xi(n,5,6,"#120d20"),_e(n,-3,-2,6,3,"#61596d"),n.restore();n.rotate(i)}for(let e=0;e<230;e++)Xi(n,t()*480,.45+t()*.9,e%2?"#f1f4ff17":"#09092532",t()*Ds,t()*Ds);for(let e of[302,356,441,470,499])Xi(n,e,5,"#160f25"),Xi(n,e+3,2,"#aba0b4aa");for(let e=0;e<144;e++)_e(n,446,-1.8,e%6?8:17,3.6,e%6?"#c5bfd278":"#e4ddf0c0"),n.rotate(Ds/144);for(let e=0;e<4;e++){n.save(),n.rotate(Ds*.25*e);for(let i=-6;i<=6;i++)n.save(),n.rotate(.046*i),n.transform(1,-.52,0,1,0,0),_e(n,476,246,20,12,i%2?"#251930":"#df953a"),n.restore();n.beginPath(),n.moveTo(-33,400),n.lineTo(0,367),n.lineTo(33,400),n.lineTo(15,400),n.lineTo(0,385),n.lineTo(-15,400),n.closePath(),n.fillStyle="#e6ab5e99",n.fill();for(let i of[-1,1]){n.save(),n.rotate(.46*i);for(let s=-3;s<=3;s++)_e(n,s*12-3,367,7,42,"#868294"),_e(n,s*12-3,364,7,42,"#181526");n.restore()}n.restore()}n.restore(),Bu(n,t,10400),Us(n,512,515,452,412,"#040411ff","#080619f9","#0b081de8","#0b061a95","#09061c00"),Us(n,522,533,327,302,"#02010cff","#02030bdd","#02011100")}function I3(n,t){_e(n,0,0,1024,1024,"#19162a");for(let e=0;e<8;e++)for(let i=0;i<8;i++){let s=i*128,r=e*128;_e(n,s,r,128,128,"#0a0717"),_e(n,s+1,r+1,126,126,"#46405a"),_e(n,s+2,r+2,125,125,["#231f36","#25233c","#201f37"][Math.floor(t()*3)]);for(let o of[6,120])for(let a of[6,120])_e(n,s+o,r+a,2.5,2.5,"#0e0a1b")}Bu(n,t,11e3);for(let e=0;e<2;e++){let i=e?724:300;_e(n,i-16,0,32,1024,"#16132a");for(let s=0;s<128;s++)_e(n,i-12,s*8,24,5,"#0d091b"),_e(n,i-12,s*8+5,24,1,"#615775");_e(n,i-19,0,1.5,1024,"#956032"),_e(n,i+17,0,1.5,1024,"#956032"),Us(n,i,476,54,438,"#31d4e33a","#4c95ff22","#00263800")}n.save(),n.translate(512,512),Xi(n,198,25,"#141122");for(let e=0;e<72;e++)n.save(),n.rotate(Ds*e/72),n.translate(188,0),n.transform(1,.58,0,1,0,0),_e(n,0,0,19,8,"#925b33"),n.restore();n.restore(),Us(n,512,512,237,237,"#00000a","#00000b","#050519f9","#060315f4","#09051a00")}function P3(n,t){_e(n,0,0,1024,1024,"#171427"),Us(n,512,555,668,820,"#544069","#352945","#1a162f","#0a0916");for(let e=0;e<22;e++){let i=e*48;_e(n,0,i,1024,4,"#0a0717aa"),_e(n,0,i+4,1024,2,"#8a709033"),_e(n,0,i+6,1024,6,"#0f0d1e44");for(let s of[30,990])_e(n,s,i+22,6,6,"#090613a0")}for(let e=0;e<2;e++){n.save(),n.translate(e?902:122,535),n.scale(e?-1:1,1),_e(n,0,-444,3,804,"#a494bc2d");for(let i=0;i<35;i++)_e(n,4,i*22-410,i%5?11:28,2.25,"#cdc0ed3a"),i%5===0&&(_e(n,-20,i*22-410,18,3,"#f9ba4b8a"),_e(n,-22,i*22-410,6,6,"#f9ba4b70"));for(let i=0;i<4;i++)n.rotate(-.22),_e(n,78+i*54,-407+i*18,18,7,"#ffe58c5a"),n.rotate(.22);n.restore()}n.save(),n.translate(512,460),Xi(n,347,17,"#86759026");for(let e=0;e<8;e++)n.rotate(Math.PI*.25),Xi(n,370,4,"#86759040",.04,.69),_e(n,309,-4,58,8,"#8675903f");n.restore();for(let e of[-1,1]){let i=512+e*421;Us(n,i,439,134,770,"#8c7da427","#7056921f","#01031900")}Bu(n,t,5800)}function $0(n){let t=2504,e=()=>(t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296),i=new Pe;i.name="Service lift • 03",n.add(i);let s=new Re({color:5567743}),r=new Re({color:16757561}),o=new Dr({vertexColors:!0}),a=new Ge,c=new Cn(1,1,1,16),l=new He,f=new ee,h=new z,u=new Gt,d=new Map;function x(U,W,H,$,ot,gt,K,ct,wt=0,Z=0,yt=0){let at=W?.isMaterial?W:o;d.has(at)||d.set(at,{p:[],n:[],i:[],c:[]});let zt=d.get(at),N=zt.p.length/3;l.position.set(H,$,ot),l.scale.set(gt,K,ct),l.rotation.set(wt,Z,yt),l.updateMatrix(),f.getNormalMatrix(l.matrix),at===o&&u.set(W);let{position:tt,normal:it}=U.attributes;for(let Q=0;Q<tt.count;Q++)h.fromBufferAttribute(tt,Q).applyMatrix4(l.matrix),zt.p.push(h.x,h.y,h.z),h.fromBufferAttribute(it,Q).applyMatrix3(f).normalize(),zt.n.push(h.x,h.y,h.z),at===o&&zt.c.push(u.r,u.g,u.b);if(U.index)for(let Q of U.index.array)zt.i.push(Q+N);else for(let Q=0;Q<tt.count;Q++)zt.i.push(N+Q)}let g=(U,...W)=>x(a,U,...W),m=(U,W,H,$,ot,gt,K=0,ct=0)=>x(c,U,W,H,$,ot,gt,ot,K,0,ct),p=Math.PI/2;function y(U,W,...H){let $=new Ti(H.map(ot=>new z(...ot)));x(new zi($,Math.max(12,H.length*5),W,8,!1),U,0,0,0,1,1,1)}function v(U,W,H,$,ot,gt=!1){let K=new pe(U,new Re({map:W}));gt&&(K.rotation.x=-p),K.position.set(H,$,ot),i.add(K)}v(new Fe(16,16),nl(1024,U=>I3(U,e)),0,-.535,0,!0),v(new Fe(5.12,5.12),nl(1024,U=>P3(U,e)),0,2.01,-4.88),g(sr,0,3,-5.03,26,9,.16),g(vn,0,-.68,0,40,.22,40);function _(U,W,H,$,ot){x(new Cn(W,H,ot,96),U,0,$,0,1,1,1)}_(vn,2.32,2.47,-.476,.112),_(us,2.27,2.34,-.408,.036),_(sr,2.18,2.24,-.321,.14),_(s,2.19,2.19,-.296,.032),_(Wi,2.28,2.18,-.229,.094),_(vn,2.34,2.31,-.157,.076),_(Oh,2.35,2.35,-.117,.023),_(us,2.29,2.35,-.076,.071),_(rr,2.29,2.29,-.034,.017),v(new Ra(2.27,128),nl(1024,U=>L3(U,e)),0,-.0249,0,!0);function b(U,W,H,$,ot,gt,K){g(U,tl(W)*H,$,Ou(W)*H,ot,gt,K,0,W)}for(let U=0;U<48;U++){let W=U*Ds/48;if(b(U%3===0?rr:Wi,W,2.246,-.312,.24,.13,.13),U%3===0?(b(vn,W,2.317,-.315,.2,.19,.117),b(us,W,2.382,-.3,.16,.12,.027),b(U%6===0?r:Oh,W,2.397,-.29,.087,.029,.012)):b(s,W,2.315,-.323,.209,.037,.018),U%2===0){b(vn,W,2.109,-.018,.284,.022,.13),b(U%6?s:r,W,2.11,-.004,.224,.01,.048);for(let H of[-1,1])m(sr,tl(W+H*.08)*2.106,-.014,Ou(W+H*.08)*2.106,.021,.022)}}let w=new Pe;i.add(w);let T=new Re({map:nl(128,U=>Us(U,512,512,512,512,"#050112ee","#060414df","#080419b2","#0906195e","#00000000")),transparent:!0,depthWrite:!1}),E=new yn(new Fe,T,3);for(let U=0;U<3;U++)l.position.set(U===2?0:U?3.19:-3.19,-.532,U===2?-4.48:-2.3),l.scale.set(U===2?10:2.35,U===2?3:2.8,1),l.rotation.set(-p,0,0),l.updateMatrix(),E.setMatrixAt(U,l.matrix);i.add(E);for(let U=0;U<3;U++){let W=new pe(new Ba(1.935,1.954,28,1,U*Ds/3,.54),s);W.rotation.x=-p,W.position.y=-.018,w.add(W)}let M=[];function S(U,W,H,$,ot,gt=!1){M.push({x:U,y:W,z:H,w:$,h:ot,flat:gt})}for(let U of[-1,1]){let W=2.63*U;g(vn,W,2.32,-4.65,.52,5.67,.7),g(us,W-U*.22,2,-4.22,.061,5.24,.15),g(Wi,W,2.15,-4.25,.37,5.36,.14),g(rr,W,2.6,-4.14,.27,4.9,.15),g(vn,W,.75,-4.09,.58,2.62,.39);for(let $=0;$<6;$++){let ot=$*.78;g(us,W,ot,-4,.41,.112,.12);for(let gt of[-.12,.12])m(vn,W+gt,ot,-3.926,.039,.035,p)}for(let $=0;$<8;$++)g($%3===0?el:Wi,W,.04+$*.087,-3.884,.29,.056,.034,0,0,.29*U);g(sr,W,1.52,-3.84,.18,1.34,.16),g(s,W,1.52,-3.739,.052,1.175,.051),S(W,1.52,-3.7,.65,2.2),g(vn,2.19*U,2.75,-4.05,.28,1.66,.16,0,0,-U*.63),g(us,2.17*U,2.78,-3.943,.058,1.54,.057,0,0,-U*.63);for(let $=0;$<3;$++){let ot=.081*$;y($===2?7356455:vn,.033,[U*3.26,3.5,-3.8-ot],[U*2.48,2.54+ot,-3.58-ot],[U*1.85,2.56-.15*$,-3.55+ot],[U*1.24,3.19,-3.66+ot])}for(let $=0;$<4;$++){let ot=U*(3.28+$*.23);m($%2?us:Wi,ot,1.78,-4.112,.087,4.6);for(let gt=0;gt<4;gt++)m(rr,ot,.24+gt,-4.112,.109,.11)}g(rr,U*3.15,.61,-2.24,.82,2.22,1.03),g(us,U*3.12,1.74,-2.24,.94,.055,1.15),g(vn,U*3.12,.93,-1.71,.67,1.42,.07);for(let $=0;$<9;$++){g(Wi,U*3.12,.55-$*.091,-1.667,.61,.045,.048);let ot=U*(2.9+$*.058);g($%3?el:r,ot,1.43,-1.65,.034,.047,.04)}for(let $=0;$<3;$++)g(Wi,U*3.12,.81+.158*$,-1.661,.61,.116,.07),g(Oh,U*3.12,.83+.158*$,-1.616,.26,.022,.05);let H=3.15*U;g(vn,H,1.774,-2.24,.855,.024,.997),g(Wi,H,1.798,-2.24,.77,.027,.92);for(let $=0;$<6;$++)g(sr,H-U*.09,1.818,-2.56+$*.068,.439,.024,.046),g(us,H-U*.09,1.833,-2.55+$*.068,.39,.012,.014);g(vn,H+U*.254,1.83,-2.39,.13,.05,.39);for(let $=0;$<3;$++)g($===2?s:el,H+U*.254,1.86,-2.5+$*.11,.065,.02,.052);for(let $ of[-1,1])m(sr,H+U*$*.279,1.84,-1.951,.066,.077),m(Oh,H+U*$*.279,1.88,-1.951,.05,.02),g(vn,H+U*$*.279,1.893,-1.951,.067,.01,.012,0,.598,0);m(vn,H,1.85,-1.988,.144,.089),m(el,H,1.891,-1.988,.11,.042),m(rr,H,1.917,-1.988,.078,.015),g(Wi,H,1.933,-1.988,.111,.022,.039,0,U*.44,0);for(let $ of[-1,1]){let ot=H+$*.343;g(vn,ot,.58,-1.682,.053,2.19,.044);for(let gt=0;gt<5;gt++)m(us,ot,-.39+.47*gt,-1.652,.019,.022,p)}y(sr,.041,[H+U*.292,1.851,-2.64],[H+U*.33,1.943,-2.976],[H+U*.379,1.615,-3.68],[H+U*.315,1.3,-4.13]);for(let $=0;$<3;$++){let ot=$*.071;y($===2?7950391:sr,.046,[U*(2.19+ot),-.497,.18],[U*(2.74+ot),-.488,.72+ot],[U*(3.17+ot),-.463,.24+ot],[U*(2.88+ot),-.475,-.73],[U*(2.92+ot),-.34,-1.9])}for(let $ of[-1,1]){S(2*U,-.528,$*1.41,1.94,1.35,!0);let ot=U*($>0?.96:2.18);b(rr,ot,2.55,-.434,.53,.187,.33),b(Wi,ot,2.55,-.326,.46,.04,.284),b(el,ot,2.579,-.298,.319,.017,.108),b(r,ot,2.722,-.394,.253,.036,.035)}}g(vn,0,3.25,-4.12,6,.47,.47),g(Wi,0,3.15,-3.84,5.62,.09,.12);for(let U=-2;U<=2;U++)g(rr,U*.88,2.97,-4.02,.839,.16,.43),g(U===0?r:s,U*.88,2.91,-3.8,.701,.052,.04),S(U*.88,2.91,-3.758,1.26,.61);for(let[U,W]of d){let H=new ve;H.setAttribute("position",new qt(W.p,3)),H.setAttribute("normal",new qt(W.n,3)),W.c.length&&H.setAttribute("color",new qt(W.c,3)),H.setIndex(W.i),i.add(new pe(H,U))}let C=new Re({map:nl(128,U=>Us(U,512,512,512,512,"#ffffffbd","#ffffff52","#ffffff1a","#ffffff08","#ffffff00")),color:5494271,transparent:!0,blending:Wa,depthWrite:!1}),I=new yn(new Fe,C,M.length);M.forEach(({x:U,y:W,z:H,w:$,h:ot,flat:gt},K)=>{l.position.set(U,W,H),l.scale.set($,ot,1),l.rotation.set(gt?-p:0,0,0),l.updateMatrix(),I.setMatrixAt(K,l.matrix)}),i.add(I);let O=new ve,F=[];for(let U=0;U<68;U++)F.push(e()*8-4,e()*4-.4,-1.74-e()*2.4);O.setAttribute("position",new qt(F,3));let B=new Aa(O,new Co({color:10151935,size:1.7,sizeAttenuation:!1,opacity:.48,transparent:!0,depthWrite:!1}));i.add(B);let k=new Re({color:7863551}),D=new yn(new Ge(1,1,1),k,16),V=[];for(let U of[-1,1])for(let W=0;W<8;W++)V.push(U*(2.933+.05*W));D.frustumCulled=!1,i.add(D);let P=new Gt;return(U,W,H)=>{let $=U||0,ot=(tl($*(H?6:2.4))+1)*.5;P.set(H?16719946:[5827327,4915167,16742597][W]||5827327),s.color.copy(P).multiplyScalar(.8+ot*.2),r.color.set(H?16736309:16757296),C.color.copy(P),C.opacity=(H?.63:.41)+ot*(H?.37:.08),w.rotation.y=-$*(H?1.24:.43),B.position.set(.12*Ou($*.62),.22*tl($*.87),0),B.material.color.copy(P),k.color.copy(P).multiplyScalar(.58);for(let gt=0;gt<16;gt++){let K=gt%8,ct=.02+.118*(.5+.5*tl((4.8+K*.192)*$+gt*2.41));l.position.set(V[gt],1.21+ct*.5,-1.657),l.scale.set(.029,ct,.017),l.rotation.set(0,0,0),l.updateMatrix(),D.setMatrixAt(gt,l.matrix)}D.instanceMatrix.needsUpdate=!0}}var{cos:sl,sin:Bn,PI:al}=Math,rl=2*al,fn=al/2,ol=[-1,1],se=1117987,D3=2169137,_n=4471123,ds=10921917,Z0=16772557,Gu=15308310,U3=16763941;var Hu=16776414,Bh=[1833727,5766399],zu=[U3,1367549],Ns=[16720969,1179587],Vu=[10686790,1207188],N3=[5705824,1065584],zh=[16739433,9109482],il=[7403775,4216180],Ho=[16734245,6483455];function F3(n){let t=[],e=[],i=[],s=[],r=[],o=new z,a=new z,c=new ee,l=new Gt,f=new Gt,h=new oe;function u(_,b,w,T,E,M=0,S=0){let C=h;h=C.clone().multiply(new oe().makeRotationFromEuler(new Ye(M,T,S,"YXZ")).setPosition(_,b,w)),E(),h=C}function d(_,b,w,T,E,M=0,S=0,C=0,I=0){let O=new oe().makeRotationFromEuler(new Ye(S,C,I,"YXZ")).setPosition(w,T,E).premultiply(h);c.getNormalMatrix(O);let{position:F,normal:B}=_.attributes,k=_.index;l.set(Array.isArray(b)?b[0]:b),f.set(Array.isArray(b)?b[1]:b);for(let D=0,V=k?k.count:F.count;D<V;D++){let P=k?k.getX(D):D;o.fromBufferAttribute(F,P).applyMatrix4(O),a.fromBufferAttribute(B,P).applyMatrix3(c).normalize(),t.push(o.x,o.y,o.z),r.push(a.x,a.y,a.z),e.push(l.r,l.g,l.b),i.push(f.r,f.g,f.b),s.push(M)}_.dispose()}function x(_,b,w,T,E,M,S,C=0,I=0,O=0,F=0){d(new Ge(E,M,S),_,b,w,T,C,I,O,F)}function g(_,b,w,T,E,M,S=E,C=0,I=0,O=0,F=12){d(new Cn(S,E,M,F),_,b,w,T,C,I,0,O)}function m(_,b,w,T,E,M,S=0,C=rl,I=fn,O=0,F=0){d(new gi(E,M,6,Math.max(5,Math.ceil(24*C/rl)),C),_,b,w,T,S,I,O,F)}function p(_,b,w,T,E,M,S,C=.1,I=0){let O=E*.5,F=S*.5;C=Math.min(C,.43*E,.43*S,M*.48);let B=new Bi;B.moveTo(-O+1.3*C,-F+.4*C);for(let[D,V]of[[O-1.3*C,-F+.4*C],[O-.4*C,-F+1.3*C],[O-.4*C,F-1.3*C],[O-1.3*C,F-.4*C],[-O+1.3*C,F-.4*C],[-O+.4*C,F-1.3*C],[-O+.4*C,-F+1.3*C]])B.lineTo(D,V);B.closePath();let k=new ls(B,{depth:M-.8*C,bevelSegments:1,bevelThickness:.4*C,bevelSize:.4*C});d(k,_,b,w-M*.5+.4*C,T,I,-fn)}function y(_,b,w=0){for(let T=0;T<_;T++)u(0,0,0,-T*rl/_-w,()=>b(T))}n({box:x,cyl:g,ring:m,shell:p,repeat:y,group:u,add:d});let v=new ve;for(let[_,b,w]of[["position",t,3],["normal",r,3],["color",e,3],["alternate",i,3],["lamp",s,1]])v.setAttribute(_,new qt(b,w));return v.computeBoundingSphere(),v}function k3(n){let t=new Pr({vertexColors:!0,shininess:25,specular:6445940}),e={value:0},i={value:1},s={value:1};t.onBeforeCompile=o=>{o.uniforms.machineMode=e,o.uniforms.machineGlow=i,o.uniforms.machineFade=s,o.vertexShader=`attribute vec3 alternate;attribute float lamp;uniform float machineMode;varying float vLight;
`+o.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 vColor.rgb=mix(color.rgb,alternate,machineMode);vLight=lamp;`),o.fragmentShader=`varying float vLight;uniform float machineGlow;uniform float machineFade;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
     if(machineFade<1. && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005839))))>machineFade)discard; float edge=abs(dot(normal,normalize(vViewPosition)));
     outgoingLight *= .54+.46*smoothstep(.04,.35,edge);
     outgoingLight += diffuseColor.rgb*vLight*machineGlow;
     #include <opaque_fragment>`)};let r=new pe(n,t);return r.userData.fade=s,r.userData.state=(o,a)=>{e.value=o?1:0,i.value=a},r}function O3({add:n,group:t,cyl:e,ring:i,repeat:s,box:r}){n(new cs(.97,2),se,0,0,0),i(Bh,0,0,0,.99,.077,1.55);for(let o of ol)i(_n,0,o*.16,0,.96,.075),i(ds,0,o*.23,0,.925,.034);s(8,o=>{t(.8,.47,0,0,()=>{r(se,0,0,0,.22,.61,.61),r(o%2?zu:Gu,.12,.018,0,.066,.52,.53,.1);for(let a of[-.18,.18])r(_n,.159,.012,a,.022,.35,.064);e(se,.156,.02,0,.129,.09,.137,0,0,-fn,6),e(o%2?Z0:ds,.23,.02,0,.114,.16,.052,0,0,-fn,6)},0,.54),t(.74,-.51,0,0,()=>{r(_n,0,0,0,.2,.54,.54),r(o%2?ds:zu,.1,0,0,.08,.36,.47)},0,-.61)}),e(se,0,.77,0,.84,.2,.77),i(zu,0,.87,0,.749,.067,.15),e(538710,0,.878,0,.68,.076,.65),i(Bh,0,.92,0,.632,.028,1.3),i(Bh,0,.965,.08,.33,.12,.67,al);for(let o of[-.33,.33])r(Bh,o,.965,-.067,.24,.16,.3,1),r(Hu,o,.968,-.35,.24,.164,.16,1);s(8,()=>r(Hu,.75,.943,0,.08,.029,.118,.14))}function B3({box:n,cyl:t,ring:e,shell:i,group:s}){i(se,-.05,.65,0,6.28,.63,2.15,.17),i(_n,-.03,.79,0,6.13,.45,2.27,.14),i(se,-1.14,1.08,0,4.17,.36,2.42,.11),i(N3,-1.2,1.31,0,3.94,.49,2.26,.15),i(se,1.96,1.31,0,2.26,1.23,2.34,.22),i(Vu,1.99,1.44,0,2.19,1.08,2.4,.18),i(se,1.76,2,0,1.71,.69,2.18,.16),i(3298182,1.79,2.06,0,1.41,.45,2.277,.12),n(4616600,2.592,2.064,0,.189,.86,1.94,.22,0,0,.73),n(9427711,2.657,2.176,0,.042,.091,1.944,.42,0,0,.73),n(se,2.693,2.1,0,.091,.862,.104,0,0,0,.73),i(se,1.58,2.45,0,1.5,.23,2.45,.115),i(Vu,1.54,2.57,0,1.36,.19,2.33,.088),i(Ns,1.61,2.68,0,.88,.055,1.72,.021,.22);for(let r=0;r<3;r++)n(se,1.41+r*.19,2.716,0,.115,.031,1.22);n(zh,2.27,2.47,0,.19,.13,2.02,1.3),i(se,2.86,1.47,0,.76,.71,2.15,.14),n(_n,3.237,1.45,0,.052,.55,1.22);for(let r=0;r<5;r++)n(se,3.278,1.255+r*.103,0,.05,.055,1.1);i(se,3.11,.83,0,.53,.68,2.65,.16),i(ds,3.21,.88,0,.38,.46,2.56,.12),n(Ns,3.407,.89,0,.037,.17,2.35,1.15),i(se,-3.12,1.24,0,.31,.61,2.45,.1);for(let r of ol){n(se,2.29,2.07,1.19*r,.089,.08,.48),n(7845852,1.66,2.06,1.146*r,.094,.386,.015,.13,0,0,.45),n(_n,1.168,2.06,1.154*r,.099,.47,.042),n(se,2.16,1.111,1.215*r,1.464,.157,.118),n(Gu,2.34,1.115,1.281*r,.954,.113,.033);for(let o=0;o<4;o++)n(se,2.022+o*.223,1.115,1.3*r,.101,.147,.028,0,0,0,-.52);n(ds,1.46,2.685,.953*r,.842,.081,.084),t(zh,1.112,2.706,r*.961,.137,.202,.089,.9,0,0,8),n(_n,-1.6,1.497,r*1.16,3.251,.13,.09);for(let o of[-2.578,-1.54,-.51])n(se,o,2.076,.821*r,.045,.034,.245);i(Ns,2.26,2,1.404*r,.23,.38,.18,.075),n(zh,3.213,1.55,r*.847,.084,.247,.439,1.8),n(Z0,3.277,1.55,r*.847,.054,.116,.3,.8),n(Ns,2.28,1.45,1.204*r,1.39,.22,.05,1),n(se,1.61,1.44,1.23*r,.33,.074,.05),n(Ns,-3.3,1.38,.92*r,.08,.21,.38,1.1),t(se,.55,1.77,r*.87,.21,1.56),t(ds,.55,2.39,r*.87,.169,.93),t(se,.55,2.861,r*.87,.123,.026),t(Ns,.55,2.58,r*.87,.179,.11,.179,1.2);for(let o of[-2.58,-1.39,2.24]){t(D3,o,.573,r*1.099,.573,.47,.573,0,fn,0,18),t(se,o,.573,r*1.329,.459,.07,.459,0,fn),t(_n,o,.573,r*1.382,.325,.089,.325,0,fn),t(ds,o,.573,r*1.438,.184,.042,.184,0,fn,0,6),t(Ns,o,.573,r*1.466,.116,.026,.116,.6,fn,0,6);for(let a=0;a<14;a++){let c=rl*a/14;n(3616324,o+.56*sl(c),.573+.56*Bn(c),r*1.11,.061,.12,.389,0,0,0,c)}}i(Vu,-1.76,1.19,r*1.115,2.82,.22,.43,.093),n(Ns,-1.89,1.21,r*1.343,2.29,.083,.039,1.25);for(let o of[-2.59,-1.56,-.53]){let a=.82*r;t(se,o,1.72,a,.329,.928,.329,0,0,fn),t(zh,o,1.72,a,.342,.55,.342,1.12,0,fn);for(let c of ol)t(_n,o+c*.326,1.72,a,.383,.13,.383,0,0,fn,10)}}i(se,-1.59,1.94,0,3.37,.31,1.19,.122);for(let r of[-2.5,-1.55,-.6])for(let o of ol)n(Ns,r,2.113,o*.222,.245,.06,.637,1.73,0,-o*.65)}function z3({ring:n,cyl:t,repeat:e,box:i,add:s}){t(se,0,.184,0,1.23,.34,1.11,0,0,0,16),t(_n,0,.369,0,1.098,.17,1,0,0,0,16),n(il,0,.247,0,1.133,.069,1.31),t(1131878,0,.57,0,.79,.47,.71),n(se,0,.789,0,.79,.153),n([1089535,4348520],0,.85,0,.793,.13,.38),n(il,0,.965,0,.78,.034,1.31),t(se,0,.82,0,.572,.23,.489),t([551883,3228506],0,.947,0,.479,.061,.452,.27),e(6,r=>{i(il,.21,.988,0,.39,.029,.076,1.3);for(let o of ol)i(il,.264,.989,o*.067,.135,.027,.042,1.18,0,-o*.88);if(i(se,.993,.43,0,.324,.21,.285),i([3774412,4411500],.993,.546,0,.292,.086,.249),t(ds,.986,.621,0,.081,.079,.067,0,0,0,6),i(_n,.621,.79,0,.38,.106,.15),r%2===1)for(let o of[-1,0,1]){let a=o===0?.77:.49;s(new La(.148,a,5),o===0?il:[3259903,4347510],.94,.4+a*.38,o*.26,.24,o*.28,0,-.45)}})}function V3({cyl:n,ring:t,box:e,repeat:i}){n(se,0,.154,0,1.43,.285,1.37,0,0,0,24),n(_n,0,.348,0,1.33,.169,1.31,0,0,0,24),t(Ho,0,.319,0,1.353,.05,1.05),n(se,0,.61,0,.994,.49,.876),i(12,s=>{e(se,1.136,.438,0,.32,.091,.379),e(s%2?Gu:_n,1.136,.49,0,.293,.076,.305),n(ds,1.19,.538,0,.052,.06,.042,0,0,0,6)}),i(3,()=>{n(se,1.067,.766,0,.42,1.01,.466,0,0,-fn),n([12202774,2513812],1.206,.766,0,.44,.597,.385,0,0,-fn);for(let s of[.981,1.24,1.482])n(s===1.24?Ho:_n,s,.766,0,.471,.112,.463,s===1.24?1:0,0,-fn);n(se,1.54,.766,0,.379,.08,.365,0,0,-fn),n(Ho,1.586,.766,0,.284,.04,.26,1.35,0,-fn),e(Ho,1.434,1.246,0,.276,.042,.167,1.16)}),n(_n,0,.889,0,.918,.36,.75,0,0,0,18),t(se,0,1.06,0,.678,.131),t(Ho,0,1.151,0,.681,.058,1.18),n(se,0,1.111,0,.609,.161,.564),n(Ho,0,1.186,0,.51,.084,.47,1.35,0,0,6),i(6,()=>e(se,.394,1.241,0,.239,.067,.107)),n(Hu,0,1.254,0,.246,.049,.232,.95,0,0,6)}function H3({cyl:n,box:t,ring:e,add:i,group:s,repeat:r}){let o=[1343148,5853812],a=[4652287,9731250],c=[10807039,9140387],l=[16095052,6901880];n(se,0,.14,0,1.34,.265,1.31,0,0,0,16),n(o,0,.33,0,1.24,.22,1.08,0,0,0,16),e(a,0,.262,0,1.233,.049,1.14),n(se,0,.394,0,1.012,.185,.92,0,0,0,16),r(8,h=>{s(1.005,.473,0,0,()=>{t(se,0,0,0,.541,.315,.414),t(h%2?c:o,0,.144,0,.462,.123,.352),t(_n,.1,.202,0,.207,.041,.228),n(ds,.102,.24,0,.068,.058,.059,0,0,0,6),t(a,.278,.025,0,.019,.098,.209,1.47)},0,-.36)}),n(_n,0,.628,0,.765,.278,.664),n(se,0,1.101,0,.429,1.04,.429,0,0,0,18);let f=[];for(let h=0;h<=81;h++){let u=h*rl/18;f.push(new z(.504*sl(u),.69+h*.011,.504*Bn(u)))}i(new zi(new Ti(f),81,.083,5,!1),l,0,0,0,.13);for(let h of[.653,1.622])e(c,0,h,0,.541,.102),e(a,0,h+.08,0,.56,.052,.96);r(4,()=>{n(se,.837,.943,0,.117,1.034,.115,0,0,0,7),n(c,.837,1.321,0,.133,.269,.127,0,0,0,7),n(a,.837,1.584,0,.091,.303,.019,1.5,0,0,7)},al/4),n(se,0,1.73,0,.644,.249,.745,0,0,0,16),e(o,0,1.823,0,.656,.162),e(a,0,1.79,0,.791,.041,1.21),e(c,0,1.886,0,.673,.095),e(se,0,1.95,0,.479,.086),n(a,0,2.052,0,.34,.415,.279,.82,0,0,10),i(new cs(.332,2),a,0,2.103,0,1.61),r(4,()=>{t(se,.652,1.984,0,.33,.089,.161),t(a,.677,2.048,0,.208,.044,.09,1.2)})}function G3(){let n=new Fe(1,1).rotateX(-fn),t=new Uint8Array(4096*4);for(let s=0;s<4096;s++){let r=Math.hypot(s%64-31.5,Math.floor(s/64)-31.5);t.set([255,255,255,Math.round(199*Ih.smoothstep(32-r,0,16))],s*4)}let e=new Ao(t,64,64);e.magFilter=pi,e.needsUpdate=!0;let i=new Re({color:1050397,transparent:!0,map:e,depthWrite:!1});return(s,r,o)=>{let a=new pe(n,i);a.position.set(.12,.037,.084),a.scale.set(r,1,o),a.renderOrder=-1,s.add(a)}}function Y0(n){let t=G3();function e(l,f,h,u,d){let x=F3(f);return Array.from({length:h},()=>{let g=new Pe,m=k3(x);return g.name=l,g.visible=!1,g.add(m),t(g,u,d),n.add(g),{root:g,mesh:m,state:m.userData.state}})}let i=e("Magnetic pinball",O3,5,3.2,3.2),[s]=e("Relay truck",B3,1,9.15,4.31),r=e("Quench valve",z3,4,3.33,3.33),[o]=e("Fire manifold",V3,1,4.24,4.24),a=e("Storm collector",H3,4,3.85,3.85),c=[...i,s,...r,o,...a];return l=>{for(let u of c)u.root.visible=!1;let f=l?.field,h=l?.t||0;if(!(!f||l.grace>0||f.kind!==l.wave&&l.wave!=null)){if(f.kind===0)for(let[u,d]of f.orbs.entries()){if(d.cool>0)continue;let{root:x,mesh:g,state:m}=i[u],p=d.life>0;x.visible=!0,x.position.set(d.x,0,d.y),g.position.y=1.08+.062*Bn(h*3.9+u),g.rotation.set(p?-.42*Bn(h*15):.29,p?h*11:.26*Bn(h*2+u),p?.38*sl(h*15):.07*sl(h*3.4+u),"YXZ"),m(p,p?1.29+.4*Bn(h*32):.65+.27*Bn(h*5))}else if(f.kind===1){let u=f.truck;if(u.phase!=="run")return;s.root.visible=!0,s.root.position.set(u.x,0,u.y),s.mesh.rotation.set(.018*Bn(h*27),u.dir<0?al:0,-.016*sl(h*35)),s.mesh.position.y=.024+.019*Bn(h*49),s.state(u.ally,1+.42*Bn(h*19))}else if(f.kind===3)for(let u=0;u<f.rods.length;u++){let d=f.rods[u],{root:x,mesh:g,state:m}=a[u],p=d.cool>0;x.visible=!0,x.position.set(d.x,0,d.y),g.scale.y=p?.64:1,m(p,p?0:1.12+.32*Bn(8*h+u)+.21*Bn(19*h+u))}else if(f.kind===2){for(let[u,d]of f.valves.entries()){let{root:x,mesh:g,state:m}=r[u];x.visible=!0,x.position.set(d.x,0,d.y),g.rotation.y=d.cool>0?0:.19*Bn(h*4),g.scale.y=d.cool>0?.61:1,m(d.cool>0,d.cool>0?0:.82+.3*Bn(5*h+u))}o.root.visible=!0,o.mesh.rotation.y=-f.angle,o.state(f.chill>0,f.chill>0?.58:(f.active?1.53:.66)+.3*Bn(13*h))}if(l.p)for(let u=0;u<c.length;u++){let d=c[u];if(!d.root.visible)continue;let x=(d.root.position.x-l.p.x)*(d===s?.47:1),g=d.root.position.z-l.p.y-.48;d.mesh.userData.fade.value=.21+.79*Ih.smoothstep(x*x+g*g,.6,6.4)}}}}var{min:fl,max:ll,cos:Fs,sin:un,abs:hl,PI:ps,atan2:J0,hypot:_S}=Math,Vh=ps*2,bn=un(55*ps/180),W3=Fs(55*ps/180),Wr="#65fff5",K0="#ff385a",Wu=n=>fl(1,ll(0,n)),cl=[-1,1],X3=[.54,.36],q3=["#ff3228","#ffa42a","#fff9ad"],$3=[.68,.86,.98];function jn(n,t,e){n.strokeStyle=t,n.lineWidth=e,n.stroke()}function or(n,t,e,i,s,r,o,a=Vh){n.beginPath(),n.ellipse(t,e,i,s,0,-ps*.5,a-ps*.5),jn(n,r,o)}function Q0(n,t,e,i,s,r,o){return t>-i*o&&t<s+i*o&&e>-i*o&&e<r+i*o}function Xu(n,t,e,i,s,r,o){if(t.cool>0)return;let[a,c]=i(t.x,t.y,.05);if(Q0(n,a,c,s,r,o,5))if(t.life>0){let l=J0(t.vy*bn,t.vx);n.save(),n.translate(a,c-s*.68),n.rotate(l);let f=n.createLinearGradient(-4*s,0,0,0);f.addColorStop(0,"#46fffd00"),f.addColorStop(1,"#4efaffec"),n.fillStyle=f;for(let h=-2;h<=2;h++){let u=(3.1+.62*Fs(h*5+e.t*20))*s;n.fillRect(-u,s*h*.36,u-s*.92,s*.1)}n.restore();for(let h=0;h<2;h++){let u=1-(e.t*2.3+h*.5)%1;n.globalAlpha=.52*(1-u),or(n,a,c,(1.24+u*3.4)*s,(1.24+u*3.4)*s*bn,Wr,.057*s)}n.globalAlpha=1}else{let l=s*(1.55+.09*un(e.t*6));or(n,a,c,l,l*bn,"#0f2b47",s*.135),or(n,a,c,l,l*bn,Wr,s*.07),n.save(),n.translate(a,c),n.scale(s,s*bn),n.rotate(e.t*.78);for(let f=0;f<4;f++)n.rotate(ps/2),n.beginPath(),n.moveTo(1.54,0),n.lineTo(1.96,-.21),n.lineTo(1.96,.21),n.closePath(),n.fillStyle="#8fffff",n.fill();n.restore()}}function qu(n,t,e,i,s,r,o){let a=1/0,c;for(let x of e){if(x.cool>0||x.life>0)continue;let g=(x.x-t.p.x)**2+(x.y-t.p.y)**2;g<a&&(a=g,c=x)}if(!c)return;let[l,f]=i(c.x,c.y,.75);if(l>0&&l<r&&f>0&&f<o)return;let h=l-r*.5,u=f-o*.5,d=fl(.446*r/hl(h),.347*o/hl(u));n.save(),n.translate(r*.5+d*h,o*.5+d*u),n.rotate(J0(u,h)),n.scale(s,s),n.beginPath(),n.moveTo(.47,0),n.lineTo(-.14,-.32),n.lineTo(-.025,0),n.lineTo(-.14,.32),n.closePath(),jn(n,"#181337",.12),n.fillStyle=Wr,n.fill(),or(n,-.32,0,.119,.119,Wr,.074),n.restore()}function j0(n,t,e,i,s,r){let o=r?.56+.12*un(2*t):.19;for(let a=0;a<2;a++){n.beginPath();let c=a?.88:1.26;for(let l=0;l<(r?80:48);l++){let f=((l*.73177-t*c*o*.88+a*.13)%1+1)%1*i,h=(t*c+l*.618)%1*s;n.moveTo(f,h),n.lineTo(f-e*o*c,h+e*.49*c)}jn(n,r?a?"#ceafff39":"#9bd5ff56":a?"#b3ecff27":"#b3ecff48",ll(.72,e*(a?.019:.032)))}}function Z3(n,t,e,i,s,r){let o=t.field.truck,[a,c]=e(o.x,o.y,.05),l=o.dir;if(o.phase==="alert"||o.phase==="run"){let f=o.phase==="alert",h=ll(0,Nt-l*o.x),u=(o.ally?3.7:2.15)*bn,d=f?.45+un(t.t*18)*.16:.34,x=o.ally?Wr:K0;n.save(),n.translate(a,c),n.scale(l*i,i),n.fillStyle=x,n.globalAlpha=d*.47,n.fillRect(0,-u,h,2*u),n.globalAlpha=f?.94:.45;for(let g of cl)n.fillRect(0,g*u,h,.06);if(!o.ally){n.save(),n.globalAlpha=.65,n.setLineDash([.55,.3]),n.beginPath();for(let g of cl)n.moveTo(0,g*3.18*bn),n.lineTo(h,g*3.18*bn);jn(n,"#70fff1",.06),n.restore()}n.globalAlpha=d+.08,n.beginPath();for(let g=t.t*7%1.95;g<h-.6;g+=1.95)n.moveTo(g,-.62),n.lineTo(g+.6,0),n.lineTo(g,.62);if(jn(n,o.ally?Wr:"#ff8588",.13),!f){let g=n.createLinearGradient(-7,0,-2.5,0);g.addColorStop(0,x+"00"),g.addColorStop(1,x+"d4"),n.globalAlpha=.84,n.fillStyle=g;for(let m of cl)n.fillRect(-7,m*.82-.21,4.26,.108)}if(n.restore(),f||o.x*l<0&&hl(o.x-t.p.x)>13&&!o.ally&&l*(t.p.x-o.x)>0){let g=fl(r*.81,ll(r*.18,c)),m=l>0?i*2.48:s-i*2.48,p=f?ll(0,o.timer).toFixed(1):"来袭";n.fillStyle="#900a35",n.fillRect(m-2.21*i,g-.47*i,4.42*i,.94*i),n.font="900 "+i*.5+"px Noto,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#fff9da",n.fillText((l>0?"重卡  》":"《  重卡")+" "+p,m,g)}}j0(n,t.t,i,s,r,!1)}function Y3(n,t,e,i,s,r){let o=t.field,[a,c]=e(0,0,.54),l=o.chill>0;for(let f of o.valves)Xu(n,f,t,e,i,s,r);qu(n,t,o.valves,e,i,s,r),n.save(),n.translate(a,c),n.scale(i,i*bn);for(let f=0;f<3;f++){let h=o.angle+f*Vh/3,u=fl(28.5,Nt/hl(Fs(h)),Et/hl(un(h)));if(n.save(),n.rotate(h),o.active){n.globalAlpha=.22,n.fillStyle="#ff3214",n.fillRect(1.1,-.68,u-1.1,1.36);for(let d=0;d<3;d++){n.fillStyle=q3[d],n.globalAlpha=$3[d],n.beginPath();for(let x of cl)for(let g=0;g<=54;g++){let m=1.36+(u-1.36)*(x>0?54-g:g)/54,p=(.44-.17*d)*(.93+.21*un(m*3.3-t.t*23)+.14*Fs(m*9+t.t*14));n.lineTo(m,x*p)}n.closePath(),n.fill()}for(let d=0;d<19;d++){let x=(t.t*1.1+d*.147)%1;n.fillStyle=d%2?"#ffce35":"#ff7023",n.fillRect(1.25+x*(u-1.3),un(d*5.1)*x*.95,.24,.061)}}else if(n.setLineDash(X3),n.lineDashOffset=-t.t*2,n.beginPath(),n.moveTo(1.4,0),n.lineTo(u,0),jn(n,l?"#97ffff6b":"#ff6466",l?.068:.092),!l){let d=Wu(o.pulse/2.15);n.fillStyle="#ff3f452a",n.fillRect(1.38,-.45,u-1.38,.9),n.fillStyle="#ffbc67",n.globalAlpha=.24+.64*d;for(let x of cl)n.fillRect(1.38,x*.46,(u-1.38)*d,.05)}n.restore()}if(n.restore(),l){for(let f of t.mobs)if(f.iced>t.t){let[h,u]=e(f.x,f.y,.55),d=f.r*i*1.17;n.beginPath();for(let x=0;x<6;x++)n.lineTo(h+d*Fs(x*ps/3),u+d*un(x*ps/3));n.closePath(),n.fillStyle="#83f1ff80",n.fill(),jn(n,"#c4ffff",1.6)}}}function J3(n,t,e,i,s,r,o,a){n.save(),n.translate(t,e),n.scale(i,i),n.lineCap="round",n.lineJoin="round";let c=0,l=0,f=0;n.beginPath(),n.moveTo(0,0);for(let h=1;h<=20;h++){let u=s+h*43.63,d=un(u*3.35),x=un(u*.813);c+=.18*d,l+=.21*x,f+=a*.05;let g=c+.4*un(u*1.7),m=l*bn-f*W3+.26*un(3.64*u);n.lineTo(g,m),h%4===2&&(n.moveTo(g,m),n.lineTo(g+.6*d,m+.47),n.lineTo(g+1.3*d,m+.36),n.lineTo(g+1.65*d,m+1.14),n.moveTo(g,m))}n.globalAlpha=.18*r,jn(n,o,.49),n.globalAlpha=.71*r,jn(n,o,.204),n.globalAlpha=r,jn(n,"#fffaff",.072),n.restore()}function K3(n,t,e,i,s,r){let o=t.field,a=t.t;j0(n,a,i,s,r,!0);for(let c of o.rods){if(c.cool>0)continue;let[l,f]=e(c.x,c.y,2.11);if(!Q0(n,l,f,i,s,r,4))continue;Xu(n,c,t,e,i,s,r);let h=Math.floor(a*12)+c.x*2+c.y;n.save(),n.translate(l,f),n.scale(i,i),n.beginPath();for(let u=0;u<3;u++){let d=u*Vh/3+h*1.8;n.moveTo(.21*Fs(d),.21*un(d));for(let x=1;x<=5;x++){let g=.22+.215*x,m=d+.225*un(h+x*29+u);n.lineTo(g*Fs(m),g*bn*un(m)+x*.116)}}n.lineJoin="round",jn(n,"#2cefff62",.112),jn(n,"#c5ffff",.036),n.restore()}qu(n,t,o.rods,e,i,s,r);for(let c of o.bolts){let[l,f]=e(c.x,c.y,.05),h=(c.ally?4.8:3.2)*i,u=c.ally?Wr:K0;if(!(l<-h||l>s+h||f<-h||f>r+h+i*23))if(c.t>0){let d=Wu(1-c.t/1.4);or(n,l,f,h,h*bn,"#130d3699",i*.164),n.fillStyle=c.ally?"#54fffa1e":"#ee0a452d",n.fill(),or(n,l,f,h,h*bn,u,i*.081),or(n,l,f,h*.944,h*bn*.944,c.ally?"#b4fff9":"#ffe6be",i*.073,d*Vh),n.save(),n.translate(l,f),n.scale(h,h*bn),n.globalAlpha=.4+.52*d;for(let x=0;x<8;x++){n.rotate(ps/4);let g=.74+.19*d;n.beginPath(),n.moveTo(g,0),n.lineTo(g-.073,-.045),n.lineTo(g-.073,.045),n.closePath(),n.fillStyle=u,n.fill()}n.restore(),n.save(),n.translate(l,f),n.scale(i,i),n.beginPath(),n.moveTo(-.056,-.69),n.lineTo(.49,-.69),n.lineTo(.11,-.14),n.lineTo(.45,-.14),n.lineTo(-.36,.65),n.lineTo(-.11,.092),n.lineTo(-.48,.092),n.closePath(),jn(n,"#1d092d",.143),n.fillStyle=c.ally?"#96ffff":"#ffbb83",n.fill(),n.restore()}else{let d=Wu(1+c.t/.38),x=1-d;if(!d)continue;n.save(),n.globalAlpha=.78*d,or(n,l,f,h*(.22+x),h*bn*(.22+x),u,.168*i*d),n.globalAlpha=.27*d,n.fillStyle=u,n.fill();let g=Math.floor(a*16)+c.x+c.y*11.2;n.beginPath();for(let m=0;m<15;m++){let p=m*2.4+c.x,y=h*(.16+x)*(.56+.39*un(m*3.7)),v=Fs(p),_=un(p)*bn,b=un(x*ps)*i*(1.7+.62*Fs(m*5));n.moveTo(l+v*y,f+_*y-b),n.lineTo(l+v*y*.85,f+_*y*.85-b+.17*i)}n.globalAlpha=d,jn(n,c.ally?"#92ffff":"#fff5b2",.063*i),n.restore(),J3(n,l,f,i,g,fl(1,d*1.62),u,40)}}}function t1(n,t,e,i,s,r){let o=t.field;if(!(!o||o.kind!==t.wave||t.grace>0)){if(n.save(),o.kind===0){for(let a of o.orbs)Xu(n,a,t,e,i,s,r);qu(n,t,o.orbs,e,i,s,r)}else o.kind===1?Z3(n,t,e,i,s,r):o.kind===2?Y3(n,t,e,i,s,r):o.kind===3&&K3(n,t,e,i,s,r);n.restore()}}var{sin:Zu,cos:n1,max:i1,min:$u,PI:Q3}=Math,e1=[5387105,3546179,16761124,15818273,5434623,16727150];function s1(n){let e=new Ir({roughness:.43,metalness:.22}),i=new yn(new Ge(1,.5,.8),e,45);i.frustumCulled=!1,n.add(i);let s=new He;for(let r=0;r<45;r++)i.setColorAt(r,new Gt(e1[r%e1.length]));return r=>{let o=r.smash,a=o?r.age-o.time:9;if(i.visible=a<1.45,!!i.visible){for(let c=0;c<45;c++){let l=c*2.4,f=2.4+c%7*1.2,h=4+c%10,u=.6+f*a*(1-.32*a),d=1.3+h*a-14*a*a,x=(.18+.075*(c%6))*ie(3.3*(1.43-a),0,1);s.position.set(o.x+n1(l)*u,i1(.15,d,-d*.16-5*a*a),o.y+Zu(l)*u),s.rotation.set(a*(c%9+1),l+a*6,a*8),s.scale.setScalar(x),s.updateMatrix(),i.setMatrixAt(c,s.matrix)}i.instanceMatrix.needsUpdate=!0}}}function r1(n,t,e,i){if(!t.smash||t.mode!=="won")return;let s=t.age-t.smash.time;if(s<.24)return;n.save(),n.translate(e*.5,i*.48);let r=$u(e/1300,i/760)*$u(1.33,1+i1(0,.5-s)*2)*$u(1,(s-.24)*20);n.scale(r,r),n.rotate(-.098),n.transform(1,0,-.18,1,0,0),n.beginPath();for(let o=0;o<32;o++){let a=o*Q3/16,c=(o%2?.65:1)*(1+Zu(o*5)*.19);n.lineTo(n1(a)*366*c,Zu(a)*180*c)}n.closePath(),n.lineJoin="round",n.lineWidth=14,n.strokeStyle="#110922",n.stroke(),n.fillStyle="#ff2953",n.fill(),n.font="900 215px Barlow,sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=24,n.strokeText("K.O.!",-5,0),n.fillStyle="#f47c21",n.fillText("K.O.!",-5,8),n.fillStyle="#ffeb37",n.fillText("K.O.!",-5,-2),n.fillStyle="#130922",n.fillRect(-148,85,296,58),n.font="900 33px Noto,sans-serif",n.fillStyle="#fffadc",n.fillText(Hs[t.wave]+"  击破",0,111),n.restore()}var{PI:c1,sin:ms,cos:Go,pow:j3,abs:Ku,min:t_,max:e_}=Math,ti=1050910,ul=591381,gs=2366518,Xr=4470360,o1=7427958,ar=2*c1,Yu=[-1,1],a1=(n,t)=>Math.sign(n)*j3(Ku(n),t);function Ju(n,t=0,e=0,i=0){let s=new Pe;return s.position.set(t,e,i),n.add(s),s}function l1(n,t=24){return new Rr(n.map(([e,i])=>new St(e,i))).getPoints(t).map(e=>[e.x,e.y])}function qr(n,t,e,i,s=36,r=!0){let o=[],a=[],c=[];for(let f=0;f<n.length;f++){let h=new Gt(i[f]??i.at(-1));for(let u=0;u<s;u++){let d=t(n[f],u/(r?s:s-1));if(o.push(...d),c.push(h.r,h.g,h.b),f<n.length-1&&(r||u<s-1)){let x=f*s+u,g=f*s+(u+1)%s;a.push(x,x+s,g,g,x+s,g+s)}}}let l=new ve;l.setAttribute("position",new qt(o,3)),l.setAttribute("color",new qt(c,3)),l.setIndex(a),l.computeVertexNormals(),e.shape(l,16777215)}function dl(n,t,e,i,s){let r=s||e.reduce(([o,a],[c,l])=>[o+c/e.length,a+l/e.length],[0,0]);for(let o=0;o<e.length;o++)n.tri(t,i(r),i(e[o]),i(e[(o+1)%e.length]))}function h1(n,t,e,i,s){let r=Ju(n,-.145,1.705),o=Ju(r),a=i(o,t),c=i(o,t),l=([T,E,M,S=0],C)=>[S+E*a1(Go(ar*C),.73),T,M*a1(ms(ar*C),.73)];qr([[-.515,.13,.19],[-.493,.272,.351],[-.44,.361,.517],[-.342,.421,.647],[-.22,.462,.717],[-.093,.478,.739],[.046,.48,.735],[.174,.471,.71],[.294,.443,.674],[.378,.414,.603],[.453,.354,.52],[.525,.236,.368],[.554,.134,.204],[.569,.001,.001]],l,a,[ti,ti,gs,gs,2695223,2432310,gs,1577767,ti,gs,gs,3549514,Xr,Xr],44);for(let T of Yu){qr([[.186,-.074,.45,.194,.259],[.326,-.068,.485,.205,.218],[.461,-.07,.515,.19,.184],[.622,-.095,.567,.131,.127],[.792,-.14,.624,.066,.068],[.834,-.168,.635,.027,.033],[.852,-.183,.641,.001,.001]],([k,D,V,P,U],W)=>[D+P*Go(W*ar),k,T*(V+U*ms(W*ar))],a,[gs,ti,ti,gs,3549259,Xr,o1],18),qr([[.34,.149,.49,.166,-.054],[.442,.141,.515,.134,-.042],[.578,.089,.556,.098,-.029],[.738,-.019,.603,.038,-.016],[.792,-.068,.622,.004,0]],([k,D,V,P,U],W)=>[D+U*(2*W-1)**2,k,T*(V+P*(2*W-1))],a,[7345993,13904216,16733292,16751752,16765068],12,!1);for(let k=0;k<3;k++){let D=(.497+.042*k)*T;a.tri(16757656,[.143,.456,D],[.148,.39,D+.047*T],[.112,.55+.038*ms(3*k+1),D+.066*T])}let S=(k,D,V)=>a.panel(k,"x",D,.048,V.map(([P,U])=>[P*T,U]));S(ti,.07,[[.56,.12],[.713,.116],[.84,.025],[.768,.005],[.864,-.09],[.782,-.105],[.814,-.205],[.632,-.314],[.47,-.21]]),S(gs,.106,[[.55,.111],[.684,.097],[.8,.04],[.713,.031],[.811,-.072],[.714,-.071],[.778,-.202],[.612,-.289],[.514,-.211]]),a.tri(Xr,[.136,.07,T*.686],[.136,.041,T*.804],[.136,.043,T*.702]),a.tri(Xr,[.136,.008,T*.735],[.136,-.073,T*.816],[.136,-.033,T*.694]);let C=([k,D],V)=>[.486-.365*k**3-.25*D*D+V,D,T*k],I=(k,D,V,P)=>dl(c,k,D,U=>C(U,V),P),O=k=>l1(k,32),F=O([[.033,.018],[.17,.092],[.371,.17],[.527,.211],[.577,.128],[.537,-.047],[.445,-.142],[.308,-.173],[.177,-.159],[.079,-.094],[.033,.018]]),B=O([[.066,.004],[.185,.057],[.359,.127],[.505,.168],[.535,.096],[.503,-.023],[.41,-.108],[.292,-.135],[.17,-.113],[.112,-.056],[.066,.004]]);I(ul,F,.004),I(s===1?1488639:16749322,B,.019),I(s===1?6552319:16769832,O([[.094,-.021],[.303,.06],[.5,.13],[.51,.045],[.437,-.064],[.319,-.117],[.186,-.093],[.094,-.021]]),.032),I(s===1?13762559:16775320,[[.171,-.074],[.32,-.096],[.44,-.04],[.4,-.091],[.307,-.125],[.24,-.119]],.043),I(ul,O([[.177,.058],[.313,.091],[.301,-.027],[.241,-.091],[.198,-.056],[.177,.058]]),.059),I(1182493,[[.008,.006],[.219,.117],[.533,.223],[.599,.212],[.491,.144],[.301,.096],[.094,.006]],.073),c.ball(16777215,.556,.022,T*.269,.012,.037,.032,10),c.ball(16777196,.548,-.04,T*.216,.008,.012,.013,8),c.ball(16777190,.457,.079,T*.47,.007,.029,.016,8);for(let k=-1;k<=1;k++){let D=.416+.04*(k+1),V=-.175-.029*k,P=C([D,V],.022),U=[.344+.016*k,V+.095*k,T*(.896+.073*Go(k*2))];a.tri(k===1?16770760:10783907,P,[P[0]+.006,V-.015,P[2]],U),a.ball(ti,P[0]-.01,V-.01,P[2],.015,.014,.017,8)}a.tri(10700393,C([.396,-.215],.014),C([.51,-.18],.014),C([.395,-.243],.014))}let h=i(o,t,0,-.154,0),u=(T,E,M)=>dl(h,T,E,([S,C])=>[M-(C+.13)**2*.65,C+.154,S]);u(ul,[[.014,-.154],[.195,-.175],[.15,-.292],[.073,-.352],[-.031,-.365],[-.15,-.32],[-.241,-.161],[-.09,-.19]],.497),u(10952262,[[.155,-.198],[.11,-.304],[.025,-.329],[-.086,-.31],[-.179,-.205]],.506),u(16733812,l1([[-.137,-.267],[-.065,-.244],[.073,-.245],[.121,-.27],[.032,-.334],[-.071,-.317],[-.137,-.267]],19),.52),u(16776169,[[-.214,-.171],[-.104,-.194],[-.153,-.278]],.525),u(16776169,[[.17,-.188],[.112,-.188],[.14,-.242]],.523);let d=h.end();dl(a,ul,[[-.087,-.079],[.075,-.079],[.008,-.171]],([T,E])=>[.523-(E+.13)**2*.65,E,T]),dl(a,16737660,[[-.067,-.082],[.052,-.082],[.006,-.141]],([T,E])=>[.534-(E+.13)**2*.65,E,T]),a.ball(16764073,.541,-.093,-.024,.006,.006,.012,6),qr([[.184,.476,.729],[.193,.505,.747],[.209,.51,.75],[.24,.497,.747],[.3,.484,.734],[.337,.479,.715],[.351,.484,.711],[.37,.445,.68]],l,a,[ul,ti,e.scarf,e.scarf,e.scarf,e.glint,e.glint,ti],48);for(let T=0;T<64;T++){let E=ar*(T+.12)/64,M=E+.037,S=(C,I)=>l([I,.514,.752],C/ar);a.tri(T%4===0?16772044:e.glint,S(E,.229),S(E,.237),S(M,.237),S(M,.229))}let g=(T,E,M)=>dl(a,T,E,([S,C])=>[.515-.416*Ku(S)**3+M,C,S]);g(ti,[[-.387,.217],[-.265,.208],[-.19,.346],[-.308,.359]],.004);for(let T=0;T<2;T++)g(16773828,[[-.365+.048*T,.228],[-.341+.048*T,.227],[-.276+.048*T,.34],[-.302+.048*T,.342]],.012);for(let T=0;T<3;T++){let E=(T-1)*.14,M=T===1?.694:.627,S=([C,I,O,F,B],k)=>[C+F*Go(ar*k),I,O+B*ms(ar*k)];qr([[.051,.493,E,.171,.125],[.022,.546,E,.132,.095],[-.019,.579,E+.024,.095,.062],[-.175,M,E+.112,.004,.003]],S,a,[gs,gs,Xr,o1],10)}a.ball(ti,-.342,.271,-.53,.169,.137,.146,12),a.ball(e.scarf,-.358,.284,-.54,.168,.125,.14,12),a.end();let m=c.end(),p=[];for(let T of Yu){let E=i(o,t,-.32,.23,-.511),M=(I,O)=>[I,.08*ms(-I*5)+.035-.092*I+O*.173,.062*ms(I*6)+.03*T],S=Array.from({length:17},(I,O)=>-1.19*O/16);qr(S,(I,O)=>M(I,O),E,S.map((I,O)=>O%6===3?e.glint:e.scarf),3,!1),qr(S,(I,O)=>M(I,O*.09+.99),E,[e.glint],2,!1),E.tri(e.scarf,M(-1.17,0),M(-1.36,-.07),M(-1.19,.68)),E.tri(e.scarf,M(-1.19,.3),M(-1.3,.98),M(-1.15,1));let C=E.end();C.scale.x=T<0?.77:1,p.push(C)}let y=Ju(n,.424,1.258,0),v=i(y,t);v.shape(new gi(.359,.044,7,30),ti,0,0,0,0,c1/2,-.67),v.tube(Xr,0,0,0,.112,.112,.084,"x");for(let T of Yu){v.box(ti,0,0,T*.179,.037,.051,.31),v.ball(ti,.004,.04,T*.349,.129,.111,.119,14);for(let E=-1;E<2;E++)v.ball(5326438,.086,.053,.345*T+E*.066,.058,.076,.047,10),v.tube(16772563,.133,.003,.345*T+E*.066,.021,.002,.078,.42,6)}v.end();let _=p.map(T=>{let E=T.geometry.attributes.position;return E.setUsage(Fo),{pos:E,rest:E.array.slice()}}),b=1;function w(T,E,M,S,C,I,O,F){let B=t_(1,Ku((T+.918)%3.42-1.71)*13),k=(S?.32:0)+(I>.45?.64:0)+F*.12;m.scale.y=.079+.921*B*e_(.21,1-k);let D=I>.45?.47:C?1.21:S?1.14:M?.9+.125*ms(T*3.6):.89+F*.17*ms(T*14);b+=(D-b)*(1-Math.exp(-18*E)),d.scale.y=b,d.position.x=(b-1)*-.021,d.rotation.x=O*.084,o.rotation.x+=O*.081+I*ms(T*33)*.091,t.emissive.setHex(C?464949:I>.4?3214092:0);for(let V=0;V<_.length;V++){let{pos:P,rest:U}=_[V],W=P.array;for(let H=0;H<U.length;H+=3){let $=-U[H];W[H+1]=U[H+1]+$*(.052*ms(13*T-6*$+V)+.019*Go(21*T-12*$)),W[H+2]=U[H+2]+$*(.044*Go(11*T-4.8*$+V)-O*.104)}P.needsUpdate=!0}}return{neck:r,head:o,lids:m,ties:p,rack:y,expression:w}}var pl=new z;function Ai(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;pl.copy(t),pl[i]=0,pl.normalize();let l=.5*o/(o+a),f=1-pl.angleTo(n)/c;return Math.sign(pl[e])===1?f*l:a/(o+a)+l+l*(1-f)}var Hh=class n extends Ge{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,f=new z(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,g=new z,m=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=f.x*Math.sign(c.x)+l.x*r,h[p+1]=f.y*Math.sign(c.y)+l.y*r,h[p+2]=f.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/x)){case 0:g.set(1,0,0),d[y+0]=Ai(g,l,"z","y",r,i),d[y+1]=1-Ai(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[y+0]=1-Ai(g,l,"z","y",r,i),d[y+1]=1-Ai(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[y+0]=1-Ai(g,l,"x","z",r,t),d[y+1]=Ai(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[y+0]=1-Ai(g,l,"x","z",r,t),d[y+1]=1-Ai(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[y+0]=1-Ai(g,l,"x","y",r,t),d[y+1]=1-Ai(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[y+0]=Ai(g,l,"x","y",r,t),d[y+1]=1-Ai(g,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var{PI:xl,cos:zn,sin:de,abs:ml,min:Gh,max:Qu,pow:LS,hypot:n_}=Math,$r=xl*2,Jt=1117218,dn=3551304,Ln=7366273,pn=13156815,gl=16776164,ei=[-1,1],lr=xl/2;function Wh(n,t=0,e=0,i=0){let s=new Pe;return s.position.set(t,e,i),n&&n.add(s),s}function xs(n,t,e=0,i=0,s=0){let r=[],o=[],a=[];function c(l,f,h=0,u=0,d=0,x=0,g=0,m=0){l.rotateX(x).rotateY(g).rotateZ(m).translate(h,u,d);let p=l.attributes.position,y=l.index,v=l.attributes.normal,_=l.attributes.color,b=new Gt(f);for(let w=0,T=y?y.count:p.count;w<T;w++){let E=y?y.getX(w):w;r.push(p.getX(E),p.getY(E),p.getZ(E)),_?o.push(_.getX(E),_.getY(E),_.getZ(E)):o.push(b.r,b.g,b.b),a.push(v.getX(E),v.getY(E),v.getZ(E))}l.dispose()}return{shape:c,rounded(l,f,h,u,d,x,g,m,p=0,y=0,v=0){c(new Hh(d,x,g,1,m),l,f,h,u,y,v,p)},box(l,f,h,u,d,x,g,m=0,p=0,y=0){c(new Ge(d,x,g),l,f,h,u,p,y,m)},ball(l,f,h,u,d,x,g,m=12){c(new za(1,m,m/2).scale(d,x,g),l,f,h,u)},tube(l,f,h,u,d,x,g,m="x",p=12){let y=typeof m=="number"?m:m==="x"?-lr:0;c(new Cn(d,x,g,p),l,f,h,u,m==="z"?lr:0,0,y)},panel(l,f,h,u,d){let x=new Bi(d.map(([m,p])=>new St(m,p))),g=new ls(x,{depth:u,bevelEnabled:!1});g.translate(0,0,(f==="x"?-h:h)-u/2),f==="x"&&g.rotateY(-lr),f==="y"&&g.rotateX(-lr),c(g,l)},tri(l,...f){let h=new Gt(l);for(let u=1;u<f.length-1;u++)for(let d of[f[0],f[u],f[u+1]])r.push(...d),o.push(h.r,h.g,h.b),a.push(0,0,0)},end(){let l=new ve;l.setAttribute("position",new qt(r,3)),l.setAttribute("color",new qt(o,3)),l.computeVertexNormals();let f=l.attributes.normal;for(let u=0;u<a.length;u+=3)(a[u]||a[u+1]||a[u+2])&&f.setXYZ(u/3,a[u],a[u+1],a[u+2]);let h=new pe(l,t);return h.position.set(e,i,s),n.add(h),r=o=null,h}}}function f1(n){let t=new Pr({side:Qn,vertexColors:!0,specular:n?1314596:4338765,shininess:n?16:33});return t.userData.reaction={value:new z},t.customProgramCacheKey=()=>n?"pilot":"chassis",t.onBeforeCompile=e=>{e.uniforms.finishState=t.userData.reaction,e.fragmentShader=`uniform vec3 finishState;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 incident = normalize(vViewPosition);
      float fresnel = 1.0 - abs(dot(normal,incident));
      float rim = smoothstep(.53,.93,fresnel);
      float topEdge= smoothstep(-.2,.74,normal.y-.42*normal.x);
      outgoingLight+=rim * (mix(vec3(.035,.023,.08),vec3(.38,.46,.73),topEdge)) * ${n?".27":".46"};
      ${n?"":`
        vec3 refDir=reflect(-incident,normal);
        float softbox=smoothstep(.74,.87,refDir.y) * (1.-smoothstep(.91,.97,refDir.y));
        outgoingLight+=softbox*(vec3(.09,.081,.08)+diffuseColor.rgb*.23);
        float satin=smoothstep(.66,.71,refDir.x)*(1.-smoothstep(.73,.78,refDir.x));
        outgoingLight+=vec3(.052,.066,.113)*satin;
        float coat=smoothstep(.08,.59,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
        float warmStrip=1.-smoothstep(.0,.055,abs(dot(refDir.xy,vec2(.67,-.48))-.47));
        outgoingLight+=warmStrip*vec3(.16,.086,.027)*(.19+coat);
        float emitter=smoothstep(.55,.91,diffuseColor.g)*smoothstep(.40,.86,diffuseColor.b);
        outgoingLight = mix(outgoingLight,outgoingLight*vec3(1.04,.73,.65),finishState.x*.49);
        outgoingLight += finishState.y*(rim*vec3(.02,.32,.51)+coat*vec3(.002,.059,.12));
        outgoingLight += emitter*(finishState.x*vec3(.91,.027,.004)+finishState.y*vec3(.17,.75,.89));
        outgoingLight += rim*finishState.z*vec3(.104,.041,.004);
      `}
      outgoingLight *= 1. - .43*smoothstep(.86,.975,fresnel);
      #include <opaque_fragment>`)},t}function u1(n,t,e,i,s){let r=xs(n,t,e,i);for(let o of ei){let a=(c,l,f,h,u=14)=>r.tube(h,0,0,o*l,c,c,f,"z",u);a(i*.932,.765,.532,Jt,24);for(let c=0;c<14;c++){let l=c*$r/14;for(let f of ei){let h=l+f*.029;r.box(2498354,zn(h)*i*.93,de(h)*i*.93,.765*o+f*.134,i*.145,i*.36,.25,h,f*.25)}r.box(4734551,zn(l)*i*.9,de(l)*i*.9,1.033*o,i*.155,i*.195,.022,l),c%2===0&&r.box(9668770,zn(l)*i*.793,de(l)*i*.793,1.054*o,i*.05,i*.061,.018,l)}a(i*.758,1.037,.025,dn,24),r.shape(new gi(i*.725,.019,5,24),pn,0,0,1.061*o),a(i*.639,1.058,.037,s.body),a(i*.509,1.084,.031,Jt),a(i*.361,1.102,.036,Ln,8),a(i*.232,1.129,.031,s.lamp,6);for(let c=0;c<6;c++){let l=c*$r/6;r.box(Ln,.421*i*zn(l),.421*i*de(l),1.111*o,i*.217,.029,.021,l),r.tube(pn,.585*i*zn(l),.585*i*de(l),o*1.087,.02,.02,.027,"z",6)}}return r.end()}function i_(n,t,e,i){let s=xs(n,t,1.002,.475),r=(o,a,c,l,f=16)=>s.tube(o,0,0,c,a,a,l,"z",f);r(Jt,.398,0,1.87,32);for(let o=-2;o<=2;o++){let a=o*.373;r(o%2?4734810:5655144,.405,a,.33,24);for(let c of ei)r(o%2===0?Ln:i===1?e.lamp:10852269,.409,a+c*.152,.019,24);for(let c=0;c<6;c++){let l=(c+(o%2?.5:0))*$r/6,f=(h,u,d,x,g)=>s.tube(h,x*zn(l),x*de(l),a,u,d,g,l-lr,7);f(Jt,.117,.128,.406,.057),f(Ln,.103,.116,.451,.032),i===1?f(6811135,.008,.092,.568,.236):i===2?f(pn,.083,.098,.527,.124):f(pn,.006,.105,.528,.182),i===2&&f(dn,.043,.067,.594,.023)}}for(let o of ei){r(Jt,.445,o*.933,.085),r(e.body,.392,o*.983,.044),r(dn,.313,o*1.011,.046,8),r(e.lamp,.149,o*1.05,.05,6),r(Jt,.084,o*1.084,.042,6);for(let a=0;a<8;a++){let c=(a+.5)*$r/8;s.tube(a%2?e.top:pn,.253*zn(c),.253*de(c),1.041*o,.029,.029,.046,"z",6),s.box(Ln,.211*zn(c),.211*de(c),1.048*o,.092,.026,.025,c)}}return s.end()}var s_=[{body:16737548,top:16761890,dark:12333353,scarf:16586548,glint:16736832,lamp:4653048},{body:1219327,top:3800063,dark:3747991,scarf:57066,glint:11534335,lamp:9633787},{body:16459369,top:16748213,dark:9310797,scarf:16728214,glint:16768236,lamp:16772149}];function d1(n,t,e,i){let s=xs(n,t);if(i==="scatter")for(let r=0;r<3;r++){let o=r*$r/3+lr,a=.138*de(o),c=.138*zn(o);s.tube(Jt,.584,a,c,.052,.057,.51),s.tube(Ln,.733,a,c,.054,.054,.17),s.tube(e.top,.822,a,c,.053,.053,.046),s.tube(Jt,.848,a,c,.037,.037,.017)}else if(i==="drill"){s.tube(dn,.791,0,0,.184,.174,.142,"x",8),s.tube(e.lamp,.873,0,0,.171,.173,.023,"x",8);for(let r=0;r<6;r++){let o=r*$r/6;s.tube(pn,.929,.141*de(o),.141*zn(o),.006,.065,.155,"x",5)}}else if(i==="gear")for(let r=0;r<4;r++)s.tube(r%2?e.lamp:dn,.37+.067*r,0,0,.149,.152,.046,"x",10);else if(i==="saw")for(let r of ei){s.tube(dn,0,0,r*1.102,.295,.3,.06,"z",18),s.shape(new gi(.244,.034,5,24),e.lamp,0,0,r*1.136),s.tube(Ln,0,0,r*1.141,.185,.192,.039,"z",8),s.tube(Jt,0,0,r*1.175,.109,.128,.04,"z",8),s.tube(e.lamp,0,0,r*1.204,.066,.079,.025,"z",8);for(let o=0;o<13;o++){let a=o*$r/13;s.panel(pn,"z",r*1.106,.052,[[.23,a-.11],[.398,a+.11],[.285,a+.18]].map(([c,l])=>[c*zn(l),c*de(l)]))}}else if(i==="charge")for(let r of ei){s.panel(Jt,"z",.608*r,.33,[[.68,1.112],[1.11,1.039],[1.374,1.058],[1.173,1.243],[.93,1.244]]),s.panel(e.top,"z",.608*r,.351,[[.781,1.124],[1.115,1.062],[1.31,1.064],[1.158,1.206],[.932,1.213]]);for(let o=0;o<3;o++)s.box(e.lamp,1.006+.058*o,1.247,.608*r,.033,.009,.244)}else if(i==="bomb"){s.rounded(Jt,-1.318,.967,0,.319,.48,1.006,.037);for(let r=-1;r<=1;r++){let o=r*.294;s.tube(16139823,-1.351,1.054,o,.123,.123,.342,"y",10),s.tube(dn,-1.351,1.227,o,.095,.125,.052,"y",10),s.tube(e.top,-1.351,1.271,o,.054,.071,.072,"y",8),s.tube(16728615,-1.351,1.319,o,.037,.044,.042,"y",8)}s.box(Ln,-1.499,1.081,0,.045,.063,.961)}else if(i==="collect"){s.rounded(dn,-1.194,1.129,0,.29,.14,.675,.038);for(let r of ei)s.tube(Jt,-1.211,1.274,.227*r,.093,.096,.208,"y",10),s.tube(5825791,-1.211,1.394,.227*r,.147,.153,.089,"y",10),s.tube(pn,-1.211,1.454,.227*r,.118,.127,.057,"y",10);s.shape(new gi(.227,.082,6,18,xl),16724549,-1.211,1.463,0,0,lr)}else if(i==="nitro")for(let r of ei)s.tube(dn,-1.358,.723,.766*r,.106,.161,.451,"x",10),s.tube(e.top,-1.481,.723,.766*r,.144,.152,.064,"x",10),s.tube(Jt,-1.6,.723,.766*r,.17,.17,.078,"x",10),s.tube(e.lamp,-1.642,.723,.766*r,.133,.133,.025,"x",10);else if(i==="flare")for(let r of ei){s.tube(Jt,-1.34,.396,r*.53,.137,.156,.443,"x",8);for(let o=0;o<3;o++)s.tube(o===1?16730405:Ln,-1.37-.072*o,.396,r*.53,.165,.165,.059,"x",8);s.tube(16755508,-1.617,.396,r*.53,.121,.043,.147,"x",8),s.tube(16733473,-1.723,.396,r*.53,.067,.001,.174,"x",8)}else if(i==="arc")for(let r of ei){s.tube(Jt,-.956,1.308,r*1.156,.076,.119,.528,"y",10);for(let o=0;o<6;o++)s.tube(o%2?6285567:Ln,-.956,1.38+.049*o,r*1.156,.118-o*.008,.128-o*.008,.032,"y",10);s.ball(gl,-.956,1.698,r*1.156,.076,.078,.078,10)}else if(i==="plate")for(let r of ei){s.rounded(Jt,-.09,.686,r*1.183,.794,.343,.123,.047,-.14),s.rounded(Ln,-.09,.695,r*1.221,.744,.296,.103,.039,-.14),s.rounded(e.body,-.09,.698,r*1.258,.628,.228,.054,.021,-.14);for(let o of[-1,0,1])s.box(Jt,-.086+o*.109,.697-.019*o,r*1.287,.058,.161,.016,-.51);for(let o of ei)s.tube(pn,-.09+o*.318,.698-o*.045,1.28*r,.032,.032,.024,"z",6)}return s.end()}function r_(n,t,e,i,s){let r=["charge","bomb","plate","flare","nitro","collect","arc","saw","gear","drill","scatter"],o=new Map,a=-1;return c=>{let l=0;for(let f=0;f<r.length;f++)c?.[r[f]]&&(l|=1<<f);if(l!==a){for(let f=0;f<r.length;f++){let h=r[f],u=!!(l&1<<f);if(u&&!o.has(h)){let x=f>=8?e.map(g=>d1(g.hub,i,s,h)):[d1(h==="saw"?t:n,i,s,h)];o.set(h,x)}let d=o.get(h);if(d)for(let x of d)x.visible=u}a=l}}}function o_(n){let t=new cs(1,0),e=new yn(t,new Re({color:2431288,transparent:!0,opacity:.58,depthWrite:!1}),10);e.frustumCulled=!1,n.add(e);let i=new oe;return(s,r,o)=>{if(e.visible=r>0,!!e.visible){for(let a=0;a<10;a++){let c=(s*1.28+a*.1)%1,l=(.057+.15*c)*r*de(c*xl);i.makeScale(l,l*.92,l),i.setPosition(-.91-(.39+o)*c,1.37+c*.91,(a%2?1:-1)*(.84+c*.29+.073*de(3*a+s))),e.setMatrixAt(a,i)}e.instanceMatrix.needsUpdate=!0}}}function p1(n=0){let t=s_[n],e=n===1,i=n===2,s=Wh(),r=Wh(s),o=f1(!1),a=xs(r,o),c=u1(s,o,.326,.368,t),l=u1(s,o,-.701,.469,t),f=i_(s,o,t,n),h=h1(r,f1(!0),t,xs,n),u=i?1.04:e?.887:1;a.rounded(Jt,-.18,.394,0,2.01,.384,1.65,.08),a.panel(t.dark,"z",0,1.52,[[-1.226,.43],[-1.18,.894],[.441,.842],[.729,.439]]),a.panel(t.body,"z",0,1.514,[[-1.191,.756],[-.99,1.064],[.474,1.064],[.883,.739]]),a.tube(Jt,-.155,1.024,0,.709,.693,.174,"y",12),a.tube(t.top,-.155,1.102,0,.689,.695,.067,"y",12),a.tube(dn,-.155,1.138,0,.612,.63,.071,"y",12),a.box(Jt,.506,1.015,0,.379,.285,.927,-.382),a.rounded(t.body,.525,1.047,0,.326,.269,.871,.031,-.382),a.box(Jt,.691,1.047,0,.047,.22,.715,-.382);for(let P of[-1,1])a.box(t.lamp,.716+.02*P,1.043+.051*P,0,.025,.051,.639,-.382);a.box(Jt,.579,1.184,0,.194,.024,.696,-.382);for(let P of[-1,1])a.box(t.lamp,.591+.044*P,1.195-.018*P,0,.053,.012,.598,-.382);a.box(Jt,-1.072,1.012,0,.384,.173,1.078,.277),a.box(t.top,-1.089,1.042,0,.326,.152,.996,.277),a.box(dn,-1.114,1.108,0,.286,.044,.813,.277);for(let P=-1;P<2;P++)a.box(t.lamp,-1.116+.078*P,1.133+.022*P,0,.033,.029,.607,.277);a.box(Jt,-1.233,.638,0,.069,.326,1.279);for(let P of ei)a.box(16720197,-1.282,.697,P*.388,.032,.077,.344);a.box(Jt,.842,.973,0,.452,.171,2.111,-.148),a.rounded(t.body,.845,.99,0,.412,.171,2.045,.03,-.148),a.box(t.top,.892,.986,0,.344,.174,1.744,-.148);for(let P=-2;P<=2;P++)a.box(Jt,.89,1.079,.337*P,.345,.015,.163,-.148,0,.32),a.box(Jt,1.079,.963,.337*P-.051,.013,.166,.154,-.148,.29);let d=xs(r,o,-1.394,1.001),x=[],g=xs(r,o),m=xs(r,o);for(let P of ei){a.panel(Jt,"z",P*.829,.42,[[-1.262,.796],[-1.199,1.137],[-.501,1.205],[.423,.971],[.476,.709],[-.573,1.054]]),a.panel(t.body,"z",P*.83,.433,[[-1.244,.867],[-1.164,1.125],[-.56,1.183],[.424,.953],[.434,.823],[-.537,1.104]]),a.box(t.top,-.757,1.173,P*.89,.517,.043,.281,.076);for(let Z=0;Z<3;Z++)a.box(Jt,-.607-Z*.134,1.225-Z*.01,.881*P,.063,.037,.211,.071),a.box(t.lamp,-.612-Z*.134,1.246-Z*.01,.881*P,.032,.008,.181,.071);let U=(Z,yt,at,zt)=>a.tube(zt,Z,1.001,.814*P,yt,yt,at,"x",10);U(-1.147,.234,.418,Jt),U(-1.222,.196,.301,Ln),U(-1.302,.229,.075,t.top),U(-1.369,.201,.058,dn),U(-1.399,.154,.019,t.lamp);let W=e?1628159:16743183;for(let[Z,yt,at]of[[.912,.116,W],[.636,.142,e?13762559:16769339],[.35,.151,gl]])d.tube(at,-Z*.5,0,P*.814,yt,.003,Z,"x",7);let H=.918*P,$=Wh(r,.135,1.245,H),ot=Wh($),gt=xs(ot,o,-.135,-1.217,-H),K=xs(ot,o,.82,0,-H);a.tube(Jt,.135,1.083,H,.198,.21,.107,"y",12),a.tube(t.top,.135,1.146,H,.172,.169,.056,"y",12),a.tube(Ln,.135,1.17,H,.15,.15,.049,"y",12),gt.tube(Jt,.183,1.217,H,.153,.179,.576),gt.tube(t.body,.111,1.217,H,.162,.182,.428),gt.tube(Ln,.593,1.217,H,.095,.095,.399),gt.tube(Jt,.796,1.217,H,.132,.134,.225),gt.tube(t.top,.816,1.217,H,.137,.137,.055),gt.tube(t.lamp,.912,1.217,H,.062,.062,.023),gt.tube(Jt,.931,1.217,H,.041,.041,.022);for(let Z=0;Z<3;Z++)gt.tube(dn,.44+Z*.08,1.217,H,.116,.116,.042);for(let Z=0;Z<3;Z++)gt.tube(Z===0?Jt:t.top,.15+Z*.046,1.217,H,.178,.178,.014);gt.rounded(Jt,.112,1.369,H,.256,.088,.108,.021),gt.box(t.lamp,.105,1.415,H,.155,.012,.042),a.rounded(Jt,-.116,.855,P*1.018,.773,.275,.106,.042,-.162),a.rounded(t.dark,-.116,.855,P*1.059,.743,.223,.101,.039,-.162);for(let Z=0;Z<4;Z++)a.box(Jt,-.224+.092*Z,.842-Z*.012,P*1.111,.066,.152,.019,-.45),a.box(Z===3?t.top:t.lamp,-.214+.092*Z,.838-Z*.012,P*1.121,.033,.113,.019,-.45);a.tube(pn,-.396,.906,1.12*P,.029,.029,.03,"z",6),a.tube(pn,.171,.8,1.12*P,.029,.029,.03,"z",6);let ct=new Ti([[-1.27,1.12,.965],[-1.14,1.164,1.086],[-.727,1.127,1.114],[-.561,1.063,1.065],[-.489,.952,1.039]].map(([Z,yt,at])=>new z(Z,yt,at*P)));a.shape(new zi(ct,12,.039,6,!1),Jt);for(let Z=0;Z<=7;Z++){let yt=.22+Z*.077,at=ct.getPointAt(yt);a.tube(Z===0||Z===7?t.top:Z%3===0?Ln:dn,at.x,at.y,at.z,.048,.048,.039,"x",8)}for(let Z=0;Z<8;Z++){let yt=Z*xl/4;a.box(Z%2?Jt:dn,-1.241,1.001+.212*zn(yt),.814*P+.212*de(yt),.091,.029,.07,0,yt)}if(e){for(let Z of[-1,0,1]){let yt=P*(.762+Z*.122);a.tube(dn,-1.137,1.305,yt,.052,.061,.427,-.218,8),a.tube(t.lamp,-1.188,1.514,yt,.026,.042,.19,-.218,8),a.ball(gl,-1.212,1.614,yt,.038,.038,.038,8)}gt.tube(t.lamp,.681,1.217,H,.147,.147,.036,"x"),a.panel(Jt,"z",1.046*P,.153,[[.5,1.06],[1.164,1.051],[1.383,1.185],[1.118,.708]]),a.panel(t.top,"z",1.046*P,.169,[[.64,1.04],[1.142,1.02],[1.342,1.148],[1.11,.754]])}else if(i)for(let Z=0;Z<3;Z++)a.tube(Jt,-.843+.169*Z,1.27,1.007*P,.125,.131,.298,"y",8),a.tube(t.dark,-.843+.169*Z,1.427,1.007*P,.098,.119,.097,"y",8),a.tube(pn,-.843+.169*Z,1.539,1.007*P,.003,.103,.189,"y",8);else a.tube(dn,-1.027,1.26,.712*P,.108,.109,.229,.42,10),a.tube(pn,-1.081,1.374,.712*P,.124,.118,.081,.42,10),a.tube(Jt,-1.106,1.43,.712*P,.097,.097,.052,.42,10),a.tube(t.top,-1.117,1.46,.712*P,.074,.074,.025,.42,10);for(let Z=0;Z<7;Z++){let yt=.104*Z*P+.061*P,at=Z%3?.015:.031;a.tri(Z%2?pn:t.dark,[1.069,1.039,yt],[1.081,1.012,yt+at],[1.078,1.034,yt+at*1.68])}a.tube(Jt,1.041,.954,P*.946,.087,.087,.152,"x",10),a.tube(pn,1.119,.954,P*.946,.069,.082,.043,"x",10),a.tube(t.lamp,1.144,.954,P*.946,.057,.057,.017,"x",10),K.tube(t.top,.23,0,H,0,.116,.563,"x",6),K.tube(gl,.107,0,H,0,.171,.308,"x",6),gt.end();let wt=K.end();x.push({hub:$,slide:ot,flare:wt,side:P,aim:0});for(let Z=0;Z<2;Z++)g.tube(Jt,-.798,1.393,P*(.711+Z*.223),.12,.12,.632,"x",8),g.tube(Ln,-.624,1.393,P*(.711+Z*.223),.136,.136,.072,"x",8),g.tube(t.lamp,-.446,1.393,P*(.711+Z*.223),.019,.082,.135,"x",8);if(m.panel(Jt,"z",P*1.02,.097,[[-1.431,1.647],[-.7,1.257],[-.229,.905],[-1.194,.995]]),m.panel(t.top,"z",P*1.02,.113,[[-1.368,1.568],[-.755,1.237],[-.336,.961],[-1.164,1.03]]),m.panel(t.dark,"z",P*1.02,.126,[[-1.295,1.437],[-.62,1.088],[-1.115,1.103]]),i){a.box(Jt,.91,.932,P*1.04,.453,.412,.315,-.15),a.rounded(t.body,.941,.969,P*1.04,.439,.396,.318,.058,-.15),a.tube(pn,1.187,1.213,P*1.035,.066,.151,.522,-.667,8),a.tube(gl,1.345,1.534,P*1.035,.002,.068,.252,-.029,8),a.box(Jt,-.07,.646,1.049*P,.657,.318,.162),a.box(t.top,-.07,.646,1.099*P,.619,.288,.132);for(let Z=-1;Z<2;Z++)a.box(t.dark,-.07+Z*.13,.644,1.167*P,.063,.218,.023,-.451)}else a.tube(pn,1.084,.974,.94*P,.043,.046,.049,"x",6)}a.rounded(Jt,-1.283,.68,0,.055,.223,.431,.028),a.rounded(t.top,-1.305,.68,0,.03,.198,.402,.017);let p=(P,U)=>{let W=[[0,.062,.069,.018],[.038,.032,.017,.052],[.038,-.032,.017,.052],[0,-.062,.069,.018],[-.038,-.032,.017,.052],[-.038,.032,.017,.052],[0,0,.069,.018]];for(let H of["012345","12","01643","01623"][P]){let[$,ot,gt,K]=W[H];a.box(Jt,-1.323,.68+ot,U+$,.012,K,gt)}};p(0,-.075),p(n+1,.075);for(let P=-4;P<=4;P++){let U=P*.187;ml(P)>1&&(a.box(dn,-1.249,.5,U,.047,.091,.102,.07),a.box(pn,-1.272,.5,U,.015,.058,.055,.07))}a.end();let y=d.end(),v=g.end(),_=m.end(),b=r_(r,f,x,o,t),w=o_(r);v.visible=!1,_.visible=e,s.scale.set(i?1.037:1,1,u);let T=0,E=0,M=0,S=null,C=0,I=0,O=0,F=0,B=0,k={},D=P=>Math.atan2(de(P),zn(P)),V=P=>Qu(-1,Gh(1,P));return s.userData.update=(P,U,W=!1)=>{let H=P?.p||k,$=P?.rage>0,ot=!W&&H.dash>0;if(S!==H){S=H,B=I=O=F=M=E=0,C=s.rotation.y;for(let lt of x)lt.aim=0}let gt=H.max?Qu(0,Gh(1,(.44-H.hp/H.max)*3.5)):0,K=W?0:P?.hurtFX||0;b(P?.power);let ct=W?0:n_(H.vx||0,H.vy||0),wt=Gh(1,ct/9);T+=U;let Z=T,yt=ot?.037:.008*wt,at=s.rotation.y,zt=D(at-C),N=de(at)*(H.vx||0)+zn(at)*(H.vy||0),tt=W?0:V(zt*2.8+N*.087)*wt;I+=(tt-I)*(1-Math.exp(-U*13)),F+=V((ct-B)*.123)*.84;let it=Gh(U,.043);F+=(-135*O-10.6*F)*it,O=V((O+F*it)/.078)*.078,B=ct,C=at,r.position.y=de(Z*34)*yt+O*.65+de(Z*8.2)*.005,r.rotation.x=I*.148+K*de(Z*42)*.068,r.rotation.z=de(Z*22)*yt*.37-(ot?.093:0)+O*.79,c.position.y=.368+O*.075,l.position.y=.469-O*.079,w(Z,gt,wt),h.neck.position.y=1.705+de(Z*4.2)*.021+de(Z*18)*yt,h.neck.rotation.y=W?de(Z*1.44)*.118:-lr-s.rotation.y+.115*de(Z*5),h.head.rotation.z=(W?.146:.747)+(ot?.156:0)+de(Z*3.8)*.023,h.head.rotation.x=de(Z*2.7)*.048,h.rack.rotation.x=de(Z*4)*.12-I*.54,h.head.scale.setScalar(W?1:1.08),h.expression(Z,U,W,ot,$,K,I,gt),h.ties.forEach((lt,pt)=>{lt.rotation.z=.021+(pt?-.121:.254)+de(Z*12+pt*3)*.093,lt.rotation.y=(W?-.394:-.682)+de(Z*8+pt)*.129});let Q=ct*U;c.rotation.z-=Q/.368,l.rotation.z-=Q/.469,f.rotation.z-=Q*2.15+U*(W?1.025:3.12),y.scale.x=(ot?1.92:$?1.13:W?.526:.307+.344*wt)+.065*de(Z*62),y.scale.y=ot?1.6:1+.19*de(Z*53),v.visible=!!P?.power?.burst,_.visible=e||!!P?.power?.nitro,M=Qu(0,M-U),!W&&H.fire>E+.001&&(M=.085),E=H.fire||0;let st=W||!Number.isFinite(H.aim)?0:D(H.aim+at);for(let lt of x){let pt=ml(st)<.14||ml(st)>3.005||st*lt.side>=0,$t=pt?-lt.side*ml(st):0;lt.aim+=($t-lt.aim)*(W?1:1-Math.exp(-U*(M>0?53:23))),lt.hub.rotation.y=lt.aim,lt.hub.position.z=lt.side*(.918+ml(de(lt.aim))*.082),lt.hub.position.y=1.245+.274*(1-zn(lt.aim)),lt.slide.position.x=pt?-.107*M/.085:0,lt.flare.visible=pt&&M>.012,lt.flare.scale.x=M/.085}let xt=!W&&!ot&&H.inv>0&&de(Z*41)>.52;o.emissive.setHex(xt?5715509:$?16716:ot?3284483:0),o.userData.reaction.value.set(gt*(.73+.27*de(Z*15)),$?.79+.21*de(Z*18):0,M/.085)},s.userData.update(null,0,!0),s}var{sin:ju,cos:td,PI:Wo,abs:DS,min:US,max:NS}=Math,ed=Wo*2;function m1({ctx:n,rect:t,line:e,shape:i,halo:s,stencil:r,circle:o,rand:a}){let c="#0b0a23",l="#6feefe",f="#b98afc";t("#1b1a44",-Nt,-Et,2*Nt,2*Et);let h=2.06;for(let d=-8;d<=8;d++)for(let x=-9;x<=9;x++){let g=(x+.5*(d%2))*h*1.732,m=d*h*1.5;n.beginPath();for(let p=0;p<6;p++)n.lineTo(g+h*ju(p*Wo/3),m+h*td(p*Wo/3));n.closePath(),n.fillStyle=a()>.55?"#5c6aaf1a":"#30276a50",n.fill(),n.lineWidth=.074,n.strokeStyle="#100e2a",n.stroke(),e("#8a81c948",.042,g-h*.84,m+h*.5,g,m+h*.965,g+h*.84,m+h*.5),a()<.39&&(o("#130f2d",g,m+h-.33,.1),o("#777eb976",g,m+h-.33,.05))}for(let d=0;d<75;d++){let x=(a()-.5)*64,g=(a()-.5)*36;s(x,g,2+a()*9,1+a()*8,d%3?"#08072150":"#5949ce4b")}for(let d of[-1,1]){n.save(),n.scale(d,d);for(let x=0;x<3;x++){let g=x*.41;e("#07091ec0",.24,-32,-5.1-g,-20.6,-5.1-g,-15,-10.7-g,2,-10.7-g,8,-4.7-g,14,-4.7-g,19,-9.7-g,32,-9.7-g),e(x===1?l+"70":f+"46",.075,-32,-5.1-g,-20.6,-5.1-g,-15,-10.7-g,2,-10.7-g,8,-4.7-g,14,-4.7-g,19,-9.7-g,32,-9.7-g)}for(let x=0;x<2;x++){let g=x?-12:12;e("#5c78bc87",.045,g,-18,g,-14,g+2,-12,g+2,-6.5,g+4,-4.5);for(let m=0;m<3;m++)t("#b5e1ff53",g-.62+m*.57,-16.27,.26,1.1);o("#75dfee8a",g+4,-4.5,.11)}for(let x=-16;x<=16;x++)t("#75bafa70",x*.53,-15.74,.08,x%4?.24:.5);t("#261849a6",-5.8,-15.1,11.6,2.14),r("STRATOS   /   04",0,-14,1.49,10.6,"#aba2eb76");for(let x of[-1,1])for(let g=0;g<3;g++){let m=(6.5+g*.68)*x;e("#77eaff71",.22,m,-14.88,m+.52*x,-14,m,-13.12)}n.restore()}function u(d,x,g,m){n.save(),n.translate(d,x),n.scale(g,g),s(0,0,1.95,1.95,"#5b70d549"),o("#0f0b2b",0,0,1.26),o("#847bec",0,0,1.24,.014),o("#282049",0,0,1.19,.078),o("#080918",0,0,1.01,.094),n.save(),n.beginPath(),n.arc(0,0,1,0,ed),n.clip(),n.clearRect(-1,-1,2,2);let p=n.createLinearGradient(-.9,.35,.98,-.26);p.addColorStop(0,"#5cf6ff50"),p.addColorStop(.3,"#6f9aff19"),p.addColorStop(.31,"#99c4ff4b"),p.addColorStop(.37,"#99c4ff4b"),p.addColorStop(.38,"#6657b820"),p.addColorStop(.73,"#478bc11f"),p.addColorStop(.74,"#bcbdff42"),p.addColorStop(.92,"#b6f4ff1a"),t(p,-1,-1,2,2),n.restore();for(let y=0;y<8;y++){let v=y*ed/8;o(y%2?"#45dcec85":"#816adf92",0,0,1.115,.045,v+.058,v+.7),n.rotate(Wo/4),i("#28254a",.97,-.035,1.22,-.078,1.22,.078,.97,.035),o("#847bbd",1.09,0,.022),m&&(e("#121333",.036,0,0,1,0),e("#464c82",.009,.26,.017,1,.017))}if(m)o("#151631",0,0,.24),o("#3e5d8b",0,0,.19,.05),o("#7adfd9",0,0,.057);else{o("#6691ce60",0,0,.8,.016),o("#100c29c2",0,0,.67),i("#8ca3e2a1",-.47,.08,.19,-.58,.06,-.12,.43,-.12,-.2,.6,-.08,.08);for(let y=0;y<32;y++)n.rotate(Wo/16),e("#b5cfff76",.014,.83,0,y%4?.89:.97,0)}n.restore()}u(0,0,4.42,!1);for(let d of[-1,1]){for(let x of[-1,1])u(d*23.78,x*10.73,3.62,!0);for(let x of[-1,1])u(d*12.2,x*2.1,1.06,!0);for(let x=0;x<5;x++){let g=(17.7+x*2.54)*d;e("#211643",.37,g,-2.09,g+.97*d,-1.1,g+.97*d,1.1,g,2.09),e(x%2?"#9d86e777":"#55d6ff81",.12,g,-2.09,g+.97*d,-1.1,g+.97*d,1.1,g,2.09)}for(let x of[-1,1]){for(let g=-3;g<=3;g++)t("#b79dea91",d*29.48,x*10.32+g*.93,.32,.25);r((d<0?"W":"E")+(x<0?"1":"2"),d*28.9,x*15.55,1.8,2.11,"#91b5ffc9")}}}function g1(n,t,e,i,s){let r={value:0},o=new pe(new Fe(148,96),new kn({uniforms:{clock:r},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
    varying vec2 v; uniform float clock;
    float hash(vec2 p){
      vec3 a=fract(vec3(p.xyx)*.1031);
      a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p){
      vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);
    }
    void main(){
      vec2 p=v*vec2(148.,96.);
      vec2 s=p*2.;
      float blink=hash(floor(s));
      float star=(1.-smoothstep(.0,.078,length(fract(s)-.5)))*step(.83,blink)*(.68+.28*cos(3.*clock+blink*300.));
      vec2 q=p*.18-vec2(.131,.042)*clock;
      mat2 f=mat2(.86,.51,-.51,.86);
      float h=.51*noise(q)+.252*noise(f*q*2.44-clock*.055)+.13*noise(q*5.36)+.066*noise(q*11.9);
      float n=smoothstep(.38,.78,h);
      vec3 col=mix(vec3(.012,.013,.062),vec3(.107,.058,.394),n);
      col+=vec3(.025,.074,.126)*pow(1.-abs(h-.59),20.);
      float k=floor(clock*.35);
      float duration=fract(clock*.35);
      float pulse=exp(-duration*21.)+.64*exp(-abs(duration-.065)*75.);
      float lightning=abs(mod(p.x+noise(p.yy*.7+k)*2.3+noise(p.yy*2.7-k)*.52+k*6.+p.y*.38,13.)-6.5);
      col+=pulse*(exp(-lightning*35.)+.16*exp(-lightning*2.))*vec3(.45,.9,1.);
      gl_FragColor=vec4(col+star*vec3(.34,.76,1.),1.);
      #include <colorspace_fragment>
    }`}));o.rotation.x=-Wo/2,o.position.y=-5.22,n.add(o);let a="#474777",c="#14152d",l="#71e7ff",f="#928ec8",h="#ba68fc",u=[],d=i();for(let y=0;y<9;y++){let v=y*ed/9;d.box(.84*td(v),.02,.84*ju(v),1.07,.165,.39,f,.38-v,0,.17),d.box(1.34*td(v),.08,1.34*ju(v),.18,.17,.31,l,.38-v,0,.17,!0)}d.tube(0,.11,0,.53,.28,.53,c),d.tube(0,.26,0,.38,.13,.38,a),d.tube(0,.37,0,.19,.14,.19,l,0,0,0,!0);let x=d.mesh();for(let y of[-1,1])for(let v of[-1,1]){let _=24*y,b=v*(Et+3.62),w=v<0?1.05:.37;t.tube(_,-1.92,b,2.13,5.1,2.13,c);for(let E=0;E<3;E++){let M=w-E*.53;t.tube(_,M-.27,b,2.22,.36,2.22,a),e.tube(_,M-.474,b,2.18,.1,2.18,E%2?l:h,0,0,0,!0)}t.tube(_,w-.09,b,1.85,.25,1.85,f),t.tube(_,w+.065,b,1.7,.125,1.7,c);let T=x.clone();T.position.set(_,w+.23,b),u.push(T),n.add(T);for(let E of[-1,1]){let M=_+E*2.52,S=v<0?3.76:.92;t.box(M,S*.5-1,b,.31,S+1.92,.3,a),t.tube(M,S-.59,b,.32,.72,.32,c);for(let C=0;C<3;C++)e.tube(M,S-.95+C*.25,b,.34,.067,.34,l,0,0,0,!0);t.tube(M,S+.29,b,.058,1.05,.058,f),e.tube(M,S+.84,b,.086,.14,.086,"#ff5297",0,0,0,!0)}}for(let y=0;y<68;y++){let v=y%2?-1:1,_=y<38?v*(Nt+1.6+s()*6.5):s()*63-31.5,b=y<38?s()*38-19:v*(Et+2.46+s()*5),w=s()*2.94-3.3,T=1+s()*.85;t.box(_,w-2.6,b,T,5.2,T,c),t.box(_,w,b,T*.91,.12,T*.91,a),t.box(_,w+.19,b,T*.61,.27,T*.64,"#24234b");for(let E=0;E<3;E++)for(let M=0;M<5;M++)s()<.64&&e.box(_+(E-1)*T*.26,w-.38-.42*M,b+T*.51,T*.17,.14,.085,y%3?l:h,0,0,0,!0);y%3===0&&(t.box(_,w+.95,b,.083,1.62,.079,a),e.box(_,w+1.78,b,.13,.12,.13,"#f249df",0,0,0,!0))}let g=i();for(let y=0;y<24;y++){let v=s()*128-64,_=s()*42-21;g.box(v,-2.72,_,.41,.07,.17,l,0,0,0,!0),g.box(v-1.79,-2.72,_,3.2,.047,.056,"#676cdd",0,0,0,!0)}let m=g.mesh(),p=m.clone();return n.add(m,p),y=>{r.value=y,m.position.x=y*6%128,p.position.x=m.position.x-128;for(let v=0;v<4;v++)u[v].rotation.y=y*(v%2?3.24:-4.2)}}var{PI:qi,cos:qo,sin:Zr,abs:OS,min:a_,max:l_,pow:c_}=Math,Xo=2*qi;function x1(n,t){let{ctx:e,rect:i,shape:s,line:r,halo:o,stencil:a,circle:c,rand:l}=t,f="#110d20",h="#998291",u="#f9b647";function d(m,p,y,v,_,b){e.save(),e.translate(m,p),e.scale(y,v),e.beginPath();let w=l()*Xo;for(let T=0;T<64;T++){let E=T*Xo/64,M=.78+l()*.1+qo(3*E+w)*.12+.07*Zr(7*E);e.lineTo(M*qo(E),M*Zr(E))}e.closePath(),e.fillStyle=_,e.fill(),b&&(e.lineWidth=.023,e.strokeStyle=b,e.stroke()),e.restore()}function x(m,p,y=.1){c("#ffe7ce34",m,p+.035,y*1.24),c("#120c1ae8",m,p,y*1.2),s("#867a7b",m-y*.8,p,m-y*.5,p-y*.66,m+y*.5,p-y*.66,m+y*.8,p,m+y*.5,p+y*.66,m-y*.5,p+y*.66),r("#201729",y*.37,m-y*.56,p+.032,m+y*.53,p-.032)}function g(m,p,y,v,_,b){for(let w=0;w<b;w++){let T=m+w*y;s(_,T,p-v,T+y*.48,p-v,T+y,p,T+.48*y,p+v,T,p+v,T+.52*y,p)}}if(n===0){i("#63463f",-Nt,-Et,Nt*2,Et*2);let m=5.5;for(let p=-5;p<=5;p++)for(let y=-7;y<=7;y++){let v=y*m+p%2*2.74,_=p*4.7-2.4;i(l()<.6?"#17122532":"#d9b6700f",v,_,m,4.7),r("#160d22bd",.064,v+m,_,v,_,v,_+4.7),r("#ffdf8b36",.034,v+m,_+.063,v+.06,_+.063,v+.06,_+4.7);for(let b=0;b<4;b++){let w=v+.21+b%2*(m-.42),T=_+.21+Math.floor(b/2)*4.28;c("#170a21a1",w,T,.06),l()<.48&&x(w,T,.079)}if(o(v+l()*m,_+l()*4.7,3.8,3.3,l()<.36?"#f7953428":"#1f122f70"),l()<.48){i("#120c1ba8",v+.45,_+.19,.62,.08);for(let b=0;b<5;b++)i("#f5c08a42",v+1.23+b*.11,_+.18,.067,.098)}if(l()<.5){d(v,_+l()*3,.54+l()*1.5,.34+l(),"#1d16274d");for(let b=0;b<64;b++)c("#e3933b20",v+l()*.38,_+l()*4.7,l()*.087)}}for(let p of[-1,1]){for(let y=0;y<7;y++){let v=p*(6+l()*25),_=l()*33-16.5;o(v,_,3.6,2.1,"#1b0d24a5"),d(v,_,.84+l()*1.83,.6+l()*.8,"#17122778","#e7793928"),d(v,_,.44+l()*.6,.39,"#52206124","#79afcc25");for(let b=0;b<25;b++)c("#1f14284b",v+(l()-.5)*4,_+(l()-.5)*2,l()**3*.14)}e.save(),e.rotate(p<0?qi:0),r("#ffc17074",.103,-17.4,-3.8,-17.4,-7.3,-15,-9.7,14.8,-9.7,16.1,-8.4);for(let y=0;y<10;y++){let v=2.9+y*.53;s("#febf536b",v,-9.46,v+.32,-9.46,v-.24,-8.91,v-.56,-8.91)}for(let y of[-15,-10]){i("#251a26aa",y-.12,-12.15,.24,8.5),i("#ddc1906b",y-.044,-12.15,.086,8.51);for(let v=0;v<11;v++)i("#1e13259e",y-.26,-12+v*.77,.52,.097)}s("#170b222c",-21,-12,21,-12,21,-10,16,-10,13,-8,-4,-8,-4,-10,-21,-10);for(let y=-18;y<19;y+=3.4)s("#20132b3a",y,-12,y+.5,-12,y+2.5,-8,y+2,-8),r("#21132642",.15,y,-12,y+3.4,-8.4);a("PRESS  •  08",-12.5,-8.73,.5,3.86,"#ffc36596"),i("#301c2780",-14.7,-8.17,4.4,.8),g(-14.4,-7.78,.47,.28,"#eea749a1",8),e.restore()}for(let p of[-1,1])for(let y of[-1,1]){let v=p*24,_=y*11.4;o(v,_,8,6,"#120a209a"),e.save(),e.translate(v,_);for(let b of[-1,1]){i("#211724dc",-5,b*3.46,10,.23),i("#e1954785",-5,b*3.46+.02,10,.072);for(let w=-5;w<=5;w++)x(w,b*3.46+.12,.089)}r("#efc07958",.12,-4,-2,-4,-2.82,4,-2.82,4,-2),a(p>0?"BALER":"SHREDDER",0,-1.33,.87,5.9,"#ffe69c64"),a((p<0?"A":"B")+(y<0?"1":"2"),0,.48,2.51,4,"#dfba7878"),g(-2.9,2.35,.65,.28,"#e7933d90",9),e.restore()}i("#24132730",-Nt,-Et,Nt*2,Et*2)}else if(n===1){i("#122944",-Nt,-Et,Nt*2,Et*2);let m=["#25d6ff","#fc43d3","#8c40f9","#7dfbe9"];for(let p=0;p<70;p++){let y=l()*64-32,v=l()*36-18;d(y,v,l()*4+.7,l()*1.8+.5,"#050b2526","#68e1ff12")}for(let p of[-1,1]){e.save(),e.scale(p,p);for(let y=0;y<18;y++){let v=y*3.71-31.2,_=-18.3,b=9+l()*11,w=m[y%4];o(v,_,2.9,b,w+"7f"),o(v+.16,_,1.03,b*.93,w+"6b");for(let T=0;T<167;T++){let E=l(),M=_+b*E,S=v+.18*Zr(M*3)+l()*(1+E)-.5;e.globalAlpha=.05+.24*(1-E)**2,i(w,S,M,.1+c_(l(),4)*1.21,.025+l()*.08)}e.globalAlpha=1}for(let y of[-3.62,-7.29,-12.17])for(let v=-32;v<32;v+=4.7)i("#abf6ff65",v,y,2.55,.14),i("#05122977",v,y+.14,2.55,.067),i("#fcffdcac",v+.19,y+.013,.15,.11);for(let y=-8;y<0;y+=3.65)for(let v=-33;v<32;v+=1.33)i("#0e102728",v,y,1.32,.22+l()*.13);r("#e6e2acb1",.069,-32,-.17,32,-.17),r("#efda864e",.035,-32,-.28,32,-.28);for(let y=-32;y<=32;y+=4)i("#e3b86f",y,-.25,.17,.17);for(let y of[-31,-17,-2,13,27])s("#c1e9ff51",y,-2.16,y+2,-2.16,y+1.95,-2.53,y+3.38,-1.97,y+1.95,-1.39,y+2,-1.76,y,-1.76),g(y-1,-5.56,.77,.67,"#72eafb56",3),a("02",y+3.3,-5.56,1.67,1.93,"#77d2fd73");for(let y of[-26,-13,1,15,27])a("EAST   72",y,-9.15,1.18,5.3,"#7bdef360");for(let y of[-26,-12,2,16])g(y,-14.46,1.16,.96,"#7ae5ff50",3),a("EXIT",y+6.7,-14.36,1.16,3.7,"#b0f3ff73");i("#0b19348f",-Nt,-18.1,Nt*2,1.54),i("#89e9ff8c",-32,-16.55,64,.14);for(let y=-32;y<32;y+=.82)s("#54cfeb55",y,-17.79,y+.43,-17.79,y-.18,-16.77,y-.6,-16.77);e.restore()}for(let p of[-23,-8,8,23]){i(f+"cc",p-.2,-Et,.4,Et*2);for(let y=-Et;y<Et;y+=.32)i("#775f985f",p-.18,y,.37,.102);for(let y of[-1,1]){i("#82dffa6d",p+y*.25,-Et,.05,Et*2);for(let v=-17;v<=17;v+=2.2)i("#a5e6ee7c",p+y*.25-.073,v,.15,.18)}}for(let p=0;p<320;p++){let y=l()*64-32,v=l()*36-18;e.save(),e.translate(y,v),e.scale(1,.48),c("#98e7f236",0,0,.04+l()*.28,.02,.6,4.5),e.restore()}for(let p=0;p<1600;p++)i("#83dffd12",l()*64-32,l()*36-18,.06+l()**5*1.45,.016+l()*.031)}else{let p=function(v,_,b,w){e.save(),e.translate(v,_);let T=m(0,0,b+.28,w+.28,.33);s("#0d0716",...T),r("#866071",.068,...T);let E=m(0,0,b+.16,w+.16,.24);r("#563749",.14,...E),r("#be643b",.041,...m(0,0,b+.05,w+.05,.19));for(let M of[-b+.1,b-.1])for(let S of[-w-.15,w+.15])x(M,S,.068);e.clearRect(-b,-w,2*b,2*w);for(let M=-b;M<b;M+=.34)i("#1b1221",M,-w,.17,w*2),i("#765062",M+.008,-w,.046,w*2);for(let M=-w;M<w;M+=.62)i("#271927",-b,M,2*b,.125),i("#ac5542",-b,M,2*b,.036);e.restore()};i("#221a2a",-Nt,-Et,2*Nt,2*Et);let m=(v,_,b,w,T)=>[v-b+T,_-w,v+b-T,_-w,v+b,_-w+T,v+b,_+w-T,v+b-T,_+w,v-b+T,_+w,v-b,_+w-T,v-b,_-w+T,v-b+T,_-w];for(let v=-5;v<=5;v++)for(let _=-6;_<=6;_++){let b=_*5.25,w=v*3.44,T=m(b,w,2.59,1.68,.26);s(l()<.5?"#43303b":"#3b2a38",...T),r("#7e535b",.045,...T),r("#1a0d22a5",.055,...m(b,w,2.45,1.53,.19));for(let E of[-2.22,2.22])for(let M of[-1.27,1.27])x(b+E,w+M,.076);for(let E=0;E<6;E++)i("#160a2190",b-.49+E*.17,w-1.45,.09,.22)}for(let v of[-1,1]){e.save(),e.scale(v,v);for(let _ of[-15.75,-10.5,-5.25,0,5.25,10.5,15.75])o(_,-6.87,3.9,3.4,"#ff561861"),p(_,-6.87,2.13,1.04);for(let _ of[-3.44,0,3.44])p(15.75,_,1.14,1.3);for(let _ of[-11,-6,3,8])r("#ff793d51",.089,_,-4.86,_+1,-3.86,_+1,-3,_+2,-2),c("#ff9f5859",_+2,-2,.16);for(let _=0;_<4;_++){let b=_*9.1-17.2,w=-10.36;for(let T=0;T<13;T++)s("#ffaa4b7a",b+T*.5,w-.39,b+.3+T*.5,w-.39,b-.22+T*.5,w+.39,b-.52+T*.5,w+.39)}a("HIGH HEAT",10.5,-1,1.01,4.1,"#f7a17c76"),g(8.75,.05,.67,.38,"#ff936e85",5),e.restore()}for(let v of[-1,1]){for(let _=-5;_<=5;_++)Math.abs(_)>1&&Math.abs(_)<4||p(_*5.25,v*13.76,2.13,.87);for(let _ of[-6.88,-3.44,0,3.44,6.88])p(26.25*v,_,1.91,.97);for(let _ of[-1,1]){let b=21*v,w=10.32*_;o(b,w,5.8,6,"#ed592140"),c("#1a101f",b,w,2.4);for(let T=0;T<14;T++)c("#ac5844",b,w,2.24,.19,T*Xo/14,T*Xo/14+.29);c("#753d3e",b,w,1.87,.053),a((v<0?"A":"B")+(_<0?"1":"2"),b,w-.23,1.9,2.66,"#ffcfa582"),a("SMELTER",b,w+.96,.39,2.27,"#ffa15b")}}let y=m(0,0,6.35,4.77,2.67);s("#21192a",...y),r("#946162",.16,...y);for(let v=0;v<8;v++){let _=v*qi/4;e.save(),e.rotate(_),r("#7f545b",.055,3.54,-.25,4.73,-.25),r("#191021",.13,3.42,.15,4.72,.15),x(4.45,-.44),e.restore()}c("#513142",0,0,3.9),c("#1e0c1b",0,0,3.8,.18);for(let v=0;v<12;v++)c("#ef814966",0,0,3.8,.09,v*qi/6,v*qi/6+.38),e.save(),e.rotate(v*qi/6),x(3.47,0),e.restore();e.save(),e.beginPath(),e.arc(0,0,2.75,0,Xo),e.clip(),e.clearRect(-3,-3,6,6);for(let v=0;v<3;v++){e.rotate(Xo/3),s("#301d2d",-.36,0,-.78,-3,.72,-3,.37,0),r("#a25243",.089,-.36,0,-.78,-3);for(let _=0;_<5;_++)i("#170e23",-.39,-2.57+.27*_,.8,.13),i("#ff8c557c",-.39,-2.44+.27*_,.8,.05)}c("#2c1425",0,0,1.1),c("#ac5a49",0,0,.92,.13),c("#f07d49",0,0,.53),c("#ffc352",0,0,.29),e.restore();for(let v=0;v<3;v++)c("#422038",0,0,1.35+v*.48,.13);c("#110917",0,0,2.78,.23),c("#ee86586b",0,0,2.9,.053),o(0,0,5,5,"#ff4e1a39")}}function y1(n,t,e){let i=new pe(new Fe(2*Nt,2*Et),new Re({map:e,alphaTest:n>=2?.49:0}));if(i.rotation.x=-qi/2,t.add(i),!n||n===3)return()=>{};let s={value:0},r={value:0},o="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",a=`
 varying vec2 v;uniform float time;uniform float chill;
 float hash(vec2 p){
   vec3 p3=fract(vec3(p.xyx)*.1031);
   p3+=dot(p3,p3.yzx+33.33);
   return fract((p3.x+p3.y)*p3.z);
 }
 float noise(vec2 p){
   vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
   return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);
 }
 void main(){
 `;if(n===2){let c=new pe(new Fe(2*Nt+18,2*Et+18),new kn({uniforms:{time:s,chill:r},vertexShader:o,fragmentShader:a+`
    vec2 p=v*vec2(34.,35.)+vec2(-time*.53,sin(time*.6));
    vec2 g=p+noise(p*1.14+time*.11);
    float h=noise(g)+.38*noise(g*2.1-time*.21)+.16*noise(g*4.1);
    float cracks=pow(max(0.,1.-abs(h-.72)*8.),3.);
    vec3 col=mix(vec3(.034,.005,.011),vec3(.61,.048,.009),smoothstep(.28,.94,h));
    col+=vec3(.34,.145,.016)*cracks;
    col*=.84+.16*sin(time*4.+p.y);
    col=mix(col,vec3(.006,.02,.065)+vec3(.046,.42,.74)*col.r,chill);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`}));c.rotation.x=-qi/2,c.position.y=-.48,t.add(c)}else i.material.onBeforeCompile=c=>{c.uniforms.ccTime=s,c.fragmentShader=`uniform float ccTime;
`+c.fragmentShader.replace("#include <map_fragment>",`
      vec2 st=vMapUv;
      float r=sin(st.y*835.+ccTime*4.+st.x*23.)*sin(st.y*433.-ccTime*2.5);
      float k=smoothstep(.09,.53,abs(st.y-.5));
      vec4 wet=texture2D(map,st+vec2(r*.0021*k,0.));
      wet.rgb+=vec3(.013,.04,.066)*pow(max(.0,cos(st.x*64.+r*1.41+ccTime*.8)),9.)*k;
      diffuseColor*=wet;
    `)};return(c,l=0)=>{s.value=c,r.value=a_(1,l_(0,l*2.7))}}function v1(n,t,e,i){let{box:s,tube:r}=t,o="#211523",a="#d6572c",c="#ffb92b";if(n===0){for(let l of[-1,1])for(let f=0;f<17;f++){let h=(f-8)*4.02,u=l*(Et+4.68+i()*.59),d=i()-.5;for(let x=0;x<(f%2?2:3);x++){let g=.15+x*.58,m=["#ac391c","#7b8499","#86475c","#547276","#cf801f"][Math.floor(i()*5)];s(h,g,u,3.6,.49,1.7,m,d),s(h-.17,g+.29,u,2.1,.35,1.51,o,d),s(h-.17,g+.49,u,1.62,.095,1.49,m,d);for(let p of[-1,1])for(let y of[-1,1])r(h+1.21*p*qo(d)+y*.83*Zr(d),g-.13,u+y*.83*qo(d)-1.21*p*Zr(d),.344,.19,.344,o,d,0,qi/2),r(h+1.21*p*qo(d)+y*.94*Zr(d),g-.13,u+y*.94*qo(d)-1.21*p*Zr(d),.165,.06,.165,"#938785",d,0,qi/2)}}for(let l of[-1,1]){let f=l*15.1,h=-Et-2.62;r(f,.31,h,1.31,1.62,1.31,o),r(f,1.09,h,1.2,.59,1.2,c),s(f,1.9,h,1.53,1.63,1.52,a),s(f,2.09,h+.37,1.23,.91,.93,"#153242");for(let d of[-1,1]){s(f-l*2.05,2.8,h+d*.56,5.5,.42,.36,c,0,-l*.38),s(f-l*2.05,3.38,h+d*.56,5.5,.23,.27,c,0,-l*.38),s(f-l*1.24,2.05,h+d*.65,3.9,.24,.2,"#726676",0,-l*.62);for(let x=0;x<7;x++)s(f-l*(x*.67),2.31+x*.27,h+d*.56,.77,.12,.22,o,0,l*(x%2?.47:-1.2))}let u=f-l*4.6;r(u,3.84,h,.4,1.65,.4,a,0,0,qi/2),r(u,2.44,h,.074,2.74,.074,o),r(u,1.21,h,.94,.34,.94,c),r(u,.97,h,1.12,.22,1.12,o);for(let d of[-1,1])s(u+d*.52,.64,h,.25,.86,.23,a,0,-d*.38);e.tube(f,2.96,h,.19,.26,.19,"#ff322a",0,0,0,!0)}}else if(n===1)for(let l of[-1,1]){for(let f=0;f<31;f++){let h=f*2.36-35,u=l*(Et+7.32+i()*2),d=i()*4;s(h,d-3.4,u,2.13,6,2.52,"#12263f"),s(h,d-.31,u,1.89,.26,2.32,"#1f4460");for(let x=0;x<5;x++)for(let g=0;g<4;g++)i()<.63&&e.box(h+(g-1.5)*.46,d-.75-x*.57,u-l*1.27,.31,.23,.035,x%3?"#38a4df":"#ea62bb",0,0,0,!0);f%3===0&&(s(h,d+.07,u,.067,1.37,.067,"#443551"),e.box(h,d+.76,u,.12,.12,.12,"#ff3465",0,0,0,!0))}for(let f=-4;f<=4;f++){let h=f*6.62,u=l*(Et+1.17),d=l===1?.9:2.13;s(h,d/2,u,.145,d,.18,"#322244"),s(h,d,u,2.81,.38,.41,"#0a1221"),e.box(h,d+.05,u-l*.12,2.5,.26,.24,f%2?"#ff4bbb":"#55f4ff",0,0,0,!0)}}}var Yr=2*Math.PI;function _1(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var b1=[{ink:"#1b1125",deck:"#674332",mid:"#bd8758",light:"#ffd79e",stripe:"#ffbf32",rim:"#ff5d29",led:"#ffe483",sign:"SCRAP YARD"},{ink:"#081929",deck:"#21465d",mid:"#5992b4",light:"#9cf7ff",stripe:"#74e5ec",rim:"#f62d9f",led:"#43f8ff",sign:"OVERPASS"},{ink:"#210f22",deck:"#533040",mid:"#c46e66",light:"#ffe4af",stripe:"#ff9236",rim:"#e43837",led:"#ffdc63",sign:"FOUNDRY"},{ink:"#100e2e",deck:"#131437",mid:"#8981dc",light:"#bee7ff",stripe:"#857aff",rim:"#a44dff",led:"#63dfff",sign:"STRATOS"}];function h_(n){let t=_1(413+n),e=b1[n],i=document.createElement("canvas");i.width=2560,i.height=Math.round(i.width*Et/Nt);let s=i.getContext("2d",{alpha:n>=2});s.translate(i.width/2,i.height/2),s.scale(i.width/(2*Nt),i.height/(2*Et));function r(g){s.beginPath();for(let m=0;m<g.length;m+=2)s.lineTo(g[m],g[m+1])}function o(g,...m){r(m),s.fillStyle=g,s.fill()}function a(g,m,...p){r(p),s.lineWidth=m,s.strokeStyle=g,s.stroke()}function c(g,m,p,y,v){s.fillStyle=g,s.fillRect(m,p,y,v)}function l(g,m,p,y,v=0,_=0,b=Yr){s.beginPath(),s.arc(m,p,y,_,b),v?(s.lineWidth=v,s.strokeStyle=g,s.stroke()):(s.fillStyle=g,s.fill())}function f(g,m,p,y,v,_){s.save(),s.translate(m,p),s.scale(1/100,1/100),s.font="900 "+y*100+'px Impact, "Arial Black", sans-serif',s.fillStyle=_,s.textAlign="center",s.textBaseline="middle",s.fillText(g,0,0,v*100),s.restore()}function h(g,m,p,y,v){s.save(),s.translate(g,m),s.scale(p,y);let _=s.createRadialGradient(0,0,0,0,0,1);_.addColorStop(0,v),_.addColorStop(1,v.slice(0,7)+"00"),c(_,-1,-1,2,2),s.restore()}c(e.deck,-Nt,-Et,Nt*2,Et*2);let u=e.ink,d=e.light;if(n===3?m1({ctx:s,rect:c,shape:o,line:a,halo:h,stencil:f,circle:l,rand:t}):x1(n,{ctx:s,rect:c,shape:o,line:a,halo:h,stencil:f,circle:l,rand:t}),n===0){for(let m=0;m<34;m++){let p=t()*2*Nt-Nt,y=t()*2*Et-Et;s.save(),s.translate(p,y),s.rotate(t()*Yr),a(u+"55",.026,0,0,.36,.07,.51,-.08,.65,.02,.96,-.11,1.05,-.07,1.44,-.35),a(u+"42",.024,.65,.02,.71,.19,.99,.31),s.restore()}s.save(),s.rotate(-.15),s.globalAlpha=.52,l(u+"95",0,0,4.78),l(e.mid+"8a",0,0,4.65,.1);for(let m=0;m<12;m++){let p=Yr*m/12;l(m%3?e.mid+"71":d+"75",0,0,4.97,.27,p,p+.47)}for(let m=0;m<54;m++){let p=Yr*m/54;a(e.mid+"75",.038,Math.cos(p)*4.36,Math.sin(p)*4.36,Math.cos(p)*4.58,Math.sin(p)*4.58)}for(let m=0;m<2;m++){s.save(),s.scale(m?-1:1,1);for(let p=0;p<3;p++){let y=9.8-.78*p,v=-1.12+p*.75;o(e.mid+"74",5.3,v,y,v,y-.55,v+.47,5.25,v+.47)}s.restore()}let g=[-3.12,-3.1,-1.29,-2.12,-.21,-2.29,1.28,-2.11,3.12,-3.1,2.75,-.62,3.37,.65,2.71,.59,3.2,1.31,1.44,2.16,.18,2.46,-1.35,2.18,-3.2,1.31,-2.68,.59,-3.37,.65,-2.75,-.62];a(e.mid,.32,...g,...g.slice(0,2)),o(u,...g);for(let m of[-1,1])s.save(),s.scale(m,1),o(e.mid,.28,.6,2.29,-.48,2.02,.52,1.56,.94,.91,1.04),o(u,1.14,-.08,1.44,.1,1.47,.71,1.21,.44),o(e.mid,1.89,-2.08,2.74,-2.56,2.55,-1.51),s.restore();o(e.mid,-.39,1.22,.39,1.22,0,1.6),o(e.mid,-2.99,-1.25,-1.17,-1.74,1.31,-1.78,2.95,-1.25,2.96,-.68,1.15,-1.05,-1.14,-1.07,-2.98,-.68),o(e.mid,2.84,-1.15,3.91,-2.28,5.39,-2.65,4.9,-1.81,5.65,-1.7,4.5,-1.38),s.restore();for(let m of[-1,1])s.save(),s.translate(m*13.05,m*3.9),s.transform(1,0,-.16,1,0,0),f("0"+(1+n),0,-.18,2.74,3.1,e.mid+"89"),f(e.sign,0,1.48,.49,3.2,e.mid+"ae"),c(e.mid+"82",-1.5,-1.48,3,.09),s.restore()}for(let g=0;g<(n===0?24:n===3?0:7);g++){let m=(t()-.5)*56,p=(t()-.5)*34,y=3+t()*9,v=Yr*t(),_=v+.45+t()*1.54;for(let b of[-.55,.55])l(u+"45",m,p,y+b,.32,v,_),l(u+"25",m,p,y+b+.07,.047,v,_),s.setLineDash([.09,.16]),l(u+"29",m,p,y+b-.045,.135,v,_),s.setLineDash([])}for(let g=0;g<4;g++){s.save(),s.rotate(g*Math.PI/2);let m=g%2?Nt:Et,p=g%2?Et:Nt,y=g%2?9:16,v=s.createLinearGradient(0,-m,0,-m+4.1);v.addColorStop(0,u+"e2"),v.addColorStop(1,u+"00"),c(v,-p,-m,2*p,4.1);for(let _=0;_<y;_++)h(-p+(_+.5)*2*p/y,-m,3,2.74,_%2?e.led+"51":e.rim+"90");c(e.stripe+"9e",-p,-m+.53,p*2,.057);for(let _=-p+.58;_<p-.8;_+=.69)o(e.stripe+"84",_,-m+.11,_+.37,-m+.11,_+.15,-m+.4,_-.22,-m+.4);s.restore()}for(let g=0;g<28;g++){let m=t()*2*Nt-Nt,p=t()*2*Et-Et;s.save(),s.translate(m,p),s.rotate(-.41),s.fillStyle=u+"36",s.beginPath();for(let y=0;y<9;y++)for(let v=0;v<17-y;v++){let _=v*.14+y%2*.07,b=y*.126,w=.056*(1-y/10)*(1-v/24);s.moveTo(_+w,b),s.arc(_,b,w,0,Yr)}s.fill(),s.restore()}for(let g of[u+"51",d+"26"]){s.fillStyle=g;for(let m=0;m<11e3;m++){let p=(t()-.5)*2*Nt,y=(t()-.5)*2*Et;s.fillRect(p,y,.02+t()**5*.13,.013+t()*.037)}}let x=new Oi(i);return x.colorSpace=rn,x.anisotropy=2,x}function Xh(){let n=[],t=[],e=[],i=new z,s=new z,r=new Gt,o=new Ge,a=new Cn(1,1,1,10),c=new oe,l=new Nn,f=new z,h=new z;function u(x,g,m,p,y,v,_,b,w=0,T=0,E=0,M=!1){let S=n.length/3,{position:C,normal:I}=x.attributes;l.setFromEuler(new Ye(E,w,T,"YXZ")),c.compose(h.set(g,m,p),l,f.set(y,v,_)),r.set(b);for(let F=0;F<C.count;F++){i.fromBufferAttribute(C,F).applyMatrix4(c),s.fromBufferAttribute(I,F).applyQuaternion(l);let B=M?1:.32+Math.max(0,s.y*.7+s.z*.23-s.x*.34);n.push(i.x,i.y,i.z),t.push(r.r*B,r.g*B,r.b*(.18+.82*B))}let O=x.index.array;for(let F=0;F<O.length;F++)e.push(O[F]+S)}function d(){let x=new ve;return x.setAttribute("position",new qt(n,3)),x.setAttribute("color",new qt(t,3)),x.setIndex(e),new pe(x,new Re({vertexColors:!0}))}return{box:(...x)=>u(o,...x),tube:(...x)=>u(a,...x),mesh:d}}function f_(n){let t=b1[n],e=_1(287+n),i=new Pe,s=y1(n,i,h_(n)),r=Xh(),o=Xh(),a=Xh(),c="#0e0b20",l=["#6a4750","#263655","#503142","#383277"][n],f="#9187a7";n!==3&&r.box(0,-2.34,0,120,.5,90,t.ink),n<2&&r.box(0,-1.03,0,Nt*2+1.33,2,Et*2+1.3,c);for(let m=0;m<4;m++){let E=function(S,C,I,O,F,B,k,D=0,V=!1,P=!1){let U=S*y+(I+b)*v,W=S*v-(I+b)*y,H=V?o:r;(P?H.tube:H.box)(U,C,W,O,F,B,k,D-p,0,0,V)},p=m*Math.PI/2,y=Math.cos(p),v=Math.sin(p),_=m%2?Et:Nt,b=m%2?Nt:Et,w=m%2?9:16,T=_*2/w,M=(S,C,I,O,F,B)=>E(S,C,I,O,F,O,B,0,!1,!0);E(0,.07,.43,2*_,.21,.9,c);for(let S=0;S<w;S++){let C=-_+T*(S+.5);if(n===0){E(C,.285,.35,T-.08,.57,.71,S%2?"#965124":"#b06a28");for(let I=0;I<6;I++)E(C+(I-2.5)*.56,.374,.033,.25,.3,.115,c)}else E(C,.275,.37,T-.08,.52,.75,l);if(E(C,.485,.33,T-.14,.14,.62,t.mid),E(C,.514,.24,T-.5,.14,.54,c),n===0)for(let I=0;I<6;I++)E(C+(I-2.5)*.57,.625,.25,.31,.04,.48,t.stripe,.5,!0);else E(C,.58,.25,T-.65,.05,.19,S%2?t.led:t.rim,0,!0);if(E(C,.301,-.028,T-.53,.12,.06,S%2?t.led:t.rim,0,!0),n!==0)for(let I=0;I<3;I++)E(C-.36+I*.36,.626,.255,.2,.052,.54,c,.51),E(C-.36+I*.36,.661,.255,.116,.022,.44,t.stripe,.51);if(E(C-T/2,.38,.47,.54,.79,1.01,c),E(C-T/2,.74,.47,.39,.17,.8,l),E(C-T/2,.841,.47,.27,.05,.44,t.stripe),S%2===0){E(C,.04,1.45,T-.09,.18,1.4,l);for(let I=0;I<9;I++)E(C+(I-4)*.38,.147,1.45,.23,.06,1.2,c)}if(n===0){let I=2.36+e()*1.4;if(E(C,-1.35,I,T+.24,1.5,6.6,t.ink),S%3===1){let O=.4+e()*.82,F=S%2?t.rim:"#c4554c";E(C,O-.81,I,T-.1,1.62,2.46,F),E(C,O,I,T-.21,.07,2.3,t.ink);for(let B=0;B<9;B++)E(C+(B-4)*.405,O+.03,I,.29,.14,2.23,F),E(C+(B-4)*.405,O-.67,I-1.224,.25,1.12,.045,F);E(C+.68,O+.13,I,.96,.03,.53,c),E(C+.68,O+.154,I,.61,.03,.11,t.stripe)}else for(let O=0;O<3;O++){let F=C+(O-1)*1.22,B=I+e()*1.4-.7;if(O===1){M(F,.12,B,.5,1.37,"#b34743");for(let k of[-.3,.47,.805])M(F,k,B,.54,.11,c);M(F,.88,B,.4,.05,t.stripe),M(F+.23,.93,B,.085,.06,c)}else{let k=2+Math.floor(e()*4);for(let D=0;D<k;D++)M(F,-.4+D*.35,B,.59,.32,D%2?"#28223f":"#37304c");M(F,-.56+k*.35,B,.345,.07,c),M(F,-.53+k*.35,B,.23,.05,l)}}if(S%4===0&&m!==2){E(C,.51,4.26,.16,2.61,.17,l),E(C,1.78,4.26,2.32,.64,.18,c);for(let O=0;O<4;O++)E(C+.51*(O-1.5),1.78,4.12,.4,.35,.1,t.stripe,0,!0)}for(let O=0;O<7;O++)E(C+e()*2-1,-.2+e()*.8,5+e()*4,.6+e()*2.5,.25+e(),.45+e(),O%2?l:c,e()*3)}else if(n===1)if(E(C,-1.73,4.6,.27,.42,7.6,l),m%2){if(S%2===0){E(C,-1.75,4,T+.04,.25,6.4,"#112b4a");for(let I=0;I<18;I++)E(C+(e()-.5)*3.4,-1.59,1.1+e()*4,.21+e()*.41,.029,.06,I%2?"#235373":"#32729a",0,!0);for(let I of[-1,1]){E(C+I*.93,-.98,3,1.47,1.68,3.26,"#142442");for(let O=0;O<5;O++)for(let F=0;F<3;F++)E(C+I*.93+.4*(F-1),-.12,1.86+O*.53,.28,.07,.21,O%2?"#1a7b9b":"#ac438f",0,!0)}continue}E(C,-.51,3.8,T-.21,2.01,3.5,t.ink),E(C,.48,3.8,T-.56,.21,3.27,t.deck),E(C,.61,3.8,T-1.26,.14,2.6,c);for(let I=0;I<8;I++)E(C+(I-3.5)*.28,.72,3.8,.12,.14,2.36,t.deck);E(C,1.31,1.84,.17,2.84,.19,l),E(C,2.72,1.84,1.29,.21,.3,c),E(C,2.76,1.75,1.1,.18,.21,t.led,0,!0)}else for(let I=-3;I<=3;I++)E(C+I*.56,-.89,3.88,.21,.19,3.67,t.deck);else if(n===3)E(C,-.45,.7,T-.26,1.08,1.36,l),E(C,-.32,1.39,T-.66,.21,.08,t.rim,0,!0),S%3===0&&(E(C,.44,1.05,1.36,.41,.65,c),E(C,.65,1.05,.99,.11,.31,t.led,0,!0));else{E(C,-1.6,4.6,T+.05,.36,8,"#a63217",0,!0);for(let I=0;I<8;I++)E(C+(e()-.5)*T,-1.37,1+e()*6,e()*1.4+.38,.07,.06+e()*.16,I%2?"#ff7621":"#d95125",.16,!0);if(E(C,-.71,2,T-.55,.26,.31,c),S%2===0){M(C,-.39,3.75,1.3,2.42,l),M(C,.87,3.75,1.48,.27,c),M(C,1.03,3.75,1.26,.13,"#c85024"),M(C,1.14,3.75,1.09,.16,c),E(C,1.25,3.75,.91,.09,.91,"#ff742a",0,!0,!0),E(C,1.33,3.75,.63,.1,.63,t.led,0,!0,!0);for(let I of[-1,1])E(C+I*1.05,.29,2.82,.39,1.71,.38,t.deck)}else{for(let I=-1;I<=1;I++)E(C+I*.86,-.53,4.36,.71,.81,6.47,I?l:t.deck),E(C+I*.86,-.08,4.46,.08,.13,6.33,I?"#ac3924":"#ff9633",0,!0);for(let I=0;I<4;I++)E(C,.06,2.5+1.2*I,2.81,.19,.25,c)}}}if(n===1&&!(m%2))for(let S of[-1,1])E(0,-.64,3.87+S*1.16,100,.29,.21,f),E(0,-.48,3.87+S*1.16,100,.08,.09,t.led,0,!0);if(n!==3)for(let S=0;S<3;S++)E(0,-.74+S*.42,7+S*.52,2*_+6,.36,.42,l)}for(let m of[-1,1])for(let p of[-1,1]){let y=m*(Nt+1.48),v=p*(Et+1.3);r.box(y,-.62,v,2.88,1.9,2.53,c),r.box(y,.36,v,2.72,.12,2.38,l),r.tube(y,.46,v,1.14,.085,1.14,t.mid),r.tube(y,.53,v,1.04,.103,1.04,c);for(let _=0;_<8;_++){let b=Yr*_/8;r.box(y+Math.cos(b)*.6,.614,v+Math.sin(b)*.6,.67,.076,.225,f,-b+.44)}r.tube(y,.665,v,.31,.124,.31,c),o.tube(y,.745,v,.19,.05,.19,t.stripe,0,0,0,!0);for(let _=-4;_<=4;_++)r.box(y+.2*_,.81,v,.05,.04,2.23,c);for(let _ of[-1.16,1.16])for(let b of[-.96,.96])r.tube(y+_,.47,v+b,.098,.135,.098,f)}let h=n===3?g1(i,r,o,Xh,e):null;v1(n,r,o,e),i.add(r.mesh());let u=o.mesh();i.add(u);let d=[];if(n===1){for(let p=-2;p<=2;p++){let y=8.3*p;a.box(y,-.04,0,8.12,1.44,2.68,"#2b7393"),a.box(y,.52,0,8.08,.79,2.6,"#486483"),a.box(y,.96,0,6.94,.17,2,c),a.box(y,1.05,0,6.2,.19,1.73,t.deck),a.box(y,.38,1.32,7.6,.61,.1,c);for(let v=0;v<8;v++)a.box(y+(v-3.5)*.91,.39,1.4,.74,.37,.08,v%3?t.led:t.rim,0,0,0,!0);for(let v of[-1,1])a.box(y,.98,v*1.16,7.57,.07,.086,t.led,0,0,0,!0)}let m=a.mesh();d.push(m,m.clone()),i.add(...d)}let x=[];if(n===2){for(let p=0;p<90;p++){let y=(e()-.5)*63,v=(e()>.5?-1:1)*(Et+1.26+e()*4);a.box(y,e()*3.5-1.1,v,.036,.07+e()*.2,.05,"#ffbe48",0,-.32,0,!0)}let m=a.mesh();x.push(m,m.clone()),i.add(...x)}function g(m,p){s(m,p),h&&h(m),u.material.color.setScalar(.76+.14*Math.sin(4.6*m)+.09*Math.sin(9.2*m)),d.forEach((y,v)=>y.position.set(((m*18+v*63)%129-64.5)*(v===0?1:-1),0,v===0?-Et-3.87:Et+3.87)),x.forEach((y,v)=>y.position.set(.39*Math.sin(m+v*3),(m*1.95+2*v)%4-2,0))}return{group:i,tick:g}}function u_(n){let e=new yn(new Fe(1,1).rotateX(-Math.PI/2),new Re({color:"#080416",transparent:!0,opacity:.36,depthWrite:!1}),224);e.frustumCulled=!1,e.count=0,n.add(e);let i=new He,s=0,r=0,o=0;return(a,c)=>{if(c){r=a.x,o=a.y,e.count=0,s=0;return}let l=a.x-r,f=a.y-o,h=Math.hypot(l,f);if(!(h<.25)){if(h<4&&(a.dash>0||Math.abs(Math.sin(Math.atan2(f,l)-a.a))>.35)){for(let u of[-.69,.69])i.position.set(r+l*.5+f*u/h,.008,o+f*.5-l*u/h),i.rotation.y=-Math.atan2(f,l),i.scale.set(h+.028,1,.28),i.updateMatrix(),e.setMatrixAt(s,i.matrix),s=(s+1)%224;e.count=Math.min(224,e.count+2),e.instanceMatrix.needsUpdate=!0}r=a.x,o=a.y}}}function M1(n){let t=[],e=u_(n),i=-1,s=null;function r(o){if(t[o])return;let a=f_(o);t[o]=a,a.group.visible=!1,n.add(a.group)}r(0),t[0].group.visible=!0,i=0;for(let o of[1,2,3])typeof requestIdleCallback=="function"?requestIdleCallback(()=>r(o),{timeout:o*2700}):setTimeout(()=>r(o),o*1750);return(o,a)=>{if(!o)return;let c=Math.min(o.wave,3),l=i!==c;l&&(t[i].group.visible=!1,r(c),t[c].group.visible=!0,i=c),t[i].tick(o.t,o.field?.chill||0),e(o.p,l||s!==o),s=o}}var{PI:$i,sin:Ze,cos:Jr,max:d_,min:nd}=Math,he=$i/2,Yh=$i*2,mn=[-1,1],ut=1182757,Mn=3154759,Hn=5850990,De=10524095,Gn=16771786,id=12077302,Zh=7872957,qh=16729484,en=16065345,Vn=16732456,Je=16757539,nn=16771672,yi=5570559,cr=16776170;function p_(n){let t=[],e=[],i=[],s=[],r=[],o=new oe,a=new Gt,c=new z,l=new ee,f=![w1,A1,E1,C1,R1].includes(n),h=new Ye,u=new Nn;function d(F,B,k,D=0,V=0,P=0,U=1,W=1,H=1){return u.setFromEuler(h.set(D,V,P)),new oe().compose(new z(F,B,k),u,new z(U,W,H))}function x(F,B,k,D,V,P,U){let W=o;o=o.clone().multiply(d(F,B,k,D,V,P)),U(),o=W}function g(F,B,k,D){a.set(B),k.premultiply(o);let V=F.attributes.position,P=F.index,U=F.attributes.normal;l.getNormalMatrix(k);let W=B===De||B===Hn||B===Je||B===Gn?1:B===ut?.2:.58;for(let H=0,$=P?P.count:V.count;H<$;H++)c.fromBufferAttribute(V,P?P.getX(H):H).applyMatrix4(k),t.push(c.x,c.y,c.z),e.push(a.r,a.g,a.b),i.push(D||0),r.push(W),c.fromBufferAttribute(U,P?P.getX(H):H).applyNormalMatrix(l),s.push(c.x,c.y,c.z);F.dispose()}function m(F,B,k,D,V,P,U,W=0,H=0,$=0,ot=0){g(new Ge(V,P,U),F,d(B,k,D,W,H,$),ot)}function p(F,B,k,D,V,P,U=V,W=10,H=0,$=0,ot=0){g(new Cn(U,V,P,f&&W>=10?18:W),F,d(B,k,D,H,0,$),ot)}function y(F,B,k,D,V,P=V,U=V,W=1,H=0){g(new cs(1,W+(f?2:0)),F,d(B,k,D,0,0,0,V,P,U),H)}function v(F,B,k,D,V,P,U,W=.08){let H=nd(W,V*.35,U*.35),$=V/2,ot=U/2,gt=new Bi;gt.moveTo(-$+H,-ot);for(let[wt,Z]of[[$-H,-ot],[$,-ot+H],[$,ot-H],[$-H,ot],[-$+H,ot],[-$,ot-H],[-$,-ot+H]])gt.lineTo(wt,Z);gt.closePath();let K=Math.min(P*.21,H*.34,.052),ct=new ls(gt,{depth:P-K*1.6,bevelEnabled:!0,bevelOffset:-K,bevelSize:K,bevelThickness:K*.8,bevelSegments:f?2:1,steps:1});g(ct,F,d(B,k-P/2+K*.8,D,-he,0,0))}function _(F,B,k,D,V,P,U=0){g(new gi(V,P,f?7:4,f?24:13),F,d(B,k,D,he),U)}function b(F,B,k,D,V=.55,P=en){x(F,B,k,0,0,-V,()=>{if(p(ut,0,0,0,D*1.32,D*.47,D*1.19,16),p(Hn,0,D*.22,0,D*1.16,D*.15,D*1.07,16),_(ut,0,D*.31,0,D*.955,D*.112),p(P===nn?15550218:11472971,0,D*.29,0,D*.9,D*.15,D*.84,15),y(P,0,D*.34,0,D*.79,D*.27,D*.79,1,.91),y(ut,0,D*.55,0,D*.39,D*.105,D*.416,1),y(P===nn?16738050:16720690,0,D*.637,0,D*.222,D*.055,D*.22,1,1),y(cr,-.24*D,D*.653,.28*D,.21*D,.062*D,.193*D,1,1),f){_(P,0,D*.365,0,D*.917,D*.034,1);for(let U=0;U<8;U++)x(0,0,0,0,U*$i/4,0,()=>{m(U%4?De:Gn,D*1.099,D*.309,0,D*.103,D*.037,D*.162)});y(cr,.396*D,D*.55,-.382*D,.067*D,.037*D,.096*D,1,1)}})}function w(F,B,k,D=.055){p(ut,F,B,k,D*1.32,.045,D*1.32,6),p(De,F,B+.023,k,D,.04,D*.77,6),m(Mn,F,B+.044,k,D*1.31,.007,D*.34,0,.6)}function T(F,B,k,D,V){p(ut,F,B,k,D,D*1.6,D,10,0,he),p(Hn,F-D*.51,B,k,D*1.1,D*.75,D*.97,10,0,he),p(V,F-D*.43,B,k,D*1.13,D*.21,D*1.13,10,0,he,1.1),p(ut,F-D*.9,B,k,D*.75,D*.21,D*.8,10,0,he),p(V,F-D*1.38,B,k,D*.56,D*1.05,0,8,0,he,1.25)}function E(F,B,k=.048,D=0){let V=new Ti(B.map(P=>new z(...P)));g(new zi(V,f?14:6,k,f?7:4,!1),F,d(0,0,0),D)}function M(F,B,k,D,V,P){x(F,B,k,V*he,0,0,()=>{if(p(ut,0,0,0,D,D*.52,D*.91,14),p(P,0,.29*D,0,D*.87,D*.12,D*.75,14),p(Mn,0,.37*D,0,D*.697,D*.091,D*.619,12),p(De,0,.435*D,0,D*.383,D*.164,D*.316,8),p(ut,0,.535*D,0,D*.201,D*.05,D*.153,6),f){_(De,0,.278*D,0,.879*D,.041*D);for(let U=0;U<6;U++)x(0,0,0,0,U*Yh/6,0,()=>{m(U%2?Hn:De,.539*D,.414*D,0,.296*D,.08*D,.139*D,0,.279)})}})}function S(F,B,k,D,V,P,U=De){v(ut,F,B,k,D,.054,V,.058);for(let W=0;W<P;W++){let H=(W-(P-1)/2)*D/(P+.35);m(U,F+H,B+.041,k,D/(P+.35)*.62,.06,V*.854,0,0,.342)}}function C(F,B,k,D,V=0,P=7,U=0){let W=new z(...B),H=new z(...k),$=H.clone().sub(W),ot=$.length(),gt=new Nn().setFromUnitVectors(new z(0,1,0),$.normalize()),K=new oe().makeRotationFromQuaternion(gt).setPosition(W.lerp(H,.5));g(new Cn(V,D,ot,P),F,K,U)}function I(F,B,k,D,V=0){let P=new Bi;D.forEach(([H,$],ot)=>ot?P.lineTo(H,-$):P.moveTo(H,-$)),P.closePath();let U=Math.min(k*.17,.019),W=new ls(P,{depth:k-2*U,bevelEnabled:!0,bevelSize:U,bevelThickness:U,bevelOffset:-U,bevelSegments:1});g(W,F,d(0,B-k*.5+U,0,-he),V)}n({box:m,drum:p,ball:y,hull:v,eye:b,rim:_,rivet:w,turbine:T,mount:x,pipe:E,hub:M,fins:S,horn:C,plate:I});let O=new ve;return O.setAttribute("position",new qt(t,3)),O.setAttribute("color",new qt(e,3)),O.setAttribute("lamp",new qt(i,1)),O.setAttribute("normal",new qt(s,3)),O.setAttribute("finish",new qt(r,1)),O.computeBoundingSphere(),O}function w1({mount:n,pipe:t,hub:e,fins:i,drum:s,ball:r,eye:o,box:a}){r(ut,0,.58,0,.515,.465,.505),s(Zh,0,.47,0,.373,.2,.475),r(id,-.096,.692,0,.438,.391,.496),r(ut,.159,.732,0,.379,.29,.455),o(.263,.884,0,.279,.679),n(-.268,1.013,0,0,0,.31,()=>{s(ut,0,.073,0,.045,.233,.025,7),r(qh,0,.206,0,.071,.071,.071,0,1)});for(let c of mn)a(Zh,-.052,.899,c*.294,.344,.136,.239,c*.55,-c*.31),a(15829247,-.093,.961,c*.302,.24,.048,.176,c*.55,-c*.31),e(-.055,.59,c*.463,.259,c,id),a(ut,-.291,.897,c*.26,.106,.051,.21,c*.447,0,.401),a(cr,-.28,.93,c*.271,.044,.036,.158,c*.447,0,.401,.8),s(De,-.047,.602,c*.605,.158,.333,0,6,he*c),a(16401919,-.374,.65,c*.178,.145,.055,.133,0,0,.63,1)}function A1({mount:n,pipe:t,hub:e,fins:i,hull:s,drum:r,box:o,eye:a,turbine:c}){s(ut,0,.414,0,1.29,.424,.844,.19),s(13310007,0,.568,0,1.16,.275,.718,.176);for(let l of mn){c(-.33,.46,l*.378,.22,Vn),e(.139,.41,l*.402,.239,l,en),r(ut,-.324,.88,l*.35,.144,.574,.008,4,l*.148,.58),r(Vn,-.318,.911,l*.355,.108,.477,.014,4,l*.159,.58),o(Je,-.387,.826,l*.439,.127,.039,.168,0,-l*.449,-.216);for(let f=0;f<2;f++)o(ut,-.16+f*.112,.787,l*.171,.06,.047,.131,0,-l*.362);o(ut,-.228,.69,l*.386,.722,.197,.207,0,-l*.45,-.216),o(en,-.243,.748,l*.39,.675,.153,.153,0,-l*.45,-.216),r(ut,.514,.409,l*.336,.197,.659,.01,5,0,-he),r(Gn,.623,.436,l*.336,.121,.537,0,5,0,-he)}s(Vn,-.177,.693,0,.737,.163,.489,.121),o(Gn,-.188,.778,0,.598,.023,.083),a(.296,.73,0,.22,.403,nn),o(ut,.569,.55,0,.21,.11,.32)}function E1({mount:n,pipe:t,hub:e,fins:i,hull:s,box:r,drum:o,rivet:a}){s(ut,.01,.476,0,1.77,.673,1.772,.25),s(Hn,.04,.785,0,1.52,.251,1.65,.247);for(let c of mn){s(ut,0,.423,c*.826,1.56,.654,.454,.21);for(let l=-2;l<=2;l++)r(Mn,l*.279,.701,c*.845,.195,.155,.412);s(ut,-.327,.99,c*.614,1,.38,.693,.155),s(Je,-.331,1.14,c*.614,.907,.238,.574,.136),a(-.596,1.267,c*.703,.062);for(let l of[-.472,0,.472])e(l,.393,c*.988,.247,c,Je);t(Mn,[[-.783,.952,.284*c],[-.92,1.211,.369*c],[-.573,1.309,.559*c],[-.324,1.204,.746*c]],.071);for(let l of[-.252,-.116])r(Vn,l,1.286,.699*c,.084,.03,.354,0,-c*.451);o(Hn,.925,.542,c*.727,.235,.227,.198,8,0,-he),s(ut,.599,.627,c*.759,.826,.599,.56,.137),s(Je,.606,.873,c*.759,.76,.228,.491);for(let l of[.47,.749])r(ut,l,.996,c*.751,.121,.029,.443,0,-c*.399);o(De,1.02,.566,c*.752,.125,.39,.014,6,0,-he)}s(ut,.058,1.043,0,1.249,.578,.894,.198),s(Vn,-.141,1.26,0,.802,.299,.833,.131);for(let c=-1;c<=1;c++)r(Mn,-.146+c*.186,1.418,0,.09,.036,.533);for(let c of mn)r(en,.419,1.337,c*.21,.13,.051,.335,0,-c*.331,-.132,1.36);r(Hn,.715,.87,0,.256,.418,.76);for(let c=-2;c<=2;c++)r(ut,.855,.916,c*.127,.058,.258,.078)}function C1({mount:n,pipe:t,hub:e,fins:i,ball:s,hull:r,box:o,eye:a,drum:c}){s(ut,-.184,.856,0,.578,.383,.44),s(14755984,-.232,.933,0,.488,.364,.412);for(let l of mn){r(ut,.01,.884,l*.447,.744,.28,.278,.106),r(qh,.037,.978,l*.449,.677,.206,.239,.083),o(ut,-.414,1.035,l*.529,.866,.099,.285,-l*.281,l*.502,-.233),o(16757503,-.439,1.078,l*.538,.798,.08,.222,-l*.281,l*.502,-.233),a(.113,1.16,l*.187,.148,.42,nn),t(ut,[[-.34,1.121,.191*l],[-.278,1.456,.375*l],[.079,1.529,.544*l]],.032),s(yi,.079,1.529,l*.544,.083,.085,.083,1,1);for(let f of[-.213,-.054,.105])o(Mn,f,1.088,l*.444,.079,.032,.223,0,-l*.376);o(qh,-.622,1.133,l*.629,.142,.105,.219,-l*.281,l*.502,-.233)}c(ut,.546,.869,0,.176,.96,.149,8,0,-he),c(De,.651,.872,0,.119,.422,.109,8,0,-he);for(let l=0;l<3;l++)c(l===1?yi:Mn,.43+l*.132,.87,0,.178,.061,.172,9,0,-he,l===1?.9:0);c(qh,.923,.87,0,.156,.166,.177,8,0,-he,1),c(ut,1.022,.869,0,.105,.042,.105,8,0,-he)}function R1({ball:n,mount:t,pipe:e,hub:i,fins:s,drum:r,box:o,rim:a}){r(14621473,0,.518,0,.501,.895,.501,12);for(let c of[.15,.853])r(ut,0,c,0,.561,.159,.561,12);r(Vn,0,.508,0,.518,.419,.518,12),r(ut,0,.94,0,.54,.189,.494,12),r(16726794,0,1.048,0,.456,.059,.46,12,0,0,.64),a(nn,0,1.07,0,.407,.035,1);for(let c=0;c<10;c++)t(0,0,0,0,c*Yh/10,0,()=>{o(ut,.507,.536,0,.062,.518,.063),o(Je,.526,.837,0,.081,.102,.147,0,0,-.148),o(Hn,.533,.169,0,.066,.074,.189)});e(ut,[[.229,1.079,.263],[.439,1.316,.331],[.611,1.277,.182]],.043),n(nn,.611,1.277,.182,.089,.091,.089,1,1),r(nn,0,1.097,0,.386,.044,.386,3,0,0,1),o(ut,0,1.14,.045,.111,.062,.189),o(ut,0,1.14,-.151,.111,.063,.076);for(let c of mn)o(nn,c*.275,.529,.431,.151,.26,.089,0,.569*c,-.313,1)}function m_({mount:n,pipe:t,hub:e,fins:i,hull:s,drum:r,box:o,eye:a,rivet:c,turbine:l,ball:f}){s(ut,-.13,.689,0,3.281,1.023,2.539,.487),s(11276588,-.26,1.132,0,2.84,.95,2.518,.459);for(let h of mn){l(-1.196,.799,h*.68,.424,Vn),e(-.699,.663,h*1.469,.631,h,en),e(.355,.673,h*1.449,.566,h,en),e(-.604,1.586,h*1.647,.458,h,Hn);for(let u=0;u<2;u++){let d=h*(.573+u*.234);t(ut,[[-.589,1.744,d],[-1.471,1.922,d],[-1.767,1.571,d],[-1.539,.849,d]],.117),t(u?De:Je,[[-1.089,1.889,d],[-1.521,1.947,d],[-1.788,1.561,d],[-1.511,.872,d]],.062)}for(let u=0;u<3;u++)o(u===1?Je:Gn,-.42-u*.192,1.882,h*1.71,.095,.336,.029,0,0,-.294);n(-1.481,1.447,h*1.136,h*.29,0,.28,()=>{r(ut,0,.142,0,.229,.669,.212,12),r(De,0,.427,0,.247,.137,.254,16),r(ut,0,.509,0,.189,.078,.19,16),r(Vn,0,.55,0,.117,.018,.117,14,0,0,1)}),o(Mn,-.124,.724,h*1.341,2.146,.74,.633);for(let u=-2;u<=2;u++)o(ut,u*.417,1.13,h*1.349,.308,.151,.661);s(ut,-.626,1.54,h*1.31,1.445,.859,.94,.224),s(en,-.69,1.819,h*1.305,1.23,.597,.803,.176);for(let u of[-1.03,-.777,-.525])o(ut,u,2.128,h*1.31,.152,.047,.669,0,-h*.346);c(-.259,2.129,h*1.377,.098),r(ut,-.523,2.308,h*.853,.649,1.597,.064,4,h*.428,.646),r(en,-.472,2.37,h*.85,.456,1.453,0,4,h*.428,.646),r(nn,-.316,2.408,h*.852,.267,1.071,0,4,h*.428,.646)}s(ut,.21,1.646,0,2.35,1.288,2.049,.539),s(en,-.078,2.121,0,1.459,.565,2.015,.339);for(let h of mn){a(.828,2.214,h*.512,.339,.504,nn),o(12720696,.511,2.523,h*.504,.325,.18,.932,0,h*.384,-.274),o(en,.55,2.616,h*.505,.286,.051,.844,0,h*.384,-.274),s(en,1.064,1.619,h*.84,.882,.59,.429,.114),c(1.247,1.918,h*.859,.094),e(.193,1.754,h*1.063,.393,h,Je),t(Hn,[[.236,1.768,1.069*h],[.466,1.178,1.086*h],[1.024,1.13,1.018*h],[1.416,1.349,.776*h]],.105);for(let u=0;u<3;u++)o(Je,.995-u*.126,1.722,h*1.059,.082,.309,.062,0,0,-.43);f(Mn,1.984,1.832,.223*h,.048,.119,.119,1);for(let u=0;u<3;u++)f(ut,1.512+u*.143,1.519,.797*h,.059,.049,.038,1);r(14995116,1.578,1.021,.694*h,.032,.605,.171,7,0,-.154)}s(Hn,1.424,1.424,0,1.013,.694,1.616,.221),s(ut,1.633,1.762,0,.754,.527,.891,.184),f(De,1.608,2.024,0,.155,.05,.301,0);for(let h of mn)r(Gn,1.861,.979,h*.641,.019,.951,.224,6,0,-.339),r(Gn,1.897,1.178,h*.297,.036,.453,.119,6);i(-.784,2.281,0,.541,.754,4),s(ut,-.272,2.409,0,.927,.059,.743,.129);for(let h=-1;h<=1;h++)o(nn,-.272+h*.28,2.442,0,.147,.055,.536,0,0,0,.91)}function S1(n){return({hull:t,drum:e,box:i,rivet:s,hub:r,mount:o,pipe:a})=>{r(.021,.017,n*.328,.421,n,en),e(De,.551,.05,n*.389,.093,.876,.097,12,0,-he),e(ut,.812,.05,n*.389,.127,.452,.115,12,0,-he),a(Mn,[[-.113,-.136,.271*n],[-.397,.271,.44*n],[-.158,.586,.549*n],[.558,.236,.428*n]],.073),t(ut,.429,0,0,1.535,.886,.843,.231),t(13046325,.576,.273,0,1.113,.572,.784,.209),e(ut,.072,.492,0,.501,.276,.465,10),e(De,.072,.653,0,.397,.178,.34,10),e(Mn,.072,.774,0,.214,.107,.201,8);for(let c of[.405,.731])i(nn,c,.589,0,.162,.064,.602,0,.394*n);s(.935,.567,0,.09);for(let c=0;c<8;c++)o(.072,.755,0,0,c*$i/4,0,()=>i(De,.214,0,0,.084,.063,.068));i(en,.072,.846,0,.177,.042,.055,0,0,0,1);for(let c of mn)i(ut,1.264,.09,.245*c,.612,.468,.351,0,-.466*c),e(Gn,1.61,.083,.263*c,.247,.911,.027,5,0,-he)}}function g_({hull:n,drum:t}){n(ut,1.377,.614,0,1.307,.423,1.482,.196),n(en,1.37,.722,0,1.199,.302,1.351,.176);for(let e=-2;e<=2;e++)t(Gn,1.849,.928,e*.243,.107,.259,.023,5)}function x_({ball:n,mount:t,pipe:e,hub:i,fins:s,hull:r,drum:o,box:a,rim:c,eye:l,rivet:f,turbine:h}){r(ut,-.137,1.045,0,3.767,1.176,2.12,.557),r(Zh,-.146,1.398,0,3.56,.858,1.947,.479),r(ut,.322,1.691,0,2.681,.804,1.587,.381),r(5461224,-.108,1.988,0,1.761,.481,1.427,.351);for(let u of mn){h(-1.275,1.219,u*.639,.439,yi);for(let d=0;d<16;d++)t(-.303,1.476,u*1.728,0,d*Yh/16,0,()=>{a(Mn,.975,0,0,.064,.41,.103,0,0,.064),a(d%4?De:yi,.975,.212,0,.059,.059,.098,0,0,.054,d%4?0:1)});i(1.287,1.234,u*1.38,.314,u,Zh),e(ut,[[-1.09,1.63,.693*u],[-1.781,1.911,1.109*u],[-1.516,1.368,u*1.66],[-1.101,1.259,1.671*u]],.117),e(yi,[[-1.09,1.649,.693*u],[-1.818,1.981,1.109*u],[-1.582,1.42,u*1.66],[-1.181,1.282,1.671*u]],.051,.73),s(-.704,2.247,.437*u,.383,.245,4),a(ut,-1.558,2.011,u*.553,.75,.227,.303,-.161*u,u*.388,-.586),a(yi,-1.801,2.18,u*.65,.178,.188,.335,-.161*u,u*.388,-.586,.95),n(cr,-1.905,2.262,u*.69,.068,.064,.071,1,1);for(let d=0;d<3;d++)a(De,1.57-d*.135,.947,u*1.427,.064,.226,.031,0,0,-.33);r(ut,0,1.247,u*1.529,1.864,.495,1.316,.277),o(ut,-.303,1.34,u*1.728,1,.69,.985,16),o(7560447,-.303,1.61,u*1.728,.96,.39,.919,16),o(ut,-.303,1.811,u*1.728,.829,.072,.829,16),c(yi,-.303,1.881,u*1.728,.874,.041,1),o(Hn,-.303,1.873,u*1.728,.642,.024,.642,16),r(Mn,1.041,1.203,u*1.079,1.863,.822,.689,.145),r(id,.829,1.45,u*1.079,1.35,.567,.573,.112);for(let d=-1;d<=1;d++)o(ut,.823+.389*d,1.761,u*1.079,.185,.147,.169,8),o(en,.823+.389*d,1.854,u*1.079,.112,.117,.071,8,0,0,1);f(-.613,2.24,.514*u,.078),o(ut,1.921,1.245,u*1.056,.289,.911,.255,8,0,-he),o(yi,2.129,1.245,u*1.056,.271,.113,.271,8,0,-he,1),o(ut,2.384,1.245,u*1.056,.189,.025,.169,12,0,-he),o(yi,2.406,1.245,u*1.056,.127,.029,.116,12,0,-he,1),a(Gn,-1.617,1.896,u*.57,.849,.142,.409,-.161*u,u*.388,-.586)}l(1.289,2.093,0,.542,.742,en);for(let u of mn){a(ut,.477,2.228,u*.447,.273,.112,.584,0,-u*.293,-.053);for(let d=-1;d<=1;d++)a(yi,.474-d*.051,2.291,u*(.447+d*.135),.157,.027,.063,0,-u*.293,-.053,.85)}for(let u of[-1,0,1])a(yi,-.113+u*.304,2.238,0,.168,.044,.684,0,0,0,1)}function y_({drum:n,box:t,mount:e}){n(ut,0,.029,0,.242,.143,.242,12),n(yi,0,.138,0,.137,.107,.12,8,0,0,1);for(let i=0;i<6;i++)e(0,0,0,0,Yh*i/6,0,()=>{t(De,.49,.003,0,.542,.079,.197,.187,.272),t(cr,.712,.019,-.062,.101,.095,.205,.187,.272)})}function v_({mount:n,pipe:t,hub:e,fins:i,hull:s,box:r,ball:o,drum:a,eye:c,rivet:l}){s(ut,-.376,.73,0,3.076,1.16,3.636,.367),s(Vn,-.34,1.258,0,2.92,1.113,3.23,.35),s(ut,-.111,1.658,0,2.411,1.057,2.078,.422);for(let f of mn){s(ut,-.544,1.049,f*1.587,2.717,1.248,1.034,.327);for(let h=-3;h<=3;h++)r(Mn,-.548+h*.351,1.66,f*1.594,.226,.204,.972);s(Je,-.75,1.892,f*1.581,1.799,.361,1.099,.271);for(let h=-1;h<=1;h++)r(ut,-.74+h*.397,2.084,f*1.584,.203,.049,.976,0,f*.35);l(-1.43,2.073,f*1.827,.08);for(let h of[-1.421,-.549,.292])e(h,.769,f*1.97,.531,f,Vn);for(let h=0;h<10;h++)r(De,-1.694+h*.242,1.568,f*2.113,.143,.066,.046);r(ut,-.746,1.886,f*2.145,.989,.255,.056);for(let h=0;h<5;h++)r(h%2?nn:Vn,-1.127+h*.191,1.903,f*2.179,.097,.132,.03,0,0,-.287,1);t(Mn,[[-1.721,1.266,f*.741],[-2.123,1.519,f*1.117],[-1.876,1.833,f*1.442],[-1.408,1.767,f*1.514]],.131),t(Vn,[[-1.766,1.391,f*.731],[-2.211,1.573,f*1.111],[-1.856,1.978,f*1.421],[-1.506,1.794,f*1.489]],.056,.946),n(1.324,.872,f*2.243,he,0,0,()=>{for(let h=0;h<6;h++)l(.332*Jr(h*$i/3),.003,.332*Ze(h*$i/3),.042)}),r(ut,.876,1.99,f*1.71,.615,.046,.428,0,0,0);for(let h=0;h<3;h++)r(h===2?en:nn,.708+h*.161,2.029,f*1.71,.091,.049,.318,0,-f*.324,0,1);s(ut,.852,1.276,f*1.717,1.49,1.049,.824,.252),s(15353369,.904,1.689,f*1.71,1.249,.587,.694,.183),a(ut,1.317,.862,f*1.735,.534,.756,.534,10,he),a(Je,1.317,.862,f*2.121,.437,.119,.437,10,he),a(Hn,1.317,.862,f*2.202,.223,.087,.223,6,he);for(let h=0;h<3;h++){let u=-1.28-.323*h,d=f*(1.041-.303*h),x=2.147-.173*h;a(Mn,u,x-.592,d,.235,1.253,.235,10),a(De,u,x,d,.285,.213,.285,10),a(ut,u,x+.122,d,.212,.058,.212,10),a(Vn,u,x+.158,d,.156,.057,.156,10,0,0,1)}c(.724,2.224,f*.445,.324,.629,en),r(Je,.435,2.469,f*.505,.269,.149,.99,0,f*.291,-.184)}s(Hn,1.077,1.728,0,.546,.668,1.617,.184);for(let f=-3;f<=3;f++)r(ut,1.24,1.992,f*.198,.243,.222,.094,0,0,-.595);o(Vn,-.294,2.093,0,1.012,.58,.998)}function __({drum:n,ball:t,rim:e,mount:i,box:s}){n(ut,0,0,0,.802,.28,.928,10),n(Je,0,.168,0,.889,.221,.939,10),e(nn,0,.281,0,.928,.036,.85),e(12334866,0,.085,0,.893,.049),n(ut,0,.31,0,.567,.19,.564,16),n(en,0,.405,0,.467,.063,.433,16,0,0,.9),n(cr,0,.451,0,.268,.052,.239,6,0,0,.94);for(let r=0;r<16;r++)i(0,0,0,0,r*$i/8,0,()=>s(16770665,.855,.236,0,.132,.064,.113));for(let r=0;r<8;r++){let o=r*$i/4,a=Jr(o),c=Ze(o);n(Je,.686*a,.41,.686*c,.316,r%2?.54:.862,.034,5),t(nn,.686*a,r%2?.679:.838,.686*c,.094,.094,.094,0,1),t(r%2?en:yi,.896*a,.146,.896*c,.119,.134,.119,0,1)}}function b_({drum:n,mount:t,box:e}){n(Mn,0,0,0,.727,3.35,.727,12,he);for(let i=-2;i<=2;i++){let s=i*.618;n(ut,0,0,s,.78,.502,.78,12,he),n(Hn,0,0,s,.808,.432,.808,12,he);for(let r=0;r<6;r++)t(0,0,s,0,0,r*$i/3+i%2*.519,()=>{n(ut,0,.796,0,.237,.137,.194,6),n(Gn,0,.981,0,.172,.377,.013,6);for(let o of mn)e(De,.282*o,.759,0,.109,.077,.382,0,0,-.371*o);e(Vn,.412,.679,0,.071,.067,.162,0,0,-.511,.88)})}}var $h=1579071,ks=4278731,yl=1541607,ii=4390143,ni=16758054,L1=2369143,sd=9909759,vl=15859711;function M_({mount:n,box:t,hull:e,drum:i,plate:s,horn:r,hub:o,ball:a,pipe:c,eye:l,rim:f,rivet:h}){e(ut,-.11,1.376,0,2.604,1.202,1.845,.56),e(L1,-.093,1.687,0,2.391,1.025,1.807,.456);for(let u of mn){c(ut,[[-1.21,1.506,u*.427],[-.434,.82,u*.863],[.523,1.117,u*.8],[1.241,1.768,u*.429]],.137),c(yl,[[-1.21,1.494,u*.445],[-.42,.777,u*.884],[.506,1.067,u*.865],[1.294,1.764,u*.436]],.044,.85);for(let d=0;d<3;d++)n(-.274-.465*d,1.97-d*.116,u*.456,0,0,.13,()=>{s(ut,0,.218,[[.268,.06*u],[.038,u*.53],[-.756,u*.587],[-.358,-.277*u]]),s(d===1?ks:yl,.086,.183,[[.205,.04*u],[-.036,u*.434],[-.667,u*.537],[-.327,-.191*u]]),s(ii,.186,.056,[[.03,.026*u],[-.073,u*.267],[-.492,u*.369]],1)});o(.379,1.391,u*.962,.484,u,ni),o(-.797,1.163,u*.868,.364,u,De),n(-.877,.859,1.008*u,0,u*.213,.22,()=>{e(ut,.01,0,0,.969,.521,.563,.167),e(ks,-.104,.158,0,.784,.313,.581,.154);for(let d=-1;d<=1;d++)r(d===0?ni:De,[.269,-.095,d*.149],[.699-.046*Math.abs(d),-.248,d*.2],.104,.01,6)}),n(.826,.991,u*1.214,0,-.331*u,-.305,()=>{e(ut,0,0,0,1.178,.52,.685,.202),e(ks,.061,.135,0,1.115,.449,.647,.184),e(ni,.264,.343,0,.357,.102,.632,.092),o(.003,.019,u*.316,.271,u,Je);for(let d=-1;d<=1;d++){let x=.998-.14*Math.abs(d);r(ut,[.328,.05,d*.183],[x,-.131,d*.241],.171,.079,6),r(d===0?nn:Gn,[.55,.08,d*.19],[x+.116,-.131,d*.244],.142,.048,6),r(Gn,[x+.101,-.093,d*.244],[x+.16,-.35,d*.244],.07,.004,6)}})}i(ut,-.41,2.117,0,.686,.228,.638,16),i(ni,-.41,2.233,0,.55,.134,.548,16),i($h,-.41,2.314,0,.477,.106,.439,16),f(ii,-.41,2.369,0,.383,.037,1);for(let u=0;u<8;u++)n(-.41,2.32,0,0,u*$i/4,0,()=>t(ut,.495,.025,0,.125,.088,.079));a(yl,-.41,2.371,0,.29,.154,.29,1,.87),a(cr,-.41,2.467,0,.154,.096,.154,1,1),e(ut,1.171,1.941,0,1.923,1.089,1.602,.403),e(ks,1.003,2.298,0,1.615,.697,1.643,.454),e(ut,1.99,1.824,0,1.162,.581,1.232,.247),e(yl,2.034,1.989,0,1.074,.465,1.159,.234),e($h,2.471,1.931,0,.27,.327,.957,.118),s(ni,2.236,.139,[[2.502,0],[2.018,.205],[1.754,0],[2.018,-.205]]);for(let u of mn){l(1.637,2.359,.518*u,.333,.763,nn),n(1.234,2.634,.516*u,0,.303*u,-.237,()=>{s(ut,0,.152,[[.54,0],[-.694,.668*u],[-.32,-.344*u],[.156,-.329*u]]),s(ni,.084,.144,[[.521,0],[-.647,.611*u],[-.297,-.265*u],[.152,-.262*u]])});let d=[.839,2.597,.547*u],x=[.378,2.919,.917*u],g=[-.256,3.376,1.073*u];r(ut,d,x,.301,.196,8),r(Je,[.722,2.717,.643*u],x,.274,.172,8),r(ni,x,g,.181,.016,8),r(vl,[.073,3.15,1.003*u],g,.094,.008,7,.94),r(Je,x,[.488,3.241,1.304*u],.124,.015,6),r(nn,[.488,3.213,1.283*u],[.405,3.431,1.43*u],.065,.003,6,1);for(let m=0;m<2;m++)n(.937,2.059-.313*m,.727*u,-u*.305,0,.161,()=>{s(ut,0,.188,[[.452,.015*u],[-.031,.438*u],[-.989,.641*u],[-.364,-.173*u]]),s(m?ks:ni,.096,.132,[[.354,.044*u],[-.111,.399*u],[-.873,.545*u],[-.311,-.133*u]]),s(vl,.182,.038,[[.074,.213*u],[-.501,.416*u],[-.118,.334*u]],.9)});t(ut,2.352,2.223,.293*u,.241,.054,.145,0,-u*.42),t(ii,2.355,2.255,.295*u,.165,.021,.064,0,-u*.42,0,1);for(let m=0;m<3;m++){let p=2.413-m*.261;r(m===0?nn:Gn,[p,1.666,.488*u],[p+.059,1.376-(m===0?.138:0),.518*u],.119,.014,6)}c(ni,[[2.184,1.836,u*.559],[2.32,1.603,u*.847],[2.167,1.789,u*1.193],[1.884,2.1,u*1.365]],.043),a(ii,1.884,2.1,1.365*u,.084,.086,.084,0,1)}r(ni,[1.22,2.53,0],[.777,3.174,0],.217,.015,6),s(ut,2.683,.101,[[1.796,0],[1.176,.303],[.647,0],[1.176,-.303]]),s(ii,2.761,.127,[[1.725,0],[1.196,.214],[.776,0],[1.196,-.214]],1),e($h,1.771,1.48,0,.514,.539,1.076,.154),i(ut,2.012,1.439,0,.359,.169,.344,16,0,-he),i(sd,2.101,1.439,0,.257,.081,.25,16,0,-he,.84),a(ii,2.172,1.448,0,.206,.217,.205,1,1)}function S_({hull:n,box:t,horn:e,plate:i}){n(ut,.565,0,0,1.318,.271,1.06,.213),n(ks,.617,-.092,0,1.135,.22,.962,.196),n(sd,.629,.129,0,.96,.063,.789,.139);for(let s of mn)e(Gn,[.971,.088,s*.367],[1.122,.388,s*.41],.089,.012,6),t(ni,.716,-.023,s*.521,.472,.108,.069,0,0,.105);t(ii,.669,.168,0,.93,.03,.181,0,0,0,1)}function T1(n){return function({mount:e,plate:i,drum:s,box:r,rim:o,horn:a,pipe:c}){let l=(f,h,u,d,x=0)=>i(f,h,u,d.map(([g,m])=>[g,m*n]),x);l(ut,0,.274,[[-.36,0],[.482,.05],[.805,.871],[.328,1.695],[-.111,1.923],[-.029,.863]]),l(ks,.116,.19,[[-.287,.078],[.395,.118],[.711,.853],[.257,1.602],[.011,1.714],[.037,.785]]),l(ni,.239,.097,[[.245,.173],[.423,.22],[.718,.914],[.364,1.386],[.489,.804]]),l(ii,.267,.064,[[.051,.264],[.33,.739],[.134,1.363],[.198,.76]],1);for(let f=0;f<3;f++){let h=.067+f*.506,u=-1.731-f*.142;l(ut,-.084,.143,[[.397,.683],[.176,h+.733],[u-.227,h+.667],[u+.256,h+.196],[-.724,h+.021]]),l(f===1?sd:L1,-.011,.133,[[.23,.66],[.121,h+.637],[u-.091,h+.624],[u+.29,h+.277],[-.61,h+.135]]),l(f===1?14313983:yl,.065,.075,[[.058,.753],[-.505,h+.589],[u+.12,h+.576],[-.871,h+.383]],.57),l(ii,.112,.036,[[-.123,.794],[-.599,h+.512],[u+.433,h+.511],[-.696,h+.419]],1),a(ut,[.271,.142,.904*n],[u-.18,.096,(h+.733)*n],.117,.026,6),a(f===1?Je:De,[.054,.187,(.904+(h-.15)*.073)*n],[u-.158,.104,(h+.733)*n],.08,.011,6)}s(ut,.216,.171,.841*n,.352,.195,.339,12),s(ni,.216,.291,.841*n,.298,.083,.27,12),s($h,.216,.341,.841*n,.225,.054,.214,12),o(ii,.216,.383,.841*n,.157,.028,1),s(vl,.216,.399,.841*n,.082,.041,.079,6,0,0,1),a(ut,[.447,.011,1.267*n],[.006,.151,2.126*n],.199,.013,6),a(Je,[.462,.073,1.298*n],[.014,.179,2.119*n],.137,.014,6);for(let f=0;f<3;f++)r(vl,.206-f*.069,.246,(1.309+f*.111)*n,.173,.036,.051,0,-.451*n,0,.88)}}function T_({drum:n,horn:t}){n(ut,0,0,0,.318,.424,.356,9,0,-he),n(ks,.033,0,0,.354,.21,.327,9,0,-he),n(ii,-.102,0,0,.338,.047,.338,10,0,-he,1),t(Je,[0,.272,0],[-.279,.588,0],.14,.007,5)}function w_({rim:n,drum:t,mount:e,box:i,ball:s}){n(ut,0,0,0,.443,.126),n(ni,0,.064,0,.452,.078),n(ii,0,.097,0,.362,.03,1);for(let r=0;r<4;r++)e(0,0,0,0,r*he,0,()=>{i(ks,.454,0,0,.202,.261,.164),i(cr,.464,.138,0,.113,.042,.082,0,0,0,1)});s(ii,0,0,0,.157,.157,.157,1,1)}function A_({horn:n}){let t=[[0,0,0],[.16,.041,.028],[.296,-.126,-.081],[.388,.147,.025],[.47,.04,.12],[.553,.134,.042]];for(let e=1;e<t.length;e++)n(e%2?vl:ii,t[e-1],t[e],.035,.027,5,1)}function E_(){let n=new Dr({vertexColors:!0,flatShading:!1});return n.onBeforeCompile=t=>{t.vertexShader=`attribute vec4 pulse; attribute float lamp; attribute float finish; varying vec4 vFlash; varying vec2 vEnemy;
`+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 vFlash=vec4(pulse.xy,lamp,finish);vEnemy=pulse.zw;`),t.fragmentShader=`varying vec4 vFlash; varying vec2 vEnemy;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
      float rim=smoothstep(.06,.30,abs(dot(normal,normalize(vViewPosition))));
      float fresnel=pow(1.-abs(normal.z),3.);
      float spec=pow(clamp(dot(normal,normalize(vec3(-.4,.55,.81))),0.,1.),18.);
      float strip=smoothstep(.93,.986,abs(dot(normal,normalize(vec3(.6,.48,.63)))));
      outgoingLight *= .54 + .46 * rim;
      outgoingLight += vFlash.w * (vec3(.51,.63,.94)*fresnel*.49+vec3(1.,.92,.75)*(.46*spec+.24*strip));
      outgoingLight += vec3(.71,.07,.01)*vEnemy.y*(.065+fresnel*.53+vFlash.z*.62);
      outgoingLight += vec3(.01,.66,1.)*vEnemy.x*(fresnel*1.35+vFlash.z*.5+.035);
      outgoingLight = mix(outgoingLight, diffuseColor.rgb * (1.12 + vFlash.y * .95), min(1.,vFlash.z));
      outgoingLight += vec3(1.0,.12,.025) * vFlash.y * (.15 + vFlash.z * .86);
      outgoingLight = mix(outgoingLight,vec3(1.,.96,.82),vFlash.x * (0.24+0.76*rim));
      #include <opaque_fragment>`)},n}function rd(n,t=-1){let e=E_(),i=[],s=new oe,r=new oe,o=new oe,a=new z,c=new z,l=new Nn,f=new Ye,h=0,u=0,d=0,x=0;function g(B,k=1){if(t>=0&&k===96)return()=>{};let D=p_(B),V=new Cr(new Float32Array(k*4),4);D.setAttribute("pulse",V);let P=new yn(D,e,k);return P.name="Enemy / "+(B.name||"gripper"),P.count=0,P.frustumCulled=!1,P.instanceMatrix.setUsage(Fo),V.setUsage(Fo),i.push(P),n.add(P),(U=0,W=0,H=0,$=0,ot=0,gt=0)=>{let K=P.count++;U||W||H||$||ot||gt?(r.makeRotationFromEuler(f.set($,ot,gt)).setPosition(U,W,H),P.setMatrixAt(K,o.multiplyMatrices(s,r))):P.setMatrixAt(K,s),V.setXYZW(K,h,u,d,x)}}let m=[w1,A1,E1,C1,R1].map(B=>g(B,96)),p=[m_,x_,v_,M_].map((B,k)=>t<0||t===k?g(B):null),y=(B,k,D=1)=>t<0||t===B?g(k,D):null,v=y(0,S1(-1)),_=y(0,S1(1)),b=y(0,g_),w=y(1,y_,2),T=y(2,b_),E=y(2,__),M=y(3,T1(-1)),S=y(3,T1(1)),C=y(3,T_,5),I=y(3,w_),O=y(3,S_),F=y(3,A_,2);return function(k,D){for(let P of i)P.count=0;let V=k.t;for(let P of k.mobs){if(P.wait>0||P.hp<=0)continue;let U=P.kind,W=U===5,H=V*5.13+P.id*1.73,$=P.hit>0||P.turn>0||U===3&&P.attack<.5;h=(W?.19:.64)*nd(1,d_(0,P.glow*9.8))**2,d=W&&P.breach>V?nd(1,4*(P.breach-V)):0,x=P.enraged?.71+.28*Ze(H*2):0,u=$?.44+.55*Ze(V*39)**2:P.run>0?.65:0;let ot=U===0||U===3||W&&(k.wave===1||k.wave===3),gt=ot?.117*Ze(H):.024*Ze(H*2.34),K=$?.092*Ze(V*36):0,ct=U===4?$i:-(P.a||0),wt=U===4?.091*Ze(H):P.run>0?.127:ot?.066*Ze(H*.67):0;if(l.setFromEuler(f.set(wt,ct,$?.092:P.run>0?-.106:0,"YXZ")),s.compose(a.set(P.x,gt+K,P.y),l,c.set(1+h*.076,1-h*.145,1+h*.076)),!W){m[U]();continue}if(p[k.wave](),k.wave===0){let Z=$?.48:P.run>0?-.196:.07+.13*Ze(H)+.28*d;v(.066,.871+.099*Ze(H),-1.668,0,Z,$?.263:-.062),_(.066,.871-.099*Ze(H),1.668,0,-Z,$?.263:-.062),b(0,$?-.28:.132*Ze(H*1.73),0,0,0,-.125*x)}else if(k.wave===1)for(let Z of mn)w(-.303,1.955+d*.205,1.728*Z,0,V*11*Z);else if(k.wave===2)T(1.313,.979,0,0,0,-V*4.4),E(-.365,2.554+.058*Ze(H)+d*.217,0,0,-V*.471,.065*Ze(H));else{let Z=V*4.12,yt=P.enraged?1:0,at=.167+.264*Ze(Z)+.084*yt+.198*d,zt=P.run>0?.491:$?-.13:.057+.064*Jr(Z),N=P.run>0?-.054:.085*Ze(Z-.72);M(-.051,1.763,-.851,at,-zt,N),S(-.051,1.763,.851,-at,zt,N);let tt=.077+.099*Ze(Z*.7)+($?.251:0)+.119*yt;O(1.322,1.298,0,0,0,-tt),F(2.14,1.415,0,Z*3.34,0,-tt*.28),($||yt)&&F(2.156,1.454,0,-Z*2.8,0,-tt*.34);let it=-1.099,Q=1.414,st=0;for(let xt=0;xt<5;xt++){let lt=.45*Ze(Z*.523-.34*xt)+xt*.338,pt=.279*Jr(Z*.4-.48*xt),$t=-.367*Jr(lt)*Jr(pt),Xt=-.367*Ze(pt),L=.367*Ze(lt)*Jr(pt);C(it+$t*.5,Q+Xt*.5,st+L*.5,0,lt,pt),it+=$t,Q+=Xt,st+=L}I(it-.154,Q+.156,st+.302,Z*.55,.106*Ze(Z),-.39)}}for(let P of i)P.visible=P.count>0,P.visible&&(P.instanceMatrix.needsUpdate=!0,P.geometry.attributes.pulse.needsUpdate=!0)}}function I1(n,t){let e=Math.max(0,Math.min(3,t|0)),i=rd(n,e),s={kind:5,id:e+1,x:0,y:0,a:0,hp:100,wait:0,glow:0,attack:1},r={t:0,wave:e,mobs:[s]},o=(a=0)=>{r.t=a,i(r,0)};return o(),o}var{sin:be,cos:vi,abs:ad,min:ri,max:fr,PI:In,hypot:cd,atan2:hd}=Math,Ei="#1a0928",si="#57fffc",Ue="#fffbe2",Sn=n=>ie(n,0,1);function Ht(n,t,e){n.strokeStyle=t,n.lineWidth=e,n.stroke()}function Kt(n,t){n.fillStyle=t,n.fill()}function Ne(n,...t){n.beginPath(),n.moveTo(t[0],t[1]);for(let e=2;e<t.length;e+=2)n.lineTo(t[e],t[e+1]);n.closePath()}function ae(n,t,e=0,i=Te){n.beginPath(),n.arc(0,0,t,e,i)}function Ke(n,t,e,i,s=i,r=0){n.save(),n.translate(t,e),n.scale(i,s),r&&n.rotate(r)}function ur(n,t,e,i,s){return n<-e||n>i+e||t<-e||t>s+e}function C_(n,t,e,i,s,r,o){let a=e.wave===3,c=a?20:e.wave===1?10:10+4*e.wave,l=Sn(1-t.turn/.52),f=a?"#ffb3ff":"#ffcf69",h=t.r+.39;Ke(n,r,o,i,i*s,t.a),ae(n,h),Ht(n,"#2a0818",.17),Ht(n,"#fa2354",.088),ae(n,h,-In*.5,-In*.5+l*Te),Ht(n,"#fff5c1",.087);let u=e.wave===2?5:0;for(let d=0;d<c+u;d++){let x=d>=c?(d-c-2)*.19:e.wave===1?(d<5?-1:1)*.7+(d%5-2)*.178:Te*d/c,g=e.wave===1?d%5===2:d<c&&d%4===0,m=(g?2.95:1.84)+.92*l,p=h+.8+l*.32,y=g?.24:.145;n.save(),n.rotate(x),n.globalAlpha=.26+.32*l,n.fillStyle="#f2114b",n.fillRect(h+.09,-y*.65,m,y*1.3),n.fillStyle=Ue,n.fillRect(h+.09,-.023,m,.046),n.globalAlpha=.84+.16*l,Ne(n,p+.06,0,p-.42,y,p-.31,0,p-.42,-y),Ht(n,Ei,.093),Kt(n,g?f:"#ff4362"),n.restore()}n.restore()}function P1(n,t,e,i,s,r,o,a){let c=t.kind===3&&t.attack<.5;if(!c&&t.hit<=0&&t.wait<=0&&t.turn<=0)return;let[l,f]=i(t.x,t.y,.035),h=t.kind===5;if(t.wait>0){if(ur(l,f,s*t.r*2,o,a))return;let w=1-Sn(t.wait/(h?.76:.62)),T=t.r*s*(1.35-.35*w);Ke(n,l,f,T,T*r,e.t*.93),n.globalAlpha=.36+.6*w,ae(n,1),Kt(n,"#ee23542b");for(let E=0;E<3;E++)n.rotate(Te/3),ae(n,1,.15,1.93),Ht(n,"#ff4872",.097),Ne(n,.85,0,1.32,.15,1.32,-.15),Kt(n,"#fff2cd");ae(n,.22+.66*w),Ht(n,"#ff6847",.07),n.restore();return}if(t.turn>0&&C_(n,t,e,s,r,l,f),t.hit<=0&&!c)return;let u=vi(t.a),d=be(t.a),x=c?Nt:Nt-t.r,g=c?Et:Et-t.r,m=ri(u?((u>0?x:-x)-t.x)/u:1/0,d?((d>0?g:-g)-t.y)/d:1/0),p=fr(0,ri(m,c?e.hard?54:44.4:h?12.24:5.97)),y=t.r*.94,v=c?.075:h?t.r:.73,_=e.wave===3?.84:.84-.08*e.wave,b=1-Sn(c?t.attack/.5:t.hit/(h?_:.47));if(Ke(n,l,f,s,s*r,t.a),n.globalAlpha=.65+.35*b,h){n.save(),n.translate(p,0),n.globalAlpha=.44+.38*b,ae(n,3.85),Kt(n,"#ff275742"),Ht(n,"#ef2355",.087),ae(n,3.85,-In*.5,-In*.5+Te*b),Ht(n,Ue,.058);for(let w=0;w<8;w++)n.rotate(In/4),n.fillStyle="#ff783e",n.fillRect(3.86,-.051,.36,.102);n.restore()}if(p<y+.25){n.restore();return}if(n.fillStyle=c?"#ff174d60":h?"#ff174d47":"#ff195135",n.fillRect(y,-v,p-y,v*2),h&&(n.fillStyle="#39061d",n.fillRect(y,-v-.075,p-y,.16),n.fillRect(y,v-.08,p-y,.16)),n.fillStyle="#ff1554",n.fillRect(y,-v,p-y,v*2>1?.092:.054),n.fillRect(y,v-.054,p-y,v*2>1?.092:.054),c){if(n.fillStyle="#ffd2c7",n.fillRect(y,-.023,p-y,.046),e.wave===2||e.hard)for(let w of[-1,1])n.save(),n.rotate(w*.17),n.fillStyle="#ff37678c",n.fillRect(y,-.027,ri(13,p)-y,.054),n.restore()}else{for(let w=y+.32+b*3.5%1.6;w<p-.4;w+=1.6)n.beginPath(),n.moveTo(w,-v*.45),n.lineTo(w+.4,0),n.lineTo(w,v*.45),h?(Ht(n,"#320827b8",.24),Ht(n,e.wave===3?"#ffb8ff":"#ffb777",.136)):Ht(n,"#ff52668f",.18);n.fillStyle="#ffd7ab",n.fillRect(y,-v,(p-y)*b,.056),n.fillRect(y,v-.056,(p-y)*b,.056)}n.restore()}function R_(n,t,e,i,s,r){let[o,a]=i(t.x,t.y);if(t.kind==="explode"){Ke(n,o,a,s),ae(n,.83),Kt(n,"#ffcf4144"),ae(n,.67,-In*.5,-In*.5+Te*(1-Sn(t.life/.083))),Ht(n,"#ffd24b",.075),n.restore();return}let c=Sn(1-t.life/t.max),l=s*t.r;Ke(n,o,a,l,l*r),n.globalAlpha=.74+.23*be(28*e.t),ae(n,1),Kt(n,"#ef003d33"),Ht(n,"#ff003f",.055),ae(n,c),Kt(n,"#ff30403b"),Ht(n,"#ff8a6f",.018),ae(n,1,-In*.5,-In*.5+c*Te),Ht(n,"#fff3c3",.039);for(let f=0;f<4;f++)n.fillStyle="#ff104d",n.fillRect(.61,-.028,.51,.056),n.rotate(In/2);n.scale(1,1/r),Ne(n,-.062,-.255,.062,-.255,.033,.065,-.032,.065),Ht(n,Ei,.043),Kt(n,"#fff5cb"),n.fillStyle=Ue,n.fillRect(-.047,.124,.094,.094),n.restore()}var od=new Map;function fd(n,t,e=96){if(od.has(n))return od.get(n);let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d");return s.setTransform(e/2,0,0,e/2,e/2,e/2),s.lineJoin="round",s.lineCap="round",t(s),od.set(n,i),i}function Kr(n,t,e=0,i=0,s=1){let r=fd("glow"+t,o=>{let a=o.createRadialGradient(0,0,0,0,0,1);for(let[c,l]of[[0,"ff"],[.17,"c8"],[.39,"66"],[.68,"1b"],[1,"00"]])a.addColorStop(c,t+l);o.fillStyle=a,o.fillRect(-1,-1,2,2)},64);n.drawImage(r,e-s,i-s,2*s,2*s)}function ld(n,t,e,i,s,r){let o=n.createLinearGradient(t,e,i,s);return r.forEach(([a,c])=>o.addColorStop(a,c)),o}function L_(n,t,e,i,s,r,o){for(let a of t.patches){let[c,l]=e(a.x,a.y,.04);if(ur(c,l,i*2,r,o))continue;let f=Sn(a.life*.93),h=a.x*5.33+a.y*11.78;Ke(n,c,l,i,i*s,a.angle||0),n.globalAlpha=.23*f,n.fillStyle="#f0522c",n.fillRect(-.85,-.85,1.69,1.7);for(let u of[-1,1]){let d=u*.58;n.fillStyle="#d9471c",n.globalAlpha=.44*f,n.fillRect(-.87,d-.16,1.74,.32),n.fillStyle="#ffb22b",n.globalAlpha=.72*f,n.fillRect(-.83,d-.049,1.67,.098),n.save(),n.translate(0,d),n.rotate(-(a.angle||0));let g=(.31+.12*be(t.t*15+h*u)+.17*vi(h))*(.48+f);n.globalAlpha=.72*f,Ne(n,-.37,.08,-.24,-g*.38,-.19,-g*.13,.08,-g,.22,-g*.22,.31,-g*.38,.32,.08),Kt(n,"#ff7624"),Ne(n,-.18,.08,.05,-g*.45,.16,.08),Kt(n,"#ffdd69"),n.restore()}n.restore()}}function I_(n,t,e,i,s){let[r,o]=e(t.x,t.y,.48),a=Sn(t.life/t.max),c=t.c==="#48fffd";Ke(n,r,o,i,i*s,t.a),n.globalAlpha=.29*a,n.save(),n.scale(2.42,1),Kr(n,c?"#06caff":"#ff6d0d",-.61,0,1.2),n.restore();for(let l of[-1,1]){n.save(),n.translate(0,l*(.73+.22*(1-a))),n.scale(1,l);let f=1.32+1.14*a+.2*be(t.x*5);n.globalAlpha=.62*a,n.beginPath(),n.moveTo(.06,-.2),n.quadraticCurveTo(-.52,.17,-f,.11),n.quadraticCurveTo(-1,.37,.06,.215),n.closePath(),Kt(n,t.c),n.beginPath(),n.moveTo(-.13,.02),n.quadraticCurveTo(-.53,.11,-f+.53,.145),Ht(n,Ue,.075*a),n.beginPath(),n.moveTo(-.55,.49),n.lineTo(-1.35,.53),Ht(n,t.c,.062),n.restore()}n.restore()}function P_(n,t){return fd(n?"repair":t?"gold":"bolt",e=>{if(e.scale(.78,.78),n){e.fillStyle="#072736",e.fillRect(-.42,-1,.84,.24),e.strokeStyle="#9bffbb",e.lineWidth=.1,e.strokeRect(-.42,-1,.84,.24),Ne(e,-1,-.62,-.8,-.78,.8,-.78,1,-.62,1,.61,.8,.88,-.8,.88,-1,.61),Ht(e,Ei,.25),Kt(e,"#097866"),Ne(e,-1,-.62,-.8,-.78,.8,-.78,1,-.62,1,.4,.78,.66,-.8,.66,-1,.4),Kt(e,ld(e,0,-.75,0,.74,[[0,"#9effcf"],[.26,"#3ef791"],[.8,"#0fd671"],[1,"#008458"]])),Ht(e,"#c1ffd8",.11),e.fillStyle="#107b60",e.fillRect(-.63,-.21,1.26,.46),e.fillRect(-.22,-.56,.44,1.08),e.fillStyle="white",e.fillRect(-.19,-.62,.38,1.05),e.fillRect(-.56,-.27,1.12,.36);return}let i=t?"#ffd526":"#32eeff",s=t?"#d85d11":"#2f61d8";Ne(e,1,.18,.5,1,-.5,1,-1,.18,-1,-.16,-.5,-.96,.5,-.96,1,-.16),Ht(e,Ei,.27),Kt(e,s),Ne(e,1,-.16,.53,.66,-.53,.66,-1,-.16,-.5,-.96,.5,-.96),Kt(e,ld(e,-.5,-.91,.59,.76,[[0,Ue],[.28,i],[.59,s],[.64,i],[1,Ue]])),Ht(e,i,.13),e.translate(0,-.15),ae(e,.47),Kt(e,Ei),Ht(e,i,.096),ae(e,.3),Kt(e,s),ae(e,.25,.42,2.41),Ht(e,i,.11),Ne(e,-.92,-.12,-.54,-.77,.3,-.77,-.4,-.51),Kt(e,Ue)})}function D_(n,t,e,i,s,r){for(let o of t.loot){let[a,c]=e(o.x,o.y);if(ur(a,c,i,s,r))continue;let f=cd(o.vx,o.vy)>7,h=.41+.13*be(o.age*7)+.61*fr(0,be(ri(In,o.age*9))),[u,d]=e(o.x,o.y,h),x=o.v===2,g=fr(5.6,i*(o.heal?.56:x?.38:.315)),m=o.heal?"#47ff91":x?"#ffd938":"#05e5ff";if(f){let[y,v]=e(o.x-o.vx*.095,o.y-o.vy*.095,.26);n.beginPath(),n.moveTo(u,d),n.quadraticCurveTo(.5*(u+y),.5*(d+v)-g*.46,y,v),Ht(n,m+"57",g*.63),Ht(n,m+"cb",g*.18)}else Ke(n,a,c,g,.4*g),ae(n,.77),Kt(n,"#09051d70"),n.restore();Ke(n,u,d,g,g),n.globalAlpha=f?.61:.35,Kr(n,m,0,0,1.97),n.globalAlpha=1,o.heal||(n.rotate(.34*be(o.age*5)),n.scale(1,.88+.12*vi(o.age*7))),n.drawImage(P_(o.heal,x),-1,-1,2,2);let p=be(o.age*8+o.x);p>.69&&(n.translate(-.51,-.54),n.scale(p,p),Ne(n,-.58,0,-.11,-.11,0,-.68,.11,-.11,.58,0,.11,.11,0,.68,-.11,.11),Kt(n,Ue)),n.restore()}}function U_(n,t,e,i,s,r,o){for(let a of t.shots){if(a.age<.01)continue;let[c,l]=e(a.x,a.y,.77);if(ur(c,l,i*2,s,r))continue;let f=fr(3.25,i*a.r);Ke(n,c,l,f,f,hd(o*be(a.a),vi(a.a)));let h=ri(a.counter?10:a.rocket?7.4:6.6,a.age*a.v/a.r),u=a.rocket?"#ff4612":t.rage?"#61f9ff":t.wave===3?"#ffdf46":"#ffb820";if(a.counter){let d=Sn(a.age/.18);if(d<1){n.save(),n.translate(-a.age*a.v*i*cd(vi(a.a),be(a.a)*o)/f,0),n.globalAlpha=1-d,n.scale(.5,1),ae(n,1+d*4),Ht(n,si,.38),ae(n,1.48+d*4,-.91,.91),Ht(n,Ue,.22);for(let x=0;x<6;x++)n.rotate(Te/6),n.fillStyle=x%2?si:Ue,n.fillRect(1+5*d,-.12,1.2*(1-d),.24);n.restore()}Kr(n,"#1d8dff",0,0,3.3);for(let x of[-1,1]){let g=.62*be(t.t*51);n.beginPath(),n.moveTo(.3,x*.5),n.bezierCurveTo(-1.8,3*x,-h*.7,g*x,-h,x*.85),Ht(n,"#3880ff94",.64),Ht(n,si,.24)}Ne(n,1.67,0,-.61,-1.14,-2.36,0,-.61,1.14),Ht(n,"#080b39",.46),Kt(n,Ue),Ht(n,si,.21),Ne(n,.52,0,-.77,-.51,-1.24,0,-.77,.51),Kt(n,"#1678f9")}else Ne(n,.3,0,-h,.93,-h*.66,0,-h,-.93),Kt(n,u+"48"),Ne(n,.2,-.81,.2,.81,-h,0),Kt(n,u),Ne(n,.3,-.43,.3,.43,-h*.84,0),Kt(n,Ue),a.rocket?(Ne(n,1.68,0,.66,.8,-.9,.8,-1.67,1,-1.22,0,-1.67,-1,-.9,-.8,.66,-.8),Ht(n,Ei,.34),Kt(n,"#ff5440"),n.fillStyle="#951539",n.fillRect(-.79,.21,1.38,.48),n.fillStyle=Ue,n.fillRect(-.57,-.78,.54,1.56),n.fillRect(-1.06,-.57,1.86,.24),n.fillStyle="#3f215d",n.fillRect(-1.14,-.65,.26,1.3)):(n.scale(1.34,.81),ae(n,1),Kt(n,u),ae(n,.65),Kt(n,Ue));n.restore()}}function N_(n,t,e,i,s,r,o){for(let a of t.enemyShots){let[c,l]=e(a.x,a.y,.53);if(ur(c,l,i,s,r))continue;let f=fr(5,i*a.r*1.17);Ke(n,c,l,f,f,hd(o*be(a.a),vi(a.a))),n.globalAlpha=.88,Kr(n,"#ff104c",-.35,0,2.1),Ne(n,.23,-.97,.23,.97,-3.1,0),Kt(n,"#fd116b93"),n.globalAlpha=1,ae(n,1.02),Ht(n,"#2a052b",.36),Kt(n,"#ff0b52"),ae(n,.87),Ht(n,"#ff969c",.125),ae(n,.54),Kt(n,"#fff9d8"),ae(n,1.25,-.77,.77),Ht(n,"#ffdbbc",.109),n.restore()}}function F_(n,t,e,i,s){if(!t.saws.length)return;let[r,o]=e(t.p.x,t.p.y,.52);for(let a of t.saws){let c=hd(a.y-t.p.y,a.x-t.p.x);Ke(n,r,o,i,i*s),ae(n,2.43,c-1.39,c),Ht(n,"#44eeff3b",.24),ae(n,2.43,c-.85,c),Ht(n,si,.059),n.restore();let[l,f]=e(a.x,a.y,.52),h=.7*i;Ke(n,l,f,h,h*s,a.a),ae(n,1.26),Kt(n,"#05edff39"),n.beginPath();for(let u=0;u<12;u++)n.lineTo(.77,0),n.lineTo(1.13,.26),n.lineTo(.76,.25),n.rotate(Te/12);n.closePath(),Ht(n,Ei,.2),Kt(n,"#eaffff"),ae(n,.72),Kt(n,"#46caea"),ae(n,.55),Kt(n,"#393462"),ae(n,.26),Kt(n,si);for(let u=0;u<3;u++)ae(n,1.18,.16,1.39),Ht(n,si,.085),n.rotate(Te/3);n.restore()}}function k_(n,t){return fd((n?"arcCloud":"fireCloud")+t,e=>{let i=new Path2D;for(let s=0;s<7;s++){let r=Te*s/7,o=.423*vi(r),a=.46*be(r),c=.4+.072*be(32*s+t*2);i.moveTo(o+c,a),i.arc(o,a,c,0,Te)}i.moveTo(.56,0),i.arc(0,0,.56,0,Te),e.fillStyle=n?"#3f9bff":"#ff8122",e.fill(i),e.clip(i),e.fillStyle=ld(e,-.18,-.78,.22,.83,n?[[0,"#beffff"],[.19,"#6fffff"],[.5,"#37eeff"],[.51,"#258cff"],[.89,"#3459c2"]]:[[0,"#fff6a4"],[.2,"#ffe34e"],[.5,"#ffae24"],[.51,"#ff710f"],[.93,"#e4350f"]]),e.fillRect(-1,-1,2,2),e.beginPath(),e.moveTo(-.93,-.2),e.bezierCurveTo(-.46,-.77,-.54,-.03,-.24,-.24),e.bezierCurveTo(.11,-.56,.47,-.04,.26,.28),e.quadraticCurveTo(.88,-.11,1,-.54),e.lineTo(1,-1),e.lineTo(-1,-1),e.closePath(),Kt(e,n?"#bfffff":"#ffec66"),e.beginPath(),e.moveTo(-1,.1),e.bezierCurveTo(-.4,.3,-.72,.45,-.22,.47),e.bezierCurveTo(.16,.52,.04,-.28,.85,.18),e.quadraticCurveTo(.59,.17,.27,.6),e.quadraticCurveTo(.05,1,-1,.52),Kt(e,n?"#1b8df8":"#f44911"),e.fillStyle=n?"#164f78":"#873122";for(let s=-5;s<6;s++)for(let r=2;r<6;r++)e.beginPath(),e.arc(s*.17+.075*(r%2),r*.16,.009*r,0,Te),e.fill()},128)}function O_(n,t,e,i,s,r,o,a,c){let l=t.type==="boom",f=l&&t.r>6,h=1-s*s,u=t.x*17.61+t.y*5.97+t.a,d=t.r*o,x=f?"#21ebff":l?"#ff6109":t.c;Ke(n,e,i,d,d*a),n.globalAlpha=.69*s,Kr(n,x,0,.35,1.28),n.restore(),Ke(n,e,i,d,d);let g=c?l?6:3:l?9:5;for(let m=0;m<g;m++){let p=Te*m/g+u,y=be(u+m*21),v=(.59+.23*y)*h,_=vi(p)*v,b=be(p)*v*a-r*(.12+.19*y),w=(l?.51:.52)*(1+.27*y)*(.47+.53*be(In*r))*(.75+.25*s);n.globalAlpha=ri(1,s*2.1)*(f?.64:l?.89:.83),r>.6&&(n.beginPath(),n.arc(_,b-.14*r,w*.84,0,Te),Kt(n,f?"#164f79":"#381631")),n.save(),n.translate(_,b),n.rotate(y*.81+r*y*.76),n.drawImage(k_(f,m%3),-w,-w,w*2,w*2),n.restore()}if(r<.63){let m=(.54-.31*r)*(.8+.24*be(In*r*2));n.globalAlpha=Sn((.63-r)*4),ae(n,m),Kt(n,f?"#b8ffff":"#ffdc45"),ae(n,m*.71),Kt(n,Ue),n.globalAlpha*=.55,Ne(n,-1.1,-.02,-.09,-.11,1.14,-.03,.03,.09),Kt(n,Ue)}for(let m=0;m<(c?l?4:2:l?7:4);m++){let p=m*2.4+u,y=be(u*3+m*13),v=(.94+.34*y)*(.24+1.12*h),_=vi(p)*v,b=be(p)*v*a,w=4*r*s*(.48+.29*y),T=(l?.089:.159)*(1+y*.2)*Sn(s*4);Ke(n,_,b-w,T,T,p+r*(y*8+6)),n.globalAlpha=ri(1,4*s),Ne(n,-1,-.47,.58,-.64,1,.04,.81,.69,-.72,.54),Ht(n,Ei,.39),Kt(n,l?"#491e36":"#282145"),Ne(n,-1,-.47,.58,-.64,1,.04,-.49,.14),Kt(n,m%3?x:Ue),m%2&&(n.fillStyle=Ue,n.fillRect(-.85,-.54,1.21,.16)),n.restore()}n.restore()}function B_(n,t,e,i,s,r,o,a){let c=t.r*o*(.17+.83*(1-s*s)),l=t.r>2.65,f=t.r>8;if(Ke(n,e,i,c,c*a),n.globalAlpha=s*.75,ae(n,1),Ht(n,t.c,.018+ri(.12,.115*s/t.r)),l){n.globalAlpha=s*.23,ae(n,.95),Ht(n,t.c,.13);for(let h=0;h<14;h++){n.rotate(Te/14);let u=.066+.05*vi(h*23+t.x);n.globalAlpha=s*.63,Ne(n,.89,-.012,1+u,.004,.89,.017),Kt(n,f?si:Ue)}}for(let h=0;h<(f?7:3);h++)if(n.rotate(Te/(f?7:3)),n.globalAlpha=s*.82,ae(n,1.045,r*1.6,r*1.6+(f?.51:1.11)),Ht(n,Ue,.015),f){n.beginPath(),n.moveTo(1.03,0);for(let u=1;u<=10;u++){let d=u*Te/70,x=1+.049*be(u*9+t.x+r*45);n.lineTo(vi(d)*x,be(d)*x)}Ht(n,"#1680fd",.019),Ht(n,si,.011)}n.restore()}function z_(n,t,e,i,s,r,o,a,c){let l=Sn(t.life/t.max),f=1-l,[h,u]=i(t.x,t.y,t.type==="ring"?.24:.7);if(!(t.type!=="bolt"&&ur(h,u,(1.65*t.r+1)*s,o,a)))if(t.type==="spark"){let d=t.r*s*ri(1,2*l),x=vi(t.a)*d,g=be(t.a)*d,m=1.1+ri(3.8,t.v*.47),p=u-4*f*l*t.max*s*1.27;n.beginPath(),n.moveTo(h+x,p+g),n.lineTo(h-g*.52,p+x*.52),n.lineTo(h-x*m,p-g*m),n.lineTo(h+g*.52,p-x*.52),n.closePath(),Kt(n,t.c),t.r>.14&&(n.beginPath(),n.moveTo(h,p),n.lineTo(h-x*m*.69,p-g*m*.69),Ht(n,Ue,d*.34))}else if(t.type==="ring")B_(n,t,h,u,l,f,s,r);else if(t.type==="bolt"){let[d,x]=i(t.x2,t.y2,.7);n.beginPath(),n.moveTo(h,u);for(let g=1;g<8;g++){let m=g/8,p=be(t.x*4+g*41+Math.floor(e.t*31))*.235*s,y=h+(d-h)*m+p,v=u+(x-u)*m+p*(g%2?-.7:1);n.lineTo(y,v),g%3===0&&(n.lineTo(y-p*.25,v+p*1.73),n.lineTo(y+p*1.37,v+p*2.1),n.moveTo(y,v))}n.lineTo(d,x),n.globalAlpha=.45+.55*l,Ht(n,"#126dff82",s*.25),Ht(n,"#04eeff",s*.108),Ht(n,"#edffff",s*.05),Kr(n,"#15dfff",d,x,s*.72*l),n.globalAlpha=1}else(t.type==="burst"||t.type==="boom")&&O_(n,t,h,u,l,f,s,r,c)}function V_(n,t,e,i,s){let r=t.p;if(!r.dash&&!t.rage)return;let[o,a]=e(r.x,r.y,.5),c=t.rage>0,l=c?si:t.wave===3?"#fff787":"#ffdb27";if(Ke(n,o,a,i,i*s,r.a),c)for(let f=0;f<3;f++){let h=t.t*6+Te*f/3;n.globalAlpha=.85*Sn(t.rage*2),ae(n,1.71,h,h+.9),Ht(n,"#0ba8e85c",.26),ae(n,1.76,h+.26,h+1.14),Ht(n,si,.062),Kr(n,"#10bfff",1.75*vi(h+1.12),1.75*be(h+1.12),.39)}if(r.dash){let f=.37+.56*be(In*Sn(r.dash/.235));for(let h of[-1,1]){n.save(),n.scale(1,h),n.globalAlpha=f,n.beginPath(),n.moveTo(2.13,.14),n.bezierCurveTo(2,.79,1.11,2.18,-1.71,1.85),n.quadraticCurveTo(1.8,2.07,2.13,.14),Kt(n,l),n.beginPath(),n.moveTo(2.24,.1),n.quadraticCurveTo(1.82,1.81,-.77,2),Ht(n,Ue,.055);for(let u=0;u<4;u++){let d=(u/4+t.t*5.2)%1,x=1.1-4*d,g=1.55+.35*d+.3*be(u*9);n.globalAlpha=f*(1-d),Ne(n,x,g,x-.32,g+.07,x-1.99,g+.05),Kt(n,l)}n.restore()}}n.restore()}function H_(n,t,e,i,s){let r=t.p,[o,a]=e(r.x,r.y,.08),c=r.ammo>0||t.rage>0,l=r.dash>0?1.93:1.56,f=t.rage>0?si:c?"#ffec71":"#c1e9ff";Ke(n,o,a,i,i*s,r.a),n.globalAlpha=c?.93:.68;for(let u of[.42,Te-2.24])ae(n,l,u,u+1.82),Ht(n,Ei,.117),Ht(n,f,.054);r.inv>.045&&(n.globalAlpha=.41+.25*be(t.t*32),ae(n,l+.16,.38,Te-.38),Ht(n,si,.066),n.globalAlpha=.9);let h=l+.4;Ne(n,h+.44,0,h-.11,-.36,h,-.02,h-.11,.36),Ht(n,Ei,.125),Kt(n,f),r.dash>0&&(ae(n,2.15,-.62,.62),Ht(n,f,.083),ae(n,2.28,-.82,.82),Ht(n,Ue,.038)),n.restore()}function G_(n,t,e,i){for(let s of t.mobs){if(s.kind===5||s.wait>0||s.hp>=s.mh||s.hp<=0)continue;let[r,o]=e(s.x,s.y,2*s.r+.7),a=fr(18,i*s.r*1.76),c=fr(2,i*.068);n.fillStyle=Ei,n.fillRect(r-a/2-1,o-c-1,a+2,c+2),n.fillStyle=s.glow>0?Ue:"#ff5774",n.fillRect(r-a/2,o-c,a*s.hp/s.mh,c)}}var Os=new Float32Array(112),hr=0;function $o(n,t,e,i){hr+4>Os.length||(Os[hr++]=n,Os[hr++]=t,Os[hr++]=e,Os[hr++]=i)}function W_(n,t,e,i){for(let s=0;s<hr;s+=4)if(ad(Os[s]-n)<Os[s+2]+e&&ad(Os[s+1]-t)<Os[s+3]+i)return!1;return!0}var D1=[0,-1,1,-2,2,-3];function X_(n,t,e,i,s,r,o){if(!t.text.length)return;hr=0;let a=s<915||r<500,[c,l]=e(t.p.x,t.p.y,1.1);if($o(c,l,1.65*i,1.68*i),t.boss&&t.boss.hp>0){let g=t.boss,[m,p]=e(g.x,g.y,1.1);$o(m,p,(g.r+.35)*i,(g.r+.3)*i*o)}t.banner&&$o(s*.5,r*.23,s*.16,r*.094),$o(s*.917,r*.18,s*.084,r*.084);for(let g of t.mark){if(g.kind!=="mine"||hr>=64)continue;let[m,p]=e(g.x,g.y);ur(m,p,i,s,r)||$o(m,p,i*.63,i*.65)}let f=!1,h=!1,u=0,d=0,x=a?4:7;n.textAlign="center",n.textBaseline="middle";for(let g=0;g<2;g++)for(let m=t.text.length-1;m>=0&&u<x;m--){let p=t.text[m],y=typeof p.msg=="number",v=p.msg==="暴击!",_=!y&&p.size>=40,b=1-Sn(p.life/p.max);if((y||v)!==(g===1)||p.life<=0||_&&(f||t.combo<3||t.banner||b>.76)||y&&(b>.82||d>=(a?2:4))||v&&(h||b>.57))continue;_&&(f=!0);let[w,T]=e(p.x,p.y,2.22);if(ur(w,T,i*1.1,s,r))continue;let E=_?.76:y?.82:1,M=fr(y?10:12,p.size*ie(i/44,.42,1.34)*E)*(1+.16*be(In*ri(1,b*4.5)));n.font="900 "+M.toFixed(1)+'px Barlow, Noto, "Microsoft YaHei", sans-serif';let S=n.measureText(p.msg).width*.5+M*.27,C=M*(_?.85:.66),I=ie(w,S+4,s-S-4),O=T-(1-(1-b)**3)*.69*i,F=0;for(let B=0;B<(y||v?3:D1.length);B++){let k=O+D1[B]*C*1.82;if(!(k-C<r*.133||k+C>r*(a?.79:.88))&&W_(I,k,S,C)){F=k;break}}F&&(y&&d++,v&&(h=!0),$o(I,F,S,C),u++,Ke(n,I,F,1,1,_?-.086:-.035),n.transform(1,0,-.105,1,0,0),n.globalAlpha=Sn(((_?.76:v?.57:y?.82:1)-b)*4.4),n.lineWidth=M*.19,n.strokeStyle=Ei,n.strokeText(p.msg,0,0),_&&(n.fillStyle="#e83a18",n.fillText(p.msg,0,M*.07)),n.fillStyle=p.color,n.fillText(p.msg,0,0),n.restore())}}function q_(n,t,e,i){let[s,r]=e(t.p.x,t.p.y,.87),o=i*1.63;n.save();let a=n.createRadialGradient(s,r,o*.37,s,r,o);a.addColorStop(0,"rgba(0,0,0,.82)"),a.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-out",n.fillStyle=a,n.fillRect(s-o,r-o,o*2,o*2),n.restore()}function $_(n,t,e,i,s){let r=t.p;if(r.dash>0||t.flash>.12){let[o,a]=s(r.x,r.y,.75),c=r.dash>0?be(In*Sn(r.dash/.235)):Sn(t.flash-.12);n.save(),n.globalAlpha=c*.36;for(let l=0;l<(e<915?16:28);l++){let f=(l*27.431+t.t*.13)%1,h=l%2?l%4===1?e:0:e*f,u=l%2?i*f:l%4===2?i:0,d=(.035+.16*((l*13.59+t.t*3)%1))*i,x=ri(.32,d/(cd(o-h,a-u)||1)),g=i*(l%5===0?.012:.004);Ne(n,h,u,h+(o-h)*x,u+(a-u)*x,h+(l%2?0:g),u+(l%2?g:0)),Kt(n,l%3?Ue:t.rage>0?si:"#ff9b19")}n.restore()}if(t.rage>0||t.hurtFX>0){let o=t.hurtFX>0,a=o?t.hurtFX*.83:.22*ri(1,t.rage*2);Ke(n,e/2,i/2,e/2,i/2);let c=n.createRadialGradient(0,0,.67,0,0,1.27);c.addColorStop(0,o?"#ff122f00":"#17deff00"),c.addColorStop(1,o?"#ff1239":"#24ecff"),n.globalAlpha=a,n.fillStyle=c,n.fillRect(-1,-1,2,2),n.restore()}t.flash>0&&(n.globalAlpha=ri(.135,t.flash*.5),n.fillStyle=t.rage?"#b5ffff":"#fff1b3",n.fillRect(0,0,e,i),n.globalAlpha=1)}function Z_(n,t,e,i,s,r,o,a){let c=t.fx.length>(a?88:206);for(let l of t.fx)l.type!=="trail"&&(l.type==="spark"&&(c&&l.r<.13&&l.a<4.66||a&&l.r<.085)||z_(n,l,t,e,i,s,r,o,c||a))}function U1(n,t,e,i,s,r){if(!t||i<=0||!s||!r)return;let o=n,a=i,c=ie(ad(e(0,1)[1]-e(0,0)[1])/a,.35,1);o.save(),o.lineJoin="round",o.lineCap="round",o.globalAlpha=1,L_(o,t,e,a,c,s,r);for(let l of t.fx)l.type==="trail"&&I_(o,l,e,a,c);V_(o,t,e,a,c),D_(o,t,e,a,s,r),F_(o,t,e,a,c),U_(o,t,e,a,s,r,c),Z_(o,t,e,a,c,s,r,s<915||r<500),q_(o,t,e,a);for(let l of t.mobs)l.hp>0&&l.kind!==5&&P1(o,l,t,e,a,c,s,r);G_(o,t,e,a),H_(o,t,e,a,c),$_(o,t,s,r,e),X_(o,t,e,a,s,r,c),t.boss?.hp>0&&P1(o,t.boss,t,e,a,c,s,r);for(let l of t.mark)R_(o,l,t,e,a,c);N_(o,t,e,a,s,r,c),o.restore()}var{sin:_l,cos:ud,abs:N1,max:dd,min:bl,exp:F1,PI:O1}=Math;function k1(n){let t=new Io(16773593,2.05);t.position.set(-7,12,5),n.add(t,new Ga(16775935,12099310,1.85))}function Y_(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[s,r]of[[0,.84],[.54,.78],[.73,.57],[.8,.23],[1,0]])e.addColorStop(s,"rgba(7,1,21,"+r+")");t.fillStyle=e,t.fillRect(0,0,128,128);let i=new yn(new Fe(1,1).rotateX(-O1/2),new Re({map:new Oi(n),transparent:!0,depthWrite:!1}),128);return i.frustumCulled=!1,i.renderOrder=-1,i}function B1(n,t){let e=new Fh({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"});e.setClearColor(0,0);let i=new wo,s=new wo,r=new Nr(-16,16,10,-10,.1,160);k1(i),k1(s);let o=s1(i),a=Y_(),c=new oe;i.add(a);let l=t.getContext("2d"),f,h,u,d=0,x=0,g=null,m,p,y,v,_,b,w,T=32,E=0,M=[],S=[],C=new Io(6483967,1.75);C.position.set(3.1,3.8,-4.8),s.add(C);let I,O,F,B,k=!1,D="auto",V=-1,P=new Pe;s.add(P);function U(){f||(f=M1(i),h=rd(i),I=Y0(i),B=X0(i))}function W(at,zt,N=!1){if(k=N,zt&&!O&&(O=$0(s)),F&&F.obj.removeFromParent(),F=null,N){if(u&&u.removeFromParent(),!S[at]){let it=new Pe;S[at]={obj:it,tick:I1(it,at)},it.scale.setScalar([.67,.61,.68,.6][at])}F=S[at],P.add(F.obj);return}u&&u.removeFromParent(),u=M[at]??(M[at]=p1(at)),(zt?P:i).add(u),u.position.set(0,0,0)}function H(at){typeof at=="string"&&(D=at),m=innerWidth,p=innerHeight,y=bl(devicePixelRatio||1,2,(D==="low"?1152:D==="high"?2560:1792)/m),e.setPixelRatio(bl(y,(D==="low"?960:D==="high"?2560:1664)/m)),e.setSize(m,p,!1),t.width=Math.floor(m*y),t.height=Math.floor(p*y),l.setTransform(y,0,0,y,0,0)}H();let $=55*O1/180,ot=_l($),gt=ud($);function K(at,zt,N=0){return[(at-d)*v+m*.5,((zt-x)*ot-N*gt)*v+p*.5]}function ct(at,zt,N){let tt=at.p,it=m/p,Q=ie(it*(at.wave===1?19.5:18.75),26.2,39),st=dd(16,bl(Q,25*ot*it+5)),xt=at.mode==="won",lt=xt?st*.74:st+(at.rage>0?1.6:at.boss?.8:0)+(tt.dash?1.1:0);(g!==at||V!==at.jump)&&(V=at.jump,u.rotation.y=-tt.a,b=tt.x,w=tt.y-1,T=lt,g=at);let pt=1-F1(-8*zt);T+=(lt-T)*pt;let $t=dd(.1,Nt+3.5-T*.5),Xt=dd(.1,Et+4-T*.5/it/ot),L=T*.312,A=T*.282/it/ot,Y=ie(tt.x*.91+tt.vx*.042,-$t,$t),nt=ie(tt.y*.92+tt.vy*.043-.55,-Xt,Xt);at.wave===0&&at.t<1.55&&(nt-=1.5),xt&&(Y=at.smash.x*.67+tt.x*.33,nt=at.smash.y*.67+tt.y*.33-.8),b=ie(b+(Y-b)*pt,tt.x-L,tt.x+L),w=ie(w+(nt-w)*pt,tt.y-A+.8,tt.y+A-.8);let dt=N?bl(.37,at.cam):0;d=b+_l(at.age*111)*dt*.64,x=w+_l(at.age*159)*dt*.7,v=m/T,r.left=-T/2,r.right=-r.left,r.top=p/2/v,r.bottom=-r.top,r.position.set(d,50*ot,x+50*gt),r.lookAt(d,0,x),r.updateProjectionMatrix()}function wt(at){let zt=0,N=(tt,it,Q)=>{c.makeScale(Q*2.65,1,Q*2.26),c.setPosition(tt,.035,it+.09),a.setMatrixAt(zt++,c)};N(at.p.x,at.p.y,1.27);for(let tt of at.mobs)tt.wait<=0&&tt.hp>0&&N(tt.x,tt.y,tt.r);a.count=zt,a.instanceMatrix.needsUpdate=!0}function Z(at,zt,N,tt=!0,it=!1){let Q=at.p;ct(at,zt,N),f(at,zt),h(at,zt),I(at,zt),B(at),o(at),wt(at);let xt=-Q.a-u.rotation.y;u.rotation.y+=Math.atan2(_l(xt),ud(xt))*(Q.dash?1:1-F1(-24*zt)),u.position.set(Q.x,0,Q.y),u.userData.update(at,zt,!1),e.render(i,r),l.clearRect(0,0,m,p),t1(l,at,K,v,m,p),l.save(),U1(l,at,K,v,m,p),l.restore(),!at.grace&&at.mode==="run"&&q0(l,at,K,v,m,p),tt&&W0(l,at,K,v,m,p,it),r1(l,at,m,p);let lt=at.boss;if(lt){let[pt,$t]=K(lt.x,lt.y,1.3),Xt=pt-m/2,L=$t-p/2,A=bl(m*.455/N1(Xt),p*.36/N1(L));A<.98&&(l.save(),l.translate(m/2+Xt*A,p/2+L*A),l.rotate(Math.atan2(L,Xt)),l.scale(m/1500,m/1500),l.fillStyle="#ff3061",l.strokeStyle="#1d071e",l.lineWidth=5,l.beginPath(),l.moveTo(21,0),l.lineTo(-11,-17),l.lineTo(-4,0),l.lineTo(-11,17),l.closePath(),l.stroke(),l.fill(),l.fillStyle="white",l.fillRect(-8,-3,13,6),l.restore())}}function yt(at,zt,N,tt,it){let Q=ie(5.84*m/p,9.4,13.65)/tt;r.left=-Q*.69,r.right=Q*.31,r.top=Q*p/m*.51,r.bottom=-Q*p/m*.49;let st=1.05+(tt-1)*.52;r.position.set(0,st+_l(it)*15,ud(it)*15),r.lookAt(0,st,0),r.updateProjectionMatrix(),P.rotation.y=N,O(at.age,at.car,k),F?F.tick(at.age):(u.rotation.y=0,u.userData.update(at,zt,!0)),e.render(s,r)}return{resize:H,loadWorld:U,select:W,draw:Z,garage:yt,project:K,renderer:e}}var Ci=new zl("./drive.mp3"),Dt={};for(let n of document.querySelectorAll("[id]"))Dt[n.id]=n;for(let n of document.querySelectorAll("[data-icon]"))n.innerHTML=cn(n.dataset.icon);var mt={assist:!1,zone:0,cleared:[!1,!1,!1,!1],zoneScores:[0,0,0,0],tuned:!1,quality:"auto",mini:!0,music:.7,fx:.8,dailyBest:0,car:0,hard:!1,muted:!1,record:[0,0],shake:!matchMedia("(prefers-reduced-motion: reduce)").matches};try{let n=JSON.parse(localStorage.getItem("crashcat-3"));if(n)mt={...mt,...n};else{let t=JSON.parse(localStorage.getItem("crashcat-1"));if(t)for(let e of["car","hard","muted","shake"])e in t&&(mt[e]=t[e])}}catch{}(!Number.isInteger(mt.car)||!ts[mt.car])&&(mt.car=0);for(let[n,t]of[["cleared",4],["zoneScores",4],["record",2]]){let e=Array.isArray(mt[n])?mt[n]:[];mt[n]=Array.from({length:t},(i,s)=>n==="cleared"?!!e[s]:Number.isSafeInteger(e[s])&&e[s]>=0?e[s]:0)}(!Number.isInteger(mt.zone)||!Ri[mt.zone])&&(mt.zone=0);for(let n of["music","fx"])Number.isFinite(mt[n])||(mt[n]=.75);Number.isSafeInteger(mt.dailyBest)||(mt.dailyBest=0);function Zo(){let n=kd();return mt.day!==n&&(mt.day=n,mt.dailyBest=0),n}Zo();(location.hash==="#assist"||document.body.hasAttribute("data-easy-drive"))&&(mt.assist=!0);Ci.setLevels(mt.music,mt.fx);function H1(n){if(!(!n||typeof n!="object")){for(let t of["record","zoneScores","cleared"])Array.isArray(n[t])&&(mt[t]=mt[t].map((e,i)=>t==="cleared"?e||n[t][i]===!0:Math.max(e,Number.isSafeInteger(n[t][i])?n[t][i]:0)));Zo(),n.day===mt.day&&Number.isSafeInteger(n.dailyBest)&&(mt.dailyBest=Math.max(mt.dailyBest,n.dailyBest))}}function Yi(){try{H1(JSON.parse(localStorage.getItem("crashcat-3"))),localStorage.setItem("crashcat-3",JSON.stringify(mt))}catch{}}window.addEventListener("storage",n=>{if(!(n.key!=="crashcat-3"||!n.newValue)){try{H1(JSON.parse(n.newValue))}catch{return}Qt==="home"&&!jr?(Dt.panel.querySelector(".record strong").textContent=fi(mt.record[+mt.hard]),Dt.panel.querySelector(".dayScore b").textContent=mt.dailyBest?fi(mt.dailyBest):"—"):Qt==="map"&&(Dt.panel.innerHTML=hf(mt))}});Ci.setMuted(mt.muted);var wn,J=null,Qt="home",jh=!1,Ae=null,Al=-2.36,El=0,Kh=0,Qh=0,tf=0,zs=0,z1,Wn=new Set,Yo=!1,Cl=!1;function Rl(n){clearTimeout(z1),Dt.notice.textContent=n,Dt.notice.classList.add("on"),z1=setTimeout(()=>Dt.notice.classList.remove("on"),1600)}function Il(){Ae=null,Wn.clear(),Cl=Yo=!1,zs=Kh=0,Dt.stick.style.opacity="",Dt.stick.firstChild.style.transform=""}function We(n){["run","upgrade"].includes(n)||Il(),(n==="home"||n==="map")&&Zo(),n==="upgrade"&&(zs=0,Dt.stick.style.opacity=""),n==="run"&&(Dt.notice.classList.remove("on"),Ae&&(Dt.stick.style.opacity=1)),Qt=n,document.body.dataset.state=n,Qh=0,Dt.panel.innerHTML=n==="map"?hf(mt):Fd(Qt,mt,J,jh),Dt.tools.innerHTML=xf(Qt,mt),Qt==="run"&&Y1()}function G1(){if(wn)return!0;try{return wn=B1(Dt.world,Dt.fx),wn.resize(mt.quality),!0}catch(n){return console.error(n),Rl("请使用支持 WebGL 2 的 Chrome 或 Edge，并开启硬件加速"),!1}}var jr="",W1=null,X1="";function Ml(n){jr||(W1=document.activeElement),jr=n,Dt.dialog.hidden=!1,Dt.dialog.innerHTML=n==="settings"?Bd(mt):zd(J),Dt.panel.inert=Dt.tools.inert=!0,Dt.dialog.querySelector("button")?.focus({preventScroll:!0})}function q1(){Dt.dialog.hidden=!0,Dt.dialog.replaceChildren(),jr="",Dt.panel.inert=Dt.tools.inert=!1,W1?.focus?.({preventScroll:!0}),(Qt==="pause"||Qt==="home"||Qt==="help")&&We(Qt)}Dt.dialog.addEventListener("input",n=>{let{value:t,name:e}=n.target;if(["music","fx"].includes(e)){if(mt[e]=Number(t)/100,n.target.nextElementSibling.textContent=t+"%",Ci.setLevels(mt.music,mt.fx),mt.muted){mt.muted=!1,Ci.setMuted(!1);let i=Dt.dialog.querySelector("[data-do=toggleMute]");i&&(i.textContent="声音开启",i.classList.add("selected"))}Yi()}});Dt.dialog.addEventListener("change",n=>{n.target.name==="fx"&&Ci.play("stash")});function $1(){J.power=mt.tuned?Object.fromEntries(xr.map(([n])=>[n,3])):mt.car===2?{saw:1}:mt.car===1?{arc:1}:{}}var Bs=1,Ll=.43,Qr=!1,Z1=-1;function Jh(n,t=!1){G1()&&(Qr=t,mt.exhibit=t?n:-1,t||(mt.car=n,Yi()),J=new ta(125,mt.car,mt.hard),Bs=1,Ll=.43,Al=-2.36,El=1.6,$1(),wn.select(n,!0,t),Il(),We("garage"))}function Sl(n=-1,t=""){if(!G1())return;Il(),jh=!1,Z1=n,X1=t;let e=t?Number(t):Math.floor(Math.random()*2**30)+1;J=new ta(e,t?e%3:mt.car,t?!1:mt.hard,n),J.daily=t,t&&J.say("每日挑战",ts[J.car].name+" · "+t.slice(4,6)+" 月 "+t.slice(6)+" 日","#ffe13b",1.4),wn.loadWorld(),wn.select(J.car,!1),We("run"),wn.draw(J,1/60,mt.shake,mt.mini,Ji),Ci.play("start"),tf=performance.now(),(innerHeight>innerWidth||document.hidden)&&We("pause")}function V1(){tf=performance.now(),We("run"),(innerHeight>innerWidth||document.hidden)&&We("pause")}function J_(n){let t=J.age-J.smash.time;J.age+=n,J.t+=n*.34;let e=t<.18?.09:.38;J.flash=Math.max(0,J.flash-n*1.5),J.cam=Math.max(0,J.cam-n*1.65);for(let i of J.fx)i.life-=n*e,i.x+=Math.cos(i.a)*i.v*e*n,i.y+=Math.sin(i.a)*i.v*e*n,i.v*=Math.pow(.94,n*e*60);J.fx=J.fx.filter(i=>i.life>0),J.text.length=0,wn.draw(J,n,mt.shake,mt.mini,Ji),t>=1.26&&ef()}function K_(){if(!J?.clearedZone)return;let{index:n,score:t}=J.clearedZone;J.clearedZone=null,mt.cleared[n]=!0,mt.zoneScores[n]=Math.max(mt.zoneScores[n]||0,t),Yi()}function ef(){J.mode==="won"&&(J.age=J.smash.time);let n=+J.hard;J.daily?J.daily===Zo()&&J.score>mt.dailyBest&&(mt.dailyBest=J.score,jh=!0,Yi()):J.practice<0&&J.score>mt.record[n]&&(mt.record[n]=J.score,jh=!0,Yi()),We(J.mode)}function Tn(n){switch(Ci.unlock(),n){case"start":["pause","dead","won","finish"].includes(Qt)?Sl(Z1,X1?Zo():""):Sl();return;case"daily":Sl(-1,Zo());return;case"settings":Ml("settings");return;case"share":Ml("share");return;case"close":q1();return;case"copy":{let t=Dt.dialog.querySelector("textarea");t.focus(),t.select();let e=s=>{let r=Dt.dialog.querySelector("output");r&&(r.textContent=s)},i=()=>{try{if(document.execCommand("copy")){e("战报已复制");return}}catch{}e("已选中战报，按 Ctrl+C 复制")};navigator.clipboard?.writeText?navigator.clipboard.writeText(t.value).then(()=>e("战报已复制"),i):i();return}case"assist":mt.assist=!mt.assist,Yi(),Ml("settings");return;case"toggleShake":case"toggleMini":case"toggleMute":{let t=n==="toggleShake"?"shake":n==="toggleMini"?"mini":"muted";mt[t]=!mt[t],Yi(),Ci.setMuted(mt.muted),Ml("settings");return}case"auto":case"low":case"high":mt.quality=n,Yi(),wn?.resize(n),J&&Qt==="pause"&&wn.draw(J,0,!1,mt.mini,Ji),Ml("settings");return;case"map":We("map");break;case"gozone":Sl(mt.zone);return;case"modpreview":mt.tuned=!mt.tuned,$1(),We("garage");break;case"trial":Sl(mt.exhibit);return;case"bosses":Jh(mt.car,!0);break;case"bigger":Bs=ie(Bs*1.17,.78,1.78);break;case"smaller":Bs=ie(Bs/1.17,.78,1.78);break;case"resetcam":Bs=1,Al=-2.36,Ll=.43,El=2;break;case"home":J=null,We("home");break;case"garage":Jh(mt.car);break;case"shake":mt.shake=!mt.shake,Yi(),We(Qt);break;case"hard":mt.hard=!mt.hard,Yi(),We(Qt),Rl(mt.hard?"狂热 · 密集车潮，预判炮击":"标准 · 撞穿四个街区");break;case"sound":mt.muted=!mt.muted,Yi(),Ci.setMuted(mt.muted),Dt.tools.innerHTML=xf(Qt,mt);break;case"full":(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()??Promise.reject()).catch(()=>Rl("当前浏览器未允许全屏"));break;case"help":We("help");break;case"pause":Qt==="run"&&We("pause");break;case"resume":V1();break;case"reroll":J.reroll&&(J.rerun(),We("upgrade"));return;default:if(/^zone[0-3]$/.test(n)){mt.zone=+n.slice(-1),We("map");return}if(n.startsWith("boss")&&Jh(+n.slice(-1),!0),n.startsWith("car")&&Jh(+n.slice(-1)),Qt==="upgrade"&&/^p[012]$/.test(n)){J.choose(+n[1]),V1();return}}Ci.play("click")}function Zi(n,t){let e=Dt[n];e.textContent!==String(t)&&(e.textContent=t)}function Tl(n,t){Dt[n].firstElementChild.style.transform="scaleX("+ie(t,0,1)+")"}function Y1(){let n=J.p,t=J.rage>0,e=J.boss,i=Ri[J.wave],s=J.missions[J.wave],r=s>=i.goal,o=J.field.kind===2&&J.field.chill>0?"  "+J.field.chill.toFixed(1)+"s":J.field.hack>0?"  "+J.field.hack.toFixed(1)+"s":"",a=i.verb+"  <b>"+(r?"×"+s:s+"/"+i.goal)+"</b>"+(r?"<strong>已达成</strong>":"")+o;Dt.mission.dataset.last!==a&&(Dt.mission.dataset.last=a,Dt.mission.innerHTML=a,Dt.mission.style.setProperty("--map",i.flag),Dt.mission.classList.toggle("win",r)),Dt.stage.classList.toggle("breached",!!e&&e.breach>J.t),Zi("pilot",ts[J.car].name),Zi("hp",Math.ceil(n.hp)+" / "+n.max),Tl("health",n.hp/n.max),Dt.vitals.classList.toggle("low",n.hp<n.max*.29),Zi("level",J.level>=14?"MAX":"LV."+J.level),Tl("scrap",J.level>=14?1:J.xp/J.goal),Zi("pts",String(J.score).padStart(6,"0").replace(/\B(?=(\d{3})+(?!\d))/g,",")),Zi("kills",J.kills),Zi("area",e?(e.breach>J.t?"破甲　":"BOSS　")+Hs[J.wave]:(J.daily?"每日 ":J.hard?"狂热 ":"")+"0"+(1+J.wave)+"　"+ci[J.wave]),Zi("clock",e?Math.ceil(e.hp/e.mh*100)+"%":io(J.age)),Tl("progress",e?e.hp/e.mh:J.round/J.duration),Dt.stage.classList.toggle("boss",!!e),Dt.bounty.hidden=!e,e&&Zi("bounty",e.reactor>J.t?"过载护甲 · 冲撞有效":J.bounty?"速杀奖励 +"+fi(J.bounty):J.t-J.huntStart<24?"杂兵得分递减":"杂兵不再计分"),Dt.combo.hidden=J.combo<3,J.combo>=3&&(Zi("hits",J.combo),Tl("timer",J.chainTime/2.25)),Dt.dash.childElementCount!==n.capacity&&(Dt.dash.innerHTML="<i></i>".repeat(n.capacity));for(let f=0;f<n.capacity;f++){let h=t||f<n.ammo?1:f===n.ammo?n.cool/J.recharge:0,u=Dt.dash.children[f];u.style.setProperty("--n",h*100+"%"),u.classList.toggle("loaded",h===1)}Zi("amount",t?J.rage.toFixed(1)+"s":J.energy>=100?"就绪":Math.floor(J.energy)+"%"),Dt.boost.classList.toggle("ready",J.energy>=100||t),Dt.zap.classList.toggle("ready",J.energy>=100),Tl("fuel",t?J.rage/6.4:J.energy/100);let c=J.energy>=100?Ji?"点击暴走":"按 E 暴走 · 无限冲刺":J.age<4&&!J.stats.dashes?Ji?"左手转向　右手冲撞":"方向键移动　按住空格冲撞":J.age<4?"一次撞爆 3 台，返还冲刺":"";if(!J.grace&&J.round>4&&J.round<9&&!r&&!J.banner&&J.energy<100&&(c=i.hint),J.practice>=0&&J.round<4&&!J.banner&&!J.wave&&(c=i.hint),J.practice>=0&&J.round<4&&J.wave>0&&(c=J.banner?"":i.hint),J.wave===1&&(c=af(J)||c),J.field?.truck?.ally&&J.field.truck.phase==="run"&&(c="劫车成功　重卡反向清道"),J.wave===3&&J.field.hack>0&&(c="引雷成功　落雷转向敌群"),mt.mini&&!c&&!J.banner&&!J.grace&&J.round>10&&J.round<14&&(c=J.wave%2?"冲撞紫色门，穿到地图另一侧":"绿色补给箱能修车、充能"),mt.assist&&!J.daily&&J.age<3.2&&!af(J)&&(c="单指驾驶　拖动或按方向键，自动冲撞和暴走"),J.strip&&!J.strip.escaped&&Math.abs((n.x-J.strip.x)*J.strip.nx+(n.y-J.strip.y)*J.strip.ny)<J.strip.width+1.25){let f=Math.abs(J.strip.nx)>.7?"左右":"上下";c=J.strip.life>J.strip.burn?"电网锁定　"+f+"换线！":"驶离电网！"}e&&e.wait<=0&&!J.banner&&J.t-J.huntStart<2&&!c&&(c="蓝圈亮起，迎头冲刺反击"),J.grace>0&&(c=""),Dt.tip.classList.toggle("now",c.startsWith("现在向")||!!J.strip&&!J.strip.escaped),Zi("tip",c),Dt.tip.hidden=!c;let l=J.banner;Dt.banner.hidden=!l,l&&(Dt.banner.style.color=l.color,Dt.banner.style.opacity=ie(l.time*4,0,1),Dt.banner.firstChild.textContent=l.big,Dt.banner.lastChild.textContent=l.small)}var Ji=matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",Ji);document.addEventListener("click",n=>{let t=n.target.closest("[data-do]");t&&(t.blur(),Tn(t.dataset.do))});document.addEventListener("contextmenu",n=>n.preventDefault());var wl=0;function J1(n){if(!Ae||Ae.id!==n.pointerId)return;if(Qt==="garage"){Al+=(n.clientX-Ae.x)*.012,Ll=ie(Ll+(n.clientY-Ae.y)*.006,.19,.88),Ae.y=n.clientY,Ae.x=n.clientX,El=6;return}let t=n.clientX-Ae.x,e=n.clientY-Ae.y,i=Math.max(wl,Math.hypot(t,e));Ae.ax=t/i,Ae.ay=e/i,Dt.stick.firstChild.style.transform="translate("+Ae.ax*wl+"px,"+Ae.ay*wl+"px)"}document.addEventListener("pointerdown",n=>{if(n.pointerType==="touch"&&!Ji&&(Ji=!0,document.body.classList.add("touch")),!jr){if(Qt==="finish"){ef();return}if(Qt==="garage"&&n.target.id==="turntable"){Ae={x:n.clientX,y:n.clientY,id:n.pointerId};return}if(!(Qt!=="run"||n.target.closest("[data-do]"))){if(Ci.unlock(),n.target===Dt.slam){Cl=n.pointerId,zs=.2;return}if(n.target===Dt.zap){J.ult();return}if(n.pointerType!=="mouse"&&!Ae){if(n.pointerType==="touch"&&n.clientX>innerWidth*.59&&(!mt.assist||J.daily)){zs=.2;return}Ae={x:n.clientX,y:n.clientY,ax:0,ay:0,id:n.pointerId},wl=Math.min(innerHeight*.085,62),Object.assign(Dt.stick.style,{opacity:1,left:n.clientX+"px",top:n.clientY+"px"})}}}});document.addEventListener("mousedown",n=>{if(!(jr||Qt!=="run"||n.target.closest("button")||n.sourceCapabilities?.firesTouchEvents)){if(n.button===2){Yo=!0,zs=.2;return}if(n.button===1){n.preventDefault(),J.ult();return}n.button!==0||Ae||(Ae={x:n.clientX,y:n.clientY,ax:0,ay:0,id:"mouse"},wl=Math.min(innerHeight*.085,62),Object.assign(Dt.stick.style,{opacity:1,left:n.clientX+"px",top:n.clientY+"px"}))}});document.addEventListener("mouseup",n=>{n.sourceCapabilities?.firesTouchEvents||(n.button===2&&(Yo=!1),n.button===0&&Ae?.id==="mouse"&&nf({pointerId:"mouse",button:0}))});document.addEventListener("mousemove",n=>{if(!n.sourceCapabilities?.firesTouchEvents&&(n.buttons&2||(Yo=!1),Ae?.id==="mouse")){if(!(n.buttons&1)){nf({pointerId:"mouse",button:0});return}J1({pointerId:"mouse",clientX:n.clientX,clientY:n.clientY})}});document.addEventListener("wheel",n=>{Qt==="garage"&&(n.preventDefault(),Bs=ie(Bs*Math.exp(-n.deltaY*.0013),.78,1.78))},{passive:!1});document.addEventListener("pointermove",J1);function nf(n){(n.button===2||n.type==="pointercancel")&&(Yo=!1),Cl===n.pointerId&&(Cl=!1),Ae?.id===n.pointerId&&(Ae=null,Dt.stick.style.opacity="",Dt.stick.firstChild.style.transform="")}document.addEventListener("pointercancel",nf);document.addEventListener("pointerup",nf);document.addEventListener("keydown",n=>{if(n.altKey||n.metaKey||n.ctrlKey)return;let t=n.code;if(jr){t==="Escape"&&(n.preventDefault(),q1());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Enter"].includes(t)&&n.preventDefault(),!n.repeat){if(Qt==="finish"){t==="Enter"&&(ef(),Tn("start"));return}if((t==="Enter"||t==="Space")&&document.activeElement?.matches("button[data-do]")){document.activeElement.click();return}if(t==="KeyM"||t==="KeyF"){Tn(t==="KeyM"?"sound":"full");return}if(t==="Escape"||t==="KeyP"){Qt==="run"?Tn("pause"):Qt==="pause"?Tn("resume"):(Qt==="help"||Qt==="garage"||Qt==="map")&&Tn("home");return}if(Qt==="map"){["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"].includes(t)&&Tn("zone"+(mt.zone+(["ArrowLeft","ArrowUp"].includes(t)?3:1))%4),(t==="Enter"||t==="Space")&&Tn("gozone");return}Qt==="run"?(Wn.add(t),(t==="Space"||t.startsWith("Shift"))&&(zs=.18),(t==="KeyE"||t==="KeyQ")&&J.ult()):Qt==="upgrade"?(/^(Key[WASD]|Arrow.+|Space|Shift.+)$/.test(t)&&Wn.add(t),/^(Digit|Numpad)[123]$/.test(t)&&Tn("p"+(+t.slice(-1)-1)),t==="KeyR"&&Tn("reroll")):Qt==="pause"&&t==="Enter"?Tn("resume"):Qt==="garage"&&["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(t)?Tn((Qr?"boss":"car")+((Qr?mt.exhibit:mt.car)+(["ArrowLeft","KeyA"].includes(t)?Qr?3:2:1))%(Qr?4:3)):["garage","home","dead","won"].includes(Qt)&&((t==="Enter"||t==="Space"||t==="KeyR")&&Tn(Qt==="garage"&&Qr?"trial":"start"),t==="KeyB"&&Qt==="garage"&&Tn(Qr?"garage":"bosses"),t==="KeyG"&&Tn("garage"),t==="KeyT"&&Qt==="home"&&Tn("map"),t==="KeyH"&&Qt==="home"&&Tn("help"))}});document.addEventListener("keyup",n=>Wn.delete(n.code));Dt.world.addEventListener("webglcontextlost",n=>{n.preventDefault(),Il(),Qt==="run"&&We("pause"),Rl("画面暂时中断，请稍候")});Dt.world.addEventListener("webglcontextrestored",()=>{wn?.resize(mt.quality),J&&["pause","upgrade","dead","won"].includes(Qt)&&wn.draw(J,0,!1,mt.mini,Ji),Rl("画面已恢复")});window.addEventListener("blur",()=>{Il(),Qt==="run"&&We("pause")});document.addEventListener("visibilitychange",()=>{document.hidden&&Qt==="run"&&We("pause")});window.addEventListener("resize",()=>{wn&&(wn.resize(),J&&Qt!=="garage"&&Qt!=="map"&&wn.draw(J,0,!1,mt.mini,Ji),Qt==="run"&&innerHeight>innerWidth&&We("pause"))});function Q_(n){let t=Number(Wn.has("KeyD")||Wn.has("ArrowRight"))-Number(Wn.has("KeyA")||Wn.has("ArrowLeft")),e=Number(Wn.has("KeyS")||Wn.has("ArrowDown"))-Number(Wn.has("KeyW")||Wn.has("ArrowUp"));Ae&&(t=Ae.ax,e=Ae.ay);let i=mt.assist&&!J.daily&&Math.hypot(t,e)>.35;i&&J.energy>=100&&J.ult();let s=i||Cl||Yo||Wn.has("Space")||Wn.has("ShiftLeft")||Wn.has("ShiftRight");(zs>0||s&&Kh<=0)&&J.dash(t,e)&&(Kh=J.rage>0?.287:.37,zs=0),zs-=n,Kh-=n,J.step(n,t,e)}function K1(n){let t=Math.min(.125,Math.max((n-tf)/1e3,0));if(tf=n,Qt==="finish")J_(t);else if(Qt==="run"){for(Qh+=t;Qh>=1/60&&J.mode==="run";)Q_(1/60),Qh-=1/60;wn.draw(J,t,mt.shake,mt.mini,Ji),K_(),Y1(),J.mode==="upgrade"?We("upgrade"):J.mode==="won"?We("finish"):J.mode==="dead"&&ef()}else Qt==="garage"&&(Ae||(El-=t,El<=0&&(Al+=t*.31)),J.age+=t,J.t+=t,wn.garage(J,t,Al,Bs,Ll));Ci.frame(J,Qt,t),J&&(J.sounds.length=0),requestAnimationFrame(K1)}We("home");requestAnimationFrame(K1);})();

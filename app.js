// The page itself, made for "Sodžius". The aerial photo is a map; places are measured in its own pixels (1782 x 1334).
Base.start((t,lang)=>{
const G=Base.G,e=Base.esc,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],rate=String(G.rating).replace('.',lang==='en'?'.':',');
const pic=(n,s,alt,o)=>Base.pic(n,s,{alt,...o});
const spot=[[172,640],[838,878],[868,655],[365,500],[258,365],[968,424]],shot=['namas','pavesine','tiltelis','terasa','sale','lemputes'];
let at=Base.kept('stop'),top=Base.kept('topic');if(!(at>=0&&at<6))at=0;if(!(top>=0&&top<t.topics.length))top=0;
$('#app').innerHTML=`
<header><a class="name" href="#top">Sodžius</a><a class="tel" href="${G.tel}">${G.phone}</a><div class="langs">${['lt','en','ru'].map(l=>`<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div></header>
<main id="top"><section class="open">
 <div class="say"><p class="demo">${t.demo}</p><h1>${t.h1}</h1><p>${t.lead}</p></div>
 <div class="map" id="map">${pic('planas','(min-width:960px) 78vw,135vw',t.altMap,{first:true,w:1782,h:1334})}<svg viewBox="0 0 1782 1334" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><path class="route" d="M172 640L330 760L400 850L520 880L700 850L838 878L790 790L868 655L948 520L880 420L700 280L600 215L480 285L440 400L365 500L258 365M868 392L968 424"/>${spot.map(([x,y],i)=>`<g transform="translate(${x} ${y})" data-spot="${i}"><g class="pin"><circle r="34"/><text y="12" text-anchor="middle">${i+1}</text></g></g>`).join('')}</svg></div>
 <div class="stop"><h2>${t.walk}</h2><div class="nums">${t.stops.map((s,i)=>`<button type="button" data-stop="${i}" aria-label="${t.step} ${i+1}: ${s[0]}">${i+1}</button>`).join('')}</div><div class="shot">${t.stops.map((s,i)=>`<div data-shot="${i}">${pic(shot[i],'(min-width:960px) 40vw,100vw',s[2],{first:i===at})}</div>`).join('')}</div><div class="tale" aria-live="polite"><h3 id="stopH"></h3><p id="stopP"></p></div></div>
</section>
<section class="feast"><div class="words"><h2>${t.hallH}</h2><p>${t.hallP}</p><p>${t.hallL}</p></div><div class="food">${pic('maistas','(min-width:960px) 58vw,100vw',t.altFood)}</div><div class="table">${pic('stalas','(min-width:960px) 34vw,100vw',t.altTable)}</div>
 <div class="fit"><h2>${t.fitH}</h2><dl>${t.fit.map(([n,w])=>`<div><dt>${n}</dt><dd>${w}</dd></div>`).join('')}</dl></div></section>
<section class="eve"><div class="dusk">${pic('vakaras','100vw',t.altEve,{w:1568,h:740})}</div><div class="night"><h2>${t.eveH}</h2><p>${t.eveP}</p></div></section>
<section class="know"><div><h2>${t.knowH}</h2><dl>${t.know.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div><div class="kids">${pic('vaikams','(min-width:960px) 34vw,100vw',t.altKids)}</div></section>
<section class="book" id="book"><div class="lead"><h2>${t.formH}</h2><p>${t.formP}</p><p class="ring"><a href="${G.tel}">${G.phone}</a></p><p>${t.revP(rate,G.reviews)}<br><a class="more" href="${e(G.reviewsUrl)}" target="_blank" rel="noopener">${t.revA}</a></p></div>
 <div id="box"><form id="form"><fieldset><legend>${t.topic}</legend>${t.topics.map((x,i)=>`<button type="button" data-pick="${i}">${x}</button>`).join('')}</fieldset>
 <div class="pair"><div><label for="car">${t.fCar}</label><input id="car" name="car" autocomplete="off" placeholder="${t.hCar}" maxlength="80"><p class="err" data-err="car"></p></div>
 <div><label for="phone">${t.fPhone}</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="30"><p class="err" data-err="phone"></p></div></div>
 <label for="name">${t.fName}</label><input id="name" name="name" autocomplete="name" maxlength="80"><p class="err" data-err="name"></p>
 <label for="message">${t.fMsg}</label><textarea id="message" name="message" rows="3" maxlength="1000" placeholder="${t.hMsg}"></textarea><p class="err" data-err="message"></p>
 <button class="go" type="submit">${t.send}</button></form></div></section>
</main>
<footer id="contacts"><h2>${t.conH}</h2><p>${t.addr}<br>${t.conP}</p><p class="links"><a href="${G.tel}">${G.phone}</a><a href="mailto:vida.juro@gmail.com">vida.juro@gmail.com</a><a href="${e(G.map)}" target="_blank" rel="noopener">${t.map}</a><a href="${G.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${G.instagram}" target="_blank" rel="noopener">Instagram</a></p><p class="demo">${t.demo}</p></footer>
<div class="dock" id="dock"><a href="${G.tel}">${t.call}</a><a href="#form">${t.ask}</a></div>`;
const go=i=>{at=i;Base.keep('stop',i);$('#stopH').textContent=t.stops[i][0];$('#stopP').textContent=t.stops[i][1];for(const b of all('[data-stop]'))b.setAttribute('aria-pressed',+b.dataset.stop===i);for(const g of all('[data-spot]'))g.classList.toggle('on',+g.dataset.spot===i);for(const d of all('[data-shot]')){const on=+d.dataset.shot===i;d.classList.toggle('on',on);d.toggleAttribute('aria-hidden',!on);if(!on)d.setAttribute('aria-hidden','true')}};
for(const b of all('[data-stop]'))b.onclick=()=>go(+b.dataset.stop);
$('#map').onclick=v=>{const s=$('#map svg'),p=new DOMPoint(v.clientX,v.clientY).matrixTransform(s.getScreenCTM().inverse());let best=0,far=1e9;spot.forEach(([x,y],i)=>{const d=Math.hypot(x-p.x,y-p.y);if(d<far){far=d;best=i}});go(best);const low=$('.tale').getBoundingClientRect().bottom-innerHeight+84;if(low>0&&innerWidth<960)scrollBy({top:low,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const choose=i=>{top=i;Base.keep('topic',i);for(const b of all('[data-pick]'))b.setAttribute('aria-pressed',+b.dataset.pick===i)};
for(const b of all('[data-pick]'))b.onclick=()=>choose(+b.dataset.pick);
go(at);choose(top);
Base.form($('#form'),{marked:()=>[t.topics[top]],sent:v=>{$('#box').innerHTML=`<div class="done" id="form" tabindex="-1"><h3>${t.okH}</h3><dl>${[[t.topic,t.topics[top]],[t.fCar,v.car],[t.fMsg.replace(/ \(.*/,''),v.message],[t.fName,v.name],[t.fPhone,v.phone]].filter(x=>x[1]).map(([a,c])=>`<div><dt>${a}</dt><dd>${e(c)}</dd></div>`).join('')}</dl><p>${t.okP}</p><button type="button" class="redo" id="again">${t.again}</button></div>`;$('.done').focus();$('#again').onclick=()=>{Base.forget();$(`[data-lang=${lang}]`).click();$('#book').scrollIntoView()}}});
Base.dock($('#dock'),'#form','.done','footer');
});

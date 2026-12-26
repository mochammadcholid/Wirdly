/* Mushaf 15 baris (Madinah) — render per halaman dari mushaf15.json + font UthmanicHafs_V22 */
(function(){
var st=document.createElement('style');
st.textContent='@font-face{font-family:"M15Hafs";src:url("UthmanicHafs_V22.ttf") format("truetype");font-display:swap}'
+'.wq-sl.m15-sl{overflow:hidden;padding:2px 6px calc(30px + env(safe-area-inset-bottom,0px));box-sizing:border-box}'
+'.m15-pg{margin:0 auto;display:flex;flex-direction:column;justify-content:center;direction:rtl;color:var(--text-main,#1E293B);font-family:"M15Hafs","Amiri",serif;visibility:hidden}'
+'.m15-pg.ok{visibility:visible}'
+'.m15-l{display:flex;align-items:center;justify-content:space-between;gap:.2em;white-space:nowrap;line-height:1;box-sizing:border-box}'
+'.m15-l.c{justify-content:center;gap:.28em}'
+'.m15-w{display:inline-block;white-space:nowrap}'
+'.m15-sn{justify-content:center;border:1.5px solid var(--theme-accent,#64748B);border-radius:10px;background:var(--theme-accent-soft,rgba(100,116,139,.12));margin:.12em 0;font-size:.78em}'
+'.m15-bs{justify-content:center}'
+'.m15-ft{position:absolute;left:0;right:0;bottom:calc(6px + env(safe-area-inset-bottom,0px));text-align:center;font-size:12px;font-weight:600;color:var(--text-muted,#64748B);direction:ltr;pointer-events:none}'
+'.m15-sl{position:relative}.m15-pg.v2 .m15-l{gap:.12em}'
+'.m15-w i{font-style:normal}'
+'.m15-nm{position:relative;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:1.15em;height:1.15em;border:.045em solid currentColor;border-radius:50%;font-size:.8em;line-height:1;opacity:.8;vertical-align:middle}'
+'.m15-nm::before{content:"";position:absolute;inset:.08em;border:.03em solid currentColor;border-radius:50%;opacity:.55}'
+'.m15-pg.tj .t0{color:#AAAAAA}'
+'.m15-pg.tj .t1{color:#AAAAAA}'
+'.m15-pg.tj .t2{color:#AAAAAA}'
+'.m15-pg.tj .t3{color:#537FFF}'
+'.m15-pg.tj .t4{color:#4050FF}'
+'.m15-pg.tj .t5{color:#000EBC}'
+'.m15-pg.tj .t6{color:#2144C1}'
+'.m15-pg.tj .t7{color:#2144C1}'
+'.m15-pg.tj .t8{color:#DD0008}'
+'.m15-pg.tj .t9{color:#D500B7}'
+'.m15-pg.tj .t10{color:#D500B7}'
+'.m15-pg.tj .t11{color:#26BFFD}'
+'.m15-pg.tj .t12{color:#169777}'
+'.m15-pg.tj .t13{color:#169200}'
+'.m15-pg.tj .t14{color:#58B800}'
+'.m15-pg.tj .t15{color:#A1A1A1}'
+'.m15-pg.tj .t16{color:#A1A1A1}'
+'.m15-pg.tj .t17{color:#FF7E1E}'
;
document.head.appendChild(st);

var AD='٠١٢٣٤٥٦٧٨٩';
function an(n){return String(n).replace(/\d/g,function(d){return AD[d]})}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

function bs(a,id){var lo=0,hi=a.length-1;while(lo<hi){var m=(lo+hi+1)>>1;if(a[m][2]<=id)lo=m;else hi=m-1}return lo}

function sw(x,tj){return tj?x:x.replace(/<[^>]+>/g,'')}
function lineHtml(D,L,ana,tj,v2){var G=v2?window.M15V.g:null;
 var t=L[0],c=L[1],s=L[2],f=L[3],l=L[4];
 if(t===1)return '<div class="m15-l m15-sn" data-t="sn"'+(v2?' style="font-family:M15Hafs,Amiri,serif"':'')+'>'+'\u0633\u064F\u0648\u0631\u064E\u0629 '+esc(ana[s-1]||'')+'</div>';
 if(t===2)return '<div class="m15-l m15-bs" data-t="bs"'+(v2?' style="font-family:M15P1"':'')+'>'+(v2?G.slice(0,4):D.w.slice(0,4)).map(function(x){return '<span class="m15-w">'+(v2?x:sw(x,tj))+'</span>'}).join('')+'</div>';
 var i=bs(D.a,f),h='';
 for(var id=f;id<=l;id++){
  while(i+1<D.a.length&&D.a[i+1][2]<=id)i++;
  var a=D.a[i],x=v2?G[id-1]:D.w[id-1],end=(id===(D.a[i+1]?D.a[i+1][2]-1:D.w.length));
  h+='<span class="m15-w wq-v" data-s="'+a[0]+'" data-a="'+a[1]+'">'+(v2?x:(end?'<span class=\"m15-nm\">'+String(x).replace(/\u06DD/g,'')+'</span>':sw(x,tj)))+'</span>';
 }
 return '<div class="m15-l'+(c?' c':'')+'" data-t="a">'+h+'</div>';
}

function fit(b){
 var pg=b.firstChild;if(!pg)return;
 var cs=getComputedStyle(b),W=b.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),
     H=b.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
 if(W<50||H<50)return;
 W=Math.min(W,620);
 var n=pg.children.length,full=n>=15,rh=H/15;
 pg.style.width=W+'px';pg.style.height=(rh*(full?15:n))+'px';pg.style.fontSize='100px';
 var mx=1;
 [].forEach.call(pg.children,function(r){
  if(r.dataset.t!=='a')return;
  if(!full||!r.classList.contains('c')){
   var w=0,k=r.children.length;[].forEach.call(r.children,function(e){w+=e.offsetWidth});
   w+=Math.max(0,k-1)*(parseFloat(getComputedStyle(r).columnGap)||20);
   if(w>mx)mx=w;
  }
 });
 var fs=Math.min(100*W*(full?1:.92)/mx,rh*.74);
 pg.style.fontSize=fs+'px';
 [].forEach.call(pg.children,function(r){r.style.height=rh+'px';if(r.classList.contains('m15-sn'))r.style.height=(rh*.86)+'px'});
 pg.classList.add('ok');
}

var V2P=null,FL={},FR={};
function get(f){var net=function(){return fetch(f).then(function(r){if(!r.ok)throw 0;return r})};if(!window.caches)return net();return caches.open('wirdly-quran-v1').then(function(c){return c.match('./'+f)}).then(function(m){return m||net()},net)}
if(window.caches&&window.FontFace)caches.match('./UthmanicHafs_V22.ttf').then(function(m){return m&&m.arrayBuffer()}).then(function(b){if(b)return new FontFace('M15Hafs',b).load().then(function(f){document.fonts.add(f)})}).catch(function(){});
function loadV2(){return V2P||(V2P=get('mushaf15v2.json').then(function(r){return r.json()}).then(function(j){window.M15V=j}).catch(function(e){V2P=null;throw e}))}
function loadFont(n){return FL[n]||(FL[n]=get('fonts/p'+n+'.ttf').catch(function(){return get('font/p'+n+'.ttf')}).then(function(r){return r.arrayBuffer()}).then(function(b){return new FontFace('M15P'+n,b).load()}).then(function(f){document.fonts.add(f);FR[n]=1}).catch(function(e){delete FL[n];throw e}))}
window.m15Render=function(b,p,ana,tj){
 var D=window.M15,P=D.p[p-1],ss=[],key={};
 P.forEach(function(L){
  var s=L[0]===1?L[2]:(L[0]===0&&L[3]?D.a[bs(D.a,L[3])][0]:0);
  if(s&&ss.indexOf(s)<0)ss.push(s);
 });
 b.classList.add('m15-sl');b._m15p=p;b._m15k=key;
 function draw(v2){
  if(b._m15k!==key)return;
  var h='';P.forEach(function(L){h+=lineHtml(D,L,ana,tj,v2)});
  b.innerHTML='<div class="m15-pg'+(tj&&!v2?' tj':'')+(v2?' v2':'')+'"'+(v2?' style="font-family:M15P'+p+',M15Hafs,serif"':'')+'>'+h+'</div><div class="m15-ft">'+p+'</div>';
  var go=function(){fit(b)};
  if(document.fonts&&document.fonts.load){document.fonts.load('40px M15Hafs').then(go,go)}else go();
  requestAnimationFrame(go);
  if(window.ResizeObserver&&!b._m15ro){b._m15ro=new ResizeObserver(function(){fit(b)});b._m15ro.observe(b)}
 }
 [p+1,p-1,p+2,p-2].forEach(function(n){if(!tj&&n>=1&&n<=D.p.length)loadFont(n).catch(function(){})});
 if(tj){draw(false)}
 else if(window.M15V&&FR[p]&&FR[1]){draw(true)}
 else{
  b.innerHTML='<div style="height:100%;display:flex;align-items:center;justify-content:center;opacity:.55;font-size:14px">Memuat halaman…</div><div class="m15-ft">'+p+'</div>';
  Promise.all([loadV2(),loadFont(p),loadFont(1)]).then(function(){draw(true)},function(){draw(false)});
 }
 return {ss:ss.length?ss:[1]};
};
})();

/* Sorot seluruh ayat saat ditekan */
new MutationObserver(function(ms){ms.forEach(function(r){var e=r.target;if(!e.classList||!e.classList.contains('m15-w'))return;var on=e.classList.contains('sel'),pg=e.closest('.m15-sl');if(!pg)return;pg.querySelectorAll('.m15-w[data-s="'+e.dataset.s+'"][data-a="'+e.dataset.a+'"]').forEach(function(x){if(x.classList.contains('sel')!==on)x.classList.toggle('sel',on)})})}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});

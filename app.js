'use strict';
(function(){
const T=window.TIMES, C=window.CONTENT;
if(window.RAMADAN_START)T.start=window.RAMADAN_START;
const DAYS=(+window.RAMADAN_DAYS===29)?29:30;
const AR='٠١٢٣٤٥٦٧٨٩';
const ar=s=>String(s).replace(/\d/g,d=>AR[d]);
const WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const GM=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const ORD=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر','الثالث عشر','الرابع عشر','الخامس عشر','السادس عشر','السابع عشر','الثامن عشر','التاسع عشر','العشرون','الحادي والعشرون','الثاني والعشرون','الثالث والعشرون','الرابع والعشرون','الخامس والعشرون','السادس والعشرون','السابع والعشرون','الثامن والعشرون','التاسع والعشرون','الثلاثون'];
const OFF=2*3600e3;
const KEYS=T.keys;
const CITY_ORDER=['alex','cairo','matrouh','menofia','portsaid'];
const LS={get(k,d){try{const v=localStorage.getItem('imsakiya-preview:'+k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem('imsakiya-preview:'+k,JSON.stringify(v));}catch(e){}}};
const Q=new URLSearchParams(location.search);
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- time ---------- */
function cairoMs(iso){const [d,t='00:00']=iso.split('T');const [y,m,dd]=d.split('-').map(Number);const [h,mi]=t.split(':').map(Number);return Date.UTC(y,m-1,dd,h,mi)-OFF;}
let __t0=null,__base=null;
function nowMs(){const q=Q.get('now');if(q){if(__t0===null){__t0=Date.now();__base=cairoMs(q);}return __base+(Date.now()-__t0);}return Date.now();}
function dateOf(i){const [y,m,d]=T.start.split('-').map(Number);const t=new Date(Date.UTC(y,m-1,d+i));return t.toISOString().slice(0,10);}
function todayIdx(){const iso=new Date(nowMs()+OFF).toISOString().slice(0,10);if(iso<dateOf(0))return -1;for(let i=0;i<DAYS;i++)if(dateOf(i)===iso)return i;return DAYS;}
function dayIdx(){const t=todayIdx();return t<0?0:(t>DAYS-1?DAYS-1:t);}
function isEid(){return todayIdx()>=DAYS;}
function isPre(){return todayIdx()<0;}
function gdate(iso){const [y,m,d]=iso.split('-').map(Number);const wd=new Date(Date.UTC(y,m-1,d)).getUTCDay();return {wd,d,m,y,long:WD[wd]+' '+ar(d)+' '+GM[m-1]+' '+ar(y)};}
function t12(hm){let [h,m]=hm.split(':').map(Number);h=h%12||12;return ar(h)+':'+ar(String(m).padStart(2,'0'));}
function city(){const c=LS.get('city','alex');return T.cities[c]?c:'alex';}
function row(i){return T.cities[city()].t[i];}
function tv(i,k){return row(i)[KEYS.indexOf(k)];}
function evMs(i,k){return cairoMs(dateOf(i)+'T'+tv(i,k));}

/* ---------- icons ---------- */
function starPath(cx,cy,R,r,n){let d='';for(let i=0;i<n*2;i++){const a=Math.PI*i/n-Math.PI/2,rr=i%2?r:R;d+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1);}return d+'Z';}
const I={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3.5 10.5 12 4l8.5 6.5V20a.8.8 0 0 1-.8.8H15v-5.6H9v5.6H4.3a.8.8 0 0 1-.8-.8z"/></svg>',
 sunrise:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 16a5 5 0 0 1 10 0"/><path d="M12 6.5V8.6M5.2 9.4l1.4 1.3M18.8 9.4l-1.4 1.3M3 13.6h1.9M19.1 13.6H21M2.5 16.5h19M6 19.5h12"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.2"/><path d="M3.5 9.5h17M8 3.3v3.4M16 3.3v3.4"/><g fill="currentColor" stroke="none"><circle cx="8" cy="13" r="1"/><circle cx="12" cy="13" r="1"/><circle cx="16" cy="13" r="1"/><circle cx="8" cy="16.8" r="1"/><circle cx="12" cy="16.8" r="1"/><circle cx="16" cy="16.8" r="1"/></g></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 2.6l2.6 3.1 4-.4-.4 4 3.1 2.7-3.1 2.7.4 4-4-.4L12 21.4l-2.6-3.1-4 .4.4-4L2.7 12l3.1-2.7-.4-4 4 .4z"/></svg>',
 dots:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="9" r="1.8"/><circle cx="12" cy="9" r="1.8"/><circle cx="18.5" cy="9" r="1.8"/></svg>',
 chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7 4.5 11 9 15"/><path d="M4.5 11h10a5 5 0 0 1 0 10H11"/></svg>',
 close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="18" cy="5.5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="18.5" r="2.6"/><path d="M8.3 10.8l7.4-4M8.3 13.2l7.4 4"/></svg>',
 exit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4H6.5A1.5 1.5 0 0 0 5 5.5v13A1.5 1.5 0 0 0 6.5 20H13"/><path d="M10 12h10M16.5 8.5 20 12l-3.5 3.5"/></svg>',
 ret:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M10 7l-5 5 5 5M4 5v14"/></svg>',
 rew30:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/></svg><b>٣٠</b>',
 fwd30:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z"/></svg><b>٣٠</b>',
 ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></svg>',
 next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 6v12l-9-6z"/><rect x="5" y="6" width="2.2" height="12" rx="1"/></svg>',
 prev:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 6v12l9-6z"/><rect x="16.8" y="6" width="2.2" height="12" rx="1"/></svg>',
 // big two-tone
 quran:'<svg viewBox="0 0 100 84" fill="none" stroke="var(--q2)" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"><path d="M50 20C39 12 25 10 11 12v54c14-2 28 0 39 8 11-8 25-10 39-8V12C75 10 61 12 50 20z" fill="var(--q1)"/><path d="M50 20v54"/></svg>',
 scroll:'<svg viewBox="0 0 100 84"><rect x="18" y="8" width="64" height="68" rx="4" fill="var(--q1)" stroke="var(--q2)" stroke-width="4"/><rect x="10" y="4" width="16" height="14" rx="7" fill="var(--q1)" stroke="var(--q2)" stroke-width="4"/><rect x="74" y="66" width="16" height="14" rx="7" fill="var(--q1)" stroke="var(--q2)" stroke-width="4"/><path d="M33 28h34M33 40h34M33 52h26" stroke="var(--q4)" stroke-width="5" stroke-linecap="round"/></svg>',
 mic:'<svg viewBox="0 0 100 84"><rect x="36" y="4" width="28" height="46" rx="14" fill="var(--q5)"/><path d="M42 18h16M42 26h16M42 34h16" stroke="var(--q6)" stroke-width="3" stroke-linecap="round"/><path d="M26 36c0 14 11 24 24 24s24-10 24-24M50 60v14M36 78h28" stroke="var(--q4)" stroke-width="5" stroke-linecap="round" fill="none"/></svg>',
 beads:'<svg viewBox="0 0 100 84"><g fill="var(--q5)">'+Array.from({length:14},(_,i)=>{const a=Math.PI*(-.5+i/14*2)+.22;return '<circle cx="'+(50+30*Math.cos(a)).toFixed(1)+'" cy="'+(32+26*Math.sin(a)).toFixed(1)+'" r="5.6"/>';}).join('')+'</g><path d="M50 58v8" stroke="var(--q4)" stroke-width="4"/><path d="M50 64 43 82h14z" fill="var(--q4)"/></svg>',
 clip:'<svg viewBox="0 0 60 56" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="8" width="40" height="44" rx="4"/><path d="M22 8V5h16v3M23 4.5h14"/><path d="M17 22l3 3 5-6M17 33l3 3 5-6M17 44l3 3 5-6M30 23h13M30 34h13M30 45h13"/></svg>',
 phones:'<svg viewBox="0 0 60 56" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M10 34v-6a20 20 0 0 1 40 0v6"/><rect x="7" y="32" width="9" height="16" rx="4"/><rect x="44" y="32" width="9" height="16" rx="4"/><path d="M24 36v8M28 33v14M32 36v8M36 38v4" class="wv"/></svg>',
 book:'<svg viewBox="0 0 60 56" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M30 15C23 10 14 9 6 10v32c8-1 17 0 24 5 7-5 16-6 24-5V10c-8-1-17 0-24 5zM30 15v32"/></svg>',
 sunUp:'<svg viewBox="0 0 64 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M18 30a14 14 0 0 1 28 0" fill="var(--sun)"/><path d="M32 4v7M14 11l4 4M50 11l-4 4M5 22h6M53 22h6M6 31h52M14 37h36M20 43h24"/></svg>',
 sunDown:'<svg viewBox="0 0 64 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M16 30a16 16 0 0 1 32 0" fill="var(--sun)"/><path d="M6 31h52M14 37h36M20 43h24"/></svg>',
 moon:'<svg viewBox="0 0 64 56" fill="none" stroke="currentColor" stroke-width="3"><path d="M40 6a22 22 0 1 0 18 34A20 20 0 0 1 40 6z" fill="var(--sun)"/></svg>',
 doc:'<svg viewBox="0 0 60 56" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M14 4h22l12 12v36H14z" fill="var(--docF)"/><path d="M36 4v12h12M21 26h20M21 34h20M21 42h14"/></svg>',
 chat:'<svg viewBox="0 0 60 56" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M30 6C17 6 6 14 6 25c0 6 3 11 8 14l-2 11 11-6c2 .5 4 .7 7 .7 13 0 24-8 24-19S43 6 30 6z" fill="var(--docF)"/><g fill="currentColor" stroke="none"><circle cx="20" cy="25" r="3"/><circle cx="30" cy="25" r="3"/><circle cx="40" cy="25" r="3"/></g></svg>',
 books:'<svg viewBox="0 0 60 56" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M6 36l24 10 24-10M6 28l24 10 24-10M6 20 30 10l24 10-24 10z"/></svg>',
 mosque:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M24 4v4M21 6.5h6"/><path d="M12 26c0-8 6-12 12-16 6 4 12 8 12 16"/><path d="M8 26h32v16H8zM14 42v-9a3 3 0 0 1 6 0v9M28 42v-9a3 3 0 0 1 6 0v9"/></svg>',
 openbook:'<svg viewBox="0 0 40 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M20 8C15 4 9 3 3 4v20c6-1 12 0 17 4 5-4 11-5 17-4V4c-6-1-12 0-17 4zM20 8v20"/><path d="M7 30 31 22M33 30 9 22" stroke-linecap="round"/></svg>',
 health:'<svg viewBox="0 0 100 84" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M50 76C30 62 10 48 10 30 10 18 19 10 29 10c9 0 16 5 21 12 5-7 12-12 21-12 10 0 19 8 19 20 0 18-20 32-40 46z" fill="var(--q5)" stroke="var(--q4)" stroke-width="4"/><path d="M20 40h14l5-11 8 22 6-13 4 2h23" stroke="var(--q1)" stroke-width="4.5"/></svg>',
 charity:'<svg viewBox="0 0 100 84" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M50 60C38 51 26 43 26 32c0-7 5-12 11-12 5 0 9 3 13 7 4-4 8-7 13-7 6 0 11 5 11 12 0 11-12 19-24 28z" fill="var(--q5)" stroke="var(--q4)" stroke-width="3.5"/><path d="M8 52c8 0 12 6 20 10 6 3 14 4 22 4h30c5 0 8 3 8 6s-3 6-8 6H44c-12 0-22-4-36-12" fill="var(--q1)" stroke="var(--q2)" stroke-width="4"/><path d="M8 50v20" stroke="var(--q2)" stroke-width="4"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.7.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2z"/></svg>',
 star8:'<svg viewBox="0 0 28 28" fill="none" stroke="var(--gold)" stroke-width="1.6" stroke-linejoin="round"><path d="M14 2l3 4.3 5.2-.5-.5 5.2L26 14l-4.3 3 .5 5.2-5.2-.5L14 26l-3-4.3-5.2.5.5-5.2L2 14l4.3-3-.5-5.2 5.2.5z"/></svg>'
};
const TOP_ORN='<div class="topOrn"><svg viewBox="0 0 220 30"><g fill="#0d5b3e">'+[18,30,42,54,166,178,190,202].map(x=>'<circle cx="'+(220-x)+'" cy="15" r="1.4"/>').join('')+'</g><g fill="#c0501b">'+[64,76,144,156].map(x=>'<path d="M'+x+' 11l4 4-4 4-4-4z"/>').join('')+'</g><g fill="#0d5b3e"><path d="M88 12l3 3-3 3-3-3zM132 12l3 3-3 3-3-3z"/></g><path d="M110 1l3.6 5 6.1-.6-.6 6.1 5 3.5-5 3.6.6 6.1-6.1-.6-3.6 5-3.5-5-6.1.6.6-6.1-5-3.6 5-3.5-.6-6.1 6.1.6z" fill="none" stroke="#c0501b" stroke-width="1.8"/><circle cx="110" cy="15" r="4.6" fill="#c0501b"/><circle cx="110" cy="15" r="2" fill="#fdf2e7"/></svg></div>';
const MOSQUE_LINE='<div class="mosqueLine"><svg viewBox="0 0 170 54"><defs><linearGradient id="mg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a8bd84"/><stop offset="1" stop-color="#cfd9b2"/></linearGradient></defs><g fill="url(#mg)"><path d="M85 8a2 2 0 1 1-.1 0z"/><path d="M60 50c0-14 11-22 25-26 14 4 25 12 25 26z"/><path d="M40 50c0-8 6-12 12-14 6 2 12 6 12 14zM106 50c0-8 6-12 12-14 6 2 12 6 12 14z"/><rect x="33" y="18" width="5" height="32" rx="1"/><rect x="132" y="18" width="5" height="32" rx="1"/><path d="M33 18l2.5-6 2.5 6zM132 18l2.5-6 2.5 6z"/><rect x="18" y="44" width="134" height="6" rx="2"/></g><path d="M88 6a5 5 0 1 0 0 8 4 4 0 1 1 0-8z" fill="#a8bd84"/></svg></div>';
function bdg(txt,cls){
 const cap=(c)=>'<svg class="'+c+'" viewBox="0 0 30 50" preserveAspectRatio="none"><path class="f" d="M0 1H5C12 1 14 11 19 17C22 21 27 23 29 25C27 27 22 29 19 33C14 39 12 49 5 49H0Z"/><path class="s" d="M0 1H5C12 1 14 11 19 17C22 21 27 23 29 25C27 27 22 29 19 33C14 39 12 49 5 49H0"/><path class="i" d="M0 4.5H4.5C10 4.5 11.5 13 16 19C18.5 22 22 23.6 23.4 25C22 26.4 18.5 28 16 31C11.5 37 10 45.5 4.5 45.5H0"/></svg>';
 return '<div class="bdg '+(cls||'')+'">'+cap('capL')+'<span>'+txt+'</span>'+cap('capR')+'</div>';
}
function header(){return TOP_ORN+'<div class="hdr"><div class="rk">'+(isEid()?'عيد مبارك':'رمضان كريم')+'</div><div class="lg"><img class="lgL" src="media/club_logo_sm.webp" alt="شعار النادي البحري للنيابة الإدارية"><img class="lgD" src="media/club_logo_white_sm.webp" alt="شعار النادي البحري للنيابة الإدارية"></div><div class="club">النادي البحري<br>للنيابة الإدارية</div></div>';}
function banner(){return '<div class="banner main"><img src="media/skyline.webp" alt="" width="1280" height="514"></div>';}
function subHead(title,orn){
 return '<div class="subBanner"><img src="media/skyline.webp" alt="" width="1280" height="514"><h1>'+title+'</h1></div>'+
  '<div class="subLight">'+TOP_ORN+'<h1>'+title+'</h1>'+(orn==='mosque'?MOSQUE_LINE:'')+'</div>';
}
function dayPill(){const i=dayIdx();return '<div class="pillRow"><span class="pill">'+ar(i+1)+' رمضان</span></div>';}
function backBtn(to){return '';}
function topBack(to){return '';}
/* ===== v17.2: سهم رجوع صغير فوق في اليمين للصفحات الفرعية (بدل زر «رجوع» السفلي) ===== */
const TOP_BACK='<button type="button" class="topBack" aria-label="رجوع" title="رجوع"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg></button>';

/* ---------- theme ---------- */
function setTheme(t){document.documentElement.dataset.theme=t;LS.set('theme',t);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#070a4f':'#fdf2e7';
 const s=document.documentElement.style;
 if(t==='dark'){s.setProperty('--q1','#fbf1dc');s.setProperty('--q2','#ffcc1f');s.setProperty('--q3','#53607a');s.setProperty('--q4','#ffc21a');s.setProperty('--q5','#ffcf2a');s.setProperty('--q6','#9a7a10');s.setProperty('--sun','#ffc21a');s.setProperty('--docF','none');}
 else{s.setProperty('--q1','#fdf3ea');s.setProperty('--q2','#0d5b3e');s.setProperty('--q3','#0d5b3e');s.setProperty('--q4','#c0501b');s.setProperty('--q5','#0d5b3e');s.setProperty('--q6','#e9f3ee');s.setProperty('--sun','none');s.setProperty('--docF','none');}
}

/* ---------- views ---------- */
const V={};
let route='today', tickers=[];
V.today=function(){
 const ti=todayIdx(), i=dayIdx(), d=gdate(dateOf(i));
 const cells=[['imsak','الإمساك'],['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
 const du=C.dua[i];
 return header()+banner()+
  '<div class="bdgRow main">'+bdg(ar(i+1)+' رمضان')+'</div>'+
  '<div class="dateLine">'+d.long+'</div>'+
  '<div class="cdLine" id="cd"></div>'+
  (ti<0?'<div class="sightNote">بانتظار ثبوت الرؤية الشرعية لهلال رمضان ١٤٤٨ (المواقيت فلكية)</div>':'')+
  '<div class="card times"><div class="ttl">مواقيت الصلاة اليوم</div><div class="tgrid">'+
   cells.map(([k,n])=>'<div class="'+(k==='fajr'?'fajr':k==='maghrib'?'mag':'')+'" data-k="'+k+'"><div class="k">'+n+'</div><div class="v">'+t12(tv(i,k))+'</div></div>').join('')+
  '</div></div>'+
  '<div class="card hi dua"><div class="tag"><span class="tagPill">دعاء اليوم</span>'+bdg('دعاء اليوم','sm')+'</div>'+
   '<div class="tx'+(du.t.length>120?' long':'')+'">'+esc(du.t)+'</div><div class="src">'+esc(du.s)+'</div></div>';
};
V.today.after=function(){
 const el=$('#cd');
 const f=()=>{
  const ti=todayIdx(),n=nowMs();let lbl='',tg=null;
  if(ti<0){el.style.display='none';return;}
  el.style.display='';
  if(ti>29){el.innerHTML='تقبّل الله منا ومنكم • كل عام وأنتم بخير';return;}
  const im=evMs(ti,'imsak'),mg=evMs(ti,'maghrib');let key=null;
  if(n<im){tg=im;lbl='باقي على الإمساك';key='imsak';}
  else if(n<mg){tg=mg;lbl='باقي على الإفطار';key='maghrib';}
  else if(ti<29){tg=evMs(ti+1,'imsak');lbl='باقي على إمساك الغد';}
  else{el.innerHTML='تقبّل الله منا ومنكم';return;}
  let s=Math.max(0,Math.floor((tg-n)/1000));const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60);s%=60;
  el.innerHTML=lbl+' <b>'+ar(h)+':'+ar(String(m).padStart(2,'0'))+':'+ar(String(s).padStart(2,'0'))+'</b>'+(ti===29?' • إن أتمّ الشهر ثلاثين':'');
  document.querySelectorAll('.tgrid>div').forEach(x=>x.classList.toggle('next',!!key&&x.dataset.k===key));
 };
 f();tickers.push(setInterval(f,1000));
};
V.month=function(){
 const ti=todayIdx();
 const rows=[];for(let i=0;i<DAYS;i++){const g=gdate(dateOf(i));rows.push('<tr class="'+(i===ti?'today':'')+(g.wd===5?' fri':'')+'" data-i="'+i+'"><td class="d"><b>'+ar(i+1)+'</b><small>'+(g.wd===5?'الجمعة':'رمضان')+'</small></td><td class="g"><b>'+ar(g.d)+'</b><small>'+GM[g.m-1]+'</small></td><td class="fajr">'+t12(tv(i,'fajr'))+'</td><td>'+t12(tv(i,'dhuhr'))+'</td><td class="asr">'+t12(tv(i,'asr'))+'</td><td class="mag">'+t12(tv(i,'maghrib'))+'</td><td>'+t12(tv(i,'isha'))+'</td></tr>');}
 return header()+banner()+
  '<div class="bdgRow main">'+bdg('إمساكية الشهر')+'</div><div class="mHead">رمضان ١٤٤٨</div>'+
  '<div class="tblWrap" id="tw"><table class="mt"><thead><tr><th>اليوم</th><th>الميلادي</th><th class="fajr">الفجر</th><th>الظهر</th><th>العصر</th><th class="mag">المغرب</th><th>العشاء</th></tr></thead><tbody>'+rows.join('')+'</tbody></table></div>'+
  '<div class="mBar"><div class="city"><label for="citySel">مواقيت الصلاة وفقًا لمدينة</label><div class="sel"><select id="citySel">'+cityOpts()+'</select></div></div><div class="vd"></div>'+
  '<button class="shareBtn" id="shareBtn"><span class="t"><b>مشاركة الإمساكية</b><small>صورة أو PDF</small></span><span class="ic">'+I.share+'</span></button></div>';
};
V.month.fill=true;
V.month.after=function(){
 const tw=$('#tw'),ti=todayIdx();
 const tr=tw.querySelector('tr.today')||(ti<0?tw.querySelector('tbody tr'):tw.querySelector('tbody tr:last-child'));
 if(tr&&ti>=0){const th=tw.querySelector('thead').offsetHeight;tw.scrollTop=Math.max(0,tr.offsetTop-th-tr.offsetHeight*2);}
 $('#citySel').onchange=e=>{LS.set('city',e.target.value);render();toast('المواقيت دلوقتي لمدينة '+T.cities[e.target.value].name);};
 $('#shareBtn').onclick=shareSheet;
};
function cityOpts(){const c=city();return CITY_ORDER.map(k=>'<option value="'+k+'"'+(k===c?' selected':'')+'>'+T.cities[k].name+'</option>').join('');}
V.zad=function(){
 return header()+banner()+'<div class="bdgRow main">'+bdg('زاد رمضان','sm')+'</div>'+
  '<div class="tiles six">'+
  '<button class="card tile" data-go="quran">'+I.quran+'القرآن الكريم</button>'+
  '<button class="card tile" data-go="hadith">'+I.scroll+'أحاديث نبوية</button>'+
  '<button class="card tile" data-go="khawater">'+I.mic+'خواطر</button>'+
  '<button class="card tile" data-go="adhkar">'+I.beads+'الأذكار</button>'+
  '<button class="card tile" data-go="health">'+I.health+'نصيحة صحية</button>'+
  '<button class="card tile" data-go="charity">'+I.charity+'عمل خير</button>'+
  '</div>';
};
V.zad.fill=true;
V.quran=function(){
 const j=dayIdx();
 return subHead('القرآن الكريم')+dayPill()+'<div class="lst">'+
  '<button class="card hi row" data-go="listen"><span class="ic">'+I.phones+'</span><span class="tt">الاستماع إلى الجزء '+ORD[j]+'</span><span class="chev">'+I.chev+'</span></button>'+
  '<button class="card row" data-go="read"><span class="ic" style="color:var(--gold)">'+I.book+'</span><span class="tt">تصفّح الجزء '+ORD[j]+'</span><span class="chev">'+I.chev+'</span></button>'+
  '</div>'+backBtn('zad');
};
/* juz data */
const juzCache={};
function loadJuz(n){if(juzCache[n])return Promise.resolve(juzCache[n]);return fetch('quran/juz'+n+'.json').then(r=>{if(!r.ok)throw 0;return r.json();}).then(d=>juzCache[n]=d);}
function juzOpts(sel){let s='';for(let n=1;n<=30;n++)s+='<option value="'+n+'"'+(n===sel?' selected':'')+'>الجزء '+ORD[n-1]+'</option>';return s;}
let viewJuz=null;
function curJuz(){return viewJuz||dayIdx()+1;}
V.read=function(){
 const n=curJuz();
 return topBack('quran')+subHead('تصفّح الجزء '+ORD[n-1])+dayPill()+
  '<div class="juzPick"><div class="sel"><select id="juzSel">'+juzOpts(n)+'</select></div></div>'+
  '<div class="fsBtns"><button class="tbtn" id="fsM" aria-label="تصغير الخط">أ−</button><button class="tbtn" id="fsP" aria-label="تكبير الخط">أ+</button></div>'+
  '<div class="card reader" id="rd"><div class="loading">جاري تحميل الجزء…</div></div>';
};
V.read.after=function(){
 const n=curJuz(),rd=$('#rd');
 const fs=LS.get('qfs',23);rd.style.setProperty('--qfs',fs+'px');
 $('#fsP').onclick=()=>{const v=Math.min(34,LS.get('qfs',23)+2);LS.set('qfs',v);rd.style.setProperty('--qfs',v+'px');};
 $('#fsM').onclick=()=>{const v=Math.max(17,LS.get('qfs',23)-2);LS.set('qfs',v);rd.style.setProperty('--qfs',v+'px');};
 $('#juzSel').onchange=e=>{viewJuz=+e.target.value;render(true);};
 loadJuz(n).then(d=>{
  let h='';
  const sv=LS.get('read.'+n,null);
  if(sv&&sv.y>80&&!sv.end)h+='<div class="resumeRow"><button class="resumeBtn" id="resumeRead">استئناف من حيث توقفت</button></div>';
  d.forEach(a=>{ if(a[4]){h+='<div class="sh">سورة '+a[4]+'</div>';if(a[1]!==1&&a[1]!==9)h+='<div class="bs">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';}
   h+='<span>'+a[3].replace(/۞\s*/g,'')+'</span><span class="an">﴿'+ar(a[2])+'﴾</span> ';});
  rd.innerHTML=h;
  const rb=$('#resumeRead');
  if(rb)rb.onclick=()=>{const v=LS.get('read.'+n,null);if(v)window.scrollTo({top:v.y,behavior:'smooth'});rb.parentNode.remove();};
  bindReadSave(n);
 }).catch(()=>{rd.innerHTML='<div class="loading">مش قادرين نحمّل الجزء دلوقتي. اتأكد من الاتصال بالإنترنت، أو <a href="https://quran.com/ar/juz/'+n+'" target="_blank" rel="noopener" style="color:inherit">افتح الجزء على موقع القرآن الكريم</a>.</div>';});
};
let readSaveT=null, readSaveFn=null;
function bindReadSave(n){
 if(readSaveFn){removeEventListener('scroll',readSaveFn);readSaveFn=null;}
 readSaveFn=()=>{clearTimeout(readSaveT);readSaveT=setTimeout(()=>{
  if(route!=='read')return;
  const max=document.documentElement.scrollHeight-innerHeight;
  if(max<200)return;
  const y=scrollY;
  LS.set('read.'+n,{y:Math.max(y,0),end:y>=max-60});
 },250);};
 addEventListener('scroll',readSaveFn,{passive:true});
}

/* audio — الروابط كلها في data/audio.js */
const AU=window.AUDIO||{juz:[],khawater:[]};
const P={audio:null,src:'',key:'',meta:null,playing:false,buf:false,lastSave:0};
function fmtT(sec){if(!isFinite(sec)||sec<0)return '--:--';sec=Math.floor(sec);const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),x=sec%60;return ar((h?h+':'+String(m).padStart(2,'0'):String(m).padStart(2,'0'))+':'+String(x).padStart(2,'0'));}
function ensureAudio(){
 if(P.audio)return P.audio;
 const a=P.audio=new Audio();a.preload='metadata';
 ['timeupdate','loadedmetadata','durationchange','play','pause','ended','seeked'].forEach(ev=>a.addEventListener(ev,()=>{
  if(ev==='play')P.playing=true;if(ev==='pause'||ev==='ended')P.playing=false;
  if(ev==='ended'&&P.key)LS.set('pos.'+P.key,0);
  if(ev==='timeupdate'&&P.key&&Math.abs(a.currentTime-P.lastSave)>5){P.lastSave=a.currentTime;LS.set('pos.'+P.key,Math.floor(a.currentTime));}
  updT();}));
 a.addEventListener('waiting',()=>{P.buf=true;updT();});
 a.addEventListener('playing',()=>{P.buf=false;P.playing=true;updT();});
 a.addEventListener('canplay',()=>{P.buf=false;updT();});
 a.addEventListener('error',()=>{P.playing=false;P.buf=false;updT();if((route==='listen'||route==='khawater')&&!navigator.onLine)offlineSheet();});
 return a;
}
function playerHTML(){
 return '<div class="seekWrap" id="seek" aria-label="شريط التقدّم"><div class="prog"><i id="pg" style="width:0"></i></div></div>'+
  '<div class="tline"><span id="tCur">'+fmtT(0)+'</span><span id="tTot">--:--</span></div>'+
  '<div class="ctrls"><button id="pBack" aria-label="رجوع ٣٠ ثانية">'+I.rew30+'</button><button class="big" id="pp" aria-label="تشغيل">'+I.play+'</button><button id="pFwd" aria-label="تقديم ٣٠ ثانية">'+I.fwd30+'</button></div>';
}
function updT(){
 const pg=$('#pg');if(!pg||!P.audio)return;const a=P.audio,d=a.duration,c=a.currentTime||0;
 pg.style.width=(isFinite(d)&&d>0?Math.min(100,c/d*100):0)+'%';
 $('#tCur').textContent=fmtT(c);$('#tTot').textContent=isFinite(d)?fmtT(d):'--:--';
 const pp=$('#pp');pp.innerHTML=P.playing?I.pause:I.play;pp.setAttribute('aria-label',P.playing?'إيقاف مؤقت':'تشغيل');
 const st=$('#pst');if(st)st.textContent=P.buf?'جاري التحميل…':(P.playing?'شغّال الآن':(c>1?'متوقف مؤقتًا':'جاهز للتشغيل'));
}
function seekBy(d){const a=P.audio;if(!a||!isFinite(a.duration))return;a.currentTime=Math.max(0,Math.min(a.duration,a.currentTime+d));}
function bindPlayer(url,key,meta){
 const a=ensureAudio();
 if(!url){const st=$('#pst');if(st)st.textContent='الرابط لسه مش متاح';return;}
 if(P.src!==url){
  a.pause();P.playing=false;P.buf=false;a.src=url;P.src=url;P.lastSave=0;
  const pos=LS.get('pos.'+key,0);
  if(pos>5)a.addEventListener('loadedmetadata',()=>{try{a.currentTime=pos;}catch(e){}},{once:true});
 }
 P.key=key;P.meta=meta;
 const setMS=()=>{if(!('mediaSession' in navigator))return;try{navigator.mediaSession.metadata=new MediaMetadata({title:meta.title,artist:meta.artist,album:'إمساكية رمضان'});
  navigator.mediaSession.setActionHandler('play',()=>a.play());navigator.mediaSession.setActionHandler('pause',()=>a.pause());
  navigator.mediaSession.setActionHandler('seekbackward',()=>seekBy(-30));navigator.mediaSession.setActionHandler('seekforward',()=>seekBy(30));}catch(e){}};
 $('#pp').onclick=()=>{if(a.paused){if(!navigator.onLine){offlineSheet();return;}const rc=$('#resumeChoice');if(rc)rc.remove();a.play().catch(()=>{if(!navigator.onLine)offlineSheet();});setMS();}else a.pause();};
 $('#pBack').onclick=()=>seekBy(-30);$('#pFwd').onclick=()=>seekBy(30);
 const sk=$('#seek');let drag=false;
 const at=e=>{const r=sk.getBoundingClientRect();const f=Math.max(0,Math.min(1,(r.right-e.clientX)/r.width));if(isFinite(a.duration)){a.currentTime=f*a.duration;updT();}};
 sk.onpointerdown=e=>{drag=true;try{sk.setPointerCapture(e.pointerId);}catch(x){}at(e);};
 sk.onpointermove=e=>{if(drag)at(e);};
 sk.onpointerup=sk.onpointercancel=()=>{drag=false;};
 updT();
}
V.listen=function(){
 const n=curJuz();
 return subHead('الاستماع إلى الجزء '+ORD[n-1])+dayPill()+
  '<div class="card hi player"><div class="pt">الجزء '+ORD[n-1]+'</div><div class="pr">بصوت '+esc(AU.juzReciter||'الشيخ محمود علي البنا')+'</div>'+
  '<div class="pn" id="pst">جاهز للتشغيل</div>'+
  (LS.get('pos.juz'+n,0)>5?'<div class="resumeChoice" id="resumeChoice"><div class="rcT">وقفت قبل كده عند '+fmtT(LS.get('pos.juz'+n,0))+'</div><div class="rcB"><button class="resumeBtn" id="rsResume">استئناف الاستماع</button><button class="resumeBtn alt" id="rsRestart">البدء من جديد</button></div></div>':'')+
  playerHTML()+
  '<div class="juzPick"><span>جزء تاني؟</span><div class="sel"><select id="juzSel">'+juzOpts(n)+'</select></div></div>'+
  '</div>'+backBtn('quran');
};
V.listen.after=function(){
 const n=curJuz();
 $('#juzSel').onchange=e=>{viewJuz=+e.target.value;if(P.audio)P.audio.pause();render(true);};
 bindPlayer((AU.juz||[])[n-1],'juz'+n,{title:'الجزء '+ORD[n-1],artist:AU.juzReciter||'الشيخ محمود علي البنا'});
 const a=ensureAudio(), rc=$('#resumeChoice');
 const hideRc=()=>{if(rc&&rc.parentNode)rc.remove();};
 const r1=$('#rsResume'), r2=$('#rsRestart');
 if(r1)r1.onclick=()=>{if(!navigator.onLine){offlineSheet();return;}hideRc();a.play().catch(()=>{});};
 if(r2)r2.onclick=()=>{if(!navigator.onLine){offlineSheet();return;}try{a.currentTime=0;}catch(e){}LS.set('pos.juz'+n,0);hideRc();a.play().catch(()=>{});};
};
V.hadith=function(){
 const i=dayIdx(),h=C.hadith[i];
 return topBack('zad')+subHead('أحاديث نبوية','mosque')+'<div class="goldRule"></div>'+
  '<div class="card hi hcard"><div class="hTop"><div class="pillRow"><span class="pill" style="font-size:15px;padding:2px 22px">حديث اليوم</span></div><span class="mosq">'+I.mosque+'</span></div>'+
  '<div class="htx">'+esc(h.t)+'</div><div class="hsrc"><span class="nar">'+esc(h.r)+'</span>'+esc(h.s)+'</div>'+
  '<div class="sharh"><div class="st"><span class="icD" style="color:var(--gold)">'+I.openbook+'</span>شرح مبسّط</div><p>'+esc(h.x)+'</p></div>'+
  (h.u?'<a class="sharhLink" href="'+esc(h.u)+'" target="_blank" rel="noopener">'+I.ext+'<span>الشرح الوافي</span></a><div class="sharhSrc">من موقع الدرر السنية</div>':'')+
  '</div>';
};
const ADH={morning:['أذكار الصباح','sunUp'],evening:['أذكار المساء','sunDown'],sleep:['أذكار النوم','moon']};
V.adhkar=function(){
 return subHead('الأذكار','mosque')+'<div class="goldRule"></div><div class="lst">'+
  Object.entries(ADH).map(([k,[n,ic]],x)=>'<button class="card row'+(x===0?' hi':'')+'" data-go="z-'+k+'"><span class="ic" style="color:var(--gold)">'+I[ic]+'</span><span class="tt">'+n+'</span><span class="chev">'+I.chev+'</span></button>').join('')+'</div>'+backBtn('zad');
};
function zKey(k){return 'z.'+k+'.'+new Date(nowMs()+OFF).toISOString().slice(0,10);}
function zState(k){return LS.get(zKey(k),{});}
function zView(k){
 const L=C.adhkar[k],st=zState(k);let done=0;
 const cards=L.map((z,j)=>{const c=st[j]||0,rem=Math.max(0,z.n-c);if(rem===0)done++;
  return '<button class="card zk'+(rem===0?' done':'')+'" data-z="'+j+'"><div class="zt'+(z.q?' q':'')+'">'+esc(z.t)+'</div><div class="zf"><span class="zs">'+esc(z.s)+(z.n>1?' • '+ar(z.n)+' مرات':'')+'</span><span class="zc">'+(rem===0?'✓':ar(rem))+'</span></div></button>';}).join('');
 return subHead(ADH[k][0],'mosque')+'<div class="goldRule"></div>'+
  '<div class="prog"><i style="width:'+(done/L.length*100)+'%"></i></div><div class="progT">'+ar(done)+' من '+ar(L.length)+(done===L.length?' • تقبّل الله':'')+'</div>'+
  '<div class="lst">'+cards+'</div><div class="tools"><button class="tbtn" id="zReset">ابدأ من الأول</button></div>'+backBtn('adhkar');
}
function zAfter(k){
 document.querySelectorAll('.zk').forEach(b=>b.onclick=()=>{const j=+b.dataset.z,z=C.adhkar[k][j],st=zState(k);st[j]=Math.min(z.n,(st[j]||0)+1);LS.set(zKey(k),st);
  const rem=z.n-st[j];b.querySelector('.zc').textContent=rem===0?'✓':ar(rem);if(rem===0){b.classList.add('done');if(navigator.vibrate)try{navigator.vibrate(30);}catch(e){}
   const nx=b.nextElementSibling;if(nx&&!nx.classList.contains('done'))setTimeout(()=>nx.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'}),250);}
  const L=C.adhkar[k];let done=0;L.forEach((zz,jj)=>{if((st[jj]||0)>=zz.n)done++;});$('.prog i').style.width=(done/L.length*100)+'%';$('.progT').textContent=ar(done)+' من '+ar(L.length)+(done===L.length?' • تقبّل الله':'');});
 $('#zReset').onclick=()=>{LS.set(zKey(k),{});render(true);};
}
['morning','evening','sleep'].forEach(k=>{V['z-'+k]=()=>zView(k);V['z-'+k].after=()=>zAfter(k);});
/* خواطر (v17): كل يوم من الثلاثين له خاطرة نصية في C.khawater[day-1].
   ولو اليوم ده ليه خاطرة مرئية/صوتية برابط حقيقي في AU.khawater (ملف data/audio.js) بتظهر بدل النص. */
function khOverride(d){
 const L=AU.khawater; if(!L)return null;
 let x=null;
 if(Array.isArray(L)) x=L.find(e=>e&&typeof e==='object'&&Number(e.day)===d)||null;
 else if(typeof L==='object') x=L[d]||L[String(d)]||null;
 if(!x||typeof x!=='object')return null;
 return String(x.u||x.video||'').trim()?x:null;
}
function khToday(){
 const d=dayIdx()+1, ov=khOverride(d);
 if(ov)return {day:d,type:'a',x:ov};
 const k=(C.khawater||[])[d-1];
 return k?{day:d,type:'t',k}:null;
}
function khMediaKind(x){
 if(x.type==='video'||x.type==='audio')return x.type;
 const u=String(x.u||x.video||'');
 if(ytId(u)||/\.(mp4|webm|m4v|mov)(\?|#|$)/i.test(u))return 'video';
 return 'audio';
}
function ytId(u){const m=String(u||'').match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);return m?m[1]:null;}
V.khawater=function(){
 const it=khToday();
 let body='';
 if(!it){body='<div class="card kHead small">خاطرة جديدة كل يوم</div>';}
 else if(it.type==='t'){
  const k=it.k;
  body='<div class="card hi kcard"><div class="hTop"><div class="pillRow"><span class="pill" style="font-size:15px;padding:2px 22px">خاطرة اليوم</span></div></div>'+
   '<div class="kTitle">'+esc(k.title)+'</div>'+
   '<div class="kread in">'+k.body.split(/\n\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')+'</div></div>';
 }else{
  const x=it.x;
  const kind=khMediaKind(x), url=x.u||x.video||'';
  let media='';
  if(kind==='video'){
   const id=ytId(url);
   media=id?'<div class="vbox"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'" title="'+esc(x.t||x.title||'')+'" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>'
          :'<div class="vbox"><video id="kv" controls playsinline preload="metadata" src="'+esc(url)+'"></video></div>';
  }else media=playerHTML();
  body='<div class="card hi player kcard"><div class="pillRow kpill"><span class="pill" style="font-size:15px;padding:2px 22px">خاطرة اليوم</span></div>'+
   (x.sample?'<div class="sampleBadge">خاطرة تجريبية</div>':'')+
   '<div class="pt">'+esc(String(x.t||x.title||'').replace(/^خاطرة صوتية:\s*/,''))+'</div><div class="pr">بصوت '+esc(AU.khReciter||'الشيخ الشعراوي')+'</div>'+
   (kind==='audio'?'<div class="pn" id="pst">جاهز للتشغيل</div>':'')+
   media+'</div>';
 }
 return subHead('خواطر','mosque')+'<div class="starRule">'+I.star8+'</div>'+body+
  '<div class="khDaily">خاطرة جديدة كل يوم</div>';
};
V.khawater.after=function(){
 const it=khToday();
 if(!it||it.type!=='a')return;
 const x=it.x, url=x.u||x.video||'';
 if(khMediaKind(x)==='video'){
  const v=$('#kv');
  if(v){v.addEventListener('play',()=>{if(!navigator.onLine){v.pause();offlineSheet();}});v.addEventListener('error',()=>{if(!navigator.onLine)offlineSheet();});}
  return;
 }
 bindPlayer(url,'kh'+it.day,{title:x.t||x.title||'',artist:AU.khReciter||'الشيخ الشعراوي'});
};

/* ---------- شاشة تهنئة عيد الفطر ---------- */
function eidTime(){
 const c=city(), o=(window.EID_PRAYER||{})[c];
 if(o)return o;
 const sr=T.cities[c].t[DAYS-1][KEYS.indexOf('sunrise')];
 let [h,m]=sr.split(':').map(Number); m+=20; h+=Math.floor(m/60); m%=60;
 return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
}
const GIFT='<svg viewBox="0 0 120 120" aria-hidden="true"><g class="gBase"><rect x="18" y="52" width="84" height="56" rx="6" fill="#b3122b"/><rect x="52" y="52" width="16" height="56" fill="#f3c64b"/><rect x="14" y="46" width="92" height="4" fill="#8d0d22" opacity=".0"/></g>'+
 '<g class="gLid"><rect x="12" y="36" width="96" height="20" rx="5" fill="#d4172f"/><rect x="52" y="36" width="16" height="20" fill="#f7d060"/><path d="M60 36C50 34 34 30 34 20c0-7 10-8 15-2 5 5 9 13 11 18z" fill="#f3c64b" stroke="#c99a22" stroke-width="2"/><path d="M60 36c10-2 26-6 26-16 0-7-10-8-15-2-5 5-9 13-11 18z" fill="#f3c64b" stroke="#c99a22" stroke-width="2"/><circle cx="60" cy="35" r="5" fill="#ffe28a"/></g></svg>';
V.eid=function(){
 return '<div class="eidWrap">'+
  '<div class="eidClub"><img class="lgL" src="media/club_logo_sm.webp" alt=""><img class="lgD" src="media/club_logo_white_sm.webp" alt=""><div>النادي البحري للنيابة الإدارية</div></div>'+
  '<div class="eidCard card hi">'+
   '<div class="eidT">عيد فطر مبارك</div>'+
   '<div class="eidS">تقبّل الله منا ومنكم صالح الأعمال،<br>وكل عام وأنتم بخير</div>'+
   '<div class="eidRule"></div>'+
   '<div class="eidP">موعد صلاة العيد في '+esc(T.cities[city()].name)+'<b>'+t12(eidTime())+' صباحًا</b></div>'+
  '</div>'+
  '<div class="giftArea" id="giftArea"><div class="burst" id="burst"></div>'+
   '<button class="giftBox" id="giftBox" aria-label="أهلاً بالعيد"><span class="gsvg">'+GIFT+'</span><span class="gLbl">أهلاً بالعيد</span><span class="tapHint" aria-hidden="true"><span class="tapRing"></span><svg class="tapHand" viewBox="0 0 64 80" aria-hidden="true"><path d="M22 41V12.5a6 6 0 0 1 12 0V33.5c1.2-2.6 5-3.2 7-.8c1.6-2.4 5.4-2.2 6.6.4c1.8-1.8 5.4-.8 5.8 2.2l1 11.2c.4 5.2-1 9.6-3.6 13.2l-2.3 3.3v8.5H24.5v-6.8l-8.8-11.6c-2.2-2.9-1.6-6.6 1-8.2c2.2-1.4 4.8-.6 6.6 1.8z" fill="#fff" stroke="#23304a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 36.5v8.5M41 36v9M47.6 36.6v8" fill="none" stroke="#c9cfdb" stroke-width="1.6" stroke-linecap="round"/></svg></span></button>'+
   '<div class="eidAudio hidden" id="eidCtl"><button id="eidToggle" aria-label="إيقاف الأغنية">'+I.pause+'</button><span>أهلاً بالعيد</span></div>'+
   '<button type="button" class="eidRestart hidden" id="eidRestart">البدء من جديد</button>'+
  '</div>'+
 '</div>';
};
let eidAudio=null, eidOpened=false, eidRepack=false;
V.eid.after=function(){
 const box=$('#giftBox'); if(!box)return;
 if(eidHintArmed)box.classList.add('hint-armed');
 const ctl=$('#eidCtl'), tg=$('#eidToggle'), rs=$('#eidRestart');
 const setIc=()=>{tg.innerHTML=(eidAudio&&!eidAudio.paused)?I.pause:I.play;};
 const showCtl=on=>{ctl.classList.toggle('hidden',!on);if(rs)rs.classList.toggle('hidden',!on);};
 const ensureAudio=url=>{if(!eidAudio){eidAudio=new Audio(url);eidAudio.preload='auto';eidAudio.addEventListener('play',setIc);eidAudio.addEventListener('pause',setIc);eidAudio.addEventListener('ended',setIc);eidAudio.addEventListener('play',syncEidFlow);eidAudio.addEventListener('pause',syncEidFlow);eidAudio.addEventListener('ended',syncEidFlow);}};
 const playSong=()=>{
  const url=(AU.eidSong||'').trim();
  if(!url)return;
  ensureAudio(url);
  try{eidAudio.currentTime=0;}catch(e){}
  eidAudio.play().catch(()=>{if(!navigator.onLine)offlineSheet();});
 };
 const openBox=()=>{
  eidOpened=true;
  box.classList.remove('repack');box.classList.add('open');
  burstFx($('#burst'));
  playSong();
  startEidFlow(900);
  setTimeout(()=>{if($('#eidCtl')===ctl&&eidOpened&&!eidRepack){showCtl(true);setIc();}},700);
 };
 if(eidOpened&&!eidRepack){box.classList.add('open');showCtl(true);setIc();startEidFlow(300);}
 else if(eidRepack){box.classList.add('repack');}
 box.onclick=()=>{
  if(eidOpened||eidRepack)return;
  openBox();
 };
 tg.onclick=()=>{
  if(!eidAudio){const url=(AU.eidSong||'').trim();if(!url)return;ensureAudio(url);}
  if(!navigator.onLine&&eidAudio.paused){offlineSheet();return;}
  if(eidAudio.paused){if(eidAudio.ended)eidAudio.currentTime=0;eidAudio.play().catch(()=>{});}else eidAudio.pause();
 };
 if(rs)rs.onclick=()=>{
  if(eidRepack||!eidOpened)return;
  eidRepack=true;eidOpened=false;
  stopEidFlow();
  if(eidAudio){eidAudio.pause();try{eidAudio.currentTime=0;}catch(e){}}
  showCtl(false);
  const bu=$('#burst');if(bu)bu.innerHTML='';
  box.classList.remove('open');box.classList.add('repack');
  setTimeout(()=>{
   eidRepack=false;
   if($('#giftBox')!==box)return;
   openBox();
  },650);
 };
};
function burstFx(host){
 if(!host)return;
 const cols=['#ff4d6d','#ffd84a','#4dd2ff','#7CFC9A','#ff9f43','#c77dff','#ffffff'];
 let h='';
 for(let i=0;i<14;i++){
  const x=(Math.random()*260-130).toFixed(0), d=(Math.random()*0.25).toFixed(2), c=cols[i%cols.length];
  h+='<span class="balloon" style="--x:'+x+'px;--d:'+d+'s;background:'+c+'"></span>';
 }
 for(let i=0;i<16;i++){
  const ang=Math.PI*2*i/16, dist=90+Math.random()*90;
  const x=(Math.cos(ang)*dist).toFixed(0), y=(Math.sin(ang)*dist-40).toFixed(0);
  h+='<span class="bstar" style="--x:'+x+'px;--y:'+y+'px;--d:'+(Math.random()*0.2).toFixed(2)+'s;color:'+cols[(i+2)%cols.length]+'">★</span>';
 }
 for(let i=0;i<8;i++){
  const ang=Math.PI*2*i/8+0.3, dist=70+Math.random()*80;
  const x=(Math.cos(ang)*dist).toFixed(0), y=(Math.sin(ang)*dist-60).toFixed(0);
  h+='<span class="bnote" style="--x:'+x+'px;--y:'+y+'px;--d:'+(Math.random()*0.25).toFixed(2)+'s;color:'+NOTE_COLS[i%NOTE_COLS.length]+'">'+noteSVG(i%3)+'</span>';
 }
 host.innerHTML=h;
 Array.from(host.children).forEach(el=>el.addEventListener('animationend',()=>el.remove()));
}
/* ===== v16.4: رموز الأنغام واستمرار خروج البالونات والأنغام من البوكس ===== */
const NOTE_COLS=['#ffd84a','#ffe9a3','#ff9f43','#ff6fae','#4dd2ff','#7CFC9A'];
const NOTE_SVG=[
 '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="7" cy="18" rx="4.2" ry="3" transform="rotate(-20 7 18)" fill="currentColor"/><rect x="9.8" y="3" width="2.2" height="15" fill="currentColor"/><path d="M12 3c4 1.2 6.5 3.6 5.6 7.6-.6-3-2.6-4.4-5.6-5z" fill="currentColor"/></svg>',
 '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="5.5" cy="18.5" rx="3.6" ry="2.6" transform="rotate(-20 5.5 18.5)" fill="currentColor"/><ellipse cx="16.5" cy="16.5" rx="3.6" ry="2.6" transform="rotate(-20 16.5 16.5)" fill="currentColor"/><rect x="8" y="4.5" width="1.9" height="14" fill="currentColor"/><rect x="19" y="2.5" width="1.9" height="14" fill="currentColor"/><path d="M8 4.5 20.9 2.5v3.2L8 7.7z" fill="currentColor"/></svg>',
 '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="9" cy="17.5" rx="4.4" ry="3.1" transform="rotate(-20 9 17.5)" fill="currentColor"/><rect x="12" y="2.5" width="2.2" height="15" fill="currentColor"/><path d="M14.2 2.5c4.6 1 7 3.4 6.3 7.8-1.2-3.2-3.2-4.6-6.3-5.1z" fill="currentColor"/></svg>'
];
function noteSVG(k){return NOTE_SVG[k%NOTE_SVG.length];}
let eidFlowT=null, eidFlowDelay=null, eidFlowN=0;
function eidFlowOn(){
 return route==='eid'&&isEid()&&eidOpened&&!eidRepack&&!!eidAudio&&!eidAudio.paused&&!eidAudio.ended&&!!$('#burst')&&document.visibilityState==='visible';
}
function stopEidFlow(){
 if(eidFlowT){clearInterval(eidFlowT);eidFlowT=null;}
 if(eidFlowDelay){clearTimeout(eidFlowDelay);eidFlowDelay=null;}
}
function syncEidFlow(){
 if(eidFlowOn()){if(!eidFlowT&&!eidFlowDelay)startEidFlow(0);}
 else stopEidFlow();
}
function startEidFlow(delay){
 stopEidFlow();
 const go=()=>{eidFlowDelay=null;if(!eidFlowOn())return;spawnEidFloat();eidFlowT=setInterval(()=>{if(!eidFlowOn()){stopEidFlow();return;}spawnEidFloat();},520);};
 if(delay>0)eidFlowDelay=setTimeout(go,delay);else go();
}
function spawnEidFloat(){
 const host=$('#burst');if(!host)return;
 eidFlowN++;
 const cols=['#ff4d6d','#ffd84a','#4dd2ff','#7CFC9A','#ff9f43','#c77dff'];
 const mk=(cls,html,style)=>{const el=document.createElement('span');el.className=cls;el.innerHTML=html;el.style.cssText=style;el.addEventListener('animationend',()=>el.remove());host.appendChild(el);setTimeout(()=>el.remove(),7000);};
 const side=eidFlowN%2?1:-1;
 const bx=(side*(45+Math.random()*95)).toFixed(0), bd=(3.6+Math.random()*1.2).toFixed(2), br=(Math.random()*16-8).toFixed(0);
 mk('balloon cont','','--x:'+bx+'px;--r:'+br+'deg;--dur:'+bd+'s;background:'+cols[eidFlowN%cols.length]);
 const nx=(-side*(35+Math.random()*100)).toFixed(0), nd=(3.4+Math.random()*1.2).toFixed(2), nr=(Math.random()*30-15).toFixed(0);
 mk('fnote',noteSVG(eidFlowN%3),'--x:'+nx+'px;--r:'+nr+'deg;--dur:'+nd+'s;color:'+NOTE_COLS[(eidFlowN+2)%NOTE_COLS.length]);
 if(host.children.length>40)Array.from(host.children).slice(0,host.children.length-40).forEach(e=>e.remove());
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')syncEidFlow();else stopEidFlow();});



/* ---------- v17.5: نصيحة صحية + عمل خير ---------- */
function tipCard(pill,txt){
 return '<div class="card hi tipCard"><div class="hTop"><div class="pillRow"><span class="pill" style="font-size:15px;padding:2px 22px">'+pill+'</span></div></div>'+
  '<div class="tipTx">'+esc(txt||'')+'</div></div>';
}
V.health=function(){
 const i=dayIdx();
 const h=(C.health||[])[i]||{};
 const ht=(h&&typeof h==='object')?h:{t:'',b:h};
 return subHead('نصيحة صحية','mosque')+dayPill()+'<div class="card hi tipCard healthCard"><div class="hTop"><div class="pillRow"><span class="pill" style="font-size:15px;padding:2px 22px">نصيحة اليوم</span></div></div>'+
  (ht.t?'<h2 class="tipTitle">'+esc(ht.t)+'</h2>':'')+'<div class="tipBody">'+esc(ht.b||'')+'</div></div>'+
  '<div class="khDaily">نصيحة جديدة كل يوم</div>';
};
function charityKey(i){return 'charity.done.'+i;}
function charityDone(i){return LS.get(charityKey(i),false)===true;}
function charityBtnHTML(done){return done?'<span class="ck">✓</span><span>تم بحمد الله</span>':'<span class="ck"></span><span>تم بحمد الله</span>';}
function charityShareURL(){
 const i=dayIdx(), deed=(C.charity||[])[i]||'';
 const url=location.origin+location.pathname;
 const txt='🌙 عمل خير — '+ar(i+1)+' رمضان\n\n'+deed+'\n\nمن إمساكية النادي البحري للنيابة الإدارية:\n'+url;
 return 'https://wa.me/?text='+encodeURIComponent(txt);
}
V.charity=function(){
 const i=dayIdx(), done=charityDone(i);
 return subHead('عمل خير','mosque')+dayPill()+tipCard('عمل اليوم',(C.charity||[])[i])+
  '<div class="chActs">'+
  '<button type="button" class="chDone'+(done?' on':'')+'" id="chDone" aria-pressed="'+(done?'true':'false')+'">'+charityBtnHTML(done)+'</button>'+
  '<a class="chWa" id="chWa" href="'+esc(charityShareURL())+'" target="_blank" rel="noopener"><span class="waIc">'+I.wa+'</span><span>مشاركة عبر واتساب</span></a>'+
  '</div>';
};
V.charity.after=function(){
 const b=$('#chDone'); if(!b)return;
 b.onclick=()=>{
  const i=dayIdx(), done=!charityDone(i);
  LS.set(charityKey(i),done);
  b.classList.toggle('on',done);b.setAttribute('aria-pressed',done?'true':'false');
  b.innerHTML=charityBtnHTML(done);
  if(done&&navigator.vibrate)try{navigator.vibrate(30);}catch(e){}
 };
};

const PARENT={today:'today',month:'month',zad:'zad',eid:'eid'};
function navOf(r){return PARENT[r]||'zad';}

/* ---------- render ---------- */
function render(keepScroll){
 tickers.forEach(clearInterval);tickers=[];
 if(isEid()&&route!=='eid')route='eid';
 if(!isEid()&&route==='eid')route='today';
 const v=V[route]||V.today;
 const el=$('#view');const y=keepScroll?scrollY:0;
 el.className=(v.fill?'fill':'')+(route==='eid'?' eidView':'');
 if(route!=='eid')stopEidFlow();
 syncEidWake();
 el.innerHTML=v();
 if(!isEid()&&!MAINS.includes(route))el.insertAdjacentHTML('afterbegin',TOP_BACK);
 syncNav();
 if(v.after)v.after();
 window.scrollTo(0,y);
 updateChrome();
}
/* التنقل (v17.3): «اليوم» دايمًا في العمق 0، التبويبات الرئيسية التانية عمق 1، الصفحات الفرعية عمق 2، صفحات المستوى التاني عمق 3.
   عمق 0: today | عمق 1: month أو zad | عمق 2: hadith/khawater/adhkar/quran | عمق 3: read/listen/z-*
   درج «المزيد» لو مفتوح بياخد مدخل زيادة فوق العمق الحالي */
const MAINS=['today','month','zad','eid'];
let navStack=[];
let depth=0;          /* عمق مدخل السجل الحالي (شامل درج المزيد لو مفتوح) */
let drawerInHist=false;/* الدرج المفتوح ليه مدخل في السجل */
let pendingNav=null;  /* تبويب رئيسي هنستبدله بعد history.go */
function lvl(r){
 if(r==='today'||r==='eid')return 0;
 if(r==='month'||r==='zad')return 1;
 if(r==='read'||r==='listen'||String(r).startsWith('z-'))return 3;
 return 2;
}
function parentRoute(r){
 if(r==='read'||r==='listen')return 'quran';
 if(String(r).startsWith('z-'))return 'adhkar';
 if(lvl(r)===2)return 'zad';
 if(lvl(r)===1)return 'today';
 return 'today';
}
function pauseAudioIf(from,to){if(r_isAudio(from)&&from!==to&&P.audio)P.audio.pause();}
function pushEntry(r,d){history.pushState({r,depth:d},'','#'+r);depth=d;}
function replaceEntry(r,d){history.replaceState({r,depth:d},'','#'+r);depth=d;}
/* لو الدرج مفتوح وقت التنقل لتبويب: نرجع خطوة لمدخل الصفحة اللي تحت الدرج الأول، وبعدين ننفّذ التنقل (pendingDrawer) */
let pendingDrawer=null;
function go(r){
 if(isEid()&&r!=='eid')return;
 if(!V[r])return;
 if(drawerInHist){
  drawerInHist=false;hideDrawer(true);
  if(r===route){history.back();return;}
  pendingDrawer=r;history.back();return;
 }
 if(r===route)return;
 if(r!=='read'&&r!=='listen')viewJuz=null;
 const t=lvl(r);
 if(t===0){
  if(depth>0){history.go(-depth);return;}
  pauseAudioIf(route,r);route=r;render();return;
 }
 if(t===1){
  if(depth===0){pushEntry(r,1);}
  else if(depth===1){replaceEntry(r,1);}
  else{pendingNav=r;history.go(-(depth-1));return;}
  pauseAudioIf(route,r);route=r;render();return;
 }
 /* صفحة فرعية */
 if(t>depth){
  /* نكمّل الآباء الناقصين (مثلًا لو صفحة فرعية اتفتحت من «اليوم») */
  let chain=[],p=parentRoute(r);
  while(lvl(p)>depth){chain.unshift(p);p=parentRoute(p);}
  if(depth===0&&lvl(r)>=2&&!chain.includes('zad')&&route!=='zad')chain.unshift('zad');
  chain.forEach(c=>pushEntry(c,lvl(c)));
  pushEntry(r,t);
 }else if(t===depth){replaceEntry(r,t);}
 else{pendingNav=r;history.go(-(depth-t));return;}
 pauseAudioIf(route,r);route=r;render();
}
function stepBack(){
 if(drawerInHist||drawerOpen()){closeDrawer();return;}
 if(depth>0){history.back();return;}
}
function r_isAudio(r){return r==='listen'||r==='khawater';}
window.addEventListener('popstate',e=>{
 const st=e.state||{};
 let r=st.r||'today';if(!V[r])r='today';
 if(isEid())r='eid';
 const d=(typeof st.depth==='number')?st.depth:lvl(r);
 depth=d;
 if($('#sheet'))$('#sheet').remove();
 if(st.drawer&&!isEid()){
  drawerInHist=true;
  route=r;if(r!=='read'&&r!=='listen')viewJuz=null;
  render();if(!drawerOpen())showDrawer();
  return;
 }
 drawerInHist=false;hideDrawer(true);
 if(pendingDrawer){
  const pd=pendingDrawer;pendingDrawer=null;
  route=r;if(r!=='read'&&r!=='listen')viewJuz=null;render();go(pd);return;
 }
 if(pendingNav){
  const pn=pendingNav;pendingNav=null;
  pauseAudioIf(route,pn);
  const td=lvl(pn);
  route=pn;replaceEntry(pn,td);
  if(pn!=='read'&&pn!=='listen')viewJuz=null;
  render();return;
 }
 pauseAudioIf(route,r);
 if(r!=='read'&&r!=='listen')viewJuz=null;
 route=r;render();
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const r=b.dataset.go;
 const dOpen=$('#drawer').classList.contains('open');
 if(r==='more'){if(dOpen)closeDrawer();else openDrawer();return;}
 go(r);});

/* ---------- الشريط السفلي: زر «تثبيت التطبيق» فقط لحد ما يتثبّت (v17.2) ---------- */
function drawerOpen(){const d=$('#drawer');return d.classList.contains('open')||(!d.classList.contains('hidden')&&!!d.innerHTML&&d.dataset.opening==='1');}
function onMain(){return drawerOpen()||MAINS.includes(route);}
function updateChrome(){
 const showFoot=!isInstalled()&&!isEid()&&!drawerOpen()&&['today','month','zad'].includes(route);
 const ft=$('#foot');if(ft)ft.classList.toggle('hidden',!showFoot);
 document.documentElement.classList.toggle('no-foot',!showFoot);
 const ib=$('#installBtn');
 if(ib)ib.classList.toggle('hidden',!showFoot);
 const tb=document.querySelector('#view > .topBack');
 if(tb)tb.onclick=stepBack;
 const et=$('#eidTheme');
 if(et){et.classList.toggle('hidden',!isEid());syncEidTheme();}
}
function syncNav(){
 const nv=$('#nav');
 const eid=isEid();
 nv.classList.toggle('eidNav',eid);
 nv.classList.toggle('hidden',eid);
 nv.querySelectorAll('button').forEach(b=>{
  const g=b.dataset.go;
  b.classList.toggle('hidden',eid&&g!=='more');
  if(g==='eid')b.classList.toggle('hidden',!eid);
  b.classList.toggle('on',g==='more'?drawerOpen():(g==='eid'?route==='eid'&&!drawerOpen():g===navOf(route)&&!drawerOpen()));
 });
}

/* ---------- تثبيت التطبيق ---------- */
let deferredInstall=null, installedFlag=false;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;installedFlag=false;updateChrome();});
window.addEventListener('appinstalled',()=>{installedFlag=true;deferredInstall=null;updateChrome();});
function isInstalled(){return installedFlag||standalone();}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function installHelpHTML(){
 return '<div class="instHelp"><div class="ihT">على أندرويد</div><ol><li>افتح الإمساكية في متصفح كروم.</li><li>اضغط زر «تثبيت التطبيق» الأخضر أسفل الشاشة، أو افتح قائمة المتصفح (⋮) واختار «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية».</li><li>اضغط «تثبيت»، وهتلاقي أيقونة الإمساكية على الشاشة الرئيسية.</li></ol>'+
 '<div class="ihT">على آيفون</div><ol><li>افتح الإمساكية في متصفح Safari.</li><li>اضغط زر المشاركة (مربع بيطلع منه سهم لفوق) أسفل الشاشة.</li><li>اختار «إضافة إلى الشاشة الرئيسية».</li><li>اضغط «إضافة»، وهتلاقي أيقونة الإمساكية على الشاشة الرئيسية.</li></ol></div>';
}
function installHelpSheet(){const s=sheet('<h3>طريقة تثبيت التطبيق</h3>'+installHelpHTML()+'<div class="sb"><button>تمام</button></div>');s.querySelector('.sb button').onclick=()=>s.remove();}
async function installClick(){
 if(deferredInstall){
  const d=deferredInstall;deferredInstall=null;
  try{d.prompt();const c=await d.userChoice;if(c&&c.outcome==='accepted'){installedFlag=true;LS.set('installed',true);}}catch(e){}
  updateChrome();return;
 }
 installHelpSheet();
}
function offlineSheet(){if($('#sheet'))return;const s=sheet('<h3 class="exitQ">للاستماع يرجى توصيل الهاتف بالإنترنت</h3><div class="sb"><button>حسناً</button></div>');s.querySelector('button').onclick=()=>s.remove();}

/* ---------- drawer ---------- */
function drawerHTML(){
 const t=document.documentElement.dataset.theme;
 return '<div class="dim" data-x="1"></div><div class="panel" role="dialog" aria-label="المزيد"><div class="dHead"><h2>المزيد</h2><button data-x="1" aria-label="إغلاق">'+I.close+'</button></div><div class="dRule"></div>'+
 '<div class="dSec">اختيار المحافظة</div><div class="dSecL">'+bdg('اختيار المحافظة','xs')+'</div><div class="dSel"><select id="dCity">'+cityOpts()+'</select></div><div class="dRule hr"></div>'+
 '<div class="dSec">مظهر التطبيق</div><div class="dSecL">'+bdg('مظهر التطبيق','xs')+'</div><div class="seg"><button data-t="light" class="'+(t==='light'?'on':'')+'">فاتح</button><button data-t="dark" class="'+(t==='dark'?'on':'')+'">غامق</button></div>'+
 '<div class="dRule hr"></div><button type="button" class="dBoard" id="dBoard"><span class="dBoardIc">'+I.scroll+'</span><span>كلمة مجلس الإدارة</span></button>'+
 '<div class="dRule hr"></div><div class="dClub"><img class="lgL" src="media/club_logo_sm.webp" alt="شعار النادي البحري للنيابة الإدارية"><img class="lgD" src="media/club_logo_white_sm.webp" alt="شعار النادي البحري للنيابة الإدارية" style="margin:0 auto"><small>مع تحيات</small><b>النادي البحري<br>للنيابة الإدارية</b></div></div>';
}
function openDrawer(){
 if(!drawerInHist){history.pushState({r:route,depth:depth+1,drawer:true},'','#'+route);depth=depth+1;drawerInHist=true;}
 showDrawer();
}
function showDrawer(){const d=$('#drawer');d.innerHTML=drawerHTML();d.classList.remove('hidden');d.dataset.opening='1';requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('open')));
 syncNav();updateChrome();
 d.querySelectorAll('[data-x]').forEach(x=>x.onclick=()=>closeDrawer());
 d.querySelector('#dCity').onchange=e=>{LS.set('city',e.target.value);render(true);toast('المواقيت دلوقتي لمدينة '+T.cities[e.target.value].name);};
 d.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{setTheme(b.dataset.t);d.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===b));});
 const db=d.querySelector('#dBoard');if(db)db.onclick=openBoardModal;
}

/* ---------- v17.5: نافذة كلمة مجلس الإدارة ---------- */
/* لوجو النادي المتحرك (نفس لوجو الإنترو): النسخة البيضاء على الغامق، والنسخة الملوّنة المتحركة على الفاتح */
function boardLogoHTML(){
 const light=document.documentElement.dataset.theme==='light';
 const anim=light?'media/club_logo_anim_light':'media/club_logo_anim_white';
 const still=light?'media/club_logo_720.png':'media/club_logo_720_white.png';
 const inner=REDUCED?'<img src="'+still+'" width="720" height="600" alt="النادي البحري للنيابة الإدارية">'
  :'<picture><source srcset="'+anim+'.webp" type="image/webp"><source srcset="'+anim+'.apng" type="image/apng"><img src="'+still+'" width="720" height="600" alt="النادي البحري للنيابة الإدارية"></picture>';
 return '<div class="boardLogo">'+inner+'</div>';
}
const BOARD_TEXT=['بسم الله الرحمن الرحيم',
 'يسعد مجلس إدارة النادي البحري للنيابة الإدارية أن يهدي السادة الأعضاء وأسرهم هذه الإمساكية الرقمية، رفيقًا يوميًا طوال الشهر الكريم، تجمع مواقيت الصلاة والإمساك والإفطار، وزادًا من الآيات والأحاديث والأدعية. سائلين الله أن يتقبل منا ومنكم صالح الأعمال، وأن يعيد هذه الأيام المباركة على مصرنا الغالية بالخير والأمن والرخاء.',
 'مجلس إدارة النادي البحري للنيابة الإدارية'];
let boardPrevFocus=null;
function openBoardModal(){
 if($('#boardModal'))return;
 boardPrevFocus=document.activeElement;
 const m=document.createElement('div');m.id='boardModal';m.className='modalBackdrop';
 m.innerHTML='<div class="modalCard" role="dialog" aria-modal="true" aria-labelledby="boardSubtitle">'+
  '<h2 id="boardTitle">'+esc(BOARD_TEXT[0])+'</h2><div class="boardRule"><span>'+I.star8+'</span></div>'+
  '<div class="boardBody"><p class="boardBasmala" id="boardSubtitle">كلمة مجلس الإدارة</p>'+boardLogoHTML()+'<p class="boardMsg">'+esc(BOARD_TEXT[1])+'</p><p class="boardSign">'+esc(BOARD_TEXT[2])+'</p></div>'+
  '<button type="button" class="boardClose" id="boardClose">إغلاق</button></div>';
 m.addEventListener('click',e=>{if(e.target===m)closeBoardModal();});
 document.body.appendChild(m);
 m.querySelector('#boardClose').onclick=closeBoardModal;
 requestAnimationFrame(()=>requestAnimationFrame(()=>m.classList.add('open')));
 m.querySelector('#boardClose').focus({preventScroll:true});
}
function closeBoardModal(){
 const m=$('#boardModal');if(!m)return;
 m.classList.remove('open');m.id='boardModalClosing';
 setTimeout(()=>m.remove(),220);
 try{if(boardPrevFocus&&boardPrevFocus.focus)boardPrevFocus.focus({preventScroll:true});}catch(e){}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#boardModal')){e.preventDefault();closeBoardModal();}});
window.addEventListener('popstate',()=>{if($('#boardModal'))closeBoardModal();});
function closeDrawer(now){
 if(drawerInHist){drawerInHist=false;hideDrawer(now);history.back();return;}
 hideDrawer(now);}
function hideDrawer(now){const d=$('#drawer');if(!d.classList.contains('open'))return;d.classList.remove('open');d.dataset.opening='0';setTimeout(()=>{if(!d.classList.contains('open'))d.innerHTML='';},now?0:300);
 syncNav();updateChrome();}
function exitApp(){
 try{if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});}catch(e){}
 try{window.close();}catch(e){}
 setTimeout(()=>{if(document.visibilityState==='visible'){closeDrawer();infoSheet('الخروج من التطبيق','لإغلاق الإمساكية اضغط زر القائمة الرئيسية في هاتفك');}},500);
}

/* ---------- sheets ---------- */
function sheet(html){const s=document.createElement('div');s.id='sheet';s.innerHTML='<div class="sh">'+html+'</div>';s.onclick=e=>{if(e.target===s)s.remove();};document.body.appendChild(s);return s;}
function infoSheet(t,p){const s=sheet('<h3>'+t+'</h3><p>'+p+'</p><div class="sb"><button>تمام</button></div>');s.querySelector('button').onclick=()=>s.remove();}
function confirmSheet(t,p,ok){const s=sheet('<h3>'+t+'</h3><p>'+p+'</p><div class="sb"><button data-a="1">أيوه</button><button>لا</button></div>');s.querySelectorAll('button').forEach(b=>b.onclick=()=>{s.remove();if(b.dataset.a)ok();});}
function shareSheet(){const s=sheet('<h3>مشاركة الإمساكية</h3><p>لمدينة '+T.cities[city()].name+'</p><div class="sb"><button data-f="png">صورة</button><button data-f="pdf">ملف PDF</button></div>');
 s.querySelectorAll('button').forEach(b=>b.onclick=()=>{s.remove();doShare(b.dataset.f);});}
let toastT=null;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200);}

/* ---------- share image / pdf ---------- */
function loadImg(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src;});}
async function drawSheet(){
 await (document.fonts?document.fonts.ready:Promise.resolve());
 const dark=document.documentElement.dataset.theme==='dark';
 const W=1240,rowH=58,top=360,H=top+60+rowH*DAYS+150;
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 const col={bg:dark?'#070a4f':'#fdf2e7',text:dark?'#ffffff':'#1b1b1b',title:dark?'#ffcc1f':'#0d5b3e',line:dark?'rgba(196,204,255,.35)':'#e6c39d',head:dark?'#0d1270':'#c0501b',headT:'#ffffff',fajr:dark?'#38e3ef':'#0d6b45',mag:dark?'#ffc928':'#c0501b',alt:dark?'rgba(255,255,255,.035)':'rgba(192,80,27,.05)',fri:dark?'#ffcc1f':'#0d5b3e'};
 g.fillStyle=col.bg;g.fillRect(0,0,W,H);
 if(dark){try{const sk=await loadImg('media/skyline.webp');g.globalAlpha=.95;g.drawImage(sk,0,0,W,W*514/1280);g.globalAlpha=1;const gr=g.createLinearGradient(0,200,0,500);gr.addColorStop(0,'rgba(7,10,79,0)');gr.addColorStop(1,col.bg);g.fillStyle=gr;g.fillRect(0,200,W,300);}catch(e){}}
 try{const lg=await loadImg(dark?'media/club_logo_white_sm.png':'media/club_logo_sm.png');const lw=170,lh=lw*lg.height/lg.width;g.drawImage(lg,W/2-lw/2,28,lw,lh);}catch(e){}
 g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
 g.fillStyle=col.title;g.font='900 64px Cairo';g.fillText('إمساكية رمضان ١٤٤٨ هـ',W/2,200);
 g.fillStyle=col.text;g.font='700 34px Cairo';g.fillText('مواقيت الصلاة لمدينة '+T.cities[city()].name+' • فبراير ومارس ٢٠٢٧',W/2,262);
 g.font='600 26px Cairo';g.fillStyle=dark?'#d5d8f3':'#5d4b3b';g.fillText('النادي البحري للنيابة الإدارية',W/2,310);
 const cols=[['اليوم',100],['التاريخ',230],['الإمساك',130],['الفجر',130],['الظهر',130],['العصر',130],['المغرب',130],['العشاء',130]];
 const tw=cols.reduce((a,c)=>a+c[1],0),x0=(W+tw)/2;
 g.fillStyle=col.head;roundRect(g,(W-tw)/2,top,tw,60,14);g.fill();
 g.font='800 28px Cairo';let x=x0;cols.forEach(([n,w])=>{g.fillStyle=n==='الفجر'&&dark?col.fajr:n==='المغرب'&&dark?col.mag:col.headT;g.fillText(n,x-w/2,top+31);x-=w;});
 for(let i=0;i<DAYS;i++){const y=top+60+i*rowH,gd=gdate(dateOf(i));
  if(i%2){g.fillStyle=col.alt;g.fillRect((W-tw)/2,y,tw,rowH);}
  g.strokeStyle=col.line;g.lineWidth=1;g.beginPath();g.moveTo((W-tw)/2,y+rowH);g.lineTo((W+tw)/2,y+rowH);g.stroke();
  const vals=[ar(i+1),WD[gd.wd]+' '+ar(gd.d)+' '+GM[gd.m-1],t12(tv(i,'imsak')),t12(tv(i,'fajr')),t12(tv(i,'dhuhr')),t12(tv(i,'asr')),t12(tv(i,'maghrib')),t12(tv(i,'isha'))];
  x=x0;vals.forEach((v,j)=>{const w=cols[j][1];g.fillStyle=j===3?col.fajr:j===6?col.mag:(j===0?col.title:(j===1&&gd.wd===5?col.fri:col.text));g.font=(j===1?'700 25px':'800 29px')+' Cairo';g.fillText(v,x-w/2,y+rowH/2+2);x-=w;});
 }
 g.fillStyle=dark?'#d5d8f3':'#5d4b3b';g.font='600 23px Cairo';
 g.fillText('الإمساك قبل الفجر بـ١٠ دقائق • حسب الهيئة المصرية العامة للمساحة • بداية الشهر حسب رؤية الهلال',W/2,H-100);
 g.fillStyle=col.title;g.font='800 30px Cairo';g.fillText('مع تحيات النادي البحري للنيابة الإدارية • رمضان كريم',W/2,H-50);
 return cv;
}
function roundRect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function makePdf(jpegBytes,iw,ih){
 const pw=595.28,ph=+(pw*ih/iw).toFixed(2);const enc=new TextEncoder();const parts=[];let len=0;const offs=[];
 const push=b=>{parts.push(b);len+=b.length;};const str=s=>push(enc.encode(s));
 str('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
 const obj=(n,body)=>{offs[n]=len;str(n+' 0 obj\n'+body+'\nendobj\n');};
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pw+' '+ph+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
 offs[4]=len;str('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+iw+' /Height '+ih+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpegBytes.length+' >>\nstream\n');push(jpegBytes);str('\nendstream\nendobj\n');
 const cs='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';obj(5,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
 const xref=len;let x='xref\n0 6\n0000000000 65535 f \n';for(let n=1;n<=5;n++)x+=String(offs[n]).padStart(10,'0')+' 00000 n \n';
 str(x+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF');
 return new Blob(parts,{type:'application/pdf'});
}
async function doShare(fmt){
 toast('بنجهّز الملف…');
 try{
  const cv=await drawSheet();const nm='إمساكية-رمضان-'+T.cities[city()].name;
  let blob,file;
  if(fmt==='pdf'){const durl=cv.toDataURL('image/jpeg',.92);const bin=atob(durl.split(',')[1]);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);blob=makePdf(u,cv.width,cv.height);file=new File([blob],nm+'.pdf',{type:'application/pdf'});}
  else{blob=await new Promise(r=>cv.toBlob(r,'image/png'));file=new File([blob],nm+'.png',{type:'image/png'});}
  window.__lastShare=file;
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'إمساكية رمضان ١٤٤٨'});return;}catch(e){if(e&&e.name==='AbortError')return;}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},4000);toast('اتحفظ الملف على جهازك');
 }catch(e){toast('حصلت مشكلة، جرّب تاني');}
}

/* ---------- fullscreen ---------- */
function standalone(){return matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}
let fsTried=false;
function tryFs(){if(fsTried)return;fsTried=true;if(standalone()||document.fullscreenElement||Q.has('nofs'))return;const el=document.documentElement;const f=el.requestFullscreen||el.webkitRequestFullscreen;if(f){try{const p=f.call(el,{navigationUI:'hide'});if(p&&p.catch)p.catch(()=>{});}catch(e){}}}
document.addEventListener('pointerdown',tryFs,{capture:true,once:false});

/* ---------- intro ---------- */
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
function logoPicture(){
 if(REDUCED)return '<img src="media/club_logo_720_white.png" width="720" height="600" alt="النادي البحري للنيابة الإدارية">';
 return '<picture><source srcset="media/club_logo_anim_white.webp" type="image/webp"><source srcset="media/club_logo_anim_white.apng" type="image/apng"><img src="media/club_logo_720_white.png" width="720" height="600" alt="النادي البحري للنيابة الإدارية"></picture>';
}
function startIntro(){
 const full=$('#intro'),q=$('#qintro');
 if(Q.has('nointro')){full.remove();q.remove();return;}
 const first=!LS.get('introDone',false)||Q.has('fullintro');
 if(first){
  LS.set('introDone',true);q.remove();$('#medal').innerHTML=logoPicture();full.classList.remove('hidden');void full.offsetWidth;full.classList.add('play');
  let t=setTimeout(hide,REDUCED?2500:11000);
  function hide(){clearTimeout(t);full.classList.add('hide');LS.set('introDone',true);setTimeout(()=>full.remove(),1100);}
  full.addEventListener('click',hide);
 }else{
  full.remove();q.classList.remove('hidden');
  let t=setTimeout(hide,3000);
  function hide(){clearTimeout(t);q.classList.add('hide');setTimeout(()=>q.remove(),700);}
  q.addEventListener('click',hide);
 }
}

/* ---------- boot ---------- */
setTheme(LS.get('theme','dark')==='light'?'light':'dark');
if(Q.get('theme')==='light'||Q.get('theme')==='dark')setTheme(Q.get('theme'));
if(Q.get('city')&&T.cities[Q.get('city')])LS.set('city',Q.get('city'));
route=isEid()?'eid':'today';
navStack=[];depth=0;drawerInHist=false;pendingNav=null;
/* دايمًا نفتح على «اليوم» ونتجاهل أي #hash في الرابط */
history.replaceState({r:route,depth:0},'','#'+route);
$('#nav').innerHTML=
 '<button data-go="today"><span class="icD">'+I.home+'</span><span class="icL">'+I.sunrise+'</span>اليوم</button>'+
 '<button data-go="month">'+I.cal+'الشهر</button>'+
 '<button data-go="zad">'+I.star+'زاد رمضان</button>'+

 '<button data-go="more">'+I.dots+'المزيد</button>';
if(!$('#foot')){const ft=document.createElement('div');ft.id='foot';document.body.appendChild(ft);}
/* ===== v16.5: زر تبديل المظهر على شاشة العيد ===== */
const EID_SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
const EID_MOON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.8 8.8 0 1 0 11.1 11.1z"/></svg>';
function syncEidTheme(){const et=$('#eidTheme');if(!et)return;const dark=document.documentElement.dataset.theme!=='light';
 et.innerHTML=dark?EID_SUN:EID_MOON;
 et.setAttribute('aria-label',dark?'التبديل إلى المظهر الفاتح':'التبديل إلى المظهر الغامق');}
if(!$('#eidTheme')){const et=document.createElement('button');et.id='eidTheme';et.type='button';et.className='hidden';document.body.appendChild(et);
 et.onclick=()=>{setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');syncEidTheme();};}
if(!$('#installBtn')){const ib=document.createElement('button');ib.id='installBtn';ib.type='button';
 ib.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.6 2.6h6.8"/><path d="M8.6 5.6h6.8"/><path d="M12 8.4v7.2"/><path d="M7.4 12.2 12 16.6l4.6-4.4" fill="#fff" stroke="#fff"/><path d="M4.2 20.4h15.6" stroke-width="2.6"/></svg><span>تثبيت التطبيق</span>';
 $('#foot').appendChild(ib);ib.onclick=installClick;}

/* ===== v17.5: عدّاد اليد يبدأ بعد انتهاء المقدمة + إبقاء الشاشة صاحية في صفحة العيد ===== */
let eidHintArmed=false;
function armEidHint(){eidHintArmed=true;const b=$('#giftBox');if(b)b.classList.add('hint-armed');}
function introShowing(){return !!($('#intro')||$('#qintro'));}
function watchIntroForHint(){
 if(!introShowing()){armEidHint();return;}
 const mo=new MutationObserver(()=>{if(!introShowing()){mo.disconnect();armEidHint();}});
 mo.observe(document.body,{childList:true,subtree:true});
}
let eidWake=null, eidWakePending=false, eidWakeRetryOn=false;
function eidScreenOn(){return route==='eid'&&isEid();}
function wakeGesture(){if(!eidScreenOn()){disarmWakeRetry();return;}acquireEidWake();}
function armWakeRetry(){if(eidWakeRetryOn)return;eidWakeRetryOn=true;document.addEventListener('pointerdown',wakeGesture,true);document.addEventListener('click',wakeGesture,true);}
function disarmWakeRetry(){if(!eidWakeRetryOn)return;eidWakeRetryOn=false;document.removeEventListener('pointerdown',wakeGesture,true);document.removeEventListener('click',wakeGesture,true);}
async function acquireEidWake(){
 if(!('wakeLock' in navigator)||eidWake||eidWakePending)return;
 if(!eidScreenOn()||document.visibilityState!=='visible')return;
 eidWakePending=true;
 try{
  const s=await navigator.wakeLock.request('screen');
  eidWakePending=false;
  if(!eidScreenOn()){try{s.release().catch(()=>{});}catch(e){}return;}
  eidWake=s;
  s.addEventListener('release',()=>{if(eidWake===s)eidWake=null;});
  disarmWakeRetry();
 }catch(e){eidWakePending=false;if(eidScreenOn())armWakeRetry();}
}
function releaseEidWake(){
 disarmWakeRetry();
 const s=eidWake;eidWake=null;
 if(s){try{s.release().catch(()=>{});}catch(e){}}
}
function syncEidWake(){if(eidScreenOn())acquireEidWake();else releaseEidWake();}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&eidScreenOn())acquireEidWake();});
window.addEventListener('pagehide',releaseEidWake);
render();startIntro();watchIntroForHint();
let lastDay=todayIdx();setInterval(()=>{const t=todayIdx();if(t!==lastDay){lastDay=t;if(['today','month','quran','hadith','khawater','eid'].includes(route)||isEid())render(true);}},30000);
if(Q.get('open')==='more')openDrawer();
if('serviceWorker' in navigator&&!Q.has('nosw'))addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{}));
window.__app={go,render,openDrawer,doShare,drawSheet,P};
})();

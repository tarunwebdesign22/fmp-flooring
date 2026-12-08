/**
 * Pages whose HERO contains the LeadConnector quote form (checked against the rendered HTML).
 * The path list only decides whether the overlay is shown from the very first paint; the script
 * still verifies the DOM (a `[data-hero-form]` marker) and reveals at once if there is no hero form.
 */
export const HERO_FORM_PATHS = [
  "/",
  "/homepagev3",
  "/lvp",
  "/hardwood",
  "/laminate",
  "/rubber",
  "/ceramic",
  "/carpet-tile",
  "/broadloom-carpet",
  "/vct",
  "/in-stock-specials",
];

export const GATE_MAX_MS = 3000;

/**
 * Inline, dependency-free script that runs in <head> before the body is parsed.
 *  - marks every IFRAME `load` (capture) so React can learn about loads that happened before hydration;
 *  - gives the hero iframe copy that matches the viewport its src as soon as it sits in its final place: Next streams the page
 *    inside <div hidden> and then MOVES it (a moved iframe reloads), so nothing is loaded while a [hidden] ancestor exists;
 *    the hidden desktop/mobile twin never loads a second form;
 *  - ignores the about:blank load every iframe fires, only the real form document counts;
 *  - injects form_embed.js as soon as <body> exists (an earlier run throws inside the script);
 *  - on hero-form pages keeps the existing .page-loader up until window load AND the visible hero iframe load,
 *    with a hard cap, then fades it out (html classes: fmp-gate -> fmp-gate-done -> fmp-gate-ended).
 */
export const gateScript = `(function(){
var d=document,h=d.documentElement;
function chk(){gate()}
function blank(t){try{return t.contentWindow.location.href==='about:blank'}catch(x){return false}}
d.addEventListener('load',function(e){var t=e.target;if(t&&t.tagName==='IFRAME'&&!blank(t)){t.setAttribute('data-fmp-loaded','1');chk()}},true);
var mq=matchMedia('(min-width:64rem)'),emb=0;
function fill(f){var s=f.getAttribute('data-src');if(!s||f.getAttribute('src')||f.closest('[hidden]'))return;var bp=f.getAttribute('data-hero-bp');if(!bp||(bp==='desktop')===mq.matches)f.setAttribute('src',s)}
function fillAll(r){var l=(r||d).querySelectorAll('iframe[data-src]');for(var i=0;i<l.length;i++)fill(l[i])}
function inject(){if(emb||!d.body)return;emb=1;var s=d.createElement('script');s.id='msgsndr-form-embed';s.async=true;s.src='https://link.msgsndr.com/js/form_embed.js';d.head.appendChild(s)}
var mo=new MutationObserver(function(ms){inject();for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++){var n=a[j];if(n.nodeType!==1)continue;if(n.tagName==='IFRAME')fill(n);else if(n.querySelectorAll)fillAll(n)}}});
mo.observe(d,{childList:true,subtree:true});
d.addEventListener('DOMContentLoaded',function(){inject();fillAll();mo.disconnect()});
if(mq.addEventListener)mq.addEventListener('change',function(){fillAll()});
var P=${JSON.stringify(HERO_FORM_PATHS)};
var path=location.pathname.replace(/\\/+$/,'')||'/';
var on=P.indexOf(path)>-1,done=false,win=d.readyState==='complete',timer;
function end(fade){
if(!on||done)return;done=true;clearTimeout(timer);
function fin(){h.classList.remove('fmp-gate','fmp-gate-done');h.classList.add('fmp-gate-ended');try{dispatchEvent(new Event('fmp-gate-end'))}catch(e){}}
if(!fade){fin();return}
h.classList.add('fmp-gate-done');setTimeout(fin,350)}
function gate(){
if(!on||done||!win)return;
var f=d.querySelectorAll('[data-hero-form] iframe'),ok=true;
for(var i=0;i<f.length;i++){if(f[i].getClientRects().length&&!f[i].hasAttribute('data-fmp-loaded')){ok=false;break}}
if(ok)end(true)}
if(!on)return;
h.classList.add('fmp-gate');
timer=setTimeout(function(){end(true)},${GATE_MAX_MS});
addEventListener('load',function(){win=true;gate()});
d.addEventListener('DOMContentLoaded',function(){if(!d.querySelector('[data-hero-form]'))end(false)});
})();`;

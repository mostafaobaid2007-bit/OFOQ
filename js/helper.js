(function(){
var d=document;
var css='#hf{position:fixed;bottom:16px;left:16px;z-index:99;background:#e0a96d;color:#3a2a10;border:0;border-radius:30px;padding:13px 20px;font-size:1rem;font-weight:bold;cursor:pointer;box-shadow:0 6px 16px #0003;font-family:inherit}'+
'#hp{display:none;position:fixed;bottom:74px;left:16px;z-index:99;width:min(350px,calc(100vw - 32px));background:#fff;border:1.5px solid #d9e1ee;border-radius:20px;box-shadow:0 10px 30px #0003;overflow:hidden;text-align:right;font-family:Tahoma,Arial,sans-serif;direction:rtl;color:#293241}'+
'#hp .hh{background:#3d5a80;color:#fff;padding:11px 14px;display:flex;justify-content:space-between;font-weight:bold}'+
'#hp .hh span{cursor:pointer}'+
'#hp .tb{display:flex;border-bottom:1px solid #d9e1ee}'+
'#hp .tb button{flex:1;border:0;background:#fff;padding:9px 4px;cursor:pointer;font-family:inherit;font-size:.85rem}'+
'#hp .tb button.on{background:#e3eaf4;font-weight:bold}'+
'#hp .pane{padding:10px}'+
'#hm{height:210px;overflow:auto;background:#f7f9fc;padding:8px;border-radius:12px}'+
'.hb{margin:6px 0;padding:8px 12px;border-radius:14px;max-width:88%;font-size:.93rem}'+
'.hb.bot{background:#e3eaf4}.hb.me{background:#fbf0e2;margin-right:auto}'+
'.hs{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}'+
'.hs button{border:1px solid #d9e1ee;background:#fff;border-radius:16px;padding:5px 10px;font-size:.78rem;cursor:pointer;font-family:inherit}'+
'.hi{display:flex}.hi input{flex:1;border:1.5px solid #d9e1ee;border-radius:12px;padding:9px;font-size:1rem;font-family:inherit}'+
'.hi button{border:0;background:#3d5a80;color:#fff;border-radius:12px;padding:0 14px;margin-right:6px;cursor:pointer;font-family:inherit}'+
'#hd{width:100%;direction:ltr;text-align:left;font-size:1.5rem;padding:8px;border:1.5px solid #d9e1ee;border-radius:12px;background:#f7f9fc;min-height:48px;margin-bottom:8px}'+
'#hk{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;direction:ltr}'+
'#hk button{font-size:1.15rem;padding:12px 0;border:0;border-radius:12px;background:#e3eaf4;cursor:pointer;font-family:inherit}'+
'#hk button.o{background:#d3deee}#hk button.e{background:#3d5a80;color:#fff}#hk button.c{background:#f6d9d9}'+
'#tm .f input,#tm .f select{width:100%;padding:9px;border:1.5px solid #d9e1ee;border-radius:12px;font-size:1rem;margin:4px 0;font-family:inherit}'+
'#tm .f button{width:100%;padding:11px;border:0;border-radius:12px;background:#3d5a80;color:#fff;font-size:1rem;cursor:pointer;margin-top:6px;font-family:inherit}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);

var w=d.createElement('div');
w.innerHTML='<button id="hf">💬 المساعد</button>'+
'<div id="hp"><div class="hh"><b>مساعد المنصة</b><span id="hx">✖</span></div>'+
'<div class="tb"><button class="on" data-t="ta">💬 مساعد</button><button data-t="tc">🧮 حاسبة</button><button data-t="tm">📐 مساحة</button></div>'+
'<div class="pane" id="ta"><div id="hm"><div class="hb bot">أهلًا! اكتب سؤالك أو اختر من الأسفل.</div></div>'+
'<div class="hs"><button>مشكلة في الكود</button><button>الصفحة لا تفتح</button><button>قانون المساحة</button><button>قانون المحيط</button></div>'+
'<div class="hi"><input id="hq" placeholder="اكتب سؤالك..."><button id="hsend">إرسال</button></div></div>'+
'<div class="pane" id="tc" style="display:none"><div id="hd">0</div><div id="hk"></div></div>'+
'<div class="pane f" id="tm" style="display:none"><select id="hs"><option value="r">مستطيل</option><option value="s">مربع</option></select>'+
'<input id="ha" type="number" min="0" step="any" placeholder="الطول (أو الضلع للمربع)">'+
'<input id="hb2" type="number" min="0" step="any" placeholder="العرض (للمستطيل)">'+
'<button id="hcalc">احسب</button><div id="hr" style="margin-top:8px;font-weight:bold"></div></div></div>';
d.body.appendChild(w);
function $(i){return d.getElementById(i)}

$('hf').onclick=$('hx').onclick=function(){var p=$('hp');p.style.display=p.style.display==='block'?'none':'block'};
var tabs=d.querySelectorAll('#hp .tb button');
tabs.forEach(function(b){b.onclick=function(){
  tabs.forEach(function(x){x.className=''});b.className='on';
  ['ta','tc','tm'].forEach(function(id){$(id).style.display=id===b.getAttribute('data-t')?'block':'none'});
}});

var keys=[['C','C','c'],['(','(','o'],[')',')','o'],['÷','/','o'],['7','7',''],['8','8',''],['9','9',''],['×','*','o'],['4','4',''],['5','5',''],['6','6',''],['−','-','o'],['1','1',''],['2','2',''],['3','3',''],['+','+','o'],['0','0',''],['.','.',''],['⌫','B',''],['=','=','e']];
var kh='';keys.forEach(function(k){kh+='<button class="'+k[2]+'" data-k="'+k[1]+'">'+k[0]+'</button>'});
$('hk').innerHTML=kh;
var ex='';
$('hk').onclick=function(e){
  var k=e.target.getAttribute('data-k');if(!k)return;
  if(k==='C')ex='';
  else if(k==='B')ex=ex.slice(0,-1);
  else if(k==='='){
    if(/^[0-9+\-*\/.() ]+$/.test(ex)){try{var r=Function('"use strict";return ('+ex+')')();ex=String(Math.round(r*1e6)/1e6)}catch(er){ex='خطأ'}}
  }else{if(ex==='خطأ')ex='';ex+=k}
  $('hd').textContent=ex||'0';
};

$('hcalc').onclick=function(){
  var s=$('hs').value,a=parseFloat($('ha').value),b=parseFloat($('hb2').value),o=$('hr');
  if(s==='s')b=a;
  if(isNaN(a)||isNaN(b)||a<=0||b<=0){o.style.color='#c62828';o.textContent='اكتب أرقامًا أكبر من صفر';return}
  o.style.color='#2e7d32';
  o.innerHTML='المساحة = '+(a*b)+' وحدة مربعة<br>المحيط = '+(2*(a+b))+' وحدة';
};

var kb=[
 [['كود','دخول','ادخل'],'اكتب الكود الشخصي المكوّن من 3 أرقام كما أعطاك المعلم، من غير مسافات. لو لا يعمل، اطلب من معلمك التأكد منه.'],
 [['مش بيفتح','مش بتفتح','لا تفتح','لا يفتح','بطيء','بطيئة','تعليق','معلق','إنترنت','انترنت'],'جرّب: 1) تأكد من الإنترنت. 2) حدّث الصفحة. 3) أغلق المتصفح وافتحه من جديد. لو استمرت المشكلة قل لمعلمك.'],
 [['اختبار','امتحان','قبلي','بعدي'],'الاختبار القبلي مدته 40 دقيقة، ثم الشاشات التعليمية، ثم الاختبار البعدي. أجب بهدوء وتركيز.'],
 [['مساحة'],'مساحة المستطيل = الطول × العرض. ومساحة المربع = الضلع × الضلع. الناتج بوحدات مربعة (سم²).'],
 [['محيط'],'محيط المستطيل = 2 × (الطول + العرض). ومحيط المربع = 4 × الضلع. الناتج بوحدات الطول (سم).'],
 [['حاسبة','آلة','الة'],'اضغط على تبويب «حاسبة» أو «مساحة» أعلى هذه النافذة.'],
 [['معلم','مدرس','مساعدة','مشكلة'],'لو مشكلتك لم تُحَل، اذكرها لمعلمك أو للباحث وسيساعدك.']
];
function reply(t){
  for(var i=0;i<kb.length;i++)for(var j=0;j<kb[i][0].length;j++)if(t.indexOf(kb[i][0][j])>-1)return kb[i][1];
  return 'لم أفهم سؤالك. جرّب كلمات مثل: الكود، الاختبار، مساحة، محيط، أو اطلب المساعدة من معلمك.';
}
function add(t,c){var e=d.createElement('div');e.className='hb '+c;e.textContent=t;$('hm').appendChild(e);$('hm').scrollTop=$('hm').scrollHeight}
function ask(t){add(t,'me');setTimeout(function(){add(reply(t),'bot')},250)}
d.querySelectorAll('.hs button').forEach(function(b){b.onclick=function(){ask(b.textContent)}});
function send(){var i=$('hq'),t=i.value.trim();if(!t)return;i.value='';ask(t)}
$('hsend').onclick=send;
$('hq').onkeydown=function(e){if(e.key==='Enter')send()};
})();

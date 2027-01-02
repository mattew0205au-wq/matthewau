(function(){
  'use strict';
  const params=new URLSearchParams(window.location.search);
  let lang=params.get('lang')||'';
  if(!lang){try{lang=localStorage.getItem('user_preferred_lang')||'';}catch(e){}}
  if(!lang||lang==='zh-HK')return;
  const pack=(window.PRIVACY_TRANSLATIONS||{})[lang];
  if(!pack)return;
  const esc=value=>String(value).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.title=pack.title+'｜Matthew Au';
  const meta=document.querySelector('meta[name="description"]');
  if(meta)meta.setAttribute('content',pack.title+' — Matthew Au official website privacy policy.');
  const main=document.querySelector('main');
  if(!main)return;
  main.innerHTML=
    '<div class="eyebrow">LEGAL · PRIVACY</div>'+
    '<h1>'+esc(pack.title)+'</h1>'+
    '<p class="updated">'+esc(pack.date)+'</p>'+
    '<section class="intro"><p>'+esc(pack.intro)+'</p><p>'+esc(pack.consent)+'</p></section>'+
    pack.sections.map(section=>'<section class="section"><h2>'+esc(section[0])+'</h2><p>'+esc(section[1])+'</p></section>').join('')+
    '<section class="section"><h2>'+esc(lang==='ja'?'言語と解釈':lang==='de'?'Sprache und Auslegung':lang==='fr'?'Langue et interprétation':lang==='es'?'Idioma e interpretación':lang==='pt'?'Idioma e interpretação':lang==='ko'?'언어 및 해석':lang==='ru'?'Язык и толкование':lang==='ar'?'اللغة والتفسير':lang==='id'?'Bahasa dan penafsiran':lang==='vi'?'Ngôn ngữ và giải thích':lang==='th'?'ภาษาและการตีความ':lang==='zh-CN'?'语言及解释':'Language and interpretation')+'</h2><p>'+esc(pack.final)+'</p></section>'+
    '<p class="note">'+esc(pack.note)+'</p>';
  const nav=document.querySelector('.topbar nav');
  if(nav)nav.innerHTML='<a href="./terms.html?lang='+encodeURIComponent(lang)+'">'+esc(pack.nav)+'</a><a href="./">'+esc(pack.back)+'</a>';
})();
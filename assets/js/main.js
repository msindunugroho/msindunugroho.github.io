var root=document.documentElement;
document.querySelector('.tema').onclick=function(){
  var t=root.dataset.tema==='dark'?'light':'dark';
  root.dataset.tema=t;window.name='tema='+t;
  try{localStorage.setItem('tema',t)}catch(e){}
};
var diam=matchMedia('(prefers-reduced-motion: reduce)').matches;

// animasi masuk
if('IntersectionObserver' in window&&!diam){
  var pilih='.masuk,h1,h2,p,footer>div';
  var io=new IntersectionObserver(function(daftar){
    daftar.filter(function(d){return d.isIntersecting}).forEach(function(d,i){
      var el=d.target;io.unobserve(el);
      el.style.transitionDelay=i*0.12+'s';
      el.classList.add('tampil');
      setTimeout(function(){el.classList.remove('muncul','tampil');el.style.transitionDelay=''},700+i*120);
    });
  },{threshold:0.1});
  document.querySelectorAll(pilih).forEach(function(el){
    if(el.parentElement.closest(pilih))return;
    el.classList.add('muncul');io.observe(el);
  });
}

// animasi mengetik
var teks=document.getElementById('teks');
if(teks&&!diam){
  var kursor=document.querySelector('.kursor');
  var daftarSkill=['ERP ESB & Microsoft Excel','ERP (ESB)','Microsoft Excel & Google Sheets','Inventory Management','Warehouse Operations','FIFO & FEFO','Stock Opname','Problem Solving','Team Work','Attention to detail'];
  var n=0;
  function jalan(kata,hapus,lanjut){
    var mulai=null;kursor.classList.remove('kedip');
    requestAnimationFrame(function langkah(t){
      if(mulai===null)mulai=t;
      var p=Math.min((t-mulai)/1500,1),j=Math.round(p*kata.length);
      teks.textContent=kata.slice(0,hapus?kata.length-j:j);
      if(p<1)requestAnimationFrame(langkah);
      else{kursor.classList.add('kedip');setTimeout(lanjut,500)}
    });
  }
  function putar(){
    jalan(daftarSkill[n],true,function(){
      n=(n+1)%daftarSkill.length;
      jalan(daftarSkill[n],false,putar);
    });
  }
  kursor.classList.add('kedip');setTimeout(putar,500);
}

// tandai menu sesuai bagian yang sedang dilihat
var menu=document.querySelectorAll('.menu'),bagian=['beranda','pengalaman','project','sertifikat'];
function tandai(){
  var aktif=bagian[0];
  bagian.forEach(function(id){if(document.getElementById(id).getBoundingClientRect().top<=160)aktif=id});
  if(innerHeight+scrollY>=document.body.scrollHeight-4)aktif=bagian[bagian.length-1];
  menu.forEach(function(a){a.classList.toggle('aktif',a.getAttribute('href')==='#'+aktif)});
}
addEventListener('scroll',tandai,{passive:true});tandai();

// ringkas card project
var kartu=document.querySelectorAll('.kasus');
kartu.forEach(function(k,i){
  var wadah=document.createElement('div'),b=document.createElement('button');
  wadah.className='lebih';b.type='button';wadah.appendChild(b);
  k.id=k.id||'kasus-'+(i+1);b.setAttribute('aria-controls',k.id);
  k.appendChild(wadah);k.classList.add('bisa-buka');
  function atur(buka){
    k.classList.toggle('ringkas',!buka);
    b.textContent=buka?'Tutup ▴':'Selengkapnya ▾';
    b.setAttribute('aria-expanded',buka);
  }
  b.onclick=function(){
    var buka=k.classList.contains('ringkas');
    atur(buka);
    if(!buka)k.scrollIntoView({block:'start'});
  };
  // buka otomatis jika keyboard masuk ke bagian yang tersembunyi
  k.addEventListener('focusin',function(e){
    if(e.target!==b&&e.target.matches(':focus-visible')&&e.target.getBoundingClientRect().bottom>k.getBoundingClientRect().bottom-70)atur(true);
  });
  atur(false);
});
// tinggi semua card mengikuti posisi "Langkah" di card pertama
function samakan(){
  var k=kartu[0],l=k&&k.querySelector('ol');
  if(!l)return;
  var t=l.previousElementSibling.getBoundingClientRect().top-k.getBoundingClientRect().top+110;
  document.getElementById('project').style.setProperty('--tinggi',Math.round(t)+'px');
}
samakan();addEventListener('resize',samakan);addEventListener('load',samakan);
if(document.fonts)document.fonts.ready.then(samakan);

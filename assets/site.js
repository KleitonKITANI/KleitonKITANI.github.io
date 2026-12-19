(function(){
  // Thème clair / sombre
  var root=document.documentElement, btn=document.getElementById('theme');
  try{var s=localStorage.getItem('theme'); if(s) root.setAttribute('data-theme',s);}catch(e){}
  btn.addEventListener('click',function(){
    var cur=root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
    var next=cur==='dark'?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('theme',next);}catch(e){}
  });

  // Onglets (chaque groupe d'onglets fonctionne indépendamment)
  document.querySelectorAll('.tabs').forEach(function(list){
    var tabs=[].slice.call(list.querySelectorAll('.tab'));
    tabs.forEach(function(t){
      t.addEventListener('click',function(){
        tabs.forEach(function(o){
          var on=o===t;
          o.setAttribute('aria-selected',on);
          document.getElementById(o.getAttribute('aria-controls')).hidden=!on;
        });
      });
    });
  });

  // Agrandissement des preuves
  var dlg=document.getElementById('zoom'); if(!dlg) return; var img=dlg.querySelector('img'), cap=dlg.querySelector('p');
  document.querySelectorAll('.proof button').forEach(function(b){
    b.addEventListener('click',function(){
      img.src=b.dataset.src;
      img.alt=b.querySelector('img').alt;
      cap.textContent=b.parentNode.querySelector('figcaption b').textContent;
      dlg.showModal();
    });
  });
  dlg.querySelector('.close').addEventListener('click',function(){dlg.close();});
  dlg.addEventListener('click',function(e){ if(e.target===dlg) dlg.close(); });
})();

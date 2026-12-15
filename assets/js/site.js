(function(){
  // Presentations search + region/topic filters
  var grid=document.getElementById('talk-grid');
  if(grid){
    var q=document.getElementById('talk-search'),
        region=document.getElementById('talk-region'),
        topic=document.getElementById('talk-topic'),
        count=document.getElementById('talk-count'),
        cards=Array.prototype.slice.call(grid.children);
    function apply(){
      var needle=(q.value||'').toLowerCase(), shown=0;
      cards.forEach(function(card){
        var ok=(!needle||card.textContent.toLowerCase().indexOf(needle)>-1)
          &&(!region.value||card.getAttribute('data-region')===region.value)
          &&(!topic.value||card.getAttribute('data-tags').split('|').indexOf(topic.value)>-1);
        card.style.display=ok?'':'none'; if(ok)shown++;
      });
      count.textContent=shown+' of '+cards.length+' presentations';
    }
    [q,region,topic].forEach(function(el){el.addEventListener('input',apply);el.addEventListener('change',apply);});
    apply();
  }
  // Photo viewer
  var figures=Array.prototype.slice.call(document.querySelectorAll('.gallery figure'));
  if(figures.length){
    var box=document.createElement('div');
    box.className='lightbox'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','Photo viewer');
    box.innerHTML='<button class="lb-close" aria-label="Close">&times;</button>'
      +'<button class="lb-prev" aria-label="Previous photo">&#8249;</button>'
      +'<figure style="margin:0"><img alt=""><figcaption></figcaption></figure>'
      +'<button class="lb-next" aria-label="Next photo">&#8250;</button>';
    document.body.appendChild(box);
    var img=box.querySelector('img'), cap=box.querySelector('figcaption'), idx=0;
    function show(i){
      idx=(i+figures.length)%figures.length;
      var src=figures[idx].querySelector('img'), c=figures[idx].querySelector('figcaption');
      img.src=src.getAttribute('data-full')||src.src; img.alt=src.alt;
      cap.textContent=(c?c.textContent:'')+' ('+(idx+1)+' of '+figures.length+')';
      box.classList.add('open');
    }
    function close(){box.classList.remove('open');}
    figures.forEach(function(fig,i){
      fig.querySelector('button').addEventListener('click',function(){show(i);});
    });
    box.querySelector('.lb-close').addEventListener('click',close);
    box.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1);});
    box.querySelector('.lb-next').addEventListener('click',function(){show(idx+1);});
    box.addEventListener('click',function(e){if(e.target===box)close();});
    document.addEventListener('keydown',function(e){
      if(!box.classList.contains('open'))return;
      if(e.key==='Escape')close();
      if(e.key==='ArrowLeft')show(idx-1);
      if(e.key==='ArrowRight')show(idx+1);
    });
    var startX=null;
    box.addEventListener('touchstart',function(e){startX=e.touches[0].clientX;},{passive:true});
    box.addEventListener('touchend',function(e){
      if(startX===null)return;
      var dx=e.changedTouches[0].clientX-startX;
      if(Math.abs(dx)>40)show(idx+(dx<0?1:-1));
      startX=null;
    },{passive:true});
  }
})();

(function(){
'use strict';
/* 2026 Medya Radar (2 Aralık 2026): yıllık olay ve dönem takvimi. Veri: data/medya-radar-2026.json.
   Günlük Radar'dan (bültendeki tutum sinyalleri) ayrıdır. Bülten yüklemesinden bağımsız çalışır. */
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var host=document.getElementById('medya-radar-2026');
if(!host)return;
fetch('data/medya-radar-2026.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(d){
  var items=d.items||[],cats=d.categories||[],active='';
  var counts={};items.forEach(function(i){counts[i.cat]=(counts[i.cat]||0)+1});
  var months=[];items.forEach(function(i){if(months.indexOf(i.month)<0)months.push(i.month)});
  function draw(){
    var chips='<button type="button" class="mr-chip" data-cat="" aria-pressed="'+(active===''?'true':'false')+'">Hepsi <b>'+items.length+'</b></button>'+
      cats.map(function(c){return '<button type="button" class="mr-chip mr-'+esc(c.id)+'" data-cat="'+esc(c.id)+'" aria-pressed="'+(active===c.id?'true':'false')+'"><i aria-hidden="true"></i>'+esc(c.label)+' <b>'+(counts[c.id]||0)+'</b></button>'}).join('');
    var body=months.map(function(m){
      var rows=items.filter(function(i){return i.month===m&&(!active||i.cat===active)});
      if(!rows.length)return '';
      return '<div class="mr-month"><h3>'+esc(m)+'</h3><ul>'+rows.map(function(i){
        return '<li class="mr-item mr-'+esc(i.cat)+'"><div class="mr-date">'+esc(i.date)+'</div><div class="mr-main"><div class="mr-top"><h4>'+esc(i.event)+'</h4><span class="mr-pill">'+esc(i.category)+'</span></div><p>'+esc(i.info)+'</p></div></li>';
      }).join('')+'</ul></div>';
    }).join('');
    host.innerHTML='<div class="mr-head"><span class="eyebrow">Yıllık takvim</span><h2>'+esc(d.title)+'</h2><p>Türkiye medya ve reklam gündemini etkileyen olaylar, ticari dönemler, tatiller ve yayın akışındaki değişiklikler.</p></div>'+
      '<div class="mr-chips" role="group" aria-label="Kategoriye göre süz">'+chips+'</div>'+body+(d.note?'<p class="mr-note">'+esc(d.note)+'</p>':'');
    Array.prototype.forEach.call(host.querySelectorAll('.mr-chip'),function(b){b.addEventListener('click',function(){active=b.getAttribute('data-cat')||'';draw()})});
  }
  draw();
}).catch(function(){host.hidden=true});
})();

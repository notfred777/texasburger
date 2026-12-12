const menu={
 'Burgerek':[
 ['Texas Burger',3800,'150 g marhahús, hagymakarikák, friss paradicsom, lilahagyma, saláta és szósz.',4200],
 ['Smash Burger',3150,'Smash húspogácsa, cheddar, saláta, hagyma, uborka, paradicsom és hamburgerszósz.',3850],
 ['Classic Burger',2650,'Húspogácsa, saláta, hagyma, paradicsom és hamburgerszósz.',3750],
 ['Sajtburger',2950,'Húspogácsa, cheddar, saláta, hagyma, paradicsom és hamburgerszósz.',3650],
 ['Bacon Burger',3050,'Húspogácsa, bacon, saláta, hagyma, paradicsom és hamburgerszósz.',3750],
 ['Predátor Burger menü',5800,'Dupla hús, dupla sajt, bacon, BBQ-szósz, saláta, paradicsom és hagyma. Hasábburgonyával és egy doboz kólával.']
 ],
 'Gyros és tortilla':[['Gyros pitában',1350],['Gyrostál',2650],['Tortilla',1750],['XXL tortilla burgonyával',3250]],
 'Hot dogok':[['Classic hot dog',1350,'Párizsi virsli, ketchup, mustár és ropogós hagyma.'],['Sajtos hot dog',1650,'Párizsi virsli, cheddar, ketchup, mustár és ropogós hagyma.'],['Bacon hot dog',1850,'Párizsi virsli, bacon, cheddar, ketchup, mustár és ropogós hagyma.']],
 'Lángosok':[['Fokhagymás lángos',850],['Tejfölös lángos',950],['Sajtos-tejfölös lángos',1250],['Töltött lángos',1950]],
 'Csirkeszárny':[['Texasi csípős csirkeszárny burgonyával',3450]],
 'Köretek és szószok':[['Hasábburgonya',850],['Steakburgonya',750],['Sajtszósz',600],['BBQ-szósz',500]],
 'Italok':[['Coca-Cola 0,3 l',550],['Coca-Cola 0,5 l',650],['Fanta 0,3 l',550],['Sprite 0,3 l',550],['Cappy 0,5 l',650],['Ásványvíz 0,5 l',450],['Hell energiaital',450],['Soproni',600],['Borsodi',550]]
};
const $=s=>document.querySelector(s), cats=Object.keys(menu), items=[], counts={}, dialog=$('dialog'), nav=$('nav');
const money=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' Ft';
function variant(name,price,label=''){
 const index=items.push({name,price})-1;
 return '<div class="cost">'+(label?'<small>'+label+'</small>':'')+'<strong>'+money(price)+'</strong><button data-add="'+index+'" aria-label="Hozzáadás a rendeléshez – '+name+'">+</button></div>'
}
const menus=cats.map((cat,c)=>menu[cat].map(([name,price,desc,combo],i)=>
 '<article class="dish">'+(c===0?'<div class="photo" style="background-position:'+i%2*100+'% '+Math.floor(i/2)*50+'%"></div>':'')+
 '<h3>'+name+'</h3>'+(desc?'<p>'+desc+'</p>':'')+'<div class="choices">'+variant(name,price,combo?'Burger':'')+(combo?variant(name+' hasábburgonyával',combo,'Hasábburgonyával'):'')+'</div></article>').join(''));
$('.categories').innerHTML=cats.map(cat=>'<button aria-controls="dishes">'+cat+'</button>').join('');
const buttons=document.querySelectorAll('.categories button');
function select(c){
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===c));
 $('#dishes').className=c===0?'burgers':'list';
 $('#dishes').innerHTML=menus[c];
 $('#dishes').setAttribute('aria-label',cats[c]);
 refresh();
}
buttons.forEach((b,i)=>b.onclick=()=>select(i));
function refresh(){
 let amount=0,total=0;
 const rows=Object.keys(counts).map(id=>{
 const {name,price}=items[id],n=counts[id];
 amount+=n;total+=n*price;
 return '<div class="row"><span>'+name+'</span><span class="count"><button data-minus="'+id+'" aria-label="Eggyel kevesebb – '+name+'">−</button>'+n+'<button data-add="'+id+'" aria-label="Még egy – '+name+'">+</button></span><b>'+money(n*price)+'</b></div>'
 }).join('');
 $('.basket').hidden=!amount;
 $('.basket span').textContent='Rendelésem ('+amount+') · '+money(total);
 $('.summary').innerHTML=rows+(amount?'<div class="row"><strong>Összesen</strong><b>'+money(total)+'</b></div><small>Az összeg a kiszállítás díját nem tartalmazza.</small>':'');
 document.querySelectorAll('.cost button').forEach(b=>b.textContent=counts[b.dataset.add]?counts[b.dataset.add]+' +':'+');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-add],button[data-minus]');
 if(!b)return;
 const key=b.dataset.add??b.dataset.minus;
 counts[key]=(counts[key]||0)+(b.hasAttribute('data-add')?1:-1);
 if(!counts[key])delete counts[key];
 const inDialog=dialog.open;
 refresh();
 if(inDialog) (dialog.querySelector('[data-'+(b.dataset.add?'add':'minus')+'="'+key+'"]')||$('.x')).focus({preventScroll:true});
});
select(0);
document.querySelectorAll('.order').forEach(b=>b.onclick=()=>dialog.showModal());
$('.x').onclick=$('.back').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function toggle(on){
 nav.classList.toggle('open',on);
 $('#toggle').setAttribute('aria-expanded',on);
}
$('#toggle').onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);$('#toggle').focus()}});
const delivery=$('#kiszallitas');
if('IntersectionObserver' in window){
 const entrance=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return;
  delivery.classList.add('arrived');
  entrance.disconnect();
 },{threshold:.18});
 entrance.observe(delivery);
}
function activeLink(){
 const line=$('header').offsetHeight+80;
 const bottom=window.scrollY+innerHeight>=document.documentElement.scrollHeight-4;
 const deliveryTop=delivery.getBoundingClientRect().top;
 const contactTop=$('#kapcsolat').getBoundingClientRect().top;
 let target='#kezdolap';
 if($('#etlap').getBoundingClientRect().top<=line)target='#etlap';
 if(deliveryTop<=line || bottom)target='#kiszallitas';
 const bothVisible=deliveryTop>=$('header').offsetHeight-3;
 if(contactTop<=line || (bottom && !(bothVisible && location.hash==='#kiszallitas')))target='#kapcsolat';
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash===target));
}
window.addEventListener('scroll',activeLink,{passive:true});
window.addEventListener('hashchange',activeLink);
window.addEventListener('resize',activeLink);
activeLink();

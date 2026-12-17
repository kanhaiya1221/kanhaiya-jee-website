(() => {
 const API='https://kjhms-reviews.shinuk052.workers.dev';
 const summary=document.getElementById('kj-review-summary'), list=document.getElementById('kj-review-list'), form=document.getElementById('kj-review-form');
 if(!summary||!list||!form)return;
 const status=form.querySelector('.kj-review-status'), submit=form.querySelector('button[type=submit]');
 async function load(){
   try{
     const r=await fetch(API+'/api/reviews',{credentials:'omit',cache:'no-store'});
     if(!r.ok)throw Error();
     const d=await r.json(); list.replaceChildren();
     summary.textContent=d.count?Number(d.average).toFixed(1)+' / 5 · '+d.count+' published review'+(d.count===1?'':'s'):'No published reviews yet. Be the first to share your experience.';
     for(const row of d.reviews){
       const card=document.createElement('article'),stars=document.createElement('div'),name=document.createElement('strong'),p=document.createElement('p');
       card.className='kj-review-card';stars.className='stars';stars.textContent='★'.repeat(row.rating)+'☆'.repeat(5-row.rating);stars.setAttribute('aria-label',row.rating+' out of 5 stars');name.textContent=row.alias;p.textContent=row.comment;card.append(stars,p,name);list.append(card);
     }
   }catch{summary.textContent='Client reviews are temporarily unavailable.';}
 }
 form.addEventListener('submit',async e=>{
   e.preventDefault(); if(!form.reportValidity())return;
   const f=new FormData(form); submit.disabled=true;status.textContent='Submitting…';
   try{
     const r=await fetch(API+'/api/submit',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({alias:f.get('alias'),rating:Number(f.get('rating')),comment:f.get('comment'),consent:f.has('consent')})});
     const data=await r.json();if(!r.ok){status.textContent=data.error||'Could not submit your review.';return;}
     form.reset();status.textContent='Thank you. Your review has been received and is awaiting moderation.';
   }catch{status.textContent='Could not connect. Please try again later.';}finally{submit.disabled=false;}
 });
 load();
})();

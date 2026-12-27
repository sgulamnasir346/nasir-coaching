const API='https://script.google.com/macros/s/AKfycbxxO6gXN5UxPyBkpTAhhblYVQh5Iiagd-6UM3ry1bihBwnzEEiFaXvIqZHcy6xYH_4/exec';
const f=document.getElementById('f'), msg=document.getElementById('msg'), btn=f.querySelector('button');
function fill(name,list){
  const s=f.elements.namedItem(name);
  s.replaceChildren(new Option('Choose…',''),...list.map(x=>x.id?new Option(x.name,x.id):new Option(x)));
}
fill('subject',['Physics','Maths','Chemistry','Biology']);
fill('course',['CBSE','ICSE','State','IGCSE','A Level','IB','NEET','JEE','MHT-CET']);
fill('mode',['In-person','Online','Hybrid']);
fill('status',['Present','Late']);
fetch(API).then(r=>r.json()).then(d=>{
  fill('id',d.students);fill('teacher',d.teachers);fill('batch',d.batches);
  msg.textContent='';btn.disabled=false;
}).catch(()=>msg.textContent='Could not load names. Check your internet and refresh.');
f.onsubmit=async e=>{
  e.preventDefault();btn.disabled=true;btn.textContent='Saving…';msg.textContent='';
  try{
    const r=await (await fetch(API,{method:'POST',body:JSON.stringify(Object.fromEntries(new FormData(f)))})).json();
    if(r.ok){f.reset();f.hidden=true;const d=document.getElementById('done');d.textContent=r.message;d.hidden=false;}
    else msg.textContent=r.message;
  }catch(err){msg.textContent='No reply. Try again; you will not be counted twice.';}
  btn.disabled=false;btn.textContent='Mark attendance';
};

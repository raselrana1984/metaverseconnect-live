const out=document.getElementById('count');const yr=document.getElementById('year');
yr.textContent=new Date().getFullYear();
let n=0;function render(){out.textContent=n}render();
document.getElementById('inc').onclick=()=>{n++;render()};
document.getElementById('dec').onclick=()=>{n--;render()};
document.getElementById('demoBtn').onclick=()=>alert('Netlify Git deploy is live — no build step required.');
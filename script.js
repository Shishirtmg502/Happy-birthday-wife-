function goTo(page){window.location.href=page;}

(function(){
  const box=document.querySelector(".bg-hearts");
  if(!box)return;
  const symbols=["💗","🎀","✨","♡","🌸"];
  function add(){
    const e=document.createElement("span");
    e.className="floating-heart";
    e.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    e.style.left=Math.random()*100+"vw";
    e.style.fontSize=(14+Math.random()*14)+"px";
    e.style.animationDuration=(5+Math.random()*4)+"s";
    box.appendChild(e);
    setTimeout(()=>e.remove(),9500);
  }
  for(let i=0;i<8;i++)setTimeout(add,i*350);
  setInterval(add,900);
})();

function makeWish(){
  const result=document.getElementById("wish-result");
  if(!result)return;
  result.textContent="🎀 Wish sent! May it come true. 💗✨";
  for(let i=0;i<28;i++){
    setTimeout(()=>{
      const e=document.createElement("span");
      e.className="floating-heart";
      e.textContent=["🎀","💗","✨","🌸","💕"][Math.floor(Math.random()*5)];
      e.style.left=Math.random()*100+"vw";
      e.style.bottom="10px";
      e.style.fontSize=(18+Math.random()*14)+"px";
      e.style.animationDuration="3s";
      document.body.appendChild(e);
      setTimeout(()=>e.remove(),3200);
    },i*60);
  }
}

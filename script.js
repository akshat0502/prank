const errorSound=new Audio("erro.mp3"); // Put error.wav beside index.html
let person="";

function go2(){
 if(!bill.value){alert("Enter bill.");return;}
 s1.classList.add("hidden"); s2.classList.remove("hidden");
}
function go3(){
 person=payer.value.trim();
 if(!person){alert("Enter name.");return;}
 question.innerHTML=`Did <b>${person}</b> ask for money?`;
 s2.classList.add("hidden"); s3.classList.remove("hidden");
}

function playErrorSound(times=8){
 let count=0;
 function play(){
   errorSound.pause();
   errorSound.currentTime=0;
   errorSound.play().catch(()=>{});
   count++;
   if(count<times){
      setTimeout(play,350); // adjust to suit your sound length
   }
 }
 play();
}

function asked(){
 s3.classList.add("hidden");
 playErrorSound(8);
 emojiRain();
 setTimeout(()=>s4.classList.remove("hidden"),2000);
}

function good(){
 s3.classList.add("hidden");
 s4.classList.add("hidden");
 result.classList.remove("hidden");
 result.innerHTML=`🏆<br>${person} is a <span style="color:yellow">GOOD MAN 😎</span><br><br>❤️ Thank You ❤️`;
 confetti();
}

function emojiRain(){
 const id=setInterval(()=>{
   for(let i=0;i<70;i++){
      const e=document.createElement("div");
      e.className="emoji";
      e.textContent="🖕";
      e.style.left=Math.random()*innerWidth+"px";
      document.body.appendChild(e);
      setTimeout(()=>e.remove(),2000);
   }
 },50);
 setTimeout(()=>clearInterval(id),2000);
}

function confetti(){
 for(let i=0;i<180;i++){
   const c=document.createElement("div");
   c.className="confetti";
   c.style.left=Math.random()*innerWidth+"px";
   c.style.top="-10px";
   c.style.background=`hsl(${Math.random()*360},100%,50%)`;
   c.style.animationDuration=(2+Math.random()*2)+"s";
   document.body.appendChild(c);
   setTimeout(()=>c.remove(),4000);
 }
}

const yes=document.getElementById("yesRun");
const pos=[
{left:20,top:100},{left:230,top:100},
{left:20,top:160},{left:230,top:160},
{left:125,top:60},{left:125,top:165}
];
let last=-1;
yes.addEventListener("mouseenter",()=>{
 let n;
 do{n=Math.floor(Math.random()*pos.length)}while(n===last);
 last=n;
 yes.style.left=pos[n].left+"px";
 yes.style.top=pos[n].top+"px";
});

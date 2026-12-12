// Theme toggle (remembered in localStorage)
var root=document.documentElement;
try{var t=localStorage.getItem("theme");if(t)root.setAttribute("data-theme",t)}catch(e){}
document.addEventListener("DOMContentLoaded",function(){
  var tb=document.getElementById("theme");
  if(tb)tb.addEventListener("click",function(){
    var dark=getComputedStyle(root).getPropertyValue("--bg").trim()==="#0e1626";
    var n=dark?"light":"dark";root.setAttribute("data-theme",n);
    try{localStorage.setItem("theme",n)}catch(e){}
  });
  // Mobile menu
  var m=document.getElementById("menu"),nav=document.querySelector("nav");
  if(m)m.addEventListener("click",function(){nav.classList.toggle("open")});
  // Footer year
  var y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
  // Typing effect on home page
  var r=document.getElementById("typed");
  if(r){var roles=["CSE Student","Web Developer","Hackathon Participant","Lifelong Learner"],i=0,j=0,del=false;
    (function tick(){var w=roles[i];r.textContent=w.slice(0,j);
      if(!del&&j===w.length){del=true;return setTimeout(tick,1200)}
      if(del&&j===0){del=false;i=(i+1)%roles.length}
      j+=del?-1:1;setTimeout(tick,del?50:90)})();}
  // Skill bars
  document.querySelectorAll(".bar-skill i").forEach(function(b){setTimeout(function(){b.style.width=b.dataset.level+"%"},200)});
  // Age from DOB (27 Apr 2006)
  var a=document.getElementById("age");
  if(a){var d=new Date(2006,3,27),n=new Date(),age=n.getFullYear()-d.getFullYear();
    if(n<new Date(n.getFullYear(),3,27))age--;a.textContent=age+" years";}
  // Contact form validation
  var f=document.getElementById("contact");
  if(f)f.addEventListener("submit",function(e){e.preventDefault();
    var n=f.name.value.trim(),em=f.email.value.trim(),msg=f.msg.value.trim(),err=document.getElementById("err");
    if(!n||!/^\S+@\S+\.\S+$/.test(em)||msg.length<10){err.className="err";err.textContent="Enter your name, a valid email and a message of at least 10 characters.";return}
    err.className="ok";err.textContent="Thanks, "+n+"! Your message is ready to send.";f.reset();});
});

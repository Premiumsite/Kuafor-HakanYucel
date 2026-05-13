const loader=document.getElementById("loader")
window.addEventListener("load",()=>setTimeout(()=>loader.classList.add("hide"),450))

const rain=document.getElementById("rain")
const rainAmount=window.innerWidth<768?70:140
for(let i=0;i<rainAmount;i++){
  const drop=document.createElement("span")
  drop.className="drop"
  drop.style.left=Math.random()*112+"%"
  drop.style.animationDuration=(.72+Math.random()*.95)+"s"
  drop.style.animationDelay=Math.random()*3+"s"
  drop.style.opacity=(.14+Math.random()*.48).toString()
  drop.style.height=(48+Math.random()*86)+"px"
  rain.appendChild(drop)
}

const topbar=document.getElementById("topbar")
let lastScroll=0
window.addEventListener("scroll",()=>{
  const current=window.scrollY
  if(current>lastScroll && current>160){topbar.classList.add("hide")}
  else{topbar.classList.remove("hide")}
  lastScroll=current
})

document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener("click",e=>{
    const target=document.querySelector(link.getAttribute("href"))
    if(target){
      e.preventDefault()
      target.scrollIntoView({behavior:"smooth",block:"start"})
    }
  })
})

const reveals=document.querySelectorAll(".reveal")
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add("show")})
},{threshold:.16})
reveals.forEach(el=>observer.observe(el))

const counters=document.querySelectorAll("[data-count]")
let started=false
function animateCounters(){
  if(started)return
  const trigger=document.querySelector(".hero-stats")
  if(!trigger)return
  if(trigger.getBoundingClientRect().top<window.innerHeight-80){
    started=true
    counters.forEach(counter=>{
      const target=Number(counter.dataset.count)
      let current=0
      const inc=Math.max(1,target/70)
      const timer=setInterval(()=>{
        current+=inc
        if(current>=target){counter.textContent=target;clearInterval(timer)}
        else{counter.textContent=Math.ceil(current)}
      },18)
    })
  }
}
window.addEventListener("scroll",animateCounters)
animateCounters()

const glow=document.getElementById("cursorGlow")
window.addEventListener("mousemove",e=>{
  if(!glow)return
  glow.style.left=e.clientX+"px"
  glow.style.top=e.clientY+"px"
})

const defaultPlans=[
 {name:"MONTHLY",duration:"1 MONTH",price:1499,desc:"A strong start to your routine.",features:["Gym floor access","General workout guidance","Locker access*"]},
 {name:"QUARTERLY",duration:"3 MONTHS",price:3999,desc:"Build consistency and momentum.",features:["All monthly benefits","Fitness assessment","Progress check-in"],featured:true},
 {name:"HALF YEARLY",duration:"6 MONTHS",price:6999,desc:"Make room for lasting progress.",features:["All quarterly benefits","Priority class booking","Trainer consultation"]},
 {name:"ANNUAL",duration:"12 MONTHS",price:11999,desc:"Commit to the long game.",features:["All half-yearly benefits","Two progress reviews","Member-only offers"]}
];
const week=[
 ["MON","Chest & Triceps","Strength","06:00–10:00 / 17:00–21:00"],
 ["TUE","Back & Biceps","Strength","06:00–10:00 / 17:00–21:00"],
 ["WED","Legs & Core","Strength","06:00–10:00 / 17:00–21:00"],
 ["THU","Shoulders & Mobility","Strength","06:00–10:00 / 17:00–21:00"],
 ["FRI","Full Body","Coached session","07:00–10:00 / 17:00–20:00"],
 ["SAT","Cardio & Conditioning","Group session","07:00–11:00"],
 ["SUN","Recovery / Open Gym","Optional","Confirm at reception"]
];
const $=s=>document.querySelector(s);
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
function renderPlans(){const plans=read("ih_plans",defaultPlans);$("#plans").innerHTML=plans.map((p,i)=>`<article class="plan ${p.featured?"featured":""} reveal visible">${p.featured?'<span class="plan-badge">MOST POPULAR</span>':""}<div class="eyebrow"><i></i> ${p.duration}</div><h3>${p.name}</h3><div class="plan-price">₹${Number(p.price).toLocaleString("en-IN")}<small> / ${p.duration.toLowerCase()}</small></div><p>${p.desc}</p><ul>${p.features.map(x=>`<li>${x}</li>`).join("")}</ul><button class="btn btn-red choose-plan" data-plan="${p.name}">CHOOSE PLAN <span>↗</span></button></article>`).join("");document.querySelectorAll(".choose-plan").forEach(b=>b.onclick=()=>{document.querySelector('#enquiryForm select').value=b.dataset.plan.toLowerCase().includes("annual")?"Annual membership":b.dataset.plan.toLowerCase().includes("half")?"Half-yearly membership":b.dataset.plan.toLowerCase().includes("quarter")?"Quarterly membership":"Monthly membership";document.querySelector("#contact").scrollIntoView({behavior:"smooth"});});}
function renderSchedule(){ $("#scheduleTable").innerHTML=week.map(r=>`<div class="schedule-row"><b class="schedule-day">${r[0]}</b><span class="schedule-focus">${r[1]}</span><span class="schedule-tag">${r[2]}</span><span class="schedule-time">${r[3]}</span></div>`).join("");}
renderPlans();renderSchedule();$("#year").textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
document.querySelectorAll("[data-count]").forEach(el=>{const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){let n=0,target=+el.dataset.count;const timer=setInterval(()=>{el.textContent=++n;if(n>=target)clearInterval(timer)},90);ob.disconnect()}}));ob.observe(el)});
$(".menu-toggle").onclick=()=>$(".nav-links").classList.toggle("open");document.querySelectorAll(".nav-links a").forEach(a=>a.onclick=()=>$(".nav-links").classList.remove("open"));
$("#enquiryForm").onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));const list=read("ih_enquiries",[]);data.id="IH"+Date.now().toString().slice(-7);data.created=new Date().toISOString();data.status="New";list.unshift(data);write("ih_enquiries",list);$("#enquiryStatus").textContent=`Thanks ${data.name}! Your enquiry ${data.id} has been saved in this browser demo.`;e.target.reset();};
$("#memberLogin").onclick=()=>$("#modal").classList.add("open");$("#modalClose").onclick=()=>$("#modal").classList.remove("open");$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").classList.remove("open")};
$("#loginForm").onsubmit=e=>{e.preventDefault();const email=e.target.querySelector('[type=email]').value;const user={name:email.split("@")[0],email,plan:"Demo membership",expiry:"Set by gym admin",attendance:read("ih_attendance",[]).filter(x=>x.email===email).length};sessionStorage.setItem("ih_member",JSON.stringify(user));location.href="member.html";};
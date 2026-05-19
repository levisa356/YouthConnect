// 🌙 DARK MODE
function toggleTheme(){
  document.body.classList.toggle("light-mode");
  localStorage.setItem("theme",
    document.body.classList.contains("light-mode") ? "light":"dark"
  );
}

window.onload = ()=>{
  if(localStorage.getItem("theme")==="light"){
    document.body.classList.add("light-mode");
  }
};

// 🔎 SEARCH EVENTS
function searchEvents(){
  let input=document.getElementById("search").value.toLowerCase();
  document.querySelectorAll(".event-row").forEach(row=>{
    row.style.display=row.innerText.toLowerCase().includes(input)?"":"none";
  });
};

// ⏳ COUNTDOWN
let eventDate=new Date("2026-06-20").getTime();
setInterval(()=>{
  let now=new Date().getTime();
  let diff=eventDate-now;
  let days=Math.floor(diff/(1000*60*60*24));
  let el=document.getElementById("countdown");
  if(el)el.innerText=days+" ditë deri në event";
},1000);
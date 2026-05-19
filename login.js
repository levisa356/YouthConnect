function login(){
  let u=document.getElementById("user").value;
  let p=document.getElementById("pass").value;

  if(u==="admin" && p==="1234"){
    document.getElementById("msg").innerText="✔ Login i suksesshëm!";
    setTimeout(()=>window.location="index.html",1000);
  } else {
    document.getElementById("msg").innerText="❌ Gabim të dhënash";
  }
}
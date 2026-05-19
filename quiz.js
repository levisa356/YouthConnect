function calcQuiz(){
  let q1 = document.getElementById("q1").value;
  let q2 = document.getElementById("q2").value;

  let result = "";

  if(q1 === "social" && q2 === "po"){
    result = "Je shumë social dhe aktiv! 🎉";
  } else {
    result = "Je më i qetë dhe i fokusuar 🧠";
  }

  document.getElementById("result").innerText = result;
}
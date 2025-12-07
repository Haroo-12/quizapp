const quiz = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    correct: "Paris"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    correct: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Cascading Simple Sheets",
      "Computer Style Syntax"
    ],
    correct: "Cascading Style Sheets"
  }
]
 let index = 0
 let score = 0 ;
 let optionse = document.querySelector(".options")
let next = document.querySelector("#nextBtn")

function loadQuestion() {
  question.innerHTML = quiz[index].question;
  let html = "";
  quiz[index].options.forEach(function(opt) {
    html += `<div class="option">
               <input type="radio" name="opt" class="checking" value="${opt}">
               ${opt}
             </div>`;
  });

  optionse.innerHTML = html;
}

loadQuestion();

next.addEventListener("click",function(){
let checking = document.querySelectorAll(".checking")
  let correct = quiz[index].correct
  // console.log(correct)
let check = false;
checking.forEach(function(ch){
  if(ch.checked && ch.value === correct ){
    check = true
    score +=10
  console.log(score)

  }
 else if(ch.checked && ch.value === false){
  if(score>0){
score -= 10
  console.log(score)
  }
  

 }

});

  console.log(check)

index++

 if(quiz.length>index){
    loadQuestion()
  }
  else {
    question.innerHTML = `${score}`;
    optionse.innerHTML = "";
  }
})
// let body = document.querySelector("body")
// let question = document.querySelector("#question")
// // let index = 0
// let store = "" ;
// next.addEventListener("click",function(){
//    let checking = document.querySelectorAll(".checking");
//   let correct = quiz[index].correct
//    let isChecked = false;
//    checking.forEach(function(ch){
//     if(ch.checked && ch.value === correct){
//       isChecked = true
//       console.log(isChecked)
      
//     }
//    })
//   let questions = quiz[index].question
//   question.innerHTML = questions
//   let options = quiz[index].options
// options.forEach(function(elem){
// store += `<div class="option"> <input type="radio" class="checking" value="${elem}">${elem}</div>`
// optionse.innerHTML = store
// })
// store = ""


  
 

//   index+=1

// })
// let table = Number(prompt("Enter your table"));
// for (let i = 1;  i<=10; i++) {
//   console.log(`${table} * ${i} = ${table*i}`)
  
// }
// let i = 0 ;
// while (i<10) {
//   console.log(i) 
//   i++
// }
// for (let i = 1;  i<=10; i++) {
//   for(let l = 1 ; l<=10 ;l++){
//   console.log(`${l} * ${l} = ${l*i}`)
    
//   }
  
// }
// let i = 1
// do {
//   console.log(i)
//   i+=0.01
// } while (i<11);
// let num = 0 ;
// while (num !==7){
// num = Math.floor(Math.random()*10)  
// console.log(num)
// }
let num = Math.floor(Math.random()*10)  
for (let i = 0 ; i<num ; i++){
  console.log(num)
}

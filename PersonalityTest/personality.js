const insult_button = document.getElementById("insult_button");

// insult_button.addEventListener("click", changeText);
const option_a = document.getElementById("p_test_item1");
const option_b = document.getElementById("p_test_item2");
const option_c = document.getElementById("p_test_item3");
const option_d = document.getElementById("p_test_item4");
const question = document.getElementById("questions");
const p_value = document.getElementById("myparagraph");
const image = document.querySelector("img");
const screen = document.getElementById("flexbox_container");
const sign = document.getElementById("sign");
let questionNum = 0;
let total = 0;


//ALL QUESTIONS DISPLAYED!
let questions = ["You catch a fish, what do you do with it?", "If you could open a narnia closet what would you find inside?", "What kind of hat do you wear?", "An army of rats attack you at the library, what do you do?", "An atomic bomb has hit boulder, what is your first reaction?", "You get stabbed in the eye with a piece of glass, what is your first reaction?", "Would you give a mouse a cookie?"];

//IMAGES

let transiton_images = ["../Images/fun1.jpg", "../Images/fun2.jpg",  "../Images/fun3.jpg", "../Images/fun4.jpg", "../Images/fun5.jpg", "../Images/fun6.jpg", "../Images/fun7.jpg"]



//ALL QUESTION OPTIONS ARRAY
let first_option = ["Watch it die, and then leave it there", "The Library", "Beanie", "Hide", "send an email to the professor, saying you can't make class next week, they will understand.", "Bleed out and die.", "No, it’s mine"];
let second_option = ["watch it die, and eat it later.", "Computer Lab", "Beret", "Let them use the library's resources.", "Finish your yerba matte ", "Ouch, leave me alone I’m hurt", "Yes, but only a nimble"];
let third_option = ["Set it free", "Ship Yard", "Baseball cap", "Join Them", "Call your mother", "Oh wow, half off contact for the rest of my life.", "No, double it and pass it to the next mouse."];
let forth_option = ["keep it for yourself as a pet", "Music Festival ", "Visor", "Defend Yourself", "Celebrate because of no school (darty)", "Stab the other person in the eye with the same piece of glass to assert dominance", "Yes, I’ll give the whole thing to the mouse."];

option_a.addEventListener("click", function(event) {
  changeQuestion(1);
});

option_b.addEventListener("click", function(event) {
  changeQuestion(2);
});
option_c.addEventListener("click", function(event) {
  changeQuestion(3);
});
option_d.addEventListener("click", function(event) {
  changeQuestion(4);
});
insult_button.addEventListener("click", async () => {
  image.classList.toggle("popup");
  screen.style.visibility = "hidden";
  question.style.visibility = "hidden";
  image.src = "../Images/middle_finger.jpg";
});



function randomNum(){
  let randomNumber = Math.floor(Math.floor(Math.random() * 7));
  return randomNumber; 

}
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


function complex_calculation(){
  sign.style.fontSize = " 50px";
  let score = total/7;
  if (score < 2.5){
    sign.textContent = "YOU ARE: INTROVERT!";
    image.classList.toggle("popup");
      screen.style.visibility = "hidden";
  question.style.visibility = "hidden";
     image.src = "../Images/introvert.jpg";
     
    
  }
  else{
    sign.textContent = "YOU ARE: EXTROVERT!";
    screen.style.visibility = "hidden";
    question.style.visibility = "hidden";
    image.classList.toggle("popup");
     image.src = "../Images/extrovert.jpg";
      

  }

}


async function changeQuestion(question_selected){
   if (questionNum > 6){
    console.log("TESTTTTTT");
    complex_calculation();
    p_value.style.marginTop = "30px"
    option_a.removeEventListener("click", changeQuestion);
    return;

  }
  image.classList.toggle("popup2")
   screen.style.visibility = "hidden";
    question.style.visibility = "hidden";
    console.log(randomNum);
    let num = randomNum(); 
    image.src = transiton_images[num];
  await sleep (1000);
  image.classList.toggle("popup2")
     screen.style.visibility = "visible";
    question.style.visibility = "visible";
    
  
  question.style.fontSize = "30px";
  // p_value.style.marginTop = "30px";
 
 
  console.log("TSETINGNGNGN")
  option_a.textContent = first_option[questionNum];
  option_b.textContent = second_option[questionNum];
  option_c.textContent = third_option[questionNum];
  option_d.textContent = forth_option[questionNum];
  p_value.textContent = questions[questionNum];

  questionNum++;
  total += question_selected;
}

// async function changeText(){
//   console.log("TESTT")
//   insult_button.textContent = "Insult";
//   insult_button.style.backgroundColor = "green";
//   await sleep(2000);
//   insult_button.textContent = "test";
//   insult_button.style.backgroundColor = "red";
// }
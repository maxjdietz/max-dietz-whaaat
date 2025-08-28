const insult_button = document.getElementById("insult_button");

insult_button.addEventListener("click", changeText);


function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function changeText(){
    console.log("TESTT")
    insult_button.textContent = "Insult";
    insult_button.style.backgroundColor = "green";
    await sleep(2000);
    insult_button.textContent = "test";
    insult_button.style.backgroundColor = "red";


}
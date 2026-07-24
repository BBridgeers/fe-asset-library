import { evt } from "../plugins";

class Quiz {
  constructor(el) {
    this.el = el;

    // this.blackHoleText = new BlackHoleText(GL);
    // this.loadAssets().then(this.init);
    // this.shaker = new ScreenShaker(GL);
    this.init();
  }
  startPage() {
    // this.blackHoleText = new BlackHoleText(GL);
    // this.loadAssets().then(this.init);
    console.log("Quiz Page")

    let submit = document.querySelector(".quiz-submit")
    let resultEle = document.querySelector(".quiz-result")
    let form = document.querySelector(".quiz")
    let correctEle = document.querySelector(".quiz-correct")
    let incorrectEle = document.querySelector(".quiz-incorrect")

    let choices = document.querySelectorAll(".question-choice")


    let onSubmit = (e)=>{
      e.preventDefault()
     
      for(let i =0; i < choices.length; i++){
        let input = choices[i].querySelector('input')
        input.disabled = true
        choices[i].classList.add(input.value === "true" ? "choice-correct" : "choice-incorrect")
      }
    
      if(form.answer && form.answer.value === "true"){
        correctEle.classList.remove("hidden")
      } else {
        incorrectEle.classList.remove("hidden")
      }

      submit.classList.add("hidden")
      resultEle.classList.remove("hidden")
    }
    evt.on("click", submit, onSubmit)

  }
  loadAssets() {
    // return Promise.all([this.blackHoleText.loadAssets()]);
  }
  init = () => {};
  stopPage() {
    this.el = null;
  }
  onLeave() {}
}

export default Quiz;

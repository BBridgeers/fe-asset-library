
export class LineSplit {
  constructor(el){
    this.el = el;
    // Sometimes it adds \n for some reason
    // Perhaps is display: block
    this.text = el.innerText.replace("\n", " ");
    this.words = this.text.split(" ")

    this.onResize(true)
  }
  renderSpan(letter, i){
    letter = letter == " " ? "&nbsp;" : letter
      return `<span class='letter' data-letterI="${i}"><span>${letter}</span></span>`
  }
  onResize(initial = false){
    let temp = document.createElement("div")
    let styles = window.getComputedStyle(this.el);
    let box = this.el.getBoundingClientRect()
    let maxWidth = box.width;

    temp.style.lineHeight = styles.lineHeight;
    temp.style.fontSize = styles.fontSize;
    temp.style.fontWeight = styles.fontWeight;
    temp.style.fontFamily = styles.fontFamily;
    temp.style.letterSpacing = styles.letterSpacing;
    temp.style.display = "inline-block"

    document.body.prepend(temp)

    let lineIndex = 0;
    let lines = [""]
    let linesHTML = ""
    let currentLine = ""
    let words = this.words;


    currentLine = words[0].split("")
        .map( (letter,i)=>this.renderSpan(letter,i))
        .join("")

    let lettersInLine = words[0].length;
    for(let i = 1; i < words.length; i++){

      temp.innerHTML = currentLine + " " + words[i]
      let width = temp.offsetWidth;

      let word = words[i].split("")
        .map( (letter,i)=>this.renderSpan(letter,i + lettersInLine))
        .join("")
      // word = word.substring(0, word.length-7)
        

      // Push to new line
      if(width >= maxWidth) {
        lines[lineIndex] = currentLine
        linesHTML += `<span class="line block">${currentLine}</span>`
        lettersInLine = words[i].length;
        // Need to recalculate to get correct data-attributes
        let word = words[i].split("")
          .map( (letter,i)=>this.renderSpan(letter,i))
          .join("")

        currentLine = word;
        lineIndex++
      } else {
        currentLine = currentLine + " " + word 
        lettersInLine += word[i].length;
      }
    }
    lines[lineIndex] = currentLine;
    linesHTML += `<span class="line line-last block">${currentLine}</span>`

    document.body.removeChild(temp)

    // https://medium.com/@kevinchi118/innerhtml-vs-createelement-appendchild-3da39275a694#:~:text=However%2C%20innerHTML%20does,at%20the%20end%3F
    // InnerHTML is more performant when adding multiple things at once
    let result = linesHTML
    this.el.innerHTML = result
    console.log("after", this.el.innerText.length, this.el.innerText)
    console.log(words, result)


    //
  }
}

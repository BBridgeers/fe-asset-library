// GSAP Library
import gsap from 'gsap/all'
import paletteChanger from '../../paletteChanger'
import renderData from '../../../../renderData.json'
import { Transition } from '@unseenco/taxi'
import store from 'src/js/store'
import { LineSplit } from 'src/js/components/LineSplit'

function createWordSpan () {
  const span = document.createElement('span')
  span.className = 'split-word'
  return span
}
function createSplittedText (ele, text, duration = 15) {
  let wordSpan = createWordSpan()
  for (let i = 0; i < text.length; i++) {
    const letter = text.substring(i, i + 1)
    const isSpace = letter === ' '
    const letterSpan = document.createElement('span')
    let classname = 'split-letter'
    if (isSpace) classname += ' space'
    letterSpan.className = classname

    const innerLetterSpan = document.createElement('span')
    innerLetterSpan.style = `transition-delay: ${i * duration}ms`
    innerLetterSpan.innerText = letter

    letterSpan.append(innerLetterSpan)
    wordSpan.append(letterSpan)

    if (isSpace || i == text.length - 1) {
      ele.append(wordSpan)
    }
    if (isSpace) wordSpan = createWordSpan()
  }
}

// Fade

let outTimeline = null

// -[] Make sure the timing before removing it's correct.
class renderToRender extends Transition {
  isRenderToRender = true
  onEnter ({ from, to, done }) {
    // Reset Scroll
    window.scrollTo(0, 0)

    // get it from the document first
    // let oldScript = document.querySelector(".render-script");
    // oldScript.parentNode.removeChild(oldScript);
    const script = to.querySelector('.render-script')

    // newScript.setAttribute('src', '/renders/001/index.js')
    // Loop Over Attributes
    // let newScript = document.createElement("script");
    // for (let i = 0; i < script.attributes.length; i++) {
    //   let attr = script.attributes[i];
    //   newScript.setAttribute(attr.nodeName, attr.nodeValue);
    // }
    // document.head.appendChild(newScript);
    // from.remove();
    to.remove()
    // console.log();

    /**
     * This is an special case where I don't use the "to" element
     * And Taxi doesn't update the new Renderer.
     *
     * At this moment, taxi.currentCacheEntry is the from renderer.
     * So I have to listen to the Navigate_End Event to get the final(to)
     * Renderer
     */

    function onNavigationEnd ({ to }) {
      const renderer = to.renderer
      renderer.content = renderer.wrapper.lastElementChild
      store.taxi.off('NAVIGATE_END', onNavigationEnd)
    }

    store.taxi.on('NAVIGATE_END', onNavigationEnd)
    // {
    //   from: this.currentCacheEntry,
    //   to: entry,
    //   trigger,
    // });

    done()
    // let fromButtonPrev = from.querySelector(".render-prev");
    // let fromButtonNext = from.querySelector(".render-next");
    // let buttonPrev = to.querySelector(".render-prev");
    // let buttonNext = to.querySelector(".render-next");

    // let t1 = gsap.timeline({
    //   onComplete: () => {
    //     gsap.set(buttonNext, { transition: null });
    //     gsap.set(buttonPrev, { transition: null });
    //     from.remove();
    //     done();
    //   },
    // });
    // this.animateButtonState(t1, fromButtonNext, buttonNext);
    // this.animateButtonState(t1, fromButtonPrev, buttonPrev);

    // let fromTitleEle = from.querySelector(".render-title");
    // let fromIndexEle = from.querySelector(".issueUI-index");

    // let subtitleEle = to.querySelector(".render-subtitle");
    // let toTitleEle = to.querySelector(".render-title");
    // gsap.set([toTitleEle], { opacity: 0 });
    // let toIndexEle = to.querySelector(".issueUI-index");
    // gsap.set([toIndexEle], { opacity: 0 });
    // toTitleEle.classList.add("instant");
    // toTitleEle.classList.add("anim-bottom");
    // toIndexEle.classList.add("instant");
    // toIndexEle.classList.add("anim-bottom");

    // t1.set(fromTitleEle, { className: "render-title anim-top" }, 0.05);
    // t1.set(fromIndexEle, { className: "issueUI-index anim-top" }, 0.05);

    // t1.set(toTitleEle, { className: "render-title" }, 0.05);
    // t1.set(toIndexEle, { className: "issueUI-index" }, 0.05);

    // // Animation
    // t1.fromTo(
    //   [subtitleEle],
    //   { opacity: 0 },
    //   {
    //     opacity: 1,
    //     duration: 0.5,
    //     ease: "power1.out",
    //   },
    //   0
    // );
  }

  animateButtonState (t1, buttonOut, buttonIn) {
    const wasDisabled = buttonOut.classList.contains('disabled')
    const isDisabled = buttonIn.classList.contains('disabled')

    if (isDisabled !== wasDisabled) {
      let from = { background: paletteChanger.currentPalette.highlight }
      let to = { background: paletteChanger.currentPalette.inactive }

      if (!isDisabled) {
        const temp = from
        from = to
        to = temp
      }

      gsap.set(buttonIn, { transition: 'none' })

      t1.fromTo(
        buttonIn,
        from,
        {
          ...to,
          ease: 'power3.inOut',
          duration: 0.5
        },
        0
      )
    }
  }

  animateButton (t1, button, wasDisabled, nextRender) {
    const isDisabled = nextRender == '' || nextRender == null
    if (nextRender) {
      button.href = '/renders/' + nextRender.url
      button.dataset.index = nextRender.index
    }
    if (isDisabled !== wasDisabled) {
      let from = { background: paletteChanger.currentPalette.highlight }
      let to = { background: paletteChanger.currentPalette.inactive }

      if (!isDisabled) {
        const temp = from
        from = to
        to = temp
      }

      gsap.set(button, { transition: 'none' })

      t1.fromTo(
        button,
        from,
        {
          ...to,
          ease: 'power3.inOut',
          duration: 0.5,
          onComplete: () => {
            if (isDisabled) button.classList.add('disabled')
            else button.classList.remove('disabled')
          }
        },
        0
      )
    }
  }

  // Renders don't animate into each other. The same page always stays.
  // Only the script is added
  onLeave ({ from, done, trigger }) {
    if (outTimeline) {
      outTimeline.seek(1, false)
      outTimeline.kill()
      outTimeline = null
    }

    // let oldScript = document.querySelector(".render-script");
    // oldScript.parentNode.removeChild(oldScript);

    const nextIndex = trigger.dataset.index

    const renderInfoContainer = from.querySelector('.renderInfo')
    const issueUIContainer = from.querySelector('.issueUI')

    const titlesContainer = from.querySelector('.renderInfo-titles')
    const outTitle = titlesContainer.querySelector('.render-title')
    const outSubtitle = titlesContainer.querySelector('.render-subtitle')
    const outIndex = from.querySelector('.issueUI-index')

    const link = from.querySelector('.issueUI-changeView')
    link.href = '/issues/' + renderData[nextIndex].url

    from.dataset.renderIndex = nextIndex
    // Setup in elements
    // Don't clone deep to avoid having to remove elements.
    const inIndex = outIndex.cloneNode()

    createSplittedText(inIndex, renderData[nextIndex].index, 120)
    issueUIContainer.prepend(inIndex)

    // renderInfoContainer.prepend(inTitlesContainer);
    // Populate Elements with data
    // createSplittedText(inTitle, renderData[nextIndex].title);

    // Animate
    inIndex.classList.add('anim-bottom')

    // New Implementation
    {
      const inContainer = titlesContainer.cloneNode()
      inContainer.innerHTML = `
          <h6 class="render-subtitle" style="opacity: 0;">${renderData[nextIndex].description}</h6>
          <h3 class="render-title">${renderData[nextIndex].title}</h3>
      `

      renderInfoContainer.prepend(inContainer)

      const title = inContainer.querySelector('.render-title')
      const description = inContainer.querySelector('.render-subtitle')

      const splitter = new LineSplit(title)
      const outSplitter = new LineSplit(outTitle)

      const outLines = outTitle.querySelectorAll('.line')

      const outTimeline = gsap.timeline()
      for (let i = outLines.length - 1, j = 0; i > -1; i--, j++) {
        const line = outLines[i]

        outTimeline.fromTo(line.querySelectorAll('.letter span'),
          { y: '0%', opacity: 1 },
          {
            y: '-100%',
            opacity: 0,
            delay: j * 0.15,
            duration: 0.3,
            stagger: 0.015,
            ease: 'power4.inOut'

          }, 0
        )
      }

      outTimeline.fromTo(description,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'power4.in',
          onComplete: done,
          duration: 0.4
        },
        '+=-0.2'
      )

      const lines = title.querySelectorAll('.line')
      const t1 = gsap.timeline()

      for (let i = lines.length - 1, j = 0; i > -1; i--, j++) {
        const line = lines[i]

        t1.fromTo(line.querySelectorAll('.letter span'),
          { y: '100%', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            delay: j * 0.15,
            duration: 0.3,
            stagger: 0.015,
            ease: 'power4.inOut'
          },
          0)
      }
    }

    const t1 = gsap.timeline()

    const fromButtonPrev = from.querySelector('.render-prev')
    const fromButtonNext = from.querySelector('.render-next')

    const nextData = renderData[nextIndex]

    this.animateButton(
      t1,
      fromButtonNext,
      fromButtonNext.classList.contains('disabled'),
      renderData[renderData[nextIndex].nextIndex]
    )
    this.animateButton(
      t1,
      fromButtonPrev,
      fromButtonPrev.classList.contains('disabled'),
      renderData[renderData[nextIndex].prevIndex]
    )

    t1.set(inIndex, { className: 'issueUI-index' }, 0.05)
    // Animation
    t1.fromTo(
      [outSubtitle],
      { opacity: 1 },
      {
        opacity: 0,
        ease: 'power1.out',
        // onComplete: done,
        duration: 0.2
      },
      0
    )

    t1.set(
      { test: 0 },
      {
        test: 1,
        onComplete: () => {
          // titlesContainer.remove();
          outIndex.remove()
        }
      },
      0.85
    )
    outTimeline = t1
  }
}

export default renderToRender

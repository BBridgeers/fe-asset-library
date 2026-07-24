import { Transition } from '@unseenco/taxi'
// GSAP Library
import gsap from 'gsap'

// Fade
class Fade extends Transition {
  onEnter ({ from, to, done, ...rest }) {
    // Reset Scroll
    // let renderScript = to.querySelector(".render-script");

    // if (renderScript) {
    //   let newScript = document.createElement("script");
    //   for (let i = 0; i < renderScript.attributes.length; i++) {
    //     let attr = renderScript.attributes[i];
    //     newScript.setAttribute(attr.nodeName, attr.nodeValue);
    //   }
    //   document.head.appendChild(newScript);
    // }

    // Remove Old View
    // from.remove();

    console.log('Entering')
    // Animation
    gsap.fromTo(
      to,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.8,
        ease: 'power1.inOut',
        onComplete: () => {
          console.log('DONE')
          done()
        }
      }
    )
    // done();
  }

  onLeave ({ from, done }) {
    // Animation

    console.log('Leaving')

    if (from) {
      const scroll = window.scrollY
      from.style.transform = `translateY(-${scroll}px)`
    }
    window.scrollTo(0, 0)

    gsap.fromTo(
      from,
      { opacity: 1 },
      {
        opacity: 0,
        duration: 0.3,
        // duration: 0.3,
        ease: 'power2.out',
        onComplete: () => {
          from.remove()
        }
      }
    )
    done()
  }
}

export default Fade

import { Fragment } from 'react';

/**
 * Split a string into per-word, per-char spans for GSAP/Motion animation.
 *
 * Output structure:
 *   <span class="split-word">
 *     <span class="split-char">H</span>
 *     <span class="split-char">i</span>
 *   </span>
 *   <span class="split-space"> </span>
 *   <span class="split-word">...</span>
 *
 * Each .split-char starts at translateY(110%) via globals.css so animations can reveal them up.
 */
export function SplitChars({ text, className }: { text: string; className?: string }): JSX.Element {
  const words = text.split(' ');

  return (
    <span className={className} aria-label={text}>
      {words.map((word, wi) => (
        <Fragment key={`w-${wi}`}>
          <span className="split-word" aria-hidden="true">
            {Array.from(word).map((char, ci) => (
              <span
                key={`c-${wi}-${ci}`}
                className="split-char"
                data-char-index={wi * 100 + ci}
              >
                {char}
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? <span aria-hidden="true">&nbsp;</span> : null}
        </Fragment>
      ))}
    </span>
  );
}

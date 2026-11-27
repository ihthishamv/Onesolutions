import { LogoMark } from "./LogoMark";
import { Wordmark } from "./Logo";

/**
 * First-visit intro. Runs entirely in CSS (see globals.css) so it never waits on
 * JavaScript. The inline script in the layout adds `intro-skip` to <html> on
 * later visits in the same session.
 */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="flex flex-col items-center gap-5">
        <LogoMark className="h-24 w-24 sm:h-28 sm:w-28" />
        <div className="intro-word">
          <Wordmark className="text-3xl sm:text-4xl" />
        </div>
      </div>
    </div>
  );
}

export const introScript = `try{var k='os-intro';if(sessionStorage.getItem(k)){document.documentElement.classList.add('intro-skip')}else{sessionStorage.setItem(k,'1')}}catch(e){}`;

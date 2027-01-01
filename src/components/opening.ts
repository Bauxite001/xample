/**
 * Runs before first paint on every load and reload, so the page starts blank and ready for the bubble.
 * Hero.tsx removes the class when the bubble pops. If a script fails to load, or hasn't started after
 * 3.5 seconds, the finished page is shown instead of a blank one, and a note says what went wrong.
 * Skipped for reduced motion, and for someone arriving on a link to a section.
 */
export const OPENING_SCRIPT = `(function(){try{
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var d=document.documentElement,nav=performance.getEntriesByType("navigation")[0],reload=nav&&nav.type==="reload";
if(location.hash){if(!reload)return;history.replaceState(null,"",location.pathname)}
history.scrollRestoration="manual";d.classList.add("opening");
setTimeout(function(){if(!window.__bubble)d.classList.remove("opening")},3500);
addEventListener("error",function(e){var t=e.target;if(!t||t.tagName!=="SCRIPT")return;d.classList.remove("opening");
if(!/^(localhost|127\\.)/.test(location.hostname)||document.getElementById("script-note"))return;
var n=document.createElement("p");n.id="script-note";n.textContent="The animations didn't load. Stop the server, start it again, then reload this page.";
n.style.cssText="position:fixed;z-index:99;left:1rem;bottom:1rem;margin:0;padding:.8rem 1rem;background:#a3203b;color:#fff";document.body.appendChild(n)},true);
}catch(e){}})()`;

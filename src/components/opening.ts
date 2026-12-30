/**
 * Runs before first paint on every load and reload, so the page starts blank and ready for the bubble.
 * Hero.tsx removes the class when the bubble pops. The timer is a safety net.
 * Skipped for reduced motion, and for someone arriving on a link to a section.
 */
export const OPENING_SCRIPT = `(function(){try{
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var d=document.documentElement,nav=performance.getEntriesByType("navigation")[0],reload=nav&&nav.type==="reload";
if(location.hash){if(!reload)return;history.replaceState(null,"",location.pathname)}
history.scrollRestoration="manual";d.classList.add("opening");
setTimeout(function(){if(!window.__bubble)d.classList.remove("opening")},6000);
}catch(e){}})()`;

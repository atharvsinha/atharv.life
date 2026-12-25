// Day/night theme by the visitor's local clock.
// Night runs from NIGHT_START (7pm) to DAY_START (6am).
// A manual choice from the toggle is kept for the current visit only
// (sessionStorage), so the next visit follows the clock again.

export const DAY_START = 6;
export const NIGHT_START = 19;
export const THEME_KEY = "theme-override";

// Runs in <head> before first paint so the right theme never flashes.
export const themeScript = `(function(){try{var t=sessionStorage.getItem('${THEME_KEY}');if(t!=='day'&&t!=='night'){var h=new Date().getHours();t=(h>=${NIGHT_START}||h<${DAY_START})?'night':'day'}if(t==='night'){document.documentElement.setAttribute('data-theme','night')}}catch(e){}})();`;

export function themeForHour(hour: number): "day" | "night" {
  return hour >= NIGHT_START || hour < DAY_START ? "night" : "day";
}

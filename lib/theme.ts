// Runs in <head> before first paint so the saved theme never flashes.
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'night':'day'}if(t==='night'){document.documentElement.setAttribute('data-theme','night')}}catch(e){}})();`;

/* HireMate theme: light / dark, remembered per browser. Loaded in <head> so there is no flash. */
(function(){
  var KEY = "sameer-portfolio-theme", root = document.documentElement;
  function saved(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
  function current(){
    return root.getAttribute("data-theme") ||
      (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  if(window.self !== window.top) root.classList.add("framed");   // shown inside the strategy page: hiremate.css lays its cards flat
  var s = saved(); if(s) root.setAttribute("data-theme", s);

  // the theme button is in the shared top bar (frame.js); it changes data-theme, so pass that on
  new MutationObserver(function(){ var t = current(); document.querySelectorAll("iframe").forEach(function(f){ try { f.contentDocument.documentElement.setAttribute("data-theme", t); } catch(e){} }); }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
})();

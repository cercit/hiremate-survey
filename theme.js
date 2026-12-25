/* HireMate theme: light / dark, remembered per browser. Loaded in <head> so there is no flash. */
(function(){
  var KEY = "sameer-portfolio-theme", root = document.documentElement;
  function saved(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
  function current(){
    return root.getAttribute("data-theme") ||
      (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  if(window.self !== window.top) root.classList.add("framed");   // shown inside the strategy page: hiremate.css lays its cards flat
  var s = saved(); if(s && root.getAttribute("data-look") !== "neon") root.setAttribute("data-theme", s);

  // the theme button is in the shared top bar (frame.js); it changes data-theme, so pass that on
  new MutationObserver(function(){ var t = current(); document.querySelectorAll("iframe").forEach(function(f){ try { var d = f.contentDocument, e = d.documentElement, n = root.getAttribute("data-look"), css = document.getElementById("neon-css"); if(n && css && !d.getElementById("neon-css")) d.head.appendChild(d.importNode(css)); e.setAttribute("data-theme", t); if(n) e.setAttribute("data-look", n); else e.removeAttribute("data-look"); } catch(e){} }); }).observe(root, { attributes: true, attributeFilter: ["data-theme", "data-look"] });
})();

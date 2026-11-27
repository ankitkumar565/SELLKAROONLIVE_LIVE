(function(){
  function loadComponent(slot){
    var file=slot.getAttribute("data-component-file");
    var type=slot.getAttribute("data-component");
    var base=document.currentScript && document.currentScript.src ? document.currentScript.src : "";
    var src=new URL("../components/"+type+"-"+file+".html", base).href;
    try {
      var xhr=new XMLHttpRequest();
      xhr.open("GET", src, false);
      xhr.send(null);
      if(xhr.status===200 || xhr.status===0){ slot.outerHTML=xhr.responseText; return; }
    } catch(e) {}
    slot.innerHTML="<!-- Unable to load "+type+" component -->";
  }
  document.querySelectorAll("[data-component]").forEach(loadComponent);
})();

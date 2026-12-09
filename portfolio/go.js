// The portfolio moved to https://finchbuilds.dev. Sends every old /portfolio/ link to the same path there.
(function(){
  var m=location.pathname.match(/^\/portfolio(\/.*)?$/);
  if(!m) return; // a different missing page on this site: leave the 404 alone
  var p=(m[1]||"/").replace(/(^|\/)index\.html$/,"$1");
  location.replace("https://finchbuilds.dev"+p+location.search+location.hash);
})();

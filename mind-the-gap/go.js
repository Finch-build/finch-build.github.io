// The game moved to https://troughmanners.finchbuilds.dev. Sends every old /mind-the-gap/ link to the
// same page there, keeping ?c= challenge links. On the game page it also hands over the guest's
// scores and streak (localStorage can't cross domains), which the new site imports once.
(function(){
  var NEW="https://troughmanners.finchbuilds.dev";
  var m=location.pathname.match(/^\/mind-the-gap(\/.*)?$/);
  if(!m) return; // a different missing page on this site: leave the 404 alone
  var p=(m[1]||"/").replace(/(^|\/)(index|mind-the-gap)\.html$/,"$1");
  var hash="";
  if(p==="/"){
    try{
      var d={}, n=0, KEYS=/^mindTheGap\.(bestScore|bestLevel|daily|theme|ageBlocked)$/;
      for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i); if(KEYS.test(k)){ d[k]=localStorage.getItem(k); n++; } }
      if(n) hash="#import="+btoa(unescape(encodeURIComponent(JSON.stringify(d)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
    }catch(e){}
  }
  location.replace(NEW+p+location.search+hash);
})();

(function(){
var BP=768;
var btn=document.querySelector('.menu-toggle');
var nav=document.getElementById('primary-nav');
if(btn&&nav){
btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});
var mq=window.matchMedia('(max-width:'+BP+'px)');
var reset=function(){if(!mq.matches){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}};
if(mq.addEventListener){mq.addEventListener('change',reset);}else if(mq.addListener){mq.addListener(reset);}
}
})();

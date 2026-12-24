
if(navigator.standalone || window.matchMedia('(display-mode: standalone)').matches){
 document.addEventListener('click',function(event){
  if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest('a[href]');
  if(!link||link.hasAttribute('download')||link.target||link.origin!==location.origin)return;
  if(!['index.html','diario-bordo.html','album-vivo.html'].some(file=>link.pathname===new URL('./'+file,location.href).pathname))return;
  if(link.pathname===location.pathname&&link.search===location.search)return;
  event.preventDefault();
  location.assign(link.href);
 });
}

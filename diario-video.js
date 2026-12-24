export function videoFormat(file){
 if(!file.size||file.size>41943040)throw Error('Selecione um vídeo de até 40 MB que não esteja vazio.');
 if(file.type==='video/mp4'||(!file.type&&/\.mp4$/i.test(file.name)))return 'mp4';
 if(file.type==='video/quicktime'||(!file.type&&/\.mov$/i.test(file.name)))return 'mov';
 throw Error('Selecione um vídeo MP4 ou MOV.');
}
export function videoLibrary(sb){
 const bucket=sb.storage.from('diary-videos'),active=new Map();
 function clear(){
  for(const [player,url] of active){
   player.pause();player.removeAttribute('src');player.load();URL.revokeObjectURL(url);
  }
  active.clear();
 }
 function attach(parent,post,canDownload=true){
  if(!post.video_path)return;
  const wrap=document.createElement('div'),open=document.createElement('button');
  wrap.style.cssText='margin:14px 0;max-width:100%;overflow-wrap:anywhere';
  open.type='button';open.textContent='▶ Assistir ao vídeo';
  wrap.append(open);parent.append(wrap);
  open.onclick=async()=>{
   open.disabled=true;open.textContent='Carregando vídeo…';
   try{
    const {data,error}=await bucket.download(post.video_path);
    if(!wrap.isConnected)return;
    if(error||!data)throw Error();
    const player=document.createElement('video'),link=document.createElement('a');
    const url=URL.createObjectURL(data);active.set(player,url);
    player.controls=true;player.playsInline=true;player.preload='metadata';
    player.style.cssText='display:block;width:100%;max-height:65vh;background:#14241e;border-radius:12px;margin-bottom:8px';
    player.setAttribute('aria-label','Vídeo de '+post.author_name+' em '+post.city);
    player.onerror=()=>{
     if(active.has(player))player.replaceWith(document.createTextNode('Formato incompatível com este aparelho.'+(canDownload?' Baixe para abrir em outro aplicativo. ':'')));
    };
    player.src=url;link.href=url;link.download='Italia-'+post.trip_date+'-'+post.id+'.'+post.video_path.split('.').pop();
    link.textContent='Baixar vídeo';if(canDownload)wrap.replaceChildren(player,link);
    else{player.setAttribute('controlsList','nodownload');wrap.replaceChildren(player);}
    player.play().catch(()=>{});
   }catch{open.disabled=false;open.textContent='Tentar abrir o vídeo novamente';}
  };
 }
 return {bucket,attach,clear};
}

const style=document.createElement('style');
style.textContent=`
.conversa{border-top:1px solid #20554033;padding:14px 0 4px;margin:18px 0;line-height:1.5;font:16px/1.5 system-ui;color:#26392e;text-align:left;overflow-wrap:anywhere}
.conversa summary{cursor:pointer;font-weight:650;padding:10px 0;color:#205540}
.conversa p{margin:6px 0;white-space:pre-wrap}
.conversa small{color:#536359}
.conversa .fala{border-left:2px solid #b6cbbf;padding:5px 10px;margin:12px 0}
.conversa .resposta{margin-left:18px}
.conversa textarea{width:100%;padding:12px;border:1px solid #748a7b;border-radius:10px;box-sizing:border-box;background:white;color:#22362a;font:inherit}
body .conversa button,#diario-bordo .conversa button{min-height:44px;width:auto;padding:8px 13px;margin:4px 6px 4px 0;border:1px solid #205540;background:white;color:#205540;border-radius:22px;font:600 15px system-ui;cursor:pointer}
body .conversa button[aria-pressed=true],#diario-bordo .conversa button[aria-pressed=true]{background:#fff1ef;color:#912a28;border-color:#912a28}
body .conversa button[type=submit],#diario-bordo .conversa button[type=submit]{color:white;background:#205540}
.conversa button:disabled{opacity:.55}
@media print{.conversa{display:none!important}}`;
document.head.append(style);
function node(parent,tag,text='',cls=''){
 const el=document.createElement(tag);el.textContent=text;el.className=cls;parent.append(el);return el;
}
function action(parent,text,fn){
 const b=node(parent,'button',text);b.type='button';b.onclick=fn;return b;
}
const unwrap=async q=>{const {data,error}=await q;if(error)throw error;return data};
export function conversar(parent,sb,post,uid){
 const box=node(parent,'div','','conversa'),table=()=>sb.from('diary_interactions');
 const like=action(box,'♡ Curtir',()=>write(()=>mine?remove(mine):table().insert({post_id:post.id})));
 like.disabled=true;
 const details=node(box,'details'),summary=node(details,'summary','Comentários'),names=node(details,'p');
 const reload=action(details,'Atualizar conversa',()=>load());
 const list=node(details,'div'),form=node(details,'form'),label=node(form,'label','Escreva um comentário');
 const field=node(form,'textarea');field.rows=2;field.maxLength=1200;field.required=true;
 field.id='mensagem-'+post.id;label.htmlFor=field.id;
 const send=node(form,'button','Comentar');send.type='submit';
 const cancel=action(form,'Cancelar resposta',()=>reply(null));cancel.hidden=true;
 const notice=node(box,'p');notice.setAttribute('role','status');
 let mine=null,target=null,busy=false,seq=0;
 const remove=id=>table().delete().eq('post_id',post.id).eq('id',id).select('id').single();
 const person=r=>r.display_name+(r.is_guest?' (convidado)':'');
 function reply(r){
  target=r;label.textContent=r?'Responder a '+person(r):'Escreva um comentário';
  cancel.hidden=!r;send.textContent=r?'Responder':'Comentar';if(r)field.focus();
 }
 function show(r){
  const row=node(list,'div','','fala'+(r.parent_id?' resposta':''));
  node(row,'strong',person(r));node(row,'small',' · '+new Date(r.created_at).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}));
  node(row,'p',r.body);
  if(!r.parent_id)action(row,'Responder',()=>reply(r));
  if(r.user_id===uid||uid==='36139854-ccc3-4e94-961b-0808502bf314')action(row,'Apagar',()=>{
   if(confirm('Apagar este comentário? As respostas serão mantidas.'))void write(()=>remove(r.id));
  });
 }
 async function load(){
  const n=++seq;
  try{
   const rows=[];
   for(let start=0;;start+=500){
    const batch=await unwrap(table().select('id,user_id,display_name,is_guest,body,parent_id,created_at').eq('post_id',post.id).order('created_at').order('id').range(start,start+499));
    if(seq!==n||!box.isConnected)return;
    rows.push(...batch);if(batch.length<500)break;
   }
   const likes=rows.filter(r=>r.body===null),comments=rows.filter(r=>r.body!==null);
   mine=likes.find(r=>r.user_id===uid)?.id;
   like.setAttribute('aria-pressed',String(!!mine));like.textContent=(mine?'♥ Curti':'♡ Curtir')+' · '+likes.length;like.disabled=false;
   names.textContent=likes.length?'Curtidas de '+likes.map(person).join(', '):'';
   summary.textContent='Comentários ('+comments.length+')';list.replaceChildren();
   for(const r of comments)if(!r.parent_id){show(r);comments.filter(x=>x.parent_id===r.id).forEach(show)}
   if(target&&!comments.some(c=>c.id===target.id))reply(null);
   notice.textContent='';
  }catch{if(n===seq)notice.textContent='Não foi possível ler a conversa. Abra Comentários e toque em Atualizar conversa.'}
 }
 async function write(fn,reset=false){
  if(busy)return;busy=true;like.disabled=send.disabled=reload.disabled=field.disabled=true;
  try{await unwrap(fn());if(reset){field.value='';reply(null)}await load()}
  catch{await load();notice.textContent='Não foi possível confirmar a alteração. Confira a conversa antes de tentar novamente.'}
  finally{busy=false;like.disabled=send.disabled=reload.disabled=field.disabled=false}
 }
 form.onsubmit=e=>{e.preventDefault();const body=field.value.trim();if(body)void write(()=>table().insert({post_id:post.id,body,parent_id:target?.id||null}),true)};
 details.ontoggle=()=>{if(details.open&&!busy)void load()};
 const observer=new IntersectionObserver(entries=>{if(entries.some(i=>i.isIntersecting)){observer.disconnect();void load()}},{rootMargin:'250px'});
 observer.observe(box);
}

const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const on={A:true,B:true}
function refresh(){
  const n=Number(on.A)+Number(on.B)
  for(const id of Object.keys(on)){
    const button=$('#'+id)
    button.setAttribute('aria-pressed',on[id])
    button.textContent=(on[id]?'断开 ':'闭合 ')+id
    $('#branch'+id).classList.toggle('off',!on[id])
  }
  $('.mainWire').classList.toggle('off',!n)
  $('#hint').textContent=['两条路都断了，电流为零。','灯 '+(on.A?'A':'B')+' 仍有完整的回路，所以还亮着。','两条支路各通过 0.30 A 电流。'][n]
  $('#amps').textContent=(n*3/10).toFixed(2)+' A'
}
for(const id of Object.keys(on)){
  $('#'+id).onclick=()=>{on[id]=!on[id];refresh()}
}
const search=$('input[type=search]')
const filters=all('.filters button')
const cards=all('.card')
function filter(active){
  const type=active===filters[0]?'':active.textContent
  filters.forEach(b=>b.setAttribute('aria-pressed',b===active))
  const terms=search.value.trim().toLowerCase().split(/\s+/)
  let visible=0
  for(const a of cards){
    a.hidden=!!((type&&a.dataset.type!==type)||terms.some(t=>!a.dataset.key.includes(t)))
    if(!a.hidden)visible++
  }
  $('small').textContent=visible
  $('#empty').hidden=!!visible
}
filters.forEach(b=>b.onclick=()=>filter(b))
search.oninput=()=>filter($('.filters [aria-pressed=true]'))
$('#empty button').onclick=()=>{search.value='';filter(filters[0])}
window.addEventListener('pageshow',()=>filter($('.filters [aria-pressed=true]')))
const dialog=$('dialog')
const feedback=()=> '身份：'+$('#role').value+'\n实验：'+$('#lesson').value+'\n建议：'+$('textarea').value.trim()
function update(){
  $('output').textContent=''
  const query=new URLSearchParams({title:'体验反馈 · '+$('#lesson').value,body:feedback()})
  $('#issue').href='https://github.com/Liu-1233/zhixiang-lab/issues/new?'+query
}
all('.feedback').forEach(b=>b.onclick=()=>{update();dialog.showModal()})
dialog.oninput=update
$('#copy').onclick=async()=>{
  if(!$('textarea').value.trim()){
    $('output').textContent='请先写一句你的想法。'
    $('textarea').focus()
    return
  }
  try{
    await navigator.clipboard.writeText(feedback())
    $('output').textContent='已复制，请粘贴发给邀请人。'
  }catch{
    $('output').textContent='请长按或选中以下文字复制\n'+feedback()
  }
}

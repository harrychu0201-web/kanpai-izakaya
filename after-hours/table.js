// The same rules run in the standalone file and on the room host.
function moveTable(seats,id,action,now=Date.now()){
  const me=seats.get(id), other=[...seats.values()].find(s=>s!==me)
  if(!me || now<me.ready)return false
  const item=me.item
  if(['bean','skewer','tea'].includes(action)){
    if(item)return false
    me.item=action
  }else if(action==='pass'){
    if(!other || other.item || other.ready>now || !item || item==='tea')return false
    other.item=item
    other.ready=now+550
    me.item=null
  }else if(action==='give'){
    if(!item || item==='tea'||now<(seats.eatingUntil||0))return false
    seats.eatingUntil=now+3400
    me.item=null
  }else if(action==='eat'||action==='put'){
    if(!item)return false
    me.item=null
  }else if(action!=='talk'&&action!=='wave')return false
  me.ready=now+({eat:1350,put:420,give:600,pass:550,talk:1200,wave:1200}[action]||350)
  return {id,action,item:item||me.item}
}
if(typeof module!=='undefined')module.exports=moveTable

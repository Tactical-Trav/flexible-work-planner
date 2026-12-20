const step=3600000,defaults={"slots":2,"mode":"continuous"}
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const check=x=>{if(!x)throw Error('Invalid settings, values or UTC slots. See README.md.')}
const iso=t=>new Date(t).toISOString()
function time(s){
  const t=Date.parse(s)
  check(Number.isFinite(t)&&iso(t)===s&&t%step===0)
  return t
}
export function run(input){
  const {rows}=input
  check(Array.isArray(rows)&&rows.length>0&&rows.length<=2000)
  for(const row of rows){
    check(Array.isArray(row)&&row.length===2&&Number.isFinite(row[1]))
    time(row[0])
  }
  const slots=input.slots??defaults.slots
  check(Number.isInteger(slots)&&slots>=1&&slots<=Math.min(rows.length,96))
  const start=time(rows[0][0])
  const values=rows.map(([s,v],i)=>{
    check(time(s)===start+step*i&&Math.abs(v)<=1e6)
    return Math.round(v*1e6)
  })
  const windows=Array.from({length:rows.length-slots+1},(_,i)=>{
    const group=values.slice(i,i+slots)
    return {i,sum:group.reduce((a,b)=>a+b,0),peak:Math.max(...group)}
  })
  const mode=input.mode??defaults.mode,kW=input.kW??1
  check(['split','continuous'].includes(mode)&&Number.isFinite(kW)&&kW>0&&kW<=10000)
  const first=windows[0].sum
  const best=windows.reduce((a,b)=>a.sum<=b.sum?a:b)
  const idx=mode==='split'
    ? values.map((_,i)=>i).sort((a,b)=>values[a]-values[b]||a-b).slice(0,slots).sort((a,b)=>a-b)
    : Array.from({length:slots},(_,i)=>best.i+i)
  const cost=idx.reduce((s,i)=>s+values[i],0)
  return {hoursUTC:idx.map(i=>rows[i][0]),kWh:slots*kW,mode,
    modeledEUR:cost*kW/1e9,firstWindowEUR:first*kW/1e9,differenceEUR:(first-cost)*kW/1e9}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(process.argv.length!==3)throw Error('Usage: node run.mjs sample.json')
  console.log(JSON.stringify(run(JSON.parse(readFileSync(process.argv[2],'utf8'))),null,2))
}

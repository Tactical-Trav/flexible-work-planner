import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {run} from './run.mjs'
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),'utf8'))
const sample=read('sample.json')
assert.deepEqual(run(sample),read('expected.json'))
for(const [input,output] of read('cases.json'))assert.deepEqual(run(input),output)
assert.throws(()=>run({...sample,rows:[]}))
assert.throws(()=>run({...sample,rows:[['bad timestamp',0]]}))
assert.throws(()=>run({...sample,rows:[[sample.rows[0][0],null]]}))
console.log('Sample, reference cases and rejection checks passed.')
const html = readFileSync(new URL('index.html',import.meta.url),'utf8').replaceAll('\r','')
const engine = readFileSync(new URL('run.mjs',import.meta.url),'utf8').replaceAll('\r','')
  .split('if(process.argv')[0].replace(/^import .*$/gm,'').replace('export function run','function run').trim()
assert.ok(html.includes(engine))
assert.ok(html.includes('const sample='+JSON.stringify(sample)))
const start = Date.parse('2026-01-01T22:00:00Z')
let n=0
for(let size=1;size<=9;size++){
 const rows=Array.from({length:size},(_,i)=>[new Date(start+3600000*i).toISOString(),((i*19+size*7)%17)-8])
 for(let slots=1;slots<=size;slots++)for(const mode of ['split','continuous']){
   const result=run({slots,kW:2,mode,rows})
   let best=Infinity
   for(let mask=1;mask<2**size;mask++){
     const selected=rows.filter((_,i)=>mask&(1<<i))
     if(selected.length!==slots)continue
     if(mode==='continuous'&&Date.parse(selected.at(-1)[0])-Date.parse(selected[0][0])!==(slots-1)*3600000)continue
     best=Math.min(best,selected.reduce((s,r)=>s+r[1],0)*2/1000)
   }
   assert.equal(result.modeledEUR,best)
   assert.equal(result.hoursUTC.length,slots)
   n++
 }
}
const [a,b,c]=sample.rows
for(const rows of [[a,a],[a,c],[b,a]])assert.throws(()=>run({...sample,rows}))
for(const mode of ['continuous','split'])assert.deepEqual(run({rows:[a,b,c].map(([s])=>[s,0]),mode,slots:1}).hoursUTC,[a[0]])
console.log(n+' exhaustive comparisons and browser parity passed.')

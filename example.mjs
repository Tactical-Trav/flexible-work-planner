import {run} from './run.mjs'
const prices = [120, 30, 80, 40]
const rows = prices.map((v,i)=>[new Date(Date.UTC(2026,11,20,10+i)).toISOString(),v])
for (const mode of ['continuous', 'split']) {
  const answer = run({rows, kW:2, slots:2, mode})
  console.log(mode, answer.hoursUTC, answer.modeledEUR)
}

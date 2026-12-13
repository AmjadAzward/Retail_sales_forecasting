import {cpSync,readFileSync,writeFileSync} from 'node:fs'
cpSync('site','dist',{recursive:true})
const csv='results/forecast_next_6_months.csv'
cpSync(csv,'dist/forecast.csv')
const rows=readFileSync(csv,'utf8').trim().split('\n').slice(1).map(line=>line.split(','))
const money=n=>'$'+Number(n).toLocaleString('en-US')
const peak=Math.max(...rows.map(row=>+row[1]))
const chart=rows.map(([month,value,low,high])=>`
<div class="row"><strong>${month}</strong>
<div class="track"><span style="width:${100*value/peak}%"></span></div>
<b>${money(value)}</b><small>${money(low)} – ${money(high)}</small></div>`).join('')
writeFileSync('dist/index.html',readFileSync('site/index.html','utf8')
.replace('{{chart}}',chart).replace('{{total}}',money(rows.reduce((sum,row)=>sum+Number(row[1]),0))))

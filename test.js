const Q=require('./core.js'),as=require('assert');
const rows=Q.demo(),csv='Date,Open,High,Low,Close,Volume\n'+rows.map(r=>[new Date(r.t).toISOString().slice(0,10),r.o,r.h,r.l,r.c,r.v].join(',')).join('\n');
const{rows:R,q}=Q.parseCSV(csv),o={fast:20,slow:50,type:'SMA',cap:1e6,cost:10,slip:5};
const a=Q.runAll(R,o,q.ppy),z=Q.runAll(R,{...o,cost:0,slip:0},q.ppy);
as(R.length===1500);as(a.p.tot<z.p.tot,'costs must reduce return');as(a.b.eq.every(isFinite));as(a.grid.length>0);
const dd=Q.parseCSV('Date,Close\n'+Array.from({length:70},(_,i)=>`${String(1+i%28).padStart(2,'0')}-${String(1+Math.floor(i/28)).padStart(2,'0')}-2023,${100+i}`).join('\n'));
as(dd.rows.length===70&&new Date(dd.rows[0].t).getMonth()===0);
const s=Q.scenarios({fcf:100,g:.12,wacc:.12,tg:.04,net:200,sh:10});as(s.bear.ps<s.base.ps&&s.base.ps<s.bull.ps);as(Q.dcf({fcf:100,g:.1,wacc:.03,tg:.04,net:0,sh:1})===null);
as(Q.stockScore({moat:7}).error);console.log('all tests passed');

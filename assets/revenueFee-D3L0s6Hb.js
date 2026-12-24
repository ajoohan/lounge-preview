const t=r=>Math.round(Number(r)*1e4),a=(r,e)=>Math.round(Number(r)*t(e)/1e4);function n(r){const e=t(r);return e%100===0?`${e/100}%`:`${(e/100).toFixed(e%10===0?1:2)}%`}export{t as a,a as f,n as r};

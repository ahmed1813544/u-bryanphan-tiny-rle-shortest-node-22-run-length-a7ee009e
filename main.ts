import f from"fs"
f.readdirSync("/input").map(x=>
f.writeFileSync(`/output/${x.slice(0,-2)}out`,
`${f.readFileSync("/input/"+x)}`.replace(/(\w)\1*/g,(m,c)=>m.length+c).replace(/.*\n/,"")))

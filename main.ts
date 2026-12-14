f=require('fs');n=f.globSync('/input/*')[0]
s=(f.readFileSync(n)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:'')
f.writeFileSync('/output/'+n.slice(7,-2)+'out',s)
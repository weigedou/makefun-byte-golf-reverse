f=require('fs')
n=f.readdirSync('/input')[0]
t=f.readFileSync('/input/'+n)+''
f.writeFileSync('/output/'+n.slice(0,-2)+'out',t?t.replace(/\n$/,'').split('\n').map(l=>[...l].reverse().join('')).join('\n')+'\n':'')

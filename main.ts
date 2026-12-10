q=require('fs'),u=process.env.MAKEFUN_INPUT_DIR||'/input',v=process.env.MAKEFUN_OUTPUT_DIR||'/output',w=q.readdirSync(u)[0]
q.writeFileSync(v+'/'+w.slice(0,-2)+'out',(q.readFileSync(u+'/'+w)+'').replace(/.*\n/,'').replace(/(.)\1*/g,k=>k.length+k[0]))

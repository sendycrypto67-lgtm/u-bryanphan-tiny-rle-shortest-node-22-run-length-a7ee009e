F=require('fs'),I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',f=F.readdirSync(I)[0]
F.writeFileSync(O+'/'+f.slice(0,-2)+'out',F.readFileSync(I+'/'+f,'utf8').replace(/\d+\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))

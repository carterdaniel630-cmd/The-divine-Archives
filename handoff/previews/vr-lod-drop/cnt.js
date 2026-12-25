const fs=require("fs");
const agg=(f)=>{const j=JSON.parse(fs.readFileSync(f,"utf8"));const m=j.snapshot.meta,nf=m.node_fields,N=nf.length,T=m.node_types[0];const iT=nf.indexOf("type"),iN=nf.indexOf("name"),iS=nf.indexOf("self_size");const g=new Map();
for(let i=0;i<j.nodes.length;i+=N){const t=T[j.nodes[i+iT]];let nm=j.strings[j.nodes[i+iN]];if(/string/.test(t))nm="(s)";if(t==="code"||t==="hidden")nm="";const k=t+" "+String(nm).slice(0,70);const v=g.get(k)||[0,0];v[0]++;v[1]+=j.nodes[i+iS];g.set(k,v);}return g;};
const a=agg(process.argv[2]),b=agg(process.argv[3]);const ks=new Set([...a.keys(),...b.keys()]);const r=[];
for(const k of ks){const x=a.get(k)||[0,0],y=b.get(k)||[0,0];r.push([k,y[0]-x[0],y[1]-x[1]]);}
r.sort((p,q)=>Math.abs(q[2])-Math.abs(p[2]));let tot=0;for(const x of r)tot+=x[2];console.log("total self delta",tot);
for(const x of r.slice(0,+process.argv[4]||40))console.log(String(x[1]).padStart(7),String(x[2]).padStart(10),x[0]);

const fs=require("fs");const j=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));const ja=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
const m=j.snapshot.meta,nf=m.node_fields,ef=m.edge_fields,N=nf.length,E=ef.length,T=m.node_types[0],ET=m.edge_types[0];
const iT=nf.indexOf("type"),iN=nf.indexOf("name"),iI=nf.indexOf("id"),iE=nf.indexOf("edge_count");const eT=ef.indexOf("type"),eN=ef.indexOf("name_or_index"),eTo=ef.indexOf("to_node");
const ida=new Set();for(let i=0;i<ja.nodes.length;i+=N)ida.add(ja.nodes[i+iI]);
const n=j.nodes.length/N;const first=new Int32Array(n+1);{let e=0;for(let k=0;k<n;k++){first[k]=e;e+=j.nodes[k*N+iE]*E;}first[n]=e;}
const ret=new Map();const out=(o)=>{const r=[];for(let e=first[o];e<first[o+1];e+=E)r.push(e);return r;};
for(let k=0;k<n;k++)for(let e=first[k];e<first[k+1];e+=E){const et=ET[j.edges[e+eT]];if(et==="weak"||et==="shortcut")continue;const to=j.edges[e+eTo]/N;const nv=j.edges[e+eN];const en=(et==="element"||et==="hidden")?"["+nv+"]":j.strings[nv];let l=ret.get(to);if(!l)ret.set(to,l=[]);l.push([k,en]);}
const nm=(o)=>T[j.nodes[o*N+iT]]+":"+String(j.strings[j.nodes[o*N+iN]]).slice(0,40)+(ida.has(j.nodes[o*N+iI])?"(old)":"(new)");
const prop=(o,p)=>{for(const e of out(o)){if(j.strings[j.edges[e+eN]]===p&&ET[j.edges[e+eT]]==="property")return j.edges[e+eTo]/N;}return -1;};
const strv=(o)=>o<0?null:(T[j.nodes[o*N+iT]].includes("string")?j.strings[j.nodes[o*N+iN]]:null);
// BFS from target up to a GC root-ish (synthetic) and print shortest path
const WANT=process.env.WANT;let shown=0;
for(let o=0;o<n&&shown<+(process.env.SHOW||2);o++){if(!nm(o).includes(WANT)||!nm(o).endsWith("(new)"))continue;
 const prev=new Map([[o,null]]);let q=[o],hit=-1;
 while(q.length&&hit<0){const nq=[];for(const c of q){for(const [f,en] of (ret.get(c)||[])){if(prev.has(f))continue;prev.set(f,[c,en]);const t=T[j.nodes[f*N+iT]];if(t==="synthetic"){hit=f;break;}nq.push(f);}if(hit>=0)break;}q=nq;}
 let c=hit,p=[];while(c!=null&&c!==o){const [nx,en]=prev.get(c);let label=nm(c);const nmo=prop(c,"name");const s=strv(nmo);if(s)label+=` name="${s}"`;p.push(label+"  -"+en+"->");c=nx;}
 console.log("\n"+p.join("\n")+"\n"+nm(o));shown++;}

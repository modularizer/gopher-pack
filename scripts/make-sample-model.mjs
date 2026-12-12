/** Regenerates the original CC0 compass sample, with no dependencies or game art. */
import { mkdir, writeFile } from "node:fs/promises";
const primitives = [];
const ring = (r, y, i, n) => [r * Math.cos(i * Math.PI * 2 / n), y, r * Math.sin(i * Math.PI * 2 / n)];
function disk(radius, low, high, material) {
  const p = [];
  for (let i = 0; i < 32; i++) {
    const a = ring(radius, high, i, 32), b = ring(radius, high, i + 1, 32);
    const c = ring(radius, low, i, 32), d = ring(radius, low, i + 1, 32);
    p.push(...[ [0,high,0],b,a, c,a,b, c,b,d, [0,low,0],c,d ].flat());
  }
  primitives.push({p, material});
}
disk(.096, 0, .026, 0);
disk(.080, .023, .030, 1);
const y=.034;
primitives.push({material:2,p:[0,y,-.067,-.012,y,.006,0,y,-.004,0,y,-.067,0,y,-.004,.012,y,.006]});
primitives.push({material:3,p:[0,y,.067,0,y,.004,-.012,y,-.007,0,y,.067,.012,y,-.007,0,y,.004]});
for(let i=0;i<8;i++){const a=ring(.068,.032,i,8),b=ring(.075,.032,i+.08,8),c=ring(.076,.032,i-.08,8);primitives.push({material:3,p:[...a,...b,...c]});}
const colors=[[.72,.41,.11,1],[.028,.16,.145,1],[.87,.07,.03,1],[.92,.84,.56,1]];
const materials=colors.map((baseColorFactor,i)=>({doubleSided:true,pbrMetallicRoughness:{baseColorFactor,metallicFactor:i===0?.55:.05,roughnessFactor:.62}}));
const views=[], accessors=[], parts=[];
let offset=0;
const meshes=primitives.map(({p,material})=>{
  const b=Buffer.alloc(p.length*4);p.forEach((v,i)=>b.writeFloatLE(v,i*4));parts.push(b);
  views.push({buffer:0,byteOffset:offset,byteLength:b.length,target:34962});offset+=b.length;
  const axes=[0,1,2].map(axis=>p.filter((_,index)=>index%3===axis));
  accessors.push({bufferView:views.length-1,componentType:5126,count:p.length/3,type:"VEC3",min:axes.map(v=>Math.min(...v)),max:axes.map(v=>Math.max(...v))});
  return {attributes:{POSITION:accessors.length-1},material};
});
const doc={asset:{version:"2.0",generator:"Trail Kit sample"},scene:0,scenes:[{nodes:[0]}],nodes:[{name:"FieldCompass",mesh:0}],meshes:[{primitives:meshes}],materials,accessors,bufferViews:views,buffers:[{byteLength:offset}]};
let json=Buffer.from(JSON.stringify(doc));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]);
const bin=Buffer.concat(parts), head=Buffer.alloc(12);head.write("glTF");head.writeUInt32LE(2,4);head.writeUInt32LE(28+json.length+bin.length,8);
function chunk(buffer,type){const h=Buffer.alloc(8);h.writeUInt32LE(buffer.length);h.write(type,4);return Buffer.concat([h,buffer]);}
const target=new URL("../examples/starter/packs/trail-props/models/",import.meta.url);
await mkdir(target,{recursive:true});await writeFile(new URL("field-compass.glb",target),Buffer.concat([head,chunk(json,"JSON"),chunk(bin,"BIN\0")]));

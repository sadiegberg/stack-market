// Two 3D scenes: the doors you walk through, and the basket you fill.
const T3 = window.THREE;
const std = (color,rough=.5,metal=0,more={}) => new T3.MeshStandardMaterial({color,roughness:rough,metalness:metal,...more});
const canvasTex = (w,h,draw) => {
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=8;return t;
};
// Photo-studio surroundings, so metal and glass have something to reflect.
function studio(renderer,base){
  const s=new T3.Scene(), g=new T3.BoxGeometry(1,1,1);
  const add=(v,x,y,z,a,b,c,side)=>{const m=new T3.Mesh(g,new T3.MeshBasicMaterial({side:side||T3.FrontSide}));m.material.color.setScalar(v);m.position.set(x,y,z);m.scale.set(a,b,c);s.add(m)};
  add(base,0,0,0,20,14,20,T3.BackSide);
  add(7,0,6.8,0,9,.1,5); add(5,-9.8,2,1,.1,7,4); add(4,9.8,2,-3,.1,7,3); add(2.5,0,3,9.8,8,4,.1);
  add(.02,-5,1,-9.8,3,12,.1); add(.02,5,1,-9.8,3,12,.1); add(.02,9.7,0,5,.1,12,3); add(.02,-9.7,0,-5,.1,12,3); add(.02,4,0,9.7,2,12,.1); add(.05,0,-6.8,0,20,.1,20);
  const p=new T3.PMREMGenerator(renderer), t=p.fromScene(s,.02).texture;p.dispose();return t;
}
function makeRenderer(canvas,alpha){
  const r=new T3.WebGLRenderer({canvas,antialias:true,alpha});
  r.toneMapping=T3.ACESFilmicToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T3.PCFSoftShadowMap;
  r.setPixelRatio(Math.min(devicePixelRatio||1,1.75));return r;
}
const ease=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*t*(t*(6*t-15)+10)};

// The products in the entrance aisle: jars, bottles, tins, bags and boxes in soft colours, each with a real logo on its label.
function Goods(world,glyph){
  const SOFT=[[0xeba58a,0x9a4f38],[0xb3c79a,0x5a6f40],[0xf0c766,0x9c6f22],[0x9cc4d6,0x3f6c80],[0xc3aee0,0x6b5490],[0xeba6b4,0x96485c],[0xe2c39a,0x80582f]];
  const lathe=p=>new T3.LatheGeometry(p.map(q=>new T3.Vector2(...q)),32), cyl=(r,h,y,x=0)=>new T3.CylinderGeometry(r,r,h,28).translate(x,y,0);
  const block=(d,h,w,r)=>{const q=new T3.Shape(),x=d/2-r,z=w/2-r;q.absarc(x,z,r,0,Math.PI/2);q.absarc(-x,z,r,Math.PI/2,Math.PI);q.absarc(-x,-z,r,Math.PI,Math.PI*1.5);q.absarc(x,-z,r,Math.PI*1.5,Math.PI*2);return new T3.ExtrudeGeometry(q,{depth:h,bevelEnabled:false,curveSegments:6}).rotateX(-Math.PI/2)};
  const round=(r,h,y)=>new T3.CylinderGeometry(r+.002,r+.002,h,20,1,true,Math.PI/2-h/r/2,h/r).translate(0,y,0), flat=(x,h,y)=>new T3.PlaneGeometry(h,h).rotateY(Math.PI/2).translate(x,y,0);
  const bag=block(.2,.42,.29,.045);{const p=bag.attributes.position;for(let i=0;i<p.count;i++){const k=p.getY(i)/.42;p.setX(i,p.getX(i)*(1-.72*k*k));}bag.computeVertexNormals()}
  const lean=flat(0,.19,0).rotateZ(.13).translate(.0965,.17,0);
  // width on the shelf, body, trim, label
  const KIND=[
    [.31,[lathe([[0,0],[.13,0],[.148,.012],[.153,.035],[.153,.27],[.145,.305],[.118,.33],[.112,.345],[0,.345]])],[cyl(.124,.07,.375)],round(.153,.2,.155)],
    [.25,[lathe([[0,0],[.105,0],[.118,.01],[.122,.03],[.122,.29],[.112,.33],[.08,.355],[.04,.365],[0,.365]])],[cyl(.042,.045,.385),cyl(.013,.06,.435),new T3.BoxGeometry(.12,.026,.034).translate(.035,.47,0)],round(.122,.18,.165)],
    [.35,[cyl(.168,.23,.115)],[cyl(.174,.055,.255)],round(.168,.185,.118)],
    [.32,[bag],[new T3.BoxGeometry(.07,.035,.3).translate(0,.415,0)],lean],
    [.31,[block(.26,.36,.28,.018)],[block(.275,.075,.295,.018).translate(0,.355,0)],flat(.1315,.21,.175)]];
  // Every label on one sheet: the logo on its brand colour, the name underneath
  const C=13,RW=Math.ceil(TOOLS.length/C),P=160;
  const sheet=canvasTex(C*P,RW*P,g=>TOOLS.forEach((t,n)=>{
    const x=n%C*P,y=(n/C|0)*P,q=glyph(t);g.fillStyle='#fffaf0';g.fillRect(x,y,P,P);g.fillStyle=t.color;g.fillRect(x+7,y+7,P-14,106);
    g.textAlign='center';g.textBaseline='middle';
    if(q.img){const k=Math.min(118/q.img.naturalWidth,78/q.img.naturalHeight),w=q.img.naturalWidth*k,h=q.img.naturalHeight*k;g.drawImage(q.img,x+(P-w)/2,y+60-h/2,w,h)}
    else{g.fillStyle=inkOn(t.color);g.font='600 74px Geist, Helvetica, Arial, sans-serif';g.fillText(q.ch,x+P/2,y+64)}
    g.fillStyle='#33261c';g.font='600 25px Geist, Helvetica, Arial, sans-serif';g.fillText(t.name,x+P/2,y+136,P-16);
  }));
  const paper=std(0xffffff,.75,0,{map:sheet,envMapIntensity:.35});
  paper.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 tile;').replace('#include <uv_vertex>',`#include <uv_vertex>\nvMapUv=(uv+tile)/vec2(${C}.,${RW}.);`)};
  const skin=std(0xffffff,.42,0,{envMapIntensity:.45}), cap=std(0xffffff,.5,0,{envMapIntensity:.4});
  const shade=new T3.MeshBasicMaterial({transparent:true,depthWrite:false,map:canvasTex(64,64,(g,w)=>{const q=g.createRadialGradient(w/2,w/2,8,w/2,w/2,w/2);q.addColorStop(0,'rgba(60,40,25,.5)');q.addColorStop(1,'rgba(60,40,25,0)');g.fillStyle=q;g.fillRect(0,0,w,w)})});
  const put=KIND.map(()=>[]);
  return {
    fill(s,y){
      let last=-1;
      for(let z=-3.29;z>-21.4;){
        let n;do n=Math.random()*TOOLS.length|0;while(n%5===last);last=n%5;
        let w=KIND[last][0]+.025;
        for(let c=1+(Math.random()*3|0);c;c--){
          const post=-3.25-Math.floor((-3.25-z)/2.64+1)*2.64;if(z-w<post+.02){if(z-.275<post+.02){z=post-.03;break}n=1+5*(Math.random()*30|0);last=1;w=.275;c=1} // a slim bottle fills the end of a section
          put[last].push({x:s*(2.55+Math.random()*.02),y,z:z-w/2,r:(s>0?Math.PI:0)+s*(last>2?.1:.36)+(Math.random()-.5)*.14,n});z-=w;
        }
        z-=.03+Math.random()*.04;
      }
    },
    done(){
      const M=new T3.Matrix4(),Q=new T3.Quaternion(),up=new T3.Vector3(0,1,0),one=new T3.Vector3(1,1,1),K=new T3.Color();
      KIND.forEach(([w,body,trim,label],k)=>{
        const L=put[k],add=(geo,mat,tint,lift=0)=>{const m=new T3.InstancedMesh(geo,mat,L.length);L.forEach((p,i)=>{m.setMatrixAt(i,M.compose(new T3.Vector3(p.x,p.y+lift,p.z),Q.setFromAxisAngle(up,p.r),one));if(tint!=null)m.setColorAt(i,K.setHex(SOFT[p.n%7][tint]))});m.frustumCulled=false;m.receiveShadow=true;world.add(m)};
        body.forEach(b=>add(b,skin,0));trim.forEach(b=>add(b,cap,1));
        label.setAttribute('tile',new T3.InstancedBufferAttribute(new Float32Array(L.flatMap(p=>[p.n%C,RW-1-(p.n/C|0)])),2));add(label,paper);
        add(new T3.PlaneGeometry(w*1.35,w*1.35).rotateX(-Math.PI/2),shade,null,.002);
      });
    }
  };
}

function DoorScene(canvas,glyph){
  const R=makeRenderer(canvas,false), scene=new T3.Scene(), cam=new T3.PerspectiveCamera(46,1,.05,60);
  scene.background=new T3.Color(0x050607);scene.environment=studio(R,.35);
  const world=new T3.Group();scene.add(world);
  const geo=new T3.BoxGeometry(1,1,1);
  const box=(p,m,x,y,z,w,h,d,cast)=>{const b=new T3.Mesh(geo,m);b.position.set(x,y,z);b.scale.set(w,h,d);b.castShadow=!!cast;b.receiveShadow=true;p.add(b);return b};

  // Brushed grain, used on every dark metal part
  const grain=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#999';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const v=120+Math.random()*90|0;g.fillStyle=`rgba(${v},${v},${v},.22)`;g.fillRect(Math.random()*w,Math.random()*h,1,20+Math.random()*120)}});
  grain.wrapS=grain.wrapT=T3.RepeatWrapping;grain.colorSpace=T3.NoColorSpace;
  const panel=std(0x24272b,.62,.75,{roughnessMap:grain}), frame=std(0x0d0e10,.42,.85,{roughnessMap:grain});
  const steel=std(0xd9dcdf,.2,1), white=std(0xf3f4f5,.5), wall=std(0xeceeef,.8), glow=new T3.MeshBasicMaterial({color:0xffffff,toneMapped:false});
  const glass=new T3.MeshStandardMaterial({color:0xbfd3d6,roughness:.03,metalness:.1,transparent:true,opacity:.13,envMapIntensity:1.8,depthWrite:false});

  // Facade: cladding panels with real gaps between them
  for(const s of [-1,1]) for(let i=0;i<5;i++) for(let j=0;j<4;j++) box(world,panel,s*(2.02+i*1.27),.68+j*1.37,0,1.25,1.35,.22,true);
  for(let i=-1;i<2;i++) box(world,panel,i*.93,4.79,0,.915,1.35,.22,true);
  box(world,panel,0,3.44,0,2.77,1.31,.22,true);
  for(const s of [-1,1]) box(world,frame,s*1.3,1.4,.02,.18,2.8,.34,true);
  box(world,frame,0,2.76,.02,2.78,.12,.34,true);
  box(world,steel,0,.012,.02,2.5,.024,.36);
  const sign=new T3.Mesh(new T3.PlaneGeometry(2.5,.5),new T3.MeshBasicMaterial({transparent:true,map:canvasTex(1280,256,(g,w,h)=>{g.font='600 168px Geist, Helvetica, Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.shadowColor='rgba(255,255,255,.75)';g.shadowBlur=26;g.fillText('Stack Market',w/2,h/2)})}));
  sign.position.set(0,3.36,.13);world.add(sign);

  // The two door leaves, hinged at the outside edges
  const leaves=[];
  const makeLeaf=s=>{ // s=-1 left, 1 right; the leaf grows from its hinge toward the middle
    const L=new T3.Group(), W=1.195, H=2.68, d=-s;L.position.set(s*1.205,.02,0);
    const at=(m,x,y,z,w,h,dp)=>box(L,m,d*x,y,z,w,h,dp,true);
    at(frame,.055,H/2,0,.11,H,.055);at(frame,W-.05,H/2,0,.1,H,.055);
    at(frame,W/2,H-.06,0,W,.12,.055);at(frame,W/2,.14,0,W,.28,.055);
    at(steel,W/2,.14,.03,W-.12,.2,.004);
    const pane=box(L,glass,d*W/2,1.42,0,W-.2,2.3,.014);pane.receiveShadow=false;
    for(const e of [-1,1]) at(frame,.112,1.42,e*.018,.012,2.3,.018),at(frame,W-.106,1.42,e*.018,.012,2.3,.018);
    // Frosted safety strip
    const f=new T3.Mesh(new T3.PlaneGeometry(W-.22,.17),new T3.MeshBasicMaterial({transparent:true,opacity:.75,side:T3.DoubleSide,depthWrite:false,map:canvasTex(1024,180,(g,w,h)=>{g.fillStyle='#fff';for(let y=0;y<7;y++)for(let x=0;x<42;x++){g.beginPath();g.arc(12+x*24.4,16+y*24.6,3+y*1.1,0,7);g.fill()}})}));
    f.position.set(d*W/2,1.5,.012);L.add(f);
    // Long pull handles, both sides of the glass
    for(const e of [-1,1]){
      const bar=new T3.Mesh(new T3.CylinderGeometry(.018,.018,1.45,24),steel);bar.position.set(d*(W-.05),1.3,e*.1);bar.castShadow=true;L.add(bar);
      for(const y of [.78,1.82]){const p=new T3.Mesh(new T3.CylinderGeometry(.011,.011,.08,16),steel);p.rotation.x=Math.PI/2;p.position.set(d*(W-.05),y,e*.06);L.add(p)}
    }
    const lock=new T3.Mesh(new T3.CylinderGeometry(.024,.024,.07,24),steel);lock.rotation.x=Math.PI/2;lock.position.set(d*(W-.05),.42,0);L.add(lock);
    L.userData.side=s;L.name='leaf';return L;
  };
  world.add(makeLeaf(-1),makeLeaf(1));

  // Inside: a bright aisle of software, packaged like things for the home
  box(world,std(0xf2f3f4,.9,0,{emissive:0xffffff,emissiveIntensity:.3}),0,4.1,-12,11,.1,24);box(world,wall,0,2,-24,11,4.2,.1);
  for(const s of [-1,1]) box(world,wall,s*5.4,2,-12,.1,4.2,24);
  for(const x of [-1.15,1.15]) for(let i=0;i<5;i++) box(world,glow,x,4.03,-2.6-i*4.4,.22,.03,3.7);
  const goods=Goods(world,glyph);
  for(const s of [-1,1]){
    box(world,white,s*3.12,1.35,-12.5,.06,2.7,18.6);box(world,white,s*2.72,.08,-12.5,.8,.16,18.6);
    for(let k=0;k<4;k++){
      const y=.2+k*.64;box(world,white,s*2.72,y,-12.5,.78,.035,18.6,true);
      box(world,steel,s*2.325,y,-12.5,.012,.055,18.6);box(world,glow,s*2.36,y-.024,-12.5,.02,.008,18.6);
      goods.fill(s,y+.018);
    }
    for(let i=0;i<8;i++) box(world,white,s*2.72,1.35,-3.25-i*2.64,.8,2.7,.025);
  }
  goods.done();

  // A mirrored copy under a part-clear floor gives a true polished reflection
  const mirror=world.clone();mirror.scale.y=-1;mirror.traverse(o=>{o.castShadow=false;o.receiveShadow=false});scene.add(mirror);
  for(const w of [world,mirror]) w.traverse(o=>{if(o.name==='leaf')leaves.push(o)});
  const stone=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8b8b8b';g.fillRect(0,0,w,h);for(let i=0;i<16000;i++){const v=90+Math.random()*110|0;g.fillStyle=`rgba(${v},${v},${v},.35)`;g.fillRect(Math.random()*w,Math.random()*h,1.6,1.6)}});
  stone.wrapS=stone.wrapT=T3.RepeatWrapping;stone.repeat.set(9,6);
  const floor=(z,d,m)=>{const f=new T3.Mesh(new T3.PlaneGeometry(26,d),m);f.rotation.x=-Math.PI/2;f.position.set(0,0,z);f.receiveShadow=true;scene.add(f)};
  floor(6,12,std(0x50545a,.55,.1,{map:stone,transparent:true,opacity:.88}));
  floor(-12,24,std(0xe4e6e8,.3,0,{transparent:true,opacity:.8}));

  scene.add(new T3.HemisphereLight(0xffffff,0x9aa0a6,.55));
  for(const z of [-3,-9,-16]){const p=new T3.PointLight(0xffffff,26,16,1.6);p.position.set(0,3.6,z);scene.add(p)}
  const spill=new T3.SpotLight(0xf4f8ff,260,22,.62,.5,1.7);spill.position.set(0,3.5,-5.5);spill.target.position.set(0,-.3,3.6);
  spill.castShadow=true;spill.shadow.mapSize.set(2048,2048);spill.shadow.bias=-.0004;spill.shadow.radius=5;spill.shadow.camera.near=1;scene.add(spill,spill.target);
  for(const s of [-1,1]){const l=new T3.SpotLight(0xffffff,46,9,.5,.9,1.6);l.position.set(s*2.5,5.6,1.5);l.target.position.set(s*2.1,0,.1);scene.add(l,l.target)}

  const pose=t=>{
    const o=ease(.8,3.1,t)*1.66;for(const l of leaves) l.rotation.y=-l.userData.side*o;
    const tall=cam.aspect<.8?2.6:0, k=ease(1.2,5,t), z=(6.3+tall)*(1-k)-3.1*k-Math.min(t,1.6)*.12*(1-k);
    cam.position.set(0,1.62,z);cam.lookAt(0,1.62-.05*k+.18*(1-k),z-6);
    R.toneMappingExposure=.95+.2*k;
  };
  const size=(w,h)=>{R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  return {
    length:5.2,size,
    seek(t){pose(t);R.render(scene,cam)},
    still(w,h){size(w,h);pose(5.2);R.render(scene,cam);return canvas.toDataURL('image/jpeg',.88)},
    end(){R.dispose();R.forceContextLoss()}
  };
}

function BasketScene(canvas,glyph){
  const R=makeRenderer(canvas,true), scene=new T3.Scene(), cam=new T3.PerspectiveCamera(30,1,.1,50);
  scene.environment=studio(R,.8);R.toneMappingExposure=1.1;
  const chrome=std(0xc9cdd1,.13,1), rubber=std(0xff4a1c,.5), all=new T3.Group();scene.add(all);
  const H=.86, LOW=[2.62,1.5], TOP=[3.12,1.94], N=52;
  const loop=(w,d,r,n)=>{const s=new T3.Shape(),x=w/2,y=d/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-Math.PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,Math.PI/2);s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,Math.PI/2,Math.PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5);return s.getSpacedPoints(n).slice(0,n)};
  const mix=(a,b,k)=>a+(b-a)*k, ring=(k,n)=>loop(mix(LOW[0],TOP[0],k),mix(LOW[1],TOP[1],k),.24,n).map(p=>new T3.Vector3(p.x,.06+k*H,p.y));
  const tube=(pts,r,closed,m=chrome)=>{const t=new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts,closed,'catmullrom',.35),closed?220:120,r,12,closed),m);t.castShadow=true;t.receiveShadow=true;all.add(t);return t};
  tube(ring(1,120),.036,true);tube(ring(.93,120),.017,true);tube(ring(0,120),.026,true);
  for(const k of [.24,.48,.72]) tube(ring(k,120),.0125,true);
  const wires=[],lo=ring(0,N),hi=ring(1,N);lo.forEach((p,i)=>wires.push([p,hi[i]]));
  for(let x=-1.2;x<1.21;x+=.16) wires.push([new T3.Vector3(x,.05,-.74),new T3.Vector3(x,.05,.74)]);
  for(let z=-.6;z<.61;z+=.2) wires.push([new T3.Vector3(-1.3,.035,z),new T3.Vector3(1.3,.035,z)]);
  const mesh=new T3.InstancedMesh(new T3.CylinderGeometry(1,1,1,10),chrome,wires.length),M=new T3.Matrix4(),up=new T3.Vector3(0,1,0);
  wires.forEach(([a,b],i)=>{const d=b.clone().sub(a),l=d.length();mesh.setMatrixAt(i,M.compose(a.clone().add(b).multiplyScalar(.5),new T3.Quaternion().setFromUnitVectors(up,d.normalize()),new T3.Vector3(.0125,l,.0125)))});
  mesh.castShadow=mesh.receiveShadow=true;all.add(mesh);
  // Two carrying handles with rubber grips: one raised, one folded onto the rim
  for(const lean of [-.58,1.5]){
    const g=new T3.Group();g.position.y=.06+H+.02;g.rotation.x=lean;const w=TOP[0]/2+.03,h=lean>0?.94:1.5,P=(x,y)=>new T3.Vector3(x,y,0);
    g.add(tube([P(-w,0),P(-w,h*.45),P(-w+.06,h*.75),P(-w+.3,h*.97),P(-w+.6,h),P(0,h),P(w-.6,h),P(w-.3,h*.97),P(w-.06,h*.75),P(w,h*.45),P(w,0)],.024,false));
    const grip=new T3.Mesh(new T3.CapsuleGeometry(.058,1.05,8,24),rubber);grip.rotation.z=Math.PI/2;grip.position.y=h;grip.castShadow=true;g.add(grip);
    for(const s of [-1,1]){const k=new T3.Mesh(new T3.SphereGeometry(.05,20,14),chrome);k.position.x=s*w;g.add(k)}
    all.add(g);
  }
  const ground=new T3.Mesh(new T3.PlaneGeometry(30,30),new T3.ShadowMaterial({opacity:.2}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
  const soft=new T3.Mesh(new T3.PlaneGeometry(4.4,3.1),new T3.MeshBasicMaterial({transparent:true,depthWrite:false,map:canvasTex(256,256,(g,w)=>{const q=g.createRadialGradient(w/2,w/2,10,w/2,w/2,w/2);q.addColorStop(0,'rgba(10,12,16,.42)');q.addColorStop(.45,'rgba(10,12,16,.24)');q.addColorStop(.75,'rgba(10,12,16,.06)');q.addColorStop(1,'rgba(10,12,16,0)');g.fillStyle=q;g.fillRect(0,0,w,w)})}));
  soft.rotation.x=-Math.PI/2;soft.position.y=.004;scene.add(soft);
  const key=new T3.DirectionalLight(0xffffff,2.3);key.position.set(-3.2,6.5,3.6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=7;key.shadow.bias=-.0005;key.shadow.normalBias=.012;
  Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:16});scene.add(key);

  // Six places to stand a box: three at the front, three behind
  const SLOTS=[[-.82,.36,.05],[0,.38,-.04],[.82,.35,.03],[-.8,-.36,-.04],[.03,-.37,.05],[.83,-.35,-.05]], W=.72,BH=1.5,D=.4;
  const items=new Map(), boxGeo=new T3.BoxGeometry(W,BH,D);
  const face=(t,g,w,h)=>{
    const ink=inkOn(t.color);g.fillStyle=t.color;g.fillRect(0,0,w,h);g.fillStyle=ink;g.textAlign='center';
    const q=glyph(t),wide=q.img&&q.img.naturalWidth>q.img.naturalHeight*2;if(q.img){const k=Math.min((wide?420:300)/q.img.naturalWidth,230/q.img.naturalHeight),a=q.img.naturalWidth*k,b=q.img.naturalHeight*k;g.drawImage(q.img,(w-a)/2,h*(wide?.24:.17)-b/2,a,b)}
    g.font='600 290px Geist, Helvetica, Arial, sans-serif';g.textBaseline='middle';if(!q.img)g.fillText(q.ch,w/2,h*.17);
    g.textBaseline='alphabetic';let s=92;const words=t.name.length>12&&t.name.includes(' ')?[t.name.slice(0,t.name.lastIndexOf(' ')),t.name.slice(t.name.lastIndexOf(' ')+1)]:[t.name];
    do g.font=`600 ${s--}px Geist, Helvetica, Arial, sans-serif`;while(Math.max(...words.map(x=>g.measureText(x).width))>w-70);
    if(!wide)words.forEach((x,i)=>g.fillText(x,w/2,h*.36+i*s*1.02));
    g.globalAlpha=.14;g.fillRect(0,h*.84,w,h*.16);g.globalAlpha=1;g.font='500 36px Geist, Helvetica, Arial, sans-serif';g.fillText(t.jobs[0],w/2,h*.935,w-50);
  };
  const flat={toneMapped:false,envMapIntensity:.38};
  const build=t=>{
    const front=std(0xffffff,.45,0,{...flat,map:canvasTex(512,1066,(g,w,h)=>face(t,g,w,h))}), side=std(new T3.Color(t.color).multiplyScalar(.72),.45,0,flat), lid=std(new T3.Color(t.color).lerp(new T3.Color(1,1,1),.12),.45,0,flat);
    const m=new T3.Mesh(boxGeo,[side,side,lid,side,front,front]);m.castShadow=m.receiveShadow=true;return m;
  };
  let seen=false,raf=0,last=0,tx=0,ty=0,want=[];
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frame=now=>{
    raf=0;const dt=Math.min(.033,(now-last)/1000||.016);last=now;let busy=false;
    for(const it of items.values()){
      if(it.wait>0){it.wait-=dt;busy=true;it.m.visible=false;continue}
      it.m.visible=true;
      if(it.out){it.v+=dt*9;it.m.position.y+=it.v*dt;it.m.rotation.z+=dt*.8;busy=true;if(it.m.position.y>4.5){all.remove(it.m);it.m.material.forEach(x=>{x.map?.dispose();x.dispose()});items.delete(it.id)}continue}
      if(it.rest) continue;busy=true;
      it.v-=dt*13;it.m.position.y+=it.v*dt;const floor=it.base;
      if(it.m.position.y<floor){it.m.position.y=floor;it.v=-it.v*.3;if(it.v<.35){it.rest=true;it.m.rotation.set(0,it.r,0)}}
      const k=Math.max(0,it.m.position.y-floor);it.m.rotation.set(k*it.r*1.4,it.r+k*.25,k*it.r*2);
    }
    const dy=tx*.24-all.rotation.y,dx=ty-all.rotation.x;all.rotation.y+=dy*.08;all.rotation.x+=dx*.08;if(Math.abs(dy)+Math.abs(dx)>.0008)busy=true;
    R.render(scene,cam);if(busy&&seen)kick();
  };
  const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
  const sync=()=>{
    if(!seen) return;let n=0;
    for(const it of items.values()) if(!want.includes(it.id)&&!it.out){it.out=true;it.rest=false;it.v=1}
    for(const id of want){
      if(items.has(id)&&!items.get(id).out) continue;
      if(items.has(id)){all.remove(items.get(id).m);items.delete(id)}
      const used=[...items.values()].filter(i=>!i.out).map(i=>i.slot), slot=SLOTS.findIndex((_,i)=>!used.includes(i));if(slot<0)continue;
      const m=build(TOOLS.find(t=>t.id===id)),[x,z,r]=SLOTS[slot];const base=.075+BH/2+(slot>2?.52:0);m.position.set(x,calm?base:3.8,z);m.rotation.y=r;m.visible=false;all.add(m);
      items.set(id,{id,m,slot,r,base,v:-1,wait:calm?0:n++*.16,rest:calm});
    }
    kick();
  };
  const fit=()=>{
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;
    const t=Math.tan(Math.PI/12),d=Math.max(1.95/t,1.95/(t*cam.aspect));cam.position.set(0,1.2+d*.36,d*.93);cam.lookAt(0,1.2,0);cam.updateProjectionMatrix();kick();
  };
  const ro=new ResizeObserver(fit);ro.observe(canvas);fit();
  const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)sync()},{threshold:.25});io.observe(canvas);
  canvas.addEventListener('pointermove',e=>{if(calm)return;const b=canvas.getBoundingClientRect();tx=(e.clientX-b.left)/b.width*2-1;ty=((e.clientY-b.top)/b.height-.5)*.09;kick()});
  canvas.addEventListener('pointerleave',()=>{tx=ty=0;kick()});
  return {set(ids){want=[...ids];sync()},repaint(){for(const it of items.values()){all.remove(it.m)}items.clear();sync()}};
}

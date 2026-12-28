var bp=Object.defineProperty;var Sp=(i,t)=>{for(var e in t)bp(i,e,{get:t[e],enumerable:!0})};var la={};Sp(la,{C:()=>q,FONT:()=>tu,ICONS:()=>Ln,METRICS:()=>Tp,RAMP_GLSL:()=>Ji,ease:()=>Ge,font:()=>Be,ramp:()=>Qe,rampRGB:()=>ms,rgb:()=>qe,rgba:()=>ge});var q={paper:"#f6f5f1",ink:"#1b1d21",soft:"#6d7076",faint:"#b4b3ac",line:"#dcdad2",calm:"#cfd6dc",amber:"#f2a33a",red:"#e0322b",rigid:"#2f6fed",object:"#11a08a",robot:"#55636f",source:"#7a5af8"},nr=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),ps=[nr(q.calm),nr(q.amber),nr(q.red)],Zi=new Uint8ClampedArray(256*3);for(let i=0;i<256;i++){let t=i/255*2,e=Math.min(1,Math.floor(t)),n=t-e;for(let s=0;s<3;s++)Zi[i*3+s]=ps[e][s]+(ps[e+1][s]-ps[e][s])*n}var wp=Array.from({length:256},(i,t)=>`rgb(${Zi[t*3]},${Zi[t*3+1]},${Zi[t*3+2]})`),Qh=i=>Math.max(0,Math.min(255,Math.round((i||0)*255))),Qe=i=>wp[Qh(i)],ms=i=>{let t=Qh(i)*3;return[Zi[t]/255,Zi[t+1]/255,Zi[t+2]/255]},qe=i=>nr(i).map(t=>t/255),ge=(i,t)=>`rgba(${nr(i).join(",")},${t})`,Ji=`vec3 ramp(float v){ v=clamp(v,0.,1.)*2.;
  const vec3 a=vec3(${ps[0].map(i=>(i/255).toFixed(4))}), b=vec3(${ps[1].map(i=>(i/255).toFixed(4))}), c=vec3(${ps[2].map(i=>(i/255).toFixed(4))});
  return v<1.?mix(a,b,v):mix(b,c,v-1.); }`,tu=getComputedStyle(document.documentElement).getPropertyValue("--face").trim()||"Georgia, serif",Be=(i,t="")=>`${t} ${i}px ${tu}`.trim(),Ge={out:i=>1-(1-i)**3,inOut:i=>i<.5?4*i**3:1-(-2*i+2)**3/2},$i=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,Ln={robot:$i('<path d="M4 20.5h6M7 20.5v-6"/><circle cx="7" cy="12.4" r="2"/><path d="m8.5 11 5.6-4.7"/><circle cx="15.7" cy="5" r="2"/><path d="m16.6 6.8 1.9 4.4M16 14.5l.4-2.4 2.2-.9 2 1.3-.1 2.4"/>'),object:$i('<path d="M4 7.6 12 3.5l8 4.1v8.6l-8 4.3-8-4.3z"/><path d="M4 7.6c3.2.2 5.3 2 8 4.2 2.4-2.6 4.8-3.6 8-4.2M12 11.8c-1.6 3.2 1.2 5.200 0 8.700"/>'),contact:$i('<circle cx="5.500" cy="12" r="2.700"/><circle cx="18.500" cy="12" r="2.700"/><path d="M8.800 12h1.400M13.800 12h1.400M12 6.500v2M12 15.500v2"/>'),solidity:$i('<rect x="3.500" y="3.500" width="11.500" height="11.500" rx="1"/><rect x="9" y="9" width="11.500" height="11.500" rx="1"/><path d="M9 9h6v6H9z" fill="currentColor" stroke="none"/>'),persistence:$i('<rect x="3" y="7" width="10" height="10" rx="1" stroke-dasharray="1.900 2.400"/><path d="M11 7h9a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9"/><path d="M11 7v10"/>'),play:$i('<path d="M8 5.200v13.600L18.800 12z" fill="currentColor"/>'),pause:$i('<path d="M8.500 5.500v13M15.500 5.500v13" stroke-width="2.600"/>')},Tp=[{id:"contact",label:"Contact"},{id:"persistence",label:"Persistence"},{id:"solidity",label:"Solidity"},{id:"robot",label:"Robot"},{id:"object",label:"Object"}];var eu=document.head.appendChild(Object.assign(document.createElement("link"),{rel:"stylesheet",href:new URL("../css/contact.css?v=fb11a305",import.meta.url).href})),Ep=new Promise(i=>{eu.onload=eu.onerror=i}),Ce=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),on=(i,t,e)=>i+(t-i)*e,Ti=(i,t,e)=>{let n=Ce((e-i)/(t-i));return n*n*(3-2*n)},Ei=i=>i.length?(i.sort((t,e)=>t-e),i[i.length>>1]):NaN,bn=i=>i!=null&&Number.isFinite(i),nu=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]),gs=16,Ap=14,Ki=.1;function iu(i){let t=i.contact;if(t.sig)return t.sig;let{N:e}=i,{no:n,nt:s,tracks:r,vis:a}=t,o=n+s,l=Math.hypot(i.width,i.height),c=t.thr||.02,h=new Float32Array(e*2),f=new Float32Array(e),u=[],d=[],m=new Float32Array(e),g=(w,I,C,E)=>{u.length=d.length=0;for(let A=C;A<E;A++)if(a[w*o+A]&&a[I*o+A]){let N=(w*o+A)*2,O=(I*o+A)*2,B=r[O]-r[N],H=r[O+1]-r[N+1];B===B&&H===H&&(u.push(B),d.push(H))}return u.length<4?null:[Ei(u),Ei(d)]};for(let w=1;w<e;w++){let I=s&&g(w-1,w,n,o)||[0,0];h[w*2]=h[w*2-2]+I[0],h[w*2+1]=h[w*2-1]+I[1],u.length=0;for(let C=0;C<n;C++)if(a[(w-1)*o+C]&&a[w*o+C]){let E=((w-1)*o+C)*2,A=(w*o+C)*2,N=Math.hypot(r[A]-r[E]-I[0],r[A+1]-r[E+1]-I[1]);N===N&&u.push(N)}f[w]=u.length<4?NaN:Ei(u)/l,u.length=0;for(let C=n;C<o;C++)if(a[(w-1)*o+C]&&a[w*o+C]){let E=((w-1)*o+C)*2,A=(w*o+C)*2,N=Math.hypot(r[A]-r[E]-I[0],r[A+1]-r[E+1]-I[1]);N===N&&u.push(N)}m[w]=u.length<4?0:Ei(u)/l}let x=Array.from({length:e},(w,I)=>{let C=0,E=0;for(let A=-1;A<=1;A++){let N=f[I+A];if(N===N&&N!==void 0){let O=A?1:2;C+=N*O,E+=O}}return E?Math.max(0,C/E-6e-4-2.5*Math.max(m[I-1]||0,m[I],m[I+1]||0)):null}),p=Math.max(.004,...x.filter(bn)),y=w=>bn(t.dist?.[w])?t.touch?.[w]?0:t.far?.[w]?1:Ti(c*.9,c*2.2,t.dist[w]):null,M=x.map((w,I)=>{let C=y(I);return w==null||C==null?null:Ce(w/p*1.15)**.7*C}),S=bn(t.event)?t.event:null,T=S!=null&&bn(t.dist?.[S])&&!t.touch?.[S],b=-1;if(t.touch){for(let w=1;w<e;w++)if(t.touch[w]&&!t.touch[w-1]){b=w;break}}let v=S;if(T)for(let w=S,I=0;w<e&&!t.touch?.[w]&&bn(t.dist[w])&&t.who?.[w]===t.who?.[S]&&(I=M[w]>.06?0:I+1,!(I>5));w++)I||(v=w);let _=t.gap||t.dist.map(w=>bn(w)?w/.1:null),R=M;return t.sig={drift:h,speed:x,top:p,viol:M,tone:R,open:y,ev:S,bad:T,last:v,first:b,diag:l,thr:c,M:o,gap:_,far:Ce(Math.max(..._.filter(bn)),.6,3)}}function ca(i,t,e){if(!e)return null;let n=i.cam.c2w[t],{fx:s,fy:r,cx:a,cy:o}=i.cam,l=e[0]-n[12],c=e[1]-n[13],h=e[2]-n[14],f=-(n[8]*l+n[9]*c+n[10]*h);return f>0?i.gridToPx(a+(n[0]*l+n[1]*c+n[2]*h)/f*s,o-(n[4]*l+n[5]*c+n[6]*h)/f*r):null}function Rp(i,t){let e=t.names?.length||1,n=Array.from({length:e},()=>({2:0,4:0})),s=t.no+t.nt;for(let r=0;r<i.N;r+=3){let a=t.who?t.who[r]:0;if(a!=null){for(let o=0;o<t.no;o+=3)if(t.vis[r*s+o]){let l=i.labelAt(r,t.tracks[(r*s+o)*2],t.tracks[(r*s+o)*2+1]);(l===2||l===4)&&n[a][l]++}}}return n.map(r=>r[4]>r[2]?4:2)}function Cp(i,t,e,n){let{W:s,H:r,size:a}=i,o=-1,l=0,c=[];for(let _=0;_<i.N;_+=2){if((t.who?t.who[_]:0)!==e)continue;let R=0;for(let w=_*a;w<(_+1)*a;w++)i.label[w]===n&&R++;c.push([R,_])}if(!c.length||(c.sort((_,R)=>_[0]-R[0]),[l,o]=c[Math.floor((c.length-1)*.8)],l<6))return null;let h=s,f=r,u=-1,d=-1,m=(_,R)=>i.label[o*a+R*s+_]===n;for(let _=0;_<r;_++)for(let R=0;R<s;R++)m(R,_)&&(h=Math.min(h,R),u=Math.max(u,R),f=Math.min(f,_),d=Math.max(d,_));let g=u-h+3,x=d-f+3,p=new OffscreenCanvas(g,x),y=p.getContext("2d"),M=y.createImageData(g,x);for(let _=0;_<x;_++)for(let R=0;R<g;R++){let w=R+h-1,I=_+f-1;M.data[(_*g+R)*4+3]=w>=0&&I>=0&&w<s&&I<r&&m(w,I)?255:0}y.putImageData(M,0,0);let S=96/Math.max(g,x),T=x>g*1.25,b=new OffscreenCanvas(Math.ceil((T?x:g)*S),Math.ceil((T?g:x)*S)),v=b.getContext("2d");return v.imageSmoothingQuality="high",T&&(v.translate(b.width,0),v.rotate(Math.PI/2)),v.drawImage(p,0,0,Math.ceil(g*S),Math.ceil(x*S)),{mask:b,w:b.width/96,h:b.height/96,css:{}}}var Pp=(i,t)=>{if(i.css[t])return i.css[t];let e=new OffscreenCanvas(i.mask.width,i.mask.height),n=e.getContext("2d");return n.drawImage(i.mask,0,0),n.globalCompositeOperation="source-in",n.fillStyle=t,n.fillRect(0,0,e.width,e.height),Object.keys(i.css).length>24&&(i.css={}),i.css[t]=e};function Ip(i,t){let{N:e}=i,{no:n,nt:s,tracks:r,vis:a}=t,o=n+s,l=new Float32Array(e*o*3).fill(NaN),c=new Float32Array(e),h=[],f=[0,0,0],u=i.cam.static!==!1;for(let d=0;d<o;d++){let m=d<n,g=!1;for(let p=0;p<e;p++){c[p]=NaN;let y=p*o+d;if(!a[y])continue;let[M,S]=i.pxToGrid(r[y*2],r[y*2+1]),T=Math.round(M),b=Math.round(S);h.length=0;for(let v=b-2;v<=b+2;v++)for(let _=T-2;_<=T+2;_++){let R=i.z(p,_,v);if(!R)continue;let w=i.label[p*i.size+v*i.W+_];(m?w===2||w===4:w===0||w===3)&&h.push(R)}h.length&&(c[p]=Ei(h),g=!0)}if(!g)continue;let x=NaN;!m&&u&&(x=Ei(Array.from(c).filter(bn)));for(let p=0;p<e;p++){let y=p*o+d;if(!a[y]&&m)continue;let M=x;if(M!==M){h.length=0;for(let b=0;b<14&&h.length<5;b++)for(let v of b?[p-b,p+b]:[p])v>=0&&v<e&&c[v]===c[v]&&h.push(c[v]);M=Ei(h)}if(M!==M)continue;let[S,T]=i.pxToGrid(r[y*2],r[y*2+1]);i.unproject(p,S,T,M,f),l.set(f,y*3)}}return l}function Lp(i,t,e,n,s){let r=i.cam.c2w[t],{fx:a,fy:o,cx:l,cy:c}=i.cam,h=n.x-e[0],f=n.y-e[1],u=n.z-e[2],d=Math.hypot(h,f,u)||1,m=s*.035;for(let g=0;g<34;g++){let x=m*(g+.5)/d;if(x>.9)return!1;let p=e[0]+h*x-r[12],y=e[1]+f*x-r[13],M=e[2]+u*x-r[14],S=r[0]*p+r[1]*y+r[2]*M,T=r[4]*p+r[5]*y+r[6]*M,b=-(r[8]*p+r[9]*y+r[10]*M);if(b<=0)return!1;let v=Math.round(l+S/b*a),_=Math.round(c-T/b*o);if(v<0||_<0||v>=i.W||_>=i.H)return!1;let R=i.label[t*i.size+_*i.W+v];if(R!==1&&R!==2&&R!==4)continue;let w=i.z(t,v,_);if(w&&b>w-s*.01&&b<w+s*.16)return!0}return!1}var fu=(i,t,e)=>{if(!i.length)return[];let n=[i[0]],s=i.map(()=>1e9);for(;n.length<Math.min(e,i.length);){let r=t(n[n.length-1]),a=0;if(i.forEach((o,l)=>{let c=t(o);s[l]=Math.min(s[l],Math.hypot(...c.map((h,f)=>h-r[f]))),s[l]>s[a]&&(a=l)}),!(s[a]>0))break;n.push(i[a])}return n};function Np(i,t,e){let n=i.no+i.nt,s=i.tracks,r=new Set,a=i.names?.length||1;for(let o=0;o<a;o++){let l=[];for(let u=0;u<t;u++)(i.who?i.who[u]:0)===o&&l.push(u);if(!l.length)continue;let c=Array.from({length:i.no},(u,d)=>[l.reduce((m,g)=>m+i.vis[g*n+d],0),d]).filter(u=>u[0]).sort((u,d)=>d[0]-u[0]);if(!c.length)continue;let h=c.filter(u=>u[0]>=c[0][0]*.6).map(u=>u[1]),f=l[0];for(let u of l)if(h.filter(d=>i.vis[u*n+d]).length>h.length*.6){f=u;break}for(let u of fu(h,d=>[s[(f*n+d)*2],s[(f*n+d)*2+1]],e))r.add(u);for(let u of l){let d=0;for(let m of r)d+=i.vis[u*n+m];if(d<8)for(let m=0;m<i.no&&d<12;m++)i.vis[u*n+m]&&!r.has(m)&&(r.add(m),d++)}}return[...r]}function su(i,t,e){let{W:n,H:s,size:r}=i,a=t*r,o=(g,x)=>g>=0&&x>=0&&g<n&&x<s&&i.label[a+x*n+g]===e,l=[],c=i.width/n,h=i.height/s,f=1e9,u=1e9,d=-1,m=-1;for(let g=0;g<s;g++)for(let x=0;x<n;x++)o(x,g)&&(x<f&&(f=x),x>d&&(d=x),g<u&&(u=g),g>m&&(m=g),o(x-1,g)||l.push(x*c,g*h,x*c,(g+1)*h),o(x+1,g)||l.push((x+1)*c,g*h,(x+1)*c,(g+1)*h),o(x,g-1)||l.push(x*c,g*h,(x+1)*c,g*h),o(x,g+1)||l.push(x*c,(g+1)*h,(x+1)*c,(g+1)*h));return d<0?null:{S:l,box:[f*c,u*h,(d+1)*c,(m+1)*h]}}var ru=(i,t,e)=>{let n=Math.min(2,devicePixelRatio||1),s=Math.round(t*n),r=Math.round(e*n);(i.width!==s||i.height!==r)&&(i.width=s,i.height=r);let a=i.getContext("2d");return a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,t,e),a},du={id:"contact",label:"Contact",icon:Ln.contact,whole:!0,view:{lens:1,yaw:-.26,pitch:.2,zoom:.95},legend:[{mark:`<svg viewBox="0 0 34 18"><path d="M5 9h24M11 6v6M17 6v6M23 6v6" stroke="${q.ink}" stroke-width="2"/><circle cx="5" cy="9" r="4" fill="${q.robot}"/><circle cx="29" cy="9" r="4" fill="${q.object}"/></svg>`,label:"gap"},{mark:`<svg viewBox="0 0 34 18"><path d="M5 13Q17 2 29 13" fill="none" stroke="${q.object}" stroke-width="7" opacity=".35" stroke-linecap="round"/><path d="M5 13Q17 2 29 13" fill="none" stroke="${q.object}" stroke-width="3" stroke-linecap="round"/></svg>`,label:"touch"},{mark:`<svg viewBox="0 0 34 18"><path d="M3 13 27 6l1 5z" fill="${q.red}" opacity=".5"/><circle cx="28" cy="8" r="4" fill="${q.red}"/></svg>`,label:"moves untouched"},{mark:`<svg viewBox="0 0 34 18"><ellipse cx="17" cy="14" rx="6" ry="2.500" fill="none" stroke="${q.ink}" stroke-width="1.500"/><path d="M17 14V6" stroke="${q.ink}" stroke-width="1.500"/><circle cx="17" cy="5" r="2.600" fill="${q.ink}"/></svg>`,label:"table"},{mark:`<svg viewBox="0 0 34 18"><rect x="8" y="3" width="18" height="12" rx="4" fill="${q.source}" fill-opacity=".2" stroke="${q.source}" stroke-width="1.5"/></svg>`,label:"start"}],curve(i){let t=iu(i);if(t.bad)return{values:t.viol,events:[{frame:t.ev,kind:"ghost",label:"no contact"}]};let e=t.first>=0,n=e?t.first:t.ev;return{values:t.viol,events:n==null?[]:[{frame:n,kind:e?"touch":"move",label:e?"touch":"moves",color:q.object}]}},async mount(i){if(await Ep,!i.alive)return;let{stage:t,panel:e,data:n,case:s,timeline:r}=i,a=i.s={sig:iu(s),dots:Np(n,s.N,22),W:null,a:null,b:null,park:{},strobe:[]};if(t.style.set([0,3],{dim:.3},500),a.start=a.sig.ev!=null?Math.max(0,a.sig.ev-2):0,n.who)for(;a.start<s.N-1&&n.who[a.start]!==n.who[a.sig.ev??a.start];)a.start++;e.classList.add("contact"),e.innerHTML='<canvas class="loupe"></canvas><canvas class="gap"></canvas>',[a.loupe,a.gap]=e.children;let o=c=>{let h=a.gap.getBoundingClientRect();r.seek(Math.round(Ce((c.clientX-h.left-6)/(h.width-12))*(s.N-1)))},l=null;a.gap.onpointerdown=c=>{a.gap.setPointerCapture(c.pointerId),l=[r.t,r.playing],r.pause(),o(c)},a.gap.onpointercancel=()=>{l&&(r.seek(l[0]),l[1]&&r.play()),l=null},a.gap.onpointermove=c=>{c.buttons&&o(c)},t.onPointer(c=>{if(c.type==="move")a.mouse=[c.x,c.y];else if(c.type==="leave"||c.type==="down")a.mouse=null;else return;t.invalidate()})},unmount(i){i.data.shift&&i.stage.cloud&&(i.stage.cloud.geomOk=!1,i.stage.cloud.setFrame(i.frame,null))},prepare(i){let{s:t,case:e,data:n,stage:s}=i,r=t.sig,{M:a}=r,o=e.N;t.W=Ip(e,n),t.c3=n.c3?.map(y=>y&&y.every(Number.isFinite)?[y[0],-y[1],-y[2]]:null)||n.b3,t.tags=Rp(e,n),t.icon=t.tags.map((y,M)=>Cp(e,n,M,y));let l=t.tags[n.who?.[r.ev??0]??0]||2;t.tag=l,s.style.set(l===4?[]:4,{dim:.3},500),t.was=su(e,t.start,l)||su(e,0,l);let c=t.c3[r.ev??Math.max(0,r.first)]||t.c3.find(Boolean),h=s.plateau,f=y=>{for(let M=0;M<o;M++){let S=(M*a+y)*3;if(t.W[S]===t.W[S])return[t.W[S],t.W[S+1],t.W[S+2]]}return null},u=[];for(let y=n.no;y<a;y++){let M=f(y);!M||c&&nu(M,c)>s.unit*1.1||h&&Math.abs(h.normal.x*M[0]+h.normal.y*M[1]+h.normal.z*M[2]-h.d)>s.unit*.07||u.push(y)}if(t.pins=fu(u.length>7?u:Array.from({length:n.nt},(y,M)=>M+n.no).filter(f),f,30),r.bad){let y=n.L?.[n.who?.[r.ev]??0]||s.unit*.1,M=[],S=t.c3[r.ev];for(let _=r.ev+1;_<=Math.min(o-1,r.last+1)&&_<r.ev+44;_++){let R=t.c3[_];!R||!S||nu(R,S)>=y*.42&&(M.push(_),S=R)}!M.length&&r.last>r.ev+1&&M.push(Math.min(o-1,r.last));let T=5,b=M.length<=T?M:Array.from({length:T},(_,R)=>M[Math.round(R*(M.length-1)/(T-1))]),v=(_,R,w)=>{let I=s.freeze(_,{labels:[l],opacity:0});return I.uniforms.uPush&&(I.uniforms.uPush.value=-.02),I.solid.renderOrder=4+w,I.style.set(l,{tint:R,tintAmount:R===q.red?.28:.5}),I.visible=!1,{f:_,c:I,o:0,k:w}};t.ghost=v(t.start,q.source,0),t.strobe=[...new Set(b)].map((_,R)=>v(_,q.red,1+R))}let d=Array.from({length:o},(y,M)=>{let S=1e9,T=1e9,b=-1e9,v=-1e9,_=0;for(let R=0;R<n.no;R++)if(n.vis[M*a+R]){let w=n.tracks[(M*a+R)*2],I=n.tracks[(M*a+R)*2+1];S=Math.min(S,w),b=Math.max(b,w),T=Math.min(T,I),v=Math.max(v,I),_++}return _>3?[(S+b)/2,(T+v)/2,Math.max(b-S,(v-T)*1.5)]:null}),m=d.map((y,M)=>y||ca(e,M,t.c3?.[M]));for(let y=1;y<o;y++)m[y]||=m[y-1];for(let y=o-2;y>=0;y--)m[y]||=m[y+1];t.eye=m.map((y,M)=>{let S=0,T=0,b=0;for(let v=-18;v<=18;v++){let _=m[Ce(M+v,0,o-1)];if(!_)return null;let R=Math.exp(-v*v/24);S+=_[0]*R,T+=_[1]*R,b+=R}return[S/b,T/b]});let g=d.filter(Boolean).map(y=>y[2]).sort((y,M)=>y-M),x=g[Math.floor(g.length*.9)]||e.width*.1;if(t.span=Ce(x*2.6,e.width*.22,e.width*.85),t.spans=r.ev!=null&&d[r.ev]?Ce(d[r.ev][2]*3.4,e.width*.2,t.span):t.span,r.bad&&t.eye[r.ev])for(let y of[n.a3,n.b3]){let M=ca(e,r.ev,y?.[r.ev]);M&&(t.spans=Ce(2.1*Math.max(Math.abs(M[0]-t.eye[r.ev][0]),1.5*Math.abs(M[1]-t.eye[r.ev][1])),t.spans,e.width*.62))}let p=r.bad?t.spans:t.span;t.eye=t.eye.map((y,M)=>y&&m[M]?[0,1].map(S=>Ce(y[S],m[M][S]-p*(S?.16:.26),m[M][S]+p*(S?.16:.26))):y)},look(i){let{s:t,case:e,data:n,stage:s}=i,r=t.sig;if(t.viewed||!s.fitted||(t.viewed=!0,s.touched))return;let a=r.bad?r.ev:Math.max(0,r.first>=0?r.first:r.ev??0),o=n.b3?.[a],l=n.a3?.[a],c=s.target;if(!o||!l)return;let h=[o,l];if(t.c3[a]&&h.push(t.c3[a],t.c3[a]),r.bad)for(let C of t.strobe)t.c3[C.f]&&h.push(t.c3[C.f]);let f=[0,1,2].map(C=>Math.min(...h.map(E=>E[C]))),u=[0,1,2].map(C=>Math.max(...h.map(E=>E[C]))),d=f.map((C,E)=>(C+u[E])/2),m=n.L?.[n.who?.[a]??0]||s.unit*.15,g=s.unit,x=Math.max(m*(r.bad?3.4:4.4),(Math.max(u[0]-f[0],u[1]-f[1])+m*1.4)*1.9),p=Ce(x/g*1.02,r.bad?.36:.66,.95),y=on(.12,.4,Ti(.36,.95,p)),M=d.map((C,E)=>on(C,[c.x,c.y,c.z][E],y));if(Math.hypot(M[0]-c.x,M[1]-c.y,M[2]-c.z)>g)return;let S=[l[0]-o[0],l[1]-o[1],l[2]-o[2]],T=Math.hypot(...S)||1,b=s.cv.yaw,v=s.up,_=Math.sin(s.goal.pitch),R=Math.cos(s.goal.pitch),w=b,I=-1;if(r.bad)for(let C=-.75;C<=.751;C+=.05){let E=Math.cos(C),A=Math.sin(C),N=(v.x*S[0]+v.y*S[1]+v.z*S[2])*(1-E),O=[S[0]*E+(v.y*S[2]-v.z*S[1])*A+v.x*N,S[1]*E+(v.z*S[0]-v.x*S[2])*A+v.y*N,S[2]*E+(v.x*S[1]-v.y*S[0])*A+v.z*N],B=Math.hypot(O[0],O[1]*R-O[2]*_)/T-.4*Math.max(0,Math.abs(C)-Math.abs(b))-(Math.abs(C)<.14?.3:0)+(C*b>0?.06:0);B>I&&(I=B,w=C)}t.shot={target:M,zoom:p,yaw:w,raw:!0},t.at="event",s.setView(t.shot,900)},follow(i,t,e){let{s:n,stage:s,timeline:r}=i,a=n.sig;if(!n.shot||s.touched||s.targetAnim||s.lens<.98||!s.fitted)return;if(t>=(a.ev??a.first)-6&&t<=(a.bad?a.last+6:a.first+6)){n.at!=="event"&&(n.at="event",s.setView(n.shot,800));return}let l=s.area,c=26,h=x=>{let p=s.project(x,Nn);return!p.ok||p.x<l.x+c||p.y<l.y+c||p.x>l.x+l.w-c||p.y>l.y+l.h-c};if(n.at===t||!e.some(h))return;n.at=t;let f=[0,1,2].map(x=>Math.min(...e.map(p=>p[x]))),u=[0,1,2].map(x=>Math.max(...e.map(p=>p[x]))),d=Math.max(u[0]-f[0],u[1]-f[1])*2.2/s.unit,m=s.baseTarget||s.target,g=[m.x,m.y,m.z];s.setView({...n.shot,target:f.map((x,p)=>on((x+u[p])/2,g[p],.18)),zoom:Ce(Math.max(n.shot.zoom,d),.36,1.1)},r.playing?1400:700)},update(i,t){let{s:e,case:n,data:s,stage:r}=t,a=e.sig;if(!e.W&&n.geomReady(n.N-1)&&this.prepare(t),e.W&&this.look(t),s.shift&&r.cloud?.geomOk&&e.shifted!==i){let l=r.cloud,c=l.depthTex.image.data,h=l.labelTex.image.data,f=l.fgTex?.image.data,u=s.shift/(n.cam.invMax-n.cam.invMin)*4094,d=n.depth.subarray(i*n.size,(i+1)*n.size);for(let m=0;m<c.length;m++)(h[m]===1||f&&f[m*2]===1)&&d[m]&&(c[m]=Ce(Math.round(d[m]+u),1,65e3));l.depthTex.needsUpdate=!0}let o=a.tone[i]||0;if(r.style.set(e.tag||2,{tint:q.red,tintAmount:o*.22}),e.arc=null,e.W&&s.arc?.[i]){let l=e.tags[s.who?.[i]??0];e.arc=s.arc[i].map(c=>{let h=n.lift(i,c[0],c[1],[0,0,0],{label:l,r:3});return h&&{p:h,x:c[0],y:c[1]}}).filter(Boolean)}this.inset(i,t)},ghosts(i,t,e){let{s:n}=i,s=n.sig,r=(l,c)=>{c=Math.round(c*40)/40,l.o!==c&&(l.o=c,l.c.visible=c>0,l.c.setOpacity(c))},a=s.bad&&t>s.ev&&t<=s.last+10?Ti(0,3,t-s.ev)*(1-Ti(s.last,s.last+10,t)):0;n.ghost&&r(n.ghost,.55*a);let o=n.strobe.length;n.strobe.forEach((l,c)=>{let h=0;e!=null?h=Ti(c/(o+1),(c+1.2)/(o+1),e)*on(.8,.5,c/Math.max(1,o-1)):s.bad&&t>l.f&&t<=s.last+10&&(h=.42*(1-Ti(10,30,t-l.f))),r(l,h)})},inset(i,t){let{s:e,case:n,data:s}=t,r=e.sig,a=e.gap.clientWidth,o=e.gap.clientHeight;if(!a)return;{let C=ru(e.gap,a,o),E=n.N,A=$=>6+$/(E-1)*(a-12),N=Math.round(o*.62),O=N-12,B=o-N-6,H=$=>N-Math.min(1,$/r.far)*O,V=Math.max(1,(a-12)/E)+.4;for(let $=0;$<E;$++){let tt=s.touch?.[$]?0:r.gap[$];if(C.globalAlpha=$<=i?1:.34,bn(tt)){C.fillStyle=s.touch?.[$]?q.object:(r.tone[$]||0)<Ki?"#a9b4bd":Qe(.35+r.tone[$]);let j=Math.min(H(tt),N-2.5);C.fillRect(A($)-V/2,j,V,N-j)}let G=Ce((r.speed[$]||0)/r.top)**.7*B;G>.6&&(C.fillStyle=r.tone[$]>Ki?q.red:q.object,C.fillRect(A($)-V/2,N+2,V,G))}C.globalAlpha=1,C.fillStyle=q.ink,C.fillRect(6,N,a-12,1.5);let U=A(i),Y=s.touch?.[i]?0:r.gap[i];bn(Y)&&(C.strokeStyle=q.ink,C.lineWidth=1.5,C.beginPath(),C.moveTo(U,H(Y)),C.lineTo(U,N),C.stroke(),dn(C,U,H(Y),4.5,q.robot)),dn(C,U,N+1,4.5,r.tone[i]>Ki?q.red:q.object)}let l=e.loupe,c=l.clientWidth,h=l.clientHeight,f=n.frames.get(i);if(!c||!f||!e.eye?.[i])return;let u=ru(l,c,h),d=Math.min(r.bad?e.spans:e.span,n.height*c/h),m=d*h/c,g=c/d,x=ca(n,i,s.a3?.[i])||s.a?.[i],p=ca(n,i,s.b3?.[i])||s.b?.[i],y=s.touch?.[i]?null:x,M=y&&Math.hypot(y[0]-e.eye[i][0],y[1]-e.eye[i][1])<d*.7,S=Ce(on(e.eye[i][0],M?y[0]:e.eye[i][0],.22)-d/2,0,n.width-d),T=Ce(on(e.eye[i][1],M?y[1]:e.eye[i][1],.22)-m/2,0,Math.max(0,n.height-m)),b=f.width/n.width,v=s.tracks,{drift:_,M:R}=r;u.imageSmoothingQuality="high",u.drawImage(f,S*b,T*b,d*b,m*b,0,0,c,h),u.lineCap=u.lineJoin="round";let w=(C,E)=>{let A=(C*R+E)*2;return[(v[A]+_[i*2]-_[C*2]-S)*g,(v[A+1]+_[i*2+1]-_[C*2+1]-T)*g]};for(let C of e.pins||[])if(s.vis[i*R+C]){let[E,A]=w(i,C);dn(u,E,A,2.6,q.ink,1.2)}if(e.was&&r.bad&&i>=e.start&&s.who?.[i]===s.who?.[e.start]){let C=_[i*2]-_[e.start*2]-S,E=_[i*2+1]-_[e.start*2+1]-T,A=e.was.S;u.beginPath();for(let N=0;N<A.length;N+=4)u.moveTo((A[N]+C)*g,(A[N+1]+E)*g),u.lineTo((A[N+2]+C)*g,(A[N+3]+E)*g);u.strokeStyle=q.paper,u.lineWidth=3.6,u.stroke(),u.strokeStyle=q.source,u.lineWidth=2,u.stroke()}for(let C=Math.min(gs,i);C>0;C--){let E=i-C;u.beginPath();for(let A of e.dots)s.vis[E*R+A]&&s.vis[(E+1)*R+A]&&(u.moveTo(...w(E,A)),u.lineTo(...w(E+1,A)));u.strokeStyle=ge(r.tone[E+1]>Ki?q.red:q.object,.85*(1-C/(gs+1))),u.lineWidth=2.4*(1-C/(gs+2)),u.stroke()}let I=(r.tone[i]||0)>Ki||r.bad&&i===r.ev;for(let C of e.dots)if(s.vis[i*R+C]){let[E,A]=w(i,C);dn(u,E,A,2.4,I?q.red:q.object,.9)}if(s.touch?.[i]&&s.arc?.[i]){let C=au(s.arc[i].map(E=>({x:(E[0]-S)*g,y:(E[1]-T)*g})));for(let[E,A]of[[ge(q.object,.4),9],[q.paper,5],[q.object,3]])u.strokeStyle=E,u.lineWidth=A,u.beginPath(),ou(u,C),u.stroke()}else if(x&&p&&bn(s.dist[i])){let C=[(x[0]-S)*g,(x[1]-T)*g],E=[(p[0]-S)*g,(p[1]-T)*g],A=I||r.bad&&i===r.ev?q.red:q.ink;u.beginPath(),u.moveTo(...C),u.lineTo(...E),u.strokeStyle=q.paper,u.lineWidth=5,u.stroke(),u.strokeStyle=A,u.lineWidth=2.4,u.stroke(),dn(u,...C,4,q.robot),dn(u,...E,4,A===q.red?q.red:q.object)}},draw(i,t,e,n){let{s,case:r,data:a,stage:o,frame:l,beat:c,timeline:h,reducedMotion:f}=t,u=s.sig,{M:d}=u,m=s.W,g=Ce(Math.min(o.w,o.h*1.6)/1440,.8,1.7),x=o.unit,p=!!a.touch?.[l],y=u.tone[l]||0,M=c&&c.kind==="ghost",S=u.bad&&l===u.ev&&!h.playing,T=M||S,b=M?c.phase:0,v=T?1:p?0:y>Ki?Ce(y*3):0,_=p?q.object:v>.12?q.red:q.object,R=a.L?.[a.who?.[l]??0]||x*.15,w=!!c,I=(Xt,Ht,F)=>{let Rt=(Xt*d+Ht)*3;return!m||m[Rt]!==m[Rt]?null:(ha[0]=m[Rt],ha[1]=m[Rt+1],ha[2]=m[Rt+2],o.project(ha,F))};i.lineCap="round",i.lineJoin="round";let C=[],E=o.up,A=Math.abs(E.x)<.9?[1,0,0]:[0,0,1],N=Dp(cu([E.x,E.y,E.z],A)),O=cu([E.x,E.y,E.z],N),B=(Xt,Ht)=>{i.beginPath();for(let F=0;F<=28;F++){let Rt=F/28*6.28319,ut=Math.cos(Rt)*Ht,ft=Math.sin(Rt)*Ht,rt=o.project([Xt[0]+N[0]*ut+O[0]*ft,Xt[1]+N[1]*ut+O[1]*ft,Xt[2]+N[2]*ut+O[2]*ft],Nn);F?i.lineTo(rt.x,rt.y):i.moveTo(rt.x,rt.y)}};if(m){this.ghosts(t,l,T?M&&!f?Ge.out(Ce(b*1.5)):1:null);let Xt=3.2*g;for(let F of s.pins)if(a.vis[l*d+F]){let Rt=(l*d+F)*3,ut=I(l,F,Nn);if(!ut?.ok)continue;let ft=[m[Rt],m[Rt+1],m[Rt+2]];if(Lp(r,l,ft,o.camera.position,x))continue;let rt=ut.x,Ft=ut.y,_t=13*g/Math.max(1e-6,o.pxPerUnit(ft)),At=o.project([ft[0]+E.x*_t,ft[1]+E.y*_t,ft[2]+E.z*_t],lu);B(ft,_t*.42),i.strokeStyle=ge(q.paper,.85),i.lineWidth=3.4*g,i.stroke(),i.strokeStyle=q.ink,i.lineWidth=1.3*g,i.stroke(),i.beginPath(),i.moveTo(rt,Ft),i.lineTo(At.x,At.y),i.strokeStyle=q.paper,i.lineWidth=4*g,i.stroke(),i.strokeStyle=q.ink,i.lineWidth=1.6*g,i.stroke(),dn(i,At.x,At.y,Xt,q.ink,1.1*g)}let Ht=(F,Rt,ut,ft,rt)=>{i.beginPath();for(let Ft of s.dots)if(a.vis[F*d+Ft]&&a.vis[Rt*d+Ft]){let _t=I(F,Ft,Nn),At=I(Rt,Ft,lu);_t?.ok&&At?.ok&&(i.moveTo(_t.x,_t.y),i.lineTo(At.x,At.y))}i.strokeStyle=ge(rt,ut),i.lineWidth=ft*g,i.stroke()};for(let F=Math.min(gs,l);F>0;F--)Ht(l-F,l-F+1,.9*(1-F/(gs+1)),4*(1-F/(gs+2)),u.tone[l-F+1]>Ki?q.red:q.object);if(T){let F=Math.min(Ap,r.N-1-l),Rt=M?Ge.out(Ce(b*1.5))*F:F;for(let ut=0;ut<Rt;ut++)Ht(l+ut,l+ut+1,.85*(1-ut/(F+2)),3.4*(1-ut/(F+4)),q.red)}for(let F of s.dots)if(a.vis[l*d+F]){let Rt=I(l,F,Nn);Rt?.ok&&(dn(i,Rt.x,Rt.y,3.3*g,_,1.2*g),C.push([Rt.x,Rt.y]))}if(T){for(let F of s.strobe)for(let Rt of s.dots)if(a.vis[F.f*d+Rt]){let ut=I(F.f,Rt,Nn);ut?.ok&&C.push([ut.x,ut.y])}}if(s.mouse){let F=-1,Rt=18*g;for(let ut of s.dots)if(a.vis[l*d+ut]){let ft=I(l,ut,Nn),rt=ft?.ok?Math.hypot(ft.x-s.mouse[0],ft.y-s.mouse[1]):1e9;rt<Rt&&(Rt=rt,F=ut)}if(F>=0){i.beginPath();let ut=!1;for(let rt=0;rt<r.N;rt++){let Ft=a.vis[rt*d+F]?I(rt,F,Nn):null;Ft?.ok?(ut?i.lineTo(Ft.x,Ft.y):i.moveTo(Ft.x,Ft.y),ut=!0):ut=!1}i.strokeStyle=q.paper,i.lineWidth=5*g,i.stroke(),i.strokeStyle=q.ink,i.lineWidth=2*g,i.stroke();let ft=I(l,F,Nn);dn(i,ft.x,ft.y,5.5*g,q.ink,2*g)}}}let H=s.c3?.[l];if(H){let Xt={...o.project(H,Nn)},Ht=R*.42*o.pxPerUnit(H);for(let F=0;F<12;F++)C.push([Xt.x+Math.cos(F*.5236)*Ht,Xt.y+Math.sin(F*.5236)*Ht])}let V=a.a3?.[l],U=a.b3?.[l];if(!bn(a.dist?.[l])||!V||!U)return s.a=null,w;let Y=s.a&&h.playing&&!f?1-Math.exp(-n/55):1;s.a=s.a?s.a.map((Xt,Ht)=>on(Xt,V[Ht],Y)):V.slice(),s.b=s.b&&s.a?s.b.map((Xt,Ht)=>on(Xt,U[Ht],Y)):U.slice(),this.follow(t,l,s.c3?.[l]?[U,V,s.c3[l]]:[U,V]);let $={...o.project(s.a)},tt={...o.project(s.b)};if(!$.ok||!tt.ok)return w;let G=s.icon?.[a.who?.[l]??0],j=($.x+tt.x)/2,ht=($.y+tt.y)/2,Et=q.object,xt=18*g;if(p){let Xt=c?.kind==="touch"?c.phase:f||!h.playing?.3:e/1100%1;h.playing&&(w=!0);let Ht=(s.arc||[]).map(F=>{let Rt=o.project(F.p,{});return{x:Rt.x,y:Rt.y,ok:Rt.ok}}).filter(F=>F.ok);if(Ht.length>2){let F=au(Ht),Rt=Ge.out(Xt);for(let[ut,ft]of[[ge(q.object,.5*(1-Rt)),10+26*Rt],[ge(q.object,.4),13],[q.paper,7.5],[q.object,4.4]])i.strokeStyle=ut,i.lineWidth=ft*g,i.beginPath(),ou(i,F),i.stroke();j=Ht.reduce((ut,ft)=>ut+ft.x,0)/Ht.length,ht=Ht.reduce((ut,ft)=>ut+ft.y,0)/Ht.length;for(let ut of Ht)C.push([ut.x,ut.y])}else j=tt.x,ht=tt.y,dn(i,j,ht,(8+14*Ge.out(Xt))*g,ge(q.object,.4*(1-Xt)),0),dn(i,j,ht,6*g,q.object,2.4*g)}else{let Xt=u.gap[l],Ht=1-Ti(.1,.5,Xt),F=M&&!f?.5+.5*Math.cos(b*6.28319*3):0,Rt=3+2.4*Ce(v)+3.5*F;Et=v>.12?uu(q.ink,q.red,Ce(v*3)):Ht>0?uu(q.ink,q.object,Ht):q.ink;let ut=Math.hypot(tt.x-$.x,tt.y-$.y)||1,ft=-(tt.y-$.y)/ut,rt=(tt.x-$.x)/ut;T&&(i.strokeStyle=ge(q.red,.22+.25*F),i.lineWidth=(Rt+13)*g,i.beginPath(),i.moveTo($.x,$.y),i.lineTo(tt.x,tt.y),i.stroke());let Ft=[];if(a.gap)for(let _t=1;_t*.25<Xt-.04&&_t<40;_t++){let At=_t*.25/Xt,D=o.project(s.b.map((Z,ot)=>on(Z,s.a[ot],At)),Nn),P=(_t%4?5:10)*g;D.ok&&Ft.push([D.x-ft*P,D.y-rt*P,D.x+ft*P,D.y+rt*P])}for(let[_t,At,D]of[[q.paper,Rt+4,5],[Et,Rt,2]]){i.strokeStyle=_t,i.lineWidth=At*g,i.beginPath(),i.moveTo($.x,$.y),i.lineTo(tt.x,tt.y),i.stroke(),i.lineWidth=D*g,i.beginPath();for(let P of Ft)i.moveTo(P[0],P[1]),i.lineTo(P[2],P[3]);i.stroke()}if(M&&!f)for(let _t of[0,.5]){let At=(b*1.6+_t)%1;B(s.b,Math.min(R,x*.16)*(.12+.7*At)),i.strokeStyle=ge(q.red,1-At),i.lineWidth=3*g,i.stroke()}dn(i,$.x,$.y,7*g,q.robot,2.4*g),dn(i,tt.x,tt.y,7*g,v>.12?q.red:q.object,2.4*g),C.push([$.x,$.y],[tt.x,tt.y]);for(let _t=1;_t<8;_t++)C.push([on($.x,tt.x,_t/8),on($.y,tt.y,_t/8)])}let Yt=(Xt,Ht,F,Rt=[])=>{let ut=o.area,ft=C.concat(Rt),rt=(D,P)=>{let Z=j+D-Ht/2,ot=ht+P-F/2,nt=0;for(let[mt,bt]of ft)mt>Z-9*g&&mt<Z+Ht+9*g&&bt>ot-9*g&&bt<ot+F+9*g&&nt++;return nt*3+Math.max(0,Math.hypot(D/(Ht/2+xt),P/(F/2+xt))-1)*4+(Z<ut.x||ot<ut.y||Z+Ht>ut.x+ut.w||ot+F>ut.y+ut.h?60:0)},Ft=null,_t=1e9,At=s.park[Xt];for(let D=0;D<6;D++)for(let P=0;P<16;P++){let Z=P*.3927,ot=Math.cos(Z)*(Ht/2+xt+D*34*g),nt=Math.sin(Z)*(F/2+xt+D*34*g),mt=rt(ot,nt)-(At&&At.i===P&&At.q===D?2.5:0);mt<_t-1e-6&&(_t=mt,Ft={i:P,q:D,dx:ot,dy:nt})}if(At&&!f&&!o.still&&At.x!=null){let D=1-Math.exp(-n/90);Ft.x=on(At.x,Ft.dx,D),Ft.y=on(At.y,Ft.dy,D),Math.hypot(Ft.x-Ft.dx,Ft.y-Ft.dy)>.5?w=!0:(Ft.x=Ft.dx,Ft.y=Ft.dy)}else Ft.x=Ft.dx,Ft.y=Ft.dy;return s.park[Xt]=Ft,[j+Ft.x-Ht/2,ht+Ft.y-F/2]},ye=u.bad&&(T||l>=u.ev&&l<u.ev+16),k=p?"0":u.gap[l].toFixed(u.gap[l]<.095?2:1),at=24*g,dt=26*g,Mt=G?dt*G.w/Math.max(G.w,G.h):0,It=G?dt*G.h/Math.max(G.w,G.h):0;i.textAlign="left",i.textBaseline="middle",i.font=Be(at);let gt=i.measureText(k).width,pt=G?17*g:0,Pt=gt+pt+Mt+20*g,yt=36*g,[Qt,le]=Yt("num",Pt,yt);if(i.fillStyle=ge(q.paper,.95),i.beginPath(),i.roundRect(Qt,le,Pt,yt,3*g),i.fill(),i.fillStyle=Et,i.font=Be(at),i.fillText(k,Qt+10*g,le+yt/2+g),G&&(i.font=Be(at*.74),i.fillText("\xD7",Qt+13*g+gt,le+yt/2+g),i.drawImage(Pp(G,Et),Qt+10*g+gt+pt,le+(yt-It)/2,Mt,It)),ye){let Xt="no contact",Ht=M?Ce(b/.14):1,F=f?1:on(1.5,1,Ge.out(Ht)),Rt=T?Ht:1-Ti(9,16,l-u.ev);i.font=Be(32*g,"italic");let ut=i.measureText(Xt).width+28*g,ft=48*g,rt=[];for(let At=0;At<=4;At++)for(let D=0;D<=2;D++)rt.push([Qt+Pt*At/4,le+yt*D/2]);let[Ft,_t]=Yt("stamp",ut,ft,rt);i.save(),i.translate(Ft+ut/2,_t+ft/2),i.rotate(-.035),i.scale(F,F),i.globalAlpha=Rt,i.fillStyle=q.red,i.beginPath(),i.roundRect(-ut/2,-ft/2,ut,ft,3*g),i.fill(),i.fillStyle=q.paper,i.fillText(Xt,14*g-ut/2,1*g),i.restore()}return i.textBaseline="alphabetic",w||Y<1}};function au(i){if(i.length<2)return[i];let t=i.slice(1).map((s,r)=>Math.hypot(s.x-i[r].x,s.y-i[r].y)),e=Math.max(5,Ei(t.slice())*3.2),n=[[i[0]]];for(let s=1;s<i.length;s++)t[s-1]>e?n.push([i[s]]):n[n.length-1].push(i[s]);return n}var ou=(i,t)=>{for(let e of t){i.moveTo(e[0].x,e[0].y),e.length<2&&i.lineTo(e[0].x+.1,e[0].y);for(let n=1;n<e.length-1;n++)i.quadraticCurveTo(e[n].x,e[n].y,(e[n].x+e[n+1].x)/2,(e[n].y+e[n+1].y)/2);e.length>1&&i.lineTo(e[e.length-1].x,e[e.length-1].y)}},ha=[0,0,0],Nn={},lu={},cu=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Dp=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},hu=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),uu=(i,t,e)=>{let n=hu(i),s=hu(t);return"#"+n.map((r,a)=>Math.round(on(r,s[a],e)).toString(16).padStart(2,"0")).join("")};function dn(i,t,e,n,s,r=1.6,a=q.paper){i.beginPath(),i.arc(t,e,n,0,7),i.fillStyle=s,i.fill(),r&&(i.lineWidth=r,i.strokeStyle=a,i.stroke())}var Ue=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),fa=(i,t,e)=>i+(t-i)*e,mu=i=>Ue(((i??0)-.5)/.4),gu="#93a1ab",da={birth:"+1",dup:"\xD72",vanish:"\u22121"},Up={birth:"appears",dup:"twice",vanish:"vanishes"},pa=i=>i.anchor?q.source:i.kind==="other"?gu:q.red,Fp=(i,t)=>{let e=qe(pa(i)),n=qe(q.paper),s=i.kind==="other"?.75:.22+.78*mu(t);return`rgb(${e.map((r,a)=>Math.round(fa(n[a],r,s)*255)).join(",")})`};function pu(i){if(i._ids)return i._ids;let t=i.persistence,e=i.N,n=i.meta.cut??e,s=new Map,r=t.mask?2:9;(t.dets||[]).forEach((d,m)=>{for(let g of d||[])g.t>=0&&!g.held&&(s.has(g.t)||s.set(g.t,[]),s.get(g.t).push({f:m,box:g.box,s:g.s}))});let a=(d,m)=>{let g=Math.max(0,Math.min(d[2],m[2])-Math.max(d[0],m[0]))*Math.max(0,Math.min(d[3],m[3])-Math.max(d[1],m[1])),x=p=>(p[2]-p[0])*(p[3]-p[1]);return g/(x(d)+x(m)-g)>.8},o=(d,m,g)=>(t.dets||[]).slice(m.f,g.f+1).some(x=>(x||[]).some(p=>p.t!==d&&Math.max(0,Math.min(p.box[2],m.box[2])-Math.max(p.box[0],m.box[0]))*Math.max(0,Math.min(p.box[3],m.box[3])-Math.max(p.box[1],m.box[1]))>.3*(m.box[2]-m.box[0])*(m.box[3]-m.box[1]))),l=t.events||[],c=[...s].map(([d,m])=>{let g=(t.tracks||[]).find(S=>S.id===d)||{},x=m.map(S=>S.s).filter(Number.isFinite).sort((S,T)=>S-T),p=new Array(e).fill(null);for(let S=0;S<m.length;S++){let T=m[S],b=m[S+1];if(p[T.f]=T,b&&!(T.f<n&&b.f>=n)&&(b.f-T.f<=r||b.f-T.f<=6&&a(T.box,b.box)&&!o(d,T,b)))for(let v=T.f+1;v<b.f;v++){let _=(v-T.f)/(b.f-T.f);p[v]={box:T.box.map((R,w)=>fa(R,b.box[w],_)),s:fa(T.s,b.s,_),between:!0}}}let y=m[m.length-1].f;if(e-1-y<=3)for(let S=y+1;S<e;S++)p[S]=p[y];let M=l.filter(S=>S.t===d);return{id:d,at:p,birth:m[0].f,last:e-1-y<=3?e-1:y,n:m.length,s:x[x.length>>1]??0,anchor:!!g.anchor,kind:g.kind||(g.anchor?"source":M.length?"born":"other"),events:M}});if(c.length&&!c.some(d=>d.anchor)){let d=Math.min(...c.map(m=>m.birth));c.filter(m=>m.birth===d).sort((m,g)=>g.s-m.s)[0].anchor=!0}let h=c.find(d=>d.anchor),f=d=>(d.events.length?10:0)+mu(d.s)+(d.last-d.birth)/e;h&&(h.kind="source");let u=c.filter(d=>d!==h&&d.birth<n&&(d.kind!=="other"||d.n>=3&&d.birth<=1)).sort((d,m)=>f(m)-f(d)).slice(0,5).sort((d,m)=>(d.kind==="other")-(m.kind==="other")||d.birth-m.birth);return i._ids={anchor:h,list:h?[h,...u]:u,cut:n}}var ir=(i,t)=>{for(let e=Math.min(t,i.last);e>=i.birth;e--)if(i.at[e])return i.at[e];return null},ua=(i,t="")=>`<svg viewBox="0 0 34 18"><rect x="8" y="2" width="18" height="14" fill="none" stroke="${i}" stroke-width="2.5" ${t}/></svg>`,xu={id:"persistence",label:"Persistence",icon:Ln.persistence,flat:!0,view:{lens:0},legend:[{mark:ua(q.source),label:"source"},{mark:ua(q.red),label:"from nowhere"},{mark:ua(q.source,'stroke-dasharray="4 3"'),label:"gone"},{mark:ua(gu),label:"always there"},{mark:`<svg viewBox="0 0 34 18">${[.22,.48,.74,1].map((i,t)=>`<rect x="${t*8.5}" y="4" width="8.5" height="10" fill="${q.source}" fill-opacity="${i}"/>`).join("")}</svg>`,label:"more alike"}],curve(i){let t=i.persistence,e=-99,n=0,s=new Set(pu(i).list.map(o=>o.id)),r=t.events||[],a=r.slice().sort((o,l)=>o.f-l.f).map(o=>{let l=n<3&&o.f-e>12&&s.has(o.t)&&!r.some(c=>c.f>o.f&&c.f-o.f<=4&&s.has(c.t));return l&&(e=o.f,n++),{frame:o.f,kind:o.kind,label:Up[o.kind]||o.kind,beat:l}});return{values:t.score||null,events:a}},mount(i){let{case:t,stage:e,timeline:n}=i,s=i.s={ids:pu(t),hot:null,alpha:new Map,slot:new Map};e.canvas.style.cursor="",Op(s,i),s.size();let r=null;e.onPointer(a=>{if(a.type==="move"||a.type==="leave"){s.mouse=a.type==="move"?[a.x,a.y]:null,s.point(a.type==="move"?s.pick(a.x,a.y):null);return}if(a.type==="down")return a.event.button?void 0:(r={x:a.x,f:i.frame,was:n.playing,moved:!1},!0);if(a.type==="drag"&&r){if(!r.moved&&Math.abs(a.x-r.x)<5)return;r.moved||(r.moved=!0,n.pause()),n.seek(Ue(Math.round(r.f+(a.x-r.x)/e.rect.w*(t.N-1)),0,t.N-1))}if(a.type==="up"&&r){let o=s.pick(a.x,a.y);r.moved?r.was&&n.play():a.event.type==="pointerup"&&(o?(n.pause(),n.seek(o.birth)):n.toggle()),r=null}}),e.onRender((a,o)=>{let l=!1;for(let h of s.ids.list){let f=s.hot&&s.hot!==h?.22:1,u=s.alpha.get(h)??1,d=f-u;Math.abs(d)>.01?(s.alpha.set(h,u+d*(1-Math.exp(-o/60))),l=!0):s.alpha.set(h,f)}let c=String(+Ue(1-(e.lens-.02)/.2).toFixed(2));if(s.shown!==c){s.shown=c;for(let h of i.panel.children)h.style.opacity=c}return l})},update(i,t){let e=t.s;e&&(e.mouse&&(e.hot=e.pick(...e.mouse)),e.paint())},draw(i,t){let{s:e,case:n,stage:s,frame:r,beat:a,compact:o}=t;if(!e)return;let l=1-Ue(s.lens/.06);if(l<=0)return!!a;let c=s.rect,h=c.w/n.width,f=o?2:3,u=r<e.ids.cut,d=(_,R=0)=>{let[w,I]=s.imageToCss(_[0],_[1]),[C,E]=s.imageToCss(_[2],_[3]);return[w-R,I-R,C-w+2*R,E-I+2*R]},m=(_,R,w,I)=>{Math.max(_[2],_[3])<40&&(w=Math.min(w,1.75));for(let[C,E]of[["rgba(255,255,255,.85)",w+(w<2?1.25:2)],[R,w]])i.strokeStyle=C,i.lineWidth=E,i.setLineDash(I||[]),i.strokeRect(..._);i.setLineDash([])},g=(_,R,w,I,C="left")=>{i.font=Be(I,"italic"),i.textAlign=C,i.lineJoin="round",i.strokeStyle=q.paper,i.lineWidth=I*.22,i.strokeText(_,R,w),i.fillStyle=q.red,i.fillText(_,R,w)},x=[],p=e.ids.list.map(_=>u&&(_.at[r]||_.anchor&&r>_.last&&ir(_,r))).filter(Boolean).map(_=>d(_.box,2)),y=(_,R,w)=>{let I=R*1.25,C=R*.8,E=_[1]-R*.28,A=_[1]+_[3]+R*.95,N=_[0]-1,O=_[0]+_[2]-I,B=([tt,G])=>tt>=c.x&&tt+I<=c.x+c.w&&G-C>=c.y&&G<=c.y+c.h&&!x.some(j=>tt<j[0]+j[2]&&j[0]<tt+I&&G-C<j[1]&&j[1]-j[3]<G),H=([tt,G])=>B([tt,G])&&!p.some(j=>tt<j[0]+j[2]&&j[0]<tt+I&&G-C<j[1]+j[3]&&j[1]<G),V=[[N,E],[O,E],[N,A],[O,A],[N-I-3,_[1]+C],[_[0]+_[2]+5,_[1]+C],[_[0]+_[2]+5,_[1]+_[3]],[N+5,_[1]+C+5]],U=V[e.slot.get(w)],Y=U&&H(U)&&U||V.find(H)||U&&B(U)&&U||V.find(B)||[Ue(N,c.x+2,c.x+c.w-I),Ue(E,c.y+C+2,c.y+c.h-4)];x.push([...Y,I,C]);let $=V.indexOf(Y);return $>=0&&e.slot.set(w,$),Y},M=a&&e.ids.list.find(_=>_.events.some(R=>R.f===a.frame&&R.kind===a.kind)),S=M&&ir(M,r);if(S){let _=o?34:54;M.spot=y(d(S.box),_,M.id+a.kind)}let T=_=>[_[0]+_[2]/2,_[1]+_[3]/2],b=e.ids.anchor,v=o?20:28;i.save(),i.beginPath(),i.rect(c.x-2,c.y-2,c.w+4,c.h+4),i.clip(),i.lineCap="round";for(let _ of[...e.ids.list].sort((R,w)=>(w.kind==="other")-(R.kind==="other")||(R===e.hot)-(w===e.hot))){let R=u?_.at[r]:null,w=l*(e.alpha.get(_)??1),I=_.kind==="other",C=pa(_);if(R){let E=d(R.box),A=T(E),N=Math.max(_.birth,r-Math.round(n.fps)),O=0;if(!I){for(let B=N;B<r;B++)if(_.at[B]){let H=T(d(_.at[B].box));O=Math.max(O,Math.hypot(H[0]-A[0],H[1]-A[1]))}}if(O>.6*Math.max(E[2],E[3])){let B=null;i.save(),i.beginPath(),i.rect(c.x,c.y,c.w,c.h),i.rect(...E),i.clip("evenodd");for(let H=N;H<=r;H++){let V=_.at[H];if(!V){B=null;continue}let U=T(d(V.box));B&&(i.globalAlpha=w*.75*(1-(r-H)/n.fps),i.strokeStyle=C,i.lineWidth=2,i.beginPath(),i.moveTo(...B),i.lineTo(...U),i.stroke()),B=U}i.restore()}i.globalAlpha=w,m(E,C,I?1.5:_===e.hot?f+1.5:f)}else _.anchor&&u&&r>_.last&&(i.globalAlpha=w,m(d(ir(_,r).box),C,f,[7,6]));for(let E of _.events){if(r<E.f||!u||a&&a.frame===E.f||E.kind==="vanish"==!!R)continue;let A=R||ir(_,r);if(!A||E.kind!=="vanish"&&!R)continue;i.globalAlpha=w;let N=d(A.box),O=Math.max(N[2],N[3])<40?v*.72:v;g(da[E.kind],...y(N,O,_.id+E.kind),O)}}if(a){let _=M,R=S;if(R){let w=a.phase,I=d(R.box),C=T(I),E=b&&b!==_&&b.at[r];for(let N=0;N<2;N++){let O=w*2-N;O>0&&O<1&&(i.globalAlpha=l*(1-O),i.strokeStyle=q.red,i.lineWidth=3,i.strokeRect(...d(R.box,8+60*Ge.out(O))))}if(i.globalAlpha=l,E){let N=d(E.box),O=T(N),B=Ge.inOut(Ue(w*2.4)),H=Math.hypot(C[0]-O[0],C[1]-O[1])||1,V=(C[0]-O[0])/H,U=(C[1]-O[1])/H,Y=G=>Math.min(G[2]/2/Math.max(.001,Math.abs(V)),G[3]/2/Math.max(.001,Math.abs(U))),$=Y(N)+5,tt=Math.max($,fa($,H-Y(I)-5,B));if(H>$+Y(I)+10)for(let[G,j]of[["#fff",5.5],[q.source,3]])i.strokeStyle=G,i.lineWidth=j,i.setLineDash([1,8]),i.beginPath(),i.moveTo(O[0]+V*$,O[1]+U*$),i.lineTo(O[0]+V*tt,O[1]+U*tt),i.stroke();i.setLineDash([])}let A=v+(o?14:26)*Ge.out(Ue(w*5))*(1-Ge.inOut(Ue((w-.8)/.2)));g(da[a.kind]||"",..._.spot,A)}}return i.restore(),!!a},unmount(i){i.stage.canvas.style.cursor="",i.s?.off?.()}};function Op(i,t){let{case:e,panel:n,timeline:s,stage:r,compact:a}=t,o=i.ids.list,l=i.ids.anchor,c=i.ids.cut,h=Math.min(devicePixelRatio||1,2);if(i.paint=i.size=()=>{},i.point=()=>{},i.pick=()=>null,!o.length)return;let f=k=>{let at=document.createElement("canvas");return at.className=k,n.append(at),[at,at.getContext("2d")]},[u,d]=f("pairs"),[m,g]=f("strips"),x=k=>s.xOf(k)-i.left,p=document.createElement("canvas"),y=p.getContext("2d");p.width=p.height=200;let M=[],S=[],T=!1,b=new Map,v=new Map(o.map(k=>[k,new Map])),_=k=>k.kind!=="other",R=(k,at,dt,Mt,It,gt)=>{k.width=Math.round(It*h),k.height=Math.round(gt*h),k.style.cssText=`position:fixed;left:${dt}px;top:${Mt}px;width:${It}px;height:${gt}px;touch-action:none;cursor:ew-resize`,at.setTransform(h,0,0,h,0,0)},w=(k,at)=>{let dt=Math.min(Math.max(k[2]-k[0],k[3]-k[1])*1.16,e.width,e.height),Mt=Ue((k[0]+k[2])/2,dt/2,e.width-dt/2),It=Ue((k[1]+k[3])/2,dt/2,e.height-dt/2);return[(Mt-dt/2)*at,(It-dt/2)*at,dt*at,dt*at]},I=(k,at,dt)=>{let[Mt,It,gt]=w(at,1),pt=[(at[0]-Mt)/gt*dt,(at[1]-It)/gt*dt,(at[2]-at[0])/gt*dt,(at[3]-at[1])/gt*dt];k.fillStyle=ge(q.paper,.62),k.beginPath(),k.rect(0,0,dt,dt),k.rect(...pt),k.fill("evenodd")};i.size=()=>{let k=document.querySelector("#deck").getBoundingClientRect(),at=document.querySelector("#head").getBoundingClientRect(),dt=document.querySelector("#strip").getBoundingClientRect();s.layout();let Mt=a?dt.bottom+6:at.bottom,It=k.top-Mt,gt=o.length,pt=o.filter(_).length,Pt=a?gt>4?8:13:Ue(It*(gt>4?.018:.034),6,26),yt=a||It<340?5:gt>4?7:9,Qt=It*(a?.24:.3)-Pt*(gt-pt)-yt*gt,le=Ue(Qt/Math.max(1,pt),9,a?34:Math.max(30,It*.11)),Xt=le<19?Math.min(le,12):le,Ht=3;S=o.map(ft=>{let rt={y:Ht,h:_(ft)?Xt:Pt,bar:_(ft)&&Xt>=19?Ue(Xt*.24,6,15):_(ft)?Xt:Pt};return rt.pic=rt.bar<rt.h?rt.h-rt.bar-1:0,Ht+=rt.h+yt,rt});let F=Ht+1;i.left=Math.max(0,s.xOf(0)-(a?6:14));let Rt=s.xOf(e.N-1)-i.left+(a?6:14),ut=F+(a?4:8);if(R(m,g,i.left,k.top-F-(a?4:10),Rt,F),i.wide=Rt,a){let ft=Math.min(58,(innerWidth-28)/gt/2-8),rt=(innerWidth-28)/gt;M=o.map((Ft,_t)=>({x:1+_t*rt,y:2,pic:ft})),R(u,d,14,k.top-ut-ft-14,innerWidth-28,ft+4),ut+=ft+20}else{let ft=n.clientWidth||260,rt=It-ut-14,Ft=Ue((ft-12)/2,40,200),_t=gt-pt?Math.min(74,rt*.2):0,At=Math.min(Ft,(rt-_t-(pt+1)*14)/pt),D=2,P=2;M=o.map(Z=>{if(_(Z)){let mt={x:2,y:D,pic:At};return D+=At+14,mt}let ot=Math.min(_t,(ft-12)/Math.max(1,gt-pt)/1),nt={x:P,y:D,pic:ot-8,one:!0};return P+=ot,nt}),R(u,d,n.getBoundingClientRect().left,at.bottom+6,ft,D+_t+4)}t.foot=ut,t.relayout(),T&&$(),i.paint()};let C=k=>{let at=[];for(let dt=k.birth;dt<=Math.min(k.last,c-1);dt++)if(k.at[dt]){let Mt=at[at.length-1];Mt&&Mt[1]===dt-1?Mt[1]=dt:at.push([dt,dt])}return at},E=()=>x(1)-x(0),A=k=>x(k)-E()/2,N=(k,at)=>{let dt=[],Mt=(It,gt,pt)=>{for(let Pt=0;Pt<=pt-gt;Pt++)for(let yt of[It-Pt,It+Pt])if(yt>=gt&&yt<=pt&&k.at[yt]&&!k.at[yt].between)return yt;return It};for(let[It,gt]of k.runs||=C(k))for(let pt=A(It);pt<A(gt+1)-.5;pt+=at.pic){let Pt=Ue(Math.round((pt+at.pic/2-x(0))/E()),It,gt);dt.push([pt,Math.min(at.pic,A(gt+1)-pt),pt===A(It)?O(k,It,Pt):Mt(Pt,It,gt)])}return dt},O=(k,at,dt)=>{let Mt=at,It=-1;for(let gt=at;gt<=dt;gt++){let pt=k.at[gt]?.box;if(!pt)continue;let Pt=(pt[2]-pt[0])*(pt[3]-pt[1]);Pt>It*1.05&&(It=Pt,Mt=gt)}return Mt},B=()=>{let k=g,at=t.frame,dt=i.wide,Mt=E();k.clearRect(0,0,dt,m.height),o.forEach((pt,Pt)=>{let yt=S[Pt],Qt=pa(pt),le=i.hot&&i.hot!==pt?.3:1,Xt=yt.y+yt.h-yt.bar,Ht=Math.min(e.N,c)-1;if(k.globalAlpha=le,k.fillStyle=q.line,k.fillRect(A(0),yt.y+yt.h-1,A(e.N)-A(0),1),yt.pic)for(let[F,Rt,ut]of N(pt,yt)){let ft=v.get(pt).get(ut);k.globalAlpha=le,ft?k.drawImage(ft,0,0,ft.width*Rt/yt.pic,ft.height,F,yt.y,Rt,yt.pic):(k.fillStyle=q.line,k.fillRect(F,yt.y,Rt,yt.pic))}for(let[F,Rt]of pt.runs||=C(pt))for(let ut=F;ut<=Rt;ut++)k.globalAlpha=le,k.fillStyle=Fp(pt,pt.at[ut].s),k.fillRect(A(ut),Xt,Mt+.4,yt.bar);pt.anchor&&pt.last<Ht?(k.globalAlpha=le,k.strokeStyle=q.source,k.lineWidth=1.5,k.setLineDash([5,5]),k.strokeRect(A(pt.last+1)+3,yt.y+1,A(Ht+1)-A(pt.last+1)-4,yt.h-2),k.setLineDash([])):pt.last<Ht&&(k.globalAlpha=le,k.strokeStyle=Qt,k.lineWidth=1.5,k.setLineDash([4,4]),k.strokeRect(A(pt.last+1)+3,yt.y+1,Math.min(yt.h*.6+4,A(Ht+1)-A(pt.last+1)-4),yt.h-2),k.setLineDash([])),k.globalAlpha=1,k.fillStyle=ge(q.paper,.62),at<e.N-1&&k.fillRect(A(at+1),yt.y-1,dt,yt.h+2);for(let F of pt.events){let Rt=Ue(yt.h*.5,14,27),ut=F.kind==="vanish",ft=!ut&&A(F.f)-7<Rt*1.1,rt=ut?A(F.f)+12:ft?A(F.f)+6:A(F.f)-7,Ft=ft?yt.y+Rt*.9:yt.y+yt.h/2+Rt*.34;k.globalAlpha=le*(at>=F.f?1:.4),k.font=Be(Rt,"italic"),k.textAlign=ut||ft?"left":"right",k.lineJoin="round",k.strokeStyle=q.paper,k.lineWidth=Rt*.25,ft&&k.strokeText(da[F.kind],rt,Ft),k.fillStyle=q.red,k.fillText(da[F.kind],rt,Ft)}i.hot===pt&&(k.globalAlpha=1,k.strokeStyle=Qt,k.lineWidth=2,k.strokeRect(A(pt.birth),yt.y-1,A(Math.min(pt.last,Ht)+1)-A(pt.birth),yt.h+2))}),k.globalAlpha=1;let It=x(at),gt=S[S.length-1].y+S[S.length-1].h;c<e.N&&(k.fillStyle=q.paper,k.fillRect(A(c),0,dt,gt+1),k.fillStyle=ge(q.line,.55),k.fillRect(A(c),S[0].y,A(e.N)-A(c),gt-S[0].y),k.fillStyle=q.soft,k.fillRect(A(c),0,1.5,gt),k.font=Be(Ue(gt*.16,12,20),"italic"),k.textAlign="left",k.fillText("cut",A(c)+9,gt/2+6)),k.fillStyle=q.paper,k.fillRect(It-2,0,4,gt+3),k.fillStyle=q.ink,k.fillRect(It-.9,0,1.8,gt+3)},H=()=>{let k=d,at=t.frame,dt=e.frames.get?.(at);k.clearRect(0,0,u.width,u.height);let Mt=(It,gt,pt,Pt,yt,Qt)=>{k.strokeStyle=Pt,k.lineWidth=yt,k.setLineDash(Qt||[]),k.strokeRect(It,gt,pt,pt),k.setLineDash([])};o.forEach((It,gt)=>{if(M[gt].pic<24)return;let{x:pt,y:Pt,pic:yt,one:Qt}=M[gt],le=pa(It),Xt=at<c?It.at[at]:null,Ht=i.hot&&i.hot!==It?.3:1,F=at>=It.birth,Rt=Qt?pt:pt+yt+(a?4:8),ut=It.anchor&&at>It.last&&at<c;if(k.globalAlpha=Ht*(F?1:.25),!Qt){let ft=b.get(It);ft&&k.drawImage(ft,pt,Pt,yt,yt),Mt(pt,Pt,yt,le,2.5)}if(Xt&&dt?(y.drawImage(dt,...w(Xt.box,dt.width/e.width),0,0,200,200),I(y,Xt.box,200),k.drawImage(p,Rt,Pt,yt,yt),Mt(Rt,Pt,yt,le,Qt?1.5:1.25)):Mt(Rt,Pt,yt,ut?le:q.faint,ut?2:1,[5,5]),Xt&&!Xt.between&&It.kind==="born"){let ft=a?12:Ue(yt*.17,14,25),rt=Xt.s.toFixed(2);k.font=Be(ft),k.textAlign="right";let Ft=k.measureText(rt).width,_t=ft*.62,At=Ft+_t+ft*.95;k.fillStyle=q.paper,k.fillRect(Rt+yt-At,Pt+yt-ft*1.25,At,ft*1.25),k.strokeStyle=q.source,k.lineWidth=a?1.75:2.25,k.strokeRect(Rt+yt-At+ft*.32,Pt+yt-ft*.94,_t,_t),k.fillStyle=q.ink,k.fillText(rt,Rt+yt-ft*.28,Pt+yt-ft*.3)}}),k.globalAlpha=1};i.paint=()=>{B(),H()};let V=(k,at,dt)=>{let Mt=document.createElement("canvas");Mt.width=Mt.height=dt;let It=Mt.getContext("2d");return It.imageSmoothingQuality="high",It.drawImage(k,...w(at,k.width/e.width),0,0,dt,dt),I(It,at,dt),Mt},U=k=>{if(k.anchor)return k.birth;let at=k.birth,dt=-1,Mt=e.width*.006;for(let It=k.birth;It<=Math.min(k.last,k.birth+e.fps);It++){let gt=k.at[It],pt=gt?.box;if(!pt)continue;let Pt=Math.sqrt((pt[2]-pt[0])*(pt[3]-pt[1]))*(gt.s||.1)**3*(pt[0]>Mt&&pt[1]>Mt&&pt[2]<e.width-Mt&&pt[3]<e.height-Mt?2:1);Pt>dt*1.02&&(dt=Pt,at=It)}return at},Y=0;async function $(){let k=++Y,at=new Map,dt=(pt,Pt)=>{at.has(pt)||at.set(pt,[]),at.get(pt).push(Pt)};for(let[pt,Pt]of o.entries()){if(!b.has(Pt)){let yt=U(Pt);dt(yt,Qt=>b.set(Pt,V(Qt,Pt.at[yt].box,256)))}if(S[pt].pic)for(let[,,yt]of N(Pt,S[pt]))v.get(Pt).has(yt)||dt(yt,Qt=>v.get(Pt).set(yt,V(Qt,Pt.at[yt].box,128)))}let Mt=[...at.keys()].sort((pt,Pt)=>pt-Pt),It=0,gt=async()=>{for(;Mt.length&&t.alive&&k===Y;){let pt=Mt.shift(),Pt=await e.frames.decode(pt);if(t.alive)for(let yt of at.get(pt))yt(Pt);Pt.close(),t.alive&&performance.now()-It>120&&(It=performance.now(),i.paint())}};await Promise.all([gt(),gt(),gt()]),t.alive&&k===Y&&i.paint()}T=!0;let tt=k=>{k.name!=="AbortError"&&console.error(k)};{let k=$;$=()=>k().catch(tt)}i.point=k=>{i.hot!==k&&(i.hot=k,i.paint(),r.invalidate())},i.pick=(k,at)=>{let dt=t.frame;if(dt>=c)return null;let[Mt,It]=r.cssToImage(k,at),gt=6/r.rect.s,pt=null,Pt=1e18;for(let yt of o){let Qt=(yt.at[dt]||(yt.anchor&&dt>yt.last?ir(yt,dt):null))?.box;if(!Qt||Mt<Qt[0]-gt||It<Qt[1]-gt||Mt>Qt[2]+gt||It>Qt[3]+gt)continue;let le=(Qt[2]-Qt[0])*(Qt[3]-Qt[1]);le<Pt&&(Pt=le,pt=yt)}return pt};let G=k=>{let at=k.clientY-m.getBoundingClientRect().top;return o[S.findIndex(dt=>at>=dt.y-4&&at<=dt.y+dt.h+4)]||null},j=k=>s.seek(Ue(Math.round((k.clientX-i.left-x(0))/E()),0,e.N-1)),ht=!1,Et=!1,xt=0;m.onpointerdown=k=>{k.button||(ht=!0,xt=s.t,Et=s.playing,m.setPointerCapture(k.pointerId),s.pause(),j(k))},m.onpointermove=k=>{i.mouse=null,ht?j(k):k.pointerType==="mouse"&&i.point(G(k))},m.onpointercancel=()=>{ht&&s.seek(xt),m.onpointerup()},m.onpointerup=()=>{ht&&Et&&s.play(),ht=!1},m.onpointerleave=()=>{ht||i.point(null)};let Yt=k=>{let at=u.getBoundingClientRect(),dt=k.clientX-at.left,Mt=k.clientY-at.top,It=M.findIndex(gt=>Mt>=gt.y&&Mt<=gt.y+gt.pic&&dt>=gt.x&&dt<=gt.x+(gt.one?gt.pic:2*gt.pic+8));return o[It]||null};u.style.cursor="pointer",u.onpointermove=k=>{k.pointerType==="mouse"&&i.point(Yt(k))},u.onpointerleave=()=>i.point(null),u.onclick=k=>{let at=Yt(k);at&&(s.pause(),s.seek(at.birth))};let ye=()=>{t.alive&&i.size()};addEventListener("resize",ye),i.off=()=>removeEventListener("resize",ye)}var qu=0,yc=1,Yu=2;var Rr=1,$u=2,ks=3,ki=0,Ze=1,Je=2,as=0,zi=1,_c=2,Mc=3,bc=4,Cr=5;var os=100,Zu=101,Ju=102,Ku=103,ju=104,Pr=200,Ir=201,Qu=202,tf=203,Sc=204,wc=205,ef=206,nf=207,sf=208,rf=209,af=210,of=211,lf=212,cf=213,hf=214,Wa=0,Xa=1,qa=2,Ii=3,Ya=4,$a=5,Is=6,Za=7,Tc=0,uf=1,ff=2,Qn=0,Ec=1,Ac=2,Rc=3,Cc=4,Pc=5,Ic=6,Lc=7;var Nc=300,vi=301,Hi=302,Lr=303,Nr=304,Ja=1e3,$n=1001,Ka=1002,Se=1003,_o=1004;var Dc=1005;var Pe=1006,df=1007;var yi=1008;var nn=1009,Uc=1010,Fc=1011,Gi=1012,Mo=1013,zn=1014,An=1015,Hn=1016,bo=1017,So=1018,ls=1020,Oc=35902,Bc=35899,kc=1021,zc=1022,Gn=1023,Jn=1026,ti=1027,Hc=1028,zs=1029,ei=1030,Hs=1031;var wo=1033,Dr=33776,Ur=33777,Fr=33778,Or=33779,To=35840,Eo=35841,Ao=35842,Ro=35843,Co=36196,Po=37492,Io=37496,Lo=37488,No=37489,Br=37490,Do=37491,Uo=37808,Fo=37809,Oo=37810,Bo=37811,ko=37812,zo=37813,Ho=37814,Go=37815,Vo=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,$o=37821,Zo=36492,Jo=36494,Ko=36495,jo=36283,Qo=36284,kr=36285,tl=36286;var lr=2300,ja=2301,Ga=2302,uc=2303,fc=2400,dc=2401,pc=2402;var pf=3200;var Gc=0,mf=1,yn="",gn="srgb",is="srgb-linear",cr="linear",ve="srgb";var Va=7680;var gf=519,xf=512,vf=513,yf=514,Vc=515,_f=516,Mf=517,Wc=518,Xc=519,bf=35044,qc=35048;var ni="300 es",wn=2e3,Ls=2001;function Bp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var kp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kp.Float16Array=Float16Array);function zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=hr("canvas");return i.style.display="block",i}var vu={},Ns=null;function Yc(...i){let t="THREE."+i.shift();Ns?Ns("log",t,...i):console.log(t,...i)}function wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=wf(i);let t="THREE."+i.shift();if(Ns)Ns("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=wf(i);let t="THREE."+i.shift();if(Ns)Ns("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zn(...i){let t=i.join(" ");t in vu||(vu[t]=!0,ee(...i))}function Tf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ef={[Wa]:Wa,[qa]:Is,[Ya]:Ya,[Ii]:$a,[Xa]:Xa,[Is]:qa,[Za]:Za,[$a]:Ii},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,Qa=180/Math.PI;function zr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Hp(i,t){return(i%t+t)%t}function Gl(i,t,e){return(1-e)*i+e*t}function el(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var $t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(f!==g||l!==u||c!==d||h!==m){let x=l*u+c*d+h*m+f*g;x<0&&(u=-u,d=-d,m=-m,g=-g,x=-x);let p=1-o;if(x<.9995){let y=Math.acos(x),M=Math.sin(y);p=Math.sin(p*y)/M,o=Math.sin(o*y)/M,l=l*p+u*o,c=c*p+d*o,h=h*p+m*o,f=f*p+g*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+m*o,f=f*p+g*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new X,yu=new ln,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],y=s[1],M=s[4],S=s[7],T=s[2],b=s[5],v=s[8];return r[0]=a*g+o*y+l*T,r[3]=a*x+o*M+l*b,r[6]=a*p+o*S+l*v,r[1]=c*g+h*y+f*T,r[4]=c*x+h*M+f*b,r[7]=c*p+h*S+f*v,r[2]=u*g+d*y+m*T,r[5]=u*x+d*M+m*b,r[8]=u*p+d*S+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Kt,_u=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wp(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:_u,fromXYZ:Mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:_u,fromXYZ:Mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var ue=Wp();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=hr("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xl(s[a].image)):r.push(Xl(s[a]))}else r=Xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var qp=0,ql=new X,We=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,s=$n,r=Pe,a=yi,o=Gn,l=nn,c=i.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=zr(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ja:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ja:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Nc;We.DEFAULT_ANISOTROPY=1;var ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,S=(d+1)/2,T=(p+1)/2,b=(h+u)/4,v=(f+g)/4,_=(m+x)/4;return M>S&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=v/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-m)*(x-m)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(f-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new We({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ur=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,m,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,g,x)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,g=c*f;e[0]=u+g*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,g=c*f;e[0]=u-g*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,g=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=g-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-g*f}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,$p)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ai.crossVectors(n,pn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ai.crossVectors(n,pn)),Ai.normalize(),ma.crossVectors(pn,Ai),s[0]=Ai.x,s[4]=ma.x,s[8]=pn.x,s[1]=Ai.y,s[5]=ma.y,s[9]=pn.y,s[2]=Ai.z,s[6]=ma.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],y=n[3],M=n[7],S=n[11],T=n[15],b=s[0],v=s[4],_=s[8],R=s[12],w=s[1],I=s[5],C=s[9],E=s[13],A=s[2],N=s[6],O=s[10],B=s[14],H=s[3],V=s[7],U=s[11],Y=s[15];return r[0]=a*b+o*w+l*A+c*H,r[4]=a*v+o*I+l*N+c*V,r[8]=a*_+o*C+l*O+c*U,r[12]=a*R+o*E+l*B+c*Y,r[1]=h*b+f*w+u*A+d*H,r[5]=h*v+f*I+u*N+d*V,r[9]=h*_+f*C+u*O+d*U,r[13]=h*R+f*E+u*B+d*Y,r[2]=m*b+g*w+x*A+p*H,r[6]=m*v+g*I+x*N+p*V,r[10]=m*_+g*C+x*O+p*U,r[14]=m*R+g*E+x*B+p*Y,r[3]=y*b+M*w+S*A+T*H,r[7]=y*v+M*I+S*N+T*V,r[11]=y*_+M*C+S*O+T*U,r[15]=y*R+M*E+S*B+T*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15],y=l*d-c*u,M=o*d-c*f,S=o*u-l*f,T=a*d-c*h,b=a*u-l*h,v=a*f-o*h;return e*(g*y-x*M+p*S)-n*(m*y-x*T+p*b)+s*(m*M-g*T+p*v)-r*(m*S-g*b+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],y=e*o-n*a,M=e*l-s*a,S=e*c-r*a,T=n*l-s*o,b=n*c-r*o,v=s*c-r*l,_=h*g-f*m,R=h*x-u*m,w=h*p-d*m,I=f*x-u*g,C=f*p-d*g,E=u*p-d*x,A=y*E-M*C+S*I+T*w-b*R+v*_;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/A;return t[0]=(o*E-l*C+c*I)*N,t[1]=(s*C-n*E-r*I)*N,t[2]=(g*v-x*b+p*T)*N,t[3]=(u*b-f*v-d*T)*N,t[4]=(l*w-a*E-c*R)*N,t[5]=(e*E-s*w+r*R)*N,t[6]=(x*S-m*v-p*M)*N,t[7]=(h*v-u*S+d*M)*N,t[8]=(a*C-o*w+c*_)*N,t[9]=(n*w-e*C-r*_)*N,t[10]=(m*b-g*S+p*y)*N,t[11]=(f*S-h*b-d*y)*N,t[12]=(o*R-a*I-l*_)*N,t[13]=(e*I-n*R+s*_)*N,t[14]=(g*M-m*T-x*y)*N,t[15]=(h*T-f*M+u*y)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,g=a*h,x=a*f,p=o*f,y=l*c,M=l*h,S=l*f,T=n.x,b=n.y,v=n.z;return s[0]=(1-(g+p))*T,s[1]=(d+S)*T,s[2]=(m-M)*T,s[3]=0,s[4]=(d-S)*b,s[5]=(1-(u+p))*b,s[6]=(x+y)*b,s[7]=0,s[8]=(m+M)*v,s[9]=(x-y)*v,s[10]=(1-(u+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Dn.copy(this);let c=1/a,h=1/o,f=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,e.setFromRotationMatrix(Dn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===wn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ls)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===wn)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===Ls)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vs=new X,Dn=new Wt,Yp=new X(0,0,0),$p=new X(1,1,1),Ai=new X,ma=new X,pn=new X,bu=new Wt,Su=new ln,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zp=0,wu=new X,ys=new ln,hi=new Wt,ga=new X,sr=new X,Jp=new X,Kp=new ln,Tu=new X(1,0,0),Eu=new X(0,1,0),Au=new X(0,0,1),Ru={type:"added"},jp={type:"removed"},_s={type:"childadded",child:null},Yl={type:"childremoved",child:null},$l=!0,Zl=!0,cn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Li,n=new ln,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Kt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=$l,this.matrixWorldAutoUpdate=Zl,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(sr,ga,this.up):hi.lookAt(ga,sr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(hi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),_s.child=t,this.dispatchEvent(_s),_s.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl=t}};cn.DEFAULT_UP=new X(0,1,0);var Ve=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ji={h:0,s:0,l:0};function Jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Hp(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jl(a,r,t+1/3),this.g=Jl(a,r,t),this.b=Jl(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return ue.workingToColorSpace(en.copy(this),t),Math.round(fe(en.r*255,0,255))*65536+Math.round(fe(en.g*255,0,255))*256+Math.round(fe(en.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=gn){ue.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(ji),Un.s===0&&(Un.h=ji.h),ji.s===0&&(ji.h=Un.h);let n=Gl(Un.h,ji.h,e),s=Gl(Un.s,ji.s,e),r=Gl(Un.l,ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new ie;ie.NAMES=Af;var gi=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new X,ui=new X,Kl=new X,fi=new X,Ms=new X,bs=new X,Cu=new X,jl=new X,Ql=new X,tc=new X,ec=new ce,nc=new ce,ic=new ce,dr=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ui.subVectors(n,e),Kl.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(ui),l=Fn.dot(Kl),c=ui.dot(ui),h=ui.dot(Kl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(nc,r.y),a.addScaledVector(ic,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ui.subVectors(t,e),Fn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),bs.subVectors(r,n),jl.subVectors(t,n);let l=Ms.dot(jl),c=bs.dot(jl);if(l<=0&&c<=0)return e.copy(n);Ql.subVectors(t,s);let h=Ms.dot(Ql),f=bs.dot(Ql);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ms,a);tc.subVectors(t,r);let d=Ms.dot(tc),m=bs.dot(tc);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(bs,o);let x=h*m-d*f;if(x<=0&&f-h>=0&&d-m>=0)return Cu.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(Cu,o);let p=1/(x+g+u);return a=g*p,o=u*p,e.copy(n).addScaledVector(Ms,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(rr),va.subVectors(this.max,rr),Ss.subVectors(t.a,rr),ws.subVectors(t.b,rr),Ts.subVectors(t.c,rr),!sc(tm,Ss,ws,Ts,va)))return!1;Ri.subVectors(ws,Ss),Ci.subVectors(Ts,ws),Qi.subVectors(Ss,Ts);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Qi.z,Qi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Qi.z,0,-Qi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Qi.y,Qi.x,0];return sc(e,Ss,ws,Ts,va)?(ya.crossVectors(Ri,Ci),e=[ya.x,ya.y,ya.z],sc(e,Ss,ws,Ts,va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new X,new X,new X,new X,new X,new X,new X,new X],On=new X,xa=new Ni,Ss=new X,ws=new X,Ts=new X,Ri=new X,Ci=new X,Qi=new X,rr=new X,va=new X,ya=new X,ts=new X,tm=[1,0,0,0,1,0,0,0,1];function sc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fe=new X,_a=new $t,em=0,pe=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bf,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?$c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vp(t,this.array)}};var pr=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Tn=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},nm=new Ni,ar=new X,rc=new X,xn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(rc)),this.expandByPoint(ar.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},im=0,Sn=new Wt,ac=new cn,Es=new X,mn=new Ni,or=new Ni,qn=new X,Ma=new X,ba=new X,Ae=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bp(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,mn.min),ba.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ma.addVectors(mn.min,or.min),ba.addVectors(mn.max,or.max),mn.expandByPoint(Ma),mn.expandByPoint(ba)):(mn.expandByPoint(or.min),mn.expandByPoint(or.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qn.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),qn.add(Es)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new X,l[R]=new X;let h=new X,f=new X,u=new X,d=new $t,m=new $t,g=new $t,x=new X,p=new X;function y(R,w,I){c[R]=c[w]=c[I]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,w),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,I),f.sub(h),u.sub(h),m.sub(d),g.sub(d);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(C),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(C),o[R].add(x),o[w].add(x),o[I].add(x),l[R].add(p),l[w].add(p),l[I].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,w=M.length;R<w;++R){let I=M[R],C=I.start,E=I.count;for(let A=C,N=Math.min(t.count,C+E);A<N;A+=3)y(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let S=new X,T=new X,b=new X,v=new X;function _(R){b.fromBufferAttribute(s,R),v.copy(b);let w=o[R];S.copy(w),S.sub(b.multiplyScalar(b.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),T.crossVectors(v,w);let C=T.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,C)}for(let R=0,w=n.count;R<w;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),g=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new pe(u,h,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oc=new X,sm=new X,rm=new Kt,Bn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oc.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rm.getNormalMatrix(t),s=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},am=0,Di=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=zi,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=wc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new X,lc=new X,Sa=new X,wa=new X,gr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lc.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),wa.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sa),o=wa.dot(this.direction),l=-wa.dot(Sa),c=wa.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lc).addScaledVector(Sa,u),d}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,g=e.y-a.y,x=e.z-a.z,p=n.x-a.x,y=n.y-a.y,M=n.z-a.z,S=Math.abs(l),T=Math.abs(c),b=Math.abs(h),v,_,R,w,I,C,E,A,N,O,B,H;if(S>=T&&S>=b?(R=l,C=f,N=m,H=p,l>=0?(v=c,_=h,w=u,I=d,E=g,A=x,O=y,B=M):(v=h,_=c,w=d,I=u,E=x,A=g,O=M,B=y)):T>=b?(R=c,C=u,N=g,H=y,c>=0?(v=h,_=l,w=d,I=f,E=x,A=m,O=M,B=p):(v=l,_=h,w=f,I=d,E=m,A=x,O=p,B=M)):(R=h,C=d,N=x,H=M,h>=0?(v=l,_=c,w=f,I=u,E=m,A=g,O=p,B=y):(v=c,_=l,w=u,I=f,E=g,A=m,O=y,B=p)),R===0)return null;let V=v/R,U=_/R,Y=1/R,$=w-V*C,tt=I-U*C,G=E-V*N,j=A-U*N,ht=O-V*H,Et=B-U*H,xt=ht*j-Et*G,Yt=$*Et-tt*ht,ye=G*tt-j*$;if(s){if(xt<0||Yt<0||ye<0)return null}else if((xt<0||Yt<0||ye<0)&&(xt>0||Yt>0||ye>0))return null;let k=xt+Yt+ye;if(k===0)return null;let at=Y*(xt*C+Yt*N+ye*H);return(k>0?at<0:at>0)?null:this.at(at/k,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fs=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pu=new Wt,es=new gr,Ta=new xn,Iu=new X,Ea=new X,Aa=new X,Ra=new X,Lu=new X,Nu=new X,Du=new X,Ca=new $t,Pa=new $t,Ia=new $t,cc=new ce,La=new ce,Uu=new X,Na=new X,Ie=class extends cn{constructor(t=new Ae,e=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){La.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(cc.fromBufferAttribute(a[c],e),o?La.addScaledVector(cc,f):La.addScaledVector(cc.sub(n),f))}n.add(La)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Ta.containsPoint(es.origin)===!1&&(es.intersectSphere(Ta,Iu)===null||es.origin.distanceToSquared(Iu)>(t.far-t.near)**2))&&(Pu.copy(r).invert(),es.copy(t.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=a[x.materialIndex],y=Math.max(x.start,d.start),M=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let S=y,T=M;S<T;S+=3){let b=o.getX(S),v=o.getX(S+1),_=o.getX(S+2);s=Da(this,p,t,n,c,h,f,b,v,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let y=o.getX(x),M=o.getX(x+1),S=o.getX(x+2);s=Da(this,a,t,n,c,h,f,y,M,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=a[x.materialIndex],y=Math.max(x.start,d.start),M=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let S=y,T=M;S<T;S+=3){let b=S,v=S+1,_=S+2;s=Da(this,p,t,n,c,h,f,b,v,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let y=x,M=x+1,S=x+2;s=Da(this,a,t,n,c,h,f,y,M,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function om(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ki,o),l===null)return null;Na.copy(o),Na.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Na);return c<e.near||c>e.far?null:{distance:c,point:Na.clone(),object:i}}function Da(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ea),i.getVertexAttribute("position",l,Aa),i.getVertexAttribute("position",c,Ra);let h=om(i,t,e,n,Ea,Aa,Ra,Uu);if(h){let f=new X;dr.getBarycoord(Uu,Ea,Aa,Ra,f),s&&(i.getVertexAttribute("uv",o,Ca),i.getVertexAttribute("uv",l,Pa),i.getVertexAttribute("uv",c,Ia),h.uv=new $t().addScaledVector(Ca,f.x).addScaledVector(Pa,f.y).addScaledVector(Ia,f.z)),r&&(i.getVertexAttribute("uv1",o,Ca),i.getVertexAttribute("uv1",l,Pa),i.getVertexAttribute("uv1",c,Ia),h.uv1=new $t().addScaledVector(Ca,f.x).addScaledVector(Pa,f.y).addScaledVector(Ia,f.z)),a&&(i.getVertexAttribute("normal",o,Lu),i.getVertexAttribute("normal",l,Nu),i.getVertexAttribute("normal",c,Du),h.normal=new X().addScaledVector(Lu,f.x).addScaledVector(Nu,f.y).addScaledVector(Du,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new X,materialIndex:0};dr.getNormal(Ea,Aa,Ra,u.normal),h.face=u,h.barycoord=f}return h}var jn=class extends We{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Se,h=Se,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ns=new xn,lm=new $t(.5,.5),Ua=new X,Ui=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],y=r[12],M=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,p-m,T-y).normalize(),s[1].setComponents(c+a,d+h,p+m,T+y).normalize(),s[2].setComponents(c+o,d+f,p+g,T+M).normalize(),s[3].setComponents(c-o,d-f,p-g,T-M).normalize(),n)s[4].setComponents(l,u,x,S).normalize(),s[5].setComponents(c-l,d-u,p-x,T-S).normalize();else if(s[4].setComponents(c-l,d-u,p-x,T-S).normalize(),e===wn)s[5].setComponents(c+l,d+u,p+x,T+S).normalize();else if(e===Ls)s[5].setComponents(l,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=lm.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new Wt,io=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(Fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var so=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ou=new Wt,mc=new gr,Fa=new xn,Oa=new X,ss=class extends cn{constructor(t=new Ae,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;Ou.copy(s).invert(),mc.copy(t.ray).applyMatrix4(Ou);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,g=d;m<g;m++){let x=c.getX(m);Oa.fromBufferAttribute(f,x),Bu(Oa,x,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,g=d;m<g;m++)Oa.fromBufferAttribute(f,m),Bu(Oa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bu(i,t,e,n,s,r,a){let o=mc.distanceSqToPoint(i);if(o<e){let l=new X;mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var vr=class extends We{constructor(t=[],e=vi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var xi=class extends We{constructor(t,e,n=zn,s,r,a,o=Se,l=Se,c,h=Jn,f=1){if(h!==Jn&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yr=class extends xi{constructor(t,e=zn,n=vi,s,r,a=Se,o=Se,l,c=Jn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_r=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Os=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tn(c,3)),this.setAttribute("normal",new Tn(h,3)),this.setAttribute("uv",new Tn(f,2));function m(g,x,p,y,M,S,T,b,v,_,R){let w=S/v,I=T/_,C=S/2,E=T/2,A=b/2,N=v+1,O=_+1,B=0,H=0,V=new X;for(let U=0;U<O;U++){let Y=U*I-E;for(let $=0;$<N;$++){let tt=$*w-C;V[g]=tt*y,V[x]=Y*M,V[p]=A,c.push(V.x,V.y,V.z),V[g]=0,V[x]=0,V[p]=b>0?1:-1,h.push(V.x,V.y,V.z),f.push($/v),f.push(1-U/_),B+=1}}for(let U=0;U<_;U++)for(let Y=0;Y<v;Y++){let $=u+Y+N*U,tt=u+Y+N*(U+1),G=u+(Y+1)+N*(U+1),j=u+(Y+1)+N*U;l.push($,tt,j),l.push(tt,G,j),H+=6}o.addGroup(d,H,R),d+=H,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var rs=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let y=p*u-a;for(let M=0;M<c;M++){let S=M*f-r;m.push(S,-y,0),g.push(0,0,1),x.push(M/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let M=y+c*p,S=y+c*(p+1),T=y+1+c*(p+1),b=y+1+c*p;d.push(M,S,b),d.push(S,T,b)}this.setIndex(d),this.setAttribute("position",new Tn(m,3)),this.setAttribute("normal",new Tn(g,3)),this.setAttribute("uv",new Tn(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ku(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ku(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Rf={clone:cs,merge:sn},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kn=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ro=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function As(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:r=t,o=2*e-n;break;case pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:a=t,l=2*n-e;break;case pc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-u*x+2*u*g-u*m,y=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*m+1,M=(-1-d)*x+(1.5+d)*g+.5*m,S=d*x-d*g;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+y*a[c+T]+M*a[l+T]+S*a[f+T];return r}},lo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},co=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ho=class extends Fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),g=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*g+a[l+x]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let g=a[c+m],x=a[l+m],p=d*u+m*2,y=f[p],M=f[p+1],S=t*u+m*2,T=h[S],b=h[S+1],v=dm(n,e,y,T,s);r[m]=Cf(v,g,M,b,x)}return r}};function Cf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function dm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Cf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=fm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=As(e,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:As(t.times,Array),values:As(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ba(t.settings)&&(n.settings={inTangents:As(t.settings.inTangents,Array),outTangents:As(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break;case uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ba(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ba(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&zp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let g=e[f+m];if(g!==e[u+m]||g!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=ja;var Oi=class extends vn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=lr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="color";var fo=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};fo.prototype.ValueTypeName="number";var po=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mr=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends vn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=lr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="vector";var go=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pf=new go,xo=class{constructor(t){this.manager=t!==void 0?t:Pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sr=class extends br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hc=new Wt,Gu=new X,Vu=new X,vo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ka=new X,za=new ln,Yn=new X,wr=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ka,za,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,za,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ka,za,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,za,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new X,Wu=new $t,Xu=new $t,Ye=class extends wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,Xu),e.subVectors(Xu,Wu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Tr=class extends wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gc=class extends vo{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new gc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ar=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Rs=-90,Cs=1,Bs=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(Rs,Cs,t,e);s.layers=this.layers,this.add(s);let r=new Ye(Rs,Cs,t,e);r.layers=this.layers,this.add(r);let a=new Ye(Rs,Cs,t,e);a.layers=this.layers,this.add(a);let o=new Ye(Rs,Cs,t,e);o.layers=this.layers,this.add(o);let l=new Ye(Rs,Cs,t,e);l.layers=this.layers,this.add(l);let c=new Ye(Rs,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},yo=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jc="\\[\\]\\.:\\/",pm=new RegExp("["+Jc+"]","g"),Kc="[^"+Jc+"]",mm="[^"+Jc.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",Kc),xm=/(WCOD+)?/.source.replace("WCOD",mm),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),_m=new RegExp("^"+gm+xm+vm+ym+"$"),Mm=["material","materials","bones","map"],Ha=["__proto__","constructor","prototype"],xc=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let e=_m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ha.includes(n)||Ha.includes(e.objectIndex)||Ha.includes(s)||Ha.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=xc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G_=new Float32Array(1);var vc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function jc(i,t,e,n){let s=bm(n);switch(e){case kc:return i*t;case Hc:return i*t/s.components*s.byteLength;case zs:return i*t/s.components*s.byteLength;case ei:return i*t*2/s.components*s.byteLength;case Hs:return i*t*2/s.components*s.byteLength;case zc:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case wo:return i*t*4/s.components*s.byteLength;case Dr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:case Ro:return Math.max(i,16)*Math.max(t,8)/4;case To:case Ao:return Math.max(i,8)*Math.max(t,8)/2;case Co:case Po:case Lo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Br:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zo:case Jo:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jo:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kr:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(i){switch(i){case nn:case Uc:return{byteLength:1,components:1};case Gi:case Fc:case Hn:return{byteLength:2,components:1};case bo:case So:return{byteLength:2,components:4};case zn:case Mo:case An:return{byteLength:4,components:1};case Oc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wm(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let g=u[d],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,km=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,bg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Sg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Dg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,c0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,y0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,I0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,L0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,N0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,O0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,k0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,V0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,X0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,q0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Z0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:Tm,alphahash_pars_fragment:Em,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Nm,batching_vertex:Dm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:km,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:$m,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:Km,emissivemap_fragment:jm,emissivemap_pars_fragment:Qm,colorspace_fragment:tg,colorspace_pars_fragment:eg,envmap_fragment:ng,envmap_common_pars_fragment:ig,envmap_pars_fragment:sg,envmap_pars_vertex:rg,envmap_physical_pars_fragment:gg,envmap_vertex:ag,fog_vertex:og,fog_pars_vertex:lg,fog_fragment:cg,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:fg,lights_lambert_fragment:dg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:vg,lights_phong_fragment:yg,lights_phong_pars_fragment:_g,lights_physical_fragment:Mg,lights_physical_pars_fragment:bg,lights_fragment_begin:Sg,lights_fragment_maps:wg,lights_fragment_end:Tg,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Pg,map_fragment:Ig,map_pars_fragment:Lg,map_particle_fragment:Ng,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:kg,morphtarget_pars_vertex:zg,morphtarget_vertex:Hg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Kg,opaque_fragment:jg,packing:Qg,premultiplied_alpha_fragment:t0,project_vertex:e0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:o0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:f0,skinnormal_vertex:d0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:x0,transmission_fragment:v0,transmission_pars_fragment:y0,uv_pars_fragment:_0,uv_pars_vertex:M0,uv_vertex:b0,worldpos_vertex:S0,background_vert:w0,background_frag:T0,backgroundCube_vert:E0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:P0,depth_frag:I0,distance_vert:L0,distance_frag:N0,equirect_vert:D0,equirect_frag:U0,linedashed_vert:F0,linedashed_frag:O0,meshbasic_vert:B0,meshbasic_frag:k0,meshlambert_vert:z0,meshlambert_frag:H0,meshmatcap_vert:G0,meshmatcap_frag:V0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:$0,meshphysical_frag:Z0,meshtoon_vert:J0,meshtoon_frag:K0,points_vert:j0,points_frag:Q0,shadow_vert:tx,shadow_frag:ex,sprite_vert:nx,sprite_frag:ix},Vr=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Os(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:as});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=Pe),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},sl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Ie(new Os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rl(i,t,e){return new Vr(i,{minFilter:yi,generateMipmaps:t,type:Hn,colorSpace:is,depthBuffer:e})}function Vs(i,t,e){return new En({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Ze,blending:as,depthTest:!1,depthWrite:!1})}function If(i){return Vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Lf(i){return Vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sx=256,Nf=256,rx=512,eh=class{constructor(t){this._cubeMapGenerator=new sl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(el(6/r),16),sx),o=Math.min(2*a,Nf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rl(a,!1,!1),n.texture.minFilter=Pe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ax());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vi||t.mapping===Hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(el(s),Nf),rx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ax(){return Vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Dt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},si={basic:{uniforms:sn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:sn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:sn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:sn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:sn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:sn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:sn([Dt.points,Dt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:sn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:sn([Dt.common,Dt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:sn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:sn([Dt.sprite,Dt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:sn([Dt.common,Dt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:sn([Dt.lights,Dt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};si.physical={uniforms:sn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var nl={r:0,b:0,g:0},ox=new Wt,Qf=new Kt;Qf.set(-1,0,0,0,1,0,0,0,1);function lx(i,t,e,n,s,r){let a=new ie(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function g(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let v=b.mapping;(v===vi||v===Hi||v===Lr||v===Nr)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(T):b=t.get(b)}return b}function x(T){let b=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let _=T.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==_){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new eh(i)),v.renderTarget=m.fromTexture(b,_,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function p(T){let b=!1,v=g(T);v===null?M(a,o):v&&v.isColor&&(M(v,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,b){let v=g(b);v&&v.isCubeTexture?(c===void 0&&(c=new Ie(new Os(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:cs(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qf),c.material.toneMapped=ue.getTransfer(v.colorSpace)!==ve,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ie(new rs(2,2),new En({name:"BackgroundMaterial",uniforms:cs(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ue.getTransfer(v.colorSpace)!==ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,b){T.getRGB(nl,Zc(i)),e.buffers.color.setClear(nl.r,nl.g,nl.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:p,addToRenderList:y,dispose:S}}function cx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,C,E,A,N){let O=!1,B=f(I,A,E,C);r!==B&&(r=B,c(r.object)),O=d(I,A,E,N),O&&m(I,A,E,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,S(I,C,E,A),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,C,E,A){let N=A.wireframe===!0,O=n[C.id];O===void 0&&(O={},n[C.id]=O);let B=I.isInstancedMesh===!0?I.id:0,H=O[B];H===void 0&&(H={},O[B]=H);let V=H[E.id];V===void 0&&(V={},H[E.id]=V);let U=V[N];return U===void 0&&(U=u(l()),V[N]=U),U}function u(I){let C=[],E=[],A=[];for(let N=0;N<e;N++)C[N]=0,E[N]=0,A[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:A,object:I,attributes:{},index:null}}function d(I,C,E,A){let N=r.attributes,O=C.attributes,B=0,H=E.getAttributes();for(let V in H)if(H[V].location>=0){let Y=N[V],$=O[V];if($===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),Y===void 0||Y.attribute!==$||$&&Y.data!==$.data)return!0;B++}return r.attributesNum!==B||r.index!==A}function m(I,C,E,A){let N={},O=C.attributes,B=0,H=E.getAttributes();for(let V in H)if(H[V].location>=0){let Y=O[V];Y===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor));let $={};$.attribute=Y,Y&&Y.data&&($.data=Y.data),N[V]=$,B++}r.attributes=N,r.attributesNum=B,r.index=A}function g(){let I=r.newAttributes;for(let C=0,E=I.length;C<E;C++)I[C]=0}function x(I){p(I,0)}function p(I,C){let E=r.newAttributes,A=r.enabledAttributes,N=r.attributeDivisors;E[I]=1,A[I]===0&&(i.enableVertexAttribArray(I),A[I]=1),N[I]!==C&&(i.vertexAttribDivisor(I,C),N[I]=C)}function y(){let I=r.newAttributes,C=r.enabledAttributes;for(let E=0,A=C.length;E<A;E++)C[E]!==I[E]&&(i.disableVertexAttribArray(E),C[E]=0)}function M(I,C,E,A,N,O,B){B===!0?i.vertexAttribIPointer(I,C,E,N,O):i.vertexAttribPointer(I,C,E,A,N,O)}function S(I,C,E,A){g();let N=A.attributes,O=E.getAttributes(),B=C.defaultAttributeValues;for(let H in O){let V=O[H];if(V.location>=0){let U=N[H];if(U===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(U=I.instanceColor)),U!==void 0){let Y=U.normalized,$=U.itemSize,tt=t.get(U);if(tt===void 0)continue;let G=tt.buffer,j=tt.type,ht=tt.bytesPerElement,Et=j===i.INT||j===i.UNSIGNED_INT||U.gpuType===Mo;if(U.isInterleavedBufferAttribute){let xt=U.data,Yt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ye=U.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let k=0;k<V.locationSize;k++)p(V.location+k,xt.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let k=0;k<V.locationSize;k++)x(V.location+k);i.bindBuffer(i.ARRAY_BUFFER,G);for(let k=0;k<V.locationSize;k++)M(V.location+k,$/V.locationSize,j,Y,Yt*ht,(ye+$/V.locationSize*k)*ht,Et)}else{if(U.isInstancedBufferAttribute){for(let xt=0;xt<V.locationSize;xt++)p(V.location+xt,U.meshPerAttribute);I.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let xt=0;xt<V.locationSize;xt++)x(V.location+xt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let xt=0;xt<V.locationSize;xt++)M(V.location+xt,$/V.locationSize,j,Y,$*ht,$/V.locationSize*xt*ht,Et)}}else if(B!==void 0){let Y=B[H];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(V.location,Y);break;case 3:i.vertexAttrib3fv(V.location,Y);break;case 4:i.vertexAttrib4fv(V.location,Y);break;default:i.vertexAttrib1fv(V.location,Y)}}}}y()}function T(){R();for(let I in n){let C=n[I];for(let E in C){let A=C[E];for(let N in A){let O=A[N];for(let B in O)h(O[B].object),delete O[B];delete A[N]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let C=n[I.id];for(let E in C){let A=C[E];for(let N in A){let O=A[N];for(let B in O)h(O[B].object),delete O[B];delete A[N]}}delete n[I.id]}function v(I){for(let C in n){let E=n[C];for(let A in E){let N=E[A];if(N[I.id]===void 0)continue;let O=N[I.id];for(let B in O)h(O[B].object),delete O[B];delete N[I.id]}}}function _(I){for(let C in n){let E=n[C],A=I.isInstancedMesh===!0?I.id:0,N=E[A];if(N!==void 0){for(let O in N){let B=N[O];for(let H in B)h(B[H].object),delete B[H];delete N[O]}delete E[A],Object.keys(E).length===0&&delete n[C]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function hx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ux(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Gn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==nn&&v!==An&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:b}}function fx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let y=r?0:n,M=y*4,S=p.clippingState||null;l.value=S,S=h(m,u,M,d);for(let T=0;T!==M;++T)S[T]=e[T];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+g*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let M=0,S=d;M!==g;++M,S+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}var Df=256,dx=3,px=20,td=256,ed=16,mx=3,gx=new X,xx=new ie,al=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=gx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(xx));let x=new Bs(n,s,h);return x.position.copy(o),x.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Df,el(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Hi?this._setSize(t.image.length===0?Df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rl(t,!1,!1),n=Math.log2(t)-dx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vx(),this._integrationMaterial=yx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ed);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-mx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(td*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function vx(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${td}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yx(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ed}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _x(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${px}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Mx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Lr||d===Nr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let g=new Vr(m.height);return g.fromEquirectangularTexture(i,u),t.set(u,g),u.addEventListener("dispose",c),o(g.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Lr||d===Nr,g=d===vi||d===Hi;if(m||g){let x=e.get(u),p=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new al(i)),x=m?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let y=u.image;return m&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new al(i)),x=m?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,d){return d===Lr?u.mapping=vi:d===Nr&&(u.mapping=Hi),u}function l(u){let d=0,m=6;for(let g=0;g<m;g++)u[g]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function bx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(m){let g=m.attributes;for(let x in g)t.update(g[x],i.ARRAY_BUFFER)}function f(m){let g=m.index,x=m.attributes.position,p=0;if(x===void 0)return;let y=g!==null?g.count:x.count-1,M=x.count>=65535?mr:pr,S=new M(Math.ceil(y/3)*6,1),T=S.array;if(g!==null){let v=g.array;p=g.version;for(let _=0,R=0;_<y;_+=3){let w=v[_+0],I=v[_+1],C=v[_+2];T[R++]=w,T[R++]=I,T[R++]=I,T[R++]=C,T[R++]=C,T[R++]=w}}else{p=x.version;for(let v=0,_=0;v<y;v+=3){let R=v+0,w=v+1,I=v+2;T[_++]=R,T[_++]=w,T[_++]=w,T[_++]=I,T[_++]=I,T[_++]=R}}S.version=p;let b=r.get(m);b&&t.remove(b),r.set(m,S)}function u(m){let g=r.get(m);if(g){let x=m.index;x!==null&&g.version<x.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function wx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Tx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),g===!0&&(M=3);let S=o.attributes.position.count*M,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*T*4*f),v=new ur(b,S,T,f);v.type=An,v.needsUpdate=!0;let _=M*4;for(let w=0;w<f;w++){let I=x[w],C=p[w],E=y[w],A=S*T*4*w;for(let N=0;N<I.count;N++){let O=N*_;d===!0&&(s.fromBufferAttribute(I,N),b[A+O+0]=s.x,b[A+O+1]=s.y,b[A+O+2]=s.z,b[A+O+3]=0),m===!0&&(s.fromBufferAttribute(C,N),b[A+O+4]=s.x,b[A+O+5]=s.y,b[A+O+6]=s.z,b[A+O+7]=0),g===!0&&(s.fromBufferAttribute(E,N),b[A+O+8]=s.x,b[A+O+9]=s.y,b[A+O+10]=s.z,b[A+O+11]=E.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new $t(S,T)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ax(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Rx={[Ec]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function Cx(i,t,e,n,s,r){let a=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Tn([0,2,0,0,2,0],2));let f=new kn({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(h,f),d=new Tr(-1,1,1,-1,0,1),m=null,g=null,x=!1,p,y=null,M=[],S=!1,T=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let _=0;_<M.length;_++){let R=M[_];R.setSize&&R.setSize(b,v)}},this.setEffects=function(b){M=b,S=M.length>0&&M[0].isRenderPass===!0;let v=a.width,_=a.height;M.length>0&&o===null&&(o=new $e(v,_,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new $e(v,_,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new xi(v,_),r===!0&&(c.format=ti,c.type=ls)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(v,_),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,v){if(x||b.toneMapping===Qn&&M.length===0)return!1;if(y=v,v!==null){let _=v.width,R=v.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return S===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Qn,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=p,x=!0;let v=performance.now(),_=(v-T)/1e3;T=v;let R=a,w=o;for(let I=0;I<M.length;I++){let C=M[I];C.enabled!==!1&&(C.render(b,w,R,_),C.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(m!==b.outputColorSpace||g!==b.toneMapping){m=b.outputColorSpace,g=b.toneMapping,f.defines={},ue.getTransfer(m)===ve&&(f.defines.SRGB_TRANSFER="");let I=Rx[g];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(y),b.render(u,d),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var nd=new We,id=new xi(1,1),sd=new yr(1),rd=new ur,ad=new no,od=new vr,Uf=[],Ff=[],Of=new Float32Array(16),Bf=new Float32Array(9),kf=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ll(i,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;kf.set(n),i.uniformMatrix2fv(this.addr,!1,kf),ze(e,n)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Bf.set(n),i.uniformMatrix3fv(this.addr,!1,Bf),ze(e,n)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Of.set(n),i.uniformMatrix4fv(this.addr,!1,Of),ze(e,n)}}function Ox(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function cl(i){return i.version===0&&(i.compareFunction=Xc,i.needsUpdate=!0),i}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cl(id):r=nd,e.setTexture2D(t||r,s)}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ad,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cl(sd):r=od,e.setTextureCube(t||r,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rd,s)}function Zx(i){switch(i){case 5126:return Px;case 35664:return Ix;case 35665:return Lx;case 35666:return Nx;case 35674:return Dx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return kx;case 35669:case 35673:return zx;case 5125:return Hx;case 36294:return Gx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return $x}}function Jx(i,t){i.uniform1fv(this.addr,t)}function Kx(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function jx(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function Qx(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function tv(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ev(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nv(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function iv(i,t){i.uniform1iv(this.addr,t)}function sv(i,t){i.uniform2iv(this.addr,t)}function rv(i,t){i.uniform3iv(this.addr,t)}function av(i,t){i.uniform4iv(this.addr,t)}function ov(i,t){i.uniform1uiv(this.addr,t)}function lv(i,t){i.uniform2uiv(this.addr,t)}function cv(i,t){i.uniform3uiv(this.addr,t)}function hv(i,t){i.uniform4uiv(this.addr,t)}function uv(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cl(id):a=nd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function fv(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ad,r[a])}function dv(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cl(sd):a=od;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function pv(i,t,e){let n=this.cache,s=t.length,r=ll(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rd,r[a])}function mv(i){switch(i){case 5126:return Jx;case 35664:return Kx;case 35665:return jx;case 35666:return Qx;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return av;case 5125:return ov;case 36294:return lv;case 36295:return cv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return pv}}var nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zx(e.type)}},ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mv(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function zf(i,t){i.seq.push(t),i.map[t.id]=t}function gv(i,t,e){let n=i.name,s=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),a=Qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zf(e,c===void 0?new nh(o,i,t):new ih(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new sh(o),zf(e,f)),e=f}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);gv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xv=37297,vv=0;function yv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gf=new Kt;function _v(i){ue._getMatrix(Gf,ue.workingColorSpace,i);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case cr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+yv(i.getShaderSource(t),o)}else return r}function Mv(i,t){let e=_v(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bv={[Ec]:"Linear",[Ac]:"Reinhard",[Rc]:"Cineon",[Cc]:"ACESFilmic",[Ic]:"AgX",[Lc]:"Neutral",[Pc]:"Custom"};function Sv(i,t){let e=bv[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var il=new X;function wv(){ue.getLuminanceCoefficients(il);let i=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function Ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Av(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gr(i){return i!==""}function Wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(Rv,Cv)}function Cv(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rh(e)}var Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(i){return i.replace(Pv,Iv)}function Iv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Lv={[Rr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Nv(i){return Lv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dv={[Hi]:"ENVMAP_MODE_REFRACTION"};function Uv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fv={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function Ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fv[i.combine]||"ENVMAP_BLENDING_NONE"}function Bv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Nv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Uv(e),f=Ov(e),u=Tv(e),d=Ev(r),m=s.createProgram(),g,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Gr).join(`
`),g.length>0&&(g+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Gr).join(`
`),x.length>0&&(x+=`
`)):(g=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),x=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Mv("linearToOutputTexel",e.outputColorSpace),wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),a=rh(a),a=Wf(a,e),a=Xf(a,e),o=rh(o),o=Wf(o,e),o=Xf(o,e),a=qf(a),o=qf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",e.glslVersion===ni?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ni?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=p+g+a,M=p+x+o,S=Hf(s,s.VERTEX_SHADER,y),T=Hf(s,s.FRAGMENT_SHADER,M);s.attachShader(m,S),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(w){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(S)||"",E=s.getShaderInfoLog(T)||"",A=I.trim(),N=C.trim(),O=E.trim(),B=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,T);else{let V=Vf(s,S,"vertex"),U=Vf(s,T,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+A+`
`+V+`
`+U)}else A!==""?ee("WebGLProgram: Program Info Log:",A):(N===""||O==="")&&(H=!1);H&&(w.diagnostics={runnable:B,programLog:A,vertexShader:{log:N,prefix:g},fragmentShader:{log:O,prefix:x}})}s.deleteShader(S),s.deleteShader(T),v=new Gs(s,m),_=Av(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,xv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var kv=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oh(t),e.set(t,n)),n}},oh=class{constructor(t){this.id=kv++,this.code=t,this.usedTimes=0}};function zv(i){return i===ei||i===Br||i===kr}function Hv(i,t,e,n,s,r){let a=new fr,o=new ah,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,_,R,w,I,C){let E=w.fog,A=I.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||N,O),H=u[v.type],V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&ee("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let U=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,Y=U!==void 0?U.length:0,$=0;A.morphAttributes.position!==void 0&&($=1),A.morphAttributes.normal!==void 0&&($=2),A.morphAttributes.color!==void 0&&($=3);let tt,G,j,ht;if(H){let Nt=si[H];tt=Nt.vertexShader,G=Nt.fragmentShader}else{tt=v.vertexShader,G=v.fragmentShader;let Nt=o.getVertexShaderStage(v),re=o.getFragmentShaderStage(v);o.update(v,Nt,re),j=Nt.id,ht=re.id}let Et=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Yt=I.isInstancedMesh===!0,ye=I.isBatchedMesh===!0,k=!!v.map,at=!!v.matcap,dt=!!B,Mt=dt&&B.isPMREMTexture===!0,It=!!v.aoMap,gt=!!v.lightMap,pt=!!v.bumpMap&&v.wireframe===!1,Pt=!!v.normalMap,yt=!!v.displacementMap,Qt=!!v.emissiveMap,le=!!v.metalnessMap,Xt=!!v.roughnessMap,Ht=v.anisotropy>0,F=v.clearcoat>0,Rt=v.diffuseRoughness>0,ut=v.dispersion>0,ft=v.retroreflectivity>0,rt=v.iridescence>0,Ft=v.sheen>0,_t=v.transmission>0,At=Ht&&!!v.anisotropyMap,D=F&&!!v.clearcoatMap,P=F&&!!v.clearcoatNormalMap,Z=F&&!!v.clearcoatRoughnessMap,ot=Rt&&!!v.diffuseRoughnessMap,nt=rt&&!!v.iridescenceMap,mt=rt&&!!v.iridescenceThicknessMap,bt=Ft&&!!v.sheenColorMap,it=Ft&&!!v.sheenRoughnessMap,st=!!v.specularMap,St=!!v.specularColorMap,Ot=!!v.specularIntensityMap,z=_t&&!!v.transmissionMap,et=_t&&!!v.thicknessMap,lt=!!v.gradientMap,vt=!!v.alphaMap,Ct=v.alphaTest>0,Lt=!!v.alphaHash,Zt=!!v.extensions,ct=Qn;v.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(ct=i.toneMapping);let se=Mt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Vt={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:tt,fragmentShader:G,defines:v.defines,customVertexShaderID:j,customFragmentShaderID:ht,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:ye,batchingColor:ye&&I._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&I.instanceColor!==null,instancingMorph:Yt&&I.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:k,matcap:at,envMap:dt,envMapMode:dt&&B.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?se.length-1:null,envMapSize:Mt?se[0].width:null,aoMap:It,lightMap:gt,bumpMap:pt,normalMap:Pt,displacementMap:yt,emissiveMap:Qt,normalMapObjectSpace:Pt&&v.normalMapType===mf,normalMapTangentSpace:Pt&&v.normalMapType===Gc,packedNormalMap:Pt&&v.normalMapType===Gc&&zv(v.normalMap.format),metalnessMap:le,roughnessMap:Xt,anisotropy:Ht,anisotropyMap:At,clearcoat:F,clearcoatMap:D,clearcoatNormalMap:P,clearcoatRoughnessMap:Z,diffuseRoughness:Rt,diffuseRoughnessMap:ot,dispersion:ut,retroreflection:ft,iridescence:rt,iridescenceMap:nt,iridescenceThicknessMap:mt,sheen:Ft,sheenColorMap:bt,sheenRoughnessMap:it,specularMap:st,specularColorMap:St,specularIntensityMap:Ot,transmission:_t,transmissionMap:z,thicknessMap:et,gradientMap:lt,opaque:v.transparent===!1&&v.blending===zi&&v.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:Lt,combine:v.combine,mapUv:k&&d(v.map.channel),aoMapUv:It&&d(v.aoMap.channel),lightMapUv:gt&&d(v.lightMap.channel),bumpMapUv:pt&&d(v.bumpMap.channel),normalMapUv:Pt&&d(v.normalMap.channel),displacementMapUv:yt&&d(v.displacementMap.channel),emissiveMapUv:Qt&&d(v.emissiveMap.channel),metalnessMapUv:le&&d(v.metalnessMap.channel),roughnessMapUv:Xt&&d(v.roughnessMap.channel),anisotropyMapUv:At&&d(v.anisotropyMap.channel),clearcoatMapUv:D&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:P&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(v.sheenRoughnessMap.channel),specularMapUv:st&&d(v.specularMap.channel),specularColorMapUv:St&&d(v.specularColorMap.channel),specularIntensityMapUv:Ot&&d(v.specularIntensityMap.channel),transmissionMapUv:z&&d(v.transmissionMap.channel),thicknessMapUv:et&&d(v.thicknessMap.channel),alphaMapUv:vt&&d(v.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Pt||Ht),vertexNormals:!!A.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!A.attributes.uv&&(k||vt),fog:!!E,useFog:v.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||A.attributes.normal===void 0&&Pt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:$,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:k&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===ve,decodeVideoTextureEmissive:Qt&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Je,flipSided:v.side===Ze,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function g(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(x(_,v),p(_,v)),_.push(v.customProgramCacheKey),_.join()}function x(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function p(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let _=u[v.type],R;if(_){let w=si[_];R=Rf.clone(w.uniforms)}else R=v.uniforms;return R}function M(v,_){let R=h.get(_);return R!==void 0?++R.usedTimes:(R=new Bv(i,_,v,s),c.push(R),h.set(_,R)),R}function S(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:b}}function Gv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,g,x,p){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=a(u),y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=x,y.group=p),t++,y}function l(u,d,m,g,x,p,y){y.reversedDepth===!0&&(x=-x);let M=o(u,d,m,g,x,p);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(u,d,m,g,x,p){let y=o(u,d,m,g,x,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||Vv),n.length>1&&n.sort(d||$f),s.length>1&&s.sort(d||$f)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Wv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Zf,i.set(n,[a])):s>=r.length?(a=new Zf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new ie};break;case"SpotLight":e={position:new X,direction:new X,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yv=0;function $v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zv(i){let t=new Xv,e=qv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Wt,a=new Wt;function o(c){let h=0,f=0,u=0,d=0,m=0,g=0,x=0,p=0,y=0,M=0,S=0,T=0,b=0,v=0,_=0,R=0;c.sort($v);for(let I=0,C=c.length;I<C;I++){let E=c[I],A=E.color,N=E.intensity,O=E.distance,B=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ei?B=E.shadow.map.texture:B=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=A.r*N,f+=A.g*N,u+=A.b*N;else if(E.isSunLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,U=e.get(E);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=U,n.sunShadowMap[m]=B;let Y=V.getViewportCount();for(let $=0;$<Y;$++)n.sunShadowMatrix[g+$]=V.getMatrix($),n.sunShadowCascade[g+$]=V._cascadeData[$];g+=Y,m++}n.sun[d]=H,d++}else if(E.isDirectionalLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,U=e.get(E);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.directionalShadow[x]=U,n.directionalShadowMap[x]=B,n.directionalShadowMatrix[x]=E.shadow.matrix,T++}n.directional[x]=H,x++}else if(E.isSpotLight){let H=t.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(A).multiplyScalar(N),H.distance=O,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[y]=H;let V=E.shadow;if(E.map&&(n.spotLightMap[_]=E.map,_++,V.updateMatrices(E),E.castShadow&&R++),n.spotLightMatrix[y]=V.matrix,E.castShadow){let U=e.get(E);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.spotShadow[y]=U,n.spotShadowMap[y]=B,v++}y++}else if(E.isRectAreaLight){let H=t.get(E);H.color.copy(A).multiplyScalar(N),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[M]=H,M++}else if(E.isPointLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let V=E.shadow,U=e.get(E);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,n.pointShadow[p]=U,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=E.shadow.matrix,b++}n.point[p]=H,p++}else if(E.isHemisphereLight){let H=t.get(E);H.skyColor.copy(E.color).multiplyScalar(N),H.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[S]=H,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let w=n.hash;(w.sunLength!==d||w.directionalLength!==x||w.pointLength!==p||w.spotLength!==y||w.rectAreaLength!==M||w.hemiLength!==S||w.numSunShadows!==m||w.numDirectionalShadows!==T||w.numPointShadows!==b||w.numSpotShadows!==v||w.numSpotMaps!==_)&&(n.sun.length=d,n.directional.length=x,n.spot.length=y,n.rectArea.length=M,n.point.length=p,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,w.sunLength=d,w.directionalLength=x,w.pointLength=p,w.spotLength=y,w.rectAreaLength=M,w.hemiLength=S,w.numSunShadows=m,w.numDirectionalShadows=T,w.numPointShadows=b,w.numSpotShadows=v,w.numSpotMaps=_,n.version=Yv++)}function l(c,h){let f=0,u=0,d=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let S=c[y];if(S.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(S.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function Jf(i){let t=new Zv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Jv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Jf(i),t.set(s,[o])):r>=a.length?(o=new Jf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],ty=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Kf=new Wt,Hr=new X,th=new X;function ey(i,t,e){let n=new Ui,s=new $t,r=new $t,a=new ce,o=new ro,l=new ao,c={},h=e.maxTextureSize,f={[ki]:Ze,[Ze]:ki,[Je]:Je},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Kv,fragmentShader:jv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ae;m.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ie(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let p=this.type;this.render=function(b,v,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===$u&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(as),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let E=p!==this.type;E&&v.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(N=>N.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,N=b.length;A<N;A++){let O=b[A],B=O.shadow;if(B===void 0){ee("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let H=B.getFrameExtents();s.multiply(H),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,B.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||E===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ks){if(O.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new $e(s.x,s.y,{format:ei,type:Hn,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new xi(s.x,s.y,An),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=Jn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Se,B.map.depthTexture.magFilter=Se}else O.isPointLight?(B.map=new Vr(s.x),B.map.depthTexture=new yr(s.x,zn)):(B.map=new $e(s.x,s.y),B.map.depthTexture=new xi(s.x,s.y,zn)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=Jn,this.type===Rr?(B.map.depthTexture.compareFunction=V?Wc:Vc,B.map.depthTexture.minFilter=Pe,B.map.depthTexture.magFilter=Pe):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Se,B.map.depthTexture.magFilter=Se);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let U=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,_);let Y=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:_.layers;for(let $=0;$<U;$++){let tt=B.getCamera($);if(O.isPointLight){let G=B.camera,j=B.matrix,ht=O.distance||G.far;ht!==G.far&&(G.far=ht,G.updateProjectionMatrix()),Hr.setFromMatrixPosition(O.matrixWorld),G.position.copy(Hr),th.copy(G.position),th.add(Qv[$]),G.up.copy(ty[$]),G.lookAt(th),G.updateMatrixWorld(),j.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Kf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Kf,G.coordinateSystem,G.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,$),i.clear();else{$===0&&(i.setRenderTarget(B.map),i.clear());let G=B.getViewport($);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),C.viewport(a)}n=B.getFrustum($),S(v,_,tt,O,Y,this.type)}B.isPointLightShadow!==!0&&this.type===ks&&y(B,_),B.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(R,w,I)};function y(b,v){let _=t.update(g);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new $e(s.x,s.y,{format:ei,type:Hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,_,u,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,_,d,g,null)}function M(b,v,_,R){let w=null,I=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)w=I;else if(w=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=w.uuid,E=v.uuid,A=c[C];A===void 0&&(A={},c[C]=A);let N=A[E];N===void 0&&(N=w.clone(),A[E]=N,v.addEventListener("dispose",T)),w=N}if(w.visible=v.visible,w.wireframe=v.wireframe,R===ks?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:f[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,_.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=i.properties.get(w);C.light=_}return w}function S(b,v,_,R,w,I){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===ks)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let A=t.update(b),N=b.material;if(Array.isArray(N)){let O=A.groups;for(let B=0,H=O.length;B<H;B++){let V=O[B],U=N[V.materialIndex];if(U&&U.visible){let Y=M(b,U,R,I);b.onBeforeShadow(i,b,v,_,A,Y,V),i.renderBufferDirect(_,null,A,Y,b,V),b.onAfterShadow(i,b,v,_,A,Y,V)}}}else if(N.visible){let O=M(b,N,R,I);b.onBeforeShadow(i,b,v,_,A,O,null),i.renderBufferDirect(_,null,A,O,b,null),b.onAfterShadow(i,b,v,_,A,O,null)}}let E=b.children;for(let A=0,N=E.length;A<N;A++)S(E[A],v,_,R,w,I)}function T(b){b.target.removeEventListener("dispose",T);for(let _ in c){let R=c[_],w=b.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function ny(i,t){function e(){let z=!1,et=new ce,lt=null,vt=new ce(0,0,0,0);return{setMask:function(Ct){lt!==Ct&&!z&&(i.colorMask(Ct,Ct,Ct,Ct),lt=Ct)},setLocked:function(Ct){z=Ct},setClear:function(Ct,Lt,Zt,ct,se){se===!0&&(Ct*=ct,Lt*=ct,Zt*=ct),et.set(Ct,Lt,Zt,ct),vt.equals(et)===!1&&(i.clearColor(Ct,Lt,Zt,ct),vt.copy(et))},reset:function(){z=!1,lt=null,vt.set(-1,0,0,0)}}}function n(){let z=!1,et=!1,lt=null,vt=null,Ct=null;return{setReversed:function(Lt){if(et!==Lt){let Zt=t.get("EXT_clip_control");Lt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),et=Lt;let ct=Ct;Ct=null,this.setClear(ct)}},getReversed:function(){return et},setTest:function(Lt){Lt?xt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(Lt){lt!==Lt&&!z&&(i.depthMask(Lt),lt=Lt)},setFunc:function(Lt){if(et&&(Lt=Ef[Lt]),vt!==Lt){switch(Lt){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Is:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Lt}},setLocked:function(Lt){z=Lt},setClear:function(Lt){Ct!==Lt&&(Ct=Lt,et&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){z=!1,lt=null,vt=null,Ct=null,et=!1}}}function s(){let z=!1,et=null,lt=null,vt=null,Ct=null,Lt=null,Zt=null,ct=null,se=null;return{setTest:function(Vt){z||(Vt?xt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(Vt){et!==Vt&&!z&&(i.stencilMask(Vt),et=Vt)},setFunc:function(Vt,Nt,re){(lt!==Vt||vt!==Nt||Ct!==re)&&(i.stencilFunc(Vt,Nt,re),lt=Vt,vt=Nt,Ct=re)},setOp:function(Vt,Nt,re){(Lt!==Vt||Zt!==Nt||ct!==re)&&(i.stencilOp(Vt,Nt,re),Lt=Vt,Zt=Nt,ct=re)},setLocked:function(Vt){z=Vt},setClear:function(Vt){se!==Vt&&(i.clearStencil(Vt),se=Vt)},reset:function(){z=!1,et=null,lt=null,vt=null,Ct=null,Lt=null,Zt=null,ct=null,se=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],g=null,x=!1,p=null,y=null,M=null,S=null,T=null,b=null,v=null,_=new ie(0,0,0),R=0,w=!1,I=null,C=null,E=null,A=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=H>=2);let U=null,Y={},$=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),G=new ce().fromArray($),j=new ce().fromArray(tt);function ht(z,et,lt,vt){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(z,Lt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<lt;Zt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(et+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let Et={};Et[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Ii),Pt(!1),yt(yc),xt(i.CULL_FACE),gt(as);function xt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Yt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ye(z,et){return z===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===et&&u[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),u[i.DRAW_FRAMEBUFFER]=et,u[i.READ_FRAMEBUFFER]=et,!0):u[z]===et?!1:(i.bindFramebuffer(z,et),u[z]=et,!0)}function k(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),u[z]||null}function at(z,et){let lt=m,vt=!1;if(z){lt=d.get(et),lt===void 0&&(lt=[],d.set(et,lt));let Ct=z.textures;if(lt.length!==Ct.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Zt=Ct.length;Lt<Zt;Lt++)lt[Lt]=i.COLOR_ATTACHMENT0+Lt;lt.length=Ct.length,vt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(lt)}function dt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Mt={[os]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[Ju]:i.FUNC_REVERSE_SUBTRACT};Mt[Ku]=i.MIN,Mt[ju]=i.MAX;let It={[Pr]:i.ZERO,[Ir]:i.ONE,[Qu]:i.SRC_COLOR,[Sc]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[tf]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[hf]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(z,et,lt,vt,Ct,Lt,Zt,ct,se,Vt){if(z===as){x===!0&&(Yt(i.BLEND),x=!1);return}if(x===!1&&(xt(i.BLEND),x=!0),z!==Cr){if(z!==p||Vt!==w){if((y!==os||T!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,T=os),Vt)switch(z){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",z);break}else switch(z){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",z);break}M=null,S=null,b=null,v=null,_.set(0,0,0),R=0,p=z,w=Vt}return}Ct=Ct||et,Lt=Lt||lt,Zt=Zt||vt,(et!==y||Ct!==T)&&(i.blendEquationSeparate(Mt[et],Mt[Ct]),y=et,T=Ct),(lt!==M||vt!==S||Lt!==b||Zt!==v)&&(i.blendFuncSeparate(It[lt],It[vt],It[Lt],It[Zt]),M=lt,S=vt,b=Lt,v=Zt),(ct.equals(_)===!1||se!==R)&&(i.blendColor(ct.r,ct.g,ct.b,se),_.copy(ct),R=se),p=z,w=!1}function pt(z,et){z.side===Je?Yt(i.CULL_FACE):xt(i.CULL_FACE);let lt=z.side===Ze;et&&(lt=!lt),Pt(lt),z.blending===zi&&z.transparent===!1?gt(as):gt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let vt=z.stencilWrite;o.setTest(vt),vt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),le(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function yt(z){z!==qu?(xt(i.CULL_FACE),z!==C&&(z===yc?i.cullFace(i.BACK):z===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),C=z}function Qt(z){z!==E&&(B&&i.lineWidth(z),E=z)}function le(z,et,lt){z?(xt(i.POLYGON_OFFSET_FILL),(A!==et||N!==lt)&&(A=et,N=lt,a.getReversed()&&(et=-et,lt=-lt),i.polygonOffset(et,lt))):Yt(i.POLYGON_OFFSET_FILL)}function Xt(z){z?xt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function Ht(z){z===void 0&&(z=i.TEXTURE0+O-1),U!==z&&(i.activeTexture(z),U=z)}function F(z,et,lt){lt===void 0&&(U===null?lt=i.TEXTURE0+O-1:lt=U);let vt=Y[lt];vt===void 0&&(vt={type:void 0,texture:void 0},Y[lt]=vt),(vt.type!==z||vt.texture!==et)&&(U!==lt&&(i.activeTexture(lt),U=lt),i.bindTexture(z,et||Et[z]),vt.type=z,vt.texture=et)}function Rt(){let z=Y[U];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(z){Jt("WebGLState:",z)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(z){Jt("WebGLState:",z)}}function rt(){try{i.texSubImage2D(...arguments)}catch(z){Jt("WebGLState:",z)}}function Ft(){try{i.texSubImage3D(...arguments)}catch(z){Jt("WebGLState:",z)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Jt("WebGLState:",z)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Jt("WebGLState:",z)}}function D(){try{i.texStorage2D(...arguments)}catch(z){Jt("WebGLState:",z)}}function P(){try{i.texStorage3D(...arguments)}catch(z){Jt("WebGLState:",z)}}function Z(){try{i.texImage2D(...arguments)}catch(z){Jt("WebGLState:",z)}}function ot(){try{i.texImage3D(...arguments)}catch(z){Jt("WebGLState:",z)}}function nt(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function mt(z,et){f[z]!==et&&(i.pixelStorei(z,et),f[z]=et)}function bt(z){G.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),G.copy(z))}function it(z){j.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function st(z,et){let lt=c.get(et);lt===void 0&&(lt=new WeakMap,c.set(et,lt));let vt=lt.get(z);vt===void 0&&(vt=i.getUniformBlockIndex(et,z.name),i.uniformBlockBinding(et,vt,vt),lt.set(z,vt))}function St(z,et,lt){let Ct=c.get(et).get(z);l[Ct]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,lt),l[Ct]=lt)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},U=null,Y={},u={},l={},d=new WeakMap,m=[],g=null,x=!1,p=null,y=null,M=null,S=null,T=null,b=null,v=null,_=new ie(0,0,0),R=0,w=!1,I=null,C=null,E=null,A=null,N=null,G.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Yt,bindFramebuffer:ye,getBoundFramebuffer:k,drawBuffers:at,useProgram:dt,setBlending:gt,setMaterial:pt,setFlipSided:Pt,setCullFace:yt,setLineWidth:Qt,setPolygonOffset:le,setScissorTest:Xt,activeTexture:Ht,bindTexture:F,unbindTexture:Rt,compressedTexImage2D:ut,compressedTexImage3D:ft,texImage2D:Z,texImage3D:ot,pixelStorei:mt,getParameter:nt,updateUBOMapping:st,uniformBlockBinding:St,texStorage2D:D,texStorage3D:P,texSubImage2D:rt,texSubImage3D:Ft,compressedTexSubImage2D:_t,compressedTexSubImage3D:At,scissor:bt,viewport:it,reset:Ot}}function iy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,g=new FinalizationRegistry(D=>m.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,P){return x?new OffscreenCanvas(D,P):hr("canvas")}function y(D,P,Z){let ot=1,nt=At(D);if((nt.width>Z||nt.height>Z)&&(ot=Z/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let mt=Math.floor(ot*nt.width),bt=Math.floor(ot*nt.height);u===void 0&&(u=p(mt,bt));let it=P?p(mt,bt):u;return it.width=mt,it.height=bt,it.getContext("2d").drawImage(D,0,0,mt,bt),ee("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+mt+"x"+bt+")."),it}else return"data"in D&&ee("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function M(D){return D.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function S(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,P,Z,ot,nt,mt=!1){if(D!==null){if(i[D]!==void 0)return i[D];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let bt;ot&&(bt=t.get("EXT_texture_norm16"),bt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=P;if(P===i.RED&&(Z===i.FLOAT&&(it=i.R32F),Z===i.HALF_FLOAT&&(it=i.R16F),Z===i.UNSIGNED_BYTE&&(it=i.R8),Z===i.UNSIGNED_SHORT&&bt&&(it=bt.R16_EXT),Z===i.SHORT&&bt&&(it=bt.R16_SNORM_EXT)),P===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.R8UI),Z===i.UNSIGNED_SHORT&&(it=i.R16UI),Z===i.UNSIGNED_INT&&(it=i.R32UI),Z===i.BYTE&&(it=i.R8I),Z===i.SHORT&&(it=i.R16I),Z===i.INT&&(it=i.R32I)),P===i.RG&&(Z===i.FLOAT&&(it=i.RG32F),Z===i.HALF_FLOAT&&(it=i.RG16F),Z===i.UNSIGNED_BYTE&&(it=i.RG8),Z===i.UNSIGNED_SHORT&&bt&&(it=bt.RG16_EXT),Z===i.SHORT&&bt&&(it=bt.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RG8UI),Z===i.UNSIGNED_SHORT&&(it=i.RG16UI),Z===i.UNSIGNED_INT&&(it=i.RG32UI),Z===i.BYTE&&(it=i.RG8I),Z===i.SHORT&&(it=i.RG16I),Z===i.INT&&(it=i.RG32I)),P===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Z===i.UNSIGNED_INT&&(it=i.RGB32UI),Z===i.BYTE&&(it=i.RGB8I),Z===i.SHORT&&(it=i.RGB16I),Z===i.INT&&(it=i.RGB32I)),P===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Z===i.UNSIGNED_INT&&(it=i.RGBA32UI),Z===i.BYTE&&(it=i.RGBA8I),Z===i.SHORT&&(it=i.RGBA16I),Z===i.INT&&(it=i.RGBA32I)),P===i.RGB&&(Z===i.UNSIGNED_SHORT&&bt&&(it=bt.RGB16_EXT),Z===i.SHORT&&bt&&(it=bt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),P===i.RGBA){let st=mt?cr:ue.getTransfer(nt);Z===i.FLOAT&&(it=i.RGBA32F),Z===i.HALF_FLOAT&&(it=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(it=st===ve?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&bt&&(it=bt.RGBA16_EXT),Z===i.SHORT&&bt&&(it=bt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(D,P){let Z;return D?P===null||P===zn||P===ls?Z=i.DEPTH24_STENCIL8:P===An?Z=i.DEPTH32F_STENCIL8:P===Gi&&(Z=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===zn||P===ls?Z=i.DEPTH_COMPONENT24:P===An?Z=i.DEPTH_COMPONENT32F:P===Gi&&(Z=i.DEPTH_COMPONENT16),Z}function _(D,P){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Se&&D.minFilter!==Pe?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function R(D){let P=new WeakRef(D);n.get(D).__ref=P,m.add(P),g.register(D,P,P)}function w(D){let P=n.get(D).__ref;P!==void 0&&(m.delete(P),g.unregister(P))}function I(D){E(D.target)}function C(D){A(D.target)}function E(D){D.removeEventListener("dispose",I),w(D),O(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function A(D){D.removeEventListener("dispose",C),w(D),H(D)}function N(){for(let D of m){let P=D.deref();P!==void 0&&(P.isRenderTarget===!0?A(P):E(P))}m.clear(),f.clear()}function O(D){let P=n.get(D);if(P.__webglInit===void 0)return;let Z=D.source,ot=d.get(Z);if(ot){let nt=ot[P.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&B(D),Object.keys(ot).length===0&&d.delete(Z)}n.remove(D)}function B(D){let P=n.get(D);i.deleteTexture(P.__webglTexture);let Z=D.source,ot=d.get(Z);delete ot[P.__cacheKey],a.memory.textures--}function H(D){let P=n.get(D);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&E(Z),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(P.__webglFramebuffer[nt]))for(let mt=0;mt<P.__webglFramebuffer[nt].length;mt++)i.deleteFramebuffer(P.__webglFramebuffer[nt][mt]);else i.deleteFramebuffer(P.__webglFramebuffer[nt]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[nt])}else{if(Array.isArray(P.__webglFramebuffer))for(let nt=0;nt<P.__webglFramebuffer.length;nt++)i.deleteFramebuffer(P.__webglFramebuffer[nt]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let nt=0;nt<P.__webglColorRenderbuffer.length;nt++)P.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[nt]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let ot=D.textures;for(let nt=0,mt=ot.length;nt<mt;nt++){let bt=n.get(ot[nt]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(D)}let V=0;function U(){V=0}function Y(){return V}function $(D){V=D}function tt(){let D=V;return D>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,D}function G(D){let P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.mipmapsAutoUpdate),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function j(D,P){let Z=n.get(D);if(D.isVideoTexture&&Ft(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let ot=D.image;if(ot===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Z,D,P);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+P)}function ht(D,P){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){gt(Z,D,P);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+P)}function Et(D,P){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){gt(Z,D,P);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+P)}function xt(D,P){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){pt(Z,D,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+P)}let Yt={[Ja]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},ye={[Se]:i.NEAREST,[_o]:i.NEAREST_MIPMAP_NEAREST,[Dc]:i.NEAREST_MIPMAP_LINEAR,[Pe]:i.LINEAR,[df]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},k={[xf]:i.NEVER,[Xc]:i.ALWAYS,[vf]:i.LESS,[Vc]:i.LEQUAL,[yf]:i.EQUAL,[Wc]:i.GEQUAL,[_f]:i.GREATER,[Mf]:i.NOTEQUAL};function at(D,P){let Z=P.magFilter,ot=P.minFilter;if(P.type===An&&P.format!==Jn&&P.format!==ti&&t.has("OES_texture_float_linear")===!1&&((Z!==Se||ot!==Se&&ot!==_o)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Se,ot=ot!==Se&&ot!==Pe&&P.mipmaps.length>0?_o:Se),i.texParameteri(D,i.TEXTURE_WRAP_S,Yt[P.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Yt[P.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Yt[P.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ye[Z]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ye[ot]),P.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,k[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Se||P.minFilter!==Dc&&P.minFilter!==yi||P.type===An&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function dt(D,P){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",I),R(P));let ot=P.source,nt=d.get(ot);nt===void 0&&(nt={},d.set(ot,nt));let mt=G(P);if(mt!==D.__cacheKey){nt[mt]===void 0&&(nt[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),nt[mt].usedTimes++;let bt=nt[D.__cacheKey];bt!==void 0&&(nt[D.__cacheKey].usedTimes--,bt.usedTimes===0&&B(P)),D.__cacheKey=mt,D.__webglTexture=nt[mt].texture}return Z}function Mt(D,P,Z){return Math.floor(Math.floor(D/Z)/P)}function It(D,P,Z,ot){let mt=D.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,Z,ot,P.data);else{mt.sort((Ot,z)=>Ot.start-z.start);let bt=0;for(let Ot=1;Ot<mt.length;Ot++){let z=mt[bt],et=mt[Ot],lt=z.start+z.count,vt=Mt(et.start,P.width,4),Ct=Mt(z.start,P.width,4);et.start<=lt+1&&vt===Ct&&Mt(et.start+et.count-1,P.width,4)===vt?z.count=Math.max(z.count,et.start+et.count-z.start):(++bt,mt[bt]=et)}mt.length=bt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let Ot=0,z=mt.length;Ot<z;Ot++){let et=mt[Ot],lt=Math.floor(et.start/4),vt=Math.ceil(et.count/4),Ct=lt%P.width,Lt=Math.floor(lt/P.width),Zt=vt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Lt,Zt,ct,Z,ot,P.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function gt(D,P,Z){let ot=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ot=i.TEXTURE_3D);let nt=dt(D,P),mt=P.source;e.bindTexture(ot,D.__webglTexture,i.TEXTURE0+Z);let bt=n.get(mt);if(mt.version!==bt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let ct=ue.getPrimaries(ue.workingColorSpace),se=P.colorSpace===yn?null:ue.getPrimaries(P.colorSpace),Vt=P.colorSpace===yn||ct===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let st=y(P.image,!1,s.maxTextureSize);st=_t(P,st);let St=r.convert(P.format,P.colorSpace),Ot=r.convert(P.type),z=b(P.internalFormat,St,Ot,P.normalized,P.colorSpace,P.isVideoTexture);at(ot,P);let et,lt=P.mipmaps,vt=P.isVideoTexture!==!0,Ct=bt.__version===void 0||nt===!0,Lt=mt.dataReady,Zt=_(P,st);if(P.isDepthTexture)z=v(P.format===ti,P.type),Ct&&(vt?e.texStorage2D(i.TEXTURE_2D,1,z,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,z,st.width,st.height,0,St,Ot,null));else if(P.isDataTexture)if(lt.length>0){vt&&Ct&&e.texStorage2D(i.TEXTURE_2D,Zt,z,lt[0].width,lt[0].height);for(let ct=0,se=lt.length;ct<se;ct++)et=lt[ct],vt?Lt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,et.width,et.height,St,Ot,et.data):e.texImage2D(i.TEXTURE_2D,ct,z,et.width,et.height,0,St,Ot,et.data);P.generateMipmaps=!1}else vt?(Ct&&e.texStorage2D(i.TEXTURE_2D,Zt,z,st.width,st.height),Lt&&It(P,st,St,Ot)):e.texImage2D(i.TEXTURE_2D,0,z,st.width,st.height,0,St,Ot,st.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){vt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,z,lt[0].width,lt[0].height,st.depth);for(let ct=0,se=lt.length;ct<se;ct++)if(et=lt[ct],P.format!==Gn)if(St!==null)if(vt){if(Lt)if(P.layerUpdates.size>0){let Vt=jc(et.width,et.height,P.format,P.type);for(let Nt of P.layerUpdates){let re=et.data.subarray(Nt*Vt/et.data.BYTES_PER_ELEMENT,(Nt+1)*Vt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Nt,et.width,et.height,1,St,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,et.width,et.height,st.depth,St,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,z,et.width,et.height,st.depth,0,et.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,et.width,et.height,st.depth,St,Ot,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,z,et.width,et.height,st.depth,0,St,Ot,et.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{vt&&Ct&&e.texStorage2D(i.TEXTURE_2D,Zt,z,lt[0].width,lt[0].height);for(let ct=0,se=lt.length;ct<se;ct++)et=lt[ct],P.format!==Gn?St!==null?vt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,et.width,et.height,St,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,z,et.width,et.height,0,et.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Lt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,et.width,et.height,St,Ot,et.data):e.texImage2D(i.TEXTURE_2D,ct,z,et.width,et.height,0,St,Ot,et.data)}else if(P.isDataArrayTexture)if(vt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,z,st.width,st.height,st.depth),Lt)if(P.layerUpdates.size>0){let ct=jc(st.width,st.height,P.format,P.type);for(let se of P.layerUpdates){let Vt=st.data.subarray(se*ct/st.data.BYTES_PER_ELEMENT,(se+1)*ct/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,st.width,st.height,1,St,Ot,Vt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,St,Ot,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,st.width,st.height,st.depth,0,St,Ot,st.data);else if(P.isData3DTexture)vt?(Ct&&e.texStorage3D(i.TEXTURE_3D,Zt,z,st.width,st.height,st.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,St,Ot,st.data)):e.texImage3D(i.TEXTURE_3D,0,z,st.width,st.height,st.depth,0,St,Ot,st.data);else if(P.isFramebufferTexture){if(Ct)if(vt)e.texStorage2D(i.TEXTURE_2D,Zt,z,st.width,st.height);else{let ct=st.width,se=st.height;for(let Vt=0;Vt<Zt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,z,ct,se,0,St,Ot,null),ct>>=1,se>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ct){ct.appendChild(st),f.add(P),ct.onpaint=re=>{let De=re.changedElements;for(let Pn of f)De.includes(Pn.image)&&(Pn.needsUpdate=!0)},ct.requestPaint();return}let se;try{se=ct.getElementImageDefaultSize(st)}catch(re){if(re.name!=="InvalidStateError")throw re;ct.requestPaint();return}let Vt=Math.ceil(se.width),Nt=Math.ceil(se.height);if(Vt===0||Nt===0)return;(Ct||D.__width!==Vt||D.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Vt,D.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Vt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(vt&&Ct){let ct=At(lt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,z,ct.width,ct.height)}for(let ct=0,se=lt.length;ct<se;ct++)et=lt[ct],vt?Lt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,St,Ot,et):e.texImage2D(i.TEXTURE_2D,ct,z,St,Ot,et);P.generateMipmaps=!1}else if(vt){if(Ct){let ct=At(st);e.texStorage2D(i.TEXTURE_2D,Zt,z,ct.width,ct.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ot,st)}else e.texImage2D(i.TEXTURE_2D,0,z,St,Ot,st);M(P)&&P.mipmapsAutoUpdate===!0&&S(ot),bt.__version=mt.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function pt(D,P,Z){if(P.image.length!==6)return;let ot=dt(D,P),nt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let mt=n.get(nt);if(nt.version!==mt.__version||ot===!0){e.activeTexture(i.TEXTURE0+Z);let bt=ue.getPrimaries(ue.workingColorSpace),it=P.colorSpace===yn?null:ue.getPrimaries(P.colorSpace),st=P.colorSpace===yn||bt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let St=P.isCompressedTexture||P.image[0].isCompressedTexture,Ot=P.image[0]&&P.image[0].isDataTexture,z=[];for(let Nt=0;Nt<6;Nt++)!St&&!Ot?z[Nt]=y(P.image[Nt],!0,s.maxCubemapSize):z[Nt]=Ot?P.image[Nt].image:P.image[Nt],z[Nt]=_t(P,z[Nt]);let et=z[0],lt=r.convert(P.format,P.colorSpace),vt=r.convert(P.type),Ct=b(P.internalFormat,lt,vt,P.normalized,P.colorSpace),Lt=P.isVideoTexture!==!0,Zt=mt.__version===void 0||ot===!0,ct=nt.dataReady,se=_(P,et);at(i.TEXTURE_CUBE_MAP,P);let Vt;if(P.isDepthTexture){if(Ct=v(P.format===ti,P.type),Zt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,et.width,et.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Ct,et.width,et.height,0,lt,vt,null)}else if(St){Lt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Ct,et.width,et.height);for(let Nt=0;Nt<6;Nt++){Vt=z[Nt].mipmaps;for(let re=0;re<Vt.length;re++){let De=Vt[re];P.format!==Gn?lt!==null?Lt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re,0,0,De.width,De.height,lt,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re,Ct,De.width,De.height,0,De.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re,0,0,De.width,De.height,lt,vt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re,Ct,De.width,De.height,0,lt,vt,De.data)}}}else{if(Vt=P.mipmaps,Lt&&Zt){Vt.length>0&&se++;let Nt=At(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Ct,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Ot){Lt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,z[Nt].width,z[Nt].height,lt,vt,z[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Ct,z[Nt].width,z[Nt].height,0,lt,vt,z[Nt].data);for(let re=0;re<Vt.length;re++){let Pn=Vt[re].image[Nt].image;Lt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re+1,0,0,Pn.width,Pn.height,lt,vt,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re+1,Ct,Pn.width,Pn.height,0,lt,vt,Pn.data)}}else{Lt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,lt,vt,z[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Ct,lt,vt,z[Nt]);for(let re=0;re<Vt.length;re++){let De=Vt[re];Lt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re+1,0,0,lt,vt,De.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,re+1,Ct,lt,vt,De.image[Nt])}}}M(P)&&P.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),mt.__version=nt.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function Pt(D,P,Z,ot,nt,mt){let bt=r.convert(Z.format,Z.colorSpace),it=r.convert(Z.type),st=b(Z.internalFormat,bt,it,Z.normalized,Z.colorSpace),St=n.get(P),Ot=n.get(Z);if(Ot.__renderTarget=P,!St.__hasExternalTextures){let z=Math.max(1,P.width>>mt),et=Math.max(1,P.height>>mt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,mt,st,z,et,P.depth,0,bt,it,null):e.texImage2D(nt,mt,st,z,et,0,bt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),rt(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,Ot.__webglTexture,0,ft(P)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,Ot.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(D,P,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),P.depthBuffer){let ot=P.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,mt=v(P.stencilBuffer,nt),bt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(P),mt,P.width,P.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(P),mt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,D)}else{let ot=P.textures;for(let nt=0;nt<ot.length;nt++){let mt=ot[nt],bt=r.convert(mt.format,mt.colorSpace),it=r.convert(mt.type),st=b(mt.internalFormat,bt,it,mt.normalized,mt.colorSpace);rt(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(P),st,P.width,P.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(P),st,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,st,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(D,P,Z){let ot=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(P.depthTexture);nt.__renderTarget=P;let mt=ot?P.depthTexture.image[0]:P.depthTexture.image;(!nt.__webglTexture||mt.width!==P.width||mt.height!==P.height)&&(mt.width=P.width,mt.height=P.height,P.depthTexture.needsUpdate=!0),ot?xt(P.depthTexture,0):j(P.depthTexture,0);let bt=nt.__webglTexture,it=ft(P),st=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,St=P.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===Jn)rt(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,st,bt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,st,bt,0);else if(P.depthTexture.format===ti)rt(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,st,bt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,st,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(D){let P=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){let ot=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ot){let nt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),P.__depthDisposeCallback=nt}P.__boundDepthTexture=ot}if(D.depthTexture&&!P.__autoAllocateDepthBuffer)if(Z)for(let ot=0;ot<6;ot++)Qt(P.__webglFramebuffer[ot],D,ot);else D.texture.mipmaps.length>0?Qt(P.__webglFramebuffer[0],D,0):Qt(P.__webglFramebuffer,D,0);else if(Z){P.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ot]),P.__webglDepthbuffer[ot]===void 0)P.__webglDepthbuffer[ot]=i.createRenderbuffer(),yt(P.__webglDepthbuffer[ot],D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=P.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),yt(P.__webglDepthbuffer,D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(D,P,Z){let ot=n.get(D);P!==void 0&&Pt(ot.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&le(D)}function Ht(D){let P=D.texture,Z=n.get(D),ot=n.get(P);D.addEventListener("dispose",C),R(D);let nt=D.textures,mt=D.isWebGLCubeRenderTarget===!0,bt=nt.length>1;if(bt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=P.version,a.memory.textures++),mt){Z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(P.mipmaps.length>0){Z.__webglFramebuffer[it]=[];for(let st=0;st<P.mipmaps.length;st++)Z.__webglFramebuffer[it][st]=i.createFramebuffer()}else Z.__webglFramebuffer[it]=i.createFramebuffer()}else{if(P.mipmaps.length>0){Z.__webglFramebuffer=[];for(let it=0;it<P.mipmaps.length;it++)Z.__webglFramebuffer[it]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(bt)for(let it=0,st=nt.length;it<st;it++){let St=n.get(nt[it]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&rt(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let it=0;it<nt.length;it++){let st=nt[it];Z.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[it]);let St=r.convert(st.format,st.colorSpace),Ot=r.convert(st.type),z=b(st.internalFormat,St,Ot,st.normalized,st.colorSpace,D.isXRRenderTarget===!0),et=ft(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,z,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,Z.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),at(i.TEXTURE_CUBE_MAP,P);for(let it=0;it<6;it++)if(P.mipmaps.length>0)for(let st=0;st<P.mipmaps.length;st++)Pt(Z.__webglFramebuffer[it][st],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else Pt(Z.__webglFramebuffer[it],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);M(P)?S(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let it=0,st=nt.length;it<st;it++){let St=nt[it],Ot=n.get(St),z=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Ot.__webglTexture),at(z,St),Pt(Z.__webglFramebuffer,D,St,i.COLOR_ATTACHMENT0+it,z,0),M(St)&&S(z)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(it=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ot.__webglTexture),at(it,P),P.mipmaps.length>0)for(let st=0;st<P.mipmaps.length;st++)Pt(Z.__webglFramebuffer[st],D,P,i.COLOR_ATTACHMENT0,it,st);else Pt(Z.__webglFramebuffer,D,P,i.COLOR_ATTACHMENT0,it,0);M(P)?S(it):P.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&le(D)}function F(D){let P=D.textures;for(let Z=0,ot=P.length;Z<ot;Z++){let nt=P[Z];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let mt=T(D),bt=n.get(nt).__webglTexture;e.bindTexture(mt,bt),S(mt),e.unbindTexture()}}}let Rt=[];function ut(D){if(D.samples>0){if(rt(D)===!1){let P=D.textures,Z=D.width,ot=D.height,nt=i.COLOR_BUFFER_BIT,mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(D),it=P.length>1;if(it)for(let St=0;St<P.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let St=0;St<P.length;St++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let Ot=n.get(P[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,Z,ot,0,0,Z,ot,nt,i.NEAREST),l===!0&&(Rt.length=0,Rt.push(i.COLOR_ATTACHMENT0+St),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Rt.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let St=0;St<P.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let Ot=n.get(P[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let P=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ft(D){return Math.min(s.maxSamples,D.samples)}function rt(D){let P=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ft(D){let P=a.render.frame;h.get(D)!==P&&(h.set(D,P),D.update())}function _t(D,P){let Z=D.colorSpace,ot=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==is&&Z!==yn&&(ue.getTransfer(Z)===ve?(ot!==Gn||nt!==nn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",Z)),P}function At(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=U,this.getTextureUnits=Y,this.setTextureUnits=$,this.setTexture2D=j,this.setTexture2DArray=ht,this.setTexture3D=Et,this.setTextureCube=xt,this.rebindTextures=Xt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=rt,this.dispose=N}function sy(i,t){function e(n,s=yn){let r,a=ue.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===So)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===Gi)return i.UNSIGNED_SHORT;if(n===Mo)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===kc)return i.ALPHA;if(n===zc)return i.RGB;if(n===Gn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===zs)return i.RED_INTEGER;if(n===ei)return i.RG;if(n===Hs)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===Dr||n===Ur||n===Fr||n===Or)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Eo||n===Ao||n===Ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Po||n===Io||n===Lo||n===No||n===Br||n===Do)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Po)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lo)return r.COMPRESSED_R11_EAC;if(n===No)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Br)return r.COMPRESSED_RG11_EAC;if(n===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===Jo||n===Ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zo)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jo||n===Qo||n===kr||n===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ay=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:ry,fragmentShader:ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",x=new lh,p={},y=e.getContextAttributes(),M=null,S=null,T=[],b=[],v=new $t,_=null,R=null,w=new Ye;w.viewport=new ce;let I=new Ye;I.viewport=new ce;let C=[w,I],E=new yo,A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let j=T[G];return j===void 0&&(j=new Us,T[G]=j),j.getTargetRaySpace()},this.getControllerGrip=function(G){let j=T[G];return j===void 0&&(j=new Us,T[G]=j),j.getGripSpace()},this.getHand=function(G){let j=T[G];return j===void 0&&(j=new Us,T[G]=j),j.getHandSpace()};function O(G){let j=b.indexOf(G.inputSource);if(j===-1)return;let ht=T[j];ht!==void 0&&(ht.update(G.inputSource,G.frame,c||a),ht.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",H);for(let G=0;G<T.length;G++){let j=b[G];j!==null&&(b[G]=null,T[G].disconnect(j))}A=null,N=null,x.reset();for(let G in p)delete p[G];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,S=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(v.width,v.height,!1),R!==null){let G=R.camera;G.fov=R.fov,G.zoom=R.zoom,G.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Et=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?ti:Jn,Et=y.stencil?ls:zn);let Yt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new $e(u.textureWidth,u.textureHeight,{format:Gn,type:nn,depthTexture:new xi(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new $e(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(G){for(let j=0;j<G.removed.length;j++){let ht=G.removed[j],Et=b.indexOf(ht);Et>=0&&(b[Et]=null,T[Et].disconnect(ht))}for(let j=0;j<G.added.length;j++){let ht=G.added[j],Et=b.indexOf(ht);if(Et===-1){for(let Yt=0;Yt<T.length;Yt++)if(Yt>=b.length){b.push(ht),Et=Yt;break}else if(b[Yt]===null){b[Yt]=ht,Et=Yt;break}if(Et===-1)break}let xt=T[Et];xt&&xt.connect(ht)}}function V(G,j){j===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(j.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let j=G.near,ht=G.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(ht=x.depthFar)),E.near=I.near=w.near=j,E.far=I.far=w.far=ht,(A!==E.near||N!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),A=E.near,N=E.far),E.layers.mask=G.layers.mask|6,w.layers.mask=E.layers.mask&-5,I.layers.mask=E.layers.mask&-3;let Et=G.parent,xt=E.cameras;V(E,Et);for(let Yt=0;Yt<xt.length;Yt++)V(xt[Yt],Et);E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&G.isPerspectiveCamera&&(R={camera:G,fov:G.fov,zoom:G.zoom}),U(G,E,Et)};function U(G,j,ht){ht===null?G.matrix.copy(j.matrixWorld):(G.matrix.copy(ht.matrixWorld),G.matrix.invert(),G.matrix.multiply(j.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Qa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)},this.getCameraTexture=function(G){return p[G]};let Y=null;function $(G,j){if(h=j.getViewerPose(c||a),m=j,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Et=!1;ht.length!==E.cameras.length&&(E.cameras.length=0,Et=!0);for(let k=0;k<ht.length;k++){let at=ht[k],dt=null;if(d!==null)dt=d.getViewport(at);else{let It=f.getViewSubImage(u,at);dt=It.viewport,k===0&&(t.setRenderTargetTextures(S,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(S))}let Mt=C[k];Mt===void 0&&(Mt=new Ye,Mt.layers.enable(k),Mt.viewport=new ce,C[k]=Mt),Mt.matrix.fromArray(at.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(at.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(dt.x,dt.y,dt.width,dt.height),k===0&&(E.matrix.copy(Mt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Et===!0&&E.cameras.push(Mt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let k=f.getDepthInformation(ht[0]);k&&k.isValid&&k.texture&&x.init(k,s.renderState)}if(xt&&xt.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let k=0;k<ht.length;k++){let at=ht[k].camera;if(at){let dt=p[at];dt||(dt=new _r,p[at]=dt);let Mt=f.getCameraImage(at);dt.sourceTexture=Mt}}}}for(let ht=0;ht<T.length;ht++){let Et=b[ht],xt=T[ht];Et!==null&&xt!==void 0&&xt.update(Et,j,c||a)}Y&&Y(G,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let tt=new jf;tt.setAnimationLoop($),this.setAnimationLoop=function(G){Y=G},this.dispose=function(){}}},oy=new Wt,ld=new Kt;ld.set(-1,0,0,0,1,0,0,0,1);function ly(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Zc(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,y,M,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),f(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&d(x,p,S)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,y,M):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Ze&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Ze&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,S=y.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ld),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,y,M){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=M*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,y){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let y=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cy(i,t,e,n){let s={},r={};function a(y,M){let S=M.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,M){let S=s[y.id];S===void 0&&(m(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",x));let T=M.program;n.updateUBOMapping(y,T);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=i.createBuffer(),S=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],S=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,v=S.length;b<v;b++){let _=S[b];if(Array.isArray(_))for(let R=0,w=_.length;R<w;R++)h(_[R],b,R,T);else h(_,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,S,T){if(u(y,M,S,T)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let _=0;for(let R=0;R<v.length;R++){let w=v[R],I=g(w,!0);f(w,y.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function f(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function u(y,M,S,T){let b=y.value,v=M+"_"+S;if(Array.isArray(b)){T[v]===void 0&&(T[v]=[]);let _=T[v],R=!1;for(let w=0;w<b.length;w++)d(b[w],_,w)===!0&&(R=!0);return R}return d(b,T,v)}function d(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let T=M[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let M=y.uniforms,S=0,T=16;for(let v=0,_=M.length;v<_;v++){let R=Array.isArray(M[v])?M[v]:[M[v]];for(let w=0,I=R.length;w<I;w++){let C=R[w],E=Array.isArray(C.value)?C.value:[C.value],A=Array.isArray(M[v])||Array.isArray(C.value),N=S;for(let B=0,H=E.length;B<H;B++){let V=E[B],U=g(V,A),Y=S%T,$=Y%U.boundary,tt=Y+$;S+=$,tt!==0&&T-tt<U.storage&&(S+=T-tt),B===0&&(N=S),S+=U.storage}let O=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new O((S-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let b=S%T;return b>0&&(S+=T-b),y.__size=S,y.__cache={},this}function g(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(y){let M=y.target;M.removeEventListener("dispose",x),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function uy(){return ii===null&&(ii=new jn(hy,16,16,ei,Hn),ii.name="DFG_LUT",ii.minFilter=Pe,ii.magFilter=Pe,ii.wrapS=$n,ii.wrapT=$n,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var ol=class{constructor(t={}){let{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=nn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=d,x=new Set([wo,Hs,zs]),p=new Set([nn,zn,Gi,ls,bo,So]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,v=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,C=null,E=null,A=null,N=null;this._outputColorSpace=gn;let O=0,B=0,H=null,V=-1,U=null,Y=new ce,$=new ce,tt=null,G=new ie(0),j=0,ht=e.width,Et=e.height,xt=1,Yt=null,ye=null,k=new ce(0,0,ht,Et),at=new ce(0,0,ht,Et),dt=!1,Mt=new Ui,It=new io,gt=!1,pt=!1,Pt=new Wt,yt=new X,Qt=new ce,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function Ht(){return H===null?xt:1}let F=n;function Rt(L,W){return e.getContext(L,W)}let ut,ft,rt,Ft,_t,At,D,P,Z,ot,nt,mt,bt,it,st,St,Ot,z,et,lt,vt,Ct,Lt;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),F===null){let W="webgl2";if(F=Rt(W,L),F===null)throw Rt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(L){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Jt("WebGLRenderer: "+L.message),L}function Zt(){ut=new bx(F),ut.init(),vt=new sy(F,ut),ft=new ux(F,ut,t,vt),rt=new ny(F,ut),ft.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),E=F.createFramebuffer(),A=F.createFramebuffer(),N=F.createFramebuffer(),Ft=new Tx(F),_t=new Gv,At=new iy(F,ut,rt,_t,ft,vt,Ft),D=new Mx(w),P=new wm(F),Ct=new cx(F,P),Z=new Sx(F,P,Ft,Ct),ot=new Ax(F,Z,P,Ct,Ft),z=new Ex(F,ft,At),st=new fx(_t),nt=new Hv(w,D,ut,ft,Ct,st),mt=new ly(w,_t),bt=new Wv,it=new Jv(ut),Ot=new lx(w,D,rt,ot,m,l),St=new ey(w,ot,ft),Lt=new cy(F,Ft,ft,rt),et=new hx(F,ut,Ft),lt=new wx(F,ut,Ft),Ft.programs=nt.programs,w.capabilities=ft,w.extensions=ut,w.properties=_t,w.renderLists=bt,w.shadowMap=St,w.state=rt,w.info=Ft}g!==nn&&(R=new Cx(g,e.width,e.height,o,s,r));let ct=new ch(w,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let L=ut.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ut.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(L){L===void 0||L===xt||(xt=L,this.setSize(ht,Et,!1))},this.getSize=function(L){return L.set(ht,Et)},this.setSize=function(L,W,Q=!0){if(ct.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=L,Et=W,e.width=Math.floor(L*xt),e.height=Math.floor(W*xt),Q===!0&&(e.style.width=L+"px",e.style.height=W+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(ht*xt,Et*xt).floor()},this.setDrawingBufferSize=function(L,W,Q){ht=L,Et=W,xt=Q,e.width=Math.floor(L*Q),e.height=Math.floor(W*Q),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,L,W)},this.setEffects=function(L){if(g===nn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let W=0;W<L.length;W++)if(L[W].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Y)},this.getViewport=function(L){return L.copy(k)},this.setViewport=function(L,W,Q,J){L.isVector4?k.set(L.x,L.y,L.z,L.w):k.set(L,W,Q,J),rt.viewport(Y.copy(k).multiplyScalar(Ht()).round())},this.getScissor=function(L){return L.copy(at)},this.setScissor=function(L,W,Q,J){L.isVector4?at.set(L.x,L.y,L.z,L.w):at.set(L,W,Q,J),rt.scissor($.copy(at).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(L){rt.setScissorTest(dt=L)},this.setOpaqueSort=function(L){Yt=L},this.setTransparentSort=function(L){ye=L},this.getClearColor=function(L){return L.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,Q=!0){let J=0;if(L){let K=!1;if(H!==null){let wt=H.texture.format;K=x.has(wt)}if(K){let wt=H.texture.type,kt=p.has(wt),Tt=Ot.getClearColor(),Ut=Ot.getClearAlpha(),qt=Tt.r,te=Tt.g,he=Tt.b;kt?(y[0]=qt,y[1]=te,y[2]=he,y[3]=Ut,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=qt,M[1]=te,M[2]=he,M[3]=Ut,F.clearBufferiv(F.COLOR,0,M))}else J|=F.COLOR_BUFFER_BIT}W&&(J|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),C=L},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),R!==null&&R.dispose(),Ot.dispose(),bt.dispose(),it.dispose(),At.dispose(),_t.dispose(),D.dispose(),ot.dispose(),Z.dispose(),Ct.dispose(),Lt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Vh),ct.removeEventListener("sessionend",Wh),Xi.stop()};function se(L){L.preventDefault(),Yc("WebGLRenderer: Context Lost."),I=!0}function Vt(){Yc("WebGLRenderer: Context Restored."),I=!1;let L=Ft.autoReset,W=St.enabled,Q=St.autoUpdate,J=St.needsUpdate,K=St.type;Zt(),Ft.autoReset=L,St.enabled=W,St.autoUpdate=Q,St.needsUpdate=J,St.type=K}function Nt(L){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function re(L){let W=L.target;W.removeEventListener("dispose",re),De(W)}function De(L){Pn(L),_t.remove(L)}function Pn(L){let W=_t.get(L).programs;W!==void 0&&(W.forEach(function(Q){nt.releaseProgram(Q)}),(L.isShaderMaterial||L.isNodeMaterial)&&nt.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,Q,J,K,wt){W===null&&(W=le);let kt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Tt=yp(L,W,Q,J,K);rt.setMaterial(J,kt);let Ut=Q.index,qt=1;if(J.wireframe===!0){if(Ut=Z.getWireframeAttribute(Q),Ut===void 0)return;qt=2}let te=Q.drawRange,he=Q.attributes.position,Gt=te.start*qt,oe=(te.start+te.count)*qt;wt!==null&&(Gt=Math.max(Gt,wt.start*qt),oe=Math.min(oe,(wt.start+wt.count)*qt)),Ut!==null?(Gt=Math.max(Gt,0),oe=Math.min(oe,Ut.count)):he!=null&&(Gt=Math.max(Gt,0),oe=Math.min(oe,he.count));let Re=oe-Gt;if(Re<0||Re===1/0)return;Ct.setup(K,J,Tt,Q,Ut);let be,_e=et;if(Ut!==null&&(be=P.get(Ut),_e=lt,_e.setIndex(be)),K.isMesh)J.wireframe===!0?(rt.setLineWidth(J.wireframeLinewidth*Ht()),_e.setMode(F.LINES)):_e.setMode(F.TRIANGLES);else if(K.isLine){let Ke=J.linewidth;Ke===void 0&&(Ke=1),rt.setLineWidth(Ke*Ht()),K.isLineSegments?_e.setMode(F.LINES):K.isLineLoop?_e.setMode(F.LINE_LOOP):_e.setMode(F.LINE_STRIP)}else K.isPoints?_e.setMode(F.POINTS):K.isSprite&&_e.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))_e.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ke=K._multiDrawStarts,zt=K._multiDrawCounts,an=K._multiDrawCount,xe=Ut?P.get(Ut).bytesPerElement:1,qi=_t.get(J).currentProgram.getUniforms();for(let je=0;je<an;je++)qi.setValue(F,"_gl_DrawID",je),_e.render(Ke[je]/xe,zt[je])}else if(K.isInstancedMesh)_e.renderInstances(Gt,Re,K.count);else if(Q.isInstancedBufferGeometry){let Ke=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,zt=Math.min(Q.instanceCount,Ke);_e.renderInstances(Gt,Re,zt)}else _e.render(Gt,Re)};function Gh(L,W,Q,J){C!==null&&L.isNodeMaterial&&C.setObject(J,L),gt===!0&&st.setState(L,Q,!1),L.transparent===!0&&L.side===Je&&L.forceSinglePass===!1?(L.side=Ze,L.needsUpdate=!0,er(L,W,J),L.side=ki,L.needsUpdate=!0,er(L,W,J),L.side=Je):er(L,W,J)}this.compile=function(L,W,Q=null){Q===null&&(Q=L),C!==null&&C.renderStart(L,W,Q),b=it.get(Q),b.init(W),_.push(b),Q.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),L!==Q&&L.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),pt=this.localClippingEnabled,gt=st.init(this.clippingPlanes,pt),gt===!0&&st.setGlobalState(this.clippingPlanes,W),C!==null&&St.render(b.state.shadowsArray,Q,W);let J=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let wt=K.material;if(wt)if(Array.isArray(wt))for(let kt=0;kt<wt.length;kt++){let Tt=wt[kt];Gh(Tt,Q,W,K),J.add(Tt)}else Gh(wt,Q,W,K),J.add(wt)}),b=_.pop(),C!==null&&C.renderEnd(),J},this.compileAsync=function(L,W,Q=null){let J=this.compile(L,W,Q);return new Promise(K=>{function wt(){if(J.forEach(function(kt){let Ut=_t.get(kt).currentProgram;(Ut===void 0||Ut.isReady())&&J.delete(kt)}),J.size===0){K(L);return}setTimeout(wt,10)}ut.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let kl=null;function xp(L){kl&&kl(L)}function Vh(){Xi.stop()}function Wh(){Xi.start()}let Xi=new jf;Xi.setAnimationLoop(xp),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(L){kl=L,ct.setAnimationLoop(L),L===null?Xi.stop():Xi.start()},ct.addEventListener("sessionstart",Vh),ct.addEventListener("sessionend",Wh),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(L,W);let Q=ct.enabled===!0&&ct.isPresenting===!0,J=R!==null&&(H===null||Q)&&R.begin(w,H);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(W),W=ct.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,W,H),b=it.get(L,_.length),b.init(W),b.state.textureUnits=At.getTextureUnits(),_.push(b),Pt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?It.setFromArrayCamera(W):Mt.setFromProjectionMatrix(Pt,wn,W.reversedDepth),pt=this.localClippingEnabled,gt=st.init(this.clippingPlanes,pt),T=bt.get(L,v.length),T.init(),v.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let kt=w.xr.getDepthSensingMesh();kt!==null&&zl(kt,W,-1/0,w.sortObjects)}zl(L,W,0,w.sortObjects),T.finish(),C!==null&&C.updateLights(b.state.lightsArray),w.sortObjects===!0&&T.sort(Yt,ye),Xt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Xt&&Ot.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),gt===!0&&st.beginShadows();let K=b.state.shadowsArray;if(St.render(K,L,W),gt===!0&&st.endShadows(),(J&&R.hasRenderPass())===!1){let kt=T.opaque,Tt=T.transmissive;if(b.setupLights(),W.isArrayCamera){let Ut=W.cameras;if(Tt.length>0)for(let qt=0,te=Ut.length;qt<te;qt++){let he=Ut[qt];qh(kt,Tt,L,he)}Xt&&Ot.render(L);for(let qt=0,te=Ut.length;qt<te;qt++){let he=Ut[qt];Xh(T,L,he,he.viewport)}}else Tt.length>0&&qh(kt,Tt,L,W),Xt&&Ot.render(L),Xh(T,L,W)}H!==null&&B===0&&(At.updateMultisampleRenderTarget(H),At.updateRenderTargetMipmap(H)),J&&R.end(w),L.isScene===!0&&L.onAfterRender(w,L,W),Ct.resetDefaultState(),V=-1,U=null,_.pop(),_.length>0?(b=_[_.length-1],At.setTextureUnits(b.state.textureUnits),gt===!0&&st.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,C!==null&&C.renderEnd()};function zl(L,W,Q,J){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)Q=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){let kt=W.isArrayCamera?It:Mt;if(!L.frustumCulled||L.intersectsFrustum(kt)){J&&Qt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Pt);let Tt=ot.update(L),Ut=L.material;Ut.visible&&T.push(L,Tt,Ut,Q,Qt.z,null,W)}}else if(L.isMesh||L.isLine||L.isPoints){let kt=W.isArrayCamera?It:Mt;if(!L.frustumCulled||L.intersectsFrustum(kt)){let Tt=ot.update(L),Ut=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Qt.copy(L.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Qt.copy(Tt.boundingSphere.center)),Qt.applyMatrix4(L.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ut)){let qt=Tt.groups;for(let te=0,he=qt.length;te<he;te++){let Gt=qt[te],oe=Ut[Gt.materialIndex];oe&&oe.visible&&T.push(L,Tt,oe,Q,Qt.z,Gt,W)}}else Ut.visible&&T.push(L,Tt,Ut,Q,Qt.z,null,W)}}}let wt=L.children;for(let kt=0,Tt=wt.length;kt<Tt;kt++)zl(wt[kt],W,Q,J)}function Xh(L,W,Q,J){let{opaque:K,transmissive:wt,transparent:kt}=L;b.setupLightsView(Q),gt===!0&&st.setGlobalState(w.clippingPlanes,Q),J&&rt.viewport(Y.copy(J)),K.length>0&&aa(K,W,Q),wt.length>0&&aa(wt,W,Q),kt.length>0&&aa(kt,W,Q),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function qh(L,W,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let Gt=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new $e(1,1,{generateMipmaps:!0,type:Gt?Hn:nn,minFilter:yi,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let wt=b.state.transmissionRenderTarget[J.id],kt=J.viewport||Y;wt.setSize(kt.z*w.transmissionResolutionScale,kt.w*w.transmissionResolutionScale);let Tt=w.getRenderTarget(),Ut=w.getActiveCubeFace(),qt=w.getActiveMipmapLevel();w.setRenderTarget(wt),w.getClearColor(G),j=w.getClearAlpha(),j<1&&w.setClearColor(16777215,.5),w.clear(),Xt&&Ot.render(Q);let te=w.toneMapping;w.toneMapping=Qn;let he=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),gt===!0&&st.setGlobalState(w.clippingPlanes,J),aa(L,Q,J),At.updateMultisampleRenderTarget(wt),At.updateRenderTargetMipmap(wt),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let oe=0,Re=W.length;oe<Re;oe++){let be=W[oe],{object:_e,geometry:Ke,material:zt,group:an}=be;if(zt.side===Je&&_e.layers.test(J.layers)){let xe=zt.side;zt.side=Ze,zt.needsUpdate=!0,Yh(_e,Q,J,Ke,zt,an),zt.side=xe,zt.needsUpdate=!0,Gt=!0}}Gt===!0&&(At.updateMultisampleRenderTarget(wt),At.updateRenderTargetMipmap(wt))}w.setRenderTarget(Tt,Ut,qt),w.setClearColor(G,j),he!==void 0&&(J.viewport=he),w.toneMapping=te}function aa(L,W,Q){let J=W.isScene===!0?W.overrideMaterial:null;for(let K=0,wt=L.length;K<wt;K++){let kt=L[K],{object:Tt,geometry:Ut,group:qt}=kt,te=kt.material;te.allowOverride===!0&&J!==null&&(te=J),Tt.layers.test(Q.layers)&&Yh(Tt,W,Q,Ut,te,qt)}}function Yh(L,W,Q,J,K,wt){C!==null&&K.isNodeMaterial&&C.setObject(L,K),L.onBeforeRender(w,W,Q,J,K,wt),L.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(w,W,Q,J,L,wt),K.transparent===!0&&K.side===Je&&K.forceSinglePass===!1?(K.side=Ze,K.needsUpdate=!0,w.renderBufferDirect(Q,W,J,K,L,wt),K.side=ki,K.needsUpdate=!0,w.renderBufferDirect(Q,W,J,K,L,wt),K.side=Je):w.renderBufferDirect(Q,W,J,K,L,wt),L.onAfterRender(w,W,Q,J,K,wt)}function $h(L){let W=0;for(let Q of L)Q.texture!==null&&W++;return W}function er(L,W,Q){W.isScene!==!0&&(W=le);let J=_t.get(L),K=b.state.lights,wt=b.state.shadowsArray,kt=K.state.version,Tt=nt.getParameters(L,K.state,wt,W,Q,b.state.lightProbeGridArray),Ut=nt.getProgramCacheKey(Tt),qt=J.programs;J.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let te=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;J.envMap=D.get(L.envMap||J.environment,te),J.envMapRotation=J.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,qt===void 0&&(L.addEventListener("dispose",re),qt=new Map,J.programs=qt,J.programVariants=new Map);let he=qt.get(Ut);if(he!==void 0){if(J.currentProgram===he&&J.lightsStateVersion===kt)return Jh(L,Tt),he}else Tt.uniforms=nt.getUniforms(L),C!==null&&L.isNodeMaterial&&C.build(L,Q,Tt),L.onBeforeCompile(Tt,w),he=nt.acquireProgram(Tt,Ut),qt.set(Ut,he),J.uniforms=Tt.uniforms;let Gt=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Gt.clippingPlanes=st.uniform),Jh(L,Tt),J.needsLights=Mp(L),J.lightsStateVersion=kt,J.needsLights&&(Gt.ambientLightColor.value=K.state.ambient,Gt.sunLights.value=K.state.sun,Gt.sunLightShadows.value=K.state.sunShadow,Gt.directionalLights.value=K.state.directional,Gt.directionalLightShadows.value=K.state.directionalShadow,Gt.spotLights.value=K.state.spot,Gt.spotLightShadows.value=K.state.spotShadow,Gt.rectAreaLights.value=K.state.rectArea,Gt.ltc_1.value=K.state.rectAreaLTC1,Gt.ltc_2.value=K.state.rectAreaLTC2,Gt.pointLights.value=K.state.point,Gt.pointLightShadows.value=K.state.pointShadow,Gt.hemisphereLights.value=K.state.hemi,Gt.sunShadowMatrix.value=K.state.sunShadowMatrix,Gt.sunShadowCascade.value=K.state.sunShadowCascade,Gt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Gt.spotLightMatrix.value=K.state.spotLightMatrix,Gt.spotLightMap.value=K.state.spotLightMap,Gt.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=$h(b.state.lightProbeGridArray),J.currentProgram=he,J.uniformsList=null,he}function vp(L,W,Q,J,K){let wt=_t.get(L),kt=wt.currentProgram.id+","+J+","+K,Tt=wt.programVariants.get(kt);return Tt===void 0?(Tt=er(L,W,Q),wt.programVariants.set(kt,Tt)):(wt.currentProgram=Tt,wt.uniformsList=null,wt.outputColorSpace=J,wt.toneMapping=K),Tt}function Zh(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=Gs.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Jh(L,W){let Q=_t.get(L);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function yp(L,W,Q,J,K){W.isScene!==!0&&(W=le),At.resetTextureUnits();let wt=W.fog,kt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Tt=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ue.workingColorSpace,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,qt=D.get(J.envMap||kt,Ut),te=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,he=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Gt=!!Q.morphAttributes.position,oe=!!Q.morphAttributes.normal,Re=!!Q.morphAttributes.color,be=Qn;J.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(be=w.toneMapping);let _e=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ke=_e!==void 0?_e.length:0,zt=_t.get(J),an=b.state.lights;if(gt===!0&&(pt===!0||L!==U)){let we=L===U&&J.id===V;st.setState(J,L,we)}let xe=!1,qi=!1;J.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==an.state.version||K.isBatchedMesh&&zt.batching===!1||!K.isBatchedMesh&&zt.batching===!0||K.isBatchedMesh&&zt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&zt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&zt.instancing===!1||!K.isInstancedMesh&&zt.instancing===!0||K.isSkinnedMesh&&zt.skinning===!1||!K.isSkinnedMesh&&zt.skinning===!0||K.isInstancedMesh&&zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&zt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&zt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&zt.instancingMorph===!1&&K.morphTexture!==null||zt.envMap!==qt||J.fog===!0&&zt.fog!==wt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==st.numPlanes||zt.numIntersection!==st.numIntersection)||zt.vertexAlphas!==te||zt.vertexTangents!==he||zt.morphTargets!==Gt||zt.morphNormals!==oe||zt.morphColors!==Re||zt.morphTargetsCount!==Ke||zt.numLightProbeGrids!==$h(b.state.lightProbeGridArray)?xe=!0:(zt.outputColorSpace!==Tt||zt.toneMapping!==be)&&(qi=!0):(xe=!0,zt.__version=J.version);let je=zt.currentProgram;(xe===!0||qi===!0)&&(je=qi===!0?vp(J,W,K,Tt,be):er(J,W,K),C&&J.isNodeMaterial&&C.onUpdateProgram(J,je,zt));let oa=!1,wi=!1,Yi=!1,me=je.getUniforms(),He=zt.uniforms;if(rt.useProgram(je.program)&&(oa=!0,wi=!0,Yi=!0),J.id!==V&&(V=J.id,wi=!0),oa||U!==L){rt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),me.setValue(F,"projectionMatrix",L.projectionMatrix),me.setValue(F,"viewMatrix",L.matrixWorldInverse);let Oe=me.map.cameraPosition;Oe!==void 0&&Oe.setValue(F,yt.setFromMatrixPosition(L.matrixWorld)),ft.logarithmicDepthBuffer&&me.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&me.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),U!==L&&(U=L,wi=!0,Yi=!0)}if(zt.needsLights&&(an.state.sunShadowMap.length>0&&me.setValue(F,"sunShadowMap",an.state.sunShadowMap,At),an.state.directionalShadowMap.length>0&&me.setValue(F,"directionalShadowMap",an.state.directionalShadowMap,At),an.state.spotShadowMap.length>0&&me.setValue(F,"spotShadowMap",an.state.spotShadowMap,At),an.state.pointShadowMap.length>0&&me.setValue(F,"pointShadowMap",an.state.pointShadowMap,At)),K.isSkinnedMesh){me.setOptional(F,K,"bindMatrix"),me.setOptional(F,K,"bindMatrixInverse");let we=K.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),me.setValue(F,"boneTexture",we.boneTexture,At))}K.isBatchedMesh&&(me.setOptional(F,K,"batchingTexture"),me.setValue(F,"batchingTexture",K._matricesTexture,At),me.setOptional(F,K,"batchingIdTexture"),me.setValue(F,"batchingIdTexture",K._indirectTexture,At),me.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&me.setValue(F,"batchingColorTexture",K._colorsTexture,At));let In=Q.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&z.update(K,Q,je),(wi||zt.receiveShadow!==K.receiveShadow)&&(zt.receiveShadow=K.receiveShadow,me.setValue(F,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(He.envMapIntensity.value=W.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=uy()),wi){if(me.setValue(F,"toneMappingExposure",w.toneMappingExposure),zt.needsLights&&_p(He,Yi),wt&&J.fog===!0&&mt.refreshFogUniforms(He,wt),mt.refreshMaterialUniforms(He,J,xt,Et,b.state.transmissionRenderTarget[L.id]),zt.needsLights&&zt.numLightProbeGrids>0){let we=S,Oe=0;for(let Xn of b.state.lightProbeGridArray)Xn.texture!==null&&(we.textures[Oe]=Xn.texture,we.min[Oe]=Xn.boundingBox.min,we.max[Oe]=Xn.boundingBox.max,we.resolution[Oe]=Xn.resolution,we.intensity[Oe]=Xn.intensity,Oe++);for(let Xn in we)we[Xn].length=Oe;He.probesSH.value=we.textures,He.probesMin.value=we.min,He.probesMax.value=we.max,He.probesResolution.value=we.resolution,He.probesIntensity.value=we.intensity}Gs.upload(F,Zh(zt),He,At)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Gs.upload(F,Zh(zt),He,At),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&me.setValue(F,"center",K.center),me.setValue(F,"modelViewMatrix",K.modelViewMatrix),me.setValue(F,"normalMatrix",K.normalMatrix),me.setValue(F,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let we=J.uniformsGroups;for(let Oe=0,Xn=we.length;Oe<Xn;Oe++){let jh=we[Oe];Lt.update(jh,je),Lt.bind(jh,je)}}return je}function _p(L,W){L.ambientLightColor.needsUpdate=W,L.sunLights.needsUpdate=W,L.sunLightShadows.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Mp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,W,Q){let J=_t.get(L);J.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),_t.get(L.texture).__webglTexture=W,_t.get(L.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){let Q=_t.get(L);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,Q=0){H=L,O=W,B=Q;let J=null,K=!1,wt=!1;if(L){let Tt=_t.get(L);if(Tt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(F.FRAMEBUFFER,Tt.__webglFramebuffer),Y.copy(L.viewport),$.copy(L.scissor),tt=L.scissorTest,rt.viewport(Y),rt.scissor($),rt.setScissorTest(tt),V=-1;return}else if(Tt.__webglFramebuffer===void 0)At.setupRenderTarget(L);else if(Tt.__hasExternalTextures)At.rebindTextures(L,_t.get(L.texture).__webglTexture,_t.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let te=L.depthTexture;if(Tt.__boundDepthTexture!==te){if(te!==null&&_t.has(te)&&(L.width!==te.image.width||L.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(L)}}let Ut=L.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(wt=!0);let qt=_t.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(qt[W])?J=qt[W][Q]:J=qt[W],K=!0):L.samples>0&&At.useMultisampledRTT(L)===!1?J=_t.get(L).__webglMultisampledFramebuffer:Array.isArray(qt)?J=qt[Q]:J=qt,Y.copy(L.viewport),$.copy(L.scissor),tt=L.scissorTest}else Y.copy(k).multiplyScalar(xt).round(),$.copy(at).multiplyScalar(xt).round(),tt=dt;if(Q!==0&&(J=E),rt.bindFramebuffer(F.FRAMEBUFFER,J)&&rt.drawBuffers(L,J),rt.viewport(Y),rt.scissor($),rt.setScissorTest(tt),K){let Tt=_t.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,Tt.__webglTexture,Q)}else if(wt){let Tt=W;for(let Ut=0;Ut<L.textures.length;Ut++){let qt=_t.get(L.textures[Ut]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ut,qt.__webglTexture,Q,Tt)}}else if(L!==null&&Q!==0){let Tt=_t.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tt.__webglTexture,Q)}V=-1};function Kh(L){let W=_t.get(L);return(W.__readFormat!==L.format||W.__readType!==L.type)&&(W.__readFormat=L.format,W.__readType=L.type,W.__formatReadable=ft.textureFormatReadable(L.format),W.__typeReadable=ft.textureTypeReadable(L.type)),W}this.readRenderTargetPixels=function(L,W,Q,J,K,wt,kt,Tt=0){if(!(L&&L.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=_t.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&kt!==void 0&&(Ut=Ut[kt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let qt=rt.getBoundFramebuffer(F.READ_FRAMEBUFFER);rt.bindFramebuffer(F.READ_FRAMEBUFFER,Ut);try{let te=L.textures[Tt],he=te.format,Gt=te.type;L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt);let oe=Kh(te);if(oe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-J&&Q>=0&&Q<=L.height-K&&F.readPixels(W,Q,J,K,vt.convert(he),vt.convert(Gt),wt)}finally{rt.bindFramebuffer(F.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(L,W,Q,J,K,wt,kt,Tt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=_t.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&kt!==void 0&&(Ut=Ut[kt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(W>=0&&W<=L.width-J&&Q>=0&&Q<=L.height-K){let qt=rt.getBoundFramebuffer(F.READ_FRAMEBUFFER);rt.bindFramebuffer(F.READ_FRAMEBUFFER,Ut);let te=L.textures[Tt],he=te.format,Gt=te.type;L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt);let oe=Kh(te);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Re),F.bufferData(F.PIXEL_PACK_BUFFER,wt.byteLength,F.STREAM_READ),F.readPixels(W,Q,J,K,vt.convert(he),vt.convert(Gt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(F.READ_FRAMEBUFFER,qt);let be=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Tf(F,be,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Re),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,wt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Re),F.deleteSync(be),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,Q=0){let J=Math.pow(2,-Q),K=Math.floor(L.image.width*J),wt=Math.floor(L.image.height*J),kt=W!==null?W.x:0,Tt=W!==null?W.y:0;At.setTexture2D(L,0),rt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,kt,Tt,K,wt),rt.unbindTexture()},this.copyTextureToTexture=function(L,W,Q=null,J=null,K=0,wt=0){let kt,Tt,Ut,qt,te,he,Gt,oe,Re,be=L.isCompressedTexture?L.mipmaps[wt]:L.image;if(Q!==null)kt=Q.max.x-Q.min.x,Tt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,qt=Q.min.x,te=Q.min.y,he=Q.isBox3?Q.min.z:0;else{let me=Math.pow(2,-K);kt=Math.floor(L.width*me),Tt=Math.floor(L.height*me),L.isDataArrayTexture?Ut=be.depth:L.isData3DTexture?Ut=Math.floor(be.depth*me):Ut=1,qt=0,te=0,he=0}J!==null?(Gt=J.x,oe=J.y,Re=J.z):(Gt=0,oe=0,Re=0);let _e=vt.convert(W.format),Ke=vt.convert(W.type),zt;W.isData3DTexture?(At.setTexture3D(W,0),zt=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(At.setTexture2DArray(W,0),zt=F.TEXTURE_2D_ARRAY):(At.setTexture2D(W,0),zt=F.TEXTURE_2D),rt.activeTexture(F.TEXTURE0),rt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),rt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),rt.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);let an=rt.getParameter(F.UNPACK_ROW_LENGTH),xe=rt.getParameter(F.UNPACK_IMAGE_HEIGHT),qi=rt.getParameter(F.UNPACK_SKIP_PIXELS),je=rt.getParameter(F.UNPACK_SKIP_ROWS),oa=rt.getParameter(F.UNPACK_SKIP_IMAGES);rt.pixelStorei(F.UNPACK_ROW_LENGTH,be.width),rt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be.height),rt.pixelStorei(F.UNPACK_SKIP_PIXELS,qt),rt.pixelStorei(F.UNPACK_SKIP_ROWS,te),rt.pixelStorei(F.UNPACK_SKIP_IMAGES,he);let wi=L.isDataArrayTexture||L.isData3DTexture,Yi=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){let me=_t.get(L),He=_t.get(W),In=_t.get(me.__renderTarget),we=_t.get(He.__renderTarget);rt.bindFramebuffer(F.READ_FRAMEBUFFER,In.__webglFramebuffer),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Oe=0;Oe<Ut;Oe++)wi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.get(L).__webglTexture,K,he+Oe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.get(W).__webglTexture,wt,Re+Oe)),F.blitFramebuffer(qt,te,qt+kt,te+Tt,Gt,oe,Gt+kt,oe+Tt,F.DEPTH_BUFFER_BIT,F.NEAREST);rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||_t.has(L)){let me=_t.get(L),He=_t.get(W);rt.bindFramebuffer(F.READ_FRAMEBUFFER,A),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,N);for(let In=0;In<Ut;In++)wi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,me.__webglTexture,K,he+In):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,me.__webglTexture,K),Yi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.__webglTexture,wt,Re+In):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,He.__webglTexture,wt),K!==0?F.blitFramebuffer(qt,te,qt+kt,te+Tt,Gt,oe,Gt+kt,oe+Tt,F.COLOR_BUFFER_BIT,F.NEAREST):Yi?F.copyTexSubImage3D(zt,wt,Gt,oe,Re+In,qt,te,kt,Tt):F.copyTexSubImage2D(zt,wt,Gt,oe,qt,te,kt,Tt);rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Yi?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(zt,wt,Gt,oe,Re,kt,Tt,Ut,_e,Ke,be.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(zt,wt,Gt,oe,Re,be.width,be.height,Ut,_e,be.data):F.texSubImage3D(zt,wt,Gt,oe,Re,kt,Tt,Ut,_e,Ke,be):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,wt,Gt,oe,kt,Tt,_e,Ke,be.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,wt,Gt,oe,be.width,be.height,_e,be.data):F.texSubImage2D(F.TEXTURE_2D,wt,Gt,oe,kt,Tt,_e,Ke,be);rt.pixelStorei(F.UNPACK_ROW_LENGTH,an),rt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe),rt.pixelStorei(F.UNPACK_SKIP_PIXELS,qi),rt.pixelStorei(F.UNPACK_SKIP_ROWS,je),rt.pixelStorei(F.UNPACK_SKIP_IMAGES,oa),wt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&F.generateMipmap(zt),rt.unbindTexture()},this.initRenderTarget=function(L){_t.get(L).__webglFramebuffer===void 0&&At.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?At.setTextureCube(L,0):L.isData3DTexture?At.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?At.setTexture2DArray(L,0):At.setTexture2D(L,0),rt.unbindTexture()},this.resetState=function(){O=0,B=0,H=null,rt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Rn=(i,t)=>{let e=globalThis.pre?.[i];if(!e)return fetch(i,t);delete globalThis.pre[i];let n=t?.signal,s=()=>e.c?.abort();return n?.aborted?s():n?.addEventListener("abort",s,{once:!0}),e.p.then(r=>r.ok?r:fetch(i,t),()=>fetch(i,t))},hh=i=>{let t=globalThis.pre||{};for(let e in t)!e.startsWith(i)&&!e.endsWith("/index.json")&&(t[e].c?.abort(),delete t[e])},hl=(i,t)=>new Promise(e=>{let n=()=>{clearTimeout(s),globalThis.removeEventListener?.("online",n),e()},s=setTimeout(n,i);globalThis.addEventListener?.("online",n),t?.addEventListener("abort",n,{once:!0})}),qs=class{constructor(t,e,{keep:n=160,signal:s}={}){Object.assign(this,{base:t,N:e,keep:n,signal:s,blobs:new Array(e),bmp:new Map,busy:new Map,focus:0,onReady:null,loaded:0}),this.queue=null,this.active=0}url(t){return`${this.base}frames/${String(t).padStart(4,"0")}.webp`}get(t){let e=this.bmp.get(t);return e&&(this.bmp.delete(t),this.bmp.set(t,e)),e||null}has(t){return this.bmp.has(t)}async blob(t){return this.blobs[t]||=Rn(this.url(t),{signal:this.signal}).then(e=>{if(!e.ok)throw new Error(`${e.status} frame ${t}`);return e.blob()}).then(e=>(this.loaded++,e)).catch(e=>{throw this.blobs[t]=void 0,e})}ensure(t){let e=this.bmp.get(t);if(e)return Promise.resolve(e);let n=this.busy.get(t);return n||(n=this.blob(t).then(s=>createImageBitmap(s,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(s=>{if(this.dead)throw s.close(),new DOMException("gone","AbortError");return this.bmp.set(t,s),this.evict(t),this.onReady?.(t),s}).finally(()=>this.busy.delete(t)),this.busy.set(t,n)),n}decode(t){return this.blob(t).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"}))}#t(t){let e=(t-this.focus+this.N)%this.N;return Math.min(e,(this.N-e)*3)}evict(t=-1){for(;this.bmp.size>this.keep;){let e=-1,n=-1;for(let s of this.bmp.keys()){if(s===t)continue;let r=this.#t(s);r>n&&(n=r,e=s)}this.bmp.get(e).close(),this.bmp.delete(e)}}pump(t=this.focus){for(this.focus=t;!this.dead&&this.active<8;){let e=-1,n=Math.min(this.keep*.72,this.N)+1;this.keep>=this.N&&(n=1/0);for(let s=0;s<this.N;s++)if(!this.bmp.has(s)&&!this.busy.has(s)&&!(this.failed?.get(s)>performance.now())){let r=this.#t(s);r<n&&(n=r,e=s)}if(e<0)break;this.active++,this.ensure(e).catch(s=>{s.name!=="AbortError"&&((this.failed||=new Map).set(e,performance.now()+2900),console.warn(s.message),setTimeout(()=>this.pump(),3e3))}).finally(()=>{this.active--,this.pump()})}}get working(){return this.active>0||!this.has(this.focus)}start(){return Promise.resolve()}dispose(){this.dead=!0;for(let t of this.bmp.values())t.close();this.bmp.clear()}};var ri=(i,t,e)=>Math.max(t,Math.min(e,i)),fh=(i,t,e)=>i+(t-i)*e,Ys=(i,t,e)=>{let n=ri((e-i)/(t-i),0,1);return n*n*(3-2*n)},rn=(...i)=>new X(...i),cd=new URL("../css/solidity.css?v=fb11a305",import.meta.url).href;function fy(i){let t=i.solidity,e=i.meta.metrics?.solidity?.event,n=Number.isFinite(e),s=r=>({frame:r,kind:"key",label:"",beat:!1,calm:!0,color:q.ink});return{values:t.risk||null,events:n?[{frame:e,kind:"inside",label:"inside"},...(t.key||[]).filter(r=>r!==e).map(s)]:[]}}async function hd(i,t){let e=await Rn(i,{signal:t});if(!e.ok)throw Object.assign(new Error(`${e.status} ${i}`),{status:e.status});let n=new Uint8Array(await e.arrayBuffer());return n[0]===31&&n[1]===139?new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):n}function dy(i,t){if(i.body)return{f:i.mesh[t].f,meta:i.mesh[t],A:null,B:null,C:null,...i.body[t]};let e=i.mesh[t],n=i.blob,s=e.at,r={f:e.f,meta:e},a=(l,c)=>{let h=new Uint16Array(n.slice(s,s+l*c*2).buffer);s+=l*c*2;for(let f=0;f<l;f++)for(let u=1,d=f*c+1;u<c;u++,d++)h[d]+=h[d-1];return h},o=l=>{let c=n.subarray(s,s+l);return s+=l,c};for(let l of"ABC"){let[c,h]=e.n[l];if(!c){r[l]=null;continue}let f=a(3,c),u=new Float32Array(c*3),d=e.s/65535,m=new Int8Array(n.slice(s,s+c).buffer);s+=c;for(let p=0;p<c;p++)u[p*3]=e.o[0]+f[p]*d,u[p*3+1]=-(e.o[1]+f[c+p]*d),u[p*3+2]=-(e.o[2]+f[2*c+p]*d);let g={v:c,pos:u,sd:m};if(l!=="C"){let p=o(c*3);g.rgb=new Uint8Array(c*3);for(let y=0;y<c;y++)for(let M=0;M<3;M++)g.rgb[y*3+M]=p[M*c+y];g.vis=o(c),g.fade=o(c)}let x=a(3,h);g.idx=new Uint16Array(h*3);for(let p=0;p<h;p++)for(let y=0;y<3;y++)g.idx[p*3+y]=x[y*h+p];r[l]=g}return r}function uh(i){let t=new Ae,e=(n,s,r,a)=>t.setAttribute(n,new pe(s,r,a));return e("position",i.pos,3),e("sd",i.sd,1,!0),t.setIndex(new pe(i.idx,1)),t.computeVertexNormals(),t.boundingSphere=new xn(rn(),1e6),t.userData.pick=i.pick,i.rgb&&(e("rgb",i.rgb,3,!0),e("vis",i.vis.slice(),1,!0),e("fade",i.fade.slice(),1,!0)),t}var ud="precision highp float; precision highp int; precision highp sampler2D;",py=`${ud}
uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uPull, uEye; uniform float uLift; in vec3 position, normal, rgb; in float sd, vis, fade; out vec3 vP, vW, vN, vC; out float vSd, vVis, vFade;
void main(){ vP = position; vW = position + uPull; vN = normal; vC = rgb; vSd = sd; vVis = vis; vFade = fade; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
  if (uLift > 0.) { vec4 q = projectionMatrix * viewMatrix * vec4(vW + normalize(uEye - vW) * uLift, 1.); gl_Position.z = q.z / q.w * gl_Position.w; } }`,my=`${ud}
${Ji}
uniform vec3 uEye, uInk, uPaper; uniform sampler2D uFrame; uniform mat4 uToCam; uniform vec4 uK; uniform vec2 uGrid; uniform float uOpen, uIn, uPulse, uOut, uLine; uniform int uKind; in vec3 vP, vW, vN, vC; in float vSd, vVis, vFade; out vec4 o;
vec3 video(){ vec3 c = (uToCam * vec4(vP, 1.)).xyz; vec2 uv = (vec2(uK.x * c.x / -c.z + uK.z, uK.y * -c.y / -c.z + uK.w) + .5) / uGrid; return mix(vC, textureLod(uFrame, uv, 0.).rgb, smoothstep(.45, .9, vVis)); }
void main(){
  vec3 e = normalize(uEye - vW), n = normalize(vN); float f = 1. - abs(dot(n, e)), px = max(fwidth(vSd), 1e-5), q = abs(vSd) / px, cut = (1. - smoothstep(uLine * 2.2, uLine * 2.2 + 1., q)) * uIn, core = (1. - smoothstep(uLine * .8, uLine * .8 + 1., q)) * uIn; vec3 seam = mix(uInk, vec3(1.), core);
  float key = dot(n, normalize(vec3(-.45, .8, .5))), l = .82 + .24 * key; vec3 hot = ramp(.76 + .24 * clamp(vSd * 1.4, 0., 1.)); hot = hot * (.86 + .2 * key) + .16 * uPulse + .20 * pow(max(0., dot(n, normalize(e + vec3(-.3, .7, .4)))), 30.);
  if (uKind == 0) {                                          // inner body
    vec3 c = video() * mix(1., l, .7); float in_ = smoothstep(-.5, .5, vSd / px) * uIn; c = mix(c, hot, in_ * mix(1., .28, uOut)); c = mix(c, seam, cut); o = vec4(c, 1.); return; }
  if (uKind == 1) {                                          // outer body: video when closed, glass when open
    if (vFade < .02) discard; vec3 c = video() * mix(1., l, .7); float g = mix(1., .30 + .66 * pow(f, 2.), uOpen); vec3 t = mix(c, mix(vC * .45, uInk, .3), uOpen * smoothstep(.35, 1., f) * .9); o = vec4(mix(t, seam, cut * uOpen), max(g, cut * uOpen) * smoothstep(0., .8, vFade)); return; }
  if (uKind == 2) { if (vFade < .02) discard; o = vec4(mix(vC, uPaper, .2), uOpen * (.10 + .10 * f) * smoothstep(0., .8, vFade)); return; }      // far side of the glass
  if (uKind == 3) { if (vFade < .5) discard; o = vec4(0.); return; }                                                                          // depth only
  if (uKind == 4) { o = vec4(hot, uOut); return; }           // the shared volume on its own
  o = vec4(mix(hot, vec3(1.), .25 * pow(f, 3.)), (.50 + .35 * f + .1 * uPulse) * uIn);           // the shared volume, also where something stands in front of it
}`;function fd(){let i={uEye:{value:rn()},uInk:{value:rn(...qe(q.ink))},uPaper:{value:rn(...qe(q.paper))},uFrame:{value:null},uToCam:{value:new Wt},uK:{value:new ce},uGrid:{value:new $t(1,1)},uOpen:{value:0},uIn:{value:0},uPulse:{value:0},uOut:{value:0},uLine:{value:1.3}},t={value:0},e={value:0},n={value:rn()},s={value:rn()},r=new Ve,a=new Ae,o=(m,g,x,p)=>{let y=new Ie(a,new kn({glslVersion:ni,vertexShader:py,fragmentShader:my,uniforms:{...i,uPull:x?s:n,uLift:m===1||m===2||m===3?t:e,uKind:{value:m}},...p}));return y.frustumCulled=!1,y.renderOrder=g,y.visible=!1,r.add(y),y},l=o(0,5,1,{}),c=o(4,6,0,{transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),h=o(2,11,0,{transparent:!0,side:Ze,depthWrite:!1}),f=o(3,12,0,{colorWrite:!1}),u=o(1,13,0,{transparent:!0,depthFunc:Ii}),d=o(5,20,0,{transparent:!0,depthWrite:!1,depthFunc:Is});return{u:i,lift:t,pull:s.value,group:r,set(m){for(let[g,x]of[[u,"A"],[f,"A"],[h,"A"],[l,"B"],[d,"C"],[c,"C"]])g.visible=!!m?.[x],m?.[x]&&(g.geometry=m[x]);i.uIn.value=m?.C?1:0,d.visible=!!m?.C,this.sum=c}}}var dd={id:"solidity",label:"Solidity",icon:Ln.solidity,curve:fy,whole:!0,view:{lens:1,yaw:-.24,pitch:.2,zoom:1},legend:[{mark:"ramp",label:"depth inside"},{mark:`<svg viewBox="0 0 34 18"><rect x="3" y="2" width="19" height="14" rx="2" fill="${q.calm}" fill-opacity=".45" stroke="${q.soft}" stroke-width="1.4"/><path d="M14 5h8v8h-8z" fill="${q.red}"/><path d="M22 5h9v8h-9z" fill="${q.object}"/></svg>`,label:"inside"},{mark:`<svg viewBox="0 0 34 18"><circle cx="17" cy="9" r="7" fill="${q.paper}" stroke="${q.ink}" stroke-width="1.6"/><path d="M14 9h6M15.500 7l-2 2 2 2M18.500 7l2 2-2 2" fill="none" stroke="${q.ink}" stroke-width="1.2"/></svg>`,label:"pull out"}],async mount(i){let{stage:t,case:e,data:n,group:s}=i,r={ready:!1,geo:new Map,fg:null,out:0,user:null};for(document.querySelector(`link[href="${cd}"]`)||document.head.append(Object.assign(document.createElement("link"),{rel:"stylesheet",href:cd})),t.style.set([0,3],{dim:.3},400),n.mesh?.length&&!n.blob&&!n.body&&([n[e.meta.pack?"body":"blob"],n.roi]=await Promise.all([e.meta.pack?e.loadBodies(n):hd(e.base+"solidity_mesh.bin.gz",e.abort.signal),hd(e.base+"solidity_roi.bin.gz",e.abort.signal)])),await e.geometry;i.alive&&!t.fitted;)await new Promise(u=>setTimeout(u,20));if(!i.alive||!Number.isFinite(e.meta.metrics?.solidity?.event)&&(await e.loadMetric("contact").catch(()=>null),!i.alive))return;r.at=new Array(e.N).fill(-1),(n.mesh||[]).forEach((u,d)=>{r.at[u.f]=d});let a=e.meta.metrics?.solidity?.event,o=r.calm=!Number.isFinite(a),l=n.risk||[],c=u=>r.at[u]>=0,h=e.N;r.focus=o?n.key?.[n.key.length>>1]:a;let f=(u,d,m)=>Array.from({length:h},(g,x)=>{let p=0;for(let y=Math.max(0,x-m);y<=Math.min(h-1,x+m);y++)p=Math.max(p,u(y)*(1-Ys(d,m,Math.abs(y-x))));return p});r.open=f(u=>o?c(u)?.82:0:Ys(.02,.12,l[u]||0),2,9),r.near=f(u=>o?c(u)?1:0:Ys(.02,.1,l[u]||0),6,26),r.labelA=u=>{let d=r.at[u]>=0?n.mesh[r.at[u]].a:null;for(let[m,g]of Object.entries(e.meta.labels||{}))if(g===d)return+m;return 0},r.body=fd(),s.add(r.body.group),i.s=r,r.now={},!(r.at[r.focus]>=0&&(r.shot=dh(i,r.focus,o),r.body.lift.value=r.shot.r*.14,await _y(i),!i.alive))&&(t.onRender((u,d)=>by(i,u,d)),t.onPointer(u=>Sy(u,i)),r.ready=!0,n.mesh?.length&&n.key?.length&&wy(i))},update(i,t){let{s:e,data:n,case:s,stage:r}=t;if(!e?.ready)return;let a=e.at[i],o=e.body,l=r.cloud.uniforms,c=e.now;c.g=a>=0?ul(t,a):null,c.m=a>=0?n.mesh[a]:null,c.open=a>=0?e.open[i]:0,o.set(c.g),o.u.uOpen.value=c.open,o.u.uFrame.value=l.uFrame.value,o.u.uK.value.copy(l.uK.value),o.u.uGrid.value.set(s.W,s.H),o.u.uToCam.value.fromArray(s.cam.c2w[i]).invert(),gy(t,i,a),yy(t,i),c.shelf=a>=0&&e.labelA(i)===3,r.style.set([0,3],{dim:.3+.3*e.near[i]}),c.spike=c.ball=null;let h=c.m?.spike;if(h&&c.g.C){let f=g=>rn(g[0],-g[1],-g[2]),u=f(h[0]),d=f(h[1]),m=d.clone().sub(u);if(m.length()>1e-6){m.normalize();let g=c.g.C.attributes.position.array,x=1e9,p=-1e9;for(let y=0;y<g.length;y+=3){let M=g[y]*m.x+g[y+1]*m.y+g[y+2]*m.z;M<x&&(x=M),M>p&&(p=M)}c.spike={a:u,q:d,e:m,way:(p-x)*1.25,v:ri(c.m.deep/(2*c.m.ref),0,1)}}}My(t,i),md(t,i),r.invalidate()},draw(i,t){let{s:e,stage:n,beat:s}=t;if(!e?.ready)return;let r=e.now,a=r.spike;if(e.knob=null,!a||r.open<.15)return!!s;let o=Ys(.15,.6,r.open),l=t.compact?20:ri(innerWidth*.023,26,48),c=n.project(a.a,{}),h=a.e.clone().multiplyScalar(e.out*a.way),f=n.project(a.q.clone(),{}),u=f.x-c.x,d=f.y-c.y,m=Math.hypot(u,d);m<6&&(u=.5,d=-.86,m=1);let g=u/m,x=d/m;if(s){let H=s.phase*2%1;i.strokeStyle=ge(q.red,.9*(1-H)),i.lineWidth=2.5,i.beginPath(),i.arc(c.x,c.y,8+52*Ge.out(H),0,7),i.stroke()}if(r.g.C){let H=r.ball||=vy(r.g.C),V=n.project(H.c,{}),U=ri(H.r*n.pxPerUnit(H.c),26,n.area.h*.11)*(1.5+(s?.5*Math.sin(s.phase*Math.PI*5)**2:0)),Y=i.createRadialGradient(V.x,V.y,U*.25,V.x,V.y,U);Y.addColorStop(0,ge(q.red,.22*o)),Y.addColorStop(1,ge(q.red,0)),i.fillStyle=Y,i.beginPath(),i.arc(V.x,V.y,U,0,7),i.fill()}let p=Math.max(m,16),y=c.x+g*p,M=c.y+x*p,S=4;i.globalAlpha=o,i.lineJoin="round",i.beginPath(),i.moveTo(c.x,c.y),i.lineTo(y-x*S,M+g*S),i.lineTo(y+x*S,M-g*S),i.closePath(),i.strokeStyle=q.paper,i.lineWidth=4,i.stroke(),i.fillStyle=q.ink,i.fill();let T=n.project(a.q.clone().add(h),{}),b=e.grab||e.hot?17:14,v=Math.max(t.compact?46:84,72+(Math.hypot(T.x-c.x,T.y-c.y)-m)),_=ri(y+g*v,n.area.x+22,n.area.x+n.area.w-22),R=M+x*v,w=n.project(a.a.clone().addScaledVector(a.e,a.way),{});e.knob={x:_,y:R,ux:g,uy:x,px:Math.max(60,Math.hypot(w.x-c.x,w.y-c.y))},i.strokeStyle=q.ink,i.lineWidth=1.4,i.setLineDash([3,4]),i.beginPath(),i.moveTo(y,M),i.lineTo(_-g*b,R-x*b),i.stroke(),i.setLineDash([]);let I=e.grab||e.hot;i.fillStyle=I?q.ink:q.paper,i.lineWidth=1.75,i.beginPath(),i.arc(_,R,b,0,7),i.fill(),i.stroke(),i.strokeStyle=I?q.paper:q.ink,i.lineCap="round";for(let H of[1,-1]){let V=_+g*H*8,U=R+x*H*8;i.beginPath(),i.moveTo(_+g*H*2,R+x*H*2),i.lineTo(V,U),i.moveTo(V-g*H*4-x*4,U-x*H*4+g*4),i.lineTo(V,U),i.lineTo(V-g*H*4+x*4,U-x*H*4-g*4),i.stroke()}let C=`${Math.round(a.v*100)}%`,E=g>.15?1:g<-.15?-1:1;i.font=Be(l,"500");let A=i.measureText(C).width+14,N=E>0?_+b+A<n.area.x+n.area.w:_-b-A>n.area.x;i.textAlign=N?E>0?"left":"right":"center",i.textBaseline="middle";let O=N?_+E*(b+10):ri(_,n.area.x+A/2,n.area.x+n.area.w-A/2),B=ri(N?R:R+b+l*.75,n.area.y+l*.6,n.area.y+n.area.h-l*.6);return i.lineWidth=7,i.strokeStyle=q.paper,i.strokeText(C,O,B),i.fillStyle=q.red,i.fillText(C,O,B),i.textBaseline="alphabetic",i.globalAlpha=1,!!s},unmount(i){let t=i.s;if(i.stage.canvas.style.cursor="",!!t){pd(i),t.deep&&i.stage.cloud&&(i.stage.cloud.geomOk=!1,i.stage.cloud.setFrame(i.stage.frame,i.case.frames.get(i.stage.frame)));for(let e of t.geo.values())for(let n of"ABC")e[n]?.dispose();for(let e of t.thumbs||[])e.tex?.dispose(),e.tex?.image?.close?.(),e.body.group.traverse(n=>n.material?.dispose());t.rt?.dispose()}}};function ul(i,t){let{s:e,data:n}=i,s=e.geo.get(t);if(s)return e.geo.delete(t),e.geo.set(t,s),s;let r=dy(n,t);if(s={A:r.A&&uh(r.A),B:r.B&&uh(r.B),C:r.C&&uh(r.C)},e.geo.set(t,s),e.geo.size>40){for(let[a,o]of e.geo)if(!n.key.includes(n.mesh[a].f)&&a!==t){for(let l of"ABC")o[l]?.dispose();e.geo.delete(a);break}}return s}function gy(i,t,e){let{s:n,data:s,stage:r,case:a}=i,o=r.cloud,l=o.fgTex.image.data,c=a.size;if(!a.fg||(pd(i),e<0))return;let{W:h,H:f}=a,u=s.roi.slice(e*c,(e+1)*c),d=xy(i,t,e);for(let m=0;m<c;m++)d[m]||(u[m]=0);n.fg={c:o,f:t};for(let m=0,g=0;m<f;m++)for(let x=0;x<h;x++,g++){let p=u[g];!p&&l[g*2]&&(p=x&&u[g-1]||x<h-1&&u[g+1]||m&&u[g-h]||m<f-1&&u[g+h]||x>1&&u[g-2]||x<h-2&&u[g+2]||m>1&&u[g-2*h]||m<f-2&&u[g+2*h]),p&&(l[g*2]=6)}o.fgTex.needsUpdate=!0}function xy(i,t,e){let{case:n}=i,{W:s,H:r}=n,a=new Uint8Array(s*r),o=ul(i,e),l=new Wt().fromArray(n.cam.c2w[t]).invert().elements,c=n.cam;for(let h of[o.A,o.B])if(h){let f=h.attributes.position.array,u=h.index.array,d=f.length/3,m=new Float32Array(d),g=new Float32Array(d);for(let x=0;x<d;x++){let p=f[x*3],y=f[x*3+1],M=f[x*3+2],S=-(l[2]*p+l[6]*y+l[10]*M+l[14]);m[x]=c.fx*(l[0]*p+l[4]*y+l[8]*M+l[12])/S+c.cx,g[x]=-c.fy*(l[1]*p+l[5]*y+l[9]*M+l[13])/S+c.cy}for(let x=0;x<u.length;x+=3){let p=u[x],y=u[x+1],M=u[x+2],S=Math.max(0,Math.floor(Math.min(m[p],m[y],m[M]))),T=Math.min(s-1,Math.ceil(Math.max(m[p],m[y],m[M]))),b=Math.max(0,Math.floor(Math.min(g[p],g[y],g[M]))),v=Math.min(r-1,Math.ceil(Math.max(g[p],g[y],g[M])));if(T-S<4&&v-b<4){for(let R=b;R<=v;R++)for(let w=S;w<=T;w++)a[R*s+w]=1;continue}let _=(m[y]-m[p])*(g[M]-g[p])-(m[M]-m[p])*(g[y]-g[p]);if(_)for(let R=b;R<=v;R++)for(let w=S;w<=T;w++){let I=((w-m[p])*(g[M]-g[p])-(m[M]-m[p])*(R-g[p]))/_,C=((m[y]-m[p])*(R-g[p])-(w-m[p])*(g[y]-g[p]))/_;I>-.1&&C>-.1&&I+C<1.1&&(a[R*s+w]=1)}}}return a}function pd(i){let{s:t,case:e}=i,n=t.fg;if(!n)return;t.fg=null;let s=e.size*2,r=n.c.frame;r<0||!n.c.fgTex?.image||(n.c.fgTex.image.data.set(e.fg.subarray(r*s,(r+1)*s)),n.c.fgTex.needsUpdate=!0)}function vy(i){let t=i.attributes.position.array,e=rn(),n=rn();for(let r=0;r<t.length;r+=3)e.add(n.fromArray(t,r));e.divideScalar(t.length/3);let s=[];for(let r=0;r<t.length;r+=3)s.push(e.distanceTo(n.fromArray(t,r)));return s.sort((r,a)=>r-a),{c:e,r:s[Math.floor(s.length*.8)]}}function dh(i,t,e){let{s:n,stage:s}=i,r=ul(i,n.at[t]),a=[],o=(u,d)=>{let m=u.attributes.position.array,g=u.attributes.fade?.array,x=u.userData.pick;for(let p=0;p<m.length/3;p+=x?1:5)(!x||x[p])&&(d||g[p]>120)&&a.push([m[p*3],m[p*3+1],m[p*3+2]])};o(r.B,!0),o(r.A,!1);let l=(u,d)=>{let m=a.map(g=>g[u]).sort((g,x)=>g-x);return m[Math.floor(d*(m.length-1))]},c=rn(...[0,1,2].map(u=>(l(u,.03)+l(u,.97))/2)),h=()=>a.map(u=>c.distanceTo(rn(...u))).sort((u,d)=>u-d)[Math.floor(a.length*.95)],f=h();if(r.C){let u=r.C.attributes.position.array,d=rn(),m=rn();for(let p=0;p<u.length;p+=3)d.add(m.fromArray(u,p));d.divideScalar(u.length/3);let g=0;for(let p=0;p<u.length;p+=3)g=Math.max(g,d.distanceTo(m.fromArray(u,p)));let x=Math.min(1,g*5.5/f);c.lerp(d,fh(.75,.3,x)),f=Math.min(h(),g*5.5)}return{c,r:f,fill:e?.3:.42}}function yy(i,t){let e=i.case,n=i.stage.cloud,s=e.contact?.shift;if(!s||!n?.geomOk||!n.fgTex)return;let r=n.depthTex.image.data,a=n.fgTex.image.data,o=e.label,l=t*e.size,c=s/(e.cam.invMax-e.cam.invMin)*4094;for(let h=0;h<e.size;h++)(o[l+h]===1||a[h*2]===1)&&e.depth[l+h]&&(r[h]=ri(Math.round(e.depth[l+h]+c),1,65e3));n.depthTex.needsUpdate=!0,i.s.deep=!0}async function _y(i){let{s:t,case:e,data:n}=i,s=e.N,r=[],a=performance.now();for(let l=0;l<n.mesh.length;l++){let c=n.mesh[l].f;if(!(l%4&&c!==t.focus&&l!==n.mesh.length-1)&&(r.push([c,c===t.focus?t.shot:dh(i,c,t.calm)]),performance.now()-a>12)){if(await new Promise(h=>setTimeout(h)),!i.alive)return;a=performance.now()}}let o=Array.from({length:s},(l,c)=>{let h=r[0],f=r[r.length-1];for(let d of r)if(d[0]<=c&&(h=d),d[0]>=c){f=d;break}if(h[0]>c)return f[1];if(f[0]<c||h===f)return h[1];let u=(c-h[0])/(f[0]-h[0]);return{c:h[1].c.clone().lerp(f[1].c,u),r:fh(h[1].r,f[1].r,u)}});t.path=o.map((l,c)=>{let h=rn(),f=0,u=0;for(let d=Math.max(0,c-7);d<=Math.min(s-1,c+7);d++){let m=Math.exp(-((d-c)**2)/18);h.addScaledVector(o[d].c,m),f+=o[d].r*m,u+=m}return{c:h.divideScalar(u),r:f/u,fill:t.shot.fill}})}function My(i,t){let{s:e,stage:n}=i,s=e.path?.[t];if(!s||e.free||!n.K)return;if(n.touched&&e.seen){e.free=!0;return}let r=Ys(0,1,e.near[t]),a=e.base||=(n.baseTarget||n.target).clone(),o=n.area,l=s.r*n.K.fy/(s.fill*Math.min(o.h,o.w*.9)),c=fh(1,ri(l/n.home.z,e.calm?.78:.44,e.calm?1:1.7),r),h=a.clone().lerp(s.c,e.calm?r*.45:r),f=e.seen;f&&f.c.distanceTo(h)<n.unit*.004&&Math.abs(f.zoom-c)<.006||(n.setView({target:h.toArray(),zoom:c},f?520:700),e.seen={c:h,zoom:c})}function by(i,t,e){let{s:n,stage:s,beat:r}=i,a=n.now,o=n.body.u;o.uEye.value.copy(s.camera.position),o.uPulse.value=r?Math.sin(r.phase*Math.PI*5)**2:0,o.uLine.value=1.2*s.dpr;let l=r?.phase??0,c=r&&!i.reducedMotion?l<.22?0:l<.5?Ge.inOut((l-.22)/.28):l<.72?1:1-Ge.inOut((l-.72)/.28):0,h=n.user??c,f=h-n.out,u=!n.grab&&!r&&Math.abs(f)>.002&&!i.reducedMotion;n.out=u?n.out+f*(1-Math.exp(-e/90)):h,a.spike?n.body.pull.copy(a.spike.e).multiplyScalar(n.out*a.spike.way):n.body.pull.set(0,0,0),o.uOut.value=Ys(0,.12,n.out),n.body.sum&&(n.body.sum.visible=!!a.g?.C&&n.out>.004);let d=a.shelf&&s.lens>.15?0:1;return n.a3!==d&&(n.a3=d,s.style.set(3,{alpha:d})),Ty(i),u}function Sy(i,t){let{s:e,stage:n}=t,s=e.knob;if(i.type==="drag"&&e.grab){e.user=ri(e.grab.v+((i.x-e.grab.x)*e.grab.ux+(i.y-e.grab.y)*e.grab.uy)/e.grab.px,0,1.6),n.invalidate();return}if(i.type==="up"&&e.grab){e.grab=null,e.user<.06&&(e.user=null),n.invalidate();return}let r=!!s&&i.type!=="leave"&&Math.hypot(i.x-s.x,i.y-s.y)<26;if(i.type==="down"&&r)return e.grab={...s,x:i.x,y:i.y,v:e.out},n.touched=!0,n.invalidate(),!0;(i.type==="move"||i.type==="leave")&&r!==e.hot&&(e.hot=r,n.canvas.style.cursor=r?"grab":"",n.invalidate())}function wy(i){let{s:t,case:e,panel:n,timeline:s,data:r}=i,a=2,o=i.compact?84:208,l=i.compact?60:132,c=e.meta.metrics?.solidity?.event;n.classList.add("sol"),t.rt=new $e(o*a,l*a,{samples:4}),t.buf=new Uint8Array(o*l*a*a*4),t.mini=new Ye(24,o/l,.01,100),t.mini.matrixAutoUpdate=!1,t.thumbs=r.key.filter(h=>t.at[h]>=0).map(h=>{let f=document.createElement("button"),u=document.createElement("canvas"),d=document.createElement("span"),m=r.risk?.[h]||0;u.width=o*a,u.height=l*a,d.textContent=`${(h/e.fps).toFixed(1)}s`,d.style.setProperty("--c",h===c?q.red:q.ink),f.append(u,d),f.setAttribute("aria-label",`Frame ${h}`),f.onclick=()=>{s.pause(),s.seek(h)},f.style.setProperty("--r",m>.02?Qe(.35+.65*m):q.calm),f.style.setProperty("--w",`${Math.max(3,m*100)}%`),n.append(f);let g=fd(),x=new gi,p=dh(i,h,!1),y={f:h,b:f,cv:u,body:g,scene:x,shot:p,stale:!1};return x.add(g.group),g.set(ul(i,t.at[h])),g.u.uOpen.value=t.calm?.82:Math.max(.55,t.open[h]),g.u.uK.value.set(e.cam.fx,e.cam.fy,e.cam.cx,e.cam.cy),g.u.uGrid.value.set(e.W,e.H),g.u.uToCam.value.fromArray(e.cam.c2w[h]).invert(),g.u.uLine.value=2,e.frames.decode(h).then(M=>{if(!i.alive){M.close();return}let S=y.tex=new We(M);S.flipY=!1,S.generateMipmaps=!1,S.minFilter=S.magFilter=Pe,S.colorSpace=yn,S.needsUpdate=!0,g.u.uFrame.value=S,y.stale=!0,i.stage.invalidate()},()=>{}),y}),t.turn=0,md(i,i.frame)}function Ty(i){let{s:t,stage:e}=i;if(!t.thumbs)return;let n=e.camera.quaternion;if(!t.q||t.q.angleTo(n)>.02){t.q=n.clone();for(let s of t.thumbs)s.stale=!0}for(let s=0;s<t.thumbs.length;s++){let r=t.thumbs[(t.turn+s)%t.thumbs.length];if(!r.stale||!r.tex)continue;t.turn=(t.turn+s+1)%t.thumbs.length,r.stale=!1;let a=e.renderer,o=t.mini,l=r.shot.r*.92/Math.tan(12*Math.PI/180),c=r.shot.c.clone().add(rn(0,0,l).applyQuaternion(n));o.near=l*.1,o.far=l*6,o.updateProjectionMatrix(),o.matrix.compose(c,n,rn(1,1,1)),o.matrixWorldNeedsUpdate=!0,o.updateMatrixWorld(!0),r.body.u.uEye.value.copy(c);let h=a.getClearColor(new ie),f=a.getClearAlpha();a.setRenderTarget(t.rt),a.setClearColor(new ie().setRGB(...qe(q.paper),is),1),a.clear(),a.render(r.scene,o),a.readRenderTargetPixels(t.rt,0,0,t.rt.width,t.rt.height,t.buf),a.setRenderTarget(null),a.setClearColor(h,f);let u=t.rt.width,d=t.rt.height,m=new ImageData(u,d);for(let g=0;g<d;g++)m.data.set(t.buf.subarray((d-1-g)*u*4,(d-g)*u*4),g*u*4);for(let g=3;g<m.data.length;g+=4)m.data[g]=255;r.cv.getContext("2d").putImageData(m,0,0),e.invalidate();break}}function md(i,t){let{s:e}=i;if(!e.thumbs)return;let n=null;for(let s of e.thumbs)Math.abs(s.f-t)<=3&&(!n||Math.abs(s.f-t)<Math.abs(n.f-t))&&(n=s);for(let s of e.thumbs){let r=s===n;s.on!==r&&(s.on=r,s.b.setAttribute("aria-current",r))}}document.querySelector('link[href$="css/robot.css"]')||document.head.append(Object.assign(document.createElement("link"),{rel:"stylesheet",href:new URL("../css/robot.css?v=fb11a305",import.meta.url).href}));var li=(i,t,e)=>Math.max(t,Math.min(e,i)),yh=(i,t,e)=>{let n=li((e-i)/(t-i),0,1);return n*n*(3-2*n)},dl=(i,t,e)=>ml(Math.min(e,2*(i.p90[t]??1)),i.prep.k),ml=(i,t=1)=>{let e=Math.max(0,i*t-.04);return e*e/(e*e+.003)},ph=i=>i.name.replace(/_\d+$/,""),pl=i=>/finger|thumb/.test(i.name)?.08/.18:1,qr=(i,t)=>{let e=i.grow?i.grow[0][1]:i.m;for(let[n,s]of i.grow||[])n<=t&&(e=s);return e},_i=12,oi=3,Xr=26,gh="#1747b8";function Ey(i,t){if(!i.along)return;let e=i.n;for(let n=0;n<t.N;n++){let s=i.poses[n],r=i.along[n];if(!s||!r)continue;let a=t.cam.c2w[n];for(let o=0;o<12;o++)o%4<3&&(s[o]*=r);for(let o=0;o<3;o++)s[12+o]=a[12+o]+(s[12+o]-a[12+o])*r;for(let o=n*e*3,l=o+e*3;o<l;o++)i.tracks[o]=a[12+o%3]+(i.tracks[o]-a[12+o%3])*r}}function Ay(i,t){if(i.prep)return i.prep;Ey(i,t);let{n:e,m:n,ghost:s,refPts:r}=i,a=[0,0,0],o=U=>[s[U*3],s[U*3+1],s[U*3+2]];for(let U=0;U<3;U++){let Y=Array.from({length:n},($,tt)=>s[tt*3+U]).sort(($,tt)=>$-tt);a[U]=Y[n>>1]}let l=[0,0,0,0,0,0];for(let U=0;U<n;U++){let[Y,$,tt]=o(U).map((G,j)=>G-a[j]);l[0]+=Y*Y,l[1]+=Y*$,l[2]+=Y*tt,l[3]+=$*$,l[4]+=$*tt,l[5]+=tt*tt}let c=new X(1,.7,.2);for(let U=0;U<40;U++)c.set(l[0]*c.x+l[1]*c.y+l[2]*c.z,l[1]*c.x+l[3]*c.y+l[4]*c.z,l[2]*c.x+l[4]*c.y+l[5]*c.z).normalize();let h=t.cam.c2w[i.ref]||t.cam.c2w[0],f=new X(h[12]-a[0],h[13]-a[1],h[14]-a[2]).normalize(),u=new X(h[4],h[5],h[6]);Math.abs(c.dot(f))>.8&&c.set(h[0],h[1],h[2]);let d=c.clone().addScaledVector(f,-c.dot(f)).normalize();d.x<0&&d.negate();let m=f.clone().cross(d).normalize();m.dot(u)<0&&(m.negate(),d.negate());let g=0,x=[];for(let U=0;U<n;U++){let Y=o(U);x.push(Math.hypot(Y[0]-a[0],Y[1]-a[1],Y[2]-a[2]))}x.sort((U,Y)=>U-Y),g=x[n*.97|0];let p=g*2/Math.sqrt(n)*1.6,y=new Map,M=(U,Y,$)=>(U+512)*1048576+(Y+512)*1024+$+512,S=U=>Math.floor(U/p);for(let U=0;U<n;U++){let Y=o(U),$=M(S(Y[0]-a[0]),S(Y[1]-a[1]),S(Y[2]-a[2]));(y.get($)||y.set($,[]).get($)).push(U)}let T=new Float32Array(n),b=new Float32Array(n*3),v=new X,_=new X,R=new X;for(let U=0;U<n;U++){let Y=o(U),$=[0,1,2].map(G=>S(Y[G]-a[G])),tt=[];for(let G=-1;G<=1;G++)for(let j=-1;j<=1;j++)for(let ht=-1;ht<=1;ht++)for(let Et of y.get(M($[0]+G,$[1]+j,$[2]+ht))||[])Et!==U&&tt.push([Et,Math.hypot(s[Et*3]-Y[0],s[Et*3+1]-Y[1],s[Et*3+2]-Y[2])]);tt.sort((G,j)=>G[1]-j[1]),T[U]=tt[2]?.[1]??p,v.set(0,0,0);for(let G=0;G+1<Math.min(tt.length,10);G++)_.set(...o(tt[G][0])).sub(R.set(...Y)),R.set(...o(tt[G+1][0])).sub(new X(...Y)),_.cross(R),_.dot(f)<0&&_.negate(),_.lengthSq()>1e-16&&v.add(_.normalize());v.lengthSq()<1e-6&&v.copy(f),v.normalize().toArray(b,U*3)}let w=T.slice().sort()[n*.8|0],I=[],C=new Float32Array(e).fill(1/0),E=0;for(let U=0;U<Math.min(e,170);U++){I.push(E);let Y=-1,$=0;for(let tt=0;tt<e;tt++){let G=Math.hypot(r[tt*3]-r[E*3],r[tt*3+1]-r[E*3+1],r[tt*3+2]-r[E*3+2]);G<C[tt]&&(C[tt]=G),C[tt]>Y&&(Y=C[tt],$=tt)}E=$}let A=8,N=new Uint16Array(n*A),O=new Float32Array(n*A),B=(g*.09)**2;for(let U=0;U<n;U++){let Y=o(U),$=[];for(let tt=0;tt<e;tt++){let G=(r[tt*3]-Y[0])**2+(r[tt*3+1]-Y[1])**2+(r[tt*3+2]-Y[2])**2;if($.length<A||G<$[$.length-1][1]){let j=$.length;for(;j&&$[j-1][1]>G;)j--;$.splice(j,0,[tt,G]),$.length>A&&$.pop()}}$.forEach(([tt,G],j)=>{N[U*A+j]=tt,O[U*A+j]=1/(G+B)})}let H=new Float32Array(n);for(let U=0;U<n;U++)H[U]=(i.ghostRGB[U*3]*.3+i.ghostRGB[U*3+1]*.59+i.ghostRGB[U*3+2]*.11)/255;let V=[];for(let U=0;U<n;U++){let Y=o(U);V.push(Math.abs((Y[0]-a[0])*m.x+(Y[1]-a[1])*m.y+(Y[2]-a[2])*m.z))}return V=V.sort((U,Y)=>U-Y)[n*.98|0],i.prep={tall:V,c:new X(...a),e1:d,e2:m,e3:f,ext:g,step:w,nor:b,lum:H,order:I,K:A,knn:N,kw:O,k:pl(i),hot:i.p90.map(U=>U==null?null:ml(U,pl(i))),box:null}}function _d(i,t){let e=-1,n=-1;return i.links.forEach((s,r)=>{let a=s.p90[t];if(a==null)return;let o=ml(a,pl(s));o>e&&(e=o,n=r)}),[e<0?null:e,n]}function gd(i){let t=i.robot,e=i.meta.metrics?.robot?.event;if(Number.isFinite(e)){let r=t.links.findIndex(a=>a.name===t.link);return{frame:e,link:r<0?Math.max(0,_d(t,e)[1]):r}}let n=0,s=5;return t.links.forEach((r,a)=>{let o=r.p90.filter(l=>l!=null&&ml(l,pl(r))>=.35).length;o>s&&(s=o,n=a)}),s>5?{frame:-1,link:n}:(s=-1,t.links.forEach((r,a)=>{if(/finger|thumb/.test(r.name))return;let o=0,l=null;for(let c=0;c<i.N;c++)r.T(c,Xe)&&(Me.set(r.ghost[0],r.ghost[1],r.ghost[2]).applyMatrix4(Xe),l&&(o+=Math.min(l.distanceTo(Me),r.length*.2)),l=(l||new X).copy(Me));o>s&&(s=o,n=a)}),{frame:-1,link:n})}var xd=`
precision highp float; uniform mat4 viewMatrix, projectionMatrix, uT; uniform float uStep, uPx; in vec3 position, normal; in float lum; out float vS; out float vL;
void main(){ vec4 w = uT * vec4(position, 1.), e = viewMatrix * w; vec3 n = normalize(mat3(viewMatrix) * mat3(uT) * normal);
  vS = .5 + .5 * dot(n, normalize(vec3(-.45, .7, .62))); vL = lum; gl_Position = projectionMatrix * e; gl_PointSize = clamp(uStep * uPx / max(1e-6, -e.z), 2., 90.); }`,vd=`
precision highp float; uniform float uId; in float vS; in float vL; out vec4 o;
void main(){ vec2 d = gl_PointCoord - .5; if (dot(d,d) > .25) discard; o = vec4(uId / 255., vS, vL, 1.); }`,Ry=`
precision highp float; uniform sampler2D uTex; uniform vec2 uRes; uniform float uW; uniform float uFill[${_i+oi+1}]; uniform float uLine[${_i+oi+1}]; uniform vec3 uBlue, uDeep; out vec4 o;
int idAt(vec2 p){ return int(texture(uTex, p / uRes).r * 255. + .5); }
void main(){
  vec2 p = gl_FragCoord.xy; vec4 t = texture(uTex, p / uRes); int c = int(t.r * 255. + .5), k = c; float hit = 0.;
  for (int i = 0; i < 16; i++) { float a = float(i) * .3927; for (int r = 1; r <= 2; r++) { int q = idAt(p + vec2(cos(a), sin(a)) * uW * float(r) * .5); if (q != c) { hit += 1.; if (c == 0) k = q; } } }
  float edge = smoothstep(1., 9., hit) * uLine[k], fill = c > 0 ? uFill[c] : 0.;
  vec3 body = mix(uDeep, mix(uBlue, vec3(1.), .55), clamp((t.g - .45) * 1.7 + (t.b - .45) * .55, 0., 1.));
  if (c > ${_i}) body = uBlue;
  float a = max(edge, fill); if (a < .004) discard; o = vec4(mix(body, uBlue, edge), a);
}`,Cy=`
precision highp float; uniform mat4 viewMatrix, projectionMatrix; uniform float uStep, uPx; in vec3 position; in float heat; out float vH;
void main(){ vec4 e = viewMatrix * vec4(position, 1.); vH = heat; gl_Position = heat < .1 ? vec4(9.) : projectionMatrix * e; gl_PointSize = clamp(uStep * uPx / max(1e-6, -e.z), 2., 60.); }`,Py=`
precision highp float; uniform float uPulse; in float vH; out vec4 o; ${Ji}
void main(){ vec2 d = gl_PointCoord - .5; float r = dot(d, d) * 4.; if (r > 1.) discard; o = vec4(ramp(vH), smoothstep(.1, .6, vH) * (.22 + .2 * uPulse) * (1. - r * r)); }`,Iy="precision highp float; in vec3 position; void main(){ gl_Position = vec4(position.xy, 0., 1.); }",Ly="precision highp float; uniform mat4 viewMatrix, projectionMatrix; in vec3 position; in float age; out float vA; void main(){ vA = age; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",Ny="precision highp float; uniform vec3 uBlue; uniform float uO; in float vA; out vec4 o; void main(){ o = vec4(uBlue, vA * vA * uO); }",Wr=(i,t,e,n={})=>new kn({glslVersion:ni,vertexShader:i,fragmentShader:t,uniforms:e,...n}),fl=null,Xe=new Wt,Me=new X,_n=new X,Dy='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="11" width="10" height="10" rx="1.500" stroke-dasharray="2 2.600"/><rect x="11" y="3" width="10" height="10" rx="1.500" fill="currentColor" fill-opacity=".28"/></svg>',Md={id:"robot",label:"Robot",icon:Ln.robot,view:{lens:1,yaw:-.3,pitch:.14},legend:[{mark:`<svg viewBox="0 0 34 18"><rect x="3" y="2" width="28" height="14" rx="4" fill="${q.rigid}" fill-opacity=".25" stroke="${q.rigid}" stroke-width="2"/></svg>`,label:"rigid"},{mark:`<svg viewBox="0 0 34 18"><g stroke="${q.rigid}" stroke-width="2.400" stroke-linecap="round" fill="none"><path d="M13 12V2M13 12h13M13 12l-8 5"/></g></svg>`,label:"motion"},{mark:`<svg viewBox="0 0 34 18"><path d="M6 9 27 6v6z" fill="${q.red}"/><circle cx="6" cy="9" r="3.500" fill="none" stroke="${q.rigid}" stroke-width="1.800"/><circle cx="28" cy="9" r="4.500" fill="${q.red}"/></svg>`,label:"gap"},{mark:"ramp",label:"error"}],curve(i){let t=i.robot,e=gd(i);return{values:Array.from({length:i.N},(n,s)=>_d(t,s)[0]),events:e.frame<0?[]:[{frame:e.frame,kind:"bend",label:"bends"}]}},mount(i){let{stage:t,group:e,data:n,case:s,panel:r}=i,a=n.links.slice(0,_i);for(let g of a)Ay(g,s);let o=gd(s),l=i.s={links:a,sel:Math.min(o.link,a.length-1),ev:o,pull:0,vel:0,hold:!1,off:new X,hover:-1,spin:[0,0],M:a.map(()=>new Wt),on:a.map(()=>!1)};t.style.set(0,{dim:.3},500),l.groups=[...new Set(a.map(ph))].map(g=>a.map((x,p)=>p).filter(x=>ph(a[x])===g)),l.follow=l.groups.map(g=>Fy(a,g,o.link,s.N)),l.home=Math.max(0,l.groups.findIndex(g=>g.includes(l.sel))),l.group=fl?.id===s.id&&l.groups[fl.group]?fl.group:l.home,a.length&&(l.sel=l.follow[l.group][i.frame]),l.bodies=new gi,l.rt=new $e(4,4,{minFilter:Se,magFilter:Se}),l.pts=a.map((g,x)=>{let p=g.prep,y=new Ae;y.setAttribute("position",new pe(g.ghost,3)),y.setAttribute("normal",new pe(p.nor,3)),y.setAttribute("lum",new pe(p.lum,1));let M=new ss(y,Wr(xd,vd,{uT:{value:new Wt},uStep:{value:p.step*2.6},uPx:{value:1},uId:{value:x+1}}));return M.frustumCulled=!1,l.bodies.add(M),M}),l.echo=Array.from({length:oi},(g,x)=>{let p=new ss(l.pts[0]?.geometry,Wr(xd,vd,{uT:{value:new Wt},uStep:{value:.01},uPx:{value:1},uId:{value:_i+1+x}},{depthTest:!1,depthWrite:!1}));return p.frustumCulled=!1,p.renderOrder=-oi+x,p.visible=!1,l.pts.length&&l.bodies.add(p),p});let c=new Ae;c.setAttribute("position",new pe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),l.veil=new Ie(c,Wr(Iy,Ry,{uTex:{value:l.rt.texture},uRes:{value:new $t(1,1)},uW:{value:3},uFill:{value:Array(_i+oi+1).fill(0)},uLine:{value:Array(_i+oi+1).fill(0)},uBlue:{value:new X(...qe(q.rigid))},uDeep:{value:new X(...qe(gh))}},{transparent:!0,depthTest:!1,depthWrite:!1})),l.veil.frustumCulled=!1,l.veil.renderOrder=50,l.skin=new ss(new Ae,Wr(Cy,Py,{uStep:{value:.01},uPx:{value:1},uPulse:{value:0}},{transparent:!0,depthTest:!1,depthWrite:!1}));let h=Math.max(1,...a.map(g=>g.m));l.skin.geometry.setAttribute("position",new pe(new Float32Array(h*3),3)),l.skin.geometry.setAttribute("heat",new pe(new Float32Array(h),1)),l.skin.frustumCulled=!1,l.skin.renderOrder=42,e.add(l.skin);let f=new Ae,u=[];for(let g=0;g<Xr;g++)u.push(g*2,g*2+1,g*2+2,g*2+2,g*2+1,g*2+3);f.setAttribute("position",new pe(new Float32Array((Xr+1)*6),3)),f.setAttribute("age",new pe(new Float32Array((Xr+1)*2),1)),f.setIndex(u),l.ribbon=new Ie(f,Wr(Ly,Ny,{uBlue:{value:new X(...qe(q.rigid))},uO:{value:.3}},{transparent:!0,depthWrite:!1,depthTest:!1,side:Je})),l.ribbon.frustumCulled=!1,l.ribbon.renderOrder=45,e.add(l.ribbon,l.veil),t.onRender((g,x)=>Oy(i,x)||void 0),t.onRender(()=>By(i)),r.classList.add("robp"),i.compact&&t.setView({py:.16},0),r.innerHTML=`<div class="rob"><div class="cell"><canvas class="pin"></canvas></div><div class="row"><button class="pull" aria-label="Pull apart" aria-pressed="false">${Dy}</button><div class="num"></div></div><div class="links"></div></div>`,l.pin=r.querySelector(".pin"),l.num=r.querySelector(".num"),l.btn=r.querySelector(".pull"),l.btn.onclick=()=>xh(i,!l.hold);let d=null;if(l.pin.onpointerdown=g=>{l.pin.setPointerCapture(g.pointerId),d=[g.clientX,g.clientY,...l.spin]},l.pin.onpointermove=g=>{d&&(l.spin=[li(d[2]+(g.clientX-d[0])*.009,-1.2,1.2),li(d[3]+(g.clientY-d[1])*.009,-1.2,1.2)],$s(i))},l.pin.onpointerup=()=>{d=null},l.pin.onpointercancel=()=>{d&&(l.spin=[d[2],d[3]],$s(i)),d=null},l.pin.ondblclick=()=>{l.spin=[0,0],$s(i)},l.keys=l.groups.map((g,x)=>{let p=document.createElement("button"),y=()=>l.follow[x][i.frame];p.title=ph(a[g[0]]).replaceAll("_"," "),p.setAttribute("aria-label",p.title),p.innerHTML='<canvas class="sil"></canvas><canvas class="bar"></canvas>',p.onclick=()=>yd(i,x),p.onpointerenter=()=>{l.hover=y(),t.invalidate()},p.onpointerleave=()=>{l.hover=-1,t.invalidate()},r.querySelector(".links").append(p);let M=p.lastChild;M.width=s.N,M.height=1;let S=M.getContext("2d");for(let T=0;T<s.N;T++){let b=Math.max(-1,...g.map(v=>a[v].prep.hot[T]??-1));S.fillStyle=b<0?q.line:Qe(b),S.fillRect(T,0,1,1)}return p}),!a.length){r.replaceChildren();return}let m=l.groups.length;r.querySelector(".links").style.setProperty("--cols",m>4?3:2),m<2&&(r.querySelector(".links").style.display="none"),l.ro=new ResizeObserver(()=>{$s(i),vh(i)}),l.ro.observe(l.pin),wd(i),Td(i),t.onPointer(g=>{if(g.type==="leave"){l.hover=-1,t.canvas.style.cursor="",t.invalidate();return}if(g.type==="move"){let x=mh(i,g.x,g.y);x!==l.hover&&(l.hover=x,t.canvas.style.cursor=x<0?"":x===l.sel?"move":"pointer",t.invalidate());return}if(g.type==="tap"){let x=mh(i,g.x,g.y);x>=0&&yd(i,l.groups.findIndex(p=>p.includes(x)),!0);return}if(g.type==="down")return g.event.button||g.event.shiftKey||mh(i,g.x,g.y)!==l.sel||g.event.pointerType==="touch"?void 0:(l.grab={x:g.x,y:g.y,base:l.off.clone().multiplyScalar(l.pull),moved:!1},!0);if(g.type==="drag"&&l.grab){let x=g.x-l.grab.x,p=g.y-l.grab.y;Math.abs(x)+Math.abs(p)>3&&(l.grab.moved=!0);let y=a[l.sel],M=1/t.pxPerUnit(Me.copy(y.prep.c).applyMatrix4(l.M[l.sel])),S=t.camera.matrixWorld.elements;l.off.set(S[0]*x-S[4]*p,S[1]*x-S[5]*p,S[2]*x-S[6]*p).multiplyScalar(M).add(l.grab.base),l.pull=1,l.vel=0,t.invalidate();return}if(g.type==="up"&&l.grab){let x=l.grab;l.grab=null,!x.moved&&l.hold?xh(i,!1):x.moved&&(l.hold=!1,l.btn.setAttribute("aria-pressed",!1)),t.invalidate()}})},update(i,t){let{s:e,stage:n}=t;if(!e)return;if(e.links.length&&(e.sel=e.follow[e.group][i]),n.fitted&&!e.framed)e.framed=!0,Sd(t,900);else if(e.framed&&e.links[e.sel]){let l=bd(t,i);n.targetAnim?n.targetAnim.to=l:n.target.copy(l)}e.links.forEach((l,c)=>{e.on[c]=!!l.T(i,e.M[c])});let s=e.links.map((l,c)=>c).filter(l=>e.on[l]),r=[],a=Math.floor(64/Math.max(1,s.length)),o=0;for(let l of s){let c=e.links[l],h=c.prep.order,f=c.n;for(let u=0,d=0;u<h.length&&d<a;u++){let m=h[u],g=i*f+m;c.vis[g]&&c.vis[g]!==2&&(d++,r.push(c.tracks[g*3],c.tracks[g*3+1],c.tracks[g*3+2],dl(c,i,Uy(c,i,m))))}o+=c.prep.ext}n.style.heat(r.length?r:null,s.length?o/s.length*.85/Math.sqrt(a/4):1,{labels:[1]}),Hy(t,i),Cd(t,i),Pd(t,i),$s(t),vh(t)},draw(i,t){let{s:e,stage:n,frame:s,beat:r}=t;if(!e)return;let a={},o={},l=t.compact?.8:n.h>1200?1.5:1,c=r&&!t.reducedMotion?Math.sin(li((r.phase-.5)*2,0,1)*Math.PI*2*1.5)**2:0;return e.skin.material.uniforms.uPulse.value=c,e.links.forEach((h,f)=>{if(!e.on[f])return;let u=f===e.sel;if(!u)return;let d=h.prep,m=h.n,g=e.M[f],x=d.order,p=Math.min(x.length,t.compact?45:90),y=e.pull,M=[];for(let b=0;b<m;b++){let v=b<x.length?x[b]:b,_=s*m+v,R=h.vis[_];if(!R||b>=x.length&&R<2||b>=p&&R<2||b>=x.length&&d.order.includes(v))continue;let w=h.residual[_],I=dl(h,s,w);w===w&&(Me.set(h.refPts[v*3],h.refPts[v*3+1],h.refPts[v*3+2]).applyMatrix4(g),y&&Me.addScaledVector(e.off,y),n.project(Me,a),n.project(_n.set(h.tracks[_*3],h.tracks[_*3+1],h.tracks[_*3+2]),o),a.ok&&o.ok&&M.push([I,a.x,a.y,o.x,o.y,R]))}M.sort((b,v)=>b[0]-v[0]);let S=(u?1:.6)*l,T=ge(q.rigid,u?.85:.5);for(let[b,v,_,R,w]of M){let I=Math.hypot(R-v,w-_)||1,C=(1+2.6*b+1.6*c*b)*S,E=-(w-_)/I*C,A=(R-v)/I*C;i.fillStyle=Math.abs(y)>.03&&b<.35?ge(q.rigid,.28):Qe(b),i.globalAlpha=u?.5+.45*b:.35+.5*b,i.beginPath(),i.moveTo(v,_),i.lineTo(R+E,w+A),i.lineTo(R-E,w-A),i.fill()}if(i.globalAlpha=1,u){i.strokeStyle=T,i.lineWidth=1.3*l;for(let[b,v,_]of M)b<.15||(i.beginPath(),i.arc(v,_,2.4*S,0,7),i.stroke())}for(let[b,,,v,_,R]of M){if(R===2)continue;let w=(1.3+2.4*b+1.6*c*b)*S;i.beginPath(),i.arc(v,_,w+(.7+.5*b)*S,0,7),i.fillStyle="rgba(255,255,255,.9)",i.fill(),i.beginPath(),i.arc(v,_,w,0,7),i.fillStyle=b<.12?q.robot:Qe(b),i.fill()}Gy(i,t,f,u?1:.55,l)}),!!r},unmount(i){let t=i.s;if(t){t.shifted!==void 0&&(i.stage.cloud.geomOk=!1,i.stage.cloud.setFrame(i.frame,null));for(let e of[t.skin,...t.echo])e.material.dispose();t.skin.geometry.dispose(),t.ro?.disconnect(),t.rt.dispose();for(let e of t.pts)e.geometry.dispose(),e.material.dispose();i.stage.canvas.style.cursor=""}}};function Uy(i,t,e){let n=i.prep,s=i.refPts;n.near||=new Map;let r=n.near.get(e);r||(r=Array.from({length:i.n},(l,c)=>[c,(s[c*3]-s[e*3])**2+(s[c*3+1]-s[e*3+1])**2+(s[c*3+2]-s[e*3+2])**2]).sort((l,c)=>l[1]-c[1]).slice(0,6).map(l=>l[0]),n.near.set(e,r));let a=0,o=0;for(let l of r){let c=i.residual[t*i.n+l];c===c&&i.vis[t*i.n+l]&&(a+=c,o++)}return o?a/o:0}function Fy(i,t,e,n){let s=new Int8Array(n),r=-1;for(let a=0;a<n;a++){let o=t.includes(e)&&i[e].has(a)?e:r>=0&&i[r].has(a)?r:t.find(l=>i[l].has(a));if(o===void 0){o=r>=0?r:t[0];for(let l=1;l<n;l++){let c=t.find(h=>i[h].has(a-l)||i[h].has(a+l));if(c!==void 0){o=c;break}}}s[a]=r=o}return s}function bd(i,t){let{s:e}=i,n=i.case.N;if(!e.path||e.pathOf!==e.group){e.pathOf=e.group;let r=e.path=new Float32Array(n*3),a=[],o=null;for(let c=0;c<n;c++){let h=e.links[e.follow[e.group][c]];h.T(c,Xe)&&(o=h.prep.c.clone().applyMatrix4(Xe)),a.push(o)}let l=a.find(Boolean)||e.base;for(let c=0;c<n;c++)a[c]||=l;for(let c=0;c<n;c++){let h=0;for(let f=-14;f<=14;f++){let u=Math.exp(-f*f/90),d=a[li(c+f,0,n-1)];h+=u,r[c*3]+=d.x*u,r[c*3+1]+=d.y*u,r[c*3+2]+=d.z*u}for(let f=0;f<3;f++)r[c*3+f]/=h}}let s=new X().fromArray(e.path,t*3);return e.close?s.lerp(e.base,.08):(s.sub(e.base).multiplyScalar(.5).clampLength(0,i.stage.unit*.2),s.add(e.base))}function Sd(i,t){let{s:e,stage:n}=i,s=e.links[e.sel];if(!s)return;e.base||=(n.baseTarget||n.target).clone();let r=e.close?li(s.prep.ext*5/n.unit,.55,.85):li(s.prep.ext*6/n.unit,.85,.95);n.defaultView={...n.defaultView,zoom:r},n.setView({zoom:r,...i.compact?{py:.16}:{},target:bd(i,i.frame).toArray()},t)}function yd(i,t,e){let{s:n,stage:s,timeline:r}=i,a=i.case.N,o=i.frame;if(!n.groups[t])return;let l=t===n.group;n.close=!(l&&n.close&&!e),n.framed=!0,l||(n.group=t,fl={id:i.case.id,group:t},n.hold&&xh(i,!1),n.pull=n.vel=0,n.spin=[0,0],n.sel=n.follow[t][o],wd(i),Td(i));let c=f=>f>=0&&f<a&&n.groups[t].some(u=>n.links[u].has(f)),h=o;if(!c(o)){if(r.playing){for(;h<a&&!c(h);)h++;if(h===a)for(h=0;h<a&&!c(h);)h++}else{let f=1;for(;f<a&&!c(o+f)&&!c(o-f);)f++;h=c(o+f)?o+f:o-f}c(h)||(h=o)}Sd(i,700),h!==o?r.seek(h):(Cd(i,o),Pd(i,o),$s(i),vh(i)),s.invalidate()}function wd(i){let{s:t}=i;t.keys.forEach((e,n)=>e.setAttribute("aria-pressed",n===t.group))}function Td(i){let{s:t,case:e}=i,n=t.groups[t.group],s=Array.from({length:e.N},(r,a)=>t.links[t.follow[t.group][a]].prep.hot[a]??null);i.timeline.setCurve({values:s,events:t.ev.frame>=0&&n.includes(t.ev.link)?[{frame:t.ev.frame,kind:"bend",label:"bends"}]:[]},e.meta.metrics?.robot?.human||null)}function Ed(i){let{s:t,stage:e}=i,n=t.links[t.sel],s=e.camera.matrixWorld.elements,r=n.prep,a=new X(s[0],s[1],s[2]),o=new X(s[4],s[5],s[6]);Me.copy(r.e1).transformDirection(t.M[t.sel]);let l=-Me.dot(o),c=Me.dot(a),h=Math.hypot(l,c)||1;return l/=h,c/=h,(c<-.05||Math.abs(c)<=.05&&l<0)&&(l=-l,c=-c),t.off.copy(a).multiplyScalar(l).addScaledVector(o,c+.15).setLength(r.ext*1.15)}function xh(i,t){let{s:e,stage:n}=i;e.links[e.sel]&&(e.hold=t,e.btn.setAttribute("aria-pressed",t),t&&Ed(i),n.invalidate())}function Oy(i,t){let{s:e,beat:n}=i;if(e.grab)return!0;if(n&&!e.hold&&!i.reducedMotion){if(e.beat!==n.frame&&(e.beat=n.frame,e.auto=e.ev.link===e.sel,e.auto&&Ed(i)),e.auto){let r=n.phase;return e.pull=r<.3?1-(1-r/.3)**3:r<.52?1-yh(.3,.52,r):0,e.vel=0,!0}}else n||(e.beat=null);let s=e.hold?1:0;if(Math.abs(e.pull-s)<.002&&Math.abs(e.vel)<.01)return e.pull=s,e.vel=0,!1;if(i.reducedMotion)return e.pull=s,!0;for(let r=Math.min(t,50)/1e3,a;r>0;r-=a)a=Math.min(r,.008),e.vel+=((s-e.pull)*190-e.vel*17)*a,e.pull+=e.vel*a;return!0}function By(i){let{s:t,stage:e}=i,n=e.renderer,s=e.overlay.width,r=e.overlay.height,a=t.veil.material.uniforms,o=i.frame;(t.rt.width!==s||t.rt.height!==r)&&t.rt.setSize(s,r),t.links.forEach((d,m)=>{let g=t.pts[m],x=m===t.sel,p=g.material.uniforms;if(g.visible=t.on[m],!t.on[m])return;if(p.uT.value.copy(t.M[m]),x&&t.pull){let M=p.uT.value.elements;M[12]+=t.off.x*t.pull,M[13]+=t.off.y*t.pull,M[14]+=t.off.z*t.pull}p.uPx.value=t.skin.material.uniforms.uPx.value=e.K.fy*e.dpr;let y=x?li(Math.abs(t.pull),0,1):0;g.geometry.setDrawRange(0,qr(d,o)),a.uFill.value[m+1]=x?.3+.6*y:m===t.hover?.16:0,a.uLine.value[m+1]=m===t.hover?.8:x?1:0});let l=t.links[t.sel],c=l&&t.on[t.sel]?zy(l,o,t.t0??o,t.M[t.sel]):[];t.echo.forEach((d,m)=>{let g=c[m];if(d.visible=g!==void 0,!d.visible)return;let x=d.material.uniforms;d.geometry=t.pts[t.sel].geometry,l.T(g,x.uT.value),x.uStep.value=l.prep.step*2.6,x.uPx.value=e.K.fy*e.dpr;let p=(m+1+oi-c.length)/oi;a.uFill.value[_i+1+m]=.03+.07*p,a.uLine.value[_i+1+m]=.16+.3*p}),a.uRes.value.set(s,r),a.uW.value=e.dpr*(i.compact?1.5:2.2);let h=n.getRenderTarget(),f=n.getClearColor(new ie),u=n.getClearAlpha();n.setRenderTarget(t.rt),n.setClearColor(0,0),n.clear(),n.render(t.bodies,e.camera),n.setRenderTarget(h),n.setClearColor(f,u)}function ky(i,t){let e=i.prep,n=t,s=0;_n.copy(e.c).applyMatrix4(i.T(t,Xe)||Xe);let r=new X;for(;n>0&&t-n<Xr&&i.T(n-1,Xe)&&(r.copy(e.c).applyMatrix4(Xe),s+=r.distanceTo(_n),_n.copy(r),n--,!(s>e.ext*4)););return n}function zy(i,t,e,n){let s=i.prep,r=[],a=new X,o=s.c.clone().applyMatrix4(n),l=0,c=[];for(let f=t-1;f>=e;f--)i.T(f,Xe)&&(a.copy(s.c).applyMatrix4(Xe),l+=a.distanceTo(o),o.copy(a),c.push([f,l]));let h=Math.max(s.ext*.55,l/(oi+.2));for(let[f,u]of c)u>=h*(r.length+1)&&r.length<oi&&r.unshift(f);return r}function Hy(i,t){let{s:e,stage:n,data:s,case:r}=i,a=n.cloud;if(!s.shift||!a?.geomOk||e.shifted===t)return;e.shifted=t;let o=a.depthTex.image.data,l=a.labelTex.image.data,c=a.fgTex?.image.data,h=s.shift/(r.cam.invMax-r.cam.invMin)*4094,f=r.depth.subarray(t*r.size,(t+1)*r.size);for(let u=0;u<r.size;u++)(l[u]===1||c&&c[u*2]===1)&&f[u]&&(o[u]=li(Math.round(f[u]+h),1,65e3));a.depthTex.needsUpdate=!0}function Ad(i,t,e,n){let s=i.n,r=1/(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);(!n||n.length<s*3)&&(n=new Float32Array(s*3));for(let a=0;a<s;a++){let o=i.refPts[a*3],l=i.refPts[a*3+1],c=i.refPts[a*3+2],h=(t*s+a)*3,f=i.tracks[h]-(e[0]*o+e[4]*l+e[8]*c+e[12]),u=i.tracks[h+1]-(e[1]*o+e[5]*l+e[9]*c+e[13]),d=i.tracks[h+2]-(e[2]*o+e[6]*l+e[10]*c+e[14]);n[a*3]=(e[0]*f+e[1]*u+e[2]*d)*r,n[a*3+1]=(e[4]*f+e[5]*u+e[6]*d)*r,n[a*3+2]=(e[8]*f+e[9]*u+e[10]*d)*r}return n}function Rd(i,t,e,n,s,r){let a=i.prep,o=i.n,l=i.ghost,c=0,h=0,f=0,u=0,d=0;for(let g=0;g<a.K;g++){let x=a.knn[n*a.K+g],p=i.vis[t*o+x],y=a.kw[n*a.K+g];if(p){if(p===2){d+=y;continue}c+=e[x*3]*y,h+=e[x*3+1]*y,f+=e[x*3+2]*y,u+=y}}let m=u&&d<=u;m?(c/=u,h/=u,f/=u):c=h=f=0,s[r]=l[n*3]+c,s[r+1]=l[n*3+1]+h,s[r+2]=l[n*3+2]+f,s[r+3]=m?dl(i,t,Math.hypot(c,h,f)/i.length):d>u?-1:-2}function Cd(i,t){let{s:e}=i,n=e.links[e.sel];if(e.skin.visible=!!n&&e.on[e.sel],e.bent=null,!e.skin.visible)return;let s=n.prep,r=qr(n,t),a=e.M[e.sel].elements,o=e.skin.geometry.attributes.position.array,l=e.skin.geometry.attributes.heat.array,c=e.bent=new Float32Array(r*4);e.D=Ad(n,t,a,e.D);for(let f=0;f<r;f++){Rd(n,t,e.D,f,c,f*4);let u=c[f*4+3],d=c[f*4],m=c[f*4+1],g=c[f*4+2];if(l[f]=Math.max(0,u),u<0){o[f*3]=o[f*3+1]=o[f*3+2]=0;continue}o[f*3]=a[0]*d+a[4]*m+a[8]*g+a[12],o[f*3+1]=a[1]*d+a[5]*m+a[9]*g+a[13],o[f*3+2]=a[2]*d+a[6]*m+a[10]*g+a[14]}let h=e.skin.geometry;h.setDrawRange(0,r),h.attributes.position.needsUpdate=h.attributes.heat.needsUpdate=!0,e.skin.material.uniforms.uStep.value=s.step*3.4}function Pd(i,t){let{s:e}=i,n=e.links[e.sel],s=e.ribbon.geometry.attributes.position.array,r=e.ribbon.geometry.attributes.age.array;if(e.ribbon.visible=!!n&&e.on[e.sel],!e.ribbon.visible)return;let a=n.prep,o=a.ext*.42;e.t0=ky(n,t);let l=Math.max(1,t-e.t0),c=null;for(let h=0;h<=Xr;h++){let f=t-h;f>=e.t0&&n.T(f,Xe)&&(Me.copy(a.c).applyMatrix4(Xe),_n.copy(a.e1).transformDirection(Xe).multiplyScalar(o),c=[Me.x-_n.x,Me.y-_n.y,Me.z-_n.z,Me.x+_n.x,Me.y+_n.y,Me.z+_n.z]),s.set(c||[0,0,0,0,0,0],h*6),r[h*2]=r[h*2+1]=Math.max(0,1-h/l)}e.ribbon.geometry.attributes.position.needsUpdate=e.ribbon.geometry.attributes.age.needsUpdate=!0}function Id(i,t,e,n,s,r){i.globalAlpha=n,i.lineCap=i.lineJoin="round";for(let a of e.sort((o,l)=>l.z-o.z)){let o=Math.hypot(a.x-t.x,a.y-t.y);if(o<2)continue;let l=(a.x-t.x)/o,c=(a.y-t.y)/o,h=r?Math.min(o*.45,s*3.4):0,f=a.x-l*h,u=a.y-c*h,d=[gh,q.rigid,"#7fa9ff"][a.n],m=()=>{i.beginPath(),i.moveTo(t.x,t.y),i.lineTo(f,u),i.stroke(),h&&(i.beginPath(),i.moveTo(a.x,a.y),i.lineTo(f-c*h*.55,u+l*h*.55),i.lineTo(f+c*h*.55,u-l*h*.55),i.closePath())};r&&(i.strokeStyle=i.fillStyle="#fff",i.lineWidth=s+2.6,m(),i.lineWidth=2.6,i.stroke()),i.strokeStyle=i.fillStyle=d,i.lineWidth=s,m(),h&&i.fill()}r&&(i.beginPath(),i.arc(t.x,t.y,s*1.15+1.3,0,7),i.fillStyle="#fff",i.fill(),i.beginPath(),i.arc(t.x,t.y,s*1.15,0,7),i.fillStyle=gh,i.fill()),i.globalAlpha=1}function Gy(i,t,e,n,s){let{s:r,stage:a,frame:o}=t,l=r.links[e],c=l.prep,h=e===r.sel,f=[c.e1,c.e2,c.e3],u=h?r.pull:0,d=(m,g,x,p,y)=>{Me.copy(c.c).applyMatrix4(m),u&&y&&Me.addScaledVector(r.off,u);let M={...a.project(Me)};Id(i,M,f.map((S,T)=>({...a.project(_n.copy(S).transformDirection(m).multiplyScalar(g).add(Me)),n:T})),x,p,y)};if(h){let m=r.t0??o,g=Math.max(1,o-m),x=null;for(let y=m;y<=o;y++){if(!l.T(y,Xe)){x=null;continue}let M={...a.project(Me.copy(c.c).applyMatrix4(Xe))};if(x){let S=1-(o-y)/g;i.strokeStyle=ge(q.rigid,.1+.8*S),i.lineWidth=(.8+1.8*S)*s,i.beginPath(),i.moveTo(x.x,x.y),i.lineTo(M.x,M.y),i.stroke()}x=M}let p=Math.max(3,Math.round(g/4));for(let y=o-p;y>m;y-=p)l.T(y,Xe)&&Me.copy(c.c).applyMatrix4(Xe).distanceTo(_n.copy(c.c).applyMatrix4(r.M[e]))>c.ext*.3&&d(Xe,c.ext*.3,.25+.6*(1-(o-y)/g),1.8*s,!1)}d(r.M[e],c.ext*(h?.62:.5),h?1:.8,(h?3:1.8)*s,!0)}function Vy(i){if(i.compact)return 1e4;let{panel:t,s:e}=i,n=parseFloat(getComputedStyle(t).maxHeight),s=e.btn.offsetHeight+t.querySelector(".links").offsetHeight+47;return n>0?Math.max(70,n-s):1e4}function $s(i){let{s:t,frame:e}=i,n=t.pin,s=n.clientWidth;if(!s)return;let r=t.links[t.sel],a=Math.min(devicePixelRatio||1,2),o=Math.round(r?Math.min(li(r.prep.tall/r.prep.ext*s*.36*2+s*.16,s*.42,s*.86),Vy(i)):s*.6);(n.width!==Math.round(s*a)||n.height!==Math.round(o*a))&&(n.width=Math.round(s*a),n.height=Math.round(o*a),n.style.height=o+"px");let l=n.getContext("2d");if(l.setTransform(a,0,0,a,0,0),l.clearRect(0,0,s,o),!r)return;let c=r.prep,h=Math.min(s*.36/c.ext,o*.46/c.tall),[f,u]=t.spin,d=c.e1.clone().multiplyScalar(Math.cos(f)).addScaledVector(c.e3,Math.sin(f)),m=c.e3.clone().multiplyScalar(Math.cos(f)).addScaledVector(c.e1,-Math.sin(f)),g=c.e2.clone().multiplyScalar(Math.cos(u)).addScaledVector(m,Math.sin(u));m.multiplyScalar(Math.cos(u)).addScaledVector(c.e2,-Math.sin(u));let x=(E,A,N)=>s/2+(E*d.x+A*d.y+N*d.z)*h,p=(E,A,N)=>o*.5-(E*g.x+A*g.y+N*g.z)*h,y=c.c,M=Math.max(1.4,c.step*h*1.05),S=2.2,T=r.ghost,b=qr(r,e),v=(E,A)=>{l.fillStyle=A,l.beginPath();for(let N=0;N<b;N++){let O=T[N*3]-y.x,B=T[N*3+1]-y.y,H=T[N*3+2]-y.z,V=x(O,B,H),U=p(O,B,H);l.moveTo(V+E,U),l.arc(V,U,E,0,6.3)}l.fill("nonzero")};if(v(M+S,q.rigid),v(M,"#dfe7f8"),t.num.textContent=r.p90[e]==null?"":r.p90[e].toFixed(2),!t.on[t.sel])return;let _=r.n,R=t.D,w=t.bent,I=E=>r.vis[e*_+E],C=[];if(w){for(let E=0;E<b;E++){if(w[E*4+3]===-1)continue;if(w[E*4+3]===-2){let B=T[E*3]-y.x,H=T[E*3+1]-y.y,V=T[E*3+2]-y.z;C.push([B*m.x+H*m.y+V*m.z-1e3,x(B,H,V),p(B,H,V),-1,E]);continue}let A=w[E*4]-y.x,N=w[E*4+1]-y.y,O=w[E*4+2]-y.z;C.push([A*m.x+N*m.y+O*m.z,x(A,N,O),p(A,N,O),w[E*4+3],E])}C.sort((E,A)=>E[0]-A[0]);for(let[,E,A,N,O]of C){if(N<0){let Y=r.ghostRGB;l.fillStyle=`rgb(${[223,231,248].map(($,tt)=>$*.6+Y[O*3+tt]*.4|0)})`,l.beginPath(),l.arc(E,A,M,0,6.3),l.fill();continue}let B=ms(N),H=yh(.08,.5,N)*.85,V=.62+.55*c.lum[O],U=r.ghostRGB;l.fillStyle=`rgb(${[0,1,2].map(Y=>U[O*3+Y]*(1-H)+B[Y]*255*V*H|0)})`,l.beginPath(),l.arc(E,A,M,0,6.3),l.fill()}for(let E of c.order.slice(0,60)){if(!I(E))continue;let A=dl(r,e,r.residual[e*_+E]);if(A<.2)continue;let N=r.refPts[E*3]-y.x,O=r.refPts[E*3+1]-y.y,B=r.refPts[E*3+2]-y.z,H=x(N,O,B),V=p(N,O,B),U=x(N+R[E*3],O+R[E*3+1],B+R[E*3+2]),Y=p(N+R[E*3],O+R[E*3+1],B+R[E*3+2]);l.strokeStyle="rgba(255,255,255,.9)",l.lineWidth=3,l.beginPath(),l.moveTo(H,V),l.lineTo(U,Y),l.stroke(),l.strokeStyle=Qe(A),l.lineWidth=1.6,l.stroke(),l.fillStyle=Qe(A),l.beginPath(),l.arc(U,Y,2.6,0,7),l.fill()}Id(l,{x:s/2,y:o/2},[c.e1,c.e2,c.e3].map((E,A)=>({x:x(E.x*c.ext*.34,E.y*c.ext*.34,E.z*c.ext*.34),y:p(E.x*c.ext*.34,E.y*c.ext*.34,E.z*c.ext*.34),z:-E.dot(m),n:A})),1,2,!0)}}var Wy=[3e3,1100],ai=new Float32Array(4);function vh(i){let{s:t,frame:e}=i,n=Math.min(devicePixelRatio||1,2);t.groups.forEach((s,r)=>{let a=t.follow[r][e],o=t.links[a],l=t.keys[r].firstChild,c=l.clientWidth,h=l.clientHeight,f=r===t.group,u=t.on[a];if(!c)return;let d=o.prep,m=qr(o,e),g=Math.round(c*n),x=Math.round(h*n);(l.width!==g||l.height!==x)&&(l.width=g,l.height=x);let p=Math.min(c*.43/d.ext,h*.43/Math.max(d.tall,d.ext*.5)),y=(I,C,E)=>c/2+(I*d.e1.x+C*d.e1.y+E*d.e1.z)*p,M=(I,C,E)=>h/2-(I*d.e2.x+C*d.e2.y+E*d.e2.z)*p,S=o.ghost,T=d.c,b=o.ghostRGB,v=Math.max(1,Math.ceil(m/Wy[+(t.groups.length>4)]));if(d.card?.key!==`${c},${h},${m}`){let I=Math.max(1,d.step*p*1.3),C=new Path2D,E=A=>S[A*3]*d.e3.x+S[A*3+1]*d.e3.y+S[A*3+2]*d.e3.z;for(let A=0;A<m;A+=2){let N=S[A*3]-T.x,O=S[A*3+1]-T.y,B=S[A*3+2]-T.z,H=y(N,O,B),V=M(N,O,B);C.moveTo(H+I,V),C.arc(H,V,I,0,6.3)}d.card={key:`${c},${h},${m}`,o:C,at:Array.from({length:Math.floor(m/v)},(A,N)=>N*v).sort((A,N)=>E(A)-E(N))}}let _=l.getContext("2d"),R=d.card,w=Math.max(1.5,d.step*p*Math.sqrt(v)*2);_.setTransform(n,0,0,n,0,0),_.clearRect(0,0,c,h),_.lineJoin="round",_.lineWidth=f?4.4:2,_.strokeStyle=f?q.rigid:q.faint,_.globalAlpha=u||f?1:.6,_.stroke(R.o),_.globalAlpha=1,_.fillStyle=f?"#dfe7f8":q.line,_.fill(R.o,"nonzero"),u?R.D=Ad(o,e,t.M[a].elements,R.D):_.globalAlpha=.22;for(let I of R.at){if(u){if(Rd(o,e,R.D,I,ai,0),ai[3]===-1)continue}else ai[0]=S[I*3],ai[1]=S[I*3+1],ai[2]=S[I*3+2],ai[3]=0;let C=ai[0]-T.x,E=ai[1]-T.y,A=ai[2]-T.z,N=Math.max(0,ai[3]),O=yh(.08,.5,N)*.9,B=.62+.55*d.lum[I],H=b[I*3],V=b[I*3+1],U=b[I*3+2];if(O){let Y=ms(N);H+=(Y[0]*255*B-H)*O,V+=(Y[1]*255*B-V)*O,U+=(Y[2]*255*B-U)*O}_.fillStyle=`rgb(${H|0},${V|0},${U|0})`,_.fillRect(y(C,E,A)-w/2,M(C,E,A)-w/2,w,w)}_.globalAlpha=1})}function mh(i,t,e){let{s:n,stage:s}=i,r={},a=-1,o=1/0;return n.links.forEach((l,c)=>{if(!n.on[c])return;let h=l.prep,f=n.M[c],u=Math.max(9,s.pxPerUnit(Me.copy(h.c).applyMatrix4(f))*h.step*2),d=c===n.sel?n.pull:0;for(let m=0,g=qr(l,i.frame);m<g;m+=3)Me.set(l.ghost[m*3],l.ghost[m*3+1],l.ghost[m*3+2]).applyMatrix4(f),d&&Me.addScaledVector(n.off,d),s.project(Me,r),r.ok&&Math.abs(r.x-t)<u&&Math.abs(r.y-e)<u&&r.z<o&&(o=r.z,a=c)}),a}var xl=(i,t,e)=>Math.max(t,Math.min(e,i)),_h=(i,t,e)=>i+(t-i)*e,Yr=5,Ld=Yr-1,$r=[0,1,2,3,4],Sh=64,wh=`
precision highp float; precision highp int; precision highp usampler2D; precision highp sampler2D;`,Th=`${wh}
uniform sampler2D uFrame; uniform sampler2D uPatch;
uniform float uDim[${Yr}]; uniform vec4 uTint[${Yr}]; uniform float uAlpha[${Yr}];
uniform vec3 uPaper; uniform float uHeatGain; uniform float uGray;
uniform mat3 uPatchH; uniform vec4 uPatchOpt; uniform vec2 uPatchGrid; uniform vec2 uSrc;
${Ji}
vec3 dress(vec3 c, vec2 uv, int L, float heat){
  float y = dot(c, vec3(.299,.587,.114));
  c = mix(c, vec3(y), uGray);
  if (heat > 0.) { vec3 r = ramp(heat); c = mix(c, r * (.45 + .75 * y), smoothstep(.04,.45,heat) * .9 * uHeatGain); }
  if (uPatchOpt.x > 0. && ((int(uPatchOpt.y) >> L) & 1) == 1) {
    vec3 h = uPatchH * vec3(uv * uSrc, 1.); vec2 q = h.xy / h.z;
    if (q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1.) {
      vec2 p = textureLod(uPatch, q, 0.).rg;
      if (p.g > .5) {
        vec2 e = abs(fract(q * uPatchGrid) - .5); float line = smoothstep(.42,.5,max(e.x,e.y)) * uPatchOpt.z;
        vec3 r = ramp(p.r) * (.4 + .8 * y);
        c = mix(c, r, uPatchOpt.x * (.25 + .7 * smoothstep(.05,.5,p.r))); c = mix(c, vec3(1.), line * .28 * uPatchOpt.x);
      }
    }
  }
  vec4 t = uTint[L]; c = mix(c, t.rgb * (.35 + .85 * y), t.a);
  float d = uDim[L]; return mix(c, mix(vec3(y), uPaper, .72), d);
}`,Nd=`
uniform int uAnchors; uniform vec4 uAnchor[${Sh}]; uniform float uAnchorR; uniform int uAnchorMask;
float heatAt(vec3 w, int L){ if (uAnchors == 0 || ((uAnchorMask >> L) & 1) == 0) return 0.; float s = 0., h = 0.;
  for (int i = 0; i < uAnchors; i++) { vec3 d = w - uAnchor[i].xyz; float k = exp(-dot(d,d) / (uAnchorR * uAnchorR)); s += k; h += k * uAnchor[i].w; }
  return s > 1e-4 ? h / s * smoothstep(0., .6, s) : 0.; }`,Eh="float invAt(ivec2 p){ uint q = texelFetch(uDepth, p, 0).r; return q == 0u ? 0. : uInv.x + float(q - 1u) / 4094. * (uInv.y - uInv.x); }",Xy=`${wh}
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in float aCell;
uniform usampler2D uDepth, uFg; uniform ivec2 uGrid; uniform vec4 uK; uniform vec2 uInv; uniform int uOnly; uniform vec2 uFold;
out vec2 vUv, vC; out vec3 vW; out float vHeat; flat out int vL, vOther; flat out vec4 vS; flat out float vIn;
${Nd} ${Eh}
float level(ivec2 p, float mid, float h){ float s = 0.; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { float v = clamp((invAt(clamp(p + ivec2(i,j), ivec2(0), uGrid - 1)) - mid) / h, -1., 1.); s += v * float((2 - abs(i)) * (2 - abs(j))); } return s / 16. + .001; }
const ivec2 Q[4] = ivec2[4](ivec2(0,0), ivec2(1,0), ivec2(0,1), ivec2(1,1)); const int T[6] = int[6](0,1,3,0,3,2);
void main(){
  int cell = int(aCell + .5), far = gl_VertexID / 6, k = T[gl_VertexID % 6]; ivec2 g = ivec2(cell % uGrid.x, cell / uGrid.x);
  int c[4]; float d[4], w[4]; bool m[4]; bool cut = false; int A = 0; float top = 0., lo = 1e9;
  for (int i = 0; i < 4; i++) { ivec2 p = min(g + Q[i], uGrid - 1); uvec2 f = texelFetch(uFg, p, 0).rg; w[i] = invAt(p); c[i] = w[i] > 0. ? int(f.r) : 0; d[i] = float(f.g & 127u) / 16.;
    if (i == 0) cut = (f.g >> 7) == 1u; if (c[i] > 0 && w[i] > top) { top = w[i]; A = c[i]; } if (w[i] > 0.) lo = min(lo, w[i]); }
  bool same = c[0] == c[1] && c[1] == c[2] && c[2] == c[3], others = false; int n = 0; float sum = 0., best = 0.; int cls = A; vec4 s = vec4(9.); vIn = 0.;
  float mid = .5 * (top + lo); if (top - lo > .09 * top) cut = true; if (!same) { float l2 = top; for (int i = 0; i < 4; i++) { if (c[i] == A) l2 = min(l2, w[i]); else if (c[i] != 0) others = true; } cut = top - l2 > .09 * top; mid = .5 * (top + l2); }
  if (same && A >= 2 && A <= 4 && top - lo < .5 * top) cut = false;   // one solid object: its own steps are faces, not gaps
  for (int i = 0; i < 4; i++) {
    bool near = !cut || w[i] >= mid;
    if (same) { m[i] = far == 0 ? near : !near; if (cut) s[i] = far == 0 ? level(g + Q[i], mid, top - mid) : -level(g + Q[i], mid, top - mid); }
    else if (far == 0 || !others) { m[i] = c[i] == A && (far == 0 ? near : !near); s[i] = c[i] == A ? (m[i] ? d[i] : -.3) : -d[i]; }
    else { m[i] = c[i] != A && c[i] != 0; s[i] = m[i] ? d[i] : -d[i]; }
    if (c[i] == 0) vIn = .22; if (m[i]) { n++; sum += w[i]; if (w[i] > best) { best = w[i]; cls = c[i]; } }
  }
  vL = cls == 5 ? 0 : cls; vOther = cls == 5 ? 1 : 0;
  if (n == 0 || A == 0 || ((uOnly >> vL) & 1) == 0) { gl_Position = vec4(2., 2., 2., 1.); return; }
  float iv = m[k] ? w[k] : sum / float(n), z = 1. / iv, zf = 1. / mix(iv, uFold.y, uFold.x); vec2 q = vec2(g + Q[k]);
  vec3 ray = vec3((q.x - uK.z) / uK.x, -(q.y - uK.w) / uK.y, -1.); vW = (modelMatrix * vec4(ray * z, 1.)).xyz; vS = s; vC = vec2(Q[k]); vUv = (q + .5) / vec2(uGrid); vHeat = heatAt(vW, vL);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(ray * zf, 1.);
}`,qy=`${Th}
in vec2 vUv, vC; in vec3 vW; in float vHeat; flat in int vL, vOther; flat in vec4 vS; flat in float vIn;
uniform int uGlass; uniform float uGhost; uniform sampler2D uPlateTex; uniform vec4 uPlateMap; uniform int uMatte;
out vec4 o;
void main(){
  float a = uAlpha[vL]; if (a < .004 || (uGlass == 1 ? a > .996 : a <= .996)) discard;
  float s = mix(mix(vS.x, vS.y, vC.x), mix(vS.z, vS.w, vC.x), vC.y) - vIn, cov = clamp(s / max(fwidth(s), 1e-4) + .5, 0., 1.);
  vec3 c = textureLod(uFrame, vUv, 0.).rgb;
  if (vOther == 1 && uMatte == 1) { vec3 e = c - textureLod(uPlateTex, vUv * uPlateMap.xy + uPlateMap.zw, 0.).rgb; cov *= smoothstep(.10, .20, length(e)); }   // thin things: only what differs from the empty scene
  if (cov < .02) discard;
  c = dress(c, vUv, vL, vHeat); o = vec4(c, uGlass == 1 ? a * uGhost * cov : uGhost * cov);
}`,Yy=`${wh}
uniform mat4 modelMatrix, viewMatrix, projectionMatrix, uToCam; uniform vec4 uK; uniform vec2 uFold, uInv; uniform int uDeep; uniform usampler2D uFg, uDepth; uniform ivec2 uGrid;
in vec3 position; in vec2 aG; in float aS; out vec2 vG; out vec3 vW, vLive; out float vS, vHeat;
${Nd} ${Eh}
void main(){
  vec3 pos = position; vec3 c0 = (uToCam * modelMatrix * vec4(pos, 1.)).xyz; float z0 = max(-c0.z, 1e-4); ivec2 g0 = ivec2(floor(vec2(uK.x * c0.x / z0 + uK.z, -uK.y * c0.y / z0 + uK.w) + .5));
  float live = 1e9; for (int i = 0; i < 9; i++) { ivec2 p = g0 + ivec2(i % 3 - 1, i / 3 - 1) * 2; if (p.x < 0 || p.y < 0 || p.x >= uGrid.x || p.y >= uGrid.y) continue; uint k = texelFetch(uFg, p, 0).r; if (k > 0u && k < 5u) { float v = invAt(p); if (v > 0.) live = min(live, v); } }
  if (live < 1e8 && 1. / z0 > live * .985) pos *= 1. / (z0 * live * .975);   // never in front of what stands before it in this frame
  vec4 w = modelMatrix * vec4(pos, 1.); vW = w.xyz; vG = aG; vS = aS; vec3 c = (uToCam * w).xyz; float z = max(-c.z, 1e-4); vLive = vec3(uK.x * c.x + uK.z * z, -uK.y * c.y + uK.w * z, z);
  float iv = -1. / pos.z, k = iv / mix(iv, uFold.y * (uDeep == 1 ? .99 : .995), uFold.x); vHeat = uDeep == 1 ? 0. : heatAt(vW, 3); gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(pos * k, 1.);
}`,$y=`${Th}
in vec2 vG; in vec3 vW, vLive; in float vS, vHeat; uniform sampler2D uPlateTex, uFix; uniform usampler2D uFg, uDepth, uBits; uniform ivec2 uGrid; uniform vec2 uInv; uniform vec4 uPlateSize; uniform int uDeep, uGlass, uMoving;
uniform float uFade; uniform vec3 uFadeC; uniform vec2 uFadeR; uniform float uPale, uEdge; out vec4 o;
${Eh}
float side(ivec2 p){ uvec2 f = texelFetch(uFg, clamp(p, ivec2(0), uGrid - 1), 0).rg; float d = float(f.g & 127u) / 16.; return f.r == 0u ? d : -d; }
float bit(ivec2 p, int k){ uint b = texelFetch(uBits, clamp(p, ivec2(0), ivec2(uPlateSize.xy) - 1), 0).r; return k == 3 ? ((b & 7u) == 3u ? 1. : 0.) : float((b >> 4) & 1u); }
#define BIL(F, g) mix(mix(F(ivec2(g)), F(ivec2(g) + ivec2(1,0)), fract(g.x)), mix(F(ivec2(g) + ivec2(0,1)), F(ivec2(g) + ivec2(1,1)), fract(g.x)), fract(g.y))
float three(ivec2 p){ return bit(p, 3); } float seen(ivec2 p){ return bit(p, 4); }
void main(){
  float cov = clamp(vS / max(fwidth(vS), 1e-4) + .5, 0., 1.); if (cov < .02) discard;
  int L = uDeep == 0 && BIL(three, vG) > .5 ? 3 : 0; float a = uAlpha[L]; if (a < .004 || (uGlass == 1 ? a > .996 : a <= .996)) discard;
  vec2 pad = uPlateSize.zw, e = min(vG, uPlateSize.xy - 1. - vG) / pad; float f = 1. - smoothstep(.0, uEdge, min(e.x, e.y));
  f = max(f, smoothstep(uFadeR.x, uFadeR.y, distance(vW, uFadeC))) * uFade; if (f > .995) discard;
  vec3 c = textureLod(uPlateTex, (vG + .5) / uPlateSize.xy, 0.).rgb; vec2 g = vLive.xy / vLive.z, uv = (g + .5) / vec2(uGrid), G = vec2(uGrid);
  c += (textureLod(uFix, uv, 0.).rgb - 128. / 255.) * (1. - smoothstep(0., .04, max(max(-uv.x, uv.x - 1.), max(-uv.y, uv.y - 1.))));
  if (uDeep == 0) {
    c = mix(c, uPaper, (1. - BIL(seen, vG)) * uPale);
    if (g.x > -.5 && g.y > -.5 && g.x < G.x - .5 && g.y < G.y - .5) {
      vec2 b = min(g + .5, G - .5 - g); vec2 h = clamp(g, vec2(0.), G - 1.001); float vis = smoothstep(0., 9., min(b.x, b.y)) * smoothstep(1.1, 2.7, BIL(side, h));
      if (uMoving == 1) vis *= 1. - smoothstep(.05, .12, invAt(ivec2(h + .5)) * vLive.z - 1.);
      c = mix(c, textureLod(uFrame, uv, 0.).rgb, vis);
    }
  }
  c = mix(dress(clamp(c, 0., 1.), uv, L, L == 3 ? vHeat : 0.), uPaper, f); o = vec4(c, uGlass == 1 ? a * cov : cov);
}`,Zy=`
precision highp float; uniform vec4 uRect; in vec2 position; out vec2 vUv;
void main(){ vUv = position; gl_Position = vec4(mix(uRect.x,uRect.z,position.x), mix(uRect.y,uRect.w,position.y), .99999, 1.); }`,Jy=`${Th}
in vec2 vUv; uniform usampler2D uLabel; uniform ivec2 uGrid; uniform float uShow; out vec4 o;
void main(){ int L = int(texelFetch(uLabel, clamp(ivec2(vUv * vec2(uGrid)), ivec2(0), uGrid - 1), 0).r); if (L > ${Ld}) L = 0;
  vec3 c = dress(texture(uFrame, vUv).rgb, vUv, L, 0.); o = vec4(mix(uPaper, c, uAlpha[L]), uShow); }`,gl=(i,t,e,n)=>{let s=new jn(i,t,e,n==="rg8"?Hs:zs,n==="r16"?Gi:nn);return s.internalFormat={r16:"R16UI",r8:"R8UI",rg8:"RG8UI"}[n],s.unpackAlignment=n==="r8"?1:2,s.needsUpdate=!0,s},bh=i=>{let t=new We(i);return t.flipY=!1,t.generateMipmaps=!1,t.minFilter=t.magFilter=Pe,t.colorSpace=yn,t.premultiplyAlpha=!1,t.needsUpdate=!!i,t},Dd=(i,t,e,n)=>new kn({glslVersion:ni,vertexShader:i,fragmentShader:t,uniforms:{...e,uGlass:{value:n}},side:Je,depthWrite:!n,...n?{transparent:!0}:{alphaToCoverage:!0,blending:Cr,blendSrc:Ir,blendDst:Pr,blendSrcAlpha:Pr,blendDstAlpha:Ir}}),Ky=(i,t)=>{i.blending=t?Cr:zi,i.alphaToCoverage=t,i.transparent=!t,i.needsUpdate=!0};function jy(){return{uDim:{value:$r.map(()=>0)},uTint:{value:Array.from({length:Yr},()=>new ce(0,0,0,0))},uAlpha:{value:$r.map(()=>1)},uHeatGain:{value:1},uGray:{value:0},uPaper:{value:new X(...qe(q.paper))},uPatch:{value:null},uPatchH:{value:new Kt},uPatchOpt:{value:new ce(0,4,1,0)},uPatchGrid:{value:new $t(1,1)},uAnchors:{value:0},uAnchor:{value:Array.from({length:Sh},()=>new ce)},uAnchorR:{value:1},uAnchorMask:{value:2}}}var Zr=class{constructor(t){this.stage=t,this.u=jy(),this.anim=new Map}set(t,e,n=0){for(let s of[].concat(t)){let r=this.get(s),a={...r,...e};e.tint!==void 0&&e.tintAmount===void 0&&(a.tintAmount=e.tint?.6:0),a.tint||(a.tint=r.tint,a.tintAmount=0),n&&!this.stage.reducedMotion?this.anim.set(s,{from:r,to:a,t0:performance.now(),ms:n}):(this.anim.delete(s),this.#t(s,a))}this.stage.invalidate()}get(t){let e=this.u.uTint.value[t];return{dim:this.u.uDim.value[t],alpha:this.u.uAlpha.value[t],tint:this.tintCss?.[t]||q.ink,tintAmount:e.w}}#t(t,e){this.u.uDim.value[t]=e.dim,this.u.uAlpha.value[t]=e.alpha,(this.tintCss||=[])[t]=e.tint,this.u.uTint.value[t].set(...qe(e.tint),e.tintAmount)}heat(t,e,{labels:n=[1],gain:s=1}={}){let r=t?Math.min(Sh,t.length>>2):0;this.u.uAnchors.value=r;for(let a=0;a<r;a++)this.u.uAnchor.value[a].fromArray(t,a*4);this.u.uAnchorR.value=e||1,this.u.uHeatGain.value=s,this.u.uAnchorMask.value=n.reduce((a,o)=>a|1<<o,0),this.stage.invalidate()}patches(t){if(!t||!t.quad){this.u.uPatchOpt.value.x=0,this.stage.invalidate();return}let{data:e,gw:n,gh:s,quad:r,amount:a=1,grid:o=1,label:l=2}=t,c=n*s;(!this.patchTex||this.patchTex.image.width!==n||this.patchTex.image.height!==s)&&(this.patchTex?.dispose(),this.patchTex=new jn(new Uint8Array(c*2),n,s,ei),this.patchTex.unpackAlignment=1);let h=this.patchTex.image.data;for(let f=0;f<c;f++){let u=e[f];h[f*2]=u===u?xl(u,0,1)*255:0,h[f*2+1]=u===u?255:0}this.patchTex.needsUpdate=!0,this.u.uPatch.value=this.patchTex,this.u.uPatchGrid.value.set(n,s),this.u.uPatchH.value.copy(hs(r)),this.u.uPatchOpt.value.set(a,[].concat(l).reduce((f,u)=>f|1<<u,0),o,0),this.stage.invalidate()}gray(t){this.u.uGray.value=t,this.stage.invalidate()}reset(t=0){this.set($r,{dim:0,alpha:1,tint:null},t),this.heat(null),this.patches(null),this.gray(0)}tick(t){for(let[e,n]of this.anim){let s=xl((t-n.t0)/n.ms,0,1),r=1-(1-s)**3;this.#t(e,{dim:_h(n.from.dim,n.to.dim,r),alpha:_h(n.from.alpha,n.to.alpha,r),tint:n.to.tint,tintAmount:_h(n.from.tintAmount,n.to.tintAmount,r)}),s>=1&&this.anim.delete(e)}return this.anim.size>0}};function hs(i){let[[t,e],[n,s],[r,a],[o,l]]=i,c=n-r,h=o-r,f=t-n+r-o,u=s-a,d=l-a,m=e-s+a-l,g=c*d-h*u,x=(f*d-h*m)/g,p=(c*m-f*u)/g;return new Kt().set(n-t+x*n,o-t+p*o,t,s-e+x*s,l-e+p*l,e,x,p,1).invert()}var Jr=class extends Ve{constructor(t,e,n){super(),this.stage=t,this.kase=e,this.style=n;let{W:s,H:r,cam:a}=e,o=s*r;this.matrixAutoUpdate=!1,this.frame=-1,this.all=!e.fg,this.depthTex=gl(new Uint16Array(o),s,r,"r16"),this.labelTex=gl(new Uint8Array(o),s,r,"r8"),this.fgTex=gl(new Uint8Array(o*2),s,r,"rg8"),this.frameTex=bh(null),this.uniforms={...n.u,uFrame:{value:this.frameTex},uDepth:{value:this.depthTex},uLabel:{value:this.labelTex},uFg:{value:this.fgTex},uGrid:{value:new Int32Array([s,r])},uK:{value:new ce(a.fx,a.fy,a.cx,a.cy)},uInv:{value:new $t(a.invMin,a.invMax)},uSrc:{value:new $t(e.width,e.height)},uGhost:{value:1},uOnly:{value:31},uFold:t.fold,uMatte:{value:0},uPlateTex:{value:null},uPlateMap:{value:new ce(1,1,0,0)}};let l=this.geometry=new Ar;l.setAttribute("position",new pe(new Float32Array(36),3)),l.boundingSphere=new xn(new X,1e6),l.setDrawRange(0,12),l.instanceCount=0,this.#t(4096);let c=h=>{let f=new Ie(l,Dd(Xy,qy,this.uniforms,h));return f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.renderOrder=h?10:0,this.add(f),f};this.solid=c(0),this.glass=c(1)}#t(t){this.cells=new Float32Array(t),this.geometry.dispose();let e=new xr(this.cells,1);e.setUsage(qc),this.geometry.setAttribute("aCell",e)}setFrame(t,e){let n=this.kase,s=n.size,{W:r,H:a}=n;if(e&&this.frameTex.image!==e&&(this.frameTex.image=e,this.frameTex.needsUpdate=!0),t===this.frame&&this.geomOk||(this.geomOk=n.geomReady(t),this.frame=t,this.visibleGeom=this.geomOk,!this.geomOk))return;let o=this.depthTex.image.data,l=this.fgTex.image.data;if(o.set(n.depth.subarray(t*s,(t+1)*s)),this.depthTex.needsUpdate=!0,this.labelTex.image.data.set(n.label.subarray(t*s,(t+1)*s)),this.labelTex.needsUpdate=!0,n.fg?l.set(n.fg.subarray(t*s*2,(t+1)*s*2)):Qy(l,this.labelTex.image.data,o,r,a,n.cam),this.fgTex.needsUpdate=!0,this.cells.length<s){let u=0;for(let d=0;d<s*2;d+=2)l[d]&&u++;u*1.3+2e3>this.cells.length&&this.#t(Math.min(s,Math.ceil(u*1.6+4e3)))}let c=this.cells,h=0;for(let u=0;u<a-1;u++)for(let d=u*r,m=d+r-1;d<m;d++)l[d*2]|l[d*2+2]|l[(d+r)*2]|l[(d+r)*2+2]&&h<c.length&&(c[h++]=d);this.geometry.instanceCount=h;let f=this.geometry.attributes.aCell;f.clearUpdateRanges(),f.addUpdateRange(0,h),f.needsUpdate=!0,this.matrix.fromArray(n.cam.c2w[t]),this.matrixWorldNeedsUpdate=!0;for(let u of this.children)u.matrixWorldNeedsUpdate=!0}sync(){let t=this.style.u.uAlpha.value;this.solid.visible=this.visibleGeom&&t.some(e=>e>.996),this.glass.visible=this.visibleGeom&&t.some(e=>e>.004&&e<=.996)}setOpacity(t){this.uniforms.uGhost.value=t;let e=t>=.999;this.opaque!==e&&(this.opaque=e,Ky(this.solid.material,e)),this.stage.invalidate()}dispose(){for(let t of[this.depthTex,this.labelTex,this.fgTex,this.frameTex,this.geometry,this.solid.material,this.glass.material])t.dispose();this.removeFromParent()}};function Qy(i,t,e,n,s,r){let a=r.invMax-r.invMin,o=l=>e[l]?r.invMin+(e[l]-1)/4094*a:0;for(let l=0,c=0;l<s;l++)for(let h=0;h<n;h++,c++){let f=t[c],u=o(c),d=(x,p)=>o(Math.min(s-1,Math.max(0,l+p))*n+Math.min(n-1,Math.max(0,h+x))),m=(x,p,y,M)=>Math.abs(p-y)>.02*u+3*Math.min(Math.abs(x-p),Math.abs(M-y)),g=m(d(-1,0),u,d(1,0),d(2,0))||m(d(0,-1),u,d(0,1),d(0,2))||m(d(-1,1),d(0,1),d(1,1),d(2,1))||m(d(1,-1),d(1,0),d(1,1),d(1,2));i[c*2]=f&&f<=Ld?f:5,i[c*2+1]=8|(g?128:0)}}var vl=class extends Ve{constructor(t,e,n,s,r){super(),Object.assign(this,{stage:t,kase:e,seg:n,style:s}),this.matrixAutoUpdate=!1,this.matrix.fromArray(n.c2w),this.matrixWorldNeedsUpdate=!0;let{W:a,H:o,pad:l}=e.plate,{front:c,deep:h,q:f,qDeep:u,bits:d}=n.data,m=r.uniforms,g=[e.W,e.H];this.tex=[bh(c),bh(h),gl(d,a,o,"r8")];let x=this.fw=56,p=this.fh=Math.max(16,Math.round(56*e.height/e.width));this.fixTex=new jn(new Uint8Array(x*p*4).fill(128),x,p),this.fixTex.minFilter=this.fixTex.magFilter=Pe,this.fixTex.needsUpdate=!0,this.uniforms={...s.u,uFrame:m.uFrame,uFg:m.uFg,uDepth:m.uDepth,uGrid:m.uGrid,uK:m.uK,uInv:m.uInv,uSrc:m.uSrc,uFold:t.fold,uFix:{value:this.fixTex},uBits:{value:this.tex[2]},uPlateSize:{value:new ce(a,o,...l)},uToCam:{value:new Wt},uMoving:{value:n.moving?1:0},uFade:{value:0},uFadeC:{value:new X},uFadeR:{value:new $t(1e8,1e9)},uPale:{value:.06},uEdge:{value:1.3}};let y=n.to-n.from<2,M=y?Mh(f,null,a,o,l,e.cam,2):Mh(f,d,a,o,l,e.cam,1),S=Mh(u,null,a,o,l,e.cam,y?4:2),T=(_,R,w,I)=>{let C=Dd(Yy,$y,{...this.uniforms,uPlateTex:{value:R},uDeep:{value:w}},I),E=new Ie(_,C);return E.frustumCulled=!1,E.matrixAutoUpdate=!1,E.renderOrder=I?9:w?2:1,this.add(E),E};this.solid=T(M,this.tex[0],0,0),this.glass=T(M,this.tex[0],0,1),this.deep=T(S,this.tex[1],1,0);let b=this.cv=new OffscreenCanvas(x,p),v=this.g=b.getContext("2d",{willReadFrequently:!0});v.drawImage(c,c.width*l[0]/a,c.height*l[1]/o,c.width*g[0]/a,c.height*g[1]/o,0,0,x,p),this.base=Float32Array.from(v.getImageData(0,0,x,p).data),this.map=new ce(g[0]/a,g[1]/o,l[0]/a,l[1]/o),this.D=new Float32Array(x*p*3),this.K=new Uint8Array(x*p)}relight(t,e){if(this.at===t||!e||!this.kase.geomReady(t)||(this.at=t,this.uniforms.uToCam.value.fromArray(this.kase.cam.c2w[t]).invert(),this.seg.moving||this.seg.to-this.seg.from<2))return;let{fw:n,fh:s,g:r,D:a,K:o,base:l}=this,{W:c,H:h,fg:f,size:u}=this.kase;r.drawImage(e,0,0,n,s);let d=r.getImageData(0,0,n,s).data,m=c/n,g=h/s,x=t*u;for(let y=0,M=0;y<s;y++)for(let S=0;S<n;S++,M++){let T=1;for(let b=Math.max(0,(y-.4)*g|0);b<(y+1.4)*g&&b<h&&T;b+=2)for(let v=Math.max(0,(S-.4)*m|0);v<(S+1.4)*m&&v<c;v+=2)if(f[(x+b*c+v)*2]){T=0;break}if(o[M]=T,T)for(let b=0;b<3;b++)a[M*3+b]=xl(d[M*4+b]-l[M*4+b],-60,60)}for(let y=0;y<26;y++)for(let M=0,S=n*s;M<S;M++){let T=y&1?S-1-M:M;if(o[T])continue;let b=T%n,v=b?T-1:T,_=b<n-1?T+1:T,R=T>=n?T-n:T,w=T<S-n?T+n:T;for(let I=0;I<3;I++)a[T*3+I]=(a[v*3+I]+a[_*3+I]+a[R*3+I]+a[w*3+I])*.25}let p=this.fixTex.image.data;for(let y=0;y<o.length;y++)for(let M=0;M<3;M++)p[y*4+M]=128+a[y*3+M];this.fixTex.needsUpdate=!0}sync(t){let e=this.style.u.uAlpha.value;this.solid.visible=t&&(e[0]>.996||e[3]>.996),this.glass.visible=t&&[e[0],e[3]].some(n=>n>.004&&n<=.996),this.deep.visible=t&&e[0]>.996}dispose(){this.solid.geometry.dispose(),this.deep.geometry.dispose();for(let t of this.children)t.material.dispose();for(let t of this.tex)t.dispose();this.fixTex.dispose(),this.removeFromParent()}};function Mh(i,t,e,n,s,r,a){let o=[];for(let _=0;_<e-1;_+=a)o.push(_);o.push(e-1);let l=[];for(let _=0;_<n-1;_+=a)l.push(_);l.push(n-1);let c=o.length,h=l.length,f=_=>r.invMin+(i[_]-1)/4094*(r.invMax-r.invMin),u=0;if(t)for(let _=0;_<t.length;_++)u+=t[_]>>3&1;let d=c*h+u*8,m=new Float32Array(d*3),g=new Float32Array(d*2),x=new Float32Array(d).fill(9),p=new Uint32Array(((c-1)*(h-1)+u)*6),y=0,M=0,S=(_,R,w,I)=>{let C=1/w;return m[y*3]=(_-s[0]-r.cx)/r.fx*C,m[y*3+1]=-(R-s[1]-r.cy)/r.fy*C,m[y*3+2]=-C,g[y*2]=_,g[y*2+1]=R,x[y]=I,y++};for(let _ of l)for(let R of o)S(R,_,f(_*e+R),9);let T=(_,R,w,I)=>{p[M++]=_,p[M++]=R,p[M++]=I,p[M++]=_,p[M++]=I,p[M++]=w},b=[0,0,0,0];for(let _=0;_<h-1;_++)for(let R=0;R<c-1;R++){let w=_*c+R,I=l[_]*e+o[R];if(!t||!(t[I]>>3&1)){T(w,w+1,w+c,w+c+1);continue}let C=[f(I),f(I+1),f(I+e),f(I+e+1)],E=Math.max(...C),A=(E+Math.min(...C))/2,N=Math.max(1e-9,E-A),O=[0,1,e,e+1].map(B=>{let H=0,V=0,U=I+B,Y=U%e,$=U/e|0;for(let tt=-3;tt<=3;tt++)for(let G=-3;G<=3;G++){let j=Y+G,ht=$+tt;if(j<0||ht<0||j>=e||ht>=n)continue;let Et=Math.exp(-(G*G+tt*tt)/5);H+=Et*xl((f(ht*e+j)-A)/N,-1,1),V+=Et}return H/V});for(let B of[!0,!1]){let H=0,V=0;for(let U of C)U>=A===B&&(H+=U,V++);if(V){for(let U=0;U<4;U++){let Y=C[U]>=A===B;b[U]=S(o[R]+(U&1),l[_]+(U>>1),Y?C[U]:H/V,B?O[U]:-O[U])}T(...b)}}}let v=new Ae;return v.setAttribute("position",new pe(m.subarray(0,y*3),3)),v.setAttribute("aG",new pe(g.subarray(0,y*2),2)),v.setAttribute("aS",new pe(x.subarray(0,y),1)),v.setIndex(new pe(p.subarray(0,M),1)),v.boundingSphere=new xn(new X,1e6),v}function Ud(i){let t=new Ae;t.setAttribute("position",new pe(new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1]),2)),t.boundingSphere=new xn(new X,1e6);let e=new Ie(t,new kn({glslVersion:ni,vertexShader:Zy,fragmentShader:Jy,transparent:!0,depthTest:!1,depthWrite:!1,side:Je,uniforms:{...i.u,uRect:{value:new ce},uShow:{value:1}}}));return e.frustumCulled=!1,e.renderOrder=-100,e}var hn=(i,t,e)=>Math.max(t,Math.min(e,i)),yl=(i,t,e)=>i+(t-i)*e,t_=i=>{let t=i.meta.cut;return t>0&&t<i.N?t>=i.N/2?[0,t]:[t,i.N]:[0,i.N]},_l=(i,t,e)=>{let n=hn((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ah=[0,1,1,0,1],Kr={yaw:-.36,pitch:.16,zoom:1},Fd={yaw:[-1.05,1.05],pitch:[-.3,.85],zoom:[.35,2.2]},Ml=class{constructor(t,e,{reducedMotion:n=!1,still:s=!1,embed:r=!1}={}){this.embed=r,this.canvas=t,this.overlay=e,this.g=e.getContext("2d"),this.reducedMotion=n,this.still=s,this.renderer=new ol({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(new ie(q.paper),1),this.coarse=matchMedia("(pointer: coarse)").matches,this.scene=new gi,this.marks=new Ve,this.scene.add(this.marks),this.cv={...Kr,x:0,y:0},this.limit=Fd,this.reach=[3,7],this.scene.add(new Sr(16777215,14209732,2.4));let a=new Er(16777215,1.6);a.position.set(-.6,1,.8),this.scene.add(a),this.camera=new Ye,this.camera.matrixAutoUpdate=!1,this.camera.matrixWorldAutoUpdate=!1,this.fold={value:new $t(0,1)},this.style=new Zr(this),this.plates=new Map,this.area={x:0,y:0,w:100,h:100},this.rect={x:0,y:0,w:100,h:100},this.lens=0,this.lensTo=0,this.pose={yaw:0,pitch:0,zoom:1,px:0,py:0},this.goal={...Kr,px:0,py:0},this.touched=!1,this.renderCbs=new Set,this.pointerCbs=new Set,this.dirty=!0,this.sway=0,this.view=0,this.shot=null,this.V=new Wt,this.frame=0,this.unit=1,this.target=new X,this.up=new X(0,1,0),this.frozen=new Set,this.plane=Ud(this.style),this.scene.add(this.plane),this.#o()}setCase(t){this.since=0,this.baseTarget=null,this.targetAnim=null,this.shot=null;for(let e of[...this.frozen])e.dispose();this.frozen.clear(),this.cloud?.dispose();for(let e of this.plates.values())e.dispose();this.plates.clear(),this.plate=null,this.kase=t,this.cloud=new Jr(this,t,this.style),this.scene.add(this.cloud),Object.assign(this.plane.material.uniforms,{uFrame:this.cloud.uniforms.uFrame,uLabel:this.cloud.uniforms.uLabel,uGrid:this.cloud.uniforms.uGrid,uSrc:this.cloud.uniforms.uSrc}),this.foldAnim=null,this.later=null,this.fold.value.set(0,1),this.marks.visible=!0,this.fitted=!1,this.lens=this.lensTo=0,this.lensAnim=null,this.target.set(0,0,-1/((t.cam.invMin+t.cam.invMax)/2)),this.home={x:0,y:0,z:-this.target.z},this.layout()}setFrame(t){if(!this.kase)return!1;let e=this.kase.frames.get(t);if(this.frame=t,this.cloud.setFrame(t,e),this.#t(t,e),this.invalidate(),this.later&&this.cloud.geomOk){let n=this.later;this.later=null,n()}return!!e&&this.cloud.geomOk}#t(t,e){let n=this.kase,s=n.segOf(t),r=n.plate?.segs[s];if(!r)return;for(let o=s;o<=s+(r.to-r.from<2?8:1);o++)n.loadSeg(o);if(!r.data)return;let a=this.plates.get(s);if(!a){if(this.plates.size>9){let[o,l]=this.plates.entries().next().value;l.dispose(),this.plates.delete(o)}a=new vl(this,n,r,this.style,this.cloud),this.plates.set(s,a),this.scene.add(a)}if(this.plate!==a){let o=this.plate?this.plate.visible:!0;for(let c of this.plates.values())c.visible=!1;a.visible=o,this.plate=a;let l=this.cloud.uniforms;l.uPlateTex.value=a.tex[0],l.uPlateMap.value.copy(a.map),l.uMatte.value=r.moving?0:1}a.relight(t,e)}fit(){let t=this.kase,[e,n]=this.shot=t_(t),s=[],r=[0,0,0],a=Math.max(1,Math.floor(t.N/12)),o=[];for(let d=e;d<n;d+=a)if(t.geomReady(d))for(let m=2;m<t.H;m+=6)for(let g=2;g<t.W;g+=6){let x=t.label[d*t.size+m*t.W+g];if(t.fit?Ah[x]||d!==e:!Ah[x]&&d!==e)continue;let p=t.z(d,g,m);p&&(t.unproject(d,g,m,p,r),(Ah[x]?s:o).push(r.slice()))}let l=s.length>60?s:o;if(!l.length&&!t.fit)return;let c=(d,m)=>{let g=l.map(x=>x[d]).sort((x,p)=>x-p);return g[Math.floor(m*(g.length-1))]},{lo:h,hi:f,mid:u}=t.fit||{lo:[0,1,2].map(d=>c(d,.04)),hi:[0,1,2].map(d=>c(d,.96)),mid:[0,1,2].map(d=>c(d,.5))};this.bounds={lo:h,hi:f},this.target.set((h[0]+f[0])/2,(h[1]+f[1])/2,u[2]),this.unit=Math.hypot(f[0]-h[0],f[1]-h[1],Math.min(f[2]-h[2],1.5*Math.max(f[0]-h[0],f[1]-h[1]))),this.up.copy(t.plate?new X(...t.plate.up):this.#r(o)),this.around=o.map(d=>new X(...d)).filter(d=>d.distanceTo(this.target)<this.unit*2),this.fitted=!0,this.baseTarget=this.targetAnim=null,this.#n(),this.#e(),this.invalidate()}#n(){let t=this.kase,e=new Wt().fromArray(t.cam.c2w[0]).invert(),n=Math.asin(hn(this.up.clone().transformDirection(e).z,-1,1));this.elev=n;let s=hn((.66-n)*.62,-.36,.2),r=-Math.min(.36,.21/Math.max(.3,Math.sin(n+s)));this.cv={yaw:r,pitch:s,zoom:1,x:0,y:0,...t.view},this.reach=this.cv.reach||[3,7],this.limit={...Fd,pitch:[Math.min(-.3,this.cv.pitch-.3),Math.min(.85,1.5-Math.min(n,1.2))]}}#i(t){let e={...t};return t.yaw!==void 0&&(e.yaw=t.yaw/Kr.yaw*this.cv.yaw),t.pitch!==void 0&&(e.pitch=this.cv.pitch+(t.pitch-Kr.pitch)),e}#r(t){let e=new X(0,1,0),n=this.unit*1.1,s=t.map(m=>new X(...m)).filter(m=>m.distanceTo(this.target)<n);if(s.length<40)return e;let r=0,a=e.clone(),o=9,l=()=>(o=o*16807%2147483647)/2147483647,c=new X,h=new X,f=new X;for(let m=0;m<160;m++){let g=s[l()*s.length|0];if(c.copy(s[l()*s.length|0]).sub(g),h.copy(s[l()*s.length|0]).sub(g),f.crossVectors(c,h),f.lengthSq()<1e-12||(f.normalize(),f.y<0&&f.negate(),f.y<.25))continue;let x=f.dot(g),p=0;for(let y of s)Math.abs(y.dot(f)-x)<this.unit*.018&&p++;p>r&&(r=p,a=f.clone(),this.plateau={normal:a,d:x})}if(r<s.length*.2)return e;let u=e.angleTo(a),d=.7;return u>d?e.lerp(a,d/u).normalize():a}setArea(t){this.area=t,this.layout()}layout(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,t*e>5e6?1.5:2);if((this.w!==t||this.h!==e||this.dpr!==n)&&(Object.assign(this,{w:t,h:e,dpr:n}),this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.overlay.width=Math.round(t*n),this.overlay.height=Math.round(e*n)),!this.kase)return;let{width:s,height:r}=this.kase,a=this.area,o=Math.min(a.w/s,a.h/r);this.rect={w:s*o,h:r*o,x:a.x+(a.w-s*o)/2,y:a.y+(a.h-r*o)/2,s:o};let l=this.rect;this.plane.material.uniforms.uRect.value.set(l.x/t*2-1,1-l.y/e*2,(l.x+l.w)/t*2-1,1-(l.y+l.h)/e*2),this.#e(),this.invalidate()}#s(){let t=this.kase,e=this.rect;return{fx:t.cam.fx*e.w/t.W,fy:t.cam.fy*e.h/t.H,cx:e.x+(t.cam.cx+.5)*e.w/t.W,cy:e.y+(t.cam.cy+.5)*e.h/t.H}}#e(){if(!this.fitted)return;let{lo:t,hi:e}=this.bounds,n=this.area,s=this.#s(),r=this.cv,a=Math.cos(r.yaw),o=Math.abs(Math.sin(r.yaw)),l=Math.min(e[2]-t[2],this.unit),c=new Wt().fromArray(this.kase.cam.c2w[0]).invert(),h=-this.target.clone().applyMatrix4(c).z,f=(e[0]-t[0])*a+l*o,u=e[1]-t[1]+l*.25,d=r.zoom*hn(Math.max(f*s.fx/(n.w*(n.w<700?1.02:.7)),u*s.fy/(n.h*.74))+l*.35,h*.55,h*1.2),m=new Wt().makeRotationX(r.pitch).multiply(new Wt().makeRotationAxis(this.up.clone().transformDirection(c),r.yaw)),g=this.target.clone().applyMatrix4(c),x=new X,p=this.around.map(M=>(x.copy(M).applyMatrix4(c).sub(g).applyMatrix4(m),x.z<d*.7?x.x/(d-x.z)*d:0)).sort((M,S)=>M-S),y=p.length>20?(p[p.length*.06|0]+p[p.length*.94|0])/2:0;this.home={z:d,z0:h,x:(n.x+n.w/2-s.cx)/s.fx*d-hn(y*.55,-.22*this.unit,.22*this.unit)+r.x*this.unit,y:-(n.y+n.h/2-s.cy)/s.fy*d+r.y*this.unit}}#a(t,e){let n=this.kase,s=this.#s(),r=this.view,a=this.pose,o=this._S||=new Wt,l=this._q0||=new ln,c=this._q1||=new ln,h=this._v0||=new X,f=this._v1||=new X,u=this._one||=new X,d=this.out;o.fromArray(n.cam.c2w[this.frame]).decompose(h,l,u),(this._S1||=new Wt).fromArray(n.cam.c2w[d?this.frame:0]).decompose(f,c,u),u.set(1,1,1),o.compose(h.lerp(f,_l(0,1,r)),l.slerp(c,_l(0,1,r)),u).invert();let m=(this._t||=new X).copy(this.target).applyMatrix4(o),g=(this._u||=new X).copy(this.up).transformDirection(o);d&&(m.set(0,0,-(n.z(this.frame,n.W>>1,n.H>>1)||1)),g.set(0,.8,.6));let x=(this._R||=new Wt).makeRotationX((a.pitch+e)*r),p=(this._Ry||=new Wt).makeRotationAxis(g,(a.yaw+t)*r);x.multiply(p);let y=-m.z,M=d?y*1.12**r:y*(this.home.z*a.zoom/y)**r,S=d?0:this.home.x,T=d?0:this.home.y,b=a.zoom**r,v=this.V.makeTranslation(yl(m.x,S*b+a.px*this.unit,r),yl(m.y,T*b+a.py*this.unit,r),-M).multiply(x).multiply((this._M||=new Wt).makeTranslation(-m.x,-m.y,-m.z)).multiply(o),_=this.camera;_.matrixWorldInverse.copy(v),_.matrixWorld.copy(v).invert(),_.matrix.copy(_.matrixWorld),_.matrixWorld.decompose(_.position,_.quaternion,_.scale);let R=M*.02,w=Math.max(M*8,4/n.cam.invMin),I=this.w,C=this.h;_.near=R,_.far=w,_.fov=2*Math.atan(C/2/s.fy)*57.29578,_.aspect=I/C,_.projectionMatrix.set(2*s.fx/I,0,1-2*s.cx/I,0,0,2*s.fy/C,2*s.cy/C-1,0,0,0,-(w+R)/(w-R),-2*w*R/(w-R),0,0,-1,0),_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),this.K=s,this.dist=M,this.VP=(this.VP||new Wt).multiplyMatrices(_.projectionMatrix,v)}project(t,e={}){let n=this.VP.elements,s=t.x??t[0],r=t.y??t[1],a=t.z??t[2],o=n[3]*s+n[7]*r+n[11]*a+n[15];return e.x=((n[0]*s+n[4]*r+n[8]*a+n[12])/o*.5+.5)*this.w,e.y=(.5-(n[1]*s+n[5]*r+n[9]*a+n[13])/o*.5)*this.h,e.z=o,e.ok=o>0,e}pxPerUnit(t){return this.K.fx/Math.max(1e-6,this.project(t,this._tmp||={}).z)}imageToCss(t,e){let n=this.rect;return[n.x+t/this.kase.width*n.w,n.y+e/this.kase.height*n.h]}cssToImage(t,e){let n=this.rect;return[(t-n.x)/n.w*this.kase.width,(e-n.y)/n.h*this.kase.height]}pixelToCss(t,e,n=this.frame,s){if(this.lens<.001)return this.imageToCss(t,e);let r=this.kase.lift(n,t,e,this._lp||=[0,0,0],s);if(!r)return null;let a=this.project(r,this._tmp||={});return a.ok?[a.x,a.y]:null}setLens(t,e=900){if(t=this.flat||this.kase?.noGeom?0:hn(t,0,1),this.later=null,t>0&&!this.lens&&this.kase&&!this.cloud.geomOk){this.later=()=>this.setLens(t,e);return}this.lensTo=t,!e||this.reducedMotion?(this.lens=t,this.lensAnim=null):this.lensAnim={from:this.lens,to:t,t0:performance.now(),ms:e},this.invalidate(),this.onLens?.(t)}foldOut(t=1,e=2400){if(!this.cloud.geomOk&&!this.kase.noGeom){this.setLens(0,0),this.later=()=>this.foldOut(t,e);return}if(this.reducedMotion||this.still||!this.plate){this.fold.value.x=0,this.marks.visible=!0,this.setLens(t,0);return}this.fold.value.set(1,1/Math.max(.001,this.home.z0)),this.marks.visible=!1,this.foldAnim={t0:performance.now()+e*.34,ms:e*.66},this.setLens(t,e*.72)}get folded(){return this.fold.value.x>.04}setView(t,e=900){if(t.raw||(t=this.#i(t)),t.target!==void 0){let n=t.target?new X(...t.target):(this.baseTarget||this.target).clone();this.baseTarget||=this.target.clone(),this.targetAnim={from:this.target.clone(),to:n,t0:performance.now(),ms:e||1}}for(let n of["yaw","pitch","zoom","px","py"])t[n]!==void 0&&(this.goal[n]=t[n]);(!e||this.reducedMotion)&&Object.assign(this.pose,this.goal),this.rate=e?3200/e:14,this.invalidate()}resetView(t=700){this.setView({...Kr,px:0,py:0,...this.defaultView,target:null},t)}freeze(t,{labels:e=$r,opacity:n=1}={}){let s=new Jr(this,this.kase,new Zr(this));s.uniforms.uOnly.value=e.reduce((l,c)=>l|1<<c,0),s.opaque=!0,s.setOpacity(n);let r=null,a=!1,o=s.dispose.bind(s);return s.dispose=()=>{a=!0,r?.close(),r=null,this.frozen.delete(s),o(),this.invalidate()},this.kase.frames.decode(t).then(l=>{if(a){l.close();return}r=l,s.setFrame(t,l),this.invalidate()},()=>{}),this.scene.add(s),this.frozen.add(s),s}onRender(t){return this.renderCbs.add(t),this.invalidate(),()=>this.renderCbs.delete(t)}onPointer(t){return this.pointerCbs.add(t),()=>this.pointerCbs.delete(t)}invalidate(){this.dirty=!0}tick(t,e,n){if(!this.kase)return!1;let s=!1;if(this.lensAnim){let f=this.lensAnim,u=hn((t-f.t0)/f.ms,0,1);this.lens=yl(f.from,f.to,u<.5?4*u**3:1-(2-2*u)**3/2),u>=1&&(this.lensAnim=null),s=!0}if(this.targetAnim){let f=this.targetAnim,u=hn((t-f.t0)/f.ms,0,1);this.target.lerpVectors(f.from,f.to,1-(1-u)**3),u>=1&&(this.targetAnim=null),s=!0}if(this.foldAnim){let f=this.foldAnim,u=hn((t-f.t0)/f.ms,0,1);this.fold.value.x=(1-u)**3*(1+1.2*u*(1-u)),this.folded||(this.marks.visible=!0),u>=1&&(this.foldAnim=null,this.fold.value.x=0,this.marks.visible=!0),s=!0}let r=this.pose,a=this.goal,o=1-Math.exp(-e/1e3*(this.rate||14));if(!this.dragging)for(let f of["yaw","pitch","zoom"]){let[u,d]=this.limit[f],m=hn(a[f],u,d);a[f]!==m&&(a[f]=yl(a[f],m,.2),Math.abs(a[f]-m)<.001&&(a[f]=m),s=!0)}for(let f in a){let u=a[f]-r[f];Math.abs(u)>1e-4?(r[f]+=u*o,s=!0):r[f]=a[f]}let l=!this.touched&&!this.still&&!this.reducedMotion&&this.lensTo>.5&&!(this.coarse&&t-(this.since||=t)>3e4);this.sway+=((l?1:0)-this.sway)*(1-Math.exp(-e/600)),!l&&this.sway<.002&&(this.sway=0),this.sway&&(s=!0),this.style.tick(t)&&(s=!0);for(let f of this.frozen)f.style.tick(t)&&(s=!0);if(!s&&!this.dirty)return!1;this.dirty=!1,this.out=this.shot&&(this.frame<this.shot[0]||this.frame>=this.shot[1]),this.view=this.lens*(this.out?.7:1),this.#a(Math.sin(t/2600)*.13*this.sway,Math.sin(t/3700)*.045*this.sway);let c=this.view,h=this.cloud.geomOk;if(this.cloud.sync(),this.plate){let f=this.plate.uniforms;f.uFade.value=this.fitted?_l(.05,.8,c):0,f.uFadeC.value.copy(this.target),f.uFadeR.value.set(this.unit*this.reach[0],this.unit*this.reach[1]),this.out&&f.uFadeR.value.set(1e8,1e9),f.uEdge.value=this.cv.edge||1.3,this.plate.sync(c>.015&&h)}this.plane.material.uniforms.uShow.value=h?1-_l(.02,.2,c):1,this.plane.visible=this.plane.material.uniforms.uShow.value>.001,this.g.setTransform(1,0,0,1,0,0),this.g.clearRect(0,0,this.overlay.width,this.overlay.height),this.g.setTransform(this.dpr,0,0,this.dpr,0,0);for(let f of this.renderCbs)f(t,e)===!0&&(s=!0);return!this.folded&&n?.(this.g,t,e)===!0&&(s=!0),this.renderer.render(this.scene,this.camera),s&&(this.dirty=!0),!0}#o(){let t=this.canvas,e=new Map,n=null,s=0,r=null,a=null,o=null,l=0,c=(g,x)=>{for(let p of this.pointerCbs)if(p({type:g,x:x.clientX,y:x.clientY,event:x})===!0)return p;return null},h=()=>{if(!this.touched){this.touched=!0;let g=this.sway,x=performance.now();this.goal.yaw+=Math.sin(x/2600)*.13*g,this.goal.pitch+=Math.sin(x/3700)*.045*g,this.pose.yaw+=Math.sin(x/2600)*.13*g,this.pose.pitch+=Math.sin(x/3700)*.045*g,this.sway=0}this.rate=16},f=()=>{this.lensTo<1&&this.lens<.05&&(Object.assign(this.pose,{yaw:0,pitch:0}),this.goal.yaw=0,this.goal.pitch=this.cv.pitch*.5),this.lensTo<1&&this.setLens(1,700)};t.addEventListener("pointerdown",g=>{e.set(g.pointerId,g),t.setPointerCapture(g.pointerId),s=0,r=a=[g.clientX,g.clientY],e.size===1?(o=c("down",g),n=o?"taken":g.button===2||g.shiftKey||g.button===1?"pan":"orbit"):(n==="taken"&&o({type:"up",x:g.clientX,y:g.clientY,event:g}),n="pinch",r=u())});let u=()=>{let[g,x]=[...e.values()];return[(g.clientX+x.clientX)/2,(g.clientY+x.clientY)/2,Math.hypot(g.clientX-x.clientX,g.clientY-x.clientY)]},d=(g,x)=>{let p=this.dist/this.K.fx/this.unit;this.goal.px=hn(this.goal.px+g*p,-.9,.9),this.goal.py=hn(this.goal.py-x*p,-.9,.9)};t.addEventListener("pointermove",g=>{if(!e.has(g.pointerId)){c("move",g);return}if(e.set(g.pointerId,g),n==="taken"&&!this.pointerCbs.has(o))return;if(n==="taken"){o({type:"drag",x:g.clientX,y:g.clientY,event:g});return}if(this.flat)return;if(n==="pinch"){let y=u();h(),f(),this.goal.zoom=hn(this.goal.zoom*r[2]/Math.max(1,y[2]),...this.limit.zoom),d(y[0]-r[0],y[1]-r[1]),r=y,this.invalidate();return}if(this.embed&&g.pointerType==="touch"&&!this.dragging){let y=Math.abs(g.clientX-a[0]),M=Math.abs(g.clientY-a[1]);if(y<8||y<M){s=Math.max(s,y,M),r=[g.clientX,g.clientY];return}}let x=g.clientX-r[0],p=g.clientY-r[1];if(r=[g.clientX,g.clientY],s+=Math.abs(x)+Math.abs(p),!(s<4)){if(this.dragging||(h(),f(),this.dragging=!0,t.classList.add("grab")),n==="pan")d(x,p);else{let y=2.6/Math.min(this.w,1100),M=(S,T,[b,v])=>{let _=S>v?S-v:S<b?b-S:0;return S+T/(1+(_&&Math.sign(T)===(S>v?1:-1)?10+60*_:0))};this.goal.yaw=M(this.goal.yaw,x*y,this.limit.yaw),this.goal.pitch=M(this.goal.pitch,p*y,this.limit.pitch)}this.invalidate()}});let m=g=>{if(e.delete(g.pointerId)){if(n==="taken")this.pointerCbs.has(o)&&o({type:"up",x:g.clientX,y:g.clientY,event:g});else if(s<4&&g.type==="pointerup"&&n!=="pinch"){let x=performance.now();x-l<320?(this.resetView(),l=0):(l=x,c("tap",g))}if(e.size===1){n="orbit";let[x]=e.values();r=a=[x.clientX,x.clientY]}else e.size||(n=null,this.dragging=!1,t.classList.remove("grab"));this.invalidate()}};t.addEventListener("pointerup",m),t.addEventListener("pointercancel",m),t.addEventListener("pointerleave",g=>{e.size||c("leave",g)}),t.addEventListener("contextmenu",g=>g.preventDefault()),t.addEventListener("wheel",g=>{this.embed&&!g.ctrlKey&&!g.metaKey||(g.preventDefault(),!this.flat&&(h(),f(),this.goal.zoom=hn(this.goal.zoom*Math.exp(hn(g.deltaY,-60,60)*(g.ctrlKey?.012:.0022)),...this.limit.zoom),this.invalidate()))},{passive:!1})}};var e_=34,n_=.3,Od=.5,i_={warp:"warps",grow:"grows",shrink:"shrinks",melt:"melts",break:"breaks"},Ne=(i,t,e)=>Math.max(t,Math.min(e,i)),Js=(i,t,e)=>i+(t-i)*e,Gd=qe(q.source),Zs=(i,t)=>{let e=ms(i),n=Ne((i-.22)/.24,0,1);return`rgba(${[0,1,2].map(s=>Math.round(255*Js(Gd[s],e[s],n))).join()},${t.toFixed(3)})`};document.head.append(Object.assign(document.createElement("link"),{rel:"stylesheet",href:new URL("../css/object.css?v=fb11a305",import.meta.url).href}));function Vd(i){let t=i.object,e=i.meta.metrics?.object,n=t.event??e?.event;if(n==null)return null;if(t.frames[n])return n;let s=null;return t.frames.forEach((r,a)=>{r&&(s===null||Math.abs(a-n)<Math.abs(s-n))&&(s=a)}),s}function s_(i,t,e,n,s,r,a,o){let l=n*s,c=o?.P||new Float32Array(l*3),h=o?.ok||new Uint8Array(l),f=hs(e).invert().elements,u=[0,0,0],d=new Float32Array(l*2),m=[],g=[];h.fill(0);for(let x=0;x<l;x++){let p=(x%n+.5)/n,y=((x/n|0)+.5)/s,M=f[2]*p+f[5]*y+f[8],S=(f[0]*p+f[3]*y+f[6])/M,T=(f[1]*p+f[4]*y+f[7])/M;if(d[x*2]=S,d[x*2+1]=T,!(a&&!a(x)))if(i.lift(t,S,T,u,{label:r,r:2})){c.set(u,x*3),h[x]=1;let b=i.cam.c2w[t];g.push(-((u[0]-b[12])*b[8]+(u[1]-b[13])*b[9]+(u[2]-b[14])*b[10]))}else m.push(x)}if(g.length){g.sort((p,y)=>p-y);let x=Math.abs(g[g.length>>1]);for(let p of m){let[y,M]=i.pxToGrid(d[p*2],d[p*2+1]);i.unproject(t,y,M,x,u),c.set(u,p*3),h[p]=2}}return{P:c,ok:h,xy:d,n:g.length}}function Wd(i,t,e,n){let s=[0,0,0,0,0];for(let a=0;a*2<e.length;a++)n(a)&&s[i.labelAt(t,e[a*2],e[a*2+1])]++;let r=[2,4,3].reduce((a,o)=>s[o]>s[a]?o:a,2);return s[r]?r:null}var Xd=(i,t,e)=>{let n=hs(i).invert().elements,s=new Float32Array(t*e*2);for(let r=0;r<t*e;r++){let a=(r%t+.5)/t,o=((r/t|0)+.5)/e,l=n[2]*a+n[5]*o+n[8];s[r*2]=(n[0]*a+n[3]*o+n[6])/l,s[r*2+1]=(n[1]*a+n[4]*o+n[7])/l}return s};function Bd(i,t,e,n,s,r,a,o,l){let c=hs(n).invert().elements,h=t.cam.c2w[e],f=Math.abs((a[0]-h[12])*h[8]+(a[1]-h[13])*h[9]+(a[2]-h[14])*h[10]),u=[],d=o%s,m=o/s|0;for(let[g,x]of[[0,0],[1,0],[1,1],[0,1]]){let p=(d+g)/s,y=(m+x)/r,M=c[2]*p+c[5]*y+c[8],S=t.pxToGrid((c[0]*p+c[3]*y+c[6])/M,(c[1]*p+c[4]*y+c[7])/M),T=t.unproject(e,S[0],S[1],f),b=i.project(l?l(T):T);u.push([b.x,b.y])}return u}var qd={id:"object",label:"Object",icon:Ln.object,whole:!0,view:{lens:1,yaw:-.36,pitch:.16},legend:[{mark:`<svg viewBox="0 0 34 18"><path d="M2 3C14 3 20 15 32 15" fill="none" stroke="${q.source}" stroke-width="2"/></svg>`,label:"match"},{mark:`<svg viewBox="0 0 34 18"><path d="M2 3C14 3 20 15 32 15" fill="none" stroke="${q.red}" stroke-width="2.6"/></svg>`,label:"no match"},{mark:`<svg viewBox="0 0 34 18"><path d="M8 5V1h4M22 1h4v4M26 13v4h-4M12 17H8v-4" fill="none" stroke="${q.source}" stroke-width="2"/></svg>`,label:"reference"},{mark:"ramp",label:"anomaly"}],curve(i){let t=i.object,e=Vd(i);return{values:t.frames.map(n=>n&&Number.isFinite(n.max)?Ne(n.max,0,1):null),events:e==null?[]:[{frame:e,kind:"warp",label:i_[t.kind]||"warps"}]}},mount(i){let{stage:t,group:e,panel:n,data:s,case:r}=i,[a,o]=s.grid,l=a*o,c=i.s={gw:a,gh:o,n:l,v:new Float32Array(l),a:new Float32Array(l),w:new Float32Array(l),e:new Float32Array(l*3),tv:new Float32Array(l),ta:new Float32Array(l),tw:new Float32Array(l),m:new Int16Array(l).fill(-1),heat:new Float32Array(l).fill(NaN),live:null,ref:null,split:i.reducedMotion?Od:1,user:Od,crops:new Map,order:[],pxs:new Float32Array(l*2),pxe:new Float32Array(l*2),top:-1,hover:null,moving:!0};t.style.set(0,{dim:.42},500),t.style.set(3,{dim:.3},500),t.style.set(1,{dim:.12},500),n.className="ob",c.box=Object.assign(document.createElement("div"),{className:"ob-ref"}),c.cmp=Object.assign(document.createElement("div"),{className:"ob-cmp",tabIndex:0}),c.cv=document.createElement("canvas"),c.cmp.append(c.cv),n.append(c.box,c.cmp),c.cmp.setAttribute("role","slider"),c.cmp.setAttribute("aria-label","Reference | now");let h=y=>{let M=c.cmp.getBoundingClientRect();return Ne((y.clientX-M.left)/M.width,0,1)};c.cmp.addEventListener("pointerdown",y=>{c.cmp.setPointerCapture(y.pointerId),c.drag=!0,c.user=h(y),c.touched=!0,t.invalidate()}),c.cmp.addEventListener("pointermove",y=>{c.drag&&(c.user=h(y));let M=c.cmp.getBoundingClientRect();c.hover=c.drag?null:{crop:[(y.clientX-M.left)/M.width,(y.clientY-M.top)/M.height]},t.invalidate()});let f=()=>{c.drag=!1,t.invalidate()};c.cmp.addEventListener("pointerup",f),c.cmp.addEventListener("pointercancel",f),c.cmp.addEventListener("pointerleave",()=>{c.hover=null,t.invalidate()}),c.cmp.addEventListener("keydown",y=>{let M={ArrowLeft:-.1,ArrowRight:.1}[y.key];M&&(c.user=Ne(c.user+M,0,1),y.preventDefault(),y.stopPropagation(),t.invalidate())}),c.layout=()=>{let y=matchMedia("(max-width: 760px) and (min-height: 421px)").matches,M=a*1/o,S=innerHeight,T=n.clientWidth||300,b=y?S*.2:Math.max(160,document.querySelector("#deck").getBoundingClientRect().top-n.getBoundingClientRect().top-24),v=y?8:18,_=Math.min(T,(b-v)/2*M),R=Math.min((T-v)/2,b*M),w=y||R>_*1.02,I=Math.floor(w?R:_);n.classList.toggle("side",w);for(let C of[c.box,c.cmp])C.style.width=I+"px",C.style.height=Math.round(I/M)+"px";c.key=""},c.layout(),addEventListener("resize",c.layout);let u=y=>Rn(y,{signal:r.abort.signal}).then(M=>{if(!M.ok)throw 0;return M.blob()}).then(M=>createImageBitmap(M));c.pic=y=>c.crops.has(y)?c.crops.get(y):(c.crops.set(y,null),u(s.cropURL(y)).then(M=>{if(!i.alive)return M.close();c.crops.set(y,M),c.key="",t.invalidate()},()=>{}),null),u(s.refURL).then(y=>{if(!i.alive)return y.close();c.refPic=y,c.outline=x_(y),c.key="",!c.ref&&t.fitted&&c.seen&&r.geomReady(r.N-1)&&zd(i),t.invalidate()},()=>{});let d=0,m=async()=>{for(;i.alive&&d<r.N;){let y=d++;!s.frames[y]||c.crops.has(y)||(c.crops.set(y,null),await u(s.cropURL(y)).then(M=>{i.alive?(c.crops.set(y,M),y===i.frame&&(c.key="",t.invalidate())):M.close()},()=>{}))}};for(let y=0;y<(r.compact?0:4);y++)m();let g=new rs(1,1,2,1).translate(.5,0,0),x=g.attributes.position,p=new Float32Array(x.count*4).fill(1);for(let y=0;y<x.count;y++)x.getX(y)<.01&&(p[y*4+3]=0),Math.abs(x.getX(y)-.5)<.01&&x.setX(y,.1);g.setAttribute("color",new pe(p,4)),c.card=new Ie(g,new Fs({color:q.paper,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1})),c.card.onBeforeRender=y=>y.clearDepth(),c.card.renderOrder=20,c.card.frustumCulled=!1,c.card.visible=!1,e.add(c.card),c.holder=new Ve,c.holder.matrixAutoUpdate=!1,e.add(c.holder),c.V=[new X,new X],c.M=Array.from({length:4},()=>new Wt),c.Q=new ln,t.onRender(()=>{c_(i)}),t.onPointer(y=>{y.type==="move"||y.type==="tap"?(c.hover={css:[y.x,y.y]},t.invalidate()):y.type==="leave"&&(c.hover=null,t.invalidate())})},update(i,t){let{s:e,data:n,stage:s,case:r}=t,{gw:a,gh:o,n:l}=e,c=n.frames[i],h=i*l;if(e.seen=!0,s.fitted&&r.geomReady(r.N-1)&&(!e.ref&&r.geomReady(n.ref)&&zd(t),f_(t,i)),e.live=null,e.top=-1,e.moving=!0,e.key="",e.tw.fill(0),e.ta.fill(0),r.compact){let x=r.N;for(let p=1;p<12;p++){let y=(i+p)%x;n.frames[y]&&e.pic(y)}for(let[p,y]of e.crops)y&&(p-i+x)%x>16&&(i-p+x)%x>4&&(y.close(),e.crops.delete(p))}if(!c){s.style.patches(null);return}let f=n.patches,u=x=>f[h+x]===f[h+x]&&n.match[h+x]>=0;e.quad=c.quad,e.label=r.geomReady(i)?Wd(r,i,Xd(c.quad,a,o),u):2;let d=r.geomReady(i)?s_(r,i,c.quad,a,o,e.label,u,e.buf):null;d&&(e.buf=d,d.n&&(e.live=d));let m=[];for(let x=0;x<l;x++)if(u(x)){m.push(x),e.tv[x]=Ne(f[h+x],0,1),e.ta[x]=1;let p=n.match[h+x];e.w[x]<.01&&e.a[x]<.01&&(e.m[x]=-1),e.m[x]=p}let g=x=>e.tv[x]+.14*(x*.618034%1);e.top=m.reduce((x,p)=>x<0||e.tv[p]>e.tv[x]?p:x,-1),m.sort((x,p)=>g(p)-g(x)),e.order=m,m.slice(0,e_).forEach(x=>{e.tw[x]=1}),e.pic(i),(t.reducedMotion||e.snap!==!1)&&(e.snap=!1,kd(e,1))},draw(i,t,e,n){let{s,stage:r,timeline:a,data:o}=t,{n:l,gw:c,gh:h}=s,f=t.reducedMotion||r.still,u=t.compact?.7:Ne(innerWidth/1500,.9,2);s.moving&&(s.moving=kd(s,t.reducedMotion?1:1-Math.exp(-n/85)),s.quad&&o.frames[t.frame]&&r.style.patches({data:s.heat,gw:c,gh:h,quad:s.quad,label:s.label||2}),s.key="");let d=t.beat,m=s.box.getBoundingClientRect(),g=s.moving,x=d&&!s.drag?1-Ge.inOut(Ne(d.phase/.7,0,1)):s.user,p=x-s.split;Math.abs(p)>.002?(s.split+=p*(s.drag||d?.5:1-Math.exp(-n/160)),s.key="",g=!0):s.split=x;let y=`${t.frame}|${r.VP.elements.map(I=>I.toFixed(3))}`;s.live&&y!==s.glassKey&&(e-s.glassAt<90?g=!0:(s.glassAt=e,s.glassKey=y,s.hid=u_(t),s.hid>(s.glass?.08:.2)&&(s.hidAt=e)));let M=t.beat?!!s.glass:e-s.hidAt<700||s.hid>.2||!!s.glass&&s.hid>.08;M!==!!s.glass&&(s.glass=M,r.style.set(1,{alpha:M?.32:1},320)),M&&!(s.hid>.08)&&(g=!0);let S=s.pxe,T=s.pxs,b={};for(let I=0;I<l;I++)if(s.a[I]>.01&&s.live){r.project([s.live.P[I*3],s.live.P[I*3+1],s.live.P[I*3+2]],b),T[I*2]=b.x,T[I*2+1]=b.y;let C=h_(t,s.e[I*3],s.e[I*3+1],s.e[I*3+2],m);S[I*2]=C[0],S[I*2+1]=C[1]}!s.ref3&&s.refPic&&i.drawImage(s.refPic,m.left,m.top,m.width,m.height),p_(i,m,q.source,t.compact?1.5:2*u);let v=t.compact?12:Ne(innerWidth/100,14,22);i.font=Be(v,"italic"),i.textBaseline="alphabetic",i.textAlign="left",s.word=()=>{let I=m.left+10,C=m.bottom-9;i.lineJoin="round",i.textAlign="left",i.font=Be(v,"italic"),i.strokeStyle=ge(q.paper,.85),i.lineWidth=5,i.strokeText("reference",I,C),i.fillStyle=q.source,i.fillText("reference",I,C)};let _=m_(t,m),R=_?.set,w=R?.16:1;if(s.live){let I=A=>{let N=T[A*2],O=T[A*2+1],B=S[A*2],H=S[A*2+1],V=(B-N)*.46;i.moveTo(N,O),i.bezierCurveTo(N+V,O,B-V,H,B,H)};i.lineCap="round",i.lineWidth=.8*u;for(let A=0;A<4;A++){i.strokeStyle=Zs((A+.5)/4,(A?.22:.15)*(R?.4:1)),i.beginPath();for(let N=0;N<l;N++)s.a[N]>.5&&s.w[N]<.5&&Math.min(3,s.v[N]*4|0)===A&&I(N);i.stroke()}let C=s.order.filter(A=>s.w[A]>.02).reverse();for(let A of C){let N=s.v[A],O=s.w[A];i.strokeStyle=Zs(N,O*w*(.28+.62*N)),i.lineWidth=(.8+1.9*N)*u,i.beginPath(),I(A),i.stroke()}if(!f){for(let A of C){let N=Math.hypot(S[A*2]-T[A*2],S[A*2+1]-T[A*2+1])*1.06,O=(e/1500+A*.618%1)%1;i.setLineDash([10*u,N*2]),i.lineDashOffset=-O*N,i.strokeStyle=Zs(s.v[A],s.w[A]*w*Math.sin(Math.PI*O)),i.lineWidth=(2.2+1.6*s.v[A])*u,i.beginPath(),I(A),i.stroke()}i.setLineDash([]),g=!0}for(let A of C){let N=s.v[A],O=(1.3+1.7*N)*u;i.fillStyle=Zs(N,s.w[A]*w),i.beginPath(),i.arc(S[A*2],S[A*2+1],O,0,7),i.fill()}if(R)for(let A of R)i.lineWidth=6*u,i.strokeStyle=ge(q.paper,.9),i.beginPath(),I(A),i.stroke(),i.lineWidth=3*u,i.strokeStyle=Zs(s.v[A],1),i.beginPath(),I(A),i.stroke();let E=_?_.i:(!a.playing||d)&&s.top>=0&&s.v[s.top]>.5&&!a.drag?s.top:-1;if(E>=0&&g_(i,t,E,m,d,_),d){i.lineWidth=2;for(let A of s.order.slice(0,8)){let N=(d.phase*2+A%5*.06)%1;i.strokeStyle=ge(q.red,1-N),i.beginPath(),i.arc(T[A*2],T[A*2+1],4+26*N,0,7),i.stroke()}}}return s.word(),v_(t,_),g},unmount(i){let{s:t,stage:e,case:n}=i;if(t){removeEventListener("resize",t.layout),e.limit&&(e.limit={...e.limit,zoom:[.35,2.2]});for(let s of t.crops.values())s?.close();t.refPic?.close(),t.refTex?.dispose(),t.base&&(e.baseTarget=t.base,queueMicrotask(()=>{e.kase!==n&&(e.baseTarget=null,e.targetAnim=null)}))}}};function kd(i,t){let e=0,{n}=i,s=i.ref?.P;for(let r=0;r<n;r++){if(i.ta[r]&&i.a[r]<.01&&(i.v[r]=i.tv[r],s))for(let a=0;a<3;a++)i.e[r*3+a]=s[i.m[r]*3+a];for(let[a,o]of[[i.v,i.tv],[i.a,i.ta],[i.w,i.tw]]){let l=o[r]-a[r];Math.abs(l)>.004?(a[r]+=l*t,e=1):a[r]=o[r]}if(s&&i.ta[r])for(let a=0;a<3;a++){let o=r*3+a,l=s[i.m[r]*3+a]-i.e[o];Math.abs(l)>i.eps?(i.e[o]+=l*t,e=1):i.e[o]+=l}i.heat[r]=i.ta[r]?i.v[r]:NaN}return e>0}function r_(i,t,e,n){let s=e.map(b=>i.pxToGrid(...b)),r=Math.max(0,Math.floor(Math.min(...s.map(b=>b[0])))-2),a=Math.max(0,Math.floor(Math.min(...s.map(b=>b[1])))-2),o=Math.min(i.W,Math.ceil(Math.max(...s.map(b=>b[0])))+3)-r,l=Math.min(i.H,Math.ceil(Math.max(...s.map(b=>b[1])))+3)-a;if(o<4||l<4)return null;let c=(b,v)=>b>=0&&v>=0&&b<i.W&&v<i.H&&i.label[t*i.size+v*i.W+b]===n,h=[],f=[],u=new Float64Array(o*l),d=new Float64Array(o*l);for(let b=0;b<l;b++)for(let v=0;v<o;v++){let _=c(v+r,b+a)?i.z(t,v+r,b+a):0;_&&(u[b*o+v]=_,d[b*o+v]=1,h.push(_),c(v+r-1,b+a)&&c(v+r+1,b+a)&&c(v+r,b+a-1)&&c(v+r,b+a+1)&&f.push(b*o+v))}if(h.length<12)return null;if(f.length>.45*h.length){let b=new Uint8Array(o*l);for(let v of f)b[v]=1;for(let v=0;v<o*l;v++)b[v]||(d[v]=0)}let m=h.sort((b,v)=>b-v),g=m[m.length*.04|0],x=m[m.length*.9|0],p=m[m.length>>1];for(let b=0;b<o*l;b++)d[b]&&(u[b]<g*.97||u[b]>x*1.03)&&(d[b]=0),u[b]*=d[b];let y=(b,v)=>{let _=[],R=0;for(let C=-2*v;C<=2*v;C++)_.push(Math.exp(-C*C/(2*v*v)));for(let C of _)R+=C;let w=new Float64Array(o*l),I=new Float64Array(o*l);for(let C=0;C<l;C++)for(let E=0;E<o;E++){let A=0;for(let N=-2*v;N<=2*v;N++)E+N>=0&&E+N<o&&(A+=b[C*o+E+N]*_[N+2*v]);w[C*o+E]=A/R}for(let C=0;C<l;C++)for(let E=0;E<o;E++){let A=0;for(let N=-2*v;N<=2*v;N++)C+N>=0&&C+N<l&&(A+=w[(C+N)*o+E]*_[N+2*v]);I[C*o+E]=A/R}return I},M=new Float64Array(o*l),S=new Float64Array(o*l);for(let b of[Math.max(1,Math.min(o,l)/40|0),3,7,15]){let v=y(u,b),_=y(d,b);for(let R=0;R<o*l;R++)if(S[R]<1&&_[R]>(b<3?.3:.02)){let w=v[R]/_[R];M[R]+=(1-S[R])*w,S[R]=1}}let T=y(S.map((b,v)=>b?M[v]:p),1);return(b,v)=>{let[_,R]=i.pxToGrid(b,v),w=Ne(_-r,0,o-1.001),I=Ne(R-a,0,l-1.001),C=w|0,E=I|0,A=w-C,N=I-E;return(T[E*o+C]*(1-A)+T[E*o+C+1]*A)*(1-N)+(T[(E+1)*o+C]*(1-A)+T[(E+1)*o+C+1]*A)*N}}var a_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",o_=`uniform sampler2D uMap; uniform vec2 uGrid; uniform vec2 uPx; uniform vec3 uRim; varying vec2 vUv;
void main(){ vec4 c = texture2D(uMap, vUv); float a = 0.; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) a += texture2D(uMap, vUv + vec2(float(i), float(j)) * uPx * .9).a; a /= 9.;
  float e = max(fwidth(a), .02), cover = smoothstep(.42 - e, .42 + e, a); if (cover < .01) discard; vec2 g = vUv * uGrid, w = max(fwidth(g), vec2(1e-4)), l = abs(fract(g - .5) - .5) / w; float line = 1. - smoothstep(.4, 1.3, min(l.x, l.y));
  vec3 col = mix(c.rgb, vec3(1.), .26 * line * step(w.x, .33)); gl_FragColor = vec4(mix(uRim, col, smoothstep(.5, .74, a)), cover); }`;function zd(i){let{s:t,data:e,stage:n,group:s,case:r}=i,{gw:a,gh:o,n:l}=t,c=e.ref,h=e.frames[c]?.quad;if(h&&t.refPic){let f=c*l,u=g=>e.patches[f+g]===e.patches[f+g],d=Wd(r,c,Xd(h,a,o),u),m=d&&r_(r,c,h,d);if(m){let g=hs(h).invert().elements,x=[0,0,0],p=(A,N)=>{let O=g[2]*A+g[5]*N+g[8],B=(g[0]*A+g[3]*N+g[6])/O,H=(g[1]*A+g[4]*N+g[7])/O;return r.unproject(c,...r.pxToGrid(B,H),m(B,H),x)},y=new OffscreenCanvas(t.refPic.width,t.refPic.height),M=y.getContext("2d",{willReadFrequently:!0});M.drawImage(t.refPic,0,0);let S=M.getImageData(0,0,y.width,y.height),T=(A,N)=>{let O=Ne(A*y.width|0,0,y.width-1),B=Ne(N*y.height|0,0,y.height-1);return S.data[(B*y.width+O)*4+3]>110},b=3,v=a*b,_=o*b,R=new Float32Array((v+1)*(_+1)*3),w=new Float32Array((v+1)*(_+1)*2),I=[],C=[],E=new Uint8Array(v*_);for(let A=0;A<=_;A++)for(let N=0;N<=v;N++){let O=A*(v+1)+N,B=p(N/v,A/_);R.set(B,O*3),w[O*2]=N/v,w[O*2+1]=A/_,T(N/v,A/_)&&C.push(...B)}for(let A=0;A<_;A++)for(let N=0;N<v;N++)for(let[O,B]of[[0,0],[1,0],[0,1],[1,1],[.5,.5]])if(T((N+O)/v,(A+B)/_)){E[A*v+N]=1;break}for(let A=0;A<_;A++)for(let N=0;N<v;N++)if(E[A*v+N]||N&&E[A*v+N-1]||N<v-1&&E[A*v+N+1]||A&&E[(A-1)*v+N]||A<_-1&&E[(A+1)*v+N]){let O=A*(v+1)+N;I.push(O,O+1,O+v+1,O+1,O+v+2,O+v+1)}if(C.length>60){let A=new Ae;A.setAttribute("position",new pe(R,3)),A.setAttribute("uv",new pe(w,2)),A.setIndex(I);let N=new jn(new Uint8Array(l_(S).buffer),y.width,y.height);N.magFilter=Pe,N.minFilter=yi,N.generateMipmaps=!0,N.anisotropy=8,N.needsUpdate=!0;let O=new Ie(A,new En({vertexShader:a_,fragmentShader:o_,side:Je,transparent:!0,uniforms:{uMap:{value:N},uGrid:{value:new $t(a,o)},uPx:{value:new $t(1.2/y.width,1.2/y.height)},uRim:{value:new X(...Gd)}}}));O.renderOrder=21,O.frustumCulled=!1,t.holder.add(O),t.refTex=N;let B=new Float32Array(l*3);for(let G=0;G<l;G++)B.set(p((G%a+.5)/a,((G/a|0)+.5)/o),G*3);let H=new Wt().fromArray(r.cam.c2w[c]).invert(),V=new X,U=[1e9,-1e9,1e9,-1e9,1e9,-1e9];for(let G=0;G<C.length;G+=3)V.fromArray(C,G).applyMatrix4(H),U[0]=Math.min(U[0],V.x),U[1]=Math.max(U[1],V.x),U[2]=Math.min(U[2],V.y),U[3]=Math.max(U[3],V.y),U[4]=Math.min(U[4],V.z),U[5]=Math.max(U[5],V.z);let Y=new X((U[0]+U[1])/2,(U[2]+U[3])/2,(U[4]+U[5])/2),$=Y.clone().normalize();Y.applyMatrix4(new Wt().fromArray(r.cam.c2w[c]));let tt=[];for(let G=0;G<C.length;G+=3*Math.max(1,C.length/3/260|0))tt.push(C[G],C[G+1],C[G+2]);t.ref={P:B},t.ref3={d0:$,shape:tt,c:Y,w:U[1]-U[0],h:U[3]-U[2],label:d,quad:h},t.eps=(U[1]-U[0])*.002;for(let G=0;G<l;G++)if(t.a[G]>.01&&t.m[G]>=0)for(let j=0;j<3;j++)t.e[G*3+j]=B[t.m[G]*3+j]}}}if(!t.ref){if(h&&!t.refPic)return;t.ref={P:new Float32Array(l*3).map((f,u)=>u%3===0?((u/3|0)%a+.5)/a:u%3===1?((u/3|0)/a|0)/o+.5/o:0)},t.eps=.002}t.moving=!0}function l_(i){let{width:t,height:e,data:n}=i,s=new Uint8ClampedArray(n),r=new Uint8Array(t*e);for(let a=0;a<t*e;a++)r[a]=n[a*4+3]>200?1:0;for(let a=0;a<6;a++){let o=[];for(let l=0;l<e;l++)for(let c=0;c<t;c++){let h=l*t+c;if(r[h])continue;let f=0,u=0,d=0,m=0;for(let[g,x]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,-1],[1,-1],[-1,1]]){let p=c+g,y=l+x;if(p<0||y<0||p>=t||y>=e)continue;let M=y*t+p;r[M]&&(f+=s[M*4],u+=s[M*4+1],d+=s[M*4+2],m++)}m&&o.push(h,f/m,u/m,d/m)}for(let l=0;l<o.length;l+=4){let c=o[l];s[c*4]=o[l+1],s[c*4+1]=o[l+2],s[c*4+2]=o[l+3],r[c]=1}}return s}function c_(i){let{s:t,stage:e}=i,n=t.ref3,s=t.box.getBoundingClientRect(),r=e.K,a=e.camera,o=e.dist*.3,l=(E,A,N,O)=>O.set((E-r.cx)/r.fx*N,-(A-r.cy)/r.fy*N,-N).applyMatrix4(a.matrixWorld),c=o*1.6,h=i.panel.getBoundingClientRect(),f=Math.min(h.right,t.cmp.getBoundingClientRect().left,s.left),u=innerWidth-f,d=f-u*.14-6,m=i.compact?h.top-10:0,g=i.compact?h.bottom+6:innerHeight;if(l(d,(m+g)/2,c,t.card.position),t.card.quaternion.setFromRotationMatrix(a.matrixWorld),t.card.scale.set((innerWidth+4-d)/r.fx*c,(g-m)/r.fy*c,1),t.card.visible=!0,!n)return;let[x,p]=t.V,y=e.out?t.M[0].fromArray(i.case.cam.c2w[i.data.ref]):a.matrixWorld,M=t.M[0].extractRotation(y),S=n.shape.length/3,T={},b=.86*s.width,v=.8*s.height;x.copy(n.d0).transformDirection(M),p.set(0,0,-1).transformDirection(M),t.Q.setFromUnitVectors(x,p);let _=t.M[1].copy(M).invert().multiply(t.M[2].makeRotationFromQuaternion(t.Q)),R=Math.min(b/n.w,v/n.h)*o/r.fx,w=R,I=s.left+s.width/2,C=s.top+s.height/2;for(let E=0;;E++){let A=(I-r.cx)/r.fx,N=-(C-r.cy)/r.fy;if(t.holder.matrix.copy(a.matrixWorld).multiply(t.M[3].set(w,0,-A*w,A*o,0,w,-N*w,N*o,0,0,w,-o,0,0,0,1)).multiply(_).multiply(t.M[2].makeTranslation(-n.c.x,-n.c.y,-n.c.z)),t.holder.matrixWorldNeedsUpdate=!0,t.holder.updateMatrixWorld(!0),E===2)break;let O=1e9,B=-1e9,H=1e9,V=-1e9;for(let Y=0;Y<S;Y++)e.project(Rh.fromArray(n.shape,Y*3).applyMatrix4(t.holder.matrixWorld),T),O=Math.min(O,T.x),B=Math.max(B,T.x),H=Math.min(H,T.y),V=Math.max(V,T.y);let U=Math.min(R/w,b/(B-O),v/(V-H));I+=(s.left+s.width/2-(O+B)/2)*U,C+=(s.top+s.height/2-(H+V)/2)*U,w*=U}}var Rh=new X;function h_(i,t,e,n,s){let{s:r,stage:a}=i;if(!r.ref3)return[s.left+t*s.width,s.top+e*s.height];let o=a.project(Rh.set(t,e,n).applyMatrix4(r.holder.matrixWorld));return[o.x,o.y]}function u_(i){let{s:t,stage:e,case:n}=i,s=i.frame,r=14,a=Math.ceil(innerWidth/r),o=Math.ceil(innerHeight/r),l=(t.zs?.length===a*o?t.zs:t.zs=new Float32Array(a*o)).fill(1e9),c=[0,0,0],h={},f=0,u=0;if(!n.geomReady(s))return 0;for(let d=1;d<n.H;d+=3)for(let m=1;m<n.W;m+=3){if(n.label[s*n.size+d*n.W+m]!==1)continue;let g=n.z(s,m,d);if(!g)continue;e.project(n.unproject(s,m,d,g,c),h);let x=h.x/r|0,p=h.y/r|0;h.z>0&&x>=0&&p>=0&&x<a&&p<o&&h.z<l[p*a+x]&&(l[p*a+x]=h.z)}for(let d=0;d<t.n;d++)if(t.ta[d]){c[0]=t.live.P[d*3],c[1]=t.live.P[d*3+1],c[2]=t.live.P[d*3+2],e.project(c,h);let m=h.x/r|0,g=h.y/r|0;f++,m>=0&&g>=0&&m<a&&g<o&&l[g*a+m]<.88*h.z&&u++}return f?u/f:0}function f_(i,t){let{s:e,stage:n,case:s,data:r}=i,a=s.N;if(!e.path){let g=new Array(a).fill(null),x=new Array(a).fill(0),p=new Array(a).fill(0),y=[];for(let b=0;b<a;b++){let v=r.frames[b]?.quad;if(!v)continue;let _=v.reduce((E,A)=>E+A[0],0)/4,R=v.reduce((E,A)=>E+A[1],0)/4,w=s.lift(b,_,R,[0,0,0],{label:2,r:6})||s.lift(b,_,R,[0,0,0],{label:4,r:6})||s.lift(b,_,R,[0,0,0],{r:6});if(!w)continue;g[b]=w;let I=s.cam.c2w[b],C=Math.abs((w[0]-I[12])*I[8]+(w[1]-I[13])*I[9]+(w[2]-I[14])*I[10]);p[b]=C,y.push(x[b]=Math.max(Math.hypot(v[1][0]-v[0][0],v[1][1]-v[0][1]),Math.hypot(v[3][0]-v[0][0],v[3][1]-v[0][1]))*s.W/s.width/s.cam.fx*C)}if(!y.length){e.path=[];return}y.sort((b,v)=>b-v),e.size=y[y.length*.5|0];let M=g.flatMap((b,v)=>b?[v]:[]),S=s.meta.cut||0,T=b=>b.sort((v,_)=>v-_)[b.length>>1];e.big=[],e.away=[],e.path=[];for(let b=0;b<a;b++){let v=M.filter(O=>O<S==b<S),_=v.length?v:M,R=_.slice().sort((O,B)=>Math.abs(O-b)-Math.abs(B-b)).slice(0,5),w=[0,1,2].map(O=>T(R.map(B=>g[B][O]))),I=T(R.map(O=>x[O])),C=[0,0,0],E=1e-9,A=I*1e-9,N=T(R.map(O=>p[O]))*1e-9;for(let O=0;O<3;O++)C[O]=w[O]*1e-9;for(let O of _){let B=(g[O][0]-w[0])**2+(g[O][1]-w[1])**2+(g[O][2]-w[2])**2,H=Math.exp(-((O-b)**2)/200-B/I**2-(Math.log(x[O]/I)/.5)**2);E+=H,A+=x[O]*H,N+=p[O]*H;for(let V=0;V<3;V++)C[V]+=g[O][V]*H}e.path.push(new X(...C.map(O=>O/E))),e.away.push(N/E),e.big.push(Math.max(e.size,.95*A/E))}}if(!e.path.length)return;if(n.shot&&(t<n.shot[0]||t>=n.shot[1])){e.out||(e.out=!0,Object.assign(n.goal,{yaw:-.12,pitch:.06,px:0,py:0}),Object.assign(n.pose,n.goal));return}if(e.out){e.out=!1;let g=n.defaultView;for(let x of["yaw","pitch","zoom","px","py"])g[x]!==void 0&&(n.goal[x]=g[x]);Object.assign(n.pose,n.goal),e.sized=null,e.viewKey=null,n.touched=!1}let o=e.path[t],l=`${n.home.z.toFixed(4)}|${n.area.w|0}|${n.area.h|0}`;e.base||(e.base=(n.baseTarget||n.target).clone());let c=n.area,h=n.rect,f=s.cam,u={fx:f.fx*h.w/s.W,fy:f.fy*h.h/s.H,cx:h.x+(f.cx+.5)*h.w/s.W,cy:h.y+(f.cy+.5)*h.h/s.H},d=n.home;l!==e.viewKey&&([e.close,e.ax,e.ay]=d_(i,u)),n.baseTarget=o.clone();let m=Math.max(e.big[t]*u.fx/(.32*Math.min(c.w,c.h*1.25)),e.close*e.away[t]);if(l===e.viewKey&&m!==e.sized){let g=m/e.sized;for(let x of["zoom","px","py"])n.goal[x]*=g,n.defaultView[x]*=g;e.sized=m,i.reducedMotion&&Object.assign(n.pose,n.goal)}if(l!==e.viewKey){let g=!e.viewKey;e.viewKey=l,e.sized=m;let x=m/d.z,p=Math.max(...e.away)*e.close/d.z;n.limit={...n.limit,zoom:[.3,Math.max(2.2,1.5*x,1.5*p)]};let y=Ne(((c.x+c.w*e.ax-u.cx)/u.fx*m-d.x*x)/n.unit,-.9,.9),M=Ne((-(c.y+c.h*e.ay-u.cy)/u.fy*m-d.y*x)/n.unit,-.9,.9);n.defaultView={...n.defaultView,zoom:x,px:y,py:M},(g||!n.touched)&&n.setView({yaw:-.36,pitch:.16,zoom:x,px:y,py:M,target:o.toArray()},g?1100:300)}else n.targetAnim?n.targetAnim.to.copy(o):n.target.copy(o)}function d_(i,t){let{s:e,stage:n,case:s,data:r}=i,a=Vd(s),o=r.frames.flatMap((M,S)=>M&&s.geomReady(S)?[S]:[]);if(!o.length)return[.7,.43,.54];let l=a!=null&&s.geomReady(a)?a:o[o.length>>1],c=new Wt().fromArray(s.cam.c2w[0]).invert(),h=e.path[l].clone().applyMatrix4(c),f=n.area,u=[],d=[0,0,0],m=n.cv||{yaw:-.36,pitch:.16},g=new Wt().makeRotationX(m.pitch).multiply(new Wt().makeRotationAxis(n.up.clone().transformDirection(c),m.yaw));for(let M=2;M<s.H;M+=6)for(let S=2;S<s.W;S+=6){if(s.label[l*s.size+M*s.W+S]!==1)continue;let T=s.z(l,S,M);T&&(s.unproject(l,S,M,T,d),u.push(new X(...d).applyMatrix4(c).sub(h).applyMatrix4(g)))}if(u.length<30)return[.6,.43,.54];let x=e.box.getBoundingClientRect().left||f.x+f.w,p=[.75,.43,.54],y=.1;for(let M=.45;M<.91;M+=.05)for(let[S,T]of i.compact?[[.5,.4],[.4,.44],[.6,.44],[.5,.5],[.36,.52],[.5,.3]]:[[.43,.54],[.5,.54],[.56,.56],[.5,.64],[.58,.66],[.36,.54],[.43,.42]]){let b=M*e.away[l],v=(f.x+f.w*S-t.cx)/t.fx,_=-(f.y+f.h*T-t.cy)/t.fy,R=0;for(let w of u){let I=b-w.z;if(I<.12*b)continue;let C=(w.x+v*b)/I*t.fx+t.cx,E=-(w.y+_*b)/I*t.fy+t.cy;C>f.x&&C<x&&E>f.y&&E<f.y+f.h&&R++}if(R/=u.length,R>=n_)return[M,S,T];R>y*1.15&&(y=R,p=[M,S,T])}return p}function p_(i,t,e,n){let s=Math.min(t.width,t.height)*.11;i.strokeStyle=e,i.lineWidth=n,i.lineJoin="miter",i.beginPath();for(let[r,a,o,l]of[[t.left,t.top,1,1],[t.right,t.top,-1,1],[t.right,t.bottom,-1,-1],[t.left,t.bottom,1,-1]])i.moveTo(r+o*s,a),i.lineTo(r,a),i.lineTo(r,a+l*s);i.stroke()}function m_(i,t){let{s:e,stage:n}=i,s=e.hover;if(!s||!e.live||n.dragging)return null;let r=(c,h,f,u)=>{let d=-1,m=u*u;for(let g of e.order){let x=(c[g*2]-h)**2+(c[g*2+1]-f)**2;x<m&&(m=x,d=g)}return d};if(s.crop){let c=Math.min(e.gh-1,s.crop[1]*e.gh|0)*e.gw+Math.min(e.gw-1,s.crop[0]*e.gw|0);return e.ta[c]?{i:c,set:[c]}:null}let[a,o]=s.css;if(a>t.left&&a<t.right&&o>t.top&&o<t.bottom){let c=r(e.pxe,a,o,t.width/e.gw*1.6);return c<0?null:{i:c,set:e.order.filter(h=>e.m[h]===e.m[c])}}let l=r(e.pxs,a,o,16);return l<0?null:{i:l,set:[l]}}function Hd(i,t){i.beginPath(),t.forEach(([e,n],s)=>s?i.lineTo(e,n):i.moveTo(e,n)),i.closePath()}function g_(i,t,e,n,s,r){let{s:a,stage:o,case:l,data:c}=t,{gw:h,gh:f}=a,u=a.crops.get(t.frame),d=a.m[e];if(!u||!a.refPic)return;let m=a.v[e],g=Zs(m,1),x=Bd(o,l,t.frame,a.quad,h,f,a.live.P.subarray(e*3,e*3+3),e);i.lineJoin="round";for(let[E,A]of[[q.paper,5],[g,2.5]])Hd(i,x),i.strokeStyle=E,i.lineWidth=A,i.stroke();if(a.ref3){let E=Bd(o,l,c.ref,a.ref3.quad,h,f,a.ref.P.subarray(d*3,d*3+3),d,A=>Rh.set(...A).applyMatrix4(a.holder.matrixWorld));for(let[A,N]of[[q.paper,5],[q.source,2.5]])Hd(i,E),i.strokeStyle=A,i.lineWidth=N,i.stroke()}let p=a.pxs,y=a.pxe,M=t.compact?38:Ne(innerWidth/15,60,150),S=p[e*2],T=y[e*2],b=a.order.reduce((E,A)=>Math.max(E,p[A*2]),0),v=t.compact?innerWidth-8:n.left-16,_=Ne(t.compact?(S+T)/2+M+6:Math.max((b+v)/2,b+M+12),o.area.x+M+6,v-M),R=.5;for(let E=0,A=.25;E<7;E++,A/=2){let N=1-R,O=N*N*N*S+3*N*N*R*Js(S,T,.46)+3*N*R*R*Js(S,T,.54)+R*R*R*T;R+=O<_?A:-A}t.compact&&(R=.5);let w=Ne(Js(p[e*2+1],y[e*2+1],R*R*(3-2*R)),o.area.y+M,o.area.y+o.area.h-M),I=3.4,C=(E,A,N,O)=>{let B=E.width/h,H=E.height/f,V=(A%h+.5)*B,U=((A/h|0)+.5)*H,Y=Math.max(B,H)*I;i.fillStyle=q.paper,i.fillRect(N,w-M/2,M,M),i.save(),i.beginPath(),i.rect(N,w-M/2,M,M),i.clip(),i.imageSmoothingQuality="high",i.drawImage(E,V-Y,U-Y,2*Y,2*Y,N,w-M/2,M,M),i.restore(),i.strokeStyle=O,i.lineWidth=2.5,i.strokeRect(N,w-M/2,M,M);let $=M/(2*I),tt=$*H/Math.max(B,H),G=N+M/2-$/2,j=w-tt/2;for(let[ht,Et]of[[q.paper,3.5],[O,1.75]])i.strokeStyle=ht,i.lineWidth=Et,i.strokeRect(G,j,$,tt)};i.fillStyle=q.paper,i.fillRect(_-M-5,w-M/2-5,2*M+10,M+10),C(u,e,_-M-1,g),C(a.refPic,d,_+1,q.source)}function x_(i){let e=Math.max(8,Math.round(96*i.height/i.width)),n=new OffscreenCanvas(96,e),s=n.getContext("2d");s.drawImage(i,0,0,96,e);let r=s.getImageData(0,0,96,e).data,a=(c,h)=>c>=0&&h>=0&&c<96&&h<e&&r[(h*96+c)*4+3]>127,o=(c,h)=>c>=0&&h>=0&&c<96&&h<e?r[(h*96+c)*4+3]/255:0,l=[];if(a(0,0)&&a(95,0)&&a(0,e-1)&&a(95,e-1)&&a(48,0))return null;for(let c=-1;c<e;c++)for(let h=-1;h<96;h++){let f=[o(h,c),o(h+1,c),o(h+1,c+1),o(h,c+1)],u=[[h,c],[h+1,c],[h+1,c+1],[h,c+1]],d=[];for(let m=0;m<4;m++){let g=f[m],x=f[(m+1)%4];if(g>.5!=x>.5){let p=(.5-g)/(x-g),y=u[m],M=u[(m+1)%4];d.push([(Js(y[0],M[0],p)+.5)/96,(Js(y[1],M[1],p)+.5)/e])}}for(let m=0;m+1<d.length;m+=2)l.push([d[m],d[m+1]])}return l}function v_(i,t){let{s:e,data:n}=i,{gw:s,gh:r,cv:a}=e,o=e.cmp.clientWidth,l=e.cmp.clientHeight,c=Math.min(devicePixelRatio||1,2),h=`${i.frame}|${e.split.toFixed(3)}|${t?.i??""}|${o}|${!!e.crops.get(i.frame)}`;if(e.key===h)return;e.key=h,(a.width!==Math.round(o*c)||a.height!==Math.round(l*c))&&(a.width=Math.round(o*c),a.height=Math.round(l*c));let f=a.getContext("2d"),u=e.split*o,d=n.frames[i.frame]&&e.crops.get(i.frame);if(f.setTransform(c,0,0,c,0,0),f.clearRect(0,0,o,l),f.imageSmoothingQuality="high",d){let p=e.tmp||=new OffscreenCanvas(1,1);(p.width!==a.width||p.height!==a.height)&&(p.width=a.width,p.height=a.height);let y=p.getContext("2d"),M=p.width,S=p.height;y.globalCompositeOperation="source-over",y.clearRect(0,0,M,S),y.drawImage(d,0,0,M,S),y.globalCompositeOperation="source-atop";for(let T=0;T<e.n;T++)if(e.a[T]>.01){let b=Math.round(T%s*M/s),v=Math.round((T/s|0)*S/r),_=Math.round((T%s+1)*M/s),R=Math.round(((T/s|0)+1)*S/r),w=e.v[T];y.globalAlpha=Ne((w-.06)*1.5,0,.82),y.fillStyle=Qe(w),y.fillRect(b,v,_-b,R-v)}y.globalAlpha=.3,y.fillStyle="#fff";for(let T=1;T<s;T++)y.fillRect(Math.round(T*M/s),0,1,S);for(let T=1;T<r;T++)y.fillRect(0,Math.round(T*S/r),M,1);y.globalAlpha=1,f.save(),f.beginPath(),f.rect(u,0,o-u,l),f.clip(),f.drawImage(p,0,0,o,l),f.restore()}if(e.refPic&&(f.save(),f.beginPath(),f.rect(0,0,u,l),f.clip(),f.drawImage(e.refPic,0,0,o,l),f.restore()),e.outline){f.strokeStyle=q.source,f.lineWidth=1.75,f.lineCap="round",f.beginPath();for(let[p,y]of e.outline)f.moveTo(p[0]*o,p[1]*l),f.lineTo(y[0]*o,y[1]*l);f.stroke()}if(f.font=Be(i.compact?12:Ne(innerWidth/100,14,22),"italic"),f.textAlign="right",f.fillStyle=q.ink,d&&e.split<.86&&(f.strokeStyle=ge(q.paper,.85),f.lineWidth=5,f.lineJoin="round",f.strokeText("now",o-9,l-9),f.fillText("now",o-9,l-9)),t&&d){let p=t.i;f.strokeStyle=q.ink,f.lineWidth=2,f.strokeRect(p%s*o/s,(p/s|0)*l/r,o/s,l/r)}f.fillStyle=q.source,f.fillRect(u-1,0,2,l);let m=l/2,g=i.compact?9:13;f.beginPath(),f.arc(Ne(u,g,o-g),m,g,0,7),f.fillStyle=q.paper,f.fill(),f.strokeStyle=q.source,f.lineWidth=2,f.stroke();let x=Ne(u,g,o-g);f.beginPath();for(let p of[-1,1])f.moveTo(x+p*g*.28,m-g*.32),f.lineTo(x+p*g*.62,m),f.lineTo(x+p*g*.28,m+g*.32);f.stroke(),e.cmp.setAttribute("aria-valuenow",Math.round(e.split*100))}var us=class{constructor(t){this.a=new Uint16Array(t).fill(16384),this.b=new Uint16Array(t).fill(16384),this.write=!1,this.buf=null,this.at=this.range=this.code=0}start(t,e=0){this.buf=t,this.at=e+4,this.range=1073741823,this.code=t[e]<<22|t[e+1]<<14|t[e+2]<<6|t[e+3]>>2,this.left=t[e+3]&3}bit(t){let e=this.a,n=this.b,s=e[t],r=n[t],a=this.range,o=(a>>>14)*(s+r>>>2),l=this.code,c=0;for(l<o?(a=o,e[t]=s+(32752-s>>4),n[t]=r+(32752-r>>7),c=1):(l-=o,a-=o,e[t]=s-(s-16>>4),n[t]=r-(r-16>>7));a<4194304;){let h=this.buf[this.at++]|0;a<<=8,l=l<<8|this.left<<6|h>>2,this.left=h&3}return this.range=a,this.code=l,c}},fn=44;function ci(i,t,e){if(i.bit(t,e===0?1:0))return 0;let n=i.bit(t+1,e<0?1:0),s=e<0?-e:e,r=0;if(i.write){let o=31-Math.clz32(s);for(;r<o;)i.bit(t+2+r,1),r++;i.bit(t+2+r,0);for(let l=r-1;l>=0;l--)i.bit(l===r-1?t+22+r:l===r-2?t+40+(s>>r-1&1):t+42,s>>l&1);return e}for(;i.bit(t+2+r);)r++;let a=1;for(let o=r-1;o>=0;o--)a=a<<1|i.bit(o===r-1?t+22+r:o===r-2?t+40+(a&1):t+42);return n?-a:a}var Yd=(i,t,e)=>{let n=i<t?i:t,s=i<t?t:i;return e>=s?n:e<=n?s:i+t-e},Vi=24,y_=0,Zd=400,Ch=800,__=2400,$d=6e3,Lh=12e3;function Ih(i,t,e,n,s,r,a,o,l){let c=Math.ceil(e/8),h=new Uint8Array(c);for(let f=0;f<n;f+=8)for(let u=0,d=0,m=1;u<e;u+=8,d++){let g=Math.min(n,f+8),x=Math.min(e,u+8),p=1;if(i.write&&a){for(let y=f;y<g&&p;y++)for(let M=u;M<x;M++)if(s[r+y*e+M]!==a[o+y*e+M]){p=0;break}}if(a&&(p=i.bit(t+m*2+(f?h[d]:1),p),m=h[d]=p,p)){if(!i.write)for(let y=f;y<g;y++)for(let M=u,S=y*e+u;M<x;M++,S++)s[r+S]=a[o+S];continue}for(let y=f;y<g;y++)for(let M=u,S=y*e+u;M<x;M++,S++){let T=r+S,b=M?s[T-1]:0,v=y?s[T-e]:0,_=y&&(M+1<x||y===f)&&M+1<e?s[T-e+1]:v,R=a?a[o+S]:b,w=l?l[S]:R,I=s[T],C=t+8+((w===b?1:0)|(w===v?2:0)|(w===_?4:0)|(w===R?8:0)|(b===v?16:0)|(a&&M+1<e&&a[o+S+1]===R?32:0));if(i.bit(C,I===w?1:0)){s[T]=w;continue}if(b!==w&&i.bit(t+80+(b===v?1:0)+(b===R?2:0),I===b?1:0)){s[T]=b;continue}if(v!==w&&v!==b&&i.bit(t+84+(v===R?1:0),I===v?1:0)){s[T]=v;continue}let E=1;for(let A=2;A>=0;A--)E=E<<1|i.bit(t+88+E,I>>A&1);s[T]=E&7}}}var jr=class{constructor(t,e){Object.assign(this,{c:t,...e});let n=this.W*this.H;this.cls=[new Uint8Array(n),new Uint8Array(n)],this.d=[new Uint8Array(n),new Uint8Array(n)],this.lab=[new Uint8Array(n),new Uint8Array(n)],this.z=[new Int32Array(n),new Int32Array(n)],this.e=new Uint16Array(n*2),this.need=new Uint8Array(n),this.row=new Uint8Array(n+2*this.W),this.f=0}frame(t){let{c:e,W:n,H:s,f:r}=this,a=n*s,o=r&1,l=o^1,c=this.cls[o],h=this.d[o],f=this.lab[o],u=this.z[o],d=r?this.cls[l]:null,m=this.need;if(this.now=o,t)for(let p=0;p<a;p++)c[p]=t.fg[p*2],h[p]=Math.min(Vi,Math.round((t.fg[p*2+1]&127)/2))|t.fg[p*2+1]&128,f[p]=t.label[p],u[p]=t.depth[p]?Math.round((t.depth[p]-1)/this.step)+1:0;Ih(e,y_,n,s,c,0,d,0,null),Ih(e,Zd,n,s,f,0,r?this.lab[l]:null,0,null),this.#t(c,h,r?this.d[l]:null,d);let g=this.row;g.fill(0);for(let p=0;p<s;p++)for(let y=0,M=p*n,S=0;y<n+2;y++,M++)if(y<n&&c[M]?S=5:S&&S--,y>1){let T=M-2;g[T]=S?1:0}for(let p=0;p<a;p++)m[p]=g[p]||p>=n&&g[p-n]||p>=2*n&&g[p-2*n]||g[p+n]||g[p+2*n]||f[p]&&f[p]!==3&&f[p]<5?1:0;if(e.bit(Ch-1,t?.extra?1:0))for(let p=0;p<a;p++)m[p]||(m[p]=e.bit(Ch-10+(p&&m[p-1]?1:0)+(p>=n&&m[p-n]?2:0)+(p>5&&m[p-6]?4:0),t?t.extra[p]:0));this.depth(u,r?this.z[l]:null,m),this.f++}#t(t,e,n,s){let{c:r,W:a,H:o}=this,l=Math.ceil(a/8),c=new Uint8Array(l),h=Ch;for(let f=0;f<o;f+=8)for(let u=0,d=0,m=0;u<a;u+=8,d++){let g=Math.min(o,f+8),x=Math.min(a,u+8),p=1;if(r.write){for(let y=f;y<g&&p;y++)for(let M=u;M<x;M++)if(e[y*a+M]!==Vi){p=0;break}}if(p=r.bit(h+m*2+(f?c[d]:0),p),m=c[d]=p,p){if(!r.write)for(let y=f;y<g;y++)e.fill(Vi,y*a+u,y*a+x);continue}for(let y=f;y<g;y++)for(let M=u,S=y*a+u;M<x;M++,S++){let T=t[S],b=B=>{let H=e[B]&127;return t[B]===T?H:-H},v=M?b(S-1):Vi,_=y?b(S-a):Vi,R=M&&y?b(S-a-1):_,w=e[S],I=n?s[S]===T?n[S]&127:-(n[S]&127):0,C=Yd(v,_,R);n&&Math.abs(I-v)+Math.abs(I-_)<5&&(C=C+I+1>>1),C>Vi&&(C=Vi),C<0&&(C=0);let E=Math.min(5,Math.abs(v-R)+Math.abs(_-R)>>1),A=h+10+fn*((C===Vi?0:C>18?1:C<3?2:3)*6+E),N=C+ci(r,A,(w&127)-C),O=r.bit(h+1100+(M&&e[S-1]>>7?1:0)+(y&&e[S-a]>>7?2:0)+(n&&n[S]>>7?4:0)+(N<12?8:0)+(y&&M+1<x&&e[S-a+1]>>7?16:0),w>>7);e[S]=N|O<<7}}}depth(t,e,n){let{c:s,W:r,H:a,e:o}=this,l=__;o.fill(0);for(let c=0,h=0;c<a;c++)for(let f=0;f<r;f++,h++){if(!n[h]){t[h]=0;continue}let u=t[h],d=f?t[h-1]:0,m=c?t[h-r]:0,g=f&&c?t[h-r-1]:0,x=c&&f+1<r?t[h-r+1]:0,p=e?e[h]:0;if(!s.bit($d+(d?1:0)+(m?2:0)+(p?4:0),u?1:0)){t[h]=0;continue}if(!(d||m||x||p)){t[h]=1+ci(s,$d+20,u-1),o[h*2]=o[h*2+1]=8;continue}let M=f?o[h*2-2]:0,S=c?o[(h-r)*2]:0,T=f?o[h*2-1]:0,b=c?o[(h-r)*2+1]:0,v;d&&m?v=g?Yd(d,m,g):d+m>>1:v=d||m||x||p;let _=p,R=0;if(p&&e){let B=0,H=0;d&&e[h-1]&&(B+=d-e[h-1],H++),m&&e[h-r]&&(B+=m-e[h-r],H++),H&&(_=B>40*H||B<-40*H?p:p+(H===2?B*89+128>>8:B*179+128>>8))}let w=M+S+1,I=T+b+1,C=v;if(p){let B=I*I,H=w*w;C=(v*B+_*H)/(B+H)+.5|0}C<1&&(C=1);let E=p?Math.min(w,I)+(Math.abs(v-_)>>1):w+2,A=E<2?0:E<3?1:E<4?2:E<6?3:E<9?4:E<14?5:E<24?6:E<48?7:8,N=d&&m&&g?Math.min(3,Math.abs(d-g)+Math.abs(m-g)>>1):4,O=C+ci(s,l+fn*(A*5+N),u-C);t[h]=O,o[h*2]=Math.min(200,Math.abs(O-v)),o[h*2+1]=p?Math.min(200,Math.abs(O-_)):40}}},Sl=i=>{let t=new DataView(i.buffer,i.byteOffset).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(i.subarray(4,4+t))),4+t]},Jd=(i,t)=>i?Math.min(4095,(i-1)*t+1):0;function Kd(i,t,e,n){let{n:s,m:r,q:a,T:o}=t.links[e],l=t.N,c=0,h=new Int32Array((s+l*s+r)*3),f=h;if(n)for(let p=0;p<h.length;p++)h[p]=Math.round(n.f[p]/a);let u=n?n.rgb:new Uint8Array(r*3);for(let p=0;p<s*3;p++)f[p]=(p>2?f[p-3]:0)+ci(i,c+p%3*fn,f[p]-(p>2?f[p-3]:0));let d=new Float64Array(s*3),m=new Uint8Array(s*3),g=p=>(p=p<0?-p:p,p<1?0:p<2?1:p<4?2:p<8?3:p<16?4:p<40?5:p<120?6:7);for(let p=0;p<l;p++){let y=o[p];for(let M=0,S=(s+p*s)*3;M<s;M++)for(let T=0;T<3;T++,S++){let b=y?Math.round(y[T*4]*f[M*3]+y[T*4+1]*f[M*3+1]+y[T*4+2]*f[M*3+2]+y[T*4+3]/a):0,v=y&&p&&o[p-1]?b+d[M*3+T]:p?f[S-s*3]:b,_=M*3+T,R=M?m[_-3]:3,w=c+fn*(3+Math.min(7,m[_])*8+R),I=ci(i,w,f[S]-v);f[S]=v+I,m[_]=g(I),d[_]=f[S]-b}}for(let p=0,y=(s+l*s)*3;p<r*3;p++,y++){let M=p>2?f[y-3]:0;f[y]=M+ci(i,c+fn*(70+p%3),f[y]-M)}for(let p=0;p<r;p++)for(let y=0;y<3;y++){let M=p*3+y,S=(p?u[M-3]:128)+(y?u[M-1]-(p?u[M-4]:128):0);u[M]=S+ci(i,c+fn*(74+y),u[M]-S)}if(n)return null;let x=new Float32Array(h.length);for(let p=0;p<x.length;p++)x[p]=h[p]*a;return{f:x,rgb:u}}var jd=fn*80,Ph=i=>(i=i<0?-i:i,i<1?0:i<3?1:i<7?2:i<15?3:i<40?4:i<120?5:i<500?6:7),Qd=fn*150+100,tp=Qd*3,bl=class{constructor(t){this.c=t,this.last={}}frame(t,e){let n={};return"ABC".split("").forEach((s,r)=>{let[a,o]=t.n[s];n[s]=a?this.#t(s,r*Qd,a,o,e?.[s]):null}),n}#t(t,e,n,s,r){let a=this.c,o=this.last[t],l=t==="C"?1:6,c=e+fn*150,h=new Int32Array(n*3),f=new Int16Array(n*l),u=new Uint16Array(s*3),d=new Uint8Array(n),m=null;if(!!o&&o.v===n&&o.t===s&&a.bit(c,r&&r.idx.every((x,p)=>x===o.src[p])?1:0)){u.set(o.idx),d.set(o.pick),m=o.map;let x=[0,0,0],p=[0,0,0];for(let y=0;y<n;y++){for(let M=0;M<3;M++){let S=o.P[y*3+M]+p[M],T=ci(a,e+fn*(M*8+x[M]),r?r.pos[m[y]*3+M]-S:0);h[y*3+M]=S+T,p[M]=Math.round(p[M]+T*.5),x[M]=Ph(T)}this.#n(e+fn*24,f,y,l,o.A,y,y,r&&m,r)}}else{let x=new Int32Array(n).fill(-1),p=new Int32Array(s*3),y=new Uint16Array(s*3),M=new Uint16Array(s*3),S=0,T=0,b=0,v=0,_=[0,0,0],R=(U,Y,$)=>{y[S]=Y,M[S]=$,p[S]=x[U],x[U]=S++},w=(U,Y)=>{for(let $=x[U];$>=0;$=p[$])if(y[$]===Y)return M[$];return-1},I=null,C=null,E=null;if(r){m=new Uint16Array(n),C=new Int32Array(n).fill(-1),E=new Uint8Array(s),I=new Map;for(let U=0;U<s;U++)for(let Y=0;Y<3;Y++){let $=r.idx[U*3+Y]*n+r.idx[U*3+(Y+1)%3];I.has($)||I.set($,U*3+Y)}}let A=32-Math.clz32(n),N=(U,Y,$,tt)=>{let G=T++;r&&(m[G]=U,C[U]=G),l>1&&(d[G]=a.bit(c+72,r&&U%5===0?1:0));for(let j=0;j<3;j++){let ht=Y?Y[j]:G?h[(G-1)*3+j]:0,Et=ci(a,e+fn*(Y?60+j*8+_[j]:84+j),r?r.pos[U*3+j]-ht:0);h[G*3+j]=ht+Et,Y&&(_[j]=Ph(Et))}return this.#n(e+fn*90,f,G,l,f,$,tt,m,r),G},O=U=>{let Y=0;for(let $=A-1;$>=0;$--)Y=Y<<1|a.bit(c+60,r?C[U]>>$&1:0);return Y},B=(U,Y,$)=>{u[b*3]=U,u[b*3+1]=Y,u[b*3+2]=$,b++,R(U,Y,$),R(Y,$,U),R($,U,Y)},H=[],V=0;for(;b<s;){if(!H.length){let k=0;if(r){for(;E[V];)V++;k=V,E[k]=1}let at=[];for(let dt=0;dt<3;dt++){let Mt=r?r.idx[k*3+dt]:0;at.push(a.bit(c+1,r&&C[Mt]<0?1:0)?N(Mt,null,Math.max(0,T-1),Math.max(0,T-1)):O(Mt))}B(...at),H.push(at[2],at[0],at[1],at[1],at[2],at[0],at[0],at[1],at[2]);continue}let U=H.pop(),Y=H.pop(),$=H.pop(),[tt,G]=[$,Y];if(w(G,tt)>=0)continue;let j=-1;if(r){let k=I.get(m[G]*n+m[tt]);if(k!==void 0&&!E[k/3|0]){E[k/3|0]=1;let at=k/3|0;j=r.idx[at*3+(k+2)%3]}}if(a.bit(c+2,r&&j<0?1:0))continue;let ht=U,Et=U;for(let k=0;k<24;k++){let at=w(tt,ht);if(at<0)break;ht=at}for(let k=0;k<24;k++){let at=w(Et,G);if(at<0)break;Et=at}let xt,Yt=c+4+v*2+(ht===Et?1:0),ye=r?C[j]:0;a.bit(Yt,ye<0?1:0)?(xt=N(j,[0,1,2].map(k=>h[tt*3+k]+h[G*3+k]-h[U*3+k]),tt,G),v=v*4%16):a.bit(Yt+32,ye===ht?1:0)?(xt=ht,v=v*4%16+1):Et!==ht&&a.bit(c+70,ye===Et?1:0)?(xt=Et,v=v*4%16+2):(xt=O(j),v=v*4%16+3),B(G,tt,xt),H.push(xt,G,tt,tt,xt,G)}}return this.last[t]={v:n,t:s,idx:u,pick:d,P:h,A:f,map:m,src:r?.idx},{v:n,pos:h,at:f,idx:u,pick:d,map:m}}#n(t,e,n,s,r,a,o,l,c){let h=r===e;for(let f=0;f<s;f++){let u=h&&!n?0:r[a*s+f]+r[o*s+f]>>1,d=h||!n?0:Math.min(3,Ph(e[(n-1)*s+f]-r[(n-1)*s+f]));e[n*s+f]=u+ci(this.c,t+fn*(f*4+d),c?c.at[l[n]*s+f]-u:0)}}};function ep(i,t,e,n){let s=new jr(i,{W:t,H:e}),r=t*e,a=new Uint8Array(r).fill(1),o=[0,1].map(f=>n?Int32Array.from(n.q.subarray(f*r,f*r+r)):new Int32Array(r)),l=[0,3,6].map(f=>n?n.bits.map(u=>u>>f&7):new Uint8Array(r));if(s.depth(o[0],null,a),s.e.fill(0),s.depth(o[1],o[0],a),l.forEach((f,u)=>Ih(i,Zd*(u&1)+(u>>1)*200,t,e,f,0,null,0,null)),n)return null;let c=new Uint8Array(5*r),h=new Uint16Array(c.buffer,0,2*r);h.set(o[0]),h.set(o[1],r);for(let f=0;f<r;f++)c[4*r+f]=l[0][f]|l[1][f]<<3|l[2][f]<<6;return c}var M_={geo(i){let t=new jr(new us(Lh),i),e=i.W*i.H;return(n,s)=>{t.c.start(n,s),t.frame(null);let r=t.cls[t.now],a=t.d[t.now],o=t.z[t.now],l=new Uint8Array(e*2),c=new Uint16Array(e);for(let h=0;h<e;h++){let f=a[h];l[h*2]=r[h],l[h*2+1]=(f&127)<<1|f&128,o[h]&&(c[h]=Jd(o[h],i.step))}return{fg:l,depth:c,label:t.lab[t.now].slice()}}},plate(i){let t=new us(Lh);return(e,n)=>(t.start(e,n),{bytes:ep(t,i.W,i.H,null)})},links(i,t){let e=new us(jd);return i.links.forEach((n,s)=>{n.T=t.T[s]}),(n,s,r)=>(e.start(n,s),Kd(e,i,r,null))},solid(i,t){let e=new bl(new us(tp));return(n,s,r)=>{e.c.start(n,s);let a=t.mesh[r],o=e.frame(a,null),l={};for(let c of"ABC"){let h=o[c];if(!h)continue;let f=h.v,u={v:f,pos:new Float32Array(f*3),sd:new Int8Array(f),idx:h.idx.slice()},d=a.s/8191,m=c==="C"?1:6;m>1&&(u.pick=h.pick.slice(),u.rgb=new Uint8Array(f*3),u.vis=new Uint8Array(f),u.fade=new Uint8Array(f));for(let g=0;g<f;g++)if(u.pos[g*3]=a.o[0]+h.pos[g*3]*d,u.pos[g*3+1]=-(a.o[1]+h.pos[g*3+1]*d),u.pos[g*3+2]=-(a.o[2]+h.pos[g*3+2]*d),u.sd[g]=h.at[g*m],m>1){for(let x=0;x<3;x++)u.rgb[g*3+x]=Math.min(255,h.at[g*6+1+x]*4);u.vis[g]=h.at[g*6+4],u.fade[g]=h.at[g*6+5]}l[c]=u}return l}}},np=i=>{let t=[];for(let e of Object.values(i))ArrayBuffer.isView(e)?t.push(e.buffer):e&&typeof e=="object"&&t.push(...np(e));return t};function wl(i){let t=new Map,e=()=>new Promise(s=>setTimeout(s));async function n(s){if(s.busy)return;s.busy=!0;let r=performance.now();try{for(;;){if(t.get(s.id)!==s)return;let a=s.n-s.at,o=a>=4?s.b[s.at]|s.b[s.at+1]<<8|s.b[s.at+2]<<16|s.b[s.at+3]<<24:1/0;if(a<4+o)break;if(!s.make){let[c,h]=Sl(s.b.subarray(s.at));s.make=M_[s.kind](c,s.opt),s.at+=h,i({id:s.id,head:c});continue}let l=s.make(s.b,s.at+4,s.i);s.at+=4+o,i({id:s.id,i:s.i++,part:l},np(l)),performance.now()-r>24&&(await e(),r=performance.now())}s.end&&(t.delete(s.id),i(s.at===s.n&&s.make?{id:s.id,done:s.i}:{id:s.id,error:"cut short"}))}catch(a){t.delete(s.id),i({id:s.id,error:String(a)})}finally{s.busy=!1}}return s=>{if(s.kind){t.set(s.id,{id:s.id,kind:s.kind,opt:s.opt,b:new Uint8Array(s.size||1<<18),n:0,at:0,i:0});return}let r=t.get(s.id);if(r){if(s.stop){t.delete(s.id);return}if(s.data){let a=new Uint8Array(s.data);if(r.n+a.length>r.b.length){let o=new Uint8Array(Math.max(r.b.length*2,r.n+a.length));o.set(r.b.subarray(0,r.n)),r.b=o}r.b.set(a,r.n),r.n+=a.length}s.end&&(r.end=!0),n(r)}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let i=wl((t,e)=>self.postMessage(t,e||[]));self.onmessage=t=>i(t.data)}var ip=[1500,3e3,6e3,12e3,2e4],b_=(i,t)=>new Promise((e,n)=>{let s=performance.now(),r=setInterval(()=>{let a=performance.now(),o=a-s<900&&document.visibilityState!=="hidden";s=a,t()?clearInterval(r):o&&--i<=0&&(clearInterval(r),n(new Error("decoder stands still")))},500)}),Tl=class extends qs{constructor(t,e,n){super(t,e,n),this.first=n.first||0,this.head=null,this.data=[],this.queue=[],this.wait=new Map,this.ask=new Map,this.flat=typeof VideoDecoder>"u",this.look=this.keep>=e?e:Math.max(16,this.keep*.72-16|0)}start(){return this.going||=this.flat?Promise.resolve():this.#t().catch(t=>{t.name!=="AbortError"&&!this.dead&&this.#i(t)})}async#t(){for(let t=0;;t++)try{return await this.#n()}catch(e){if(e.name==="AbortError"||this.dead||e.final||t>=ip.length)throw e;if(await hl(ip[t],this.signal),this.dead)return}}async#n(){let t=await Rn(this.base+"video.bin",{signal:this.signal}),e=l=>Object.assign(new Error(l),{final:!0});if(t.status>=400&&t.status<500)throw e(`${t.status} video.bin`);if(!t.ok)throw new Error(`${t.status} video.bin`);let n=t.body.getReader(),s=new Uint8Array(+t.headers.get("content-length")||1<<20),r=0,a=0,o=0;for(;;){let{done:l,value:c}=await n.read();if(this.dead)return;if(c){if(r+c.length>s.length){let h=new Uint8Array(Math.max(s.length*2,r+c.length));h.set(s.subarray(0,r)),s=h}s.set(c,r),r+=c.length}if(!a&&r>4){let h=new DataView(s.buffer).getUint32(0,!0);if(r>=4+h){let[f,u]=Sl(s);if(!this.head){let d=this.config={codec:f.codec,codedWidth:f.w,codedHeight:f.h,description:Uint8Array.from(atob(f.desc),m=>m.charCodeAt(0)),optimizeForLatency:!0};if(!(await VideoDecoder.isConfigSupported(d)).supported)throw e("codec");this.head=f}a=u}}for(;a&&o<this.head.gops.length&&r>=a+4;){let h=new DataView(s.buffer).getUint32(a,!0);if(r<a+4+h)break;if(!this.data[o]){this.data[o]=s.slice(a+4,a+4+h);for(let f of this.head.gops[o].f)this.blobs[f]||=!0}o++,a+=4+h,this.pump(),this.#e()}if(l)break}if(!a||o<this.head.gops.length)throw new Error("video.bin cut short")}#i(t){if(this.flat||this.dead)return;this.flat=!0,console.warn("video.bin: "+(t?.message||t)+", using single pictures");try{this.dec?.close()}catch{}for(let s=0;s<this.N;s++)this.blobs[s]===!0&&(this.blobs[s]=void 0);let e=this.wait,n=this.ask;this.wait=new Map,this.ask=new Map,this.queue=[];for(let s of e.keys())this.busy.delete(s);for(let[s,r]of e)super.ensure(s).then(r.ok,r.no);for(let[s,r]of n)for(let a of r)super.decode(s).then(a.ok,a.no);this.pump()}ensure(t){let e=this.bmp.get(t);if(e)return Promise.resolve(e);if(this.flat||t===this.first&&!this.data[t>>4])return super.ensure(t);let n=this.busy.get(t);if(!n){let s={};n=new Promise((r,a)=>{s.ok=r,s.no=a}),n.catch(()=>{}),this.wait.set(t,s),this.busy.set(t,n),this.start(),this.#s(t>>4,!0),this.data[t>>4]||setTimeout(()=>this.#r(t),150)}return n}#r(t){this.dead||this.flat||this.focus!==t||this.data[t>>4]||!this.wait.has(t)||this.blob(t).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(e=>this.#l(t,e)).catch(()=>{})}decode(t){let e=this.bmp.get(t);return e?createImageBitmap(e):this.flat?super.decode(t):(this.start(),new Promise((n,s)=>{this.ask.has(t)||this.ask.set(t,[]),this.ask.get(t).push({ok:n,no:s}),this.#s(t>>4,!1)}))}#s(t,e){if(this.queue.includes(t)){if(!e)return;this.queue.splice(this.queue.indexOf(t),1)}e?this.queue.unshift(t):this.queue.push(t),this.#e()}async#e(){if(this.running||this.flat||this.dead||!this.head)return;let t=this.queue.findIndex(a=>this.data[a]);if(t<0)return;let e=this.queue.splice(t,1)[0],{f:n,s}=this.head.gops[e];this.running=!0,this.at=e;let r=!1;try{await Promise.race([this.#a(e,n,s),b_(this.worked&&this.bad!==e?12:6,()=>r||this.dead)]);for(let a of n)if(!this.bmp.has(a)&&(this.wait.has(a)||this.ask.has(a)))throw new Error("frame "+a+" missing")}catch(a){if(r=!0,this.running=!1,this.dead)return;if(this.bad===e){this.#i(a);return}this.bad=e;try{this.dec?.close()}catch{}this.dec=null,this.queue.unshift(e),this.#e();return}r=!0,this.worked=!0,this.bad=-1,this.running=!1,this.#e(),this.pump()}async#a(t,e,n){let s=[],r=null;(!this.dec||this.dec.state!=="configured")&&(this.dec=new VideoDecoder({output:o=>this.out(o),error:o=>this.err(o)}),this.dec.configure(this.config)),this.out=o=>{let l=Math.round(o.timestamp/1e3);s.push(this.#o(o).then(c=>this.#l(l,c)))},this.err=o=>{r=o};let a=0;if(e.forEach((o,l)=>{this.dec.decode(new EncodedVideoChunk({type:l?"delta":"key",timestamp:o*1e3,duration:1e3,data:this.data[t].subarray(a,a+=n[l])}))}),await this.dec.flush(),await Promise.all(s),r)throw r}async#o(t){try{if(!this.viaCanvas)return await createImageBitmap(t)}catch{this.viaCanvas=!0}finally{this.viaCanvas||t.close()}let e=new OffscreenCanvas(t.displayWidth,t.displayHeight);return e.getContext("2d").drawImage(t,0,0),t.close(),e.transferToImageBitmap()}async#l(t,e){if(this.dead){e.close();return}let n=this.ask.get(t);if(n){this.ask.delete(t);for(let a of n)createImageBitmap(e).then(a.ok,a.no)}let s=this.wait.get(t),r=this.bmp.get(t);r?e.close():(this.bmp.set(t,e),this.loaded++),s&&(this.wait.delete(t),this.busy.delete(t),s.ok(r||e)),r||(this.evict(t===this.focus||s?t:-1),this.onReady?.(t))}pump(t=this.focus){if(this.flat)return super.pump(t);if(this.focus=t,!(!this.head||this.dead)){for(let e=0;e<this.look;e++){let n=(t+e)%this.N,s=n>>4;!this.bmp.has(n)&&this.data[s]&&!this.queue.includes(s)&&!(this.running&&this.at===s)&&this.queue.push(s)}this.#e()}}get working(){return this.flat?super.working:!this.head||!!this.running||this.queue.length>0}dispose(){super.dispose();let t=new DOMException("gone","AbortError");for(let e of this.wait.values())e.no(t);for(let e of this.ask.values())for(let n of e)n.no(t);try{this.dec?.close()}catch{}this.data=[]}};var Mi=async(i,t)=>{let e=await Rn(i,{signal:t});if(!e.ok)throw Object.assign(new Error(`${e.status} ${i}`),{status:e.status});return e.json()};async function Cl(i,t,e,n){try{return await sp(i,t,e,n)}catch(s){if(s.name==="AbortError"||s.status===404||(await new Promise(r=>setTimeout(r,1500)),e?.aborted))throw s;return sp(i,t,e,n)}}async function sp(i,t,e,n){let s=await Rn(i,{signal:e});if(!s.ok)throw Object.assign(new Error(`${s.status} ${i}`),{status:s.status});let[r,a]=await S_(s.body),l=(r[0]===31&&r[1]===139?a.pipeThrough(new DecompressionStream("gzip")):a).getReader(),c=0,h=t?null:[];for(;;){let{done:d,value:m}=await l.read();if(d)break;t?t.set(c+m.length>t.length?m.subarray(0,t.length-c):m,c):h.push(m),c+=m.length,n?.(c)}if(t)return c!==t.length&&console.warn(`${i}: ${c} bytes, expected ${t.length}`),t;let f=new Uint8Array(c),u=0;for(let d of h)f.set(d,u),u+=d.length;return f}async function S_(i){let t=i.getReader(),e=(await t.read()).value||new Uint8Array(0);return[e,new ReadableStream({start(n){n.enqueue(e)},async pull(n){let{done:s,value:r}=await t.read();s?n.close():n.enqueue(r)},cancel(n){return t.cancel(n)}})]}var Wi=(i,t)=>Cl(i,null,t),El=i=>new Float32Array(i.buffer,i.byteOffset,i.byteLength>>2),Qr=(i,t=3,e=0)=>{for(let n=e;n<i.length;n+=t)i[n+1]=-i[n+1],i[n+2]=-i[n+2];return i},Nh=i=>{let t=[1,-1,-1,1],e=new Float32Array(16);for(let n=0;n<4;n++)for(let s=0;s<4;s++)e[s*4+n]=i[n*4+s]*t[n]*t[s];return e},Al={},Pl=new Map,w_=0;function T_(i){let t=i==="geo"?"geo":"rest";if(Al[t])return Al[t];let e=s=>Pl.get(s.id)?.(s),n=null;try{let s=new Worker(new URL("./unpack.js?v=fb11a305",import.meta.url),{type:"module"});n=(r,a)=>s.postMessage(r,a||[]),s.onmessage=r=>e(r.data),s.onerror=r=>{console.error("unpack",r.message||"worker");for(let[a,o]of Pl)o.w===t&&o({id:a,error:"worker"});Al[t]=wl(e)}}catch{n=wl(e)}return Al[t]=n}async function Rl(i,t,e,n,s){for(let r=0;;r++)try{return await E_(i,t,e,n,s)}catch(a){if(a.name==="AbortError"||a.status===404||n.aborted||r>1||(await hl([1500,4e3][r],n),n.aborted))throw a}}async function E_(i,t,e,n,s){let r=++w_,a=T_(i),o=null,l,c,h=new Promise((d,m)=>{l=d,c=m});h.catch(()=>{});let f=d=>{n.aborted||(d.head?(o=d.head,e?.head?.(o)):d.part?s(d.i,d.part,o):d.error?c(new Error(`${d.error} ${t}`)):l(d.done))};f.w=i==="geo"?"geo":"rest",Pl.set(r,f);let u=()=>{a({id:r,stop:!0}),c(new DOMException("gone","AbortError"))};n.addEventListener("abort",u,{once:!0});try{let d=await Rn(t,{signal:n});if(!d.ok)throw Object.assign(new Error(`${d.status} ${t}`),{status:d.status});a({id:r,kind:i,opt:e?.data,size:+d.headers.get("content-length")||0});let m=d.body.getReader();for(;;){let{done:g,value:x}=await m.read();if(g)break;let p=x.byteLength===x.buffer.byteLength?x.buffer:x.slice().buffer;a({id:r,data:p},[p])}return a({id:r,end:!0}),e?.arrived?.(),await h}catch(d){throw a({id:r,stop:!0}),d}finally{Pl.delete(r),n.removeEventListener("abort",u)}}var Il=class{constructor(t,{compact:e=!1}={}){this.id=t,this.base=new URL(`../cases-fb11a305/${t}/`,import.meta.url).href,this.abort=new AbortController,this.compact=e,this.pending={},this.gotDepth=this.gotLabel=0}async open(t=0,{later:e=!1,whole:n=!1}={}){let s=this.abort.signal;hh(this.base);let[r,a,o]=await Promise.all([Mi(this.base+"case.json",s),Mi(this.base+"camera.json",s),Mi(this.base+"plate.json",s).catch(h=>{if(h.name==="AbortError")throw h;return null})]);this.plate=o&&{...o,up:[o.up[0],-o.up[1],-o.up[2]],segs:o.segs.map(h=>({...h,c2w:Nh(h.c2w)}))},this.segs=new Map,this.meta=r,Object.assign(this,{N:r.N,fps:r.fps,width:r.width,height:r.height,W:r.gridW,H:r.gridH}),this.cam={...a,c2w:a.c2w.map(Nh)};let l=r.pack?Tl:qs;if(this.frames=new l(this.base,this.N,{keep:this.compact?44:160,signal:s,first:Math.min(t,this.N-1)}),this.size=this.W*this.H,this.depth=new Uint16Array(this.N*this.size),this.label=new Uint8Array(this.N*this.size),this.fg=this.plate?new Uint8Array(this.N*this.size*2):null,this.gotFg=this.plate?0:this.N,r.pack)return this.#t(Math.min(t,this.N-1),e,n);let c=this.plate?this.loadSeg(this.segOf(Math.min(t,this.N-1))):null;return c?.catch(()=>{}),await this.frames.ensure(Math.min(t,this.N-1)),this.geometry=Promise.all([c,this.fg&&Cl(this.base+"fg.bin.gz",this.fg,s,h=>{this.gotFg=h/(2*this.size)|0,this.onGeom?.()}),Cl(this.base+"depth.bin.gz",new Uint8Array(this.depth.buffer),s,h=>{this.gotDepth=h/(2*this.size)|0,this.onGeom?.()}),Cl(this.base+"label.bin.gz",this.label,s,h=>{this.gotLabel=h/this.size|0,this.onGeom?.()})]),this.geometry.catch(h=>{h.name!=="AbortError"&&(this.noGeom=!0,console.error(h))}),this.begun=this.geometry.then(()=>{this.whole=!0}),this}async#t(t,e,n){let s=this.abort.signal,r,a,o;this.begun=new Promise((f,u)=>{r=f,a=u});let l=new Promise(f=>{o=f}),c=this.size;this.begun.catch(()=>{}),this.startGeometry=()=>{o()},this.geometry=l.then(async()=>{let f=this.loadSeg(0),u=Rl("geo",this.base+"geo.bin",{head:d=>{this.fit=d.fit},arrived:()=>this.frames.start()},s,(d,m)=>{this.depth.set(m.depth,d*c),this.label.set(m.label,d*c),this.fg.set(m.fg,d*c*2),d+1>this.gotDepth&&(this.gotDepth=this.gotLabel=this.gotFg=d+1),this.onGeom?.(d),d===t&&f.then(()=>r(),a)});await Promise.all([f,u]),this.whole=!0}),this.geometry.catch(f=>{this.noGeom=f.name!=="AbortError",a(f),this.frames.start(),f.name!=="AbortError"&&console.error(f)}),e||o();let h=this.frames.ensure(t);return e?this.frames.start().then(o,o):n||this.frames.start(),await h,this}geomReady(t){return t<this.gotDepth&&t<this.gotLabel&&t<this.gotFg}segOf(t){return this.plate?this.plate.segs.findIndex(e=>t>=e.from&&t<e.to):-1}loadSeg(t){let e=this.plate?.segs[t];if(!e)return Promise.resolve(null);let n=this.abort.signal;return e.pending||=Promise.all([this.#i(e.file+".webp"),this.#i(e.file+"_deep.webp"),this.meta.pack?this.#n(n):Wi(this.base+e.file+".bin.gz",n)]).then(([s,r,a])=>{let o=this.plate.W*this.plate.H,l=new Uint16Array(a.buffer,a.byteOffset,2*o);return e.data={front:s,deep:r,q:l.subarray(0,o),qDeep:l.subarray(o),bits:a.subarray(4*o,5*o)}}).catch(s=>{if(s.name==="AbortError")throw s;return console.error(s),null})}async#n(t){let e;return await Rl("plate",this.base+"plate.bin",null,t,(n,s)=>{e=s.bytes}),e}async loadBodies(t){let e=[];return await Rl("solid",this.base+"solid.bin",{data:{mesh:t.mesh.map(n=>({n:n.n,o:n.o,s:n.s}))}},this.abort.signal,(n,s)=>{e[n]=s}),e}#i(t){return Rn(this.base+t,{signal:this.abort.signal}).then(e=>{if(!e.ok)throw new Error(`${e.status} ${t}`);return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:"none",premultiplyAlpha:"none"}))}z(t,e,n){if(e<0||n<0||e>=this.W||n>=this.H)return 0;let s=this.depth[t*this.size+n*this.W+e],{invMin:r,invMax:a}=this.cam;return s?1/(r+(s-1)/4094*(a-r)):0}pxToGrid(t,e){return[t/this.width*this.W-.5,e/this.height*this.H-.5]}gridToPx(t,e){return[(t+.5)/this.W*this.width,(e+.5)/this.H*this.height]}labelAt(t,e,n){let s=Math.round(e/this.width*this.W-.5),r=Math.round(n/this.height*this.H-.5);return s<0||r<0||s>=this.W||r>=this.H?0:this.label[t*this.size+r*this.W+s]}unproject(t,e,n,s,r=[0,0,0]){let a=this.cam,o=a.c2w[t],l=(e-a.cx)/a.fx*s,c=-(n-a.cy)/a.fy*s,h=-s;for(let f=0;f<3;f++)r[f]=o[f]*l+o[4+f]*c+o[8+f]*h+o[12+f];return r}lift(t,e,n,s=[0,0,0],{label:r=null,r:a=2}={}){let[o,l]=this.pxToGrid(e,n),c=Math.round(o),h=Math.round(l),f=[];for(let u=h-a;u<=h+a;u++)for(let d=c-a;d<=c+a;d++){let m=this.z(t,d,u);m&&(r===null||this.label[t*this.size+u*this.W+d]===r)&&f.push(m)}return f.length?(f.sort((u,d)=>u-d),this.unproject(t,o,l,f[f.length>>1],s)):null}has(t){return!(this.meta.metrics&&this.meta.metrics[t]===null)&&this[t]!==null}loadMetric(t){return this.pending[t]||=(this.meta.metrics?.[t]===null?Promise.resolve(null):this["_"+t]()).catch(e=>{if(e.name==="AbortError")throw e;return e.status!==404&&console.error(`${this.id}/${t}:`,e),null}).then(e=>this[t]=e)}async _robot(){let t=this.abort.signal,e=await Mi(this.base+"robot.json",t),n=this.N,s=[];this.meta.pack&&await Rl("links",this.base+"links.bin",{data:{T:e.links.map(a=>a.T)}},t,(a,o)=>{s[a]=o});let r=await Promise.all(e.links.map(async(a,o)=>{let[l,c]=await Promise.all([s[o]?null:Wi(`${this.base}robot_${a.name}.bin.gz`,t),Wi(`${this.base}robot_${a.name}.vis.bin.gz`,t)]),{n:h,m:f}=a,u=h*3,d=s[o]?.f||El(l.subarray(0,4*(u+n*u+f*3))),m=Qr(d.slice(0,u)),g=Qr(d.slice(u,u+n*u)),x=Qr(d.slice(u+n*u,u+n*u+f*3)),p=a.T.map(M=>M&&Nh(M)),y=new Float32Array(n*h).fill(NaN);for(let M=0;M<n;M++){let S=p[M];if(S)for(let T=0;T<h;T++){let b=m[T*3],v=m[T*3+1],_=m[T*3+2],R=(M*h+T)*3;y[M*h+T]=Math.hypot(S[0]*b+S[4]*v+S[8]*_+S[12]-g[R],S[1]*b+S[5]*v+S[9]*_+S[13]-g[R+1],S[2]*b+S[6]*v+S[10]*_+S[14]-g[R+2])/a.length}}return{...a,poses:p,has:M=>!!p[M],T:(M,S=new Wt)=>p[M]?S.fromArray(p[M]):null,refPts:m,tracks:g,vis:c,ghost:x,ghostRGB:s[o]?.rgb||l.slice(4*(u+n*u+f*3),4*(u+n*u+f*3)+f*3),residual:y}}));return{...e,links:r}}async _object(){let t=this.abort.signal,e=await Mi(this.base+"object.json",t),[n,s]=await Promise.all([Wi(this.base+"object_patches.bin.gz",t),Wi(this.base+"object_match.bin.gz",t)]);return{...e,patches:El(n),match:new Int16Array(s.buffer),refURL:this.base+"object_ref.webp",cropURL:r=>`${this.base}object_crops/${String(r).padStart(4,"0")}.webp`}}async _contact(){let t=this.abort.signal,e=await Mi(this.base+"contact.json",t),[n,s]=await Promise.all([Wi(this.base+"contact_tracks.bin.gz",t),Wi(this.base+"contact_vis.bin.gz",t)]),r=a=>a&&a.map(o=>o&&o.every(Number.isFinite)?[o[0],-o[1],-o[2]]:null);return{...e,a3:r(e.a3),b3:r(e.b3),tracks:El(n),vis:s}}async _solidity(){let t=this.abort.signal,e=await Mi(this.base+"solidity.json",t),n=h=>Wi(this.base+h,t).then(El).catch(f=>{if(f.status===404)return new Float32Array(0);throw f}),[s,r]=await Promise.all([n("solidity_pen.bin.gz"),e.mesh?.length&&!e.shell?.length?new Float32Array(0):n("solidity_solid.bin.gz")]);Qr(s,5,1),Qr(r);let a=new Int32Array(this.N+1),o=0,l=s.length/5;for(let h=0;h<=this.N;h++){for(;o<l&&s[o*5]<h;)o++;a[h]=o}let c=(e.shell||[]).map(h=>({frame:h.frame,points:r.subarray(h.start*3,(h.start+h.count)*3)}));return{...e,pen:s,solid:r,shells:c,penAt:h=>s.subarray(a[h]*5,a[h+1]*5),shellAt:h=>c.reduce((f,u)=>!f||Math.abs(u.frame-h)<Math.abs(f.frame-h)?u:f,null)}}_persistence(){return Mi(this.base+"persistence.json",this.abort.signal)}dispose(){this.abort.abort(),hh(" "),this.frames?.dispose();for(let t of this.plate?.segs||[])t.data&&(t.data.front.close(),t.data.deep.close(),t.data=null)}};async function rp(){try{let i=await Mi(new URL(`../cases-fb11a305/index${new URLSearchParams(location.search).has("archive")?"_archive":""}.json`,import.meta.url).href);return Array.isArray(i)?i:i.cases||[]}catch{return[]}}var Ll={ease:320,hold:1200,out:380},A_=700,ta=(i,t,e)=>Math.max(t,Math.min(e,i)),Nl=class{constructor(t,{onFrame:e,onState:n,reducedMotion:s}){Object.assign(this,{el:t,onFrame:e,onState:n,reducedMotion:s,N:1,fps:24,t:0,frame:0,playing:!1,beat:null,values:null,events:[],human:null,ready:()=>!0,buffered:()=>!0}),this.cv=t.querySelector("canvas"),this.g=this.cv.getContext("2d"),this.back=document.createElement("canvas"),this.tip=t.querySelector(".peek"),this.tipG=this.tip.querySelector("canvas").getContext("2d"),this.#r(),new ResizeObserver(()=>this.layout()).observe(t),this.layout()}setCase(t){this.kase=t,this.N=t.N,this.fps=t.fps,this.t=0,this.frame=0,this.beat=null,this.rest=0,this.slow=0,this.values=null,this.events=[],this.human=null,this.stale=!0}setCurve({values:t=null,events:e=[]}={},n=null){this.values=t,this.events=(e||[]).filter(s=>s&&Number.isFinite(s.frame)).sort((s,r)=>s.frame-r.frame),this.human=n,this.beat=null,this.slow=0,this.stale=!0,this.grow=this.reducedMotion?1:0}layout(){let t=this.el.getBoundingClientRect(),e=Math.min(devicePixelRatio||1,2);if(this.box=t,!!t.width){Object.assign(this,{w:t.width,h:t.height,dpr:e});for(let n of[this.cv,this.back])n.width=Math.round(t.width*e),n.height=Math.round(t.height*e);this.pad=9,this.top=24,this.base=t.height-15,this.stale=!0}}x(t){return this.pad+t/Math.max(1,this.N-1)*(this.w-2*this.pad)}xOf(t){return this.box.left+this.x(t)}y(t){return this.base-2-ta(t,0,1)*(this.base-this.top-2)*(this.grow??1)}valueAt(t){let e=this.values;if(!e)return null;let n=Math.floor(t),s=Math.min(this.N-1,n+1),r=e[n],a=e[s];return r==null&&a==null?null:r==null?a:a==null?r:r+(a-r)*(t-n)}seek(t,{from:e="user"}={}){this.t=ta(t,0,this.N-1),this.beat=null,this.slow=0,this.rest=0,this.#t(e),this.dirty=!0}step(t){this.pause(),this.seek(Math.round(this.t)+t)}play(){this.playing||(this.playing=!0,this.t>=this.N-1&&(this.t=0),this.skip=Math.floor(this.t),this.onState?.(),this.dirty=!0)}pause(){!this.playing&&!this.beat||(this.playing=!1,this.beat=null,this.slow=0,this.t=this.frame,this.onState?.(),this.dirty=!0)}toggle(){this.playing?this.pause():this.play()}#t(t){let e=Math.round(this.t);(e!==this.frame||t==="force")&&(this.frame=e,this.onFrame(e,t))}tick(t,e){if(this.grow<1&&(this.grow=Math.min(1,this.grow+e/520),this.stale=!0),this.playing&&!this.drag&&!this.hold)if(this.beat)this.beat.phase=ta((t-this.beat.t0)/Ll.hold,0,1),this.dirty=!0,this.beat.phase>=1&&(this.beat=null,this.out=t);else if(this.rest)(this.rest-=e)<=0&&(this.rest=0,this.t=0,this.skip=-1,this.#t("play"));else{let n=this.events.find(o=>o.frame>this.t&&o.frame!==this.skip&&o.beat!==!1),s=1;if(n){let o=(n.frame-this.t)/this.fps*1e3;o<Ll.ease&&(s=Math.max(.16,Math.sqrt(o/Ll.ease)))}if(this.out){let o=(t-this.out)/Ll.out;o>=1?this.out=0:s=Math.min(s,.2+.8*o)}let r=this.t+Math.min(e,80)/1e3*this.fps*s,a=n&&r>=n.frame-.02;a&&(r=n.frame),this.ready(Math.min(this.N-1,Math.round(r)))?(this.t=Math.min(r,this.N-1),this.stall=0,this.#t("play"),a?(this.skip=n.frame,this.beat={...n,t0:t,phase:0}):this.t>=this.N-1&&(this.rest=A_)):this.stall=(this.stall||0)+e,this.dirty=!0}(this.dirty||this.stale)&&this.#i(t)}#n(){let t=this.back.getContext("2d"),{w:e,dpr:n,base:s,top:r}=this,a=this.values;t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,e,this.h);let o=this.pad,l=e-this.pad;if(a){let c=1/n,h=!1;t.beginPath();for(let f=o;f<=l;f+=c){let u=this.valueAt((f-o)/(l-o)*(this.N-1));if(u==null){h=!1;continue}let d=this.y(u);t.fillStyle=Qe(u),t.globalAlpha=.92,t.fillRect(f,d,c*1.6,s-d),h?t.lineTo(f,d):t.moveTo(f,d),h=!0}t.globalAlpha=1,t.strokeStyle=q.ink,t.lineWidth=1.4,t.lineJoin="round",t.stroke()}}#i(t){if(this.dirty=!1,!this.w)return;this.stale&&(this.#n(),this.stale=!1);let e=this.g,{w:n,h:s,dpr:r,base:a,top:o}=this,l=s>120?1.4:1,c=this.x(this.t);e.setTransform(r,0,0,r,0,0),e.clearRect(0,0,n,s);let h=Math.round;e.save(),e.beginPath(),e.rect(0,0,c,s),e.clip(),e.drawImage(this.back,0,0,n,s),e.restore(),e.save(),e.globalAlpha=.36,e.beginPath(),e.rect(c,0,n-c,s),e.clip(),e.drawImage(this.back,0,0,n,s),e.restore(),e.fillStyle=q.line,e.fillRect(this.pad,a,n-2*this.pad,1),e.fillStyle=q.soft;let f=this.x(1)-this.x(0);for(let d=0;d<this.N;d++)this.buffered(d)&&e.fillRect(this.x(d)-f/2,a,f+.5,1);for(let d=0;d*this.fps/2<=this.N-1;d++)e.fillStyle=d%2?q.faint:q.soft,e.fillRect(h(this.x(d*this.fps/2)),a+1,1,d%2?3:6);if(this.human){let[d,m]=this.human,g=this.x(d),x=Math.max(this.x(m),g+4),p=a+9;e.fillStyle=q.ink,e.fillRect(g,p,x-g,2),e.beginPath();let y=(g+x)/2;e.arc(y-0,p+1,3.2,0,7),e.fill()}for(let d of this.events){let m=this.x(d.frame),g=this.beat?.frame===d.frame,x=d.color||q.red;if(e.strokeStyle=ge(x,.8),e.lineWidth=1,e.beginPath(),e.moveTo(m,17),e.lineTo(m,a),e.stroke(),g){let p=this.beat.phase,y=6+16*(p*2%1);e.strokeStyle=ge(x,1-p*2%1),e.lineWidth=1.5,e.beginPath(),e.arc(m,11,y,0,7),e.stroke()}e.fillStyle=x,e.beginPath(),e.moveTo(m,11+6.5*l),e.lineTo(m-5*l,11),e.lineTo(m,11-6.5*l),e.lineTo(m+5*l,11),e.fill()}for(let d of this.events){let m=d.label??d.kind,g=this.x(d.frame),x=this.beat?.frame===d.frame;if(!m||this.beat&&!x)continue;e.font=Be(s>120?18:14,"italic");let p=e.measureText(m).width,y=g+12+p<n,M=y?g+9:g-9-p;!x&&this.events.some(S=>S!==d&&this.x(S.frame)>M-8&&this.x(S.frame)<M+p+8)||(x&&(e.fillStyle=q.paper,e.fillRect(M-2,0,p+4,18)),e.fillStyle=d.color||q.red,e.textAlign="left",e.fillText(m,M,15))}let u=this.valueAt(this.t);if(e.fillStyle=q.ink,e.fillRect(c-.75*l,20,1.5*l,a-20+6),u!=null?(e.beginPath(),e.arc(c,this.y(u),5*l,0,7),e.fillStyle=Qe(u),e.fill(),e.lineWidth=1.75,e.strokeStyle=q.ink,e.stroke()):(e.beginPath(),e.arc(c,a,4,0,7),e.fill()),this.hint&&!this.drag){let d=10+4*Math.sin(t/260),m=(a+o)/2+4;e.strokeStyle=q.ink,e.lineWidth=1.75,e.lineCap="round",e.lineJoin="round";for(let g of[-1,1])e.beginPath(),e.moveTo(c+g*d,m-6),e.lineTo(c+g*(d+6),m),e.lineTo(c+g*d,m+6),e.stroke();this.dirty=!this.reducedMotion}if(this.stall>250){e.strokeStyle=q.ink,e.beginPath();let d=t/200;e.arc(c,14,5,d,d+4),e.stroke(),this.dirty=!0}}#r(){let t=this.el,e=s=>ta((s.clientX-this.box.left-this.pad)/(this.w-2*this.pad),0,1)*(this.N-1);t.addEventListener("pointerdown",s=>{s.button||(t.setPointerCapture(s.pointerId),this.drag=!0,this.from=this.t,this.resume=this.playing,t.classList.add("drag"),this.seek(this.#s(e(s))),this.skip=this.frame,this.#e(null))}),t.addEventListener("pointermove",s=>{this.drag?(this.seek(this.#s(e(s))),this.skip=this.frame):s.pointerType==="mouse"&&this.#e(Math.round(e(s)))});let n=()=>{this.drag&&(this.drag=!1,t.classList.remove("drag"),this.onState?.())};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",()=>{this.drag&&this.seek(this.from),n()})}#s(t){let e=(this.w-2*this.pad)/(this.N-1);for(let n of this.events)if(Math.abs(n.frame-t)*e<4)return n.frame;return Math.round(t)}#e(t){let e=this.tip;if(t==null||!this.kase){e.classList.remove("on");return}let n=this.kase.frames.get(t);if(!n){e.classList.remove("on");return}let s=this.tipG.canvas,r=Math.round(s.width*n.height/n.width);s.height!==r&&(s.height=r),this.tipG.drawImage(n,0,0,s.width,r);let a=e.offsetWidth/2;e.style.transform=`translate(${ta(this.x(t),a,this.w-a)-a}px,0)`,e.querySelector("i").textContent=t,e.classList.add("on")}};var R_={contact:du,persistence:xu,solidity:dd,robot:Md,object:qd},{ICONS:Uh,METRICS:Wn,ramp:ra,C:Bh}=la,jt=i=>document.querySelector(i),bi=(i,t={},...e)=>{let n=Object.assign(document.createElement(i),t);return n.append(...e),n},ea=new URLSearchParams(location.search),Bl=matchMedia("(max-width: 760px) and (min-height: 421px)"),fs=matchMedia("(prefers-reduced-motion: reduce)"),C_=["robot","object","contact"],ap=["gr1-toast","robot"],ia=ea.has("embed"),P_={id:"_fixture",title:"Fixture",generator:"dev",thumb:"cases/_fixture/thumb.webp"};window.started=!0;var Bt,ne,Mn=[],de=null,Ee=null,Le=null,Si=!1,Dh=0,Cn=null,Fl="robot",Dl=null,tr=(i,t)=>!!i&&i.has(t)&&!!un[t]&&(!i.show||i.show.includes(t)),op=(i,t)=>[t,...i.show||[],...Wn.map(e=>e.id)].find(e=>tr(i,e)),un={},lp=new Set,ds=(i,t)=>{let e=`${Ee}:${i}`;lp.has(e)||(lp.add(e),console.error(`[${Ee}] ${i}`,t))};function js(){if(!Le&&Bt.flat)return;let i=jt("#head").getBoundingClientRect(),t=jt("#strip").getBoundingClientRect(),e=jt("#deck").getBoundingClientRect(),n=jt("#panel"),s=Bl.matches,r=s?0:20,a=s?0:t.right+r,o=s?t.bottom+6:i.bottom,l=e.top-(s?6:14)-(Le?.foot||0),c=s?innerWidth:innerWidth-28;!s&&n.childElementCount&&(c=n.getBoundingClientRect().left-24),Bt.setArea({x:a,y:o,w:Math.max(80,c-a),h:Math.max(80,l-o)});for(let h of Wn)Hh(h.id)}var Ks=-1;function na(i,t){let e=de;if(e.frames.focus=i,!e.frames.has(i)){Cn=i,e.frames.ensure(i).then(()=>{de===e&&Cn===i&&na(i,t)},()=>{}),e.frames.pump(i);return}if(Cn=i,e.opened&&!Bt.flat&&!e.noGeom&&Bt.lens>.02&&!e.geomReady(i)){e.frames.pump(i);return}if(Ks=i,Bt.setFrame(i),e.frames.pump(i),Le&&(Le.frame=i),Si)try{un[Ee].update(i,Le)}catch(n){ds("update",n)}jt("#time").setAttribute("aria-valuenow",i),t!=="play"&&kh()}var cp,kh=()=>{ia||(clearTimeout(cp),cp=setTimeout(()=>{de&&history.replaceState(null,"",`${location.search}#${de.id}/${Ee}${ne.playing?"":"/"+ne.frame}`)},160))};function zh(){if(Le){try{un[Ee]?.unmount?.(Le)}catch(i){ds("unmount",i)}Si=!1,Le.alive=!1;for(let i of Le.subs)i();Le.group.removeFromParent(),Le.group.traverse(i=>{i.geometry?.dispose();for(let t of[].concat(i.material||[])){for(let e of Object.values(t))e?.isTexture&&e.dispose();t.dispose()}});for(let i of[...Bt.frozen])i.dispose();Bt.style.reset(),Bt.cloud&&(Bt.cloud.visible=!0),jt("#panel").replaceChildren(),jt("#panel").removeAttribute("style"),jt("#panel").className="",Le=null}}async function Qs(i,{view:t=!0}={}){let e=de;if(!tr(e,i)||i===Ee&&Le?.case===e)return;zh(),Ee=i,Bt.flat=!!un[i].flat,Bt.flat||e.startGeometry?.(),document.body.classList.toggle("flat",Bt.flat);let n=un[i],{lens:s,...r}={lens:1,...n.view};Bt.defaultView=r,Bt.wantLens=s,n.whole&&!e.whole&&(ne.hold=!0);let a=[],o=Object.create(null),l=f=>u=>{let d=f.call(Bt,u);return a.push(d),d};Ol(),jt("#legend").hidden=!0,jt("#help").setAttribute("aria-expanded",!1),jt("#help").style.visibility=n.legend?.length?"":"hidden",ne.setCurve({},null),up(null),kh();let c=await e.loadMetric(i).catch(()=>{});if(de!==e||Ee!==i||Le)return;if(!c){Ol();return}let h=new Ve;Bt.marks.add(h),Object.assign(o,{case:e,data:c,group:h,subs:a,alive:!0,theme:la,timeline:ne,frame:ne.frame,reducedMotion:fs.matches,compact:Bl.matches,foot:0,relayout:()=>{Le===o&&js()},panel:jt("#panel"),overlay2d:{canvas:Bt.overlay,g:Bt.g},refreshCurve:()=>Fh(e,i)}),o.stage=new Proxy(Bt,{get:(f,u)=>u==="onRender"?l(f.onRender):u==="onPointer"?l(f.onPointer):u==="group"?h:typeof f[u]=="function"?f[u].bind(f):f[u],set:(f,u,d)=>(f[u]=d,!0)}),Object.defineProperty(o,"beat",{get:()=>ne.beat}),Le=o,Fh(e,i),t&&(Bt.resetView(e.opened?800:0),Bt.fitted&&(Bt.flat||!Bt.foldAnim&&!Bt.later)&&Bt.setLens(s,900));try{await n.mount(o)}catch(f){o.alive&&f.name!=="AbortError"&&ds("mount",f)}if(o.alive){Si=!0,Vn.due&&!Bt.flat&&e.opened&&Vn(1200),js();try{n.update(ne.frame,o)}catch(f){ds("update",f)}Bt.invalidate()}}function Fh(i,t){let e={values:null,events:[]};try{e=un[t].curve(i)||e}catch(a){ds("curve",a)}(i.curves||={})[t]=e;let n=i.meta.metrics?.[t],s=I_.includes(t)&&n&&(i[t]?.event??n.event)==null,r=s?[]:e.events||[];!r.length&&!s&&n&&Number.isFinite(n.event)&&t!=="contact"&&(r=[{frame:n.event,kind:""}]),e.fail=r.some(a=>!a.calm&&(!a.color||a.color===Bh.red)),t===Ee&&i===de&&(ne.setCurve({values:e.values,events:r},n?.human||null),up(n,e.fail)),Hh(t),L_(i)}var I_=["robot","solidity"];function up(i,t){let e=jt("#score b"),n=jt("#score span"),s=i?.rank??null,r=20,a=t&&s>=.5,o=s===null||!t&&s>=.5?-1:Math.min(r-1,Math.floor(s*r));e.innerHTML=a?`<small>worst</small>${Math.max(1,Math.round((1-s)*100))}<i>%</i>`:"",jt("#score").classList.toggle("quiet",!a),n.replaceChildren(...s===null?[]:Array.from({length:r},(l,c)=>bi("i",{className:c===o?"at":""}))),n.style.setProperty("--c",ra(a?s:s*.5))}function L_(i){let t=jt(`.case[data-id="${i.id}"] .marks`);t&&Wn.forEach((e,n)=>{let s=i.curves?.[e.id];s&&(t.children[n].style.background=s.fail?ra(Math.max(.5,i.meta.metrics?.[e.id]?.rank??1)):"")})}var fp=i=>{tr(de,i)&&(Fl=i,Qs(i))};function N_(){jt("#tabs").replaceChildren(...Wn.map((i,t)=>{let e=bi("button",{className:"tab",id:"tab-"+i.id,innerHTML:`${Uh[i.id]}<span>${i.label}</span><canvas></canvas>`,title:String(t+1)});return e.setAttribute("role","tab"),e.onclick=()=>fp(i.id),e}))}function Ol(){for(let{id:i}of Wn){let t=jt("#tab-"+i);t.hidden=!!de?.show&&!de.show.includes(i),t.disabled=!tr(de,i),t.title=Wn.filter(e=>tr(de,e.id)).findIndex(e=>e.id===i)+1||"",t.setAttribute("aria-selected",i===Ee),Hh(i)}}function Hh(i){let t=jt("#tab-"+i)?.querySelector("canvas");if(!t)return;let e=Math.max(1,Math.round(t.clientWidth*devicePixelRatio));(t.width!==e||t.height!==1)&&(t.width=e,t.height=1);let n=t.getContext("2d");n.clearRect(0,0,e,1),n.fillStyle=Bh.line,n.fillRect(0,0,e,1);let s=de?.curves?.[i]?.values;if(s)for(let r=0;r<e;r++){let a=s[Math.round(r/e*(s.length-1))];a!=null&&(n.fillStyle=ra(a),n.fillRect(r,0,1,1))}}function D_(){jt("#strip").replaceChildren(...Mn.map(i=>{let t=bi("button",{className:"case",title:i.title}),e=bi("div",{className:"pic"}),n=new URL(i.thumb?.includes("/")?i.thumb:`cases-fb11a305/${i.id}/${i.thumb||"thumb.webp"}`,location.origin+location.pathname).href;t.dataset.id=i.id,t.setAttribute("aria-label",i.title),e.append(bi("img",{src:n,alt:"",loading:"lazy",draggable:!1}));let s=bi("div",{className:"marks"},...Wn.map((r,a)=>{let o=bi("i",{hidden:!!i.show&&!i.show.includes(r.id)}),l=i.fails?.[a];return l!=null&&(o.style.background=ra(Math.max(.5,l))),o}));return t.append(e,s),t.onclick=()=>sa(i.id),t.onpointerenter=r=>{if(r.pointerType!=="mouse"||fs.matches)return;let a=bi("video",{src:`cases-fb11a305/${i.id}/loop.mp4`,muted:!0,loop:!0,playsInline:!0});a.oncanplay=()=>{t.matches(":hover")&&(e.append(a),a.play().catch(()=>{}))},t.vid=a},t.onpointerleave=()=>{t.vid?.remove(),t.vid&&(t.vid.src=""),t.vid=null},t}))}async function sa(i,t=Fl,e=null){let n=++Dh;if(Fl=t,Dl?.dispose(),Dl=null,de?.id===i&&!de.abort.signal.aborted){for(let d of jt("#strip").children)d.setAttribute("aria-current",d.dataset.id===i),d.classList.toggle("busy",d.dataset.id===i&&!de.whole&&!de.noGeom);t!==Ee&&await Qs(t),e!=null&&(ne.pause(),ne.seek(e));return}for(let d of jt("#strip").children)d.setAttribute("aria-current",d.dataset.id===i),d.classList.toggle("busy",d.dataset.id===i),d.dataset.id===i&&d.scrollIntoView({block:"nearest",inline:"center"});let s=new Il(i,{compact:Bl.matches||matchMedia("(pointer: coarse)").matches||navigator.deviceMemory<=4}),r=e??0,a=Mn.find(d=>d.id===i);s.view=a?.view,s.show=a?.show,Dl=s;try{let d=un[t];await s.open(r,{later:!!d?.flat&&(!a?.show||a.show.includes(t)),whole:!!d?.whole})}catch(d){if(s.dispose(),n!==Dh)return;jt(`.case[data-id="${i}"]`)?.classList.remove("busy"),console.error(d),de||dp("Case missing");return}if(n!==Dh){s.dispose();return}Dl=null,zh(),Ee=null;let o=de,l=!!o;de=s,document.body.classList.remove("loading"),jt("#note")?.remove(),Bt.setCase(s),o?.dispose(),o=null,ne.setCase(s),ne.ready=d=>s.frames.has(d)&&(Bt.flat||s.noGeom||s.geomReady(d)),ne.buffered=d=>(Bt.flat||s.noGeom||s.geomReady(d))&&(s.frames.has(d)||!!s.frames.blobs[d]),jt("#time").setAttribute("aria-valuemax",s.N-1),jt("#what b").textContent=s.meta.title||i,jt("#what span").textContent=s.meta.generator||"",ne.t=ne.frame=Math.min(r,s.N-1),na(ne.frame),ia&&parent.postMessage({roboprobe:"open",id:i},"*"),s.frames.onReady=()=>{ne.dirty=!0};let c=()=>{Cn!==Ks&&Cn!=null&&s.frames.has(Cn)&&s.geomReady(Cn)?na(Cn):Bt.cloud.geomOk||Bt.setFrame(Math.max(0,Ks))},h=0;s.onGeom=d=>{if(de!==s)return;let m=performance.now();(m-h>60||d===Ks||d===Cn)&&(h=m,ne.dirty=!0,c())},ne.hold=!0,e==null?ne.play():ne.pause(),Oh();let f=op(s,t),u=f?Qs(f):(Ol(),null);s.settled=(async()=>{if(await s.begun,de!==s)return;Bt.setFrame(Math.max(0,Ks)),Bt.fit(),Bt.resetView(0),Bt.pose.yaw=Bt.pose.pitch=0;let d=Bt.wantLens??1;if(C_.includes(Ee)&&d>.5?(Bt.foldOut(d,l?1700:2600),Vn(l?1900:3200)):(Bt.setLens(d,1500),Vn(2400)),s.opened=!0,await u,await s.geometry,de===s){if(c(),jt(`.case[data-id="${i}"]`)?.classList.remove("busy"),Si)try{un[Ee].update(ne.frame,Le)}catch(m){ds("update",m)}for(let m of Wn){if(s.show&&!s.show.includes(m.id))continue;let g=await s.loadMetric(m.id).catch(()=>null);if(de!==s)return;g&&un[m.id]&&!s.curves?.[m.id]&&Fh(s,m.id),Ol()}if(Ee===null||!s.has(Ee)){let m=op(s,t);m&&(Ee=null,await Qs(m))}ne.dirty=!0}})().catch(d=>{d.name!=="AbortError"&&(console.error(d),de===s&&(Bt.setLens(0,400),Cn!==Ks&&Cn!=null&&na(Cn),ne.hold=!1,jt(`.case[data-id="${i}"]`)?.classList.remove("busy")))})}function dp(i){(jt("#note")||document.body.appendChild(bi("div",{id:"note"}))).textContent=i}function Oh(){let i=jt("#play");i.innerHTML=ne.playing?Uh.pause:Uh.play,i.setAttribute("aria-label",ne.playing?"Pause":"Play"),kh()}var Ul,pp="roboprobe-hint";function Vn(i){if(Bt.flat){Vn.due=!0;return}if(Vn.due=!1,!(ea.has("still")||Vn.done)){try{if(sessionStorage.getItem(pp)){Vn.done=!0;return}}catch{}clearTimeout(Ul),Ul=setTimeout(()=>{Vn.done||Bt.touched||(jt("#hint").classList.add("on"),ne.hint=!0,ne.dirty=!0,Ul=setTimeout(mp,9e3))},i)}}function mp(){if(!Vn.done){Vn.done=!0,clearTimeout(Ul),jt("#hint").classList.remove("on"),ne.hint=!1,ne.dirty=!0;try{sessionStorage.setItem(pp,1)}catch{}}}function U_(){jt("#play").onclick=()=>ne.toggle();let i=jt("#lens"),t=i.querySelector(".rail"),e=null;i.addEventListener("pointerdown",n=>{i.setPointerCapture(n.pointerId),e={x:n.clientX,moved:!1}}),i.addEventListener("pointermove",n=>{if(e&&(Math.abs(n.clientX-e.x)>3&&(e.moved=!0),e.moved)){let s=t.getBoundingClientRect();Bt.setLens((n.clientX-s.left)/s.width,0)}}),i.addEventListener("pointerup",()=>{e&&!e.moved&&Bt.setLens(Bt.lensTo>.5?0:1),e=null}),i.addEventListener("pointercancel",()=>{e=null});for(let n of["#stage","#time"]){let s=null;jt(n).addEventListener("pointerdown",r=>{s=[r.clientX,r.clientY]}),jt(n).addEventListener("pointermove",r=>{s&&Math.hypot(r.clientX-s[0],r.clientY-s[1])>8&&(s=null,mp())}),jt(n).addEventListener("pointerup",()=>{s=null})}jt("#help").onclick=hp,addEventListener("pointerdown",n=>{n.target.closest?.("#legend, #help")||(jt("#legend").hidden=!0,jt("#help").setAttribute("aria-expanded",!1))},!0),addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||/input|select|textarea/i.test(n.target.tagName))return;let s=n.key,r=Mn.findIndex(o=>o.id===de?.id),a=n.shiftKey?10:1;if(s===" ")n.target.tagName==="BUTTON"&&n.target.blur(),n.repeat||ne.toggle();else if(n.target.id==="lens"&&(s==="ArrowLeft"||s==="ArrowRight"))Bt.setLens(Bt.lensTo+(s==="ArrowRight"?.25:-.25),200);else if(s==="ArrowRight")ne.step(a);else if(s==="ArrowLeft")ne.step(-a);else if(s==="Home")ne.step(-1e6);else if(s==="End")ne.step(1e6);else{if(ia&&/^(ArrowDown|ArrowUp|[1-5])$/.test(s))return;if(s==="ArrowDown"||s==="ArrowUp"){let o=Mn[(r+(s==="ArrowDown"?1:-1)+Mn.length)%Mn.length];o&&sa(o.id)}else if(s>="1"&&s<="5"){let o=Wn.filter(l=>tr(de,l.id))[s-1];o&&fp(o.id)}else if(s==="v"||s==="V")Bt.setLens(Bt.lensTo>.5?0:1);else if(s==="r"||s==="R")Bt.resetView();else if(s==="e"||s==="E"){let o=ne.events[0];o&&(ne.pause(),ne.seek(o.frame))}else if(s==="?"||s==="/")hp();else return}n.preventDefault()}),addEventListener("resize",js),new ResizeObserver(js).observe(jt("#panel")),Bl.addEventListener("change",()=>{let n=Ee;Le?(zh(),Ee=null,Qs(n,{view:!1})):js()}),fs.addEventListener("change",()=>{Bt.reducedMotion=ne.reducedMotion=fs.matches,Le&&(Le.reducedMotion=fs.matches)}),addEventListener("hashchange",()=>{let[n,s,r]=gp();n&&sa(n,s||Fl,r)})}function hp(){let i=jt("#legend"),t=un[Ee]?.legend;if(t?.length){if(!i.hidden){i.hidden=!0,jt("#help").setAttribute("aria-expanded",!1);return}i.innerHTML=t.map(e=>`${e.mark==="ramp"?`<div class="ramp">${[0,.25,.5,.75,1].map(n=>`<i style="background:${ra(n)}"></i>`).join("")}</div>`:e.mark.startsWith("<")?e.mark:`<div class="dot" style="background:${e.mark}"></div>`}<span>${e.label}</span>`).join(""),i.hidden=!1,jt("#help").setAttribute("aria-expanded",!0)}}var gp=()=>{let[i,t,e]=decodeURIComponent(location.hash.slice(1)).split("/");return[i||null,Wn.some(n=>n.id===t)?t:null,e!==void 0&&e!==""&&Number.isFinite(+e)?+e:null]};async function F_(){document.body.classList.toggle("embed",ia),N_();let i=Promise.all(Wn.map(async u=>{try{un[u.id]=R_[u.id]}catch(d){console.error(`metrics/${u.id}.js`,d)}}));ne=new Nl(jt("#time"),{onFrame:na,onState:Oh,reducedMotion:fs.matches});try{Bt=new Ml(jt("#stage"),jt("#overlay"),{reducedMotion:fs.matches,still:ea.has("still"),embed:ia})}catch(u){console.error(u);let d=!1;try{d=window.WebGL2RenderingContext&&!sessionStorage.getItem("roboprobe-gpu"),d&&sessionStorage.setItem("roboprobe-gpu",1)}catch{}d?setTimeout(()=>location.reload(),1200):window.flatVideo?flatVideo():dp("WebGL off");return}try{sessionStorage.removeItem("roboprobe-gpu")}catch{}let t=()=>{performance.now()>5e3?location.reload():(Bt.renderer.setClearColor(new ie(Bh.paper),1),Bt.invalidate())};Bt.canvas.addEventListener("webglcontextrestored",t),addEventListener("visibilitychange",()=>{document.hidden||setTimeout(()=>{Bt.renderer.getContext().isContextLost()&&t()},1500)});let e=jt("#lens"),n=-1;if(U_(),Oh(),Mn=await rp(),ea.has("all"))for(let u of Mn)delete u.show;(ea.has("dev")||!Mn.length)&&(Mn=[P_,...Mn]),D_(),await i,js();let s=performance.now(),r=!1,a=(u,d,m)=>{if(!Si||!un[Ee].draw)return!1;try{return un[Ee].draw(u,Le,d,m)}catch(g){return ds("draw",g),!1}},o=u=>{let d=Math.min(100,u-s);s=u,ne.hold&&de&&(Bt.flat?Si:de.noGeom||de.opened&&Bt.fold.value.x<.45&&(!un[Ee]?.whole||de.whole&&Si))&&(ne.hold=!1),ne.tick(u,d),(ne.beat||r)&&Bt.invalidate(),r=!!ne.beat,Bt.tick(u,d,a),Bt.lens!==n&&(n=Bt.lens,e.style.setProperty("--v",n.toFixed(3)),e.dataset.at=n<.5?0:1,e.setAttribute("aria-valuenow",Math.round(n*100))),requestAnimationFrame(o)};requestAnimationFrame(o),window.demo={stage:Bt,timeline:ne,open:sa,setMetric:Qs,modules:un,get case(){return de},get ctx(){return Le},get metric(){return Ee},get ready(){return Si},async idle(){for(;!de?.settled;)await new Promise(u=>setTimeout(u,30));for(await de.settled;!Si&&Ee;)await new Promise(u=>setTimeout(u,30));for(de.frames.start();de.frames.working;)await new Promise(u=>setTimeout(u,30))}};let[l,c,h]=gp(),f=Mn.some(u=>u.id===ap[0])?ap:[Mn[0]?.id,"robot"];await sa(l||f[0],c||(l?"robot":f[1]),h)}F_();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */

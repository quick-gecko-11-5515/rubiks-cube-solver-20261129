// MIT License - Copyright (c) 2026 rubiks-solver contributors
import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
import{join as jn}from'node:path';
const I8=n=>new Int8Array(n),U8=n=>new Uint8Array(n),U16=n=>new Uint16Array(n),I32=n=>new Int32Array(n),
F='URFDLB',CL=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'],EL=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'],
FV={U:[0,1,0],R:[1,0,0],F:[0,0,1],D:[0,-1,0],L:[-1,0,0],B:[0,0,-1]},
FB=[[[0,1,0],[1,0,0],[0,0,1]],[[1,0,0],[0,0,-1],[0,-1,0]],[[0,0,1],[1,0,0],[0,-1,0]],[[0,-1,0],[1,0,0],[0,0,-1]],[[-1,0,0],[0,0,1],[0,-1,0]],[[0,0,-1],[-1,0,0],[0,-1,0]]],
vf=v=>v[0]>0?'R':v[0]<0?'L':v[1]>0?'U':v[1]<0?'D':v[2]>0?'F':'B',
fi=(c,p)=>{const k=F.indexOf(c),[n,r,d]=FB[k],x=p[0]-n[0],y=p[1]-n[1],z=p[2]-n[2];return k*9+(x*d[0]+y*d[1]+z*d[2]+1)*3+x*r[0]+y*r[1]+z*r[2]+1;},
CF=CL.map(l=>{const a=FV[l[0]],b=FV[l[1]],c=FV[l[2]],p=[a[0]+b[0]+c[0],a[1]+b[1]+c[1],a[2]+b[2]+c[2]];return[fi(l[0],p),fi(l[1],p),fi(l[2],p)];}),
EF=EL.map(l=>{const a=FV[l[0]],b=FV[l[1]],p=[a[0]+b[0],a[1]+b[1],a[2]+b[2]];return[fi(l[0],p),fi(l[1],p)];}),
pf=s=>{const cp=I8(8),co=I8(8),ep=I8(12),eo=I8(12);for(let i=0;i<8;i++){let o=0;while(o<3&&s[CF[i][o]]!='U'&&s[CF[i][o]]!='D')o++;cp[i]=CL.indexOf(s[CF[i][o]]+s[CF[i][(o+1)%3]]+s[CF[i][(o+2)%3]]);co[i]=o;}for(let i=0;i<12;i++){const a=s[EF[i][0]],b=s[EF[i][1]],j=EL.indexOf(a+b);j>=0?(ep[i]=j):(ep[i]=EL.indexOf(b+a),eo[i]=1);}return{cp,co,ep,eo};},
mul=(a,b)=>{const cp=I8(8),co=I8(8),ep=I8(12),eo=I8(12);for(let i=0;i<8;i++){const k=b.cp[i],x=a.co[k],y=b.co[i];cp[i]=a.cp[k];co[i]=x<3&&y<3?x+y-(x+y>=3?3:0):x<3?x+y-(x+y>=6?3:0):y<3?x-y+(x-y<3?3:0):x-y+(x-y<0?3:0);}for(let i=0;i<12;i++){const k=b.ep[i];ep[i]=a.ep[k];eo[i]=a.eo[k]^b.eo[i];}return{cp,co,ep,eo};},
inv=a=>{const cp=I8(8),co=I8(8),ep=I8(12),eo=I8(12);for(let i=0;i<8;i++){const k=a.cp[i],o=a.co[i];cp[k]=i;co[k]=o>=3?o:o?3-o:0;}for(let i=0;i<12;i++){ep[a.ep[i]]=i;eo[a.ep[i]]=a.eo[i];}return{cp,co,ep,eo};},
eq=(a,b)=>{for(let i=0;i<8;i++)if(a.cp[i]!=b.cp[i]||a.co[i]!=b.co[i])return 0;for(let i=0;i<12;i++)if(a.ep[i]!=b.ep[i]||a.eo[i]!=b.eo[i])return 0;return 1;},
ID={cp:I8([0,1,2,3,4,5,6,7]),co:I8(8),ep:I8([0,1,2,3,4,5,6,7,8,9,10,11]),eo:I8(12)},
ct=(fn,det,ff)=>{const cp=I8([0,1,2,3,4,5,6,7]),co=I8(8),ep=I8([0,1,2,3,4,5,6,7,8,9,10,11]),eo=I8(12),mf=c=>vf(fn(FV[c]));for(let i=0;i<8;i++){const l=CL[i];if(ff&&!l.includes(ff))continue;const t=[mf(l[0]),mf(l[1]),mf(l[2])];for(let j=0;j<8;j++){const c=CL[j];if(t.includes(c[0])&&t.includes(c[1])&&t.includes(c[2])){cp[j]=i;co[j]=c.indexOf(t[0])+(det<0?3:0);break;}}}for(let i=0;i<12;i++){const l=EL[i];if(ff&&!l.includes(ff))continue;const t=[mf(l[0]),mf(l[1])];for(let j=0;j<12;j++){const e=EL[j];if(e[0]==t[0]&&e[1]==t[1]){ep[j]=i;break;}if(e[0]==t[1]&&e[1]==t[0]){ep[j]=i;eo[j]=1;break;}}}return{cp,co,ep,eo};},
rcw=n=>v=>{const d=v[0]*n[0]+v[1]*n[1]+v[2]*n[2];return[d*n[0]+v[1]*n[2]-v[2]*n[1],d*n[1]+v[2]*n[0]-v[0]*n[2],d*n[2]+v[0]*n[1]-v[1]*n[0]];},
MV=[];
for(let f=0;f<6;f++){const a=ct(rcw(FV[F[f]]),1,F[f]),b=mul(a,a);MV.push(a,b,mul(b,a));}
const MI=I8(18),mn=m=>F[m/3|0]+['','2',"'"][m%3];
for(let f=0;f<6;f++)MI[f*3]=f*3+2,MI[f*3+1]=f*3+1,MI[f*3+2]=f*3;
const SU=ct(([x,y,z])=>[y,z,x],1),SUI=inv(SU),SU2=mul(SU,SU),SU2I=inv(SU2),SF=ct(([x,y,z])=>[-x,-y,z],1),SU4=ct(([x,y,z])=>[-z,y,x],1),SLR=ct(([x,y,z])=>[-x,y,z],-1),
u1=I8(18),u2=I8(18),ui1=I8(18),ui2=I8(18);
for(let m=0;m<18;m++)u1[m]=MV.findIndex(x=>eq(x,mul(mul(SU,MV[m]),SUI)));
for(let m=0;m<18;m++)u2[m]=u1[u1[m]],ui1[u1[m]]=m,ui2[u2[m]]=m;
const SYM=[];
for(let i=0,c=ID;i<16;i++){SYM.push(c);c=mul(c,SLR);if(i&1)c=mul(c,SU4);if((i&7)==7)c=mul(c,SF);}
const sI=I8(16),sM=I8(256),mc0=I8(288),mc1=I8(288),mc2=I8(288);
for(let i=0;i<16;i++){sI[i]=SYM.findIndex(s=>eq(s,inv(SYM[i])));for(let j=0;j<16;j++)sM[i*16+j]=SYM.findIndex(s=>eq(s,mul(SYM[i],SYM[j])));}
for(let s=0;s<16;s++)for(let m=0;m<18;m++)mc0[s*18+m]=MV.findIndex(x=>eq(x,mul(mul(SYM[s],MV[m]),SYM[sI[s]])));
for(let s=0;s<16;s++)for(let m=0;m<18;m++)mc1[s*18+m]=mc0[s*18+u1[m]],mc2[s*18+m]=mc0[s*18+u2[m]];
const C=Array.from({length:13},()=>I32(13)),FA=[1,1,2,6,24,120,720,5040,40320];
for(let n=0;n<=12;n++){C[n][0]=1;for(let k=1;k<=n;k++)C[n][k]=C[n-1][k-1]+C[n-1][k];}
const gTw=c=>{let r=0;for(let i=0;i<7;i++)r=r*3+c.co[i];return r;},
sTw=(c,t)=>{let s=0;for(let i=6;i>=0;i--){const v=t%3;t=t/3|0;c.co[i]=v;s+=v;}c.co[7]=(3-s%3)%3;},
gFl=c=>{let r=0;for(let i=0;i<11;i++)r=r<<1|c.eo[i];return r;},
sFl=(c,f)=>{let s=0;for(let i=10;i>=0;i--){const v=f&1;f>>=1;c.eo[i]=v;s^=v;}c.eo[11]=s;},
gSl=c=>{let r=0,x=0;for(let i=11;i>=0;i--)if(c.ep[i]>=8)r+=C[11-i][++x];return r;},
sSl=(c,s)=>{let x=3,e=0;for(let i=0;i<12;i++){const v=C[11-i][x+1];s>=v?(c.ep[i]=11-x,s-=v,x--):c.ep[i]=e++;}},
gP=(a,n)=>{let r=0;for(let i=0;i<n;i++){let k=0;for(let j=i+1;j<n;j++)if(a[j]<a[i])k++;r=r*(n-i)+k;}return r;},
sP=(a,n,x)=>{const p=[0,1,2,3,4,5,6,7];for(let i=0;i<n;i++){const f=FA[n-1-i],q=x/f|0;x-=q*f;a[i]=p[q];for(let j=q;j<n-1-i;j++)p[j]=p[j+1];}},
P2=[0,1,2,4,7,9,10,11,13,16],IP2=U8(18);
for(const m of P2)IP2[m]=1;
const twM=U16(2187*18),flM=U16(2048*18),slM=U16(495*18),twC=U16(2187*16),slC=U16(495*16),flP=U16(2048*16),sfX=U16(495*16),cpM=U16(40320*10),epM=U16(40320*10),s2M=U8(240);
{const t={cp:I8([0,1,2,3,4,5,6,7]),co:I8(8),ep:I8([0,1,2,3,4,5,6,7,8,9,10,11]),eo:I8(12)};
for(let i=0;i<2187;i++){sTw(t,i);for(let m=0;m<18;m++)twM[i*18+m]=gTw(mul(t,MV[m]));for(let s=0;s<16;s++)twC[i*16+s]=gTw(mul(mul(SYM[s],t),SYM[sI[s]]));}
t.co.fill(0);
for(let i=0;i<2048;i++){sFl(t,i);for(let m=0;m<18;m++)flM[i*18+m]=gFl(mul(t,MV[m]));for(let s=0;s<16;s++){const e=SYM[sI[s]].ep;let r=0;for(let k=0;k<11;k++)r=r<<1|t.eo[e[k]];flP[i*16+s]=r;}}
t.eo.fill(0);
for(let i=0;i<495;i++){sSl(t,i);for(let m=0;m<18;m++)slM[i*18+m]=gSl(mul(t,MV[m]));for(let s=0;s<16;s++){const c=mul(mul(SYM[s],t),SYM[sI[s]]);slC[i*16+s]=gSl(c);sfX[i*16+s]=gFl(c);}}
const p8=I8(8),n8=I8(8),p4=I8(4),n4=I8(4),me2=P2.map(m=>MV[m].ep),mc2_=P2.map(m=>MV[m].cp);
for(let i=0;i<24;i++){sP(p4,4,i);for(let j=0;j<10;j++){const e=me2[j];for(let k=0;k<4;k++)n4[k]=p4[e[8+k]-8];s2M[i*10+j]=gP(n4,4);}}
for(let i=0;i<40320;i++){sP(p8,8,i);for(let j=0;j<10;j++){const c=mc2_[j],e=me2[j];for(let k=0;k<8;k++)n8[k]=p8[c[k]];cpM[i*10+j]=gP(n8,8);for(let k=0;k<8;k++)n8[k]=p8[e[k]];epM[i*10+j]=gP(n8,8);}}}
const bfs=(sz,nm,st)=>{const d=U8(sz).fill(255),q=I32(sz);let h=0,tl=1;d[0]=0;while(h<tl){const u=q[h++],nd=d[u]+1;for(let m=0;m<nm;m++){const v=st(u,m);if(d[v]==255)d[v]=nd,q[tl++]=v;}}return d;},
pTw=bfs(2187,18,(u,m)=>twM[u*18+m]),
pCS=bfs(40320*24,10,(u,j)=>{const c=u/24|0;return cpM[c*10+j]*24+s2M[(u-c*24)*10+j];}),
pES=bfs(40320*24,10,(u,j)=>{const e=u/24|0;return epM[e*10+j]*24+s2M[(u-e*24)*10+j];}),
fsR=I32(495*2048).fill(-1),fsS=I32(64430),fsSS=U16(64430);
let nFs=0;
for(let sl=0;sl<495;sl++)for(let fl=0;fl<2048;fl++){const rw=sl<<11|fl;if(fsR[rw]!=-1)continue;const c=nFs++;fsS[c]=rw;let sf=0;for(let s=0;s<16;s++){const r2=slC[sl*16+s]<<11|(flP[fl*16+s]^sfX[sl*16+s]);if(r2==rw)sf|=1<<s;if(fsR[r2]==-1)fsR[r2]=c<<4|s;}fsSS[c]=sf;}
const fsM=I32(nFs*18);
for(let c=0;c<nFs;c++){const rw=fsS[c],sl=rw>>11,fl=rw&2047;for(let m=0;m<18;m++){const v=fsR[slM[sl*18+m]<<11|flM[fl*18+m]];fsM[c*18+m]=(v&~15)|sI[v&15];}}
const tmB=U16(288*2187),tmT=U16(2187*288);
for(let m=0;m<18;m++)for(let s=0;s<16;s++){const ms=m<<4|s,b=ms*2187;for(let t=0;t<2187;t++){const v=twC[twM[t*18+m]*16+s];tmB[b+t]=v;tmT[t*288+ms]=v;}}
const pFs=bfs(nFs,18,(u,m)=>fsM[u*18+m]>>4),prun=U8((nFs*2187+1)>>1).fill(0xaa),gPr=i=>prun[i>>1]>>((i&1)<<2)&15;
prun[0]=0xa0;
{const at=U16(2187);let cq=I32(1);
for(let d=0;d<=6;d++){const nd=d+1,nq=I32(d<5?cq.length*18+16:9e5);let ql=0;for(let qi=0;qi<cq.length;qi++){const x=cq[qi],fs=x/2187|0,t=x-fs*2187,fb=fs*18;for(let m=0;m<18;m++){const mv=fsM[fb+m],nf=mv>>4,sy=mv&15,nt=tmB[(m<<4|sy)*2187+t],nx=nf*2187+nt,bi=nx>>1,sh=(nx&1)<<2;if((prun[bi]>>sh&15)==10){prun[bi]=prun[bi]&~(15<<sh)|nd<<sh;if(d<6)nq[ql++]=nx;const sf=fsSS[nf];if(sf!=1)for(let s=1;s<16;s++)if(sf>>s&1){const nx2=nf*2187+twC[nt*16+s],b2=nx2>>1,s2=(nx2&1)<<2;if((prun[b2]>>s2&15)==10){prun[b2]=prun[b2]&~(15<<s2)|nd<<s2;if(d<6)nq[ql++]=nx2;}}}}}cq=nq.subarray(0,ql);}
for(let d=7;d<=8;d++){const nd=d+1;for(let fs=0;fs<nFs;fs++){const sb=fs*2187;let cnt=0;for(let t=0;t<2187;t++)if((prun[(sb+t)>>1]>>(((sb+t)&1)<<2)&15)==d)at[cnt++]=t;if(!cnt)continue;const fb=fs*18;for(let m=0;m<18;m++){const mv=fsM[fb+m],nf=mv>>4,sy=mv&15,db=nf*2187,tb=(m<<4|sy)*2187,sf=fsSS[nf];if(sf==1)for(let i=0;i<cnt;i++){const nx=db+tmB[tb+at[i]],bi=nx>>1,sh=(nx&1)<<2;if((prun[bi]>>sh&15)==10)prun[bi]=prun[bi]&~(15<<sh)|nd<<sh;}else for(let i=0;i<cnt;i++){const nt=tmB[tb+at[i]],nx=db+nt,bi=nx>>1,sh=(nx&1)<<2;if((prun[bi]>>sh&15)==10){prun[bi]=prun[bi]&~(15<<sh)|nd<<sh;for(let s=1;s<16;s++)if(sf>>s&1){const nx2=db+twC[nt*16+s],b2=nx2>>1,s2=(nx2&1)<<2;if((prun[b2]>>s2&15)==10)prun[b2]=prun[b2]&~(15<<s2)|nd<<s2;}}}}}}}
const N1=Array.from({length:7},(_,l)=>{const a=[];for(let f=0;f<6;f++)if(l==6||f!=l&&f!=l-3)for(let p=0;p<3;p++)a.push(f*3+p);return I8(a);}),
N2=Array.from({length:7},(_,l)=>{const a=[];for(let j=0;j<10;j++){const f=P2[j]/3|0;if(l==6||f!=l&&f!=l-3)a.push(j);}return I8(a);}),
mCp=MV.map(m=>m.cp),mEp=MV.map(m=>m.ep),r3l=[];
for(let p=0;p<3;p++)for(const f of[0,3,1,4,2,5]){const m0=f*3+p,n1=N1[f];for(let i=0;i<n1.length;i++){const m1=n1[i],n2=N1[m1/3|0];for(let j=0;j<n2.length;j++)r3l.push(m0<<10|m1<<5|n2[j]);}}
const R3=I32(r3l),
sc=c=>{const v=fsR[gSl(c)<<11|gFl(c)],fs=v>>4,sy=sI[v&15],tw=twC[gTw(c)*16+sy];return{fs,sy,tw,h:gPr(fs*2187+tw)};},
mkSt=(id,b)=>{if(eq(b,ID))return{id,vs:[],lb:0,bm:[],bl:0,tn:0,ex:1};const bi=inv(b),vs=[];for(let iv=0;iv<2;iv++){const c0=iv?bi:b,c1=mul(mul(SU,c0),SUI),c2=mul(mul(SU2,c0),SU2I),cs=[c0,c1,c2],cr=cs.map(sc);for(let ax=0;ax<3;ax++)vs.push({ax,iv,c:cs[ax],f0:cr[ax].fs,s0:cr[ax].sy,t0:cr[ax].tw,f1:cr[(ax+1)%3].fs,s1:cr[(ax+1)%3].sy,t1:cr[(ax+1)%3].tw,f2:cr[(ax+2)%3].fs,s2:cr[(ax+2)%3].sy,t2:cr[(ax+2)%3].tw,h0:cr[ax].h,d1:0,i3:0,dn:0});}return{id,vs,lb:Math.max(vs[0].h0,vs[1].h0,vs[2].h0),bm:null,bl:30,tn:0,ex:0};},
pt=I8(32),tC=I8(8),cC=I8(8),tE=I8(12),cE=I8(12),s2a=I8(4),
mb=(m,ax,iv)=>{const o=m.slice();if(iv){o.reverse();for(let i=0;i<o.length;i++)o[i]=MI[o[i]];}if(ax==1)for(let i=0;i<o.length;i++)o[i]=ui1[o[i]];else if(ax==2)for(let i=0;i<o.length;i++)o[i]=ui2[o[i]];return o;};
function runChunk(st,cn){
if(st.ex)return 0;
let tu=0,p2n=0,p2l=6e3,vn=0,vl=0,cv=null;
function d2(dp,tg,cp,ep,s2,ls){
if(++p2n>p2l)return 0;
vn++;if(!tg)return!(cp|ep|s2);
const rm=tg-1,nx=N2[ls];
for(let i=0;i<nx.length;i++){const j=nx[i],nc=cpM[cp*10+j],ns=s2M[s2*10+j];if(pCS[nc*24+ns]>rm)continue;const ne=epM[ep*10+j];if(pES[ne*24+ns]>rm)continue;pt[dp]=P2[j];if(d2(dp+1,rm,nc,ne,ns,P2[j]/3|0))return 1;if(p2n>p2l)return 0;}
return 0;
}
function tp2(d1){
const c2=st.bm?(d1<=8?13:10):18,mx=Math.min(st.bl-1-d1,c2);if(mx<0)return;
p2l=st.bm?(d1<=8?2e4:6e3):2e5;
const c=cv.c;for(let k=0;k<8;k++)cC[k]=c.cp[k];for(let k=0;k<12;k++)cE[k]=c.ep[k];
for(let i=0;i<d1;i++){const m=pt[i],a=mCp[m],e=mEp[m];for(let k=0;k<8;k++)tC[k]=cC[a[k]];for(let k=0;k<8;k++)cC[k]=tC[k];for(let k=0;k<12;k++)tE[k]=cE[e[k]];for(let k=0;k<12;k++)cE[k]=tE[k];}
for(let k=0;k<4;k++)s2a[k]=cE[8+k]-8;
const s2=gP(s2a,4),cp=gP(cC,8);let dm=pCS[cp*24+s2];if(dm>mx)return;
const ep=gP(cE,8),de=pES[ep*24+s2];if(de>dm)dm=de;if(dm>mx)return;
const ls=d1?pt[d1-1]/3|0:6;p2n=0;
for(let k=dm;k<=Math.min(st.bl-1-d1,c2);k++){if(d2(d1,k,cp,ep,s2,ls)){st.bl=d1+k;st.bm=mb(Array.from(pt.subarray(0,st.bl)),cv.ax,cv.iv);return;}if(p2n>p2l)return;}
}
function dfs(dp,tg,f0,s0,t0,f1,s1,t1,f2,s2,t2,ls){
vn++;const r1=tg-1,rt=st.bl-2-dp;if(rt<r1)return;
const nx=N1[ls],fb0=f0*18,mb0=s0*18,tb0=t0*288;
if(!r1){for(let i=0;i<nx.length;i++){const m0=nx[i];if(IP2[m0])continue;const cm=mc0[mb0+m0],mv=fsM[fb0+cm];if(mv>=16||tmT[tb0+(cm<<4|mv&15)])continue;pt[dp]=m0;tp2(dp+1);if(st.bl<=dp+1)return;}return;}
const fb1=f1*18,mb1=s1*18,tb1=t1*288,fb2=f2*18,mb2=s2*18,tb2=t2*288;
for(let i=0;i<nx.length;i++){
const m0=nx[i],c0=mc0[mb0+m0],v0=fsM[fb0+c0],nf0=v0>>4;
if(r1<=7&&pFs[nf0]>r1)continue;
const q0=v0&15,nt0=tmT[tb0+(c0<<4|q0)];
if(r1<=6&&pTw[nt0]>r1)continue;
if(r1<10){const x=nf0*2187+nt0;if((prun[x>>1]>>((x&1)<<2)&15)>r1)continue;}
const c1=mc1[mb1+m0],v1=fsM[fb1+c1],nf1=v1>>4;
if(rt<=7&&pFs[nf1]>rt)continue;
const q1=v1&15,nt1=tmT[tb1+(c1<<4|q1)];
if(rt<=6&&pTw[nt1]>rt)continue;
if(rt<10){const x=nf1*2187+nt1;if((prun[x>>1]>>((x&1)<<2)&15)>rt)continue;}
const c2=mc2[mb2+m0],v2=fsM[fb2+c2],nf2=v2>>4;
if(rt<=7&&pFs[nf2]>rt)continue;
const q2=v2&15,nt2=tmT[tb2+(c2<<4|q2)];
if(rt<=6&&pTw[nt2]>rt)continue;
if(rt<10){const x=nf2*2187+nt2;if((prun[x>>1]>>((x&1)<<2)&15)>rt)continue;}
pt[dp]=m0;dfs(dp+1,r1,nf0,sM[q0*16+s0],nt0,nf1,sM[q1*16+s1],nt1,nf2,sM[q2*16+s2],nt2,m0/3|0);
if(st.bl<=dp+tg)return;
}
}
const spv=Math.max(25e3,cn/6|0);
while(tu<cn){
if(st.bl<=st.lb){st.ex=1;break;}
let pv=null;
for(let vi=0;vi<6;vi++){const v=st.vs[vi];while(!v.dn&&v.d1<v.h0)v.d1++,v.i3=0;if(v.d1>=st.bl)v.dn=1;if(!v.dn&&(!pv||v.d1<pv.d1||v.d1==pv.d1&&v.i3<pv.i3))pv=v;}
if(!pv){st.ex=1;break;}
cv=pv;const d1=pv.d1;vn=0;vl=Math.min(spv,cn-tu);
if(!d1){tp2(0);pv.d1++;pv.i3=0;}
else if(d1<=2){dfs(0,d1,pv.f0,pv.s0,pv.t0,pv.f1,pv.s1,pv.t1,pv.f2,pv.s2,pv.t2,6);pv.d1++;pv.i3=0;}
else{
const r1=d1-3;
while(pv.i3<R3.length&&vn<vl&&d1<st.bl){
const cd=R3[pv.i3++],m0=cd>>10,m1=cd>>5&31,m2=cd&31,rt=st.bl-4;if(rt<r1)continue;
let f0=pv.f0,s0=pv.s0,t0=pv.t0,f1=pv.f1,s1=pv.s1,t1=pv.t1,f2=pv.f2,s2=pv.s2,t2=pv.t2;
for(const mv of[m0,m1,m2]){
let c=mc0[s0*18+mv],v=fsM[f0*18+c],q=v&15;f0=v>>4;t0=tmT[t0*288+(c<<4|q)];s0=sM[q*16+s0];
c=mc1[s1*18+mv];v=fsM[f1*18+c];q=v&15;f1=v>>4;t1=tmT[t1*288+(c<<4|q)];s1=sM[q*16+s1];
c=mc2[s2*18+mv];v=fsM[f2*18+c];q=v&15;f2=v>>4;t2=tmT[t2*288+(c<<4|q)];s2=sM[q*16+s2];
}
if(!r1){if(IP2[m2]||f0||t0)continue;}else if(r1<10&&gPr(f0*2187+t0)>r1)continue;
if(rt<10&&(gPr(f1*2187+t1)>rt||gPr(f2*2187+t2)>rt))continue;
pt[0]=m0;pt[1]=m1;pt[2]=m2;r1?dfs(3,r1,f0,s0,t0,f1,s1,t1,f2,s2,t2,m2/3|0):tp2(3);
}
if(pv.i3>=R3.length||d1>=st.bl)pv.d1++,pv.i3=0;
}
tu+=vn||1;
}
st.tn+=tu;return tu;
}
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR??'/output',
sts=rd(IN).sort().map(id=>mkSt(id,pf(rf(jn(IN,id,'cube.txt'),'utf8').trim())));
for(const s of sts){runChunk(s,3e5);while(!s.bm&&!s.ex)runChunk(s,3e5);}
let pl=Math.max(0,22e6-sts.reduce((a,s)=>a+s.tn,0));
while(pl>0){
let pk=-1,bp=-1e9;
for(let i=0;i<sts.length;i++){
const s=sts[i];if(s.ex)continue;
let md=99;for(const v of s.vs)if(!v.dn&&v.d1<md)md=v.d1;
const g=Math.max(0,s.bl-14),pr=(md<=13?(14-md)*5:0)+g*g*0.5-s.tn/15e5;
if(pr>bp)bp=pr,pk=i;
}
if(pk<0)break;
pl-=runChunk(sts[pk],Math.min(pl,3e5))||1;
}
for(const s of sts){mk(jn(OUT,s.id),{recursive:true});wf(jn(OUT,s.id,'solution.txt'),(s.bm??[]).map(mn).join(' ')+'\n');}

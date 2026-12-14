function cube(alg){
 const stickers=[]
 for(let a=0;a<3;a++)for(let s of [-1,1])for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
 let p=[0,0,0],n=[0,0,0];p[a]=n[a]=s;p[(a+1)%3]=i;p[(a+2)%3]=j
 stickers.push({p,n,c:2*a+(s>0),pair:p[0]==1&&p[2]==1&&p[1]<=0})
 }
 for(let move of alg.trim().split(/ +/)){
 let ch=move[0],a=['RLrlMx','UDudy','FBfbS'].findIndex(g=>g.includes(ch)),s='LldDMbB'.includes(ch)?-1:1
 if(a<0)throw Error(move)
 let b=(a+1)%3,d=(a+2)%3
 for(let {p,n} of stickers){
 if('xy'.includes(ch)||('MS'.includes(ch)?p[a]==0:p[a]*s>=(ch==ch.toLowerCase()?0:1)))
 for(let t=move.includes('2')?2:move.includes("'")?3:1;t;t--)for(let v of [p,n])[v[b],v[d]]=[s*v[d],-s*v[b]]
 }
 }
 return stickers
}

// Run: node tests/production.test.cjs (Node 18+)
const fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..");
const prefix=["production.js","finite-core.js","adventures/midnight.js","adventures/last-train.js","studio-store.js"].map(p=>fs.readFileSync(path.join(root,p),"utf8")).join("\n")+"\nreturn {P:FiniteProduction,M:FiniteMedia,S:FiniteStudio,validate,sample,lastTrain,blank};";
const load=ls=>new Function("localStorage",prefix)(ls),print=console.log;
const mem={};const ls={getItem:k=>mem[k]??null,setItem:(k,v)=>mem[k]=v,removeItem:k=>delete mem[k]};
const api=load(ls);const P=api.P,S=api.S,M=api.M;let count=0;function check(n,b){if(!b)throw Error(n);count++;print("PASS "+n)}
check("both built-ins validate",api.validate(api.sample)&&api.validate(api.lastTrain));
check("reject remote/traversal/mismatched media",!P.asset("https://example.com/a.png","art")&&!P.asset("assets/../x.png","art")&&!P.asset("assets/x.mp3","map"));
const st=api.blank(api.sample),p=P.ensure(st);check("untouched session not archived",!S.hasWork(st));p.party.push(P.partyMember("A",20,10,"a"),P.partyMember("B",12,15,"b"));check("party-only work protected",S.hasWork(st));check("initiative advances round",P.advance(p)==="b"&&P.advance(p)==="a"&&P.advance(p)==="b"&&p.round===2);check("HP clamped",P.changeHP(p.party[0],-99)===0&&P.changeHP(p.party[0],99)===20);check("deterministic dice",P.roll(20,2,-2,()=>.5).total===20);
const scene=api.sample.beats[1].scenes[0],map=P.descriptor(p,scene,"map");check("map descriptor",map.path==="assets/scenes/archive-map.svg");const packet=P.publicPacket(scene,"map",map);check("public map excludes secrets",!Object.hasOwn(packet,"npcs")&&!Object.hasOwn(packet,"secret")&&packet.narration==="");check("handout publication",P.publicPacket(scene,"handout",null,scene.production.handouts[0]).title==="Ledger fragment");
p.media[scene.id]={map:{key:"local-1"}};check("local map overrides authored reference",P.descriptor(p,scene,"map").key==="local-1");check("PNG allowed",M.checkFile({type:"image/png",size:10},"map"));let denied=false;try{M.checkFile({type:"image/svg+xml",size:10},"map")}catch{denied=true}check("untrusted SVG upload rejected",denied);const snapshot=S.archive(st,1000);check("pre-session archive preserves party",snapshot.state.production.party.length===2&&S.history().length===1);S.publishPacket(packet);check("player packet stored",S.player().mode==="map");S.clearPlayer();check("blank display",S.player()===null);
print(count+" checks passed.");

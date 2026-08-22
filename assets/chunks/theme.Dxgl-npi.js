import{i as ke,h as Q,c as I,d as Z,u as te,o as K,w as L,n as Ce,a as n,b as r,e,f as S,g as w,j as N,k as j,F as q,r as _,l as R,t as y,m as ge,p as k,q as T,v as Be,s as U,x as xe,y as M,z as Se,A as X,B as G,C as re,D as je}from"./framework.BqPoLL9I.js";/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=h=>h==="";/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne=(...h)=>h.filter((s,p,c)=>!!s&&s.trim()!==""&&c.indexOf(s)===p).join(" ").trim();/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=h=>h.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ze=h=>h.replace(/^([A-Z])|[\s-_]+(\w)/g,(s,p,c)=>c?c.toUpperCase():p.toLowerCase());/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ae=h=>{const s=ze(h);return s.charAt(0).toUpperCase()+s.slice(1)};/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe=Symbol("lucide-icons");function _e(){return ke(qe,{})}/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=({name:h,iconNode:s,"icon-node":p,absoluteStrokeWidth:c,"absolute-stroke-width":u,strokeWidth:i,"stroke-width":m,size:t,color:o,...l},{slots:a})=>{const{size:b,color:g,strokeWidth:d=2,absoluteStrokeWidth:v=!1,class:f=""}=_e(),C=I(()=>{const x=ie(c)||ie(u)||c===!0||u===!0||v===!0,z=i||m||d||$["stroke-width"];return x?Number(z)*24/Number(t??b??$.width):z});return Q("svg",{...$,...l,width:t??b??$.width,height:t??b??$.height,stroke:o??g??$.stroke,"stroke-width":C.value,class:Ne("lucide",f,...h?[`lucide-${le(Ae(h))}-icon`,`lucide-${le(h)}`]:["lucide-icon"])},[...(s??p??[]).map(x=>Q(...x)),...a.default?[a.default()]:[]])};/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=(h,s)=>(p,{slots:c,attrs:u})=>Q(Ie,{...u,...p,iconNode:s,name:h},c.default?{default:c.default}:void 0);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ze=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]],Te=B("archive",Ze);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pe=[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]],Me=B("arrow-left-right",Pe);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const He=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],be=B("arrow-left",He);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],F=B("arrow-right",Ke);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ue=[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]],$e=B("book-open",Ue);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const De=[["path",{d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",key:"ezmyqa"}],["path",{d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",key:"e1hn23"}]],Re=B("braces",De);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 13h.01",key:"1sbv64"}],["path",{d:"M12 13h.01",key:"y0uutt"}],["path",{d:"M16 13h.01",key:"wip0gl"}],["path",{d:"M8 17h.01",key:"p3bg7i"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M16 17h.01",key:"ql8jdd"}]],oe=B("calendar-days",Oe);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}]],ye=B("calendar",Je);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Ge=B("chevron-left",We);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Xe=B("chevron-right",Le);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],Ye=B("code-xml",Ee);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ve=[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]],Qe=B("code",Ve);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=[["path",{d:"m15 15 6 6",key:"1s409w"}],["path",{d:"m15 9 6-6",key:"ko1vev"}],["path",{d:"M21 16v5h-5",key:"1ck2sf"}],["path",{d:"M21 8V3h-5",key:"1qoq8a"}],["path",{d:"M3 16v5h5",key:"1t08am"}],["path",{d:"m3 21 6-6",key:"wwnumi"}],["path",{d:"M3 8V3h5",key:"1ln10m"}],["path",{d:"M9 9 3 3",key:"v551iv"}]],et=B("expand",Fe);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}]],ot=B("file-code",tt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]],ae=B("folder-open",at);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt=[["circle",{cx:"12",cy:"18",r:"3",key:"1mpf1b"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9",key:"1uq4wg"}],["path",{d:"M12 12v3",key:"158kv8"}]],st=B("git-fork",nt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],it=B("globe",rt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=[["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 12h18",key:"1i2n21"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]],pt=B("grid-2x2",lt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut=[["path",{d:"M6 12h12",key:"8npq4p"}],["path",{d:"M6 20V4",key:"1w1bmo"}],["path",{d:"M18 20V4",key:"o2hl4u"}]],ct=B("heading",ut);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ht=[["path",{d:"M10 8h.01",key:"1r9ogq"}],["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M14 8h.01",key:"1primd"}],["path",{d:"M16 12h.01",key:"1l6xoz"}],["path",{d:"M18 8h.01",key:"emo2bl"}],["path",{d:"M6 8h.01",key:"x9i8wu"}],["path",{d:"M7 16h10",key:"wp8him"}],["path",{d:"M8 12h.01",key:"czm47f"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}]],dt=B("keyboard",ht);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]],gt=B("languages",mt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],yt=B("menu",bt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ft=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]],E=B("message-square",ft);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],wt=B("minimize",vt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Ct=B("play",kt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bt=[["path",{d:"M2 3h20",key:"91anmk"}],["path",{d:"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3",key:"2k9sn8"}],["path",{d:"m7 21 5-5 5 5",key:"bip4we"}]],pe=B("presentation",Bt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xt=[["path",{d:"M4 11a9 9 0 0 1 9 9",key:"pv89mb"}],["path",{d:"M4 4a16 16 0 0 1 16 16",key:"k0647b"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]],St=B("rss",xt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jt=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Nt=B("search",jt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zt=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],At=B("share-2",zt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qt=[["path",{d:"M12 3v18",key:"108xh3"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}]],_t=B("table",qt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const It=[["path",{d:"M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z",key:"16rjxf"}],["path",{d:"M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193",key:"178nd4"}],["circle",{cx:"10.5",cy:"6.5",r:".5",fill:"currentColor",key:"12ikhr"}]],ne=B("tags",It);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zt=[["path",{d:"M12 4v16",key:"1654pz"}],["path",{d:"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2",key:"e0r10z"}],["path",{d:"M9 20h6",key:"s66wpe"}]],Tt=B("type",Zt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pt=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],Mt=B("wrench",Pt);/**
 * @license @lucide/vue v1.33.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ht=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Kt=B("x",Ht),D=[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2020-03-24-mysql-function-procedure-to-generate-serial-number.md",relativePath:"blog/2020/03/24/mysql-function-procedure-to-generate-serial-number.md",title:"mysql function procedure trigger to generate serial number",date:"2020-03-24 22:27:44 +0800",year:"2020",month:"03",day:"24",slug:"mysql-function-procedure-to-generate-serial-number",route:"/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",url:"http://blog.w3cub.com/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",categories:["mysql"],tags:["mysql","function","procedure"],comments:!0,layout:"post",excerpt:`Today, we show some useful mysql code about procedure, function and trigger.


## 1. generate serial number by table name using \`function\`
  
rule: prefix + timestr + sequence number`,excerptHtml:`<p>Today, we show some useful mysql code about procedure, function and trigger.</p>
<h2>1. generate serial number by table name using <code>function</code></h2>
<p>rule: prefix + timestr + sequence number</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2020-03-13-group-concat-scences-to-be-used.md",relativePath:"blog/2020/03/13/group-concat-scences-to-be-used.md",title:"group_concat scences to be used",date:"2020-03-13 15:44:47 +0800",year:"2020",month:"03",day:"13",slug:"group-concat-scences-to-be-used",route:"/blog/2020/03/13/group-concat-scences-to-be-used/",url:"http://blog.w3cub.com/blog/2020/03/13/group-concat-scences-to-be-used/",categories:["mysql"],tags:["mysql","groupby","group_concat"],comments:!0,layout:"post",excerpt:`group_concat 只能与groupby连用，分组查询常用场景


场景一：

用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。


场景二：

文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。`,excerptHtml:`<p>group_concat 只能与groupby连用，分组查询常用场景</p>
<p>场景一：</p>
<p>用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。</p>
<p>场景二：</p>
<p>文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2019-07-01-ssr-types.md",relativePath:"blog/2019/07/01/ssr-types.md",title:"浅谈服务端渲染(SSR)的几种形式",date:"2019-07-01 16:48:43 +0800",year:"2019",month:"07",day:"01",slug:"ssr-types",route:"/blog/2019/07/01/ssr-types/",url:"http://blog.w3cub.com/blog/2019/07/01/ssr-types/",categories:["javascript"],tags:["javascript","node","ssr"],comments:!0,layout:"post",excerpt:"在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。\n```\nassign->('data', $data)\n```\n这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。",excerptHtml:`<p>在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。</p>
<pre><code>assign-&gt;('data', $data)
</code></pre>
<p>这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2019-04-01-js-confusion.md",relativePath:"blog/2019/04/01/js-confusion.md",title:"javascript混淆与解混淆的那些事儿",date:"2019-04-01 13:48:43 +0800",year:"2019",month:"04",day:"01",slug:"js-confusion",route:"/blog/2019/04/01/js-confusion/",url:"http://blog.w3cub.com/blog/2019/04/01/js-confusion/",categories:["javascript"],tags:["javascript","confusion"],comments:!0,layout:"post",excerpt:`像软件加密与解密一样，javascript的混淆与解混淆同属于同一个范畴。道高一尺，魔高一丈。没有永恒的黑，也没有永恒的白。一切都是资本市场驱动行为，现在都流行你能为人解决什么问题，这个概念。那么市场究竟能容纳多少个能解决这种问题的利益者。JS没有秘密。


其实本人不赞成javascript进行hash混淆处理，一拖慢运行时速度，二体积大。JS代码前端可获取，天生赋予“开源”属性，都可以在chrome devTools下查看。JS非压缩性混淆完全违法前端优化准则。`,excerptHtml:`<p>像软件加密与解密一样，javascript的混淆与解混淆同属于同一个范畴。道高一尺，魔高一丈。没有永恒的黑，也没有永恒的白。一切都是资本市场驱动行为，现在都流行你能为人解决什么问题，这个概念。那么市场究竟能容纳多少个能解决这种问题的利益者。JS没有秘密。</p>
<p>其实本人不赞成javascript进行hash混淆处理，一拖慢运行时速度，二体积大。JS代码前端可获取，天生赋予“开源”属性，都可以在chrome devTools下查看。JS非压缩性混淆完全违法前端优化准则。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2018-12-23-docker-compose-gettingstarted.md",relativePath:"blog/2018/12/23/docker-compose-gettingstarted.md",title:"Docker Compose入门",date:"2018-12-23 13:48:43 +0800",year:"2018",month:"12",day:"23",slug:"docker-compose-gettingstarted",route:"/blog/2018/12/23/docker-compose-gettingstarted/",url:"http://blog.w3cub.com/blog/2018/12/23/docker-compose-gettingstarted/",categories:["docker"],tags:["Docker","Compose"],comments:!0,layout:"post",excerpt:`预计阅读时间：10分钟

在此页面上，您将构建一个在Docker Compose上运行的简单Python Web应用程序。该应用程序使用Flask框架并在Redis中维护一个命中计数器。虽然该示例使用Python，但即使您不熟悉它，此处演示的概念也应该是可以理解的。

## 预先准备

确保您已经安装了 [Docker Engine](https://docs.docker.com/install/) 和 [Docker Compose](https://docs.docker.com/compose/install/). 您不需要安装Python或Redis，因为两者都是由Docker镜像提供的。`,excerptHtml:`<p>预计阅读时间：10分钟</p>
<p>在此页面上，您将构建一个在Docker Compose上运行的简单Python Web应用程序。该应用程序使用Flask框架并在Redis中维护一个命中计数器。虽然该示例使用Python，但即使您不熟悉它，此处演示的概念也应该是可以理解的。</p>
<h2>预先准备</h2>
<p>确保您已经安装了 <a href="https://docs.docker.com/install/">Docker Engine</a> 和 <a href="https://docs.docker.com/compose/install/">Docker Compose</a>. 您不需要安装Python或Redis，因为两者都是由Docker镜像提供的。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Get started with Docker Compose",originalurl:"https://docs.docker.com/compose/gettingstarted/"},{file:"2018-09-19-front-end-interview-questions--what-do-you-want-to-ask.md",relativePath:"blog/2018/09/19/front-end-interview-questions--what-do-you-want-to-ask.md",title:"前端面试题之他们想问什么？",date:"2018-09-19 22:55:43 +0800",year:"2018",month:"09",day:"19",slug:"front-end-interview-questions--what-do-you-want-to-ask",route:"/blog/2018/09/19/front-end-interview-questions--what-do-you-want-to-ask/",url:"http://blog.w3cub.com/blog/2018/09/19/front-end-interview-questions--what-do-you-want-to-ask/",categories:["interview"],tags:[],comments:!0,layout:"post",excerpt:`最近在找工作遇到很多奇葩的面试问题？怎么说呢，就是比较书面性的，比较学术性的问题？
今天大家分享一下吧，我们来分析一下究竟这些问题究竟在问什么？跟最终像表达的是什么？
对于面试题，真是千秋各异，有些公司喜欢问原理，有些公司不管原理什么的，直接那个API怎么怎么用！`,excerptHtml:`<p>最近在找工作遇到很多奇葩的面试问题？怎么说呢，就是比较书面性的，比较学术性的问题？<br>
今天大家分享一下吧，我们来分析一下究竟这些问题究竟在问什么？跟最终像表达的是什么？<br>
对于面试题，真是千秋各异，有些公司喜欢问原理，有些公司不管原理什么的，直接那个API怎么怎么用！</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2018-09-19-complete-nginx-cookbook-notes.md",relativePath:"blog/2018/09/19/complete-nginx-cookbook-notes.md",title:"Complete NGINX Cookbook notes",date:"2018-09-19 12:51:43 +0800",year:"2018",month:"09",day:"19",slug:"complete-nginx-cookbook-notes",route:"/blog/2018/09/19/complete-nginx-cookbook-notes/",url:"http://blog.w3cub.com/blog/2018/09/19/complete-nginx-cookbook-notes/",categories:["nginx"],tags:[],comments:!0,layout:"post",excerpt:`Complete NGINX Cookbook 首先这本说是可以免费下载的。   

https://www.nginx.com/resources/library/complete-nginx-cookbook/

正题

我们都清楚 O’Reilly Cookbook 类型的书籍的风格，主要行文风格都是提出问题，给出答案并解决问题。

这本说主要分为三部分讲解：

- Part I: Load Balancing and HTTP Caching（负载平衡和HTTP缓存）   
- Part II: Security and Access （安全和访问）   
- Part III: Deployment and Operations （部署和运营）  

最常用到的当然是第一章，负载均衡；十一章，访问控制，如何设置跨域；十三章，https配置等。
相对于开发者而言，我们更多的只需要了解第一部分。第三部分对于开发者没有什么必要，所以就没有记录，有需要的可以自行阅读。`,excerptHtml:`<p>Complete NGINX Cookbook 首先这本说是可以免费下载的。</p>
<p><a href="https://www.nginx.com/resources/library/complete-nginx-cookbook/">https://www.nginx.com/resources/library/complete-nginx-cookbook/</a></p>
<p>正题</p>
<p>我们都清楚 O’Reilly Cookbook 类型的书籍的风格，主要行文风格都是提出问题，给出答案并解决问题。</p>
<p>这本说主要分为三部分讲解：</p>
<ul>
<li>Part I: Load Balancing and HTTP Caching（负载平衡和HTTP缓存）</li>
<li>Part II: Security and Access （安全和访问）</li>
<li>Part III: Deployment and Operations （部署和运营）</li>
</ul>
<p>最常用到的当然是第一章，负载均衡；十一章，访问控制，如何设置跨域；十三章，https配置等。<br>
相对于开发者而言，我们更多的只需要了解第一部分。第三部分对于开发者没有什么必要，所以就没有记录，有需要的可以自行阅读。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2018-06-01-how-to-properly-uninstall-service-worker.md",relativePath:"blog/2018/06/01/how-to-properly-uninstall-service-worker.md",title:"How to properly uninstall Service Worker？",date:"2018-06-01 15:10:43 +0000",year:"2018",month:"06",day:"01",slug:"how-to-properly-uninstall-service-worker",route:"/blog/2018/06/01/how-to-properly-uninstall-service-worker/",url:"http://blog.w3cub.com/blog/2018/06/01/how-to-properly-uninstall-service-worker/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`如何正确地卸载Service Worker？

以下链接， Google Developers Service Worker工作原理：
https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle#updates

但是假如某一天你网站不需要 Service Worker，如何正确地卸载呢？

以下以 create-react-app 为例子:`,excerptHtml:`<p>如何正确地卸载Service Worker？</p>
<p>以下链接， Google Developers Service Worker工作原理：<br>
<a href="https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle#updates">https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle#updates</a></p>
<p>但是假如某一天你网站不需要 Service Worker，如何正确地卸载呢？</p>
<p>以下以 create-react-app 为例子:</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2017-08-06-sse-data-push-note.md",relativePath:"blog/2017/08/06/sse-data-push-note.md",title:"《html5数据推送应用开发》读书摘要",date:"2017-08-06 09:18:14 +0000",year:"2017",month:"08",day:"06",slug:"sse-data-push-note",route:"/blog/2017/08/06/sse-data-push-note/",url:"http://blog.w3cub.com/blog/2017/08/06/sse-data-push-note/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`书很薄，在图书馆瞄了一下，知识点不多。
基本上第二章基本讲完，其他讲解都是一些擦边的，兼容性，安全性，……
可以总结为如下：`,excerptHtml:`<p>书很薄，在图书馆瞄了一下，知识点不多。<br>
基本上第二章基本讲完，其他讲解都是一些擦边的，兼容性，安全性，……<br>
可以总结为如下：</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2017-06-20-today-you-should-know-scrapy.md",relativePath:"blog/2017/06/20/today-you-should-know-scrapy.md",title:"每日一点点之scrapy",date:"2017-06-20 23:19:58 +0800",year:"2017",month:"06",day:"20",slug:"today-you-should-know-scrapy",route:"/blog/2017/06/20/today-you-should-know-scrapy/",url:"http://blog.w3cub.com/blog/2017/06/20/today-you-should-know-scrapy/",categories:["information"],tags:[],comments:!0,layout:"post",excerpt:`Scrapy 是什么？

Scrapy是一个基于Python的高级爬虫框架，只需要简单的配置就可以实现你大大的需求。

为什么要介绍Scrapy，内容时代了，没有内容再好看的网站，那又有什么用呢？`,excerptHtml:`<p>Scrapy 是什么？</p>
<p>Scrapy是一个基于Python的高级爬虫框架，只需要简单的配置就可以实现你大大的需求。</p>
<p>为什么要介绍Scrapy，内容时代了，没有内容再好看的网站，那又有什么用呢？</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2017-01-02-hello-2017.md",relativePath:"blog/2017/01/02/hello-2017.md",title:"你好2017",date:"2017-01-02 16:27:08 +0800",year:"2017",month:"01",day:"02",slug:"hello-2017",route:"/blog/2017/01/02/hello-2017/",url:"http://blog.w3cub.com/blog/2017/01/02/hello-2017/",categories:["project"],tags:["总结，n2017"],comments:!0,layout:"post",excerpt:`2017年，起床的第一天，朋友圈里面的都是困难群众。谢谢主席关心的调侃。

2016的计划完成了多少，小目标还是有的，天马行空的就别谈了。该写的写了，头脑发热能折腾到2,3点。`,excerptHtml:`<p>2017年，起床的第一天，朋友圈里面的都是困难群众。谢谢主席关心的调侃。</p>
<p>2016的计划完成了多少，小目标还是有的，天马行空的就别谈了。该写的写了，头脑发热能折腾到2,3点。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2016-07-25-cozhihu-release.md",relativePath:"blog/2016/07/25/cozhihu-release.md",title:"多彩知乎发布啦",date:"2016-07-25 22:10:46 +0800",year:"2016",month:"07",day:"25",slug:"cozhihu-release",route:"/blog/2016/07/25/cozhihu-release/",url:"http://blog.w3cub.com/blog/2016/07/25/cozhihu-release/",categories:["project"],tags:["chrome","extension","知乎"],comments:!0,layout:"post",excerpt:`cozhihu(多彩知乎)发布啦！

> cozhihu是一款知乎皮肤chrome扩展应用。

多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。`,excerptHtml:`<p>cozhihu(多彩知乎)发布啦！</p>
<blockquote>
<p>cozhihu是一款知乎皮肤chrome扩展应用。</p>
</blockquote>
<p>多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2016-05-28-start-your-shell-tour-from-a-question.md",relativePath:"blog/2016/05/28/start-your-shell-tour-from-a-question.md",title:"start your shell tour from a question",date:"2016-05-28 16:09:21 +0800",year:"2016",month:"05",day:"28",slug:"start-your-shell-tour-from-a-question",route:"/blog/2016/05/28/start-your-shell-tour-from-a-question/",url:"http://blog.w3cub.com/blog/2016/05/28/start-your-shell-tour-from-a-question/",categories:["shell"],tags:["shell","ubuntu","linux"],comments:!0,layout:"post",excerpt:`Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.


A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to "Rename multiple files shell"? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow [https://stackoverflow.com/questions/6911301/rename-multiple-files-shell](https://stackoverflow.com/questions/6911301/rename-multiple-files-shell).`,excerptHtml:`<p>Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.</p>
<p>A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to &quot;Rename multiple files shell&quot;? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow <a href="https://stackoverflow.com/questions/6911301/rename-multiple-files-shell">https://stackoverflow.com/questions/6911301/rename-multiple-files-shell</a>.</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2016-05-25-blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x.md",relativePath:"blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x.md",title:"Blog Upgrade from Octopress 2.x to Jekyll 3.x",date:"2016-05-25 08:06:09 +0800",year:"2016",month:"05",day:"25",slug:"blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x",route:"/blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x/",url:"http://blog.w3cub.com/blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x/",categories:["jekyll"],tags:["octopress","jekyll"],comments:!0,layout:"post",excerpt:`Good news, my blog had Upgrade from Octopress 2.x to Jekyll 3.x. It is not difficult to do this, if you follow me step by step.

As you know, Octopress 2.x is based on Jekyll 2.x. so "Upgrade from Octopress 2.x to Jekyll 3.x" mean that upgrading Jekyll 2.x to Jekyll 3.x.`,excerptHtml:`<p>Good news, my blog had Upgrade from Octopress 2.x to Jekyll 3.x. It is not difficult to do this, if you follow me step by step.</p>
<p>As you know, Octopress 2.x is based on Jekyll 2.x. so &quot;Upgrade from Octopress 2.x to Jekyll 3.x&quot; mean that upgrading Jekyll 2.x to Jekyll 3.x.</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2015-12-08-docs-w3cub-release.md",relativePath:"blog/2015/12/08/docs-w3cub-release.md",title:"docs w3cub is on",date:"2015-12-08 22:23:26 +0800",year:"2015",month:"12",day:"08",slug:"docs-w3cub-release",route:"/blog/2015/12/08/docs-w3cub-release/",url:"http://blog.w3cub.com/blog/2015/12/08/docs-w3cub-release/",categories:["project"],tags:["project","development","documents","w3cub"],comments:!0,layout:"post",excerpt:`## Preface

[docs.w3cub](http://docs.w3cub.com/) project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time. 

As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.`,excerptHtml:`<h2>Preface</h2>
<p><a href="http://docs.w3cub.com/">docs.w3cub</a> project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time.</p>
<p>As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2015-07-15-fuzzy-scoring-regex-mayhem-zh.md",relativePath:"blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh.md",title:"模糊匹配查询正则表达式探究",date:"2015-07-15 22:09:43 +0800",year:"2015",month:"07",day:"15",slug:"fuzzy-scoring-regex-mayhem-zh",route:"/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",url:"http://blog.w3cub.com/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",categories:["javascript"],tags:["fuzzy","search","ux","regex","lazy"],comments:!0,layout:"post",excerpt:`Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing "uni" into a country input field actually intends to select? It could match any of these:

自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：

* Tanzania, [**U**][**n**][**i**]ted Republic of
* [**U**][**n**][**i**]ted Arab Emirates
* [**U**][**n**][**i**]ted Kingdom
* [**U**][**n**][**i**]ted States
* T[**u**][**n**][**i**]sia

Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.

当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。`,excerptHtml:`<p>Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing &quot;uni&quot; into a country input field actually intends to select? It could match any of these:</p>
<p>自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：</p>
<ul>
<li>Tanzania, [<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Republic of</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Arab Emirates</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Kingdom</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted States</li>
<li>T[<strong>u</strong>][<strong>n</strong>][<strong>i</strong>]sia</li>
</ul>
<p>Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.</p>
<p>当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Fuzzy Scoring Regex Mayhem",originalurl:"http://james.padolsey.com/javascript/fuzzy-scoring-regex-mayhem/"},{file:"2015-06-28-rvm-help.md",relativePath:"blog/2015/06/28/rvm-help.md",title:"rvm help",date:"2015-06-28 13:12:54 +0800",year:"2015",month:"06",day:"28",slug:"rvm-help",route:"/blog/2015/06/28/rvm-help/",url:"http://blog.w3cub.com/blog/2015/06/28/rvm-help/",categories:["ruby"],tags:["rvm","ruby"],comments:!0,layout:"post",excerpt:`常用命令（Action）：

	list        :: show currently installed rubies, interactive output.
	install     :: install one or many ruby versions
	use         :: setup current shell to use a specific ruby version`,excerptHtml:`<p>常用命令（Action）：</p>
<pre><code>list        :: show currently installed rubies, interactive output.
install     :: install one or many ruby versions
use         :: setup current shell to use a specific ruby version
</code></pre>
`,hasMore:!0,statement:!1,translate:!1},{file:"2015-06-20-octopress-config.md",relativePath:"blog/2015/06/20/octopress-config.md",title:"octopress configuration",date:"2015-06-20 23:16:31 +0800",year:"2015",month:"06",day:"20",slug:"octopress-config",route:"/blog/2015/06/20/octopress-config/",url:"http://blog.w3cub.com/blog/2015/06/20/octopress-config/",categories:["octopress"],tags:["octopress","jekyll"],comments:!0,layout:"post",excerpt:"## 前言\n假如想省钱，只是写写博客而已。免去服务器麻烦。推荐你用octopress，可以肯定的，没有wordpress 那么多功能。octopress 是基于 jekyll 的 静态化博客，可以在github pages 和 gitcafe 等上运行。下面我们来部署一下 我们的`A blogging framework for hackers.` 博客。",excerptHtml:`<h2>前言</h2>
<p>假如想省钱，只是写写博客而已。免去服务器麻烦。推荐你用octopress，可以肯定的，没有wordpress 那么多功能。octopress 是基于 jekyll 的 静态化博客，可以在github pages 和 gitcafe 等上运行。下面我们来部署一下 我们的<code>A blogging framework for hackers.</code> 博客。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2014-07-13-svg-canvas-positioning.md",relativePath:"blog/2014/07/13/svg-canvas-positioning.md",title:"svg画布定位",date:"2014-07-13 19:55:00 +0000",year:"2014",month:"07",day:"13",slug:"svg-canvas-positioning",route:"/blog/2014/07/13/svg-canvas-positioning/",url:"http://blog.w3cub.com/blog/2014/07/13/svg-canvas-positioning/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`// 角度(angle)转弧度(radian)


\`\`\`js

var radian = angle * Math.PI / 180;
var angle = radian* 180/ Math.PI;
alert(radian/ angle == Math.PI / 180);
\`\`\``,excerptHtml:`<p>// 角度(angle)转弧度(radian)</p>
<pre><code class="language-js">
var radian = angle * Math.PI / 180;
var angle = radian* 180/ Math.PI;
alert(radian/ angle == Math.PI / 180);
</code></pre>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-10-19-javascript-object-and-class.md",relativePath:"blog/2013/10/19/javascript-object-and-class.md",title:"javascript 对象中的复制，继承，引用，浅拷贝，深拷贝，多态，静态方法",date:"2013-10-19 15:10:43 +0800",year:"2013",month:"10",day:"19",slug:"javascript-object-and-class",route:"/blog/2013/10/19/javascript-object-and-class/",url:"http://blog.w3cub.com/blog/2013/10/19/javascript-object-and-class/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`## 导言

javascript与C,C++,Java等语言，他们之间总让人感觉存在一层纱，javascript易入门，难深入，而其他则相反（个人观点）。

其实不论什么语言，难与易的突破口都在语法基础上，当你越学得深入，你会发现语言之间的相同是如此的美妙。其实个人感觉javascript是相对其他语言是最容易学的一种语言。但部分人确认为，javascript十分难学，什么兼容性都把你搞死了。个人认为应该把javascript的难与易一分为二。javascript的语言是相对其他语言简单的，而且没有过多的语法概念（泛型，多态，模板），让编程者留下很多可以思考和想象的空间。或许多人喜欢javascript就是因为它的灵活性。`,excerptHtml:`<h2>导言</h2>
<p>javascript与C,C++,Java等语言，他们之间总让人感觉存在一层纱，javascript易入门，难深入，而其他则相反（个人观点）。</p>
<p>其实不论什么语言，难与易的突破口都在语法基础上，当你越学得深入，你会发现语言之间的相同是如此的美妙。其实个人感觉javascript是相对其他语言是最容易学的一种语言。但部分人确认为，javascript十分难学，什么兼容性都把你搞死了。个人认为应该把javascript的难与易一分为二。javascript的语言是相对其他语言简单的，而且没有过多的语法概念（泛型，多态，模板），让编程者留下很多可以思考和想象的空间。或许多人喜欢javascript就是因为它的灵活性。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-08-19-python-generate-banks-data-css-sprite.md",relativePath:"blog/2013/08/19/python-generate-banks-data-css-sprite.md",title:"python银行数据渲染css sprite",date:"2013-08-19 13:44:09 +0800",year:"2013",month:"08",day:"19",slug:"python-generate-banks-data-css-sprite",route:"/blog/2013/08/19/python-generate-banks-data-css-sprite/",url:"http://blog.w3cub.com/blog/2013/08/19/python-generate-banks-data-css-sprite/",categories:["python"],tags:[],comments:!0,layout:"post",excerpt:`前端处理重复列表类型数据都是十分繁琐的，让我们一劳永日吧。

银行类表，航空公司列表,……`,excerptHtml:`<p>前端处理重复列表类型数据都是十分繁琐的，让我们一劳永日吧。</p>
<p>银行类表，航空公司列表,……</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-08-17-javascript-lib-and-other-programming-language-s-getter-and-setter.md",relativePath:"blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter.md",title:"javascript类库中和编程语言中getter和setter",date:"2013-08-17 23:16:31 +0800",year:"2013",month:"08",day:"17",slug:"javascript-lib-and-other-programming-language-s-getter-and-setter",route:"/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",url:"http://blog.w3cub.com/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",categories:["javascript"],tags:["getter","setter","javascript","java"],comments:!0,layout:"post",excerpt:"1.backbonejs中的getter和setter\n\n\n所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了`Pub/Sub模型`,\n例如 `book.on(\"change:title change:author\", ...);`当`book.set('title':'othertitle');`触发`change`对用的`function`,\n解开二重锁 （不等于自身和并且非正在执行change function)。",excerptHtml:`<p>1.backbonejs中的getter和setter</p>
<p>所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了<code>Pub/Sub模型</code>,<br>
例如 <code>book.on(&quot;change:title change:author&quot;, ...);</code>当<code>book.set('title':'othertitle');</code>触发<code>change</code>对用的<code>function</code>,<br>
解开二重锁 （不等于自身和并且非正在执行change function)。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-08-12-python-shell-rename-bankk-data.md",relativePath:"blog/2013/08/12/python-shell-rename-bankk-data.md",title:"python shell 重命名银行数据",date:"2013-08-12 13:39:59 +0800",year:"2013",month:"08",day:"12",slug:"python-shell-rename-bankk-data",route:"/blog/2013/08/12/python-shell-rename-bankk-data/",url:"http://blog.w3cub.com/blog/2013/08/12/python-shell-rename-bankk-data/",categories:["python"],tags:[],comments:!0,layout:"post",excerpt:`\`\`\`py
import os
 
_reName = "ABC,BJBANK,BOC,BSB,CCB,CEB,CITIC,CMB,CMBC,COMM,DBSCN,GDB,HANABANK,HSBC,HXBANK,HZCB,ICBC,JSBANK,KLB,PSBC,SCB,SDB,SJBANK,SPABANK,BHB,SHBANK,WHCCB,BOCD,HBRCU,HDBANK,HSBK,XTB,ZJKCCB,CZCCB,JINCHB,JSB,JZBANK,YQCCB,H3CB,ORBANK,WHBANK,BOCY,BODD,BOJZ,BOYK,FSCB,FXCB,JLRCU,DAQINGB,NBBANK,NJCB,WZCB,BOSZ,CSRCB,CZRCB,EGBANK,GCB,HSBANK,JRCB,KSRB,LSBANK,TCRCB,WJRCB,WRCB,ZRCBANK,FJHXBC,JHBANK,JXBANK,NBYZ,NDHB,SXCB,ZJNX,ARCU,BOD,JJBANK,GZB,JXRCU,NCB,SRBANK,BANKWF,DYCCB,DZBANK,JNBANK,LSBC,QDCCB,QLBANK,RZB,SDRCU,TACCB,AYCB,BOP,BOZK,BZMD,CBKF,HNRCU,NYCB,SCBBANK,SCCB,XCYH,XXBANK,XYBANK,ZZBANK,HBC,HKB,HURCB,WHRCB,HNRCC,DRCBCL,GDRCC,GLBANK,GRCB,NHB,SDEB,SRCB,XLBANK,BGB,GXRCU,LZCCB,CCQTGB,CDCB,CQBANK,CRCBANK,CDRCB,CGNB,DYCB,GYCB,LSCCB,PZHCCB,SCRCU,YBCCB,ZGCCB,GZRCU,ZYCBANK,YNRCC,YXCCB,CABANK,SXRCCU,XABANK,GSRCU,LZYH,NXRCU,SZSBK".split(',')
path = 'F:\\\\PSD2.0\\\\bankalipay\\\\sprite\\\\images\\\\'
for file in os.listdir(path):
    if os.path.isfile(os.path.join(path,file))==True:
        _baseName = os.path.basename(file)
        _id = int(_baseName[9:_baseName.index('.')])
        _newName = _reName[_id - 1 ] + '.png'
        os.rename(os.path.join(path,file),os.path.join(path,_newName))
\`\`\``,excerptHtml:`<pre><code class="language-py">import os
 
_reName = &quot;ABC,BJBANK,BOC,BSB,CCB,CEB,CITIC,CMB,CMBC,COMM,DBSCN,GDB,HANABANK,HSBC,HXBANK,HZCB,ICBC,JSBANK,KLB,PSBC,SCB,SDB,SJBANK,SPABANK,BHB,SHBANK,WHCCB,BOCD,HBRCU,HDBANK,HSBK,XTB,ZJKCCB,CZCCB,JINCHB,JSB,JZBANK,YQCCB,H3CB,ORBANK,WHBANK,BOCY,BODD,BOJZ,BOYK,FSCB,FXCB,JLRCU,DAQINGB,NBBANK,NJCB,WZCB,BOSZ,CSRCB,CZRCB,EGBANK,GCB,HSBANK,JRCB,KSRB,LSBANK,TCRCB,WJRCB,WRCB,ZRCBANK,FJHXBC,JHBANK,JXBANK,NBYZ,NDHB,SXCB,ZJNX,ARCU,BOD,JJBANK,GZB,JXRCU,NCB,SRBANK,BANKWF,DYCCB,DZBANK,JNBANK,LSBC,QDCCB,QLBANK,RZB,SDRCU,TACCB,AYCB,BOP,BOZK,BZMD,CBKF,HNRCU,NYCB,SCBBANK,SCCB,XCYH,XXBANK,XYBANK,ZZBANK,HBC,HKB,HURCB,WHRCB,HNRCC,DRCBCL,GDRCC,GLBANK,GRCB,NHB,SDEB,SRCB,XLBANK,BGB,GXRCU,LZCCB,CCQTGB,CDCB,CQBANK,CRCBANK,CDRCB,CGNB,DYCB,GYCB,LSCCB,PZHCCB,SCRCU,YBCCB,ZGCCB,GZRCU,ZYCBANK,YNRCC,YXCCB,CABANK,SXRCCU,XABANK,GSRCU,LZYH,NXRCU,SZSBK&quot;.split(',')
path = 'F:\\\\PSD2.0\\\\bankalipay\\\\sprite\\\\images\\\\'
for file in os.listdir(path):
    if os.path.isfile(os.path.join(path,file))==True:
        _baseName = os.path.basename(file)
        _id = int(_baseName[9:_baseName.index('.')])
        _newName = _reName[_id - 1 ] + '.png'
        os.rename(os.path.join(path,file),os.path.join(path,_newName))
</code></pre>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-05-13-about-unicode.md",relativePath:"blog/2013/05/13/about-unicode.md",title:"关于字符串编码[u4e00-u9fa5]",date:"2013-05-13 13:05:55 +0800",year:"2013",month:"05",day:"13",slug:"about-unicode",route:"/blog/2013/05/13/about-unicode/",url:"http://blog.w3cub.com/blog/2013/05/13/about-unicode/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`%u4e00 = 

![](https://user-images.githubusercontent.com/1061012/44942678-2e90e380-adea-11e8-8dab-7aac4af0b67b.jpg)`,excerptHtml:`<p>%u4e00 =</p>
<p><img src="https://user-images.githubusercontent.com/1061012/44942678-2e90e380-adea-11e8-8dab-7aac4af0b67b.jpg" alt=""></p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-30-qunitjs-header-first.md",relativePath:"blog/2013/03/30/qunitjs-header-first.md",title:"Qunit 入门必读",date:"2013-03-30 12:39:38 +0800",year:"2013",month:"03",day:"30",slug:"qunitjs-header-first",route:"/blog/2013/03/30/qunitjs-header-first/",url:"http://blog.w3cub.com/blog/2013/03/30/qunitjs-header-first/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`0.测试如此简单：

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>QUnit basic example</title>
  <link rel="stylesheet" href="/resources/qunit.css">
</head>
<body>
  <h1 id="qunit-header">QUnit</h1>
  <h2 id="qunit-banner"></h2>
  <div id="qunit-testrunner-toolbar"></div>
  <h2 id="qunit-userAgent"></h2>
  <ol id="qunit-tests"></ol>
  <div id="qunit-fixture"></div>

  <script src="/resources/qunit.js"><\/script>
  <script>
    test( "a basic test example", function() {
      var value = "hello";
      equal( value, "hello", "We expect value to be hello" );
    });
  <\/script>
</body>
</html>
\`\`\``,excerptHtml:`<p>0.测试如此简单：</p>
<pre><code class="language-html">&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;meta charset=&quot;utf-8&quot;&gt;
  &lt;title&gt;QUnit basic example&lt;/title&gt;
  &lt;link rel=&quot;stylesheet&quot; href=&quot;/resources/qunit.css&quot;&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1 id=&quot;qunit-header&quot;&gt;QUnit&lt;/h1&gt;
  &lt;h2 id=&quot;qunit-banner&quot;&gt;&lt;/h2&gt;
  &lt;div id=&quot;qunit-testrunner-toolbar&quot;&gt;&lt;/div&gt;
  &lt;h2 id=&quot;qunit-userAgent&quot;&gt;&lt;/h2&gt;
  &lt;ol id=&quot;qunit-tests&quot;&gt;&lt;/ol&gt;
  &lt;div id=&quot;qunit-fixture&quot;&gt;&lt;/div&gt;

  &lt;script src=&quot;/resources/qunit.js&quot;&gt;&lt;/script&gt;
  &lt;script&gt;
    test( &quot;a basic test example&quot;, function() {
      var value = &quot;hello&quot;;
      equal( value, &quot;hello&quot;, &quot;We expect value to be hello&quot; );
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;
</code></pre>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-29-javascript-scope-pic.md",relativePath:"blog/2013/03/29/javascript-scope-pic.md",title:"javascript作用域迷宫图谱",date:"2013-03-29 13:51:15 +0800",year:"2013",month:"03",day:"29",slug:"javascript-scope-pic",route:"/blog/2013/03/29/javascript-scope-pic/",url:"http://blog.w3cub.com/blog/2013/03/29/javascript-scope-pic/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`分子 原子 质子 中子 电子 原子核 离子

宇宙  银河系  太阳系  地月系

例：我的地址是：宇宙银河系太阳系地月系地球中国广东省广州天河区XXX。

假如外星人来我家作客，必须知道我的地址，才能来我家作客。。。

我的私有财产你不能动，除非我允许(民主社会)：

在javascript或其他语言的作用域中同样有类似的，就是说addClass的内部方法或变量你是不能访问的，除非它定义为全局对象（window.xxxx）。。。`,excerptHtml:`<p>分子 原子 质子 中子 电子 原子核 离子</p>
<p>宇宙  银河系  太阳系  地月系</p>
<p>例：我的地址是：宇宙银河系太阳系地月系地球中国广东省广州天河区XXX。</p>
<p>假如外星人来我家作客，必须知道我的地址，才能来我家作客。。。</p>
<p>我的私有财产你不能动，除非我允许(民主社会)：</p>
<p>在javascript或其他语言的作用域中同样有类似的，就是说addClass的内部方法或变量你是不能访问的，除非它定义为全局对象（window.xxxx）。。。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-27-jquery-one.md",relativePath:"blog/2013/03/27/jquery-one.md",title:"jquery one 工作原理",date:"2013-03-27 11:57:00 +0800",year:"2013",month:"03",day:"27",slug:"jquery-one",route:"/blog/2013/03/27/jquery-one/",url:"http://blog.w3cub.com/blog/2013/03/27/jquery-one/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:"先看一下源码实现",excerptHtml:`<p>先看一下源码实现</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-19-maintainable-javascript-notes.md",relativePath:"blog/2013/03/19/maintainable-javascript-notes.md",title:"《编写可维护的JavaScript》读书笔记（节选)",date:"2013-03-19 13:17:09 +0800",year:"2013",month:"03",day:"19",slug:"maintainable-javascript-notes",route:"/blog/2013/03/19/maintainable-javascript-notes/",url:"http://blog.w3cub.com/blog/2013/03/19/maintainable-javascript-notes/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`1.Basic Formatting:


粗略浏览了一些，其实就是一些习惯问题，例如：

缩进空格，代码换行，常量赋值……

列举各大框架的缩进习惯，2 space ,4 space or 1 tab……`,excerptHtml:`<p>1.Basic Formatting:</p>
<p>粗略浏览了一些，其实就是一些习惯问题，例如：</p>
<p>缩进空格，代码换行，常量赋值……</p>
<p>列举各大框架的缩进习惯，2 space ,4 space or 1 tab……</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2012-11-10-music-city-hall.md",relativePath:"blog/2012/11/10/music-city-hall.md",title:"city hall",date:"2012-11-10 23:35:19 +0800",year:"2012",month:"11",day:"10",slug:"music-city-hall",route:"/blog/2012/11/10/music-city-hall/",url:"http://blog.w3cub.com/blog/2012/11/10/music-city-hall/",categories:["music"],tags:["song","music","City Hall"],comments:!0,layout:"post",excerpt:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>


Lyrics: 


Title: Blue Caravan  
Artist: Vienna Teng  
Album: Dreaming Through the Noise  
Year: 2006  

me and my baby on a february holiday  
'cause we got the news  
yeah, we got the news  
500 miles and we're gonna make it all the way  
we've got nothing to lose  
we've got nothing to lose`,excerptHtml:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>
<p>Lyrics:</p>
<p>Title: Blue Caravan<br>
Artist: Vienna Teng<br>
Album: Dreaming Through the Noise<br>
Year: 2006</p>
<p>me and my baby on a february holiday<br>
'cause we got the news<br>
yeah, we got the news<br>
500 miles and we're gonna make it all the way<br>
we've got nothing to lose<br>
we've got nothing to lose</p>
`,hasMore:!0,statement:!1,translate:!1},{file:"2012-06-16-python-starter-for-jser.md",relativePath:"blog/2012/06/16/python-starter-for-jser.md",title:"python概念转换dictionary、tuple、和 list",date:"2012-06-16 13:29:31 +0800",year:"2012",month:"06",day:"16",slug:"python-starter-for-jser",route:"/blog/2012/06/16/python-starter-for-jser/",url:"http://blog.w3cub.com/blog/2012/06/16/python-starter-for-jser/",categories:["python"],tags:[],comments:!0,layout:"post",excerpt:`1.**Dictionar **-->Object json

\`\`\`py
d = {"server":"mpilgrim", "database":"master"}
\`\`\`

Dictionary 的 key 是大小写敏感的.

\`\`\`py
d["server"]

del d["server"] #删除单个

d.clear()  #清空
\`\`\``,excerptHtml:`<p>1.**Dictionar **--&gt;Object json</p>
<pre><code class="language-py">d = {&quot;server&quot;:&quot;mpilgrim&quot;, &quot;database&quot;:&quot;master&quot;}
</code></pre>
<p>Dictionary 的 key 是大小写敏感的.</p>
<pre><code class="language-py">d[&quot;server&quot;]

del d[&quot;server&quot;] #删除单个

d.clear()  #清空
</code></pre>
`,hasMore:!0,statement:!0,translate:!1},{file:"2012-02-28-less-and-linear-gradient.md",relativePath:"blog/2012/02/28/less-and-linear-gradient.md",title:"关于lesscss和颜色梯度（linear-gradient ）的一些问题",date:"2012-02-28 12:53:01 +0800",year:"2012",month:"02",day:"28",slug:"less-and-linear-gradient",route:"/blog/2012/02/28/less-and-linear-gradient/",url:"http://blog.w3cub.com/blog/2012/02/28/less-and-linear-gradient/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`## 一、什么是less？

一种 动态 样式 语言.

LESS 将 CSS 赋予了动态语言的特性，如 变量， 继承，运算， 函数.

LESS 既可以在 客户端 上运行 (支持IE 6+, Webkit, Firefox)，也可一在服务端运行 (借助Node.js).`,excerptHtml:`<h2>一、什么是less？</h2>
<p>一种 动态 样式 语言.</p>
<p>LESS 将 CSS 赋予了动态语言的特性，如 变量， 继承，运算， 函数.</p>
<p>LESS 既可以在 客户端 上运行 (支持IE 6+, Webkit, Firefox)，也可一在服务端运行 (借助Node.js).</p>
`,hasMore:!0,statement:!0,translate:!1}],Ut={key:0,class:"post-comments"},$t={id:"comments",class:"comment-title"},Dt="w3cub",Rt=Z({__name:"PostComments",setup(h){const s=te(),p=m=>/^\/blog\/\d{4}\/\d{2}\/\d{2}\/[^/]+\/$/.test(m),c=I(()=>D.find(m=>m.route===s.path)),u=I(()=>p(s.path)&&!!c.value&&c.value.comments!==!1);function i(m){const t=document;if(!document.getElementById("disqus_thread"))return;if(t.DISQUS){t.DISQUS.reset({reload:!0,config(){this.page.url=m.url,this.page.identifier=m.url}});return}t.disqus_config=function(){this.page.url=m.url,this.page.identifier=m.url};const o=document.createElement("script");o.src=`https://${Dt}.disqus.com/embed.js`,o.setAttribute("data-timestamp",String(+new Date)),o.async=!0,document.head.appendChild(o)}return K(()=>{u.value&&c.value&&i(c.value)}),L(()=>s.path,()=>{u.value&&c.value&&Ce(()=>i(c.value))}),(m,t)=>u.value?(n(),r("div",Ut,[e("h3",$t,[S(w(E)),t[0]||(t[0]=N(" Comments",-1))]),t[1]||(t[1]=e("div",{id:"disqus_thread"},null,-1)),t[2]||(t[2]=e("noscript",null,[N(" Please enable JavaScript to view the "),e("a",{href:"https://disqus.com/?ref_noscript"},"comments powered by Disqus.")],-1))])):j("",!0)}}),H={url:"http://blog.w3cub.com",lang:"en",title:"w3cub Blog",subtitle:"macOS Developer & Open Source Creator",author:"Terry Cai",description:"Terry Cai's personal technical blog. Creator of NueZip, ClipboxAI, Nicasa and more. Sharing insights on macOS development, archive tools, productivity apps, and modern web technologies.",keywords:"macOS, Swift, SwiftUI, development, archive, zip, rar, 7z, productivity, NueZip, ClipboxAI, Nicasa, PetReminder, tools, open source",avatar:"/assets/images/avatar.jpeg",rss:"/atom.xml",github:"https://github.com/icai",facebookUser:"terry.cai.7921",disqusShortname:"w3cub",googleAnalyticsId:"UA-64597109-1",mottos:["多数人25岁就死了，一直到75岁才埋。——Horus9527 译","人民不应该怕政府，政府才应该怕人民。","天地不仁，以万物为刍狗；圣人不仁，以百姓为刍狗。  ——老子","爱国者的责任就是保护国家不受政府侵犯——托马斯·潘恩","计算机就跟比基尼一样，省去了人们许多的胡思乱想。 ——萨姆·尤因","想了解一个人的个性，那就赋予他权力。 ——林肯","如果你怀疑自己，那么你的立足点确实不稳固了。","在民主和独裁的斗争中，纸上的宪法敌不过独裁者的刺刀。——林语堂","国家是危险的机器 ——华盛顿","冬天已经到来，春天还会远吗？ ——雪莱","工作撵跑三个魔鬼：无聊、堕落和贫穷。","老大哥在看着你。——奥威尔","宗教上最深的误解——认为坏人没有宗教。——尼采","国家是为人而建立，而人不是为国家而生存。——爱因斯坦","肚子大不可怕，可怕的是肚子里没有好东西。——加菲猫","任何有可能出错的事将会出错 ——墨菲定理","管得最少，就是最好的政府。——大卫·梭罗","人人生而平等 ——美国独立宣言","其实人跟树是一样的，越是向往高处的阳光，它的根就越要伸向黑暗的地底。——尼采","培养愚人去巩固制度是一种自我毁灭，毕竟你以为世界只有你一个；当在特定作用域下你可能看似很成功，但是对于整体却是毁灭性。"],nav:[{label:"主页 Blog",url:"/"},{label:"归档 Archives",url:"/blog/archives/"},{label:"分类 Categories",url:"/blog/categories/"},{label:"标签 Tags",url:"/blog/tags/"},{label:"演讲 talks",url:"/slides/"},{label:"关于 About",url:"/about/"}],navMore:[{label:"前端网址导航 Navs",url:"http://site.w3cub.com/",external:!0},{label:"前端工具箱 Tools",url:"/tools/"}],social:[{icon:"github",url:"https://github.com/icai",title:"GitHub"},{icon:"rss",url:"/atom.xml",title:"RSS"}],share:{weibo:!0,qzone:!0,wechat:!0,facebook:!0,twitter:!0,reddit:!0,linkedin:!0,telegram:!0,pinterest:!1,email:!0},copyright:"Copyright © 2015-2026 Terry Cai"},Ot={key:0,class:"share-buttons"},Jt={class:"share-label"},Wt=["onClick"],Gt={class:"share-modal-card"},Lt=["src"],Xt=Z({__name:"ShareButtons",setup(h){const s=te(),p=I(()=>D.find(a=>a.route===s.path)),c=I(()=>!!p.value),u=I(()=>{var a;return encodeURIComponent(((a=p.value)==null?void 0:a.url)??window.location.href)}),i=I(()=>{var a;return encodeURIComponent(((a=p.value)==null?void 0:a.title)??document.title)}),m=I(()=>{const a=H.share,b=[];return a.weibo&&b.push({key:"weibo",label:"微博",href:`http://service.weibo.com/share/share.php?url=${u.value}&title=${i.value}`}),a.qzone&&b.push({key:"qzone",label:"QQ空间",href:`https://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey?url=${u.value}&title=${i.value}`}),a.wechat&&b.push({key:"wechat",label:"微信",qr:!0}),a.facebook&&b.push({key:"facebook",label:"Facebook",href:`https://www.facebook.com/sharer/sharer.php?u=${u.value}`}),a.twitter&&b.push({key:"twitter",label:"Twitter",href:`https://twitter.com/intent/tweet?url=${u.value}&text=${i.value}`}),a.reddit&&b.push({key:"reddit",label:"Reddit",href:`https://www.reddit.com/submit?url=${u.value}&title=${i.value}`}),a.linkedin&&b.push({key:"linkedin",label:"LinkedIn",href:`https://www.linkedin.com/sharing/share-offsite/?url=${u.value}`}),a.telegram&&b.push({key:"telegram",label:"Telegram",href:`https://t.me/share/url?url=${u.value}&text=${i.value}`}),a.pinterest&&b.push({key:"pinterest",label:"Pinterest",href:`https://pinterest.com/pin/create/button/?url=${u.value}&description=${i.value}`}),a.email&&b.push({key:"email",label:"Email",href:`mailto:?subject=${i.value}&body=${u.value}`}),b}),t=k(!1),o=I(()=>{var b;const a=((b=p.value)==null?void 0:b.url)??window.location.href;return`https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=${encodeURIComponent(a)}`});function l(a){if(a.qr){t.value=!0;return}window.open(a.href,"_blank","noopener,noreferrer,width=720,height=520")}return(a,b)=>c.value&&m.value.length?(n(),r("div",Ot,[e("span",Jt,[S(w(At)),b[2]||(b[2]=N(" Share",-1))]),(n(!0),r(q,null,_(m.value,g=>(n(),r("button",{key:g.key,type:"button",class:R(["share-btn",`share-${g.key}`]),onClick:d=>l(g)},y(g.label),11,Wt))),128)),t.value?(n(),r("div",{key:0,class:"share-modal",onClick:b[1]||(b[1]=ge(g=>t.value=!1,["self"]))},[e("div",Gt,[e("button",{type:"button",class:"share-modal-close","aria-label":"Close",onClick:b[0]||(b[0]=g=>t.value=!1)},[S(w(Kt))]),b[3]||(b[3]=e("p",null,"打开微信扫一扫，分享到朋友圈",-1)),e("img",{src:o.value,alt:"WeChat QR code",width:"200",height:"200"},null,8,Lt)])])):j("",!0)])):j("",!0)}}),Et={class:"container"},Yt={class:"intrude-less"},Vt={id:"header",class:"inner"},Qt={class:"profilepic"},Ft=["src","alt"],eo={href:"/"},to={class:"subtitle"},oo={id:"main-nav"},ao={class:"main"},no=["href"],so={class:"main"},ro=["href","target"],io={id:"sub-nav"},lo={class:"social"},po=["href","target","title","aria-label"],uo={key:0,width:"20",height:"20",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true"},co={class:"aboutme"},ho={class:"motto"},mo={id:"topbar",class:"topbar"},go={href:"/"},bo={class:"me",href:"/about/"},yo=["src","alt"],fo={class:"main-col"},vo={class:"main-col-container"},wo={id:"content",class:"inner"},ko={key:0,class:"post",itemscope:"",itemtype:"http://schema.org/BlogPosting"},Co={class:"meta"},Bo={class:"date"},xo=["datetime"],So={key:0,class:"cats"},jo={key:1,class:"tags"},No={key:2,class:"comments"},zo=["href"],Ao={class:"title",itemprop:"name"},qo={key:0,class:"translate-mark",title:"translate"},_o={key:0,class:"original-title"},Io=["href"],Zo={class:"entry-content",itemprop:"articleBody"},To={key:1,class:"post-statement"},Po={id:"footer",class:"inner"},Mo=Z({__name:"Layout",setup(h){const s=te(),p=k(!1);function c(){p.value=!p.value}function u(){p.value=!1}const i=I(()=>D.find(l=>l.route===s.path)),m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function t(l){const a=l.match(/^(\d{4})-(\d{2})-(\d{2})/);if(!a)return l;const[,b,g,d]=a;return`${m[Number(g)-1]??g} ${Number(d)}, ${b}`}const o=H.mottos[Math.floor(Math.random()*H.mottos.length)];return K(()=>{document.body.classList.add("blog")}),L(()=>s.path,()=>{var a,b,g;p.value=!1;const l=window;(a=l.DISQUSWIDGETS)==null||a.getCount(),(g=(b=l.MathJax)==null?void 0:b.typesetPromise)==null||g.call(b)}),(l,a)=>{const b=xe("Content");return n(),r("div",Et,[e("div",{class:R(["sidebar",{open:p.value}])},[e("div",Yt,[e("header",Vt,[e("div",Qt,[e("img",{src:w(H).avatar,alt:w(H).title},null,8,Ft)]),e("h1",null,[e("a",eo,y(w(H).title),1)]),e("p",to,y(w(H).subtitle),1),e("nav",oo,[e("ul",ao,[(n(!0),r(q,null,_(w(H).nav,g=>(n(),r("li",{key:g.url},[e("a",{href:g.url},y(g.label),9,no)]))),128))]),e("ul",so,[(n(!0),r(q,null,_(w(H).navMore,g=>(n(),r("li",{key:g.url},[e("a",{href:g.url,target:g.external?"_blank":void 0},y(g.label),9,ro)]))),128))])]),e("nav",io,[e("div",lo,[(n(!0),r(q,null,_(w(H).social,g=>(n(),r("a",{key:g.icon,class:"social-link",href:g.url,target:g.url.startsWith("http")?"_blank":void 0,title:g.title,"aria-label":g.title},[g.icon==="github"?(n(),r("svg",uo,[...a[0]||(a[0]=[e("path",{d:"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"},null,-1)])])):g.icon==="rss"?(n(),U(w(St),{key:1,size:20})):j("",!0)],8,po))),128))])]),e("section",co,[e("p",ho,y(w(o)),1)])])])],2),e("div",mo,[e("div",{class:"btn-bar",role:"button","aria-label":"Toggle menu",onClick:c},[S(w(yt))]),e("h1",null,[e("a",go,y(w(H).title),1)]),e("a",bo,[e("img",{src:w(H).avatar,alt:w(H).title},null,8,yo)])]),T(e("div",{id:"sidebar-mask",onClick:u},null,512),[[Be,p.value]]),e("div",fo,[e("div",vo,[e("div",wo,[i.value?(n(),r("article",ko,[e("div",Co,[e("div",Bo,[S(w(ye)),e("time",{datetime:i.value.date,itemprop:"datePublished"},y(t(i.value.date)),9,xo)]),i.value.categories.length?(n(),r("span",So,[S(w(ae)),N(" "+y(i.value.categories.join(" ")),1)])):j("",!0),i.value.tags.length?(n(),r("span",jo,[S(w(ne)),N(" "+y(i.value.tags.join(" ")),1)])):j("",!0),i.value.comments?(n(),r("span",No,[S(w(E)),e("a",{href:`${i.value.route}#disqus_thread`},"Comments",8,zo)])):j("",!0)]),e("h1",Ao,[N(y(i.value.title)+" ",1),i.value.translate?(n(),r("span",qo,"[译]")):j("",!0)]),i.value.translate&&i.value.originaltitle&&i.value.originalurl?(n(),r("h3",_o,[a[1]||(a[1]=N(" 原文: ",-1)),e("a",{href:i.value.originalurl,target:"_blank",rel:"noopener"},y(i.value.originaltitle),9,Io)])):j("",!0),e("div",Zo,[S(b)]),i.value.statement?(n(),r("div",To,[...a[2]||(a[2]=[e("p",null,[N(" 原创文章，版权声明：自由转载-非商用-非衍生-保持署名 | "),e("a",{href:"http://creativecommons.org/licenses/by-nc-nd/3.0/deed.zh",target:"_blank",rel:"noopener"}," Creative Commons BY-NC-ND 3.0 ")],-1)])])):j("",!0),S(Xt)])):(n(),U(b,{key:1})),S(Rt)])]),e("footer",Po,[a[3]||(a[3]=N(" Powered by ",-1)),a[4]||(a[4]=e("a",{href:"https://vitepress.dev/"},"VitePress",-1)),a[5]||(a[5]=N(", Hosted by ",-1)),a[6]||(a[6]=e("a",{href:"https://pages.github.com"},"Github Pages",-1)),a[7]||(a[7]=N(".",-1)),a[8]||(a[8]=e("br",null,null,-1)),a[9]||(a[9]=N(" Design credit: ",-1)),a[10]||(a[10]=e("a",{href:"http://shashankmehta.in/archive/2012/greyshade.html"},"Shashank Mehta",-1)),a[11]||(a[11]=N(". ",-1)),a[12]||(a[12]=e("a",{href:"https://github.com/icai/icai.github.io/tree/source",target:"_blank"},"Source Code",-1)),N(". "+y(w(H).copyright),1)])])])}}}),Ho={itemscope:"",itemtype:"http://schema.org/Blog"},Ko={class:"meta"},Uo={class:"date"},$o=["datetime"],Do={key:0,class:"cats"},Ro={key:1,class:"comments"},Oo=["href"],Jo={class:"title",itemprop:"name"},Wo=["href"],Go={key:0,class:"translate-mark",title:"translate"},Lo={class:"entry-content",itemprop:"articleBody"},Xo=["innerHTML"],Eo=["href"],Yo={id:"pagenavi"},Vo=["href"],Qo=["href"],Y=10,Fo=Z({__name:"BlogIndex",props:{page:{default:1}},setup(h){const s=h,p=D.length,c=Math.max(1,Math.ceil(p/Y)),u=I(()=>D.slice((s.page-1)*Y,s.page*Y)),i=I(()=>s.page>1?s.page===2?"/":`/posts/${s.page-1}/`:null),m=I(()=>s.page<c?`/posts/${s.page+1}/`:null),t=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function o(a){const b=a.match(/^(\d{4})-(\d{2})-(\d{2})/);if(!b)return a;const[,g,d,v]=b;return`${t[Number(d)-1]??d} ${Number(v)}, ${g}`}function l(a){return a.categories.join(" ")}return(a,b)=>(n(),r("div",Ho,[(n(!0),r(q,null,_(u.value,g=>(n(),r("article",{key:g.route,class:"post",itemprop:"blogPost",itemscope:"",itemtype:"http://schema.org/BlogPosting"},[e("div",Ko,[e("div",Uo,[S(w(ye)),e("time",{datetime:g.date,itemprop:"datePublished"},y(o(g.date)),9,$o)]),g.categories.length?(n(),r("div",Do,[S(w(ae)),N(" "+y(l(g)),1)])):j("",!0),g.comments?(n(),r("span",Ro,[S(w(E)),e("a",{href:`${g.route}#disqus_thread`},"Comments",8,Oo)])):j("",!0)]),e("h1",Jo,[e("a",{href:g.route,itemprop:"url"},y(g.title),9,Wo),g.translate?(n(),r("span",Go,"[译]")):j("",!0)]),e("div",Lo,[e("div",{class:"excerpt",innerHTML:g.excerptHtml},null,8,Xo),g.hasMore?(n(),r("a",{key:0,href:g.route,class:"more-link"},[b[0]||(b[0]=N("Read on ",-1)),S(w(F))],8,Eo)):j("",!0)])]))),128)),e("nav",Yo,[i.value?(n(),r("a",{key:0,href:i.value,class:"prev"},[S(w(be)),b[1]||(b[1]=N(" Prev",-1))],8,Vo)):j("",!0),m.value?(n(),r("a",{key:1,href:m.value,class:"next"},[b[2]||(b[2]=N("Next ",-1)),S(w(F))],8,Qo)):j("",!0),b[3]||(b[3]=e("div",{class:"center"},[e("a",{href:"/blog/archives/"},"Blog Archives")],-1))])]))}}),ue=[{year:"2026",months:[{month:"08",posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]}]},{year:"2020",months:[{month:"03",posts:[{file:"2020-03-24-mysql-function-procedure-to-generate-serial-number.md",relativePath:"blog/2020/03/24/mysql-function-procedure-to-generate-serial-number.md",title:"mysql function procedure trigger to generate serial number",date:"2020-03-24 22:27:44 +0800",year:"2020",month:"03",day:"24",slug:"mysql-function-procedure-to-generate-serial-number",route:"/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",url:"http://blog.w3cub.com/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",categories:["mysql"],tags:["mysql","function","procedure"],comments:!0,layout:"post",excerpt:`Today, we show some useful mysql code about procedure, function and trigger.


## 1. generate serial number by table name using \`function\`
  
rule: prefix + timestr + sequence number`,excerptHtml:`<p>Today, we show some useful mysql code about procedure, function and trigger.</p>
<h2>1. generate serial number by table name using <code>function</code></h2>
<p>rule: prefix + timestr + sequence number</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2020-03-13-group-concat-scences-to-be-used.md",relativePath:"blog/2020/03/13/group-concat-scences-to-be-used.md",title:"group_concat scences to be used",date:"2020-03-13 15:44:47 +0800",year:"2020",month:"03",day:"13",slug:"group-concat-scences-to-be-used",route:"/blog/2020/03/13/group-concat-scences-to-be-used/",url:"http://blog.w3cub.com/blog/2020/03/13/group-concat-scences-to-be-used/",categories:["mysql"],tags:["mysql","groupby","group_concat"],comments:!0,layout:"post",excerpt:`group_concat 只能与groupby连用，分组查询常用场景


场景一：

用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。


场景二：

文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。`,excerptHtml:`<p>group_concat 只能与groupby连用，分组查询常用场景</p>
<p>场景一：</p>
<p>用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。</p>
<p>场景二：</p>
<p>文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。</p>
`,hasMore:!0,statement:!0,translate:!1}]}]},{year:"2019",months:[{month:"07",posts:[{file:"2019-07-01-ssr-types.md",relativePath:"blog/2019/07/01/ssr-types.md",title:"浅谈服务端渲染(SSR)的几种形式",date:"2019-07-01 16:48:43 +0800",year:"2019",month:"07",day:"01",slug:"ssr-types",route:"/blog/2019/07/01/ssr-types/",url:"http://blog.w3cub.com/blog/2019/07/01/ssr-types/",categories:["javascript"],tags:["javascript","node","ssr"],comments:!0,layout:"post",excerpt:"在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。\n```\nassign->('data', $data)\n```\n这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。",excerptHtml:`<p>在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。</p>
<pre><code>assign-&gt;('data', $data)
</code></pre>
<p>这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{month:"04",posts:[{file:"2019-04-01-js-confusion.md",relativePath:"blog/2019/04/01/js-confusion.md",title:"javascript混淆与解混淆的那些事儿",date:"2019-04-01 13:48:43 +0800",year:"2019",month:"04",day:"01",slug:"js-confusion",route:"/blog/2019/04/01/js-confusion/",url:"http://blog.w3cub.com/blog/2019/04/01/js-confusion/",categories:["javascript"],tags:["javascript","confusion"],comments:!0,layout:"post",excerpt:`像软件加密与解密一样，javascript的混淆与解混淆同属于同一个范畴。道高一尺，魔高一丈。没有永恒的黑，也没有永恒的白。一切都是资本市场驱动行为，现在都流行你能为人解决什么问题，这个概念。那么市场究竟能容纳多少个能解决这种问题的利益者。JS没有秘密。


其实本人不赞成javascript进行hash混淆处理，一拖慢运行时速度，二体积大。JS代码前端可获取，天生赋予“开源”属性，都可以在chrome devTools下查看。JS非压缩性混淆完全违法前端优化准则。`,excerptHtml:`<p>像软件加密与解密一样，javascript的混淆与解混淆同属于同一个范畴。道高一尺，魔高一丈。没有永恒的黑，也没有永恒的白。一切都是资本市场驱动行为，现在都流行你能为人解决什么问题，这个概念。那么市场究竟能容纳多少个能解决这种问题的利益者。JS没有秘密。</p>
<p>其实本人不赞成javascript进行hash混淆处理，一拖慢运行时速度，二体积大。JS代码前端可获取，天生赋予“开源”属性，都可以在chrome devTools下查看。JS非压缩性混淆完全违法前端优化准则。</p>
`,hasMore:!0,statement:!0,translate:!1}]}]},{year:"2018",months:[{month:"12",posts:[{file:"2018-12-23-docker-compose-gettingstarted.md",relativePath:"blog/2018/12/23/docker-compose-gettingstarted.md",title:"Docker Compose入门",date:"2018-12-23 13:48:43 +0800",year:"2018",month:"12",day:"23",slug:"docker-compose-gettingstarted",route:"/blog/2018/12/23/docker-compose-gettingstarted/",url:"http://blog.w3cub.com/blog/2018/12/23/docker-compose-gettingstarted/",categories:["docker"],tags:["Docker","Compose"],comments:!0,layout:"post",excerpt:`预计阅读时间：10分钟

在此页面上，您将构建一个在Docker Compose上运行的简单Python Web应用程序。该应用程序使用Flask框架并在Redis中维护一个命中计数器。虽然该示例使用Python，但即使您不熟悉它，此处演示的概念也应该是可以理解的。

## 预先准备

确保您已经安装了 [Docker Engine](https://docs.docker.com/install/) 和 [Docker Compose](https://docs.docker.com/compose/install/). 您不需要安装Python或Redis，因为两者都是由Docker镜像提供的。`,excerptHtml:`<p>预计阅读时间：10分钟</p>
<p>在此页面上，您将构建一个在Docker Compose上运行的简单Python Web应用程序。该应用程序使用Flask框架并在Redis中维护一个命中计数器。虽然该示例使用Python，但即使您不熟悉它，此处演示的概念也应该是可以理解的。</p>
<h2>预先准备</h2>
<p>确保您已经安装了 <a href="https://docs.docker.com/install/">Docker Engine</a> 和 <a href="https://docs.docker.com/compose/install/">Docker Compose</a>. 您不需要安装Python或Redis，因为两者都是由Docker镜像提供的。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Get started with Docker Compose",originalurl:"https://docs.docker.com/compose/gettingstarted/"}]},{month:"09",posts:[{file:"2018-09-19-front-end-interview-questions--what-do-you-want-to-ask.md",relativePath:"blog/2018/09/19/front-end-interview-questions--what-do-you-want-to-ask.md",title:"前端面试题之他们想问什么？",date:"2018-09-19 22:55:43 +0800",year:"2018",month:"09",day:"19",slug:"front-end-interview-questions--what-do-you-want-to-ask",route:"/blog/2018/09/19/front-end-interview-questions--what-do-you-want-to-ask/",url:"http://blog.w3cub.com/blog/2018/09/19/front-end-interview-questions--what-do-you-want-to-ask/",categories:["interview"],tags:[],comments:!0,layout:"post",excerpt:`最近在找工作遇到很多奇葩的面试问题？怎么说呢，就是比较书面性的，比较学术性的问题？
今天大家分享一下吧，我们来分析一下究竟这些问题究竟在问什么？跟最终像表达的是什么？
对于面试题，真是千秋各异，有些公司喜欢问原理，有些公司不管原理什么的，直接那个API怎么怎么用！`,excerptHtml:`<p>最近在找工作遇到很多奇葩的面试问题？怎么说呢，就是比较书面性的，比较学术性的问题？<br>
今天大家分享一下吧，我们来分析一下究竟这些问题究竟在问什么？跟最终像表达的是什么？<br>
对于面试题，真是千秋各异，有些公司喜欢问原理，有些公司不管原理什么的，直接那个API怎么怎么用！</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2018-09-19-complete-nginx-cookbook-notes.md",relativePath:"blog/2018/09/19/complete-nginx-cookbook-notes.md",title:"Complete NGINX Cookbook notes",date:"2018-09-19 12:51:43 +0800",year:"2018",month:"09",day:"19",slug:"complete-nginx-cookbook-notes",route:"/blog/2018/09/19/complete-nginx-cookbook-notes/",url:"http://blog.w3cub.com/blog/2018/09/19/complete-nginx-cookbook-notes/",categories:["nginx"],tags:[],comments:!0,layout:"post",excerpt:`Complete NGINX Cookbook 首先这本说是可以免费下载的。   

https://www.nginx.com/resources/library/complete-nginx-cookbook/

正题

我们都清楚 O’Reilly Cookbook 类型的书籍的风格，主要行文风格都是提出问题，给出答案并解决问题。

这本说主要分为三部分讲解：

- Part I: Load Balancing and HTTP Caching（负载平衡和HTTP缓存）   
- Part II: Security and Access （安全和访问）   
- Part III: Deployment and Operations （部署和运营）  

最常用到的当然是第一章，负载均衡；十一章，访问控制，如何设置跨域；十三章，https配置等。
相对于开发者而言，我们更多的只需要了解第一部分。第三部分对于开发者没有什么必要，所以就没有记录，有需要的可以自行阅读。`,excerptHtml:`<p>Complete NGINX Cookbook 首先这本说是可以免费下载的。</p>
<p><a href="https://www.nginx.com/resources/library/complete-nginx-cookbook/">https://www.nginx.com/resources/library/complete-nginx-cookbook/</a></p>
<p>正题</p>
<p>我们都清楚 O’Reilly Cookbook 类型的书籍的风格，主要行文风格都是提出问题，给出答案并解决问题。</p>
<p>这本说主要分为三部分讲解：</p>
<ul>
<li>Part I: Load Balancing and HTTP Caching（负载平衡和HTTP缓存）</li>
<li>Part II: Security and Access （安全和访问）</li>
<li>Part III: Deployment and Operations （部署和运营）</li>
</ul>
<p>最常用到的当然是第一章，负载均衡；十一章，访问控制，如何设置跨域；十三章，https配置等。<br>
相对于开发者而言，我们更多的只需要了解第一部分。第三部分对于开发者没有什么必要，所以就没有记录，有需要的可以自行阅读。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{month:"06",posts:[{file:"2018-06-01-how-to-properly-uninstall-service-worker.md",relativePath:"blog/2018/06/01/how-to-properly-uninstall-service-worker.md",title:"How to properly uninstall Service Worker？",date:"2018-06-01 15:10:43 +0000",year:"2018",month:"06",day:"01",slug:"how-to-properly-uninstall-service-worker",route:"/blog/2018/06/01/how-to-properly-uninstall-service-worker/",url:"http://blog.w3cub.com/blog/2018/06/01/how-to-properly-uninstall-service-worker/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`如何正确地卸载Service Worker？

以下链接， Google Developers Service Worker工作原理：
https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle#updates

但是假如某一天你网站不需要 Service Worker，如何正确地卸载呢？

以下以 create-react-app 为例子:`,excerptHtml:`<p>如何正确地卸载Service Worker？</p>
<p>以下链接， Google Developers Service Worker工作原理：<br>
<a href="https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle#updates">https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle#updates</a></p>
<p>但是假如某一天你网站不需要 Service Worker，如何正确地卸载呢？</p>
<p>以下以 create-react-app 为例子:</p>
`,hasMore:!0,statement:!0,translate:!1}]}]},{year:"2017",months:[{month:"08",posts:[{file:"2017-08-06-sse-data-push-note.md",relativePath:"blog/2017/08/06/sse-data-push-note.md",title:"《html5数据推送应用开发》读书摘要",date:"2017-08-06 09:18:14 +0000",year:"2017",month:"08",day:"06",slug:"sse-data-push-note",route:"/blog/2017/08/06/sse-data-push-note/",url:"http://blog.w3cub.com/blog/2017/08/06/sse-data-push-note/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`书很薄，在图书馆瞄了一下，知识点不多。
基本上第二章基本讲完，其他讲解都是一些擦边的，兼容性，安全性，……
可以总结为如下：`,excerptHtml:`<p>书很薄，在图书馆瞄了一下，知识点不多。<br>
基本上第二章基本讲完，其他讲解都是一些擦边的，兼容性，安全性，……<br>
可以总结为如下：</p>
`,hasMore:!0,statement:!0,translate:!1}]},{month:"06",posts:[{file:"2017-06-20-today-you-should-know-scrapy.md",relativePath:"blog/2017/06/20/today-you-should-know-scrapy.md",title:"每日一点点之scrapy",date:"2017-06-20 23:19:58 +0800",year:"2017",month:"06",day:"20",slug:"today-you-should-know-scrapy",route:"/blog/2017/06/20/today-you-should-know-scrapy/",url:"http://blog.w3cub.com/blog/2017/06/20/today-you-should-know-scrapy/",categories:["information"],tags:[],comments:!0,layout:"post",excerpt:`Scrapy 是什么？

Scrapy是一个基于Python的高级爬虫框架，只需要简单的配置就可以实现你大大的需求。

为什么要介绍Scrapy，内容时代了，没有内容再好看的网站，那又有什么用呢？`,excerptHtml:`<p>Scrapy 是什么？</p>
<p>Scrapy是一个基于Python的高级爬虫框架，只需要简单的配置就可以实现你大大的需求。</p>
<p>为什么要介绍Scrapy，内容时代了，没有内容再好看的网站，那又有什么用呢？</p>
`,hasMore:!0,statement:!0,translate:!1}]},{month:"01",posts:[{file:"2017-01-02-hello-2017.md",relativePath:"blog/2017/01/02/hello-2017.md",title:"你好2017",date:"2017-01-02 16:27:08 +0800",year:"2017",month:"01",day:"02",slug:"hello-2017",route:"/blog/2017/01/02/hello-2017/",url:"http://blog.w3cub.com/blog/2017/01/02/hello-2017/",categories:["project"],tags:["总结，n2017"],comments:!0,layout:"post",excerpt:`2017年，起床的第一天，朋友圈里面的都是困难群众。谢谢主席关心的调侃。

2016的计划完成了多少，小目标还是有的，天马行空的就别谈了。该写的写了，头脑发热能折腾到2,3点。`,excerptHtml:`<p>2017年，起床的第一天，朋友圈里面的都是困难群众。谢谢主席关心的调侃。</p>
<p>2016的计划完成了多少，小目标还是有的，天马行空的就别谈了。该写的写了，头脑发热能折腾到2,3点。</p>
`,hasMore:!0,statement:!0,translate:!1}]}]},{year:"2016",months:[{month:"07",posts:[{file:"2016-07-25-cozhihu-release.md",relativePath:"blog/2016/07/25/cozhihu-release.md",title:"多彩知乎发布啦",date:"2016-07-25 22:10:46 +0800",year:"2016",month:"07",day:"25",slug:"cozhihu-release",route:"/blog/2016/07/25/cozhihu-release/",url:"http://blog.w3cub.com/blog/2016/07/25/cozhihu-release/",categories:["project"],tags:["chrome","extension","知乎"],comments:!0,layout:"post",excerpt:`cozhihu(多彩知乎)发布啦！

> cozhihu是一款知乎皮肤chrome扩展应用。

多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。`,excerptHtml:`<p>cozhihu(多彩知乎)发布啦！</p>
<blockquote>
<p>cozhihu是一款知乎皮肤chrome扩展应用。</p>
</blockquote>
<p>多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{month:"05",posts:[{file:"2016-05-28-start-your-shell-tour-from-a-question.md",relativePath:"blog/2016/05/28/start-your-shell-tour-from-a-question.md",title:"start your shell tour from a question",date:"2016-05-28 16:09:21 +0800",year:"2016",month:"05",day:"28",slug:"start-your-shell-tour-from-a-question",route:"/blog/2016/05/28/start-your-shell-tour-from-a-question/",url:"http://blog.w3cub.com/blog/2016/05/28/start-your-shell-tour-from-a-question/",categories:["shell"],tags:["shell","ubuntu","linux"],comments:!0,layout:"post",excerpt:`Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.


A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to "Rename multiple files shell"? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow [https://stackoverflow.com/questions/6911301/rename-multiple-files-shell](https://stackoverflow.com/questions/6911301/rename-multiple-files-shell).`,excerptHtml:`<p>Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.</p>
<p>A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to &quot;Rename multiple files shell&quot;? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow <a href="https://stackoverflow.com/questions/6911301/rename-multiple-files-shell">https://stackoverflow.com/questions/6911301/rename-multiple-files-shell</a>.</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2016-05-25-blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x.md",relativePath:"blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x.md",title:"Blog Upgrade from Octopress 2.x to Jekyll 3.x",date:"2016-05-25 08:06:09 +0800",year:"2016",month:"05",day:"25",slug:"blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x",route:"/blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x/",url:"http://blog.w3cub.com/blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x/",categories:["jekyll"],tags:["octopress","jekyll"],comments:!0,layout:"post",excerpt:`Good news, my blog had Upgrade from Octopress 2.x to Jekyll 3.x. It is not difficult to do this, if you follow me step by step.

As you know, Octopress 2.x is based on Jekyll 2.x. so "Upgrade from Octopress 2.x to Jekyll 3.x" mean that upgrading Jekyll 2.x to Jekyll 3.x.`,excerptHtml:`<p>Good news, my blog had Upgrade from Octopress 2.x to Jekyll 3.x. It is not difficult to do this, if you follow me step by step.</p>
<p>As you know, Octopress 2.x is based on Jekyll 2.x. so &quot;Upgrade from Octopress 2.x to Jekyll 3.x&quot; mean that upgrading Jekyll 2.x to Jekyll 3.x.</p>
`,hasMore:!0,statement:!0,translate:!1}]}]},{year:"2015",months:[{month:"12",posts:[{file:"2015-12-08-docs-w3cub-release.md",relativePath:"blog/2015/12/08/docs-w3cub-release.md",title:"docs w3cub is on",date:"2015-12-08 22:23:26 +0800",year:"2015",month:"12",day:"08",slug:"docs-w3cub-release",route:"/blog/2015/12/08/docs-w3cub-release/",url:"http://blog.w3cub.com/blog/2015/12/08/docs-w3cub-release/",categories:["project"],tags:["project","development","documents","w3cub"],comments:!0,layout:"post",excerpt:`## Preface

[docs.w3cub](http://docs.w3cub.com/) project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time. 

As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.`,excerptHtml:`<h2>Preface</h2>
<p><a href="http://docs.w3cub.com/">docs.w3cub</a> project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time.</p>
<p>As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{month:"07",posts:[{file:"2015-07-15-fuzzy-scoring-regex-mayhem-zh.md",relativePath:"blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh.md",title:"模糊匹配查询正则表达式探究",date:"2015-07-15 22:09:43 +0800",year:"2015",month:"07",day:"15",slug:"fuzzy-scoring-regex-mayhem-zh",route:"/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",url:"http://blog.w3cub.com/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",categories:["javascript"],tags:["fuzzy","search","ux","regex","lazy"],comments:!0,layout:"post",excerpt:`Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing "uni" into a country input field actually intends to select? It could match any of these:

自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：

* Tanzania, [**U**][**n**][**i**]ted Republic of
* [**U**][**n**][**i**]ted Arab Emirates
* [**U**][**n**][**i**]ted Kingdom
* [**U**][**n**][**i**]ted States
* T[**u**][**n**][**i**]sia

Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.

当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。`,excerptHtml:`<p>Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing &quot;uni&quot; into a country input field actually intends to select? It could match any of these:</p>
<p>自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：</p>
<ul>
<li>Tanzania, [<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Republic of</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Arab Emirates</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Kingdom</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted States</li>
<li>T[<strong>u</strong>][<strong>n</strong>][<strong>i</strong>]sia</li>
</ul>
<p>Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.</p>
<p>当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Fuzzy Scoring Regex Mayhem",originalurl:"http://james.padolsey.com/javascript/fuzzy-scoring-regex-mayhem/"}]},{month:"06",posts:[{file:"2015-06-28-rvm-help.md",relativePath:"blog/2015/06/28/rvm-help.md",title:"rvm help",date:"2015-06-28 13:12:54 +0800",year:"2015",month:"06",day:"28",slug:"rvm-help",route:"/blog/2015/06/28/rvm-help/",url:"http://blog.w3cub.com/blog/2015/06/28/rvm-help/",categories:["ruby"],tags:["rvm","ruby"],comments:!0,layout:"post",excerpt:`常用命令（Action）：

	list        :: show currently installed rubies, interactive output.
	install     :: install one or many ruby versions
	use         :: setup current shell to use a specific ruby version`,excerptHtml:`<p>常用命令（Action）：</p>
<pre><code>list        :: show currently installed rubies, interactive output.
install     :: install one or many ruby versions
use         :: setup current shell to use a specific ruby version
</code></pre>
`,hasMore:!0,statement:!1,translate:!1},{file:"2015-06-20-octopress-config.md",relativePath:"blog/2015/06/20/octopress-config.md",title:"octopress configuration",date:"2015-06-20 23:16:31 +0800",year:"2015",month:"06",day:"20",slug:"octopress-config",route:"/blog/2015/06/20/octopress-config/",url:"http://blog.w3cub.com/blog/2015/06/20/octopress-config/",categories:["octopress"],tags:["octopress","jekyll"],comments:!0,layout:"post",excerpt:"## 前言\n假如想省钱，只是写写博客而已。免去服务器麻烦。推荐你用octopress，可以肯定的，没有wordpress 那么多功能。octopress 是基于 jekyll 的 静态化博客，可以在github pages 和 gitcafe 等上运行。下面我们来部署一下 我们的`A blogging framework for hackers.` 博客。",excerptHtml:`<h2>前言</h2>
<p>假如想省钱，只是写写博客而已。免去服务器麻烦。推荐你用octopress，可以肯定的，没有wordpress 那么多功能。octopress 是基于 jekyll 的 静态化博客，可以在github pages 和 gitcafe 等上运行。下面我们来部署一下 我们的<code>A blogging framework for hackers.</code> 博客。</p>
`,hasMore:!0,statement:!0,translate:!1}]}]},{year:"2014",months:[{month:"07",posts:[{file:"2014-07-13-svg-canvas-positioning.md",relativePath:"blog/2014/07/13/svg-canvas-positioning.md",title:"svg画布定位",date:"2014-07-13 19:55:00 +0000",year:"2014",month:"07",day:"13",slug:"svg-canvas-positioning",route:"/blog/2014/07/13/svg-canvas-positioning/",url:"http://blog.w3cub.com/blog/2014/07/13/svg-canvas-positioning/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`// 角度(angle)转弧度(radian)


\`\`\`js

var radian = angle * Math.PI / 180;
var angle = radian* 180/ Math.PI;
alert(radian/ angle == Math.PI / 180);
\`\`\``,excerptHtml:`<p>// 角度(angle)转弧度(radian)</p>
<pre><code class="language-js">
var radian = angle * Math.PI / 180;
var angle = radian* 180/ Math.PI;
alert(radian/ angle == Math.PI / 180);
</code></pre>
`,hasMore:!0,statement:!0,translate:!1}]}]},{year:"2013",months:[{month:"10",posts:[{file:"2013-10-19-javascript-object-and-class.md",relativePath:"blog/2013/10/19/javascript-object-and-class.md",title:"javascript 对象中的复制，继承，引用，浅拷贝，深拷贝，多态，静态方法",date:"2013-10-19 15:10:43 +0800",year:"2013",month:"10",day:"19",slug:"javascript-object-and-class",route:"/blog/2013/10/19/javascript-object-and-class/",url:"http://blog.w3cub.com/blog/2013/10/19/javascript-object-and-class/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`## 导言

javascript与C,C++,Java等语言，他们之间总让人感觉存在一层纱，javascript易入门，难深入，而其他则相反（个人观点）。

其实不论什么语言，难与易的突破口都在语法基础上，当你越学得深入，你会发现语言之间的相同是如此的美妙。其实个人感觉javascript是相对其他语言是最容易学的一种语言。但部分人确认为，javascript十分难学，什么兼容性都把你搞死了。个人认为应该把javascript的难与易一分为二。javascript的语言是相对其他语言简单的，而且没有过多的语法概念（泛型，多态，模板），让编程者留下很多可以思考和想象的空间。或许多人喜欢javascript就是因为它的灵活性。`,excerptHtml:`<h2>导言</h2>
<p>javascript与C,C++,Java等语言，他们之间总让人感觉存在一层纱，javascript易入门，难深入，而其他则相反（个人观点）。</p>
<p>其实不论什么语言，难与易的突破口都在语法基础上，当你越学得深入，你会发现语言之间的相同是如此的美妙。其实个人感觉javascript是相对其他语言是最容易学的一种语言。但部分人确认为，javascript十分难学，什么兼容性都把你搞死了。个人认为应该把javascript的难与易一分为二。javascript的语言是相对其他语言简单的，而且没有过多的语法概念（泛型，多态，模板），让编程者留下很多可以思考和想象的空间。或许多人喜欢javascript就是因为它的灵活性。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{month:"08",posts:[{file:"2013-08-19-python-generate-banks-data-css-sprite.md",relativePath:"blog/2013/08/19/python-generate-banks-data-css-sprite.md",title:"python银行数据渲染css sprite",date:"2013-08-19 13:44:09 +0800",year:"2013",month:"08",day:"19",slug:"python-generate-banks-data-css-sprite",route:"/blog/2013/08/19/python-generate-banks-data-css-sprite/",url:"http://blog.w3cub.com/blog/2013/08/19/python-generate-banks-data-css-sprite/",categories:["python"],tags:[],comments:!0,layout:"post",excerpt:`前端处理重复列表类型数据都是十分繁琐的，让我们一劳永日吧。

银行类表，航空公司列表,……`,excerptHtml:`<p>前端处理重复列表类型数据都是十分繁琐的，让我们一劳永日吧。</p>
<p>银行类表，航空公司列表,……</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-08-17-javascript-lib-and-other-programming-language-s-getter-and-setter.md",relativePath:"blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter.md",title:"javascript类库中和编程语言中getter和setter",date:"2013-08-17 23:16:31 +0800",year:"2013",month:"08",day:"17",slug:"javascript-lib-and-other-programming-language-s-getter-and-setter",route:"/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",url:"http://blog.w3cub.com/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",categories:["javascript"],tags:["getter","setter","javascript","java"],comments:!0,layout:"post",excerpt:"1.backbonejs中的getter和setter\n\n\n所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了`Pub/Sub模型`,\n例如 `book.on(\"change:title change:author\", ...);`当`book.set('title':'othertitle');`触发`change`对用的`function`,\n解开二重锁 （不等于自身和并且非正在执行change function)。",excerptHtml:`<p>1.backbonejs中的getter和setter</p>
<p>所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了<code>Pub/Sub模型</code>,<br>
例如 <code>book.on(&quot;change:title change:author&quot;, ...);</code>当<code>book.set('title':'othertitle');</code>触发<code>change</code>对用的<code>function</code>,<br>
解开二重锁 （不等于自身和并且非正在执行change function)。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-08-12-python-shell-rename-bankk-data.md",relativePath:"blog/2013/08/12/python-shell-rename-bankk-data.md",title:"python shell 重命名银行数据",date:"2013-08-12 13:39:59 +0800",year:"2013",month:"08",day:"12",slug:"python-shell-rename-bankk-data",route:"/blog/2013/08/12/python-shell-rename-bankk-data/",url:"http://blog.w3cub.com/blog/2013/08/12/python-shell-rename-bankk-data/",categories:["python"],tags:[],comments:!0,layout:"post",excerpt:`\`\`\`py
import os
 
_reName = "ABC,BJBANK,BOC,BSB,CCB,CEB,CITIC,CMB,CMBC,COMM,DBSCN,GDB,HANABANK,HSBC,HXBANK,HZCB,ICBC,JSBANK,KLB,PSBC,SCB,SDB,SJBANK,SPABANK,BHB,SHBANK,WHCCB,BOCD,HBRCU,HDBANK,HSBK,XTB,ZJKCCB,CZCCB,JINCHB,JSB,JZBANK,YQCCB,H3CB,ORBANK,WHBANK,BOCY,BODD,BOJZ,BOYK,FSCB,FXCB,JLRCU,DAQINGB,NBBANK,NJCB,WZCB,BOSZ,CSRCB,CZRCB,EGBANK,GCB,HSBANK,JRCB,KSRB,LSBANK,TCRCB,WJRCB,WRCB,ZRCBANK,FJHXBC,JHBANK,JXBANK,NBYZ,NDHB,SXCB,ZJNX,ARCU,BOD,JJBANK,GZB,JXRCU,NCB,SRBANK,BANKWF,DYCCB,DZBANK,JNBANK,LSBC,QDCCB,QLBANK,RZB,SDRCU,TACCB,AYCB,BOP,BOZK,BZMD,CBKF,HNRCU,NYCB,SCBBANK,SCCB,XCYH,XXBANK,XYBANK,ZZBANK,HBC,HKB,HURCB,WHRCB,HNRCC,DRCBCL,GDRCC,GLBANK,GRCB,NHB,SDEB,SRCB,XLBANK,BGB,GXRCU,LZCCB,CCQTGB,CDCB,CQBANK,CRCBANK,CDRCB,CGNB,DYCB,GYCB,LSCCB,PZHCCB,SCRCU,YBCCB,ZGCCB,GZRCU,ZYCBANK,YNRCC,YXCCB,CABANK,SXRCCU,XABANK,GSRCU,LZYH,NXRCU,SZSBK".split(',')
path = 'F:\\\\PSD2.0\\\\bankalipay\\\\sprite\\\\images\\\\'
for file in os.listdir(path):
    if os.path.isfile(os.path.join(path,file))==True:
        _baseName = os.path.basename(file)
        _id = int(_baseName[9:_baseName.index('.')])
        _newName = _reName[_id - 1 ] + '.png'
        os.rename(os.path.join(path,file),os.path.join(path,_newName))
\`\`\``,excerptHtml:`<pre><code class="language-py">import os
 
_reName = &quot;ABC,BJBANK,BOC,BSB,CCB,CEB,CITIC,CMB,CMBC,COMM,DBSCN,GDB,HANABANK,HSBC,HXBANK,HZCB,ICBC,JSBANK,KLB,PSBC,SCB,SDB,SJBANK,SPABANK,BHB,SHBANK,WHCCB,BOCD,HBRCU,HDBANK,HSBK,XTB,ZJKCCB,CZCCB,JINCHB,JSB,JZBANK,YQCCB,H3CB,ORBANK,WHBANK,BOCY,BODD,BOJZ,BOYK,FSCB,FXCB,JLRCU,DAQINGB,NBBANK,NJCB,WZCB,BOSZ,CSRCB,CZRCB,EGBANK,GCB,HSBANK,JRCB,KSRB,LSBANK,TCRCB,WJRCB,WRCB,ZRCBANK,FJHXBC,JHBANK,JXBANK,NBYZ,NDHB,SXCB,ZJNX,ARCU,BOD,JJBANK,GZB,JXRCU,NCB,SRBANK,BANKWF,DYCCB,DZBANK,JNBANK,LSBC,QDCCB,QLBANK,RZB,SDRCU,TACCB,AYCB,BOP,BOZK,BZMD,CBKF,HNRCU,NYCB,SCBBANK,SCCB,XCYH,XXBANK,XYBANK,ZZBANK,HBC,HKB,HURCB,WHRCB,HNRCC,DRCBCL,GDRCC,GLBANK,GRCB,NHB,SDEB,SRCB,XLBANK,BGB,GXRCU,LZCCB,CCQTGB,CDCB,CQBANK,CRCBANK,CDRCB,CGNB,DYCB,GYCB,LSCCB,PZHCCB,SCRCU,YBCCB,ZGCCB,GZRCU,ZYCBANK,YNRCC,YXCCB,CABANK,SXRCCU,XABANK,GSRCU,LZYH,NXRCU,SZSBK&quot;.split(',')
path = 'F:\\\\PSD2.0\\\\bankalipay\\\\sprite\\\\images\\\\'
for file in os.listdir(path):
    if os.path.isfile(os.path.join(path,file))==True:
        _baseName = os.path.basename(file)
        _id = int(_baseName[9:_baseName.index('.')])
        _newName = _reName[_id - 1 ] + '.png'
        os.rename(os.path.join(path,file),os.path.join(path,_newName))
</code></pre>
`,hasMore:!0,statement:!0,translate:!1}]},{month:"05",posts:[{file:"2013-05-13-about-unicode.md",relativePath:"blog/2013/05/13/about-unicode.md",title:"关于字符串编码[u4e00-u9fa5]",date:"2013-05-13 13:05:55 +0800",year:"2013",month:"05",day:"13",slug:"about-unicode",route:"/blog/2013/05/13/about-unicode/",url:"http://blog.w3cub.com/blog/2013/05/13/about-unicode/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`%u4e00 = 

![](https://user-images.githubusercontent.com/1061012/44942678-2e90e380-adea-11e8-8dab-7aac4af0b67b.jpg)`,excerptHtml:`<p>%u4e00 =</p>
<p><img src="https://user-images.githubusercontent.com/1061012/44942678-2e90e380-adea-11e8-8dab-7aac4af0b67b.jpg" alt=""></p>
`,hasMore:!0,statement:!0,translate:!1}]},{month:"03",posts:[{file:"2013-03-30-qunitjs-header-first.md",relativePath:"blog/2013/03/30/qunitjs-header-first.md",title:"Qunit 入门必读",date:"2013-03-30 12:39:38 +0800",year:"2013",month:"03",day:"30",slug:"qunitjs-header-first",route:"/blog/2013/03/30/qunitjs-header-first/",url:"http://blog.w3cub.com/blog/2013/03/30/qunitjs-header-first/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`0.测试如此简单：

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>QUnit basic example</title>
  <link rel="stylesheet" href="/resources/qunit.css">
</head>
<body>
  <h1 id="qunit-header">QUnit</h1>
  <h2 id="qunit-banner"></h2>
  <div id="qunit-testrunner-toolbar"></div>
  <h2 id="qunit-userAgent"></h2>
  <ol id="qunit-tests"></ol>
  <div id="qunit-fixture"></div>

  <script src="/resources/qunit.js"><\/script>
  <script>
    test( "a basic test example", function() {
      var value = "hello";
      equal( value, "hello", "We expect value to be hello" );
    });
  <\/script>
</body>
</html>
\`\`\``,excerptHtml:`<p>0.测试如此简单：</p>
<pre><code class="language-html">&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;meta charset=&quot;utf-8&quot;&gt;
  &lt;title&gt;QUnit basic example&lt;/title&gt;
  &lt;link rel=&quot;stylesheet&quot; href=&quot;/resources/qunit.css&quot;&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1 id=&quot;qunit-header&quot;&gt;QUnit&lt;/h1&gt;
  &lt;h2 id=&quot;qunit-banner&quot;&gt;&lt;/h2&gt;
  &lt;div id=&quot;qunit-testrunner-toolbar&quot;&gt;&lt;/div&gt;
  &lt;h2 id=&quot;qunit-userAgent&quot;&gt;&lt;/h2&gt;
  &lt;ol id=&quot;qunit-tests&quot;&gt;&lt;/ol&gt;
  &lt;div id=&quot;qunit-fixture&quot;&gt;&lt;/div&gt;

  &lt;script src=&quot;/resources/qunit.js&quot;&gt;&lt;/script&gt;
  &lt;script&gt;
    test( &quot;a basic test example&quot;, function() {
      var value = &quot;hello&quot;;
      equal( value, &quot;hello&quot;, &quot;We expect value to be hello&quot; );
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;
</code></pre>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-29-javascript-scope-pic.md",relativePath:"blog/2013/03/29/javascript-scope-pic.md",title:"javascript作用域迷宫图谱",date:"2013-03-29 13:51:15 +0800",year:"2013",month:"03",day:"29",slug:"javascript-scope-pic",route:"/blog/2013/03/29/javascript-scope-pic/",url:"http://blog.w3cub.com/blog/2013/03/29/javascript-scope-pic/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`分子 原子 质子 中子 电子 原子核 离子

宇宙  银河系  太阳系  地月系

例：我的地址是：宇宙银河系太阳系地月系地球中国广东省广州天河区XXX。

假如外星人来我家作客，必须知道我的地址，才能来我家作客。。。

我的私有财产你不能动，除非我允许(民主社会)：

在javascript或其他语言的作用域中同样有类似的，就是说addClass的内部方法或变量你是不能访问的，除非它定义为全局对象（window.xxxx）。。。`,excerptHtml:`<p>分子 原子 质子 中子 电子 原子核 离子</p>
<p>宇宙  银河系  太阳系  地月系</p>
<p>例：我的地址是：宇宙银河系太阳系地月系地球中国广东省广州天河区XXX。</p>
<p>假如外星人来我家作客，必须知道我的地址，才能来我家作客。。。</p>
<p>我的私有财产你不能动，除非我允许(民主社会)：</p>
<p>在javascript或其他语言的作用域中同样有类似的，就是说addClass的内部方法或变量你是不能访问的，除非它定义为全局对象（window.xxxx）。。。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-27-jquery-one.md",relativePath:"blog/2013/03/27/jquery-one.md",title:"jquery one 工作原理",date:"2013-03-27 11:57:00 +0800",year:"2013",month:"03",day:"27",slug:"jquery-one",route:"/blog/2013/03/27/jquery-one/",url:"http://blog.w3cub.com/blog/2013/03/27/jquery-one/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:"先看一下源码实现",excerptHtml:`<p>先看一下源码实现</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-19-maintainable-javascript-notes.md",relativePath:"blog/2013/03/19/maintainable-javascript-notes.md",title:"《编写可维护的JavaScript》读书笔记（节选)",date:"2013-03-19 13:17:09 +0800",year:"2013",month:"03",day:"19",slug:"maintainable-javascript-notes",route:"/blog/2013/03/19/maintainable-javascript-notes/",url:"http://blog.w3cub.com/blog/2013/03/19/maintainable-javascript-notes/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`1.Basic Formatting:


粗略浏览了一些，其实就是一些习惯问题，例如：

缩进空格，代码换行，常量赋值……

列举各大框架的缩进习惯，2 space ,4 space or 1 tab……`,excerptHtml:`<p>1.Basic Formatting:</p>
<p>粗略浏览了一些，其实就是一些习惯问题，例如：</p>
<p>缩进空格，代码换行，常量赋值……</p>
<p>列举各大框架的缩进习惯，2 space ,4 space or 1 tab……</p>
`,hasMore:!0,statement:!0,translate:!1}]}]},{year:"2012",months:[{month:"11",posts:[{file:"2012-11-10-music-city-hall.md",relativePath:"blog/2012/11/10/music-city-hall.md",title:"city hall",date:"2012-11-10 23:35:19 +0800",year:"2012",month:"11",day:"10",slug:"music-city-hall",route:"/blog/2012/11/10/music-city-hall/",url:"http://blog.w3cub.com/blog/2012/11/10/music-city-hall/",categories:["music"],tags:["song","music","City Hall"],comments:!0,layout:"post",excerpt:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>


Lyrics: 


Title: Blue Caravan  
Artist: Vienna Teng  
Album: Dreaming Through the Noise  
Year: 2006  

me and my baby on a february holiday  
'cause we got the news  
yeah, we got the news  
500 miles and we're gonna make it all the way  
we've got nothing to lose  
we've got nothing to lose`,excerptHtml:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>
<p>Lyrics:</p>
<p>Title: Blue Caravan<br>
Artist: Vienna Teng<br>
Album: Dreaming Through the Noise<br>
Year: 2006</p>
<p>me and my baby on a february holiday<br>
'cause we got the news<br>
yeah, we got the news<br>
500 miles and we're gonna make it all the way<br>
we've got nothing to lose<br>
we've got nothing to lose</p>
`,hasMore:!0,statement:!1,translate:!1}]},{month:"06",posts:[{file:"2012-06-16-python-starter-for-jser.md",relativePath:"blog/2012/06/16/python-starter-for-jser.md",title:"python概念转换dictionary、tuple、和 list",date:"2012-06-16 13:29:31 +0800",year:"2012",month:"06",day:"16",slug:"python-starter-for-jser",route:"/blog/2012/06/16/python-starter-for-jser/",url:"http://blog.w3cub.com/blog/2012/06/16/python-starter-for-jser/",categories:["python"],tags:[],comments:!0,layout:"post",excerpt:`1.**Dictionar **-->Object json

\`\`\`py
d = {"server":"mpilgrim", "database":"master"}
\`\`\`

Dictionary 的 key 是大小写敏感的.

\`\`\`py
d["server"]

del d["server"] #删除单个

d.clear()  #清空
\`\`\``,excerptHtml:`<p>1.**Dictionar **--&gt;Object json</p>
<pre><code class="language-py">d = {&quot;server&quot;:&quot;mpilgrim&quot;, &quot;database&quot;:&quot;master&quot;}
</code></pre>
<p>Dictionary 的 key 是大小写敏感的.</p>
<pre><code class="language-py">d[&quot;server&quot;]

del d[&quot;server&quot;] #删除单个

d.clear()  #清空
</code></pre>
`,hasMore:!0,statement:!0,translate:!1}]},{month:"02",posts:[{file:"2012-02-28-less-and-linear-gradient.md",relativePath:"blog/2012/02/28/less-and-linear-gradient.md",title:"关于lesscss和颜色梯度（linear-gradient ）的一些问题",date:"2012-02-28 12:53:01 +0800",year:"2012",month:"02",day:"28",slug:"less-and-linear-gradient",route:"/blog/2012/02/28/less-and-linear-gradient/",url:"http://blog.w3cub.com/blog/2012/02/28/less-and-linear-gradient/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`## 一、什么是less？

一种 动态 样式 语言.

LESS 将 CSS 赋予了动态语言的特性，如 变量， 继承，运算， 函数.

LESS 既可以在 客户端 上运行 (支持IE 6+, Webkit, Firefox)，也可一在服务端运行 (借助Node.js).`,excerptHtml:`<h2>一、什么是less？</h2>
<p>一种 动态 样式 语言.</p>
<p>LESS 将 CSS 赋予了动态语言的特性，如 变量， 继承，运算， 函数.</p>
<p>LESS 既可以在 客户端 上运行 (支持IE 6+, Webkit, Firefox)，也可一在服务端运行 (借助Node.js).</p>
`,hasMore:!0,statement:!0,translate:!1}]}]}],ea={class:"post"},ta={class:"entry-content"},oa={class:"archive-total"},aa={class:"archive-year"},na={class:"archive-list"},sa=["href"],ra=Z({__name:"BlogArchives",setup(h){const s=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],p=I(()=>ue.reduce((i,m)=>i+m.months.reduce((t,o)=>t+o.posts.length,0),0));function c(i){return s[Number(i)-1]??i}function u(i){const m=i.date.match(/^(\d{4})-(\d{2})-(\d{2})/);return m?`${c(m[2])} ${Number(m[3])}, ${m[1]}`:i.date}return(i,m)=>(n(),r("article",ea,[e("div",ta,[m[0]||(m[0]=e("h1",{class:"title"},"博客归档 Archives",-1)),e("p",oa,"共 "+y(p.value)+" 篇文章",1),(n(!0),r(q,null,_(w(ue),t=>(n(),r("div",{key:t.year,class:"archive-group"},[e("h2",aa,[S(w(Te)),N(" "+y(t.year),1)]),(n(!0),r(q,null,_(t.months,o=>(n(),r("div",{key:o.month,class:"archive-month"},[e("h3",null,y(c(o.month)),1),e("ul",na,[(n(!0),r(q,null,_(o.posts,l=>(n(),r("li",{key:l.route},[S(w(oe)),e("time",null,y(u(l)),1),e("a",{href:l.route},y(l.title),9,sa)]))),128))])]))),128))]))),128))])]))}}),J=[{name:"docker",slug:"docker",count:1,posts:[{file:"2018-12-23-docker-compose-gettingstarted.md",relativePath:"blog/2018/12/23/docker-compose-gettingstarted.md",title:"Docker Compose入门",date:"2018-12-23 13:48:43 +0800",year:"2018",month:"12",day:"23",slug:"docker-compose-gettingstarted",route:"/blog/2018/12/23/docker-compose-gettingstarted/",url:"http://blog.w3cub.com/blog/2018/12/23/docker-compose-gettingstarted/",categories:["docker"],tags:["Docker","Compose"],comments:!0,layout:"post",excerpt:`预计阅读时间：10分钟

在此页面上，您将构建一个在Docker Compose上运行的简单Python Web应用程序。该应用程序使用Flask框架并在Redis中维护一个命中计数器。虽然该示例使用Python，但即使您不熟悉它，此处演示的概念也应该是可以理解的。

## 预先准备

确保您已经安装了 [Docker Engine](https://docs.docker.com/install/) 和 [Docker Compose](https://docs.docker.com/compose/install/). 您不需要安装Python或Redis，因为两者都是由Docker镜像提供的。`,excerptHtml:`<p>预计阅读时间：10分钟</p>
<p>在此页面上，您将构建一个在Docker Compose上运行的简单Python Web应用程序。该应用程序使用Flask框架并在Redis中维护一个命中计数器。虽然该示例使用Python，但即使您不熟悉它，此处演示的概念也应该是可以理解的。</p>
<h2>预先准备</h2>
<p>确保您已经安装了 <a href="https://docs.docker.com/install/">Docker Engine</a> 和 <a href="https://docs.docker.com/compose/install/">Docker Compose</a>. 您不需要安装Python或Redis，因为两者都是由Docker镜像提供的。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Get started with Docker Compose",originalurl:"https://docs.docker.com/compose/gettingstarted/"}]},{name:"information",slug:"information",count:1,posts:[{file:"2017-06-20-today-you-should-know-scrapy.md",relativePath:"blog/2017/06/20/today-you-should-know-scrapy.md",title:"每日一点点之scrapy",date:"2017-06-20 23:19:58 +0800",year:"2017",month:"06",day:"20",slug:"today-you-should-know-scrapy",route:"/blog/2017/06/20/today-you-should-know-scrapy/",url:"http://blog.w3cub.com/blog/2017/06/20/today-you-should-know-scrapy/",categories:["information"],tags:[],comments:!0,layout:"post",excerpt:`Scrapy 是什么？

Scrapy是一个基于Python的高级爬虫框架，只需要简单的配置就可以实现你大大的需求。

为什么要介绍Scrapy，内容时代了，没有内容再好看的网站，那又有什么用呢？`,excerptHtml:`<p>Scrapy 是什么？</p>
<p>Scrapy是一个基于Python的高级爬虫框架，只需要简单的配置就可以实现你大大的需求。</p>
<p>为什么要介绍Scrapy，内容时代了，没有内容再好看的网站，那又有什么用呢？</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"interview",slug:"interview",count:1,posts:[{file:"2018-09-19-front-end-interview-questions--what-do-you-want-to-ask.md",relativePath:"blog/2018/09/19/front-end-interview-questions--what-do-you-want-to-ask.md",title:"前端面试题之他们想问什么？",date:"2018-09-19 22:55:43 +0800",year:"2018",month:"09",day:"19",slug:"front-end-interview-questions--what-do-you-want-to-ask",route:"/blog/2018/09/19/front-end-interview-questions--what-do-you-want-to-ask/",url:"http://blog.w3cub.com/blog/2018/09/19/front-end-interview-questions--what-do-you-want-to-ask/",categories:["interview"],tags:[],comments:!0,layout:"post",excerpt:`最近在找工作遇到很多奇葩的面试问题？怎么说呢，就是比较书面性的，比较学术性的问题？
今天大家分享一下吧，我们来分析一下究竟这些问题究竟在问什么？跟最终像表达的是什么？
对于面试题，真是千秋各异，有些公司喜欢问原理，有些公司不管原理什么的，直接那个API怎么怎么用！`,excerptHtml:`<p>最近在找工作遇到很多奇葩的面试问题？怎么说呢，就是比较书面性的，比较学术性的问题？<br>
今天大家分享一下吧，我们来分析一下究竟这些问题究竟在问什么？跟最终像表达的是什么？<br>
对于面试题，真是千秋各异，有些公司喜欢问原理，有些公司不管原理什么的，直接那个API怎么怎么用！</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"javascript",slug:"javascript",count:14,posts:[{file:"2019-07-01-ssr-types.md",relativePath:"blog/2019/07/01/ssr-types.md",title:"浅谈服务端渲染(SSR)的几种形式",date:"2019-07-01 16:48:43 +0800",year:"2019",month:"07",day:"01",slug:"ssr-types",route:"/blog/2019/07/01/ssr-types/",url:"http://blog.w3cub.com/blog/2019/07/01/ssr-types/",categories:["javascript"],tags:["javascript","node","ssr"],comments:!0,layout:"post",excerpt:"在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。\n```\nassign->('data', $data)\n```\n这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。",excerptHtml:`<p>在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。</p>
<pre><code>assign-&gt;('data', $data)
</code></pre>
<p>这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2019-04-01-js-confusion.md",relativePath:"blog/2019/04/01/js-confusion.md",title:"javascript混淆与解混淆的那些事儿",date:"2019-04-01 13:48:43 +0800",year:"2019",month:"04",day:"01",slug:"js-confusion",route:"/blog/2019/04/01/js-confusion/",url:"http://blog.w3cub.com/blog/2019/04/01/js-confusion/",categories:["javascript"],tags:["javascript","confusion"],comments:!0,layout:"post",excerpt:`像软件加密与解密一样，javascript的混淆与解混淆同属于同一个范畴。道高一尺，魔高一丈。没有永恒的黑，也没有永恒的白。一切都是资本市场驱动行为，现在都流行你能为人解决什么问题，这个概念。那么市场究竟能容纳多少个能解决这种问题的利益者。JS没有秘密。


其实本人不赞成javascript进行hash混淆处理，一拖慢运行时速度，二体积大。JS代码前端可获取，天生赋予“开源”属性，都可以在chrome devTools下查看。JS非压缩性混淆完全违法前端优化准则。`,excerptHtml:`<p>像软件加密与解密一样，javascript的混淆与解混淆同属于同一个范畴。道高一尺，魔高一丈。没有永恒的黑，也没有永恒的白。一切都是资本市场驱动行为，现在都流行你能为人解决什么问题，这个概念。那么市场究竟能容纳多少个能解决这种问题的利益者。JS没有秘密。</p>
<p>其实本人不赞成javascript进行hash混淆处理，一拖慢运行时速度，二体积大。JS代码前端可获取，天生赋予“开源”属性，都可以在chrome devTools下查看。JS非压缩性混淆完全违法前端优化准则。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2018-06-01-how-to-properly-uninstall-service-worker.md",relativePath:"blog/2018/06/01/how-to-properly-uninstall-service-worker.md",title:"How to properly uninstall Service Worker？",date:"2018-06-01 15:10:43 +0000",year:"2018",month:"06",day:"01",slug:"how-to-properly-uninstall-service-worker",route:"/blog/2018/06/01/how-to-properly-uninstall-service-worker/",url:"http://blog.w3cub.com/blog/2018/06/01/how-to-properly-uninstall-service-worker/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`如何正确地卸载Service Worker？

以下链接， Google Developers Service Worker工作原理：
https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle#updates

但是假如某一天你网站不需要 Service Worker，如何正确地卸载呢？

以下以 create-react-app 为例子:`,excerptHtml:`<p>如何正确地卸载Service Worker？</p>
<p>以下链接， Google Developers Service Worker工作原理：<br>
<a href="https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle#updates">https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle#updates</a></p>
<p>但是假如某一天你网站不需要 Service Worker，如何正确地卸载呢？</p>
<p>以下以 create-react-app 为例子:</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2017-08-06-sse-data-push-note.md",relativePath:"blog/2017/08/06/sse-data-push-note.md",title:"《html5数据推送应用开发》读书摘要",date:"2017-08-06 09:18:14 +0000",year:"2017",month:"08",day:"06",slug:"sse-data-push-note",route:"/blog/2017/08/06/sse-data-push-note/",url:"http://blog.w3cub.com/blog/2017/08/06/sse-data-push-note/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`书很薄，在图书馆瞄了一下，知识点不多。
基本上第二章基本讲完，其他讲解都是一些擦边的，兼容性，安全性，……
可以总结为如下：`,excerptHtml:`<p>书很薄，在图书馆瞄了一下，知识点不多。<br>
基本上第二章基本讲完，其他讲解都是一些擦边的，兼容性，安全性，……<br>
可以总结为如下：</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2015-07-15-fuzzy-scoring-regex-mayhem-zh.md",relativePath:"blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh.md",title:"模糊匹配查询正则表达式探究",date:"2015-07-15 22:09:43 +0800",year:"2015",month:"07",day:"15",slug:"fuzzy-scoring-regex-mayhem-zh",route:"/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",url:"http://blog.w3cub.com/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",categories:["javascript"],tags:["fuzzy","search","ux","regex","lazy"],comments:!0,layout:"post",excerpt:`Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing "uni" into a country input field actually intends to select? It could match any of these:

自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：

* Tanzania, [**U**][**n**][**i**]ted Republic of
* [**U**][**n**][**i**]ted Arab Emirates
* [**U**][**n**][**i**]ted Kingdom
* [**U**][**n**][**i**]ted States
* T[**u**][**n**][**i**]sia

Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.

当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。`,excerptHtml:`<p>Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing &quot;uni&quot; into a country input field actually intends to select? It could match any of these:</p>
<p>自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：</p>
<ul>
<li>Tanzania, [<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Republic of</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Arab Emirates</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Kingdom</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted States</li>
<li>T[<strong>u</strong>][<strong>n</strong>][<strong>i</strong>]sia</li>
</ul>
<p>Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.</p>
<p>当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Fuzzy Scoring Regex Mayhem",originalurl:"http://james.padolsey.com/javascript/fuzzy-scoring-regex-mayhem/"},{file:"2014-07-13-svg-canvas-positioning.md",relativePath:"blog/2014/07/13/svg-canvas-positioning.md",title:"svg画布定位",date:"2014-07-13 19:55:00 +0000",year:"2014",month:"07",day:"13",slug:"svg-canvas-positioning",route:"/blog/2014/07/13/svg-canvas-positioning/",url:"http://blog.w3cub.com/blog/2014/07/13/svg-canvas-positioning/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`// 角度(angle)转弧度(radian)


\`\`\`js

var radian = angle * Math.PI / 180;
var angle = radian* 180/ Math.PI;
alert(radian/ angle == Math.PI / 180);
\`\`\``,excerptHtml:`<p>// 角度(angle)转弧度(radian)</p>
<pre><code class="language-js">
var radian = angle * Math.PI / 180;
var angle = radian* 180/ Math.PI;
alert(radian/ angle == Math.PI / 180);
</code></pre>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-10-19-javascript-object-and-class.md",relativePath:"blog/2013/10/19/javascript-object-and-class.md",title:"javascript 对象中的复制，继承，引用，浅拷贝，深拷贝，多态，静态方法",date:"2013-10-19 15:10:43 +0800",year:"2013",month:"10",day:"19",slug:"javascript-object-and-class",route:"/blog/2013/10/19/javascript-object-and-class/",url:"http://blog.w3cub.com/blog/2013/10/19/javascript-object-and-class/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`## 导言

javascript与C,C++,Java等语言，他们之间总让人感觉存在一层纱，javascript易入门，难深入，而其他则相反（个人观点）。

其实不论什么语言，难与易的突破口都在语法基础上，当你越学得深入，你会发现语言之间的相同是如此的美妙。其实个人感觉javascript是相对其他语言是最容易学的一种语言。但部分人确认为，javascript十分难学，什么兼容性都把你搞死了。个人认为应该把javascript的难与易一分为二。javascript的语言是相对其他语言简单的，而且没有过多的语法概念（泛型，多态，模板），让编程者留下很多可以思考和想象的空间。或许多人喜欢javascript就是因为它的灵活性。`,excerptHtml:`<h2>导言</h2>
<p>javascript与C,C++,Java等语言，他们之间总让人感觉存在一层纱，javascript易入门，难深入，而其他则相反（个人观点）。</p>
<p>其实不论什么语言，难与易的突破口都在语法基础上，当你越学得深入，你会发现语言之间的相同是如此的美妙。其实个人感觉javascript是相对其他语言是最容易学的一种语言。但部分人确认为，javascript十分难学，什么兼容性都把你搞死了。个人认为应该把javascript的难与易一分为二。javascript的语言是相对其他语言简单的，而且没有过多的语法概念（泛型，多态，模板），让编程者留下很多可以思考和想象的空间。或许多人喜欢javascript就是因为它的灵活性。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-08-17-javascript-lib-and-other-programming-language-s-getter-and-setter.md",relativePath:"blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter.md",title:"javascript类库中和编程语言中getter和setter",date:"2013-08-17 23:16:31 +0800",year:"2013",month:"08",day:"17",slug:"javascript-lib-and-other-programming-language-s-getter-and-setter",route:"/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",url:"http://blog.w3cub.com/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",categories:["javascript"],tags:["getter","setter","javascript","java"],comments:!0,layout:"post",excerpt:"1.backbonejs中的getter和setter\n\n\n所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了`Pub/Sub模型`,\n例如 `book.on(\"change:title change:author\", ...);`当`book.set('title':'othertitle');`触发`change`对用的`function`,\n解开二重锁 （不等于自身和并且非正在执行change function)。",excerptHtml:`<p>1.backbonejs中的getter和setter</p>
<p>所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了<code>Pub/Sub模型</code>,<br>
例如 <code>book.on(&quot;change:title change:author&quot;, ...);</code>当<code>book.set('title':'othertitle');</code>触发<code>change</code>对用的<code>function</code>,<br>
解开二重锁 （不等于自身和并且非正在执行change function)。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-05-13-about-unicode.md",relativePath:"blog/2013/05/13/about-unicode.md",title:"关于字符串编码[u4e00-u9fa5]",date:"2013-05-13 13:05:55 +0800",year:"2013",month:"05",day:"13",slug:"about-unicode",route:"/blog/2013/05/13/about-unicode/",url:"http://blog.w3cub.com/blog/2013/05/13/about-unicode/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`%u4e00 = 

![](https://user-images.githubusercontent.com/1061012/44942678-2e90e380-adea-11e8-8dab-7aac4af0b67b.jpg)`,excerptHtml:`<p>%u4e00 =</p>
<p><img src="https://user-images.githubusercontent.com/1061012/44942678-2e90e380-adea-11e8-8dab-7aac4af0b67b.jpg" alt=""></p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-30-qunitjs-header-first.md",relativePath:"blog/2013/03/30/qunitjs-header-first.md",title:"Qunit 入门必读",date:"2013-03-30 12:39:38 +0800",year:"2013",month:"03",day:"30",slug:"qunitjs-header-first",route:"/blog/2013/03/30/qunitjs-header-first/",url:"http://blog.w3cub.com/blog/2013/03/30/qunitjs-header-first/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`0.测试如此简单：

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>QUnit basic example</title>
  <link rel="stylesheet" href="/resources/qunit.css">
</head>
<body>
  <h1 id="qunit-header">QUnit</h1>
  <h2 id="qunit-banner"></h2>
  <div id="qunit-testrunner-toolbar"></div>
  <h2 id="qunit-userAgent"></h2>
  <ol id="qunit-tests"></ol>
  <div id="qunit-fixture"></div>

  <script src="/resources/qunit.js"><\/script>
  <script>
    test( "a basic test example", function() {
      var value = "hello";
      equal( value, "hello", "We expect value to be hello" );
    });
  <\/script>
</body>
</html>
\`\`\``,excerptHtml:`<p>0.测试如此简单：</p>
<pre><code class="language-html">&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;meta charset=&quot;utf-8&quot;&gt;
  &lt;title&gt;QUnit basic example&lt;/title&gt;
  &lt;link rel=&quot;stylesheet&quot; href=&quot;/resources/qunit.css&quot;&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1 id=&quot;qunit-header&quot;&gt;QUnit&lt;/h1&gt;
  &lt;h2 id=&quot;qunit-banner&quot;&gt;&lt;/h2&gt;
  &lt;div id=&quot;qunit-testrunner-toolbar&quot;&gt;&lt;/div&gt;
  &lt;h2 id=&quot;qunit-userAgent&quot;&gt;&lt;/h2&gt;
  &lt;ol id=&quot;qunit-tests&quot;&gt;&lt;/ol&gt;
  &lt;div id=&quot;qunit-fixture&quot;&gt;&lt;/div&gt;

  &lt;script src=&quot;/resources/qunit.js&quot;&gt;&lt;/script&gt;
  &lt;script&gt;
    test( &quot;a basic test example&quot;, function() {
      var value = &quot;hello&quot;;
      equal( value, &quot;hello&quot;, &quot;We expect value to be hello&quot; );
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;
</code></pre>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-29-javascript-scope-pic.md",relativePath:"blog/2013/03/29/javascript-scope-pic.md",title:"javascript作用域迷宫图谱",date:"2013-03-29 13:51:15 +0800",year:"2013",month:"03",day:"29",slug:"javascript-scope-pic",route:"/blog/2013/03/29/javascript-scope-pic/",url:"http://blog.w3cub.com/blog/2013/03/29/javascript-scope-pic/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`分子 原子 质子 中子 电子 原子核 离子

宇宙  银河系  太阳系  地月系

例：我的地址是：宇宙银河系太阳系地月系地球中国广东省广州天河区XXX。

假如外星人来我家作客，必须知道我的地址，才能来我家作客。。。

我的私有财产你不能动，除非我允许(民主社会)：

在javascript或其他语言的作用域中同样有类似的，就是说addClass的内部方法或变量你是不能访问的，除非它定义为全局对象（window.xxxx）。。。`,excerptHtml:`<p>分子 原子 质子 中子 电子 原子核 离子</p>
<p>宇宙  银河系  太阳系  地月系</p>
<p>例：我的地址是：宇宙银河系太阳系地月系地球中国广东省广州天河区XXX。</p>
<p>假如外星人来我家作客，必须知道我的地址，才能来我家作客。。。</p>
<p>我的私有财产你不能动，除非我允许(民主社会)：</p>
<p>在javascript或其他语言的作用域中同样有类似的，就是说addClass的内部方法或变量你是不能访问的，除非它定义为全局对象（window.xxxx）。。。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-27-jquery-one.md",relativePath:"blog/2013/03/27/jquery-one.md",title:"jquery one 工作原理",date:"2013-03-27 11:57:00 +0800",year:"2013",month:"03",day:"27",slug:"jquery-one",route:"/blog/2013/03/27/jquery-one/",url:"http://blog.w3cub.com/blog/2013/03/27/jquery-one/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:"先看一下源码实现",excerptHtml:`<p>先看一下源码实现</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-03-19-maintainable-javascript-notes.md",relativePath:"blog/2013/03/19/maintainable-javascript-notes.md",title:"《编写可维护的JavaScript》读书笔记（节选)",date:"2013-03-19 13:17:09 +0800",year:"2013",month:"03",day:"19",slug:"maintainable-javascript-notes",route:"/blog/2013/03/19/maintainable-javascript-notes/",url:"http://blog.w3cub.com/blog/2013/03/19/maintainable-javascript-notes/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`1.Basic Formatting:


粗略浏览了一些，其实就是一些习惯问题，例如：

缩进空格，代码换行，常量赋值……

列举各大框架的缩进习惯，2 space ,4 space or 1 tab……`,excerptHtml:`<p>1.Basic Formatting:</p>
<p>粗略浏览了一些，其实就是一些习惯问题，例如：</p>
<p>缩进空格，代码换行，常量赋值……</p>
<p>列举各大框架的缩进习惯，2 space ,4 space or 1 tab……</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2012-02-28-less-and-linear-gradient.md",relativePath:"blog/2012/02/28/less-and-linear-gradient.md",title:"关于lesscss和颜色梯度（linear-gradient ）的一些问题",date:"2012-02-28 12:53:01 +0800",year:"2012",month:"02",day:"28",slug:"less-and-linear-gradient",route:"/blog/2012/02/28/less-and-linear-gradient/",url:"http://blog.w3cub.com/blog/2012/02/28/less-and-linear-gradient/",categories:["javascript"],tags:[],comments:!0,layout:"post",excerpt:`## 一、什么是less？

一种 动态 样式 语言.

LESS 将 CSS 赋予了动态语言的特性，如 变量， 继承，运算， 函数.

LESS 既可以在 客户端 上运行 (支持IE 6+, Webkit, Firefox)，也可一在服务端运行 (借助Node.js).`,excerptHtml:`<h2>一、什么是less？</h2>
<p>一种 动态 样式 语言.</p>
<p>LESS 将 CSS 赋予了动态语言的特性，如 变量， 继承，运算， 函数.</p>
<p>LESS 既可以在 客户端 上运行 (支持IE 6+, Webkit, Firefox)，也可一在服务端运行 (借助Node.js).</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"jekyll",slug:"jekyll",count:1,posts:[{file:"2016-05-25-blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x.md",relativePath:"blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x.md",title:"Blog Upgrade from Octopress 2.x to Jekyll 3.x",date:"2016-05-25 08:06:09 +0800",year:"2016",month:"05",day:"25",slug:"blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x",route:"/blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x/",url:"http://blog.w3cub.com/blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x/",categories:["jekyll"],tags:["octopress","jekyll"],comments:!0,layout:"post",excerpt:`Good news, my blog had Upgrade from Octopress 2.x to Jekyll 3.x. It is not difficult to do this, if you follow me step by step.

As you know, Octopress 2.x is based on Jekyll 2.x. so "Upgrade from Octopress 2.x to Jekyll 3.x" mean that upgrading Jekyll 2.x to Jekyll 3.x.`,excerptHtml:`<p>Good news, my blog had Upgrade from Octopress 2.x to Jekyll 3.x. It is not difficult to do this, if you follow me step by step.</p>
<p>As you know, Octopress 2.x is based on Jekyll 2.x. so &quot;Upgrade from Octopress 2.x to Jekyll 3.x&quot; mean that upgrading Jekyll 2.x to Jekyll 3.x.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"macOS",slug:"macos",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"music",slug:"music",count:1,posts:[{file:"2012-11-10-music-city-hall.md",relativePath:"blog/2012/11/10/music-city-hall.md",title:"city hall",date:"2012-11-10 23:35:19 +0800",year:"2012",month:"11",day:"10",slug:"music-city-hall",route:"/blog/2012/11/10/music-city-hall/",url:"http://blog.w3cub.com/blog/2012/11/10/music-city-hall/",categories:["music"],tags:["song","music","City Hall"],comments:!0,layout:"post",excerpt:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>


Lyrics: 


Title: Blue Caravan  
Artist: Vienna Teng  
Album: Dreaming Through the Noise  
Year: 2006  

me and my baby on a february holiday  
'cause we got the news  
yeah, we got the news  
500 miles and we're gonna make it all the way  
we've got nothing to lose  
we've got nothing to lose`,excerptHtml:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>
<p>Lyrics:</p>
<p>Title: Blue Caravan<br>
Artist: Vienna Teng<br>
Album: Dreaming Through the Noise<br>
Year: 2006</p>
<p>me and my baby on a february holiday<br>
'cause we got the news<br>
yeah, we got the news<br>
500 miles and we're gonna make it all the way<br>
we've got nothing to lose<br>
we've got nothing to lose</p>
`,hasMore:!0,statement:!1,translate:!1}]},{name:"mysql",slug:"mysql",count:2,posts:[{file:"2020-03-24-mysql-function-procedure-to-generate-serial-number.md",relativePath:"blog/2020/03/24/mysql-function-procedure-to-generate-serial-number.md",title:"mysql function procedure trigger to generate serial number",date:"2020-03-24 22:27:44 +0800",year:"2020",month:"03",day:"24",slug:"mysql-function-procedure-to-generate-serial-number",route:"/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",url:"http://blog.w3cub.com/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",categories:["mysql"],tags:["mysql","function","procedure"],comments:!0,layout:"post",excerpt:`Today, we show some useful mysql code about procedure, function and trigger.


## 1. generate serial number by table name using \`function\`
  
rule: prefix + timestr + sequence number`,excerptHtml:`<p>Today, we show some useful mysql code about procedure, function and trigger.</p>
<h2>1. generate serial number by table name using <code>function</code></h2>
<p>rule: prefix + timestr + sequence number</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2020-03-13-group-concat-scences-to-be-used.md",relativePath:"blog/2020/03/13/group-concat-scences-to-be-used.md",title:"group_concat scences to be used",date:"2020-03-13 15:44:47 +0800",year:"2020",month:"03",day:"13",slug:"group-concat-scences-to-be-used",route:"/blog/2020/03/13/group-concat-scences-to-be-used/",url:"http://blog.w3cub.com/blog/2020/03/13/group-concat-scences-to-be-used/",categories:["mysql"],tags:["mysql","groupby","group_concat"],comments:!0,layout:"post",excerpt:`group_concat 只能与groupby连用，分组查询常用场景


场景一：

用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。


场景二：

文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。`,excerptHtml:`<p>group_concat 只能与groupby连用，分组查询常用场景</p>
<p>场景一：</p>
<p>用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。</p>
<p>场景二：</p>
<p>文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"nginx",slug:"nginx",count:1,posts:[{file:"2018-09-19-complete-nginx-cookbook-notes.md",relativePath:"blog/2018/09/19/complete-nginx-cookbook-notes.md",title:"Complete NGINX Cookbook notes",date:"2018-09-19 12:51:43 +0800",year:"2018",month:"09",day:"19",slug:"complete-nginx-cookbook-notes",route:"/blog/2018/09/19/complete-nginx-cookbook-notes/",url:"http://blog.w3cub.com/blog/2018/09/19/complete-nginx-cookbook-notes/",categories:["nginx"],tags:[],comments:!0,layout:"post",excerpt:`Complete NGINX Cookbook 首先这本说是可以免费下载的。   

https://www.nginx.com/resources/library/complete-nginx-cookbook/

正题

我们都清楚 O’Reilly Cookbook 类型的书籍的风格，主要行文风格都是提出问题，给出答案并解决问题。

这本说主要分为三部分讲解：

- Part I: Load Balancing and HTTP Caching（负载平衡和HTTP缓存）   
- Part II: Security and Access （安全和访问）   
- Part III: Deployment and Operations （部署和运营）  

最常用到的当然是第一章，负载均衡；十一章，访问控制，如何设置跨域；十三章，https配置等。
相对于开发者而言，我们更多的只需要了解第一部分。第三部分对于开发者没有什么必要，所以就没有记录，有需要的可以自行阅读。`,excerptHtml:`<p>Complete NGINX Cookbook 首先这本说是可以免费下载的。</p>
<p><a href="https://www.nginx.com/resources/library/complete-nginx-cookbook/">https://www.nginx.com/resources/library/complete-nginx-cookbook/</a></p>
<p>正题</p>
<p>我们都清楚 O’Reilly Cookbook 类型的书籍的风格，主要行文风格都是提出问题，给出答案并解决问题。</p>
<p>这本说主要分为三部分讲解：</p>
<ul>
<li>Part I: Load Balancing and HTTP Caching（负载平衡和HTTP缓存）</li>
<li>Part II: Security and Access （安全和访问）</li>
<li>Part III: Deployment and Operations （部署和运营）</li>
</ul>
<p>最常用到的当然是第一章，负载均衡；十一章，访问控制，如何设置跨域；十三章，https配置等。<br>
相对于开发者而言，我们更多的只需要了解第一部分。第三部分对于开发者没有什么必要，所以就没有记录，有需要的可以自行阅读。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"octopress",slug:"octopress",count:1,posts:[{file:"2015-06-20-octopress-config.md",relativePath:"blog/2015/06/20/octopress-config.md",title:"octopress configuration",date:"2015-06-20 23:16:31 +0800",year:"2015",month:"06",day:"20",slug:"octopress-config",route:"/blog/2015/06/20/octopress-config/",url:"http://blog.w3cub.com/blog/2015/06/20/octopress-config/",categories:["octopress"],tags:["octopress","jekyll"],comments:!0,layout:"post",excerpt:"## 前言\n假如想省钱，只是写写博客而已。免去服务器麻烦。推荐你用octopress，可以肯定的，没有wordpress 那么多功能。octopress 是基于 jekyll 的 静态化博客，可以在github pages 和 gitcafe 等上运行。下面我们来部署一下 我们的`A blogging framework for hackers.` 博客。",excerptHtml:`<h2>前言</h2>
<p>假如想省钱，只是写写博客而已。免去服务器麻烦。推荐你用octopress，可以肯定的，没有wordpress 那么多功能。octopress 是基于 jekyll 的 静态化博客，可以在github pages 和 gitcafe 等上运行。下面我们来部署一下 我们的<code>A blogging framework for hackers.</code> 博客。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"Productivity",slug:"productivity",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"project",slug:"project",count:3,posts:[{file:"2017-01-02-hello-2017.md",relativePath:"blog/2017/01/02/hello-2017.md",title:"你好2017",date:"2017-01-02 16:27:08 +0800",year:"2017",month:"01",day:"02",slug:"hello-2017",route:"/blog/2017/01/02/hello-2017/",url:"http://blog.w3cub.com/blog/2017/01/02/hello-2017/",categories:["project"],tags:["总结，n2017"],comments:!0,layout:"post",excerpt:`2017年，起床的第一天，朋友圈里面的都是困难群众。谢谢主席关心的调侃。

2016的计划完成了多少，小目标还是有的，天马行空的就别谈了。该写的写了，头脑发热能折腾到2,3点。`,excerptHtml:`<p>2017年，起床的第一天，朋友圈里面的都是困难群众。谢谢主席关心的调侃。</p>
<p>2016的计划完成了多少，小目标还是有的，天马行空的就别谈了。该写的写了，头脑发热能折腾到2,3点。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2016-07-25-cozhihu-release.md",relativePath:"blog/2016/07/25/cozhihu-release.md",title:"多彩知乎发布啦",date:"2016-07-25 22:10:46 +0800",year:"2016",month:"07",day:"25",slug:"cozhihu-release",route:"/blog/2016/07/25/cozhihu-release/",url:"http://blog.w3cub.com/blog/2016/07/25/cozhihu-release/",categories:["project"],tags:["chrome","extension","知乎"],comments:!0,layout:"post",excerpt:`cozhihu(多彩知乎)发布啦！

> cozhihu是一款知乎皮肤chrome扩展应用。

多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。`,excerptHtml:`<p>cozhihu(多彩知乎)发布啦！</p>
<blockquote>
<p>cozhihu是一款知乎皮肤chrome扩展应用。</p>
</blockquote>
<p>多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2015-12-08-docs-w3cub-release.md",relativePath:"blog/2015/12/08/docs-w3cub-release.md",title:"docs w3cub is on",date:"2015-12-08 22:23:26 +0800",year:"2015",month:"12",day:"08",slug:"docs-w3cub-release",route:"/blog/2015/12/08/docs-w3cub-release/",url:"http://blog.w3cub.com/blog/2015/12/08/docs-w3cub-release/",categories:["project"],tags:["project","development","documents","w3cub"],comments:!0,layout:"post",excerpt:`## Preface

[docs.w3cub](http://docs.w3cub.com/) project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time. 

As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.`,excerptHtml:`<h2>Preface</h2>
<p><a href="http://docs.w3cub.com/">docs.w3cub</a> project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time.</p>
<p>As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"python",slug:"python",count:3,posts:[{file:"2013-08-19-python-generate-banks-data-css-sprite.md",relativePath:"blog/2013/08/19/python-generate-banks-data-css-sprite.md",title:"python银行数据渲染css sprite",date:"2013-08-19 13:44:09 +0800",year:"2013",month:"08",day:"19",slug:"python-generate-banks-data-css-sprite",route:"/blog/2013/08/19/python-generate-banks-data-css-sprite/",url:"http://blog.w3cub.com/blog/2013/08/19/python-generate-banks-data-css-sprite/",categories:["python"],tags:[],comments:!0,layout:"post",excerpt:`前端处理重复列表类型数据都是十分繁琐的，让我们一劳永日吧。

银行类表，航空公司列表,……`,excerptHtml:`<p>前端处理重复列表类型数据都是十分繁琐的，让我们一劳永日吧。</p>
<p>银行类表，航空公司列表,……</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-08-12-python-shell-rename-bankk-data.md",relativePath:"blog/2013/08/12/python-shell-rename-bankk-data.md",title:"python shell 重命名银行数据",date:"2013-08-12 13:39:59 +0800",year:"2013",month:"08",day:"12",slug:"python-shell-rename-bankk-data",route:"/blog/2013/08/12/python-shell-rename-bankk-data/",url:"http://blog.w3cub.com/blog/2013/08/12/python-shell-rename-bankk-data/",categories:["python"],tags:[],comments:!0,layout:"post",excerpt:`\`\`\`py
import os
 
_reName = "ABC,BJBANK,BOC,BSB,CCB,CEB,CITIC,CMB,CMBC,COMM,DBSCN,GDB,HANABANK,HSBC,HXBANK,HZCB,ICBC,JSBANK,KLB,PSBC,SCB,SDB,SJBANK,SPABANK,BHB,SHBANK,WHCCB,BOCD,HBRCU,HDBANK,HSBK,XTB,ZJKCCB,CZCCB,JINCHB,JSB,JZBANK,YQCCB,H3CB,ORBANK,WHBANK,BOCY,BODD,BOJZ,BOYK,FSCB,FXCB,JLRCU,DAQINGB,NBBANK,NJCB,WZCB,BOSZ,CSRCB,CZRCB,EGBANK,GCB,HSBANK,JRCB,KSRB,LSBANK,TCRCB,WJRCB,WRCB,ZRCBANK,FJHXBC,JHBANK,JXBANK,NBYZ,NDHB,SXCB,ZJNX,ARCU,BOD,JJBANK,GZB,JXRCU,NCB,SRBANK,BANKWF,DYCCB,DZBANK,JNBANK,LSBC,QDCCB,QLBANK,RZB,SDRCU,TACCB,AYCB,BOP,BOZK,BZMD,CBKF,HNRCU,NYCB,SCBBANK,SCCB,XCYH,XXBANK,XYBANK,ZZBANK,HBC,HKB,HURCB,WHRCB,HNRCC,DRCBCL,GDRCC,GLBANK,GRCB,NHB,SDEB,SRCB,XLBANK,BGB,GXRCU,LZCCB,CCQTGB,CDCB,CQBANK,CRCBANK,CDRCB,CGNB,DYCB,GYCB,LSCCB,PZHCCB,SCRCU,YBCCB,ZGCCB,GZRCU,ZYCBANK,YNRCC,YXCCB,CABANK,SXRCCU,XABANK,GSRCU,LZYH,NXRCU,SZSBK".split(',')
path = 'F:\\\\PSD2.0\\\\bankalipay\\\\sprite\\\\images\\\\'
for file in os.listdir(path):
    if os.path.isfile(os.path.join(path,file))==True:
        _baseName = os.path.basename(file)
        _id = int(_baseName[9:_baseName.index('.')])
        _newName = _reName[_id - 1 ] + '.png'
        os.rename(os.path.join(path,file),os.path.join(path,_newName))
\`\`\``,excerptHtml:`<pre><code class="language-py">import os
 
_reName = &quot;ABC,BJBANK,BOC,BSB,CCB,CEB,CITIC,CMB,CMBC,COMM,DBSCN,GDB,HANABANK,HSBC,HXBANK,HZCB,ICBC,JSBANK,KLB,PSBC,SCB,SDB,SJBANK,SPABANK,BHB,SHBANK,WHCCB,BOCD,HBRCU,HDBANK,HSBK,XTB,ZJKCCB,CZCCB,JINCHB,JSB,JZBANK,YQCCB,H3CB,ORBANK,WHBANK,BOCY,BODD,BOJZ,BOYK,FSCB,FXCB,JLRCU,DAQINGB,NBBANK,NJCB,WZCB,BOSZ,CSRCB,CZRCB,EGBANK,GCB,HSBANK,JRCB,KSRB,LSBANK,TCRCB,WJRCB,WRCB,ZRCBANK,FJHXBC,JHBANK,JXBANK,NBYZ,NDHB,SXCB,ZJNX,ARCU,BOD,JJBANK,GZB,JXRCU,NCB,SRBANK,BANKWF,DYCCB,DZBANK,JNBANK,LSBC,QDCCB,QLBANK,RZB,SDRCU,TACCB,AYCB,BOP,BOZK,BZMD,CBKF,HNRCU,NYCB,SCBBANK,SCCB,XCYH,XXBANK,XYBANK,ZZBANK,HBC,HKB,HURCB,WHRCB,HNRCC,DRCBCL,GDRCC,GLBANK,GRCB,NHB,SDEB,SRCB,XLBANK,BGB,GXRCU,LZCCB,CCQTGB,CDCB,CQBANK,CRCBANK,CDRCB,CGNB,DYCB,GYCB,LSCCB,PZHCCB,SCRCU,YBCCB,ZGCCB,GZRCU,ZYCBANK,YNRCC,YXCCB,CABANK,SXRCCU,XABANK,GSRCU,LZYH,NXRCU,SZSBK&quot;.split(',')
path = 'F:\\\\PSD2.0\\\\bankalipay\\\\sprite\\\\images\\\\'
for file in os.listdir(path):
    if os.path.isfile(os.path.join(path,file))==True:
        _baseName = os.path.basename(file)
        _id = int(_baseName[9:_baseName.index('.')])
        _newName = _reName[_id - 1 ] + '.png'
        os.rename(os.path.join(path,file),os.path.join(path,_newName))
</code></pre>
`,hasMore:!0,statement:!0,translate:!1},{file:"2012-06-16-python-starter-for-jser.md",relativePath:"blog/2012/06/16/python-starter-for-jser.md",title:"python概念转换dictionary、tuple、和 list",date:"2012-06-16 13:29:31 +0800",year:"2012",month:"06",day:"16",slug:"python-starter-for-jser",route:"/blog/2012/06/16/python-starter-for-jser/",url:"http://blog.w3cub.com/blog/2012/06/16/python-starter-for-jser/",categories:["python"],tags:[],comments:!0,layout:"post",excerpt:`1.**Dictionar **-->Object json

\`\`\`py
d = {"server":"mpilgrim", "database":"master"}
\`\`\`

Dictionary 的 key 是大小写敏感的.

\`\`\`py
d["server"]

del d["server"] #删除单个

d.clear()  #清空
\`\`\``,excerptHtml:`<p>1.**Dictionar **--&gt;Object json</p>
<pre><code class="language-py">d = {&quot;server&quot;:&quot;mpilgrim&quot;, &quot;database&quot;:&quot;master&quot;}
</code></pre>
<p>Dictionary 的 key 是大小写敏感的.</p>
<pre><code class="language-py">d[&quot;server&quot;]

del d[&quot;server&quot;] #删除单个

d.clear()  #清空
</code></pre>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"ruby",slug:"ruby",count:1,posts:[{file:"2015-06-28-rvm-help.md",relativePath:"blog/2015/06/28/rvm-help.md",title:"rvm help",date:"2015-06-28 13:12:54 +0800",year:"2015",month:"06",day:"28",slug:"rvm-help",route:"/blog/2015/06/28/rvm-help/",url:"http://blog.w3cub.com/blog/2015/06/28/rvm-help/",categories:["ruby"],tags:["rvm","ruby"],comments:!0,layout:"post",excerpt:`常用命令（Action）：

	list        :: show currently installed rubies, interactive output.
	install     :: install one or many ruby versions
	use         :: setup current shell to use a specific ruby version`,excerptHtml:`<p>常用命令（Action）：</p>
<pre><code>list        :: show currently installed rubies, interactive output.
install     :: install one or many ruby versions
use         :: setup current shell to use a specific ruby version
</code></pre>
`,hasMore:!0,statement:!1,translate:!1}]},{name:"shell",slug:"shell",count:1,posts:[{file:"2016-05-28-start-your-shell-tour-from-a-question.md",relativePath:"blog/2016/05/28/start-your-shell-tour-from-a-question.md",title:"start your shell tour from a question",date:"2016-05-28 16:09:21 +0800",year:"2016",month:"05",day:"28",slug:"start-your-shell-tour-from-a-question",route:"/blog/2016/05/28/start-your-shell-tour-from-a-question/",url:"http://blog.w3cub.com/blog/2016/05/28/start-your-shell-tour-from-a-question/",categories:["shell"],tags:["shell","ubuntu","linux"],comments:!0,layout:"post",excerpt:`Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.


A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to "Rename multiple files shell"? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow [https://stackoverflow.com/questions/6911301/rename-multiple-files-shell](https://stackoverflow.com/questions/6911301/rename-multiple-files-shell).`,excerptHtml:`<p>Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.</p>
<p>A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to &quot;Rename multiple files shell&quot;? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow <a href="https://stackoverflow.com/questions/6911301/rename-multiple-files-shell">https://stackoverflow.com/questions/6911301/rename-multiple-files-shell</a>.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"Tools",slug:"tools",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]}],ia={class:"post"},la={class:"entry-content"},pa={class:"archive-total"},ua={class:"archive-list"},ca=["href"],ha={class:"count"},da=Z({__name:"BlogCategories",setup(h){const s=I(()=>J.reduce((p,c)=>p+c.count,0));return(p,c)=>(n(),r("article",ia,[e("div",la,[c[0]||(c[0]=e("h1",{class:"title"},"分类 Categories",-1)),e("p",pa,"共 "+y(w(J).length)+" 个分类 / "+y(s.value)+" 篇文章",1),e("ul",ua,[(n(!0),r(q,null,_(w(J),u=>(n(),r("li",{key:u.slug},[e("a",{href:`/blog/categories/${u.slug}/`},y(u.name),9,ca),e("span",ha,"("+y(u.count)+")",1)]))),128))])])]))}}),W=[{name:"javascript",slug:"javascript",count:3,posts:[{file:"2019-07-01-ssr-types.md",relativePath:"blog/2019/07/01/ssr-types.md",title:"浅谈服务端渲染(SSR)的几种形式",date:"2019-07-01 16:48:43 +0800",year:"2019",month:"07",day:"01",slug:"ssr-types",route:"/blog/2019/07/01/ssr-types/",url:"http://blog.w3cub.com/blog/2019/07/01/ssr-types/",categories:["javascript"],tags:["javascript","node","ssr"],comments:!0,layout:"post",excerpt:"在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。\n```\nassign->('data', $data)\n```\n这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。",excerptHtml:`<p>在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。</p>
<pre><code>assign-&gt;('data', $data)
</code></pre>
<p>这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2019-04-01-js-confusion.md",relativePath:"blog/2019/04/01/js-confusion.md",title:"javascript混淆与解混淆的那些事儿",date:"2019-04-01 13:48:43 +0800",year:"2019",month:"04",day:"01",slug:"js-confusion",route:"/blog/2019/04/01/js-confusion/",url:"http://blog.w3cub.com/blog/2019/04/01/js-confusion/",categories:["javascript"],tags:["javascript","confusion"],comments:!0,layout:"post",excerpt:`像软件加密与解密一样，javascript的混淆与解混淆同属于同一个范畴。道高一尺，魔高一丈。没有永恒的黑，也没有永恒的白。一切都是资本市场驱动行为，现在都流行你能为人解决什么问题，这个概念。那么市场究竟能容纳多少个能解决这种问题的利益者。JS没有秘密。


其实本人不赞成javascript进行hash混淆处理，一拖慢运行时速度，二体积大。JS代码前端可获取，天生赋予“开源”属性，都可以在chrome devTools下查看。JS非压缩性混淆完全违法前端优化准则。`,excerptHtml:`<p>像软件加密与解密一样，javascript的混淆与解混淆同属于同一个范畴。道高一尺，魔高一丈。没有永恒的黑，也没有永恒的白。一切都是资本市场驱动行为，现在都流行你能为人解决什么问题，这个概念。那么市场究竟能容纳多少个能解决这种问题的利益者。JS没有秘密。</p>
<p>其实本人不赞成javascript进行hash混淆处理，一拖慢运行时速度，二体积大。JS代码前端可获取，天生赋予“开源”属性，都可以在chrome devTools下查看。JS非压缩性混淆完全违法前端优化准则。</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2013-08-17-javascript-lib-and-other-programming-language-s-getter-and-setter.md",relativePath:"blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter.md",title:"javascript类库中和编程语言中getter和setter",date:"2013-08-17 23:16:31 +0800",year:"2013",month:"08",day:"17",slug:"javascript-lib-and-other-programming-language-s-getter-and-setter",route:"/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",url:"http://blog.w3cub.com/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",categories:["javascript"],tags:["getter","setter","javascript","java"],comments:!0,layout:"post",excerpt:"1.backbonejs中的getter和setter\n\n\n所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了`Pub/Sub模型`,\n例如 `book.on(\"change:title change:author\", ...);`当`book.set('title':'othertitle');`触发`change`对用的`function`,\n解开二重锁 （不等于自身和并且非正在执行change function)。",excerptHtml:`<p>1.backbonejs中的getter和setter</p>
<p>所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了<code>Pub/Sub模型</code>,<br>
例如 <code>book.on(&quot;change:title change:author&quot;, ...);</code>当<code>book.set('title':'othertitle');</code>触发<code>change</code>对用的<code>function</code>,<br>
解开二重锁 （不等于自身和并且非正在执行change function)。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"jekyll",slug:"jekyll",count:2,posts:[{file:"2016-05-25-blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x.md",relativePath:"blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x.md",title:"Blog Upgrade from Octopress 2.x to Jekyll 3.x",date:"2016-05-25 08:06:09 +0800",year:"2016",month:"05",day:"25",slug:"blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x",route:"/blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x/",url:"http://blog.w3cub.com/blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x/",categories:["jekyll"],tags:["octopress","jekyll"],comments:!0,layout:"post",excerpt:`Good news, my blog had Upgrade from Octopress 2.x to Jekyll 3.x. It is not difficult to do this, if you follow me step by step.

As you know, Octopress 2.x is based on Jekyll 2.x. so "Upgrade from Octopress 2.x to Jekyll 3.x" mean that upgrading Jekyll 2.x to Jekyll 3.x.`,excerptHtml:`<p>Good news, my blog had Upgrade from Octopress 2.x to Jekyll 3.x. It is not difficult to do this, if you follow me step by step.</p>
<p>As you know, Octopress 2.x is based on Jekyll 2.x. so &quot;Upgrade from Octopress 2.x to Jekyll 3.x&quot; mean that upgrading Jekyll 2.x to Jekyll 3.x.</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2015-06-20-octopress-config.md",relativePath:"blog/2015/06/20/octopress-config.md",title:"octopress configuration",date:"2015-06-20 23:16:31 +0800",year:"2015",month:"06",day:"20",slug:"octopress-config",route:"/blog/2015/06/20/octopress-config/",url:"http://blog.w3cub.com/blog/2015/06/20/octopress-config/",categories:["octopress"],tags:["octopress","jekyll"],comments:!0,layout:"post",excerpt:"## 前言\n假如想省钱，只是写写博客而已。免去服务器麻烦。推荐你用octopress，可以肯定的，没有wordpress 那么多功能。octopress 是基于 jekyll 的 静态化博客，可以在github pages 和 gitcafe 等上运行。下面我们来部署一下 我们的`A blogging framework for hackers.` 博客。",excerptHtml:`<h2>前言</h2>
<p>假如想省钱，只是写写博客而已。免去服务器麻烦。推荐你用octopress，可以肯定的，没有wordpress 那么多功能。octopress 是基于 jekyll 的 静态化博客，可以在github pages 和 gitcafe 等上运行。下面我们来部署一下 我们的<code>A blogging framework for hackers.</code> 博客。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"mysql",slug:"mysql",count:2,posts:[{file:"2020-03-24-mysql-function-procedure-to-generate-serial-number.md",relativePath:"blog/2020/03/24/mysql-function-procedure-to-generate-serial-number.md",title:"mysql function procedure trigger to generate serial number",date:"2020-03-24 22:27:44 +0800",year:"2020",month:"03",day:"24",slug:"mysql-function-procedure-to-generate-serial-number",route:"/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",url:"http://blog.w3cub.com/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",categories:["mysql"],tags:["mysql","function","procedure"],comments:!0,layout:"post",excerpt:`Today, we show some useful mysql code about procedure, function and trigger.


## 1. generate serial number by table name using \`function\`
  
rule: prefix + timestr + sequence number`,excerptHtml:`<p>Today, we show some useful mysql code about procedure, function and trigger.</p>
<h2>1. generate serial number by table name using <code>function</code></h2>
<p>rule: prefix + timestr + sequence number</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2020-03-13-group-concat-scences-to-be-used.md",relativePath:"blog/2020/03/13/group-concat-scences-to-be-used.md",title:"group_concat scences to be used",date:"2020-03-13 15:44:47 +0800",year:"2020",month:"03",day:"13",slug:"group-concat-scences-to-be-used",route:"/blog/2020/03/13/group-concat-scences-to-be-used/",url:"http://blog.w3cub.com/blog/2020/03/13/group-concat-scences-to-be-used/",categories:["mysql"],tags:["mysql","groupby","group_concat"],comments:!0,layout:"post",excerpt:`group_concat 只能与groupby连用，分组查询常用场景


场景一：

用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。


场景二：

文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。`,excerptHtml:`<p>group_concat 只能与groupby连用，分组查询常用场景</p>
<p>场景一：</p>
<p>用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。</p>
<p>场景二：</p>
<p>文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"octopress",slug:"octopress",count:2,posts:[{file:"2016-05-25-blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x.md",relativePath:"blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x.md",title:"Blog Upgrade from Octopress 2.x to Jekyll 3.x",date:"2016-05-25 08:06:09 +0800",year:"2016",month:"05",day:"25",slug:"blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x",route:"/blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x/",url:"http://blog.w3cub.com/blog/2016/05/25/blog-upgrade-from-octopress-2-dot-x-to-jekyll-3-dot-x/",categories:["jekyll"],tags:["octopress","jekyll"],comments:!0,layout:"post",excerpt:`Good news, my blog had Upgrade from Octopress 2.x to Jekyll 3.x. It is not difficult to do this, if you follow me step by step.

As you know, Octopress 2.x is based on Jekyll 2.x. so "Upgrade from Octopress 2.x to Jekyll 3.x" mean that upgrading Jekyll 2.x to Jekyll 3.x.`,excerptHtml:`<p>Good news, my blog had Upgrade from Octopress 2.x to Jekyll 3.x. It is not difficult to do this, if you follow me step by step.</p>
<p>As you know, Octopress 2.x is based on Jekyll 2.x. so &quot;Upgrade from Octopress 2.x to Jekyll 3.x&quot; mean that upgrading Jekyll 2.x to Jekyll 3.x.</p>
`,hasMore:!0,statement:!0,translate:!1},{file:"2015-06-20-octopress-config.md",relativePath:"blog/2015/06/20/octopress-config.md",title:"octopress configuration",date:"2015-06-20 23:16:31 +0800",year:"2015",month:"06",day:"20",slug:"octopress-config",route:"/blog/2015/06/20/octopress-config/",url:"http://blog.w3cub.com/blog/2015/06/20/octopress-config/",categories:["octopress"],tags:["octopress","jekyll"],comments:!0,layout:"post",excerpt:"## 前言\n假如想省钱，只是写写博客而已。免去服务器麻烦。推荐你用octopress，可以肯定的，没有wordpress 那么多功能。octopress 是基于 jekyll 的 静态化博客，可以在github pages 和 gitcafe 等上运行。下面我们来部署一下 我们的`A blogging framework for hackers.` 博客。",excerptHtml:`<h2>前言</h2>
<p>假如想省钱，只是写写博客而已。免去服务器麻烦。推荐你用octopress，可以肯定的，没有wordpress 那么多功能。octopress 是基于 jekyll 的 静态化博客，可以在github pages 和 gitcafe 等上运行。下面我们来部署一下 我们的<code>A blogging framework for hackers.</code> 博客。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"7z",slug:"7z",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"App Store",slug:"app-store",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"archive",slug:"archive",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"BetterZip",slug:"betterzip",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"chrome",slug:"chrome",count:1,posts:[{file:"2016-07-25-cozhihu-release.md",relativePath:"blog/2016/07/25/cozhihu-release.md",title:"多彩知乎发布啦",date:"2016-07-25 22:10:46 +0800",year:"2016",month:"07",day:"25",slug:"cozhihu-release",route:"/blog/2016/07/25/cozhihu-release/",url:"http://blog.w3cub.com/blog/2016/07/25/cozhihu-release/",categories:["project"],tags:["chrome","extension","知乎"],comments:!0,layout:"post",excerpt:`cozhihu(多彩知乎)发布啦！

> cozhihu是一款知乎皮肤chrome扩展应用。

多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。`,excerptHtml:`<p>cozhihu(多彩知乎)发布啦！</p>
<blockquote>
<p>cozhihu是一款知乎皮肤chrome扩展应用。</p>
</blockquote>
<p>多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"City Hall",slug:"city-hall",count:1,posts:[{file:"2012-11-10-music-city-hall.md",relativePath:"blog/2012/11/10/music-city-hall.md",title:"city hall",date:"2012-11-10 23:35:19 +0800",year:"2012",month:"11",day:"10",slug:"music-city-hall",route:"/blog/2012/11/10/music-city-hall/",url:"http://blog.w3cub.com/blog/2012/11/10/music-city-hall/",categories:["music"],tags:["song","music","City Hall"],comments:!0,layout:"post",excerpt:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>


Lyrics: 


Title: Blue Caravan  
Artist: Vienna Teng  
Album: Dreaming Through the Noise  
Year: 2006  

me and my baby on a february holiday  
'cause we got the news  
yeah, we got the news  
500 miles and we're gonna make it all the way  
we've got nothing to lose  
we've got nothing to lose`,excerptHtml:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>
<p>Lyrics:</p>
<p>Title: Blue Caravan<br>
Artist: Vienna Teng<br>
Album: Dreaming Through the Noise<br>
Year: 2006</p>
<p>me and my baby on a february holiday<br>
'cause we got the news<br>
yeah, we got the news<br>
500 miles and we're gonna make it all the way<br>
we've got nothing to lose<br>
we've got nothing to lose</p>
`,hasMore:!0,statement:!1,translate:!1}]},{name:"Compose",slug:"compose",count:1,posts:[{file:"2018-12-23-docker-compose-gettingstarted.md",relativePath:"blog/2018/12/23/docker-compose-gettingstarted.md",title:"Docker Compose入门",date:"2018-12-23 13:48:43 +0800",year:"2018",month:"12",day:"23",slug:"docker-compose-gettingstarted",route:"/blog/2018/12/23/docker-compose-gettingstarted/",url:"http://blog.w3cub.com/blog/2018/12/23/docker-compose-gettingstarted/",categories:["docker"],tags:["Docker","Compose"],comments:!0,layout:"post",excerpt:`预计阅读时间：10分钟

在此页面上，您将构建一个在Docker Compose上运行的简单Python Web应用程序。该应用程序使用Flask框架并在Redis中维护一个命中计数器。虽然该示例使用Python，但即使您不熟悉它，此处演示的概念也应该是可以理解的。

## 预先准备

确保您已经安装了 [Docker Engine](https://docs.docker.com/install/) 和 [Docker Compose](https://docs.docker.com/compose/install/). 您不需要安装Python或Redis，因为两者都是由Docker镜像提供的。`,excerptHtml:`<p>预计阅读时间：10分钟</p>
<p>在此页面上，您将构建一个在Docker Compose上运行的简单Python Web应用程序。该应用程序使用Flask框架并在Redis中维护一个命中计数器。虽然该示例使用Python，但即使您不熟悉它，此处演示的概念也应该是可以理解的。</p>
<h2>预先准备</h2>
<p>确保您已经安装了 <a href="https://docs.docker.com/install/">Docker Engine</a> 和 <a href="https://docs.docker.com/compose/install/">Docker Compose</a>. 您不需要安装Python或Redis，因为两者都是由Docker镜像提供的。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Get started with Docker Compose",originalurl:"https://docs.docker.com/compose/gettingstarted/"}]},{name:"compression",slug:"compression",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"confusion",slug:"confusion",count:1,posts:[{file:"2019-04-01-js-confusion.md",relativePath:"blog/2019/04/01/js-confusion.md",title:"javascript混淆与解混淆的那些事儿",date:"2019-04-01 13:48:43 +0800",year:"2019",month:"04",day:"01",slug:"js-confusion",route:"/blog/2019/04/01/js-confusion/",url:"http://blog.w3cub.com/blog/2019/04/01/js-confusion/",categories:["javascript"],tags:["javascript","confusion"],comments:!0,layout:"post",excerpt:`像软件加密与解密一样，javascript的混淆与解混淆同属于同一个范畴。道高一尺，魔高一丈。没有永恒的黑，也没有永恒的白。一切都是资本市场驱动行为，现在都流行你能为人解决什么问题，这个概念。那么市场究竟能容纳多少个能解决这种问题的利益者。JS没有秘密。


其实本人不赞成javascript进行hash混淆处理，一拖慢运行时速度，二体积大。JS代码前端可获取，天生赋予“开源”属性，都可以在chrome devTools下查看。JS非压缩性混淆完全违法前端优化准则。`,excerptHtml:`<p>像软件加密与解密一样，javascript的混淆与解混淆同属于同一个范畴。道高一尺，魔高一丈。没有永恒的黑，也没有永恒的白。一切都是资本市场驱动行为，现在都流行你能为人解决什么问题，这个概念。那么市场究竟能容纳多少个能解决这种问题的利益者。JS没有秘密。</p>
<p>其实本人不赞成javascript进行hash混淆处理，一拖慢运行时速度，二体积大。JS代码前端可获取，天生赋予“开源”属性，都可以在chrome devTools下查看。JS非压缩性混淆完全违法前端优化准则。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"development",slug:"development",count:1,posts:[{file:"2015-12-08-docs-w3cub-release.md",relativePath:"blog/2015/12/08/docs-w3cub-release.md",title:"docs w3cub is on",date:"2015-12-08 22:23:26 +0800",year:"2015",month:"12",day:"08",slug:"docs-w3cub-release",route:"/blog/2015/12/08/docs-w3cub-release/",url:"http://blog.w3cub.com/blog/2015/12/08/docs-w3cub-release/",categories:["project"],tags:["project","development","documents","w3cub"],comments:!0,layout:"post",excerpt:`## Preface

[docs.w3cub](http://docs.w3cub.com/) project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time. 

As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.`,excerptHtml:`<h2>Preface</h2>
<p><a href="http://docs.w3cub.com/">docs.w3cub</a> project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time.</p>
<p>As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"Docker",slug:"docker",count:1,posts:[{file:"2018-12-23-docker-compose-gettingstarted.md",relativePath:"blog/2018/12/23/docker-compose-gettingstarted.md",title:"Docker Compose入门",date:"2018-12-23 13:48:43 +0800",year:"2018",month:"12",day:"23",slug:"docker-compose-gettingstarted",route:"/blog/2018/12/23/docker-compose-gettingstarted/",url:"http://blog.w3cub.com/blog/2018/12/23/docker-compose-gettingstarted/",categories:["docker"],tags:["Docker","Compose"],comments:!0,layout:"post",excerpt:`预计阅读时间：10分钟

在此页面上，您将构建一个在Docker Compose上运行的简单Python Web应用程序。该应用程序使用Flask框架并在Redis中维护一个命中计数器。虽然该示例使用Python，但即使您不熟悉它，此处演示的概念也应该是可以理解的。

## 预先准备

确保您已经安装了 [Docker Engine](https://docs.docker.com/install/) 和 [Docker Compose](https://docs.docker.com/compose/install/). 您不需要安装Python或Redis，因为两者都是由Docker镜像提供的。`,excerptHtml:`<p>预计阅读时间：10分钟</p>
<p>在此页面上，您将构建一个在Docker Compose上运行的简单Python Web应用程序。该应用程序使用Flask框架并在Redis中维护一个命中计数器。虽然该示例使用Python，但即使您不熟悉它，此处演示的概念也应该是可以理解的。</p>
<h2>预先准备</h2>
<p>确保您已经安装了 <a href="https://docs.docker.com/install/">Docker Engine</a> 和 <a href="https://docs.docker.com/compose/install/">Docker Compose</a>. 您不需要安装Python或Redis，因为两者都是由Docker镜像提供的。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Get started with Docker Compose",originalurl:"https://docs.docker.com/compose/gettingstarted/"}]},{name:"documents",slug:"documents",count:1,posts:[{file:"2015-12-08-docs-w3cub-release.md",relativePath:"blog/2015/12/08/docs-w3cub-release.md",title:"docs w3cub is on",date:"2015-12-08 22:23:26 +0800",year:"2015",month:"12",day:"08",slug:"docs-w3cub-release",route:"/blog/2015/12/08/docs-w3cub-release/",url:"http://blog.w3cub.com/blog/2015/12/08/docs-w3cub-release/",categories:["project"],tags:["project","development","documents","w3cub"],comments:!0,layout:"post",excerpt:`## Preface

[docs.w3cub](http://docs.w3cub.com/) project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time. 

As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.`,excerptHtml:`<h2>Preface</h2>
<p><a href="http://docs.w3cub.com/">docs.w3cub</a> project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time.</p>
<p>As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"extension",slug:"extension",count:1,posts:[{file:"2016-07-25-cozhihu-release.md",relativePath:"blog/2016/07/25/cozhihu-release.md",title:"多彩知乎发布啦",date:"2016-07-25 22:10:46 +0800",year:"2016",month:"07",day:"25",slug:"cozhihu-release",route:"/blog/2016/07/25/cozhihu-release/",url:"http://blog.w3cub.com/blog/2016/07/25/cozhihu-release/",categories:["project"],tags:["chrome","extension","知乎"],comments:!0,layout:"post",excerpt:`cozhihu(多彩知乎)发布啦！

> cozhihu是一款知乎皮肤chrome扩展应用。

多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。`,excerptHtml:`<p>cozhihu(多彩知乎)发布啦！</p>
<blockquote>
<p>cozhihu是一款知乎皮肤chrome扩展应用。</p>
</blockquote>
<p>多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"file management",slug:"file-management",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"function",slug:"function",count:1,posts:[{file:"2020-03-24-mysql-function-procedure-to-generate-serial-number.md",relativePath:"blog/2020/03/24/mysql-function-procedure-to-generate-serial-number.md",title:"mysql function procedure trigger to generate serial number",date:"2020-03-24 22:27:44 +0800",year:"2020",month:"03",day:"24",slug:"mysql-function-procedure-to-generate-serial-number",route:"/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",url:"http://blog.w3cub.com/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",categories:["mysql"],tags:["mysql","function","procedure"],comments:!0,layout:"post",excerpt:`Today, we show some useful mysql code about procedure, function and trigger.


## 1. generate serial number by table name using \`function\`
  
rule: prefix + timestr + sequence number`,excerptHtml:`<p>Today, we show some useful mysql code about procedure, function and trigger.</p>
<h2>1. generate serial number by table name using <code>function</code></h2>
<p>rule: prefix + timestr + sequence number</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"fuzzy",slug:"fuzzy",count:1,posts:[{file:"2015-07-15-fuzzy-scoring-regex-mayhem-zh.md",relativePath:"blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh.md",title:"模糊匹配查询正则表达式探究",date:"2015-07-15 22:09:43 +0800",year:"2015",month:"07",day:"15",slug:"fuzzy-scoring-regex-mayhem-zh",route:"/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",url:"http://blog.w3cub.com/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",categories:["javascript"],tags:["fuzzy","search","ux","regex","lazy"],comments:!0,layout:"post",excerpt:`Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing "uni" into a country input field actually intends to select? It could match any of these:

自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：

* Tanzania, [**U**][**n**][**i**]ted Republic of
* [**U**][**n**][**i**]ted Arab Emirates
* [**U**][**n**][**i**]ted Kingdom
* [**U**][**n**][**i**]ted States
* T[**u**][**n**][**i**]sia

Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.

当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。`,excerptHtml:`<p>Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing &quot;uni&quot; into a country input field actually intends to select? It could match any of these:</p>
<p>自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：</p>
<ul>
<li>Tanzania, [<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Republic of</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Arab Emirates</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Kingdom</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted States</li>
<li>T[<strong>u</strong>][<strong>n</strong>][<strong>i</strong>]sia</li>
</ul>
<p>Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.</p>
<p>当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Fuzzy Scoring Regex Mayhem",originalurl:"http://james.padolsey.com/javascript/fuzzy-scoring-regex-mayhem/"}]},{name:"getter",slug:"getter",count:1,posts:[{file:"2013-08-17-javascript-lib-and-other-programming-language-s-getter-and-setter.md",relativePath:"blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter.md",title:"javascript类库中和编程语言中getter和setter",date:"2013-08-17 23:16:31 +0800",year:"2013",month:"08",day:"17",slug:"javascript-lib-and-other-programming-language-s-getter-and-setter",route:"/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",url:"http://blog.w3cub.com/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",categories:["javascript"],tags:["getter","setter","javascript","java"],comments:!0,layout:"post",excerpt:"1.backbonejs中的getter和setter\n\n\n所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了`Pub/Sub模型`,\n例如 `book.on(\"change:title change:author\", ...);`当`book.set('title':'othertitle');`触发`change`对用的`function`,\n解开二重锁 （不等于自身和并且非正在执行change function)。",excerptHtml:`<p>1.backbonejs中的getter和setter</p>
<p>所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了<code>Pub/Sub模型</code>,<br>
例如 <code>book.on(&quot;change:title change:author&quot;, ...);</code>当<code>book.set('title':'othertitle');</code>触发<code>change</code>对用的<code>function</code>,<br>
解开二重锁 （不等于自身和并且非正在执行change function)。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"group_concat",slug:"group-concat",count:1,posts:[{file:"2020-03-13-group-concat-scences-to-be-used.md",relativePath:"blog/2020/03/13/group-concat-scences-to-be-used.md",title:"group_concat scences to be used",date:"2020-03-13 15:44:47 +0800",year:"2020",month:"03",day:"13",slug:"group-concat-scences-to-be-used",route:"/blog/2020/03/13/group-concat-scences-to-be-used/",url:"http://blog.w3cub.com/blog/2020/03/13/group-concat-scences-to-be-used/",categories:["mysql"],tags:["mysql","groupby","group_concat"],comments:!0,layout:"post",excerpt:`group_concat 只能与groupby连用，分组查询常用场景


场景一：

用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。


场景二：

文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。`,excerptHtml:`<p>group_concat 只能与groupby连用，分组查询常用场景</p>
<p>场景一：</p>
<p>用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。</p>
<p>场景二：</p>
<p>文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"groupby",slug:"groupby",count:1,posts:[{file:"2020-03-13-group-concat-scences-to-be-used.md",relativePath:"blog/2020/03/13/group-concat-scences-to-be-used.md",title:"group_concat scences to be used",date:"2020-03-13 15:44:47 +0800",year:"2020",month:"03",day:"13",slug:"group-concat-scences-to-be-used",route:"/blog/2020/03/13/group-concat-scences-to-be-used/",url:"http://blog.w3cub.com/blog/2020/03/13/group-concat-scences-to-be-used/",categories:["mysql"],tags:["mysql","groupby","group_concat"],comments:!0,layout:"post",excerpt:`group_concat 只能与groupby连用，分组查询常用场景


场景一：

用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。


场景二：

文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。`,excerptHtml:`<p>group_concat 只能与groupby连用，分组查询常用场景</p>
<p>场景一：</p>
<p>用户角色关系， 用户表，角色表，用户角色表。 用户可以拥有多个角色。查询所有用户并附带出他们所属的角色。</p>
<p>场景二：</p>
<p>文章标签关系，文章表，标签表，文章标签关系表。查询所有文章并附带出他们所属的标签。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"java",slug:"java",count:1,posts:[{file:"2013-08-17-javascript-lib-and-other-programming-language-s-getter-and-setter.md",relativePath:"blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter.md",title:"javascript类库中和编程语言中getter和setter",date:"2013-08-17 23:16:31 +0800",year:"2013",month:"08",day:"17",slug:"javascript-lib-and-other-programming-language-s-getter-and-setter",route:"/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",url:"http://blog.w3cub.com/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",categories:["javascript"],tags:["getter","setter","javascript","java"],comments:!0,layout:"post",excerpt:"1.backbonejs中的getter和setter\n\n\n所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了`Pub/Sub模型`,\n例如 `book.on(\"change:title change:author\", ...);`当`book.set('title':'othertitle');`触发`change`对用的`function`,\n解开二重锁 （不等于自身和并且非正在执行change function)。",excerptHtml:`<p>1.backbonejs中的getter和setter</p>
<p>所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了<code>Pub/Sub模型</code>,<br>
例如 <code>book.on(&quot;change:title change:author&quot;, ...);</code>当<code>book.set('title':'othertitle');</code>触发<code>change</code>对用的<code>function</code>,<br>
解开二重锁 （不等于自身和并且非正在执行change function)。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"Keka",slug:"keka",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"lazy",slug:"lazy",count:1,posts:[{file:"2015-07-15-fuzzy-scoring-regex-mayhem-zh.md",relativePath:"blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh.md",title:"模糊匹配查询正则表达式探究",date:"2015-07-15 22:09:43 +0800",year:"2015",month:"07",day:"15",slug:"fuzzy-scoring-regex-mayhem-zh",route:"/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",url:"http://blog.w3cub.com/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",categories:["javascript"],tags:["fuzzy","search","ux","regex","lazy"],comments:!0,layout:"post",excerpt:`Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing "uni" into a country input field actually intends to select? It could match any of these:

自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：

* Tanzania, [**U**][**n**][**i**]ted Republic of
* [**U**][**n**][**i**]ted Arab Emirates
* [**U**][**n**][**i**]ted Kingdom
* [**U**][**n**][**i**]ted States
* T[**u**][**n**][**i**]sia

Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.

当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。`,excerptHtml:`<p>Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing &quot;uni&quot; into a country input field actually intends to select? It could match any of these:</p>
<p>自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：</p>
<ul>
<li>Tanzania, [<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Republic of</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Arab Emirates</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Kingdom</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted States</li>
<li>T[<strong>u</strong>][<strong>n</strong>][<strong>i</strong>]sia</li>
</ul>
<p>Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.</p>
<p>当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Fuzzy Scoring Regex Mayhem",originalurl:"http://james.padolsey.com/javascript/fuzzy-scoring-regex-mayhem/"}]},{name:"linux",slug:"linux",count:1,posts:[{file:"2016-05-28-start-your-shell-tour-from-a-question.md",relativePath:"blog/2016/05/28/start-your-shell-tour-from-a-question.md",title:"start your shell tour from a question",date:"2016-05-28 16:09:21 +0800",year:"2016",month:"05",day:"28",slug:"start-your-shell-tour-from-a-question",route:"/blog/2016/05/28/start-your-shell-tour-from-a-question/",url:"http://blog.w3cub.com/blog/2016/05/28/start-your-shell-tour-from-a-question/",categories:["shell"],tags:["shell","ubuntu","linux"],comments:!0,layout:"post",excerpt:`Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.


A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to "Rename multiple files shell"? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow [https://stackoverflow.com/questions/6911301/rename-multiple-files-shell](https://stackoverflow.com/questions/6911301/rename-multiple-files-shell).`,excerptHtml:`<p>Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.</p>
<p>A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to &quot;Rename multiple files shell&quot;? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow <a href="https://stackoverflow.com/questions/6911301/rename-multiple-files-shell">https://stackoverflow.com/questions/6911301/rename-multiple-files-shell</a>.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"macOS",slug:"macos",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"music",slug:"music",count:1,posts:[{file:"2012-11-10-music-city-hall.md",relativePath:"blog/2012/11/10/music-city-hall.md",title:"city hall",date:"2012-11-10 23:35:19 +0800",year:"2012",month:"11",day:"10",slug:"music-city-hall",route:"/blog/2012/11/10/music-city-hall/",url:"http://blog.w3cub.com/blog/2012/11/10/music-city-hall/",categories:["music"],tags:["song","music","City Hall"],comments:!0,layout:"post",excerpt:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>


Lyrics: 


Title: Blue Caravan  
Artist: Vienna Teng  
Album: Dreaming Through the Noise  
Year: 2006  

me and my baby on a february holiday  
'cause we got the news  
yeah, we got the news  
500 miles and we're gonna make it all the way  
we've got nothing to lose  
we've got nothing to lose`,excerptHtml:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>
<p>Lyrics:</p>
<p>Title: Blue Caravan<br>
Artist: Vienna Teng<br>
Album: Dreaming Through the Noise<br>
Year: 2006</p>
<p>me and my baby on a february holiday<br>
'cause we got the news<br>
yeah, we got the news<br>
500 miles and we're gonna make it all the way<br>
we've got nothing to lose<br>
we've got nothing to lose</p>
`,hasMore:!0,statement:!1,translate:!1}]},{name:"node",slug:"node",count:1,posts:[{file:"2019-07-01-ssr-types.md",relativePath:"blog/2019/07/01/ssr-types.md",title:"浅谈服务端渲染(SSR)的几种形式",date:"2019-07-01 16:48:43 +0800",year:"2019",month:"07",day:"01",slug:"ssr-types",route:"/blog/2019/07/01/ssr-types/",url:"http://blog.w3cub.com/blog/2019/07/01/ssr-types/",categories:["javascript"],tags:["javascript","node","ssr"],comments:!0,layout:"post",excerpt:"在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。\n```\nassign->('data', $data)\n```\n这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。",excerptHtml:`<p>在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。</p>
<pre><code>assign-&gt;('data', $data)
</code></pre>
<p>这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"NueZip",slug:"nuezip",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"procedure",slug:"procedure",count:1,posts:[{file:"2020-03-24-mysql-function-procedure-to-generate-serial-number.md",relativePath:"blog/2020/03/24/mysql-function-procedure-to-generate-serial-number.md",title:"mysql function procedure trigger to generate serial number",date:"2020-03-24 22:27:44 +0800",year:"2020",month:"03",day:"24",slug:"mysql-function-procedure-to-generate-serial-number",route:"/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",url:"http://blog.w3cub.com/blog/2020/03/24/mysql-function-procedure-to-generate-serial-number/",categories:["mysql"],tags:["mysql","function","procedure"],comments:!0,layout:"post",excerpt:`Today, we show some useful mysql code about procedure, function and trigger.


## 1. generate serial number by table name using \`function\`
  
rule: prefix + timestr + sequence number`,excerptHtml:`<p>Today, we show some useful mysql code about procedure, function and trigger.</p>
<h2>1. generate serial number by table name using <code>function</code></h2>
<p>rule: prefix + timestr + sequence number</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"productivity",slug:"productivity",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"project",slug:"project",count:1,posts:[{file:"2015-12-08-docs-w3cub-release.md",relativePath:"blog/2015/12/08/docs-w3cub-release.md",title:"docs w3cub is on",date:"2015-12-08 22:23:26 +0800",year:"2015",month:"12",day:"08",slug:"docs-w3cub-release",route:"/blog/2015/12/08/docs-w3cub-release/",url:"http://blog.w3cub.com/blog/2015/12/08/docs-w3cub-release/",categories:["project"],tags:["project","development","documents","w3cub"],comments:!0,layout:"post",excerpt:`## Preface

[docs.w3cub](http://docs.w3cub.com/) project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time. 

As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.`,excerptHtml:`<h2>Preface</h2>
<p><a href="http://docs.w3cub.com/">docs.w3cub</a> project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time.</p>
<p>As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"rar",slug:"rar",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"regex",slug:"regex",count:1,posts:[{file:"2015-07-15-fuzzy-scoring-regex-mayhem-zh.md",relativePath:"blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh.md",title:"模糊匹配查询正则表达式探究",date:"2015-07-15 22:09:43 +0800",year:"2015",month:"07",day:"15",slug:"fuzzy-scoring-regex-mayhem-zh",route:"/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",url:"http://blog.w3cub.com/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",categories:["javascript"],tags:["fuzzy","search","ux","regex","lazy"],comments:!0,layout:"post",excerpt:`Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing "uni" into a country input field actually intends to select? It could match any of these:

自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：

* Tanzania, [**U**][**n**][**i**]ted Republic of
* [**U**][**n**][**i**]ted Arab Emirates
* [**U**][**n**][**i**]ted Kingdom
* [**U**][**n**][**i**]ted States
* T[**u**][**n**][**i**]sia

Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.

当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。`,excerptHtml:`<p>Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing &quot;uni&quot; into a country input field actually intends to select? It could match any of these:</p>
<p>自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：</p>
<ul>
<li>Tanzania, [<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Republic of</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Arab Emirates</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Kingdom</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted States</li>
<li>T[<strong>u</strong>][<strong>n</strong>][<strong>i</strong>]sia</li>
</ul>
<p>Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.</p>
<p>当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Fuzzy Scoring Regex Mayhem",originalurl:"http://james.padolsey.com/javascript/fuzzy-scoring-regex-mayhem/"}]},{name:"ruby",slug:"ruby",count:1,posts:[{file:"2015-06-28-rvm-help.md",relativePath:"blog/2015/06/28/rvm-help.md",title:"rvm help",date:"2015-06-28 13:12:54 +0800",year:"2015",month:"06",day:"28",slug:"rvm-help",route:"/blog/2015/06/28/rvm-help/",url:"http://blog.w3cub.com/blog/2015/06/28/rvm-help/",categories:["ruby"],tags:["rvm","ruby"],comments:!0,layout:"post",excerpt:`常用命令（Action）：

	list        :: show currently installed rubies, interactive output.
	install     :: install one or many ruby versions
	use         :: setup current shell to use a specific ruby version`,excerptHtml:`<p>常用命令（Action）：</p>
<pre><code>list        :: show currently installed rubies, interactive output.
install     :: install one or many ruby versions
use         :: setup current shell to use a specific ruby version
</code></pre>
`,hasMore:!0,statement:!1,translate:!1}]},{name:"rvm",slug:"rvm",count:1,posts:[{file:"2015-06-28-rvm-help.md",relativePath:"blog/2015/06/28/rvm-help.md",title:"rvm help",date:"2015-06-28 13:12:54 +0800",year:"2015",month:"06",day:"28",slug:"rvm-help",route:"/blog/2015/06/28/rvm-help/",url:"http://blog.w3cub.com/blog/2015/06/28/rvm-help/",categories:["ruby"],tags:["rvm","ruby"],comments:!0,layout:"post",excerpt:`常用命令（Action）：

	list        :: show currently installed rubies, interactive output.
	install     :: install one or many ruby versions
	use         :: setup current shell to use a specific ruby version`,excerptHtml:`<p>常用命令（Action）：</p>
<pre><code>list        :: show currently installed rubies, interactive output.
install     :: install one or many ruby versions
use         :: setup current shell to use a specific ruby version
</code></pre>
`,hasMore:!0,statement:!1,translate:!1}]},{name:"search",slug:"search",count:1,posts:[{file:"2015-07-15-fuzzy-scoring-regex-mayhem-zh.md",relativePath:"blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh.md",title:"模糊匹配查询正则表达式探究",date:"2015-07-15 22:09:43 +0800",year:"2015",month:"07",day:"15",slug:"fuzzy-scoring-regex-mayhem-zh",route:"/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",url:"http://blog.w3cub.com/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",categories:["javascript"],tags:["fuzzy","search","ux","regex","lazy"],comments:!0,layout:"post",excerpt:`Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing "uni" into a country input field actually intends to select? It could match any of these:

自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：

* Tanzania, [**U**][**n**][**i**]ted Republic of
* [**U**][**n**][**i**]ted Arab Emirates
* [**U**][**n**][**i**]ted Kingdom
* [**U**][**n**][**i**]ted States
* T[**u**][**n**][**i**]sia

Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.

当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。`,excerptHtml:`<p>Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing &quot;uni&quot; into a country input field actually intends to select? It could match any of these:</p>
<p>自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：</p>
<ul>
<li>Tanzania, [<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Republic of</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Arab Emirates</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Kingdom</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted States</li>
<li>T[<strong>u</strong>][<strong>n</strong>][<strong>i</strong>]sia</li>
</ul>
<p>Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.</p>
<p>当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Fuzzy Scoring Regex Mayhem",originalurl:"http://james.padolsey.com/javascript/fuzzy-scoring-regex-mayhem/"}]},{name:"setter",slug:"setter",count:1,posts:[{file:"2013-08-17-javascript-lib-and-other-programming-language-s-getter-and-setter.md",relativePath:"blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter.md",title:"javascript类库中和编程语言中getter和setter",date:"2013-08-17 23:16:31 +0800",year:"2013",month:"08",day:"17",slug:"javascript-lib-and-other-programming-language-s-getter-and-setter",route:"/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",url:"http://blog.w3cub.com/blog/2013/08/17/javascript-lib-and-other-programming-language-s-getter-and-setter/",categories:["javascript"],tags:["getter","setter","javascript","java"],comments:!0,layout:"post",excerpt:"1.backbonejs中的getter和setter\n\n\n所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了`Pub/Sub模型`,\n例如 `book.on(\"change:title change:author\", ...);`当`book.set('title':'othertitle');`触发`change`对用的`function`,\n解开二重锁 （不等于自身和并且非正在执行change function)。",excerptHtml:`<p>1.backbonejs中的getter和setter</p>
<p>所说的backbonejs中的getter和setter就是内部自定义get和set方法，set方法嵌入了<code>Pub/Sub模型</code>,<br>
例如 <code>book.on(&quot;change:title change:author&quot;, ...);</code>当<code>book.set('title':'othertitle');</code>触发<code>change</code>对用的<code>function</code>,<br>
解开二重锁 （不等于自身和并且非正在执行change function)。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"shell",slug:"shell",count:1,posts:[{file:"2016-05-28-start-your-shell-tour-from-a-question.md",relativePath:"blog/2016/05/28/start-your-shell-tour-from-a-question.md",title:"start your shell tour from a question",date:"2016-05-28 16:09:21 +0800",year:"2016",month:"05",day:"28",slug:"start-your-shell-tour-from-a-question",route:"/blog/2016/05/28/start-your-shell-tour-from-a-question/",url:"http://blog.w3cub.com/blog/2016/05/28/start-your-shell-tour-from-a-question/",categories:["shell"],tags:["shell","ubuntu","linux"],comments:!0,layout:"post",excerpt:`Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.


A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to "Rename multiple files shell"? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow [https://stackoverflow.com/questions/6911301/rename-multiple-files-shell](https://stackoverflow.com/questions/6911301/rename-multiple-files-shell).`,excerptHtml:`<p>Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.</p>
<p>A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to &quot;Rename multiple files shell&quot;? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow <a href="https://stackoverflow.com/questions/6911301/rename-multiple-files-shell">https://stackoverflow.com/questions/6911301/rename-multiple-files-shell</a>.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"song",slug:"song",count:1,posts:[{file:"2012-11-10-music-city-hall.md",relativePath:"blog/2012/11/10/music-city-hall.md",title:"city hall",date:"2012-11-10 23:35:19 +0800",year:"2012",month:"11",day:"10",slug:"music-city-hall",route:"/blog/2012/11/10/music-city-hall/",url:"http://blog.w3cub.com/blog/2012/11/10/music-city-hall/",categories:["music"],tags:["song","music","City Hall"],comments:!0,layout:"post",excerpt:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>


Lyrics: 


Title: Blue Caravan  
Artist: Vienna Teng  
Album: Dreaming Through the Noise  
Year: 2006  

me and my baby on a february holiday  
'cause we got the news  
yeah, we got the news  
500 miles and we're gonna make it all the way  
we've got nothing to lose  
we've got nothing to lose`,excerptHtml:`<div>
<embed src="http://www.xiami.com/widget/0_141216/singlePlayer.swf" type="application/x-shockwave-flash" width="257" height="33" wmode="transparent"></embed>
</div>
<p>Lyrics:</p>
<p>Title: Blue Caravan<br>
Artist: Vienna Teng<br>
Album: Dreaming Through the Noise<br>
Year: 2006</p>
<p>me and my baby on a february holiday<br>
'cause we got the news<br>
yeah, we got the news<br>
500 miles and we're gonna make it all the way<br>
we've got nothing to lose<br>
we've got nothing to lose</p>
`,hasMore:!0,statement:!1,translate:!1}]},{name:"ssr",slug:"ssr",count:1,posts:[{file:"2019-07-01-ssr-types.md",relativePath:"blog/2019/07/01/ssr-types.md",title:"浅谈服务端渲染(SSR)的几种形式",date:"2019-07-01 16:48:43 +0800",year:"2019",month:"07",day:"01",slug:"ssr-types",route:"/blog/2019/07/01/ssr-types/",url:"http://blog.w3cub.com/blog/2019/07/01/ssr-types/",categories:["javascript"],tags:["javascript","node","ssr"],comments:!0,layout:"post",excerpt:"在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。\n```\nassign->('data', $data)\n```\n这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。",excerptHtml:`<p>在好久好久之前，前端的概念是模糊的。前端就是页面仔，切图仔。前端的任务就是把html跟js写好，然后丢给后端套数据。基本传统的MVC，smarty View。</p>
<pre><code>assign-&gt;('data', $data)
</code></pre>
<p>这些也给后端做了。或者前端就丢给UI（美工）做，前端是不存在的。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"The Unarchiver",slug:"the-unarchiver",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"ubuntu",slug:"ubuntu",count:1,posts:[{file:"2016-05-28-start-your-shell-tour-from-a-question.md",relativePath:"blog/2016/05/28/start-your-shell-tour-from-a-question.md",title:"start your shell tour from a question",date:"2016-05-28 16:09:21 +0800",year:"2016",month:"05",day:"28",slug:"start-your-shell-tour-from-a-question",route:"/blog/2016/05/28/start-your-shell-tour-from-a-question/",url:"http://blog.w3cub.com/blog/2016/05/28/start-your-shell-tour-from-a-question/",categories:["shell"],tags:["shell","ubuntu","linux"],comments:!0,layout:"post",excerpt:`Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.


A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to "Rename multiple files shell"? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow [https://stackoverflow.com/questions/6911301/rename-multiple-files-shell](https://stackoverflow.com/questions/6911301/rename-multiple-files-shell).`,excerptHtml:`<p>Learn bash shell, by interest or needed. what is your reason to learn the shell? I think the best reason is that what you need is what you learn.</p>
<p>A few days ago, I rewrite the project css to sass, so  I need to rename the css. So I brought out a question, how to &quot;Rename multiple files shell&quot;? To people, solving problems with search engine is the method of least time. I am no exception, I encountered the same problem, and find out the answer in stackoverflow <a href="https://stackoverflow.com/questions/6911301/rename-multiple-files-shell">https://stackoverflow.com/questions/6911301/rename-multiple-files-shell</a>.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"ux",slug:"ux",count:1,posts:[{file:"2015-07-15-fuzzy-scoring-regex-mayhem-zh.md",relativePath:"blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh.md",title:"模糊匹配查询正则表达式探究",date:"2015-07-15 22:09:43 +0800",year:"2015",month:"07",day:"15",slug:"fuzzy-scoring-regex-mayhem-zh",route:"/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",url:"http://blog.w3cub.com/blog/2015/07/15/fuzzy-scoring-regex-mayhem-zh/",categories:["javascript"],tags:["fuzzy","search","ux","regex","lazy"],comments:!0,layout:"post",excerpt:`Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing "uni" into a country input field actually intends to select? It could match any of these:

自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：

* Tanzania, [**U**][**n**][**i**]ted Republic of
* [**U**][**n**][**i**]ted Arab Emirates
* [**U**][**n**][**i**]ted Kingdom
* [**U**][**n**][**i**]ted States
* T[**u**][**n**][**i**]sia

Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.

当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。`,excerptHtml:`<p>Autocompletion is never an entirely solved problem. Can anyone really say what on earth a user typing &quot;uni&quot; into a country input field actually intends to select? It could match any of these:</p>
<p>自动完成一直都是一个没完没了的问题。谁能准确地说出当一个地球人在一个国家输入框输入“uni”打算选什么？可能会出现以下情况：</p>
<ul>
<li>Tanzania, [<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Republic of</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Arab Emirates</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted Kingdom</li>
<li>[<strong>U</strong>][<strong>n</strong>][<strong>i</strong>]ted States</li>
<li>T[<strong>u</strong>][<strong>n</strong>][<strong>i</strong>]sia</li>
</ul>
<p>Of course, it’s probably not the last one, but that right there is a human intuition that we often forget to instil into these UI interactions.</p>
<p>当然，这可能不是最后一个，但人类的直觉通常会忘记灌输这些UI交互。</p>
`,hasMore:!0,statement:!0,translate:!0,originaltitle:"Fuzzy Scoring Regex Mayhem",originalurl:"http://james.padolsey.com/javascript/fuzzy-scoring-regex-mayhem/"}]},{name:"w3cub",slug:"w3cub",count:1,posts:[{file:"2015-12-08-docs-w3cub-release.md",relativePath:"blog/2015/12/08/docs-w3cub-release.md",title:"docs w3cub is on",date:"2015-12-08 22:23:26 +0800",year:"2015",month:"12",day:"08",slug:"docs-w3cub-release",route:"/blog/2015/12/08/docs-w3cub-release/",url:"http://blog.w3cub.com/blog/2015/12/08/docs-w3cub-release/",categories:["project"],tags:["project","development","documents","w3cub"],comments:!0,layout:"post",excerpt:`## Preface

[docs.w3cub](http://docs.w3cub.com/) project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time. 

As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.`,excerptHtml:`<h2>Preface</h2>
<p><a href="http://docs.w3cub.com/">docs.w3cub</a> project is based on <a href="https://github.com/Thibaut/devdocs">open source</a><iframe class="github-btn" src="https://ghbtns.com/github-btn.html?user=Thibaut&amp;repo=devdocs&amp;type=star&amp;count=true" allowtransparency="true" frameborder="0" scrolling="0" width="100" height="20"></iframe>. we use jekyll system to rewrite and hosted on Github Pages. This project continued for several months and written in my spare time.</p>
<p>As you know, all pages are static. we think that this would be more fast than using backend router. The most important thing is that Github Pages is free. we also thought about using frondend history router to rewrite this project, but Github Pages don't support the nginx rule. However we have permission to use 404 page, but useing the 404 page as the frontend router is very crazy idea. So at last we use the jekyll system to generate the static pages.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"workflow",slug:"workflow",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"zip",slug:"zip",count:1,posts:[{file:"2026-08-22-nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",relativePath:"blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app.md",title:"NueZip vs Keka, The Unarchiver & BetterZip: Why I Built Another Mac Archive App",date:"2026-08-22 10:00:00 +0800",year:"2026",month:"08",day:"22",slug:"nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app",route:"/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",url:"http://blog.w3cub.com/blog/2026/08/22/nuezip-vs-keka-the-unarchiver-betterzip-why-i-built-another-mac-archive-app/",categories:["macOS","Productivity","Tools"],tags:["macOS","archive","compression","zip","rar","7z","Keka","The Unarchiver","BetterZip","NueZip","file management","workflow","productivity","App Store"],comments:!0,layout:"post",excerpt:`**📱 [Download NueZip on App Store](https://apps.apple.com/app/id6785846417) | 🌐 [Official Website](https://nuezip.w3cub.com/)**

**[Download NueZip on the App Store →](https://apps.apple.com/app/id6785846417)** | **[Visit Official Website →](https://nuezip.w3cub.com/)**

If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.

So when I started building NueZip, one question came up almost immediately:

**"Why build another archive app when there are already so many good ones?"**

It's a fair question.

In fact, I used many of these tools myself before starting NueZip.

Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.

So NueZip wasn't born because I thought those products were bad.

Quite the opposite.`,excerptHtml:`<p><strong>📱 <a href="https://apps.apple.com/app/id6785846417">Download NueZip on App Store</a> | 🌐 <a href="https://nuezip.w3cub.com/">Official Website</a></strong></p>
<p><strong><a href="https://apps.apple.com/app/id6785846417">Download NueZip on the App Store →</a></strong> | <strong><a href="https://nuezip.w3cub.com/">Visit Official Website →</a></strong></p>
<p>If you're looking for an archive utility for Mac, you've probably already heard of Keka, The Unarchiver, or BetterZip.</p>
<p>So when I started building NueZip, one question came up almost immediately:</p>
<p><strong>&quot;Why build another archive app when there are already so many good ones?&quot;</strong></p>
<p>It's a fair question.</p>
<p>In fact, I used many of these tools myself before starting NueZip.</p>
<p>Keka is mature and reliable. The Unarchiver is excellent at opening archives. BetterZip provides powerful tools for users who need more control.</p>
<p>So NueZip wasn't born because I thought those products were bad.</p>
<p>Quite the opposite.</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"总结，n2017",slug:"zong-jie-,n2017",count:1,posts:[{file:"2017-01-02-hello-2017.md",relativePath:"blog/2017/01/02/hello-2017.md",title:"你好2017",date:"2017-01-02 16:27:08 +0800",year:"2017",month:"01",day:"02",slug:"hello-2017",route:"/blog/2017/01/02/hello-2017/",url:"http://blog.w3cub.com/blog/2017/01/02/hello-2017/",categories:["project"],tags:["总结，n2017"],comments:!0,layout:"post",excerpt:`2017年，起床的第一天，朋友圈里面的都是困难群众。谢谢主席关心的调侃。

2016的计划完成了多少，小目标还是有的，天马行空的就别谈了。该写的写了，头脑发热能折腾到2,3点。`,excerptHtml:`<p>2017年，起床的第一天，朋友圈里面的都是困难群众。谢谢主席关心的调侃。</p>
<p>2016的计划完成了多少，小目标还是有的，天马行空的就别谈了。该写的写了，头脑发热能折腾到2,3点。</p>
`,hasMore:!0,statement:!0,translate:!1}]},{name:"知乎",slug:"zhi-hu",count:1,posts:[{file:"2016-07-25-cozhihu-release.md",relativePath:"blog/2016/07/25/cozhihu-release.md",title:"多彩知乎发布啦",date:"2016-07-25 22:10:46 +0800",year:"2016",month:"07",day:"25",slug:"cozhihu-release",route:"/blog/2016/07/25/cozhihu-release/",url:"http://blog.w3cub.com/blog/2016/07/25/cozhihu-release/",categories:["project"],tags:["chrome","extension","知乎"],comments:!0,layout:"post",excerpt:`cozhihu(多彩知乎)发布啦！

> cozhihu是一款知乎皮肤chrome扩展应用。

多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。`,excerptHtml:`<p>cozhihu(多彩知乎)发布啦！</p>
<blockquote>
<p>cozhihu是一款知乎皮肤chrome扩展应用。</p>
</blockquote>
<p>多彩知乎十分适合geek知乎用户。随时随地刷知乎，保护眼睛两不误。</p>
`,hasMore:!0,statement:!0,translate:!1}]}],ma={class:"post"},ga={class:"entry-content"},ba={class:"title"},ya={class:"archive-total"},fa={class:"tag-cloud"},va=["href","title"],wa=Z({__name:"BlogTags",setup(h){const s=I(()=>W.reduce((p,c)=>p+c.count,0));return(p,c)=>(n(),r("article",ma,[e("div",ga,[e("h1",ba,[S(w(ne)),c[0]||(c[0]=N(" 标签 Tags",-1))]),e("p",ya,"共 "+y(w(W).length)+" 个标签 / "+y(s.value)+" 篇文章",1),e("div",fa,[(n(!0),r(q,null,_(w(W),u=>(n(),r("a",{key:u.slug,class:"tag",href:`/blog/tags/${u.slug}/`,title:`${u.name} (${u.count})`},y(u.name),9,va))),128))])])]))}}),ka={class:"post"},Ca={class:"entry-content"},Ba={class:"title"},xa={key:0,class:"archive-total"},Sa=["href"],ja={key:1,class:"archive-total"},Na={class:"archive-year"},za={class:"archive-list"},Aa=["href"],qa={key:0,class:"comments"},_a=["href"],Ia=Z({__name:"TaxonomyPage",props:{type:{},slug:{}},setup(h){const s=h,p=I(()=>s.type==="tag"?W:J),c=I(()=>p.value.find(t=>t.slug===s.slug)),u=I(()=>{var o;const t=new Map;for(const l of((o=c.value)==null?void 0:o.posts)??[])t.has(l.year)||t.set(l.year,[]),t.get(l.year).push(l);return[...t.entries()]}),i=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function m(t){const o=t.match(/^(\d{4})-(\d{2})-(\d{2})/);return o?`${i[Number(o[2])-1]??o[2]} ${Number(o[3])}, ${o[1]}`:t}return(t,o)=>{var l;return n(),r("article",ka,[e("div",Ca,[e("h1",Ba,[h.type==="tag"?(n(),U(w(ne),{key:0})):(n(),U(w(ae),{key:1})),N(" "+y(h.type==="tag"?"Tag":"Category")+": "+y(((l=c.value)==null?void 0:l.name)??h.slug),1)]),c.value?(n(),r("p",xa,[N(" 共 "+y(c.value.count)+" 篇文章 · ",1),e("a",{href:h.type==="tag"?"/blog/tags/":"/blog/categories/"},y(h.type==="tag"?"所有标签":"所有分类"),9,Sa)])):(n(),r("p",ja,"没有找到该"+y(h.type==="tag"?"标签":"分类"),1)),(n(!0),r(q,null,_(u.value,([a,b])=>(n(),r("div",{key:a,class:"archive-group"},[e("h2",Na,y(a),1),e("ul",za,[(n(!0),r(q,null,_(b,g=>(n(),r("li",{key:g.route},[S(w(oe)),e("time",null,y(m(g.date)),1),e("a",{href:g.route},y(g.title),9,Aa),g.comments?(n(),r("span",qa,[S(w(E)),e("a",{href:`${g.route}#disqus_thread`},"Comments",8,_a)])):j("",!0)]))),128))])]))),128))])])}}}),fe=[{name:"keycode",icon:"keyboard-o",title:"KeyCode Table",category:"常用对照表",url:"/tools/keycode/"},{name:"pinyin",icon:"paragraph",title:"中文转拼音",category:"常用工具",url:"/tools/pinyin/"},{name:"mimetype",icon:"file-code-o",title:"HTTP Content Type",category:"常用对照表",url:"/tools/mimetype/"},{name:"js",icon:"code",title:"JS加密/压缩/格式化/解压",category:"常用工具",url:"/tools/jspacker/"},{name:"jsonyamlconvert",icon:"exchange",title:"Json/Yaml转换",category:"常用工具",url:"/tools/jsonyamlconvert/"},{name:"js-html",icon:"anchor",title:"JS转HTML",category:"常用工具",url:"/tools/js-html/"},{name:"jquery",icon:"css3",title:"jQuery 手册",category:"常用对照表",url:"/tools/jquery/"},{name:"httpcode",icon:"umbrella",title:"HTTP状态码对照表",category:"常用对照表",url:"/tools/httpcode/"},{name:"html-gov",icon:"sitemap",title:"HTML代码转换",category:"常用工具",url:"/tools/htmlcodegov/"},{name:"symbol",icon:"font",title:"HTML特殊符号",category:"常用对照表",url:"/tools/htmlchar/"},{name:"highlight",icon:"header",title:"在线代码高亮",category:"常用工具",url:"/tools/highlight/"},{name:"googlehosts",icon:"globe",title:"Google Hosts",category:"常用工具",url:"/tools/googlehosts/"},{name:"css",icon:"dedent",title:"CSS压缩/格式化",category:"常用工具",url:"/tools/csspacker/"},{name:"easing",icon:"play",title:"Easing速查表",category:"常用对照表",url:"/tools/easing/"}];function Za(){const h=new Map;for(const s of fe)s.category&&(h.has(s.category)||h.set(s.category,[]),h.get(s.category).push(s));return[...h.entries()].map(([s,p])=>({name:s,items:p})).sort((s,p)=>s.name.localeCompare(p.name,"zh"))}const Ta={class:"post"},Pa={class:"entry-content"},Ma={class:"title"},Ha={class:"toolbox"},Ka={class:"tool-search"},Ua={key:0,class:"tool-empty"},$a={class:"tool-group-title"},Da={class:"tool-grid"},Ra=["href"],Oa={class:"tool-icon"},Ja={class:"tool-body"},Wa={class:"tool-name"},Ga={key:0,class:"tool-desc"},La=Z({__name:"ToolsPage",setup(h){const s={"keyboard-o":dt,paragraph:gt,"file-code-o":ot,code:Qe,exchange:Me,anchor:Re,css3:$e,umbrella:_t,sitemap:st,font:Tt,header:ct,globe:it,dedent:Ye,play:Ct},p={keycode:"实时检测键盘按键码（keyCode），覆盖特殊键、数字、字母与组合键",pinyin:"将中文汉字转换为带声调或不带声调的拼音",mimetype:"常见文件扩展名对应的 HTTP Content-Type 对照速查",jspacker:"JS 代码格式化、普通压缩与加密压缩、解压还原",jsonyamlconvert:"JSON 与 YAML 双向转换，粘贴即转","js-html":"将 document.write 形式的 JS 代码还原为 HTML 片段",jquery:"jQuery API 中文速查手册，覆盖选择器、事件、AJAX 等",httpcode:"HTTP 状态码分类与含义对照速查表",htmlcodegov:"HTML 代码一键转换为 JS / PHP / JSP / ASP 等语言",htmlchar:"HTML 特殊符号与实体编码对照表（命名实体、十进制）",highlight:"在线代码高亮，支持 HTML / CSS / JS / XML / PHP",googlehosts:"自动获取 Google Hosts 并支持本地自定义追加",csspacker:"CSS 代码高级压缩、普通压缩与格式化",easing:"jQuery Easing 缓动函数曲线速查"},c=k(""),u=I(()=>{const i=c.value.trim().toLowerCase();if(!i)return Za();const m=fe.filter(o=>o.title.toLowerCase().includes(i)||o.name.toLowerCase().includes(i)||(p[o.name]??"").toLowerCase().includes(i)),t=new Map;for(const o of m)o.category&&(t.has(o.category)||t.set(o.category,[]),t.get(o.category).push(o));return[...t.entries()].map(([o,l])=>({name:o,items:l})).sort((o,l)=>o.name.localeCompare(l.name,"zh"))});return(i,m)=>(n(),r("article",Ta,[e("div",Pa,[e("h1",Ma,[S(w(Mt)),m[1]||(m[1]=N(" 前端工具箱 ",-1))]),e("div",Ha,[e("div",Ka,[S(w(Nt),{size:16}),T(e("input",{"onUpdate:modelValue":m[0]||(m[0]=t=>c.value=t),type:"search",placeholder:"搜索工具，如「压缩」「拼音」「状态码」…","aria-label":"搜索工具"},null,512),[[M,c.value]])]),c.value&&!u.value.length?(n(),r("p",Ua,"没有找到匹配的工具，换个关键词试试。")):j("",!0),(n(!0),r(q,null,_(u.value,t=>(n(),r("div",{key:t.name,class:"tool-group"},[e("h2",$a,y(t.name),1),e("ul",Da,[(n(!0),r(q,null,_(t.items,o=>(n(),r("li",{key:o.url},[e("a",{class:"tool-card",href:o.url},[e("span",Oa,[s[o.icon]?(n(),U(Se(s[o.icon]),{key:0})):j("",!0)]),e("span",Ja,[e("span",Wa,y(o.title),1),p[o.name]?(n(),r("span",Ga,y(p[o.name]),1)):j("",!0)])],8,Ra)]))),128))])]))),128))])])]))}}),ee=[{name:"ruby-bus-get-start",route:"/slides/ruby-bus-get-start/",url:"/slides/ruby-bus-get-start/",source:"/home/runner/work/w3cub-blog/w3cub-blog/docs/_slides/ruby-bus-get-start.markdown",frontmatter:{layout:"slides",published:!0,title:"Ruby Bus Presentation",description:"Welcome ruby get start course, ruby is very nice language as offcial website said, A PROGRAMMER'S BEST FRIEND. Well, let check it out.",keywords:"ruby, slide, guide",date:"2015-07-05T04:22:26+00:00",comments:!0,author:"Terry Cai",slides:"blood"},title:"Ruby Bus Presentation",description:"Welcome ruby get start course, ruby is very nice language as offcial website said, A PROGRAMMER'S BEST FRIEND. Well, let check it out.",keywords:"ruby, slide, guide",author:"Terry Cai",date:"2015-07-05",published:!0,theme:"blood",slidesMarkdown:[`## Ruby Bus

### Terry Cai

##### China, GZ
##### 07/05/2015`,`### Ruby

* A PROGRAMMER'S BEST FRIEND

<img src="/assets/posts/ruby-bus/ruby_logo.png" alt="Ruby Logo" width="200" height="200" />`,`### Hello world


\`\`\`ruby
	# Ruby knows what you
	# mean, even if you
	# want to do math on
	# an entire Array
	cities  = %w[ London
	              Oslo
	              Paris
	              Amsterdam
	              Berlin ]
	visited = %w[Berlin Oslo]

	puts "I still need " +
	     "to visit the " +
	     "following cities:",
	     cities - visited
\`\`\``,`### Read document

https://devdocs.io/ruby/`,`### Ruby language

https://devdocs.io/ruby-language/`,"## Methods implement\n\n```ruby\n	def one_plus_one\n	  1 + 1\n	end\n```",`### Calling Methods

	one_plus_one()

**parenthesis are optional**
	
	one_plus_one`,`### Receiver

**self**
- self is the default receiver.

\`\`\`ruby
	my_object.my_method

	#or

	self.my_method
\`\`\``,`## Thanks!
Questions?`,"## つづく"],slidesHtml:[`<h2>Ruby Bus</h2>
<h3>Terry Cai</h3>
<h5>China, GZ</h5>
<h5>07/05/2015</h5>
`,`<h3>Ruby</h3>
<ul>
<li>A PROGRAMMER'S BEST FRIEND</li>
</ul>
<img src="/assets/posts/ruby-bus/ruby_logo.png" alt="Ruby Logo" width="200" height="200" />`,`<h3>Hello world</h3>
<pre><code class="language-ruby">	# Ruby knows what you
	# mean, even if you
	# want to do math on
	# an entire Array
	cities  = %w[ London
	              Oslo
	              Paris
	              Amsterdam
	              Berlin ]
	visited = %w[Berlin Oslo]

	puts &quot;I still need &quot; +
	     &quot;to visit the &quot; +
	     &quot;following cities:&quot;,
	     cities - visited
</code></pre>
`,`<h3>Read document</h3>
<p><a href="https://devdocs.io/ruby/">https://devdocs.io/ruby/</a></p>
`,`<h3>Ruby language</h3>
<p><a href="https://devdocs.io/ruby-language/">https://devdocs.io/ruby-language/</a></p>
`,`<h2>Methods implement</h2>
<pre><code class="language-ruby">	def one_plus_one
	  1 + 1
	end
</code></pre>
`,`<h3>Calling Methods</h3>
<pre><code>one_plus_one()
</code></pre>
<p><strong>parenthesis are optional</strong></p>
<pre><code>one_plus_one
</code></pre>
`,`<h3>Receiver</h3>
<p><strong>self</strong></p>
<ul>
<li>self is the default receiver.</li>
</ul>
<pre><code class="language-ruby">	my_object.my_method

	#or

	self.my_method
</code></pre>
`,`<h2>Thanks!</h2>
<p>Questions?</p>
`,`<h2>つづく</h2>
`]}],Xa={class:"post"},Ea={class:"entry-content"},Ya={class:"title"},Va={class:"slides-total"},Qa={class:"slide-list"},Fa=["href"],en={class:"slide-icon"},tn={class:"slide-body"},on={class:"slide-title"},an={key:0,class:"slide-desc"},nn={class:"slide-meta"},sn={class:"slide-open"},rn=Z({__name:"SlidesPage",setup(h){const s=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function p(c){const u=c.match(/^(\d{4})-(\d{2})-(\d{2})/);return u?`${s[Number(u[2])-1]??u[2]} ${Number(u[3])}, ${u[1]}`:c}return(c,u)=>(n(),r("article",Xa,[e("div",Ea,[e("h1",Ya,[S(w(pe)),u[0]||(u[0]=N(" 演讲 talks ",-1))]),e("p",Va,"共 "+y(w(ee).length)+" 场演讲",1),e("div",Qa,[(n(!0),r(q,null,_(w(ee),i=>(n(),r("a",{key:i.url,class:"slide-card",href:i.url},[e("span",en,[S(w(pe))]),e("span",tn,[e("span",on,y(i.title),1),i.description?(n(),r("span",an,y(i.description),1)):j("",!0),e("span",nn,[S(w(oe),{size:14}),e("time",null,y(p(i.date)),1),e("span",sn,[u[1]||(u[1]=N("查看演示 ",-1)),S(w(F),{size:14})])])])],8,Fa))),128))])])]))}}),ln={class:"post"},pn={class:"entry-content"},un={key:0,class:"deck-missing"},cn={class:"deck-head"},hn={class:"deck-back",href:"/slides/"},dn={class:"deck-title"},mn={class:"deck-actions"},gn=["title"],bn=["title"],yn={key:0,class:"deck-overview"},fn=["onClick"],vn={class:"deck-ov-num"},wn=["innerHTML"],kn={key:1,class:"deck-slide"},Cn=["innerHTML"],Bn={key:2,class:"deck-hint"},xn={class:"deck-progress"},Sn={class:"deck-foot"},jn=["disabled"],Nn={class:"deck-count"},zn=["disabled"],An=Z({__name:"SlidesDeck",props:{deck:{}},setup(h){const s=h,p=I(()=>ee.find(A=>A.name===s.deck)),c=I(()=>{var A;return((A=p.value)==null?void 0:A.slidesHtml)??[]}),u=I(()=>c.value.length),i={black:"#eeeeee",white:"#222222",league:"#ffffff",sky:"#0b7285",beige:"#333333",simple:"#333333",serif:"#333333",night:"#e7ad52",moon:"#93a1a1",solarized:"#268bd2",blood:"#a23b3b"},m=I(()=>{var A;return i[((A=p.value)==null?void 0:A.theme)??""]??"#2563eb"}),t=k(0),o=k(!1),l=k(!1),a=k(null);function b(A){A<0||A>=u.value||(t.value=A,o.value&&(o.value=!1))}const g=()=>b(t.value+1),d=()=>b(t.value-1);function v(A){o.value||A.target.closest("a")||g()}function f(){u.value!==0&&(o.value=!o.value)}async function C(){if(a.value)try{document.fullscreenElement?await document.exitFullscreen():await a.value.requestFullscreen()}catch{}}function x(A){switch(A.key){case"ArrowRight":case"PageDown":g();break;case"ArrowLeft":case"PageUp":d();break;case"Home":b(0);break;case"End":b(u.value-1);break;case" ":A.preventDefault(),g();break;case"Escape":o.value?o.value=!1:document.fullscreenElement&&document.exitFullscreen();break;case"o":case"O":case"g":case"G":f();break;case"f":case"F":C();break}}function z(){l.value=!!document.fullscreenElement}return L(()=>u.value,A=>{t.value>=A&&(t.value=Math.max(0,A-1))}),K(()=>{window.addEventListener("keydown",x),document.addEventListener("fullscreenchange",z)}),X(()=>{window.removeEventListener("keydown",x),document.removeEventListener("fullscreenchange",z)}),(A,P)=>(n(),r("article",ln,[e("div",pn,[p.value?(n(),r("div",{key:1,class:"deck",style:G({"--slide-accent":m.value})},[e("div",cn,[e("a",hn,[S(w(be)),P[4]||(P[4]=e("span",null,"Talks",-1))]),e("h2",dn,y(p.value.title),1),e("div",mn,[e("button",{type:"button",class:"deck-btn",title:o.value?"退出总览 (O)":"总览 (O)","aria-label":"总览",onClick:f},[S(w(pt))],8,gn),e("button",{type:"button",class:"deck-btn",title:l.value?"退出全屏 (F)":"全屏 (F)","aria-label":"全屏",onClick:C},[l.value?(n(),U(w(wt),{key:1})):(n(),U(w(et),{key:0}))],8,bn)])]),e("div",{ref_key:"stage",ref:a,class:"deck-stage",onClick:v},[o.value?(n(),r("div",yn,[(n(!0),r(q,null,_(c.value,(we,O)=>(n(),r("button",{key:O,type:"button",class:R(["deck-ov",{cur:O===t.value}]),onClick:ge(wr=>b(O),["stop"])},[e("span",vn,y(O+1),1),e("span",{class:"deck-ov-body",innerHTML:we},null,8,wn)],10,fn))),128))])):(n(),r("div",kn,[e("div",{class:"deck-slide-inner",innerHTML:c.value[t.value]},null,8,Cn)])),o.value?j("",!0):(n(),r("div",Bn,[...P[5]||(P[5]=[e("span",null,"← → 翻页",-1),e("span",null,"空格 下一页",-1),e("span",null,"O 总览",-1),e("span",null,"F 全屏",-1)])]))],512),e("div",xn,[e("i",{style:G({width:u.value?(t.value+1)/u.value*100+"%":"0%"})},null,4)]),e("div",Sn,[e("button",{type:"button",class:"deck-nav",disabled:t.value===0,onClick:d},[S(w(Ge)),P[6]||(P[6]=e("span",null,"上一页",-1))],8,jn),e("span",Nn,y(t.value+1)+" / "+y(u.value),1),e("button",{type:"button",class:"deck-nav",disabled:t.value===u.value-1,onClick:g},[P[7]||(P[7]=e("span",null,"下一页",-1)),S(w(Xe))],8,zn)])],4)):(n(),r("p",un,[P[0]||(P[0]=N(" 未找到演示 ",-1)),e("code",null,y(h.deck),1),P[1]||(P[1]=N("，请返回 ",-1)),P[2]||(P[2]=e("a",{href:"/slides/"},"演讲列表",-1)),P[3]||(P[3]=N("。 ",-1))]))])]))}}),qn={class:"post"},_n={class:"entry-content"},In=["href"],Zn=Z({__name:"RedirectPage",props:{to:{default:"/"}},setup(h){const s=h;return K(()=>{window.location.href=s.to}),(p,c)=>(n(),r("article",qn,[e("div",_n,[e("p",null,[c[0]||(c[0]=N("页面即将跳转… ",-1)),e("a",{href:h.to},"如果没有自动跳转，请点击这里",8,In)])])]))}}),Tn=["href"],Pn=Z({__name:"RecentPosts",props:{count:{default:5}},setup(h){const s=h,p=I(()=>D.slice(0,s.count));return(c,u)=>(n(),r("ul",null,[(n(!0),r(q,null,_(p.value,i=>(n(),r("li",{key:i.route},[e("a",{href:i.route},y(i.title),9,Tn)]))),128))]))}}),Mn={class:"tool-app keycode-app"},Hn={class:"kc-hero"},Kn={class:"kc-hero-main"},Un={class:"kc-key-big"},$n={class:"kc-details"},Dn={class:"kc-detail"},Rn={class:"kc-detail"},On={class:"kc-detail"},Jn={class:"kc-detail"},Wn={class:"kc-mods"},Gn={class:"kc-grid"},Ln=["id"],Xn={class:"kc-group"},En={class:"kc-grid"},Yn=["id"],Vn={class:"kc-group"},Qn={class:"kc-grid"},Fn=["id"],es=Z({__name:"KeyCodeTool",setup(h){const s={8:"backspace",9:"tab",13:"return",16:"shift",17:"ctrl",18:"alt",19:"pause",20:"capslock",27:"esc",32:"space",33:"pageup",34:"pagedown",35:"end",36:"home",37:"left",38:"up",39:"right",40:"down",45:"insert",46:"del",96:"0",97:"1",98:"2",99:"3",100:"4",101:"5",102:"6",103:"7",104:"8",105:"9",106:"*",107:"+",109:"-",110:".",111:"/",112:"f1",113:"f2",114:"f3",115:"f4",116:"f5",117:"f6",118:"f7",119:"f8",120:"f9",121:"f10",122:"f11",123:"f12",144:"numlock",145:"scroll",188:",",190:".",191:"/",224:"meta"},p=[{id:"_esc",label:"esc"},{id:"_tab",label:"tab"},{id:"_space",label:"space"},{id:"_return",label:"return"},{id:"_backspace",label:"backspace"},{id:"_scroll",label:"scroll"},{id:"_capslock",label:"capslock"},{id:"_numlock",label:"numlock"},{id:"_pause",label:"pause"},{id:"_insert",label:"insert"},{id:"_home",label:"home"},{id:"_del",label:"del"},{id:"_end",label:"end"},{id:"_pageup",label:"pageup"},{id:"_pagedown",label:"pagedown"},{id:"_left",label:"←"},{id:"_up",label:"↑"},{id:"_right",label:"→"},{id:"_down",label:"↓"},{id:"_f1",label:"f1"},{id:"_f2",label:"f2"},{id:"_f3",label:"f3"},{id:"_f4",label:"f4"},{id:"_f5",label:"f5"},{id:"_f6",label:"f6"},{id:"_f7",label:"f7"},{id:"_f8",label:"f8"},{id:"_f9",label:"f9"},{id:"_f10",label:"f10"},{id:"_f11",label:"f11"},{id:"_f12",label:"f12"}],c="0123456789".split("").map(f=>({id:`_${f}`,label:`${f} (${48+Number(f)})`})),u="abcdefghijklmnopqrstuvwxyz".split("").map(f=>({id:`_${f}`,label:`${f} (${f.charCodeAt(0)})`})),i=["Ctrl","Shift","Alt"],m=i.map(f=>({title:f,items:u.map(C=>({id:`_${f}_${C.label.slice(0,1)}`,label:`${f}+${C.label.slice(0,1)}`}))})),t=i.map(f=>({title:f,items:p.map(C=>({id:`_${f}_${C.id.slice(1)}`,label:`${f}+${C.label}`}))})),o=[{title:"Special Keys",items:p},{title:"0-9 Digits",items:c},{title:"A-Z Letters",items:u}],l=k("—"),a=re({key:"—",code:"—",keyCode:"—",which:"—"}),b=re({Ctrl:!1,Shift:!1,Alt:!1,Meta:!1}),g=new Map;function d(f){const C=document.getElementById(f);if(!C)return;C.classList.add("active");const x=g.get(f);x&&clearTimeout(x),g.set(f,setTimeout(()=>C.classList.remove("active"),1e3))}function v(f){l.value=f.key===" "?"space":f.key,a.key=f.key||"—",a.code=f.code||"—",a.keyCode=String(f.keyCode??f.which),a.which=String(f.which),b.Ctrl=f.ctrlKey,b.Shift=f.shiftKey,b.Alt=f.altKey,b.Meta=f.metaKey;const x=s[f.which]||String.fromCharCode(f.keyCode).toLowerCase();let z="";(f.ctrlKey||f.metaKey)&&(z+="Ctrl_"),f.shiftKey&&(z+="Shift_"),f.altKey&&(z+="Alt_"),d("_"+z+x),x==="c"&&f.ctrlKey||(f.preventDefault(),f.stopPropagation())}return K(()=>{window.addEventListener("keydown",v,!0)}),X(()=>{window.removeEventListener("keydown",v,!0),g.forEach(f=>clearTimeout(f)),g.clear()}),(f,C)=>(n(),r("div",Mn,[e("div",Hn,[e("div",Kn,[e("div",Un,y(l.value),1),C[0]||(C[0]=e("p",{class:"kc-prompt"},"按下任意键实时查看 key / keyCode / code",-1))]),e("div",$n,[e("div",Dn,[C[1]||(C[1]=e("span",null,"key",-1)),e("b",null,y(a.key),1)]),e("div",Rn,[C[2]||(C[2]=e("span",null,"code",-1)),e("b",null,y(a.code),1)]),e("div",On,[C[3]||(C[3]=e("span",null,"keyCode",-1)),e("b",null,y(a.keyCode),1)]),e("div",Jn,[C[4]||(C[4]=e("span",null,"which",-1)),e("b",null,y(a.which),1)])]),e("div",Wn,[(n(!0),r(q,null,_(b,(x,z)=>(n(),r("span",{key:z,class:R(["kc-mod",{on:x}])},y(z),3))),128))])]),(n(),r(q,null,_(o,x=>e("div",{key:x.title,class:"kc-group"},[e("h2",null,y(x.title),1),e("div",Gn,[(n(!0),r(q,null,_(x.items,z=>(n(),r("span",{key:z.id,id:z.id,class:"kc-key"},y(z.label),9,Ln))),128))])])),64)),e("div",Xn,[C[5]||(C[5]=e("h2",null,"Modifier + Letters",-1)),(n(!0),r(q,null,_(w(m),x=>(n(),r("div",{key:"l"+x.title,class:"kc-combo"},[e("h3",null,y(x.title),1),e("div",En,[(n(!0),r(q,null,_(x.items,z=>(n(),r("span",{key:z.id,id:z.id,class:"kc-key kc-key-sm"},y(z.label),9,Yn))),128))])]))),128))]),e("div",Vn,[C[6]||(C[6]=e("h2",null,"Modifier + Special Keys",-1)),(n(!0),r(q,null,_(w(t),x=>(n(),r("div",{key:"s"+x.title,class:"kc-combo"},[e("h3",null,y(x.title),1),e("div",Qn,[(n(!0),r(q,null,_(x.items,z=>(n(),r("span",{key:z.id,id:z.id,class:"kc-key kc-key-sm"},y(z.label),9,Fn))),128))])]))),128))])]))}}),ts={class:"tool-app easing-app"},os={class:"ez-stage"},as={class:"ez-stage-head"},ns={class:"ez-selected"},ss=["disabled"],rs={class:"ez-track"},is={class:"ez-controls"},ls={class:"ez-progress"},ps={class:"ez-progress-bar"},us={class:"ez-eased"},cs={class:"ez-duration"},hs={class:"ez-grid"},ds=["title","onClick"],ms={viewBox:"0 0 100 120",preserveAspectRatio:"none"},gs=["points"],bs={class:"ez-name"},ce=64,ys=100,V=120,fs=Z({__name:"EasingTool",setup(h){const s={Quad:d=>d*d,Cubic:d=>d*d*d,Quart:d=>d*d*d*d,Quint:d=>d*d*d*d*d,Expo:d=>d**6,Sine:d=>1-Math.cos(d*Math.PI/2),Circ:d=>1-Math.sqrt(1-d*d),Elastic:d=>d===0||d===1?d:-Math.pow(2,8*(d-1))*Math.sin(((d-1)*80-7.5)*Math.PI)/15,Back:d=>d*d*(3*d-2),Bounce:d=>{let v=0,f=4;for(;d<((v=Math.pow(2,--f))-1)/11;);return 1/Math.pow(4,3-f)-7.5625*Math.pow((v*3-2)/22-d,2)}},p=[{key:"easeIn",label:"easeIn · 加速进入",apply:d=>d},{key:"easeOut",label:"easeOut · 减速退出",apply:d=>v=>1-d(1-v)},{key:"easeInOut",label:"easeInOut · 先快后慢",apply:d=>v=>v<.5?d(2*v)/2:1-d(2-2*v)/2},{key:"easeOutIn",label:"easeOutIn · 先慢后快（扩展）",apply:d=>v=>v<.5?.5*(1-d(1-2*v)):.5*d(2*v-1)+.5}];function c(d){const v=[];for(let f=0;f<=ce;f++){const C=f/ce,x=Math.max(-.03,Math.min(1.1,d(C))),z=(3+C*(ys-6)).toFixed(2),A=Math.max(2,Math.min(V-2,V-8-x*(V-16))).toFixed(2);v.push(`${z},${A}`)}return v.join(" ")}const u=p.map(d=>({key:d.key,label:d.label,items:Object.keys(s).map(v=>{const f=d.apply(s[v]);return{name:d.key+v,fn:f,points:c(f)}})})),i=new Map(u.flatMap(d=>d.items).map(d=>[d.name,d])),m=k("easeInOutBounce"),t=k(!1),o=k(1500),l=k(0),a=k(0);let b=0;function g(d=m.value){m.value=d,cancelAnimationFrame(b);const v=i.get(d).fn,f=o.value,C=performance.now();t.value=!0;const x=z=>{const A=Math.min(1,(z-C)/f);l.value=A,a.value=v(A),A<1?b=requestAnimationFrame(x):t.value=!1};b=requestAnimationFrame(x)}return K(()=>g()),X(()=>cancelAnimationFrame(b)),(d,v)=>(n(),r("div",ts,[e("section",os,[e("div",as,[e("div",ns,[v[2]||(v[2]=e("span",{class:"ez-selected-label"},"当前缓动",-1)),e("b",null,y(m.value),1)]),e("button",{class:"tool-primary ez-play",type:"button",disabled:t.value,onClick:v[0]||(v[0]=f=>g())},y(t.value?"播放中…":"重播"),9,ss)]),e("div",rs,[v[3]||(v[3]=e("div",{class:"ez-rail"},null,-1)),e("div",{class:"ez-ball",style:G({left:a.value*100+"%"})},null,4)]),e("div",is,[e("div",ls,[v[4]||(v[4]=e("span",null,"线性时间",-1)),e("div",ps,[e("i",{style:G({width:l.value*100+"%"})},null,4)])]),e("div",us,[v[5]||(v[5]=e("span",null,"缓动位移",-1)),e("b",null,y(a.value.toFixed(3)),1)]),e("label",cs,[v[6]||(v[6]=N(" 时长 ",-1)),T(e("input",{"onUpdate:modelValue":v[1]||(v[1]=f=>o.value=f),type:"range",min:"300",max:"3000",step:"100"},null,512),[[M,o.value,void 0,{number:!0}]]),e("b",null,y(o.value)+"ms",1)])]),v[7]||(v[7]=e("p",{class:"tool-hint"},"点击下方任意曲线卡片即可选中并演示该缓动效果。",-1))]),(n(!0),r(q,null,_(w(u),f=>(n(),r("section",{key:f.key,class:"ez-family"},[e("h2",null,y(f.label),1),e("div",hs,[(n(!0),r(q,null,_(f.items,C=>(n(),r("button",{key:C.name,class:R(["ez-card",{active:C.name===m.value}]),type:"button",title:`演示 ${C.name}`,onClick:x=>g(C.name)},[(n(),r("svg",ms,[e("polyline",{points:C.points},null,8,gs)])),e("span",bs,y(C.name),1)],10,ds))),128))])]))),128))]))}}),he=new Set,de=new Map;function se(h){if(he.has(h))return Promise.resolve();const s=de.get(h);if(s)return s;const p=new Promise((c,u)=>{const i=document.createElement("script");i.src=h,i.async=!0,i.onload=()=>{he.add(h),c()},i.onerror=()=>u(new Error(`Failed to load ${h}`)),document.head.appendChild(i)});return de.set(h,p),p}function ve(h){return Promise.all(h.map(se)).then(()=>{})}const vs={class:"tool-app"},ws={class:"tool-actions"},ks=["disabled"],Cs=["disabled"],Bs=["disabled"],xs={key:0,class:"tool-tip"},Ss={key:1,class:"tool-tip tool-error"},js=Z({__name:"PinyinTool",setup(h){const s=k(!1),p=k(""),c=k(""),u=k(!0),i=k("");async function m(){try{await se("/assets/javascripts/tools/pinyin.js"),s.value=!0}catch{i.value="拼音字典加载失败，请刷新页面重试。"}finally{u.value=!1}}K(m);function t(){s.value&&(p.value=document.getElementById("contentPY").value,window.trans(),c.value=document.getElementById("result").value)}function o(){s.value&&window.copy("result")}function l(){s.value&&(window.remove(),c.value="")}function a(){p.value="",c.value=""}return(b,g)=>(n(),r("div",vs,[g[2]||(g[2]=e("h2",null,"贴入要转换成拼音的文字:",-1)),T(e("textarea",{id:"contentPY","onUpdate:modelValue":g[0]||(g[0]=d=>p.value=d),class:"tool-textarea",placeholder:"请输入中文文字…"},null,512),[[M,p.value]]),e("div",ws,[e("button",{class:"tool-primary",disabled:!s.value,onClick:t},"查拼音",8,ks),e("button",{disabled:!s.value,onClick:o},"复制",8,Cs),e("button",{disabled:!s.value,onClick:l},"清空结果",8,Bs),e("button",{onClick:a},"清空输入")]),u.value?(n(),r("p",xs,"拼音字典加载中…")):j("",!0),i.value?(n(),r("p",Ss,y(i.value),1)):j("",!0),g[3]||(g[3]=e("h2",null,"相应的拼音:",-1)),T(e("textarea",{id:"result","onUpdate:modelValue":g[1]||(g[1]=d=>c.value=d),class:"tool-textarea",placeholder:"转换结果将显示在这里",readonly:""},null,512),[[M,c.value]])]))}}),Ns={class:"tool-app"},zs={class:"tool-actions"},As={class:"tool-label"},qs=["disabled"],_s=["disabled"],Is=["disabled"],Zs=["disabled"],Ts=["disabled"],Ps={key:0,class:"tool-tip"},Ms={key:1,class:"tool-tip tool-error"},Hs=Z({__name:"JsPackerTool",setup(h){const s=k(!1),p=k(!0),c=k(""),u=k(""),i=k("2");async function m(){try{await ve(["/assets/javascripts/tools/jspacker.js","/assets/javascripts/tools/htmlformat.js"]),s.value=!0}catch{c.value="脚本加载失败，请刷新页面重试。"}finally{p.value=!1}}K(m);function t(){document.getElementById("pcontent").value=u.value}function o(d){s.value&&(t(),d(),u.value=document.getElementById("pcontent").value)}function l(){o(()=>window.do_js_beautify())}function a(d){o(()=>window.pack_js(d))}function b(){o(()=>window.unpack())}function g(){u.value=""}return(d,v)=>(n(),r("div",Ns,[v[6]||(v[6]=e("h2",null,"贴入Javascript/HTML代码：",-1)),T(e("textarea",{id:"pcontent","onUpdate:modelValue":v[0]||(v[0]=f=>u.value=f),class:"tool-textarea tool-textarea-lg",placeholder:"粘贴 JavaScript 或 HTML 代码…"},null,512),[[M,u.value]]),e("div",zs,[e("label",As,[v[5]||(v[5]=N(" 缩进 ",-1)),T(e("select",{id:"tabsize","onUpdate:modelValue":v[1]||(v[1]=f=>i.value=f),disabled:!s.value},[...v[4]||(v[4]=[e("option",{value:"1"},"制表符缩进",-1),e("option",{value:"2"},"2个空格缩进",-1),e("option",{value:"4"},"4个空格缩进",-1),e("option",{value:"8"},"8个空格缩进",-1)])],8,qs),[[je,i.value]])]),e("button",{class:"tool-primary",disabled:!s.value,onClick:l},"格式化",8,_s),e("button",{disabled:!s.value,onClick:v[2]||(v[2]=f=>a(0))},"普通压缩",8,Is),e("button",{disabled:!s.value,onClick:v[3]||(v[3]=f=>a(1))},"加密压缩",8,Zs),e("button",{disabled:!s.value,onClick:b},"解压",8,Ts),e("button",{onClick:g},"清空")]),p.value?(n(),r("p",Ps,"脚本加载中…")):j("",!0),c.value?(n(),r("p",Ms,y(c.value),1)):j("",!0)]))}}),Ks={class:"tool-app"},Us={class:"tool-actions"},$s=["disabled"],Ds=["disabled"],Rs={key:0,class:"tool-tip"},Os={key:1,class:"tool-tip tool-error"},Js=Z({__name:"JsonYamlTool",setup(h){const s=k(!1),p=k(!0),c=k(""),u=k(""),i=k("");async function m(){try{await se("/assets/javascripts/tools/yaml2json.js"),s.value=!0}catch{c.value="YAML 解析脚本加载失败，请刷新页面重试。"}finally{p.value=!1}}K(m);function t(){if(s.value)try{const l=JSON.parse(u.value);i.value=window.YAML.stringify(l)}catch{i.value="convert Error, check your data please."}}function o(){if(s.value)try{const l=window.YAML.parse(i.value);u.value=JSON.stringify(l,null,"  ")}catch{u.value="convert Error, check your data please."}}return(l,a)=>(n(),r("div",Ks,[a[2]||(a[2]=e("p",{class:"tool-tip"},"贴入要转换代码",-1)),a[3]||(a[3]=e("h2",null,"Json代码:",-1)),T(e("textarea",{id:"json","onUpdate:modelValue":a[0]||(a[0]=b=>u.value=b),class:"tool-textarea",placeholder:'{"key": "value"}'},null,512),[[M,u.value]]),e("div",Us,[e("button",{class:"tool-primary",disabled:!s.value,onClick:t},"Json转Yaml ↓",8,$s),e("button",{disabled:!s.value,onClick:o},"Yaml转Json ↑",8,Ds)]),a[4]||(a[4]=e("h2",null,"Yaml代码:",-1)),T(e("textarea",{id:"yaml","onUpdate:modelValue":a[1]||(a[1]=b=>i.value=b),class:"tool-textarea",placeholder:"key: value"},null,512),[[M,i.value]]),p.value?(n(),r("p",Rs,"脚本加载中…")):j("",!0),c.value?(n(),r("p",Os,y(c.value),1)):j("",!0)]))}}),Ws={class:"tool-app"},Gs=Z({__name:"JsHtmlTool",setup(h){const s=k(""),p=k("");function c(){p.value=s.value.replace(/document\.writeln\("/g,"").replace(/"\);/g,"").replace(/\\"/g,'"').replace(/\\'/g,"'").replace(/\\\//g,"/").replace(/\\\\/g,"\\")}return(u,i)=>(n(),r("div",Ws,[i[2]||(i[2]=e("h2",null,"贴入要转换的Javascript代码:",-1)),T(e("textarea",{id:"code","onUpdate:modelValue":i[0]||(i[0]=m=>s.value=m),class:"tool-textarea",placeholder:'document.writeln("...");',onInput:c},null,544),[[M,s.value]]),i[3]||(i[3]=e("h2",null,"相应的HTML代码:",-1)),T(e("textarea",{id:"result","onUpdate:modelValue":i[1]||(i[1]=m=>p.value=m),class:"tool-textarea",placeholder:"转换结果将实时显示在这里",readonly:""},null,512),[[M,p.value]])]))}}),Ls={class:"tool-app"},Xs={class:"tool-actions"},Es=Z({__name:"HtmlCodeTool",setup(h){const s=k(""),p=k(""),c={javascript:{prefix:'document.writeln("',join:`");
document.writeln("`,suffix:'");'},asp:{prefix:`<%
Response.Write "`,join:`"
Response.Write "`,suffix:`"
%>`},php:{prefix:`<?php
echo "`,join:`\\n";
echo "`,suffix:`\\n";
?>`},jsp:{prefix:`<%
out.println("`,join:`");
out.println("`,suffix:`");
%>`},perl:{prefix:'print "',join:`\\n";
print "`,suffix:'\\n";'},vbnet:{prefix:`<%
Response.Write ("`,join:`");
Response.Write ("`,suffix:`");
%>`},sws:{prefix:'STRING "',join:`"
STRING "`,suffix:'"'}},u={javascript:"",asp:`<%
%>`,php:`<?php
?>`,jsp:`<%
%>`,perl:'print ""',vbnet:`<%
%>`,sws:'STRING ""'};function i(t){return t.replace(/\\/g,"\\\\").replace(/\\/g,"\\/").replace(/'/g,"\\'").replace(/"/g,'\\"')}function m(t){const o=s.value;if(!o){p.value=u[t];return}const l=c[t],a=i(o).split(`
`);p.value=l.prefix+a.join(l.join)+l.suffix}return(t,o)=>(n(),r("div",Ls,[o[9]||(o[9]=e("h2",null,"贴入要转换的HTML代码：",-1)),T(e("textarea",{id:"textarea_content","onUpdate:modelValue":o[0]||(o[0]=l=>s.value=l),class:"tool-textarea",placeholder:"粘贴 HTML 代码…"},null,512),[[M,s.value]]),e("div",Xs,[e("button",{class:"tool-primary",onClick:o[1]||(o[1]=l=>m("javascript"))},"转为JavaScript"),e("button",{onClick:o[2]||(o[2]=l=>m("php"))},"转为PHP"),e("button",{onClick:o[3]||(o[3]=l=>m("jsp"))},"转为JSP"),e("button",{onClick:o[4]||(o[4]=l=>m("asp"))},"转为ASP"),e("button",{onClick:o[5]||(o[5]=l=>m("perl"))},"转为Perl"),e("button",{onClick:o[6]||(o[6]=l=>m("sws"))},"转为Sws"),e("button",{onClick:o[7]||(o[7]=l=>m("vbnet"))},"转为Vb.net")]),o[10]||(o[10]=e("h2",null,"转换结果：",-1)),T(e("textarea",{id:"textarea_result","onUpdate:modelValue":o[8]||(o[8]=l=>p.value=l),class:"tool-textarea",placeholder:"转换结果将显示在这里",readonly:""},null,512),[[M,p.value]])]))}}),Ys={class:"tool-app"},Vs={class:"tool-actions"},Qs=["disabled"],Fs=["disabled"],er=["disabled"],tr=["disabled"],or=["disabled"],ar={key:0,class:"tool-tip"},nr={key:1,class:"tool-tip tool-error"},sr=Z({__name:"HighlightTool",setup(h){const s=k(!1),p=k(!0),c=k(""),u=k(""),i=k("");async function m(){try{await ve(["/assets/javascripts/tools/highlight/codemirror.js","/assets/javascripts/tools/highlight/runmode.js","/assets/javascripts/tools/highlight/htmlmixed.js","/assets/javascripts/tools/highlight/css.js","/assets/javascripts/tools/highlight/javascript.js","/assets/javascripts/tools/highlight/xml.js","/assets/javascripts/tools/highlight/php.js","/assets/javascripts/tools/highlight/clike.js"]),s.value=!0}catch{c.value="代码高亮脚本加载失败，请刷新页面重试。"}finally{p.value=!1}}K(m);function t(o){s.value&&(document.getElementById("code").value=u.value,window.doHighlight(o),i.value=document.getElementById("getcode").value)}return(o,l)=>(n(),r("div",Ys,[l[7]||(l[7]=e("h2",null,"贴入要高亮代码：",-1)),T(e("textarea",{id:"code","onUpdate:modelValue":l[0]||(l[0]=a=>u.value=a),class:"tool-textarea",placeholder:"粘贴 HTML / CSS / JS / XML / PHP 代码…"},null,512),[[M,u.value]]),e("div",Vs,[e("button",{class:"tool-primary",disabled:!s.value,onClick:l[1]||(l[1]=a=>t("text/html"))},"HTML",8,Qs),e("button",{disabled:!s.value,onClick:l[2]||(l[2]=a=>t("text/css"))},"CSS",8,Fs),e("button",{disabled:!s.value,onClick:l[3]||(l[3]=a=>t("text/javascript"))},"Javascript",8,er),e("button",{disabled:!s.value,onClick:l[4]||(l[4]=a=>t("application/xml"))},"XML",8,tr),e("button",{disabled:!s.value,onClick:l[5]||(l[5]=a=>t("application/x-httpd-php"))},"PHP",8,or)]),l[8]||(l[8]=e("h2",null,"复制以下代码到编辑器（html模式）：",-1)),T(e("textarea",{id:"getcode","onUpdate:modelValue":l[6]||(l[6]=a=>i.value=a),class:"tool-textarea tool-textarea-sm",placeholder:"高亮后的 HTML 代码将显示在这里",readonly:""},null,512),[[M,i.value]]),l[9]||(l[9]=e("h2",null,"高亮预览：",-1)),l[10]||(l[10]=e("pre",{id:"output",class:"tool-output tool-highlight-preview"},null,-1)),p.value?(n(),r("p",ar,"脚本加载中…")):j("",!0),c.value?(n(),r("p",nr,y(c.value),1)):j("",!0)]))}}),rr={class:"tool-app"},ir={class:"tool-actions"},lr=Z({__name:"CssPackerTool",setup(h){const s=k(""),p=k("");function c(t){return t=t.replace(/\s*([{}\:;,])\s*/g,"$1"),t=t.replace(/;\s*;/g,";"),t=t.replace(/,[\s.#\d]*{/g,"{"),t=t.replace(/([^\s])\{([^\s])/g,`$1 {
	$2`),t=t.replace(/([^\s])\}([^\n]*)/g,`$1
}
$2`),t=t.replace(/([^\s]);([^\s}])/g,`$1;
	$2`),t}function u(t){return t=t.replace(/\/\*(.|\n)*?\*\//g,""),t=t.replace(/\s*([{}\:;,])\s*/g,"$1"),t=t.replace(/,[\s.#\d]*{/g,"{"),t=t.replace(/;\s*;/g,";"),t=t.replace(/;\s*}/g,"}"),t=t.replace(/^\s*(\S+(\s+\S+)*)\s*$/,"$1"),t}function i(t){return t=t.replace(/\/\*(.|\n)*?\*\//g,""),t=t.replace(/\s*([{}\:;,])\s*/g,"$1"),t=t.replace(/,[\s.#\d]*{/g,"{"),t=t.replace(/;\s*;/g,";"),t=t.replace(/;\s*}/g,"}"),t=t.replace(/([^\s])\{([^\s])/g,"$1{$2"),t=t.replace(/([^\s])\}([^\n]s*)/g,`$1}
$2`),t}function m(t){const o=s.value;t==="pack"?p.value=u(o):t==="packNor"?p.value=i(o):p.value=c(o)}return(t,o)=>(n(),r("div",rr,[o[5]||(o[5]=e("h2",null,"贴入要格式化或压缩的CSS代码：",-1)),T(e("textarea",{id:"code","onUpdate:modelValue":o[0]||(o[0]=l=>s.value=l),class:"tool-textarea",placeholder:"粘贴 CSS 代码…"},null,512),[[M,s.value]]),e("div",ir,[e("button",{class:"tool-primary",onClick:o[1]||(o[1]=l=>m("pack"))},"高级压缩"),e("button",{onClick:o[2]||(o[2]=l=>m("packNor"))},"普通压缩"),e("button",{onClick:o[3]||(o[3]=l=>m("format"))},"格式化")]),o[6]||(o[6]=e("h2",null,"转换后的CSS代码：",-1)),T(e("textarea",{id:"packer","onUpdate:modelValue":o[4]||(o[4]=l=>p.value=l),class:"tool-textarea",placeholder:"转换结果将显示在这里",readonly:""},null,512),[[M,p.value]])]))}}),pr={class:"tool-app"},ur={key:0,class:"tool-tip"},cr={key:1,class:"tool-tip tool-error"},hr="https://raw.githubusercontent.com/googlehosts/hosts/master/hosts-files/hosts",me="_yhost",dr=Z({__name:"GoogleHostsTool",setup(h){const s=k("loading"),p=k(""),c=k(!0),u=k("");K(async()=>{try{const m=JSON.parse(localStorage.getItem(me)||'""');p.value=typeof m=="string"?m:""}catch{p.value=""}try{const m=await fetch(hr);if(!m.ok)throw new Error(`HTTP ${m.status}`);const t=await m.text();s.value=p.value?`${p.value}

${t}`:t}catch{s.value="Failure, refresh page please.",u.value="获取 hosts 失败，请检查网络后刷新页面。"}finally{c.value=!1}});function i(){try{localStorage.setItem(me,JSON.stringify(p.value))}catch{}}return(m,t)=>(n(),r("div",pr,[t[2]||(t[2]=e("h2",null,"Google Hosts",-1)),T(e("textarea",{id:"code","onUpdate:modelValue":t[0]||(t[0]=o=>s.value=o),class:"tool-textarea",rows:"18",readonly:""},null,512),[[M,s.value]]),t[3]||(t[3]=e("h2",null,"Your customize（修改后会自动保存到本地）:",-1)),T(e("textarea",{id:"ycode","onUpdate:modelValue":t[1]||(t[1]=o=>p.value=o),class:"tool-textarea",rows:"3",placeholder:"localStorage in your browser native",onChange:i},null,544),[[M,p.value]]),c.value?(n(),r("p",ur,"正在从网络获取 hosts…")):j("",!0),u.value?(n(),r("p",cr,y(u.value),1)):j("",!0),t[4]||(t[4]=e("h3",null,"How to change hosts?",-1)),t[5]||(t[5]=e("h4",null,"windows:",-1)),t[6]||(t[6]=e("pre",null,[e("code",null,"notepad %windir%\\system32\\drivers\\etc\\hosts")],-1)),t[7]||(t[7]=e("h4",null,"ubuntu:",-1)),t[8]||(t[8]=e("pre",null,[e("code",null,`sudo gedit /etc/hosts
sudo /etc/init.d/networking restart`)],-1))]))}}),mr=[],gr={key:0,class:"tool"},br=["innerHTML"],yr={key:1,class:"html-page-missing"},fr="/assets/javascripts/libs/jquery.min.js",vr=Z({__name:"HtmlPage",props:{name:{}},setup(h){const s=h,p=I(()=>mr.find(o=>o.name===s.name)),c=k(null),u=[];function i(){for(;u.length;)u.pop().remove()}function m(o){return new Promise(l=>{const a=document.createElement("script");a.src=o,a.async=!0,a.onload=()=>l(),a.onerror=()=>l(),document.body.appendChild(a),u.push(a)})}async function t(){if(i(),!!p.value)try{for(const o of p.value.styles){const l=document.createElement("style");l.textContent=o,document.head.appendChild(l),u.push(l)}await new Promise(o=>requestAnimationFrame(()=>o(null))),await new Promise(o=>requestAnimationFrame(()=>o(null))),p.value.needsJQuery&&!window.jQuery&&await m(fr);for(const o of p.value.scriptSrcs)await m(o);for(const o of p.value.scripts){const l=document.createElement("script");l.textContent=o,document.body.appendChild(l),u.push(l)}}catch(o){console.warn("[HtmlPage] mount failed:",o)}}return K(t),L(()=>s.name,t),X(i),(o,l)=>p.value?(n(),r("article",gr,[e("h1",null,y(p.value.title),1),l[0]||(l[0]=e("hr",null,null,-1)),e("div",{ref_key:"contentEl",ref:c,class:"content",innerHTML:p.value.content},null,8,br)])):(n(),r("p",yr,"未找到该页面的数据源（"+y(h.name)+"）。",1))}}),Cr={Layout:Mo,enhanceApp({app:h}){h.component("BlogIndex",Fo),h.component("BlogArchives",ra),h.component("BlogCategories",da),h.component("BlogTags",wa),h.component("TaxonomyPage",Ia),h.component("ToolsPage",La),h.component("SlidesPage",rn),h.component("SlidesDeck",An),h.component("RedirectPage",Zn),h.component("RecentPosts",Pn),h.component("KeyCodeTool",es),h.component("EasingTool",fs),h.component("PinyinTool",js),h.component("JsPackerTool",Hs),h.component("JsonYamlTool",Js),h.component("JsHtmlTool",Gs),h.component("HtmlCodeTool",Es),h.component("HighlightTool",sr),h.component("CssPackerTool",lr),h.component("GoogleHostsTool",dr),h.component("HtmlPage",vr)}};export{Cr as R};

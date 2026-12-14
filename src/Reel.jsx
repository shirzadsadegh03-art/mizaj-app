import React from "react";
import {loadFont} from "@remotion/google-fonts/NotoSansArabic";
const {fontFamily: persianFont} = loadFont();
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";

const cream="#F4F0E6", olive="#273B2E", gold="#B89A61";
const rtl={direction:"rtl",fontFamily:persianFont,textAlign:"right"};
const Leaf=({x,y,rotate,scale=1,opacity=1})=><g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}><path d="M0 0 C-90 -95 -78 -190 8 -220 C90 -145 82 -55 0 0Z" fill="#75866A"/><path d="M0 0 Q0 -105 8 -220" stroke="#D8D8B9" strokeWidth="4" fill="none"/></g>;
export const AttariReel=()=>{
 const f=useCurrentFrame();
 const fade=interpolate(f,[0,24,420,449],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const drift=interpolate(f,[0,450],[0,34]);
 const scene=f<105?0:f<225?1:f<345?2:3;
 const headline=scene===0?"سلامتی، از انتخاب‌های کوچک آغاز می‌شود":scene===1?"خوراک و آشامیدنی؛ هر روز، آگاهانه":scene===2?"کیفیتِ آنچه می‌خوریم، اهمیت دارد":"عطاری بهشت فسا";
 const sub=scene===0?"نگاهی کوتاه به یکی از پایه‌های تندرستی":scene===1?"به اندازه، به‌موقع و متناسب با نیاز بدن":"به عادت‌های ساده و پایدار توجه کنیم";
 return <AbsoluteFill style={{background:cream,opacity:fade,overflow:"hidden"}}>
  <AbsoluteFill style={{background:"radial-gradient(ellipse at 82% 18%, #DDE1D0 0%, transparent 42%), linear-gradient(145deg,#F7F4EC,#EAE5D8)"}}/>
  <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position:"absolute",transform:`translateY(${drift}px)`}}>
   <circle cx="850" cy="480" r="310" fill="none" stroke={gold} strokeOpacity=".25" strokeWidth="2"/>
   <circle cx="850" cy="480" r="250" fill="none" stroke={gold} strokeOpacity=".2" strokeWidth="2"/>
   <g transform="translate(790 700)"><Leaf x={0} y={0} rotate={-25} scale={1.4}/><Leaf x={80} y={-95} rotate={35} scale={1.15}/><Leaf x={-70} y={-180} rotate={-55} scale={1.05}/><Leaf x={120} y={-280} rotate={45} scale={.9}/></g>
   <path d="M0 1450 Q360 1280 700 1450 T1080 1370 L1080 1920 L0 1920Z" fill={olive}/>
   <path d="M0 1510 Q360 1340 700 1510 T1080 1430" fill="none" stroke={gold} strokeWidth="3" opacity=".8"/>
  </svg>
  <div style={{position:"absolute",top:90,right:82,left:82,display:"flex",justifyContent:"space-between",alignItems:"center",color:olive,fontSize:25,letterSpacing:2,...rtl}}>
   <span>عطاری بهشت</span><span style={{fontSize:18,color:"#8D805F"}}>سبک زندگی سالم</span>
  </div>
  <div style={{position:"absolute",top:650,right:84,left:84,...rtl,color:olive}}>
   <div style={{width:92,height:5,background:gold,marginBottom:42,marginRight:"auto"}}/>
   <div style={{fontSize:64,fontWeight:800,lineHeight:1.55,whiteSpace:"pre-line"}}>{headline}</div>
   <div style={{fontSize:31,lineHeight:1.9,color:"#66715F",marginTop:30}}>{sub}</div>
   <div style={{fontSize:21,color:"#A18A59",marginTop:50,letterSpacing:1}}>دانستنی‌های کوتاه برای زندگی بهتر</div>
  </div>
  <div style={{position:"absolute",bottom:155,right:84,left:84,color:cream,...rtl}}>
   <div style={{fontSize:31,fontWeight:700}}>عطاری بهشت فسا</div>
   <div style={{fontSize:21,opacity:.85,marginTop:15}}>۰۹۱۷۵۵۵۰۰۴۰  •  @attaribehesht.ir</div>
  </div>
  <div style={{position:"absolute",bottom:65,left:84,right:84,height:3,background:"rgba(255,255,255,.25)"}}><div style={{height:3,width:`${Math.min(100,f/449*100)}%`,background:gold}}/></div>
 </AbsoluteFill>
};

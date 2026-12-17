export type Point = {x:number;y:number};
export type Bounds = {left:number;top:number;right:number;bottom:number};

/** Round every vertex, including concave ones, while respecting short edges. */
export function roundedPolygon(points:Point[],radius:number):string {
 if(points.length<3)return "";
 const corners=points.map((p,i)=>{
  const prev=points[(i+points.length-1)%points.length],next=points[(i+1)%points.length];
  const a=Math.hypot(prev.x-p.x,prev.y-p.y),b=Math.hypot(next.x-p.x,next.y-p.y);
  const r=Math.min(radius,a/2,b/2);
  const toward=(q:Point,d:number):Point=>d?{x:p.x+(q.x-p.x)*r/d,y:p.y+(q.y-p.y)*r/d}:p;
  return {p,entry:toward(prev,a),exit:toward(next,b)};
 });
 const xy=(p:Point)=>`${+p.x.toFixed(2)} ${+p.y.toFixed(2)}`;
 return `M ${xy(corners[0].entry)} `+corners.map((c,i)=>
  `${i?"L "+xy(c.entry)+" ":""}Q ${xy(c.p)} ${xy(c.exit)}`
 ).join(" ")+ " Z";
}

/** The two text areas share a border at the midpoint of the row gap. */
export function connectedDownloadPath(width:number,height:number,word:Bounds,label:Bounds,radius=18,inset=1):string {
 const mid=(word.bottom+label.top)/2;
 return roundedPolygon([
  {x:inset,y:inset},{x:word.right,y:inset},{x:word.right,y:mid},
  {x:width-inset,y:mid},{x:width-inset,y:height-inset},
  {x:label.left,y:height-inset},{x:label.left,y:mid},{x:inset,y:mid}
 ],radius);
}

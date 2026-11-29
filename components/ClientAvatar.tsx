"use client";
import { useState } from "react";
export default function ClientAvatar({src,initials}:{src:string;initials:string}) {
 const [failed,setFailed]=useState(false);
 return <span className="client-avatar" aria-hidden="true">{failed ? initials : <img src={src} alt="" width={48} height={48} loading="lazy" onError={()=>setFailed(true)}/>}</span>;
}

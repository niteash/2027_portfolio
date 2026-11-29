import { NextResponse } from 'next/server';
export async function GET(){
 try {
 const r=await fetch('https://api.github.com/users/niteash/events/public?per_page=15',{headers:{Accept:'application/vnd.github+json',...(process.env.GITHUB_TOKEN?{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`}:{})},next:{revalidate:300},signal:AbortSignal.timeout(10000)});
 if(!r.ok) throw new Error('GitHub unavailable');
 const data=await r.json();
 return NextResponse.json({events:data.slice(0,8).map((e:{id:string;type:string;repo:{name:string};created_at:string})=>({id:e.id,type:e.type,repo:e.repo.name,date:e.created_at}))});
 }catch{return NextResponse.json({error:'GitHub unavailable'},{status:503});}
}

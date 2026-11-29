import { projects, journey } from '../../../components/portfolio-data';
import { NextResponse } from 'next/server';
export async function POST(req: Request) {
  if (!process.env.OPENAI_API_KEY) return NextResponse.json({error:'AI service not configured'}, {status:503});
  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== "object") return NextResponse.json({error:"Invalid request"},{status:400});
    const {question, locale} = body as Record<string, unknown>;
    if(typeof question !== 'string' || !question.trim() || question.length > 600) return NextResponse.json({error:'Invalid question'}, {status:400});
    const language = ({en:'English',my:'Burmese',ja:'Japanese',th:'Thai',de:'German'} as Record<string,string>)[typeof locale === "string" ? locale : "en"] || 'English';
    const r = await fetch('https://api.openai.com/v1/chat/completions', {method:'POST', headers:{Authorization:`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'}, body:JSON.stringify({model:process.env.OPENAI_MODEL || 'gpt-4o-mini',max_tokens:350,messages:[{role:'system',content:`You are an AI portfolio assistant, not the actual person. Answer in ${language}, using only the supplied public portfolio facts. Never invent experience, results or availability. Decline unrelated requests. Contact: swa.developer.expert@gmail.com. Name: Shwe Win Aung. Projects: ${JSON.stringify(projects)}. Journey: ${JSON.stringify(journey)}`},{role:'user',content:question}]}),signal:AbortSignal.timeout(15000)});
    if(!r.ok) return NextResponse.json({error:'AI temporarily unavailable'},{status:502});
    const data = await r.json() as {choices?: {message?: {content?: unknown}}[]};
    const answer = data?.choices?.[0]?.message?.content;
    return NextResponse.json({answer:typeof answer === 'string' ? answer : ''});
  } catch {return NextResponse.json({error:'AI temporarily unavailable'},{status:502});}
}

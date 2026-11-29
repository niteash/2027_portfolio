'use client';
import {useLanguage} from './LanguageProvider';
const profile='https://www.linkedin.com/in/shwe-win-aung/';
const additionalProjects=[['Jul 2025','Weather Check','MUI · Weather API'],['Aug 2024','E-commerce store','React JS · Tailwind CSS'],['Sep 2023','Foodie Website','HTML · CSS · Bootstrap'],['Jan 2026','Random CSS Color Generator','JavaScript · DOM · CSS'],['Jan 2026','Virtual Piano',''],['Apr–May 2025','AI Trip Planner Project','Team project']];
const entries=[
 {title:'AI tools guide',description:'Shared a 51-page practical guide covering AI tools, developer workflows, RAG, safety and a 30-day learning plan.'},
 {title:'RAG reliability',description:'Shared an explanation of why retrieval quality matters even when source documents are accurate.'},
 {title:'Agentic AI engineering',description:'Discussed agents that plan, use tools, test work and handle errors, with an emphasis on reliable execution.'}
];
export default function CompactActivities(){const {t}=useLanguage();return <div className="compact-activities"><h3>{t('LinkedIn activity')}</h3>{entries.map(e=><article key={e.title}><h4>{t(e.title)}</h4><p>{t(e.description)}</p></article>)}<details className="compact-more"><summary>{t('Additional LinkedIn projects')}</summary>{additionalProjects.map(([date,title,stack])=><article key={title}><small>{date}</small><h4>{title}</h4>{stack&&<p>{stack}</p>}</article>)}</details><a href={profile} target="_blank" rel="noreferrer">{t('View LinkedIn profile ↗')}</a></div>}

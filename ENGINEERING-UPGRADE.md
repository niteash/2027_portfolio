# Engineering upgrade

Original design, pendulum, languages and client avatar support retained. Four new sections and an upgraded floating assistant.

- Cinematic stories use existing local MP4 previews and cover artwork; scroll selects chapters, play is explicit. Existing case studies remain available.
- Architecture diagrams are conceptual explanations based on existing project descriptions, not verified infrastructure inventories.
- GitHub events use the public niteash profile, server cache revalidation and explicit failure/empty states. No fake data.
- Beyond the code uses existing origin and music references; learning text is editable. No new personal photos provided.
- Assistant calls OpenAI server-side when configured; otherwise uses existing local FAQ logic. It is an AI assistant, not the person. The new interface labels are translated into five languages; some architecture details may fall back to English. AI answers request the chosen language.

## Run
Use Node 22.13+; npm ci; npm run dev. Copy .env.example to .env.local and add your own credentials if desired. Never commit secrets. Before publicly enabling AI, add abuse prevention (rate limits, quota, monitoring) at the hosting layer or API route. Do not deploy an unrestricted paid endpoint. The existing dependency lock and source are retained; full build/browser/API tests were not run here.

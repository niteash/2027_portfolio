# Shwe Win Aung | Developer Portfolio

I’m a full-stack developer focused on applied AI, currently pursuing an MCA at the University of Delhi. This portfolio showcases the web and mobile products I’ve built, my open-source work, and selected client projects.

[Portfolio](https://shwewinaung.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/shwe-win-aung/) · [Email](mailto:swa.developer.expert@gmail.com)

## Featured projects

| Project | What I built | Link |
| --- | --- | --- |
| **NayThit** | A Burmese news and audio app with a React Native interface, FastAPI services, and Supabase integration. In development. | [Source code](https://github.com/niteash/Morning-Breif_mobile) |
| **Panthazin** | A responsive, multilingual product catalog for a building-materials supplier in Myanmar. Live client project. | [Visit the site](https://panthazin.net/) |
| **Hsain Agent** | A computer-vision prototype that counts products from shelf photos and flags inventory discrepancies for review. | [Source code](https://github.com/niteash/hsain-agent) |

The site also features KMRL Document AI, AI Trip Planner, AI Food Platform, React E-Commerce, and a Waste Management Platform.

## Open source

I submitted two pull requests and a feature issue to the Data Umbrella Event Board: [event format field](https://github.com/data-umbrella/du-event-board/pull/115), [format-filter issue](https://github.com/data-umbrella/du-event-board/issues/116), and [event list filter](https://github.com/data-umbrella/du-event-board/pull/118).

## Run locally

The site is a standalone [`index.html`](index.html) with inline styles, embedded images, and a downloadable resume. It does not require Next.js, npm, environment variables, or a backend.

Open `index.html` in your browser, or serve it locally:

```bash
git clone https://github.com/niteash/2027_portfolio.git
cd 2027_portfolio
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Deploy on Vercel

Connect the repository and use `main` as the production branch. Under **Settings → Build and Deployment**:

| Setting | Value |
| --- | --- |
| Framework Preset | Other |
| Build Command | Enable Override and leave it blank |
| Install Command | Clear any previous custom command |
| Root Directory | Repository root |
| Output Directory | Repository root (`.`) |

Save the settings and redeploy. If the logs show `NEXT_NO_VERSION`, check for an old Next.js preset or build command instead of adding a `package.json`. See [Vercel’s build configuration guide](https://vercel.com/docs/builds/configure-a-build).

**Search indexing:** The current HTML has a `noindex` meta tag. Remove it before deploying if you want search engines to index the public portfolio.

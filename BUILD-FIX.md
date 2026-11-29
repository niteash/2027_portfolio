# Corrected full portfolio
This archive contains the compact recruiter-focused portfolio, not the older cartoon or engineering showcase versions.
The four files with seven reported JSON typing errors have been corrected. Strict mode remains enabled.

Extract into a new directory rather than merging with an older extraction. From the directory containing package.json run:

    pnpm install
    pnpm exec tsc --noEmit
    pnpm run build
    pnpm run dev

To update an existing Git checkout, copy the contents of this folder (including hidden configuration files) into the checkout, keeping its .git directory and private .env.local file. Review git diff before committing.

Full dependency installation/build could not be run in the packaging environment because npm registry DNS resolution failed. No actual LinkedIn post images were supplied; existing project assets remain intact.

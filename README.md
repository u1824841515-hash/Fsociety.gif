# fsociety in your terminal

A looping, 135-frame ASCII animation made from the supplied GIF. Red, cyan, and white ANSI text recreates the glitch effect in a 64-column by 23-row terminal.

## Run locally

Open a Command Prompt tab in Windows Terminal. In this folder, run:

    node server.mjs

In a second Command Prompt tab, run:

    curl.exe -N -s http://127.0.0.1:8787/fsociety

Press Ctrl+C to stop playback. Add ?once=1 to the end of the URL to play one loop and exit. The local server uses Node.js 22+ and has no package dependencies.

## Share a public curl URL

Put the project files in a GitHub repository and connect that repository to a Cloudflare Worker using Workers Builds. Use the Worker name fsociety-curl, matching wrangler.jsonc, and the deploy command npx wrangler deploy.

    curl.exe -N -s https://fsociety-curl.YOUR-SUBDOMAIN.workers.dev/fsociety

Replace YOUR-SUBDOMAIN with your Cloudflare Workers subdomain.

[Cloudflare GitHub setup](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)

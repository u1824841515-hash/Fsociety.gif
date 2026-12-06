# fsociety in your terminal

A looping, 135-frame animation drawn with uppercase letters.

## Share with friends using Windows CMD

Paste this into an interactive Command Prompt with at least 65 columns and 24 rows. It uses Windows PowerShell to fetch the frame data from GitHub and play it locally. Press Ctrl+C to stop.

    powershell.exe -NoProfile -Command "$f=ConvertFrom-Json ((Invoke-WebRequest -UseBasicParsing 'https://raw.githubusercontent.com/u1824841515-hash/Fsociety.gif/main/letters.json').Content); [Console]::Clear(); while($true){foreach($a in $f){[Console]::SetCursorPosition(0,0); foreach($line in ($a[1] -split '\r?\n')){[Console]::WriteLine($line.PadRight(64))}; Start-Sleep -Milliseconds $a[0]}}"

## Stream the color version locally

Run node server.mjs with Node.js 22+ in one tab. In a separate Command Prompt tab in Windows Terminal, run:

    curl.exe -Ns http://127.0.0.1:8787/fsociety

Press Ctrl+C to stop. Add ?once=1 to the end of the URL to play one loop and exit.

## Host the color stream

Connect this GitHub repository to a Cloudflare Worker using Workers Builds. Use the Worker name fsociety-curl, matching wrangler.jsonc, and the deploy command npx wrangler deploy.

    curl.exe -Ns https://fsociety-curl.YOUR-SUBDOMAIN.workers.dev/fsociety

Replace YOUR-SUBDOMAIN with your Cloudflare Workers subdomain.

[Cloudflare GitHub setup](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)

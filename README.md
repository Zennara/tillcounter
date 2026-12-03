# TillCounter

Cash till counter for Greenville Beverage. A single static page, `site/index.html`, live at
https://till.greenvillebeverage.com.

## Deploy

Needs Node 22 or newer and a logged-in `cf` CLI (`cf auth login`).

```sh
cd deploy
npm install
npx cf deploy
```

This deploys the Worker `tillcounter` with `site/` as static assets and binds the custom domain
`till.greenvillebeverage.com`. The version lives in `VERSION`.

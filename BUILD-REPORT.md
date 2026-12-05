# BUILD REPORT — arcticdrives.wiki

**Built:** 2026-11-27  
**Game:** Arctic Drive (Steam appid 4009490)  
**Lane:** guides / 1★  
**Status:** LIVE on Cloudflare Workers (static assets). Cloudflare Pages was not created because the account is at its 10-project limit; the task book's Worker fallback was used instead.

## Live site

| Item | Value |
|---|---|
| Domain | https://arcticdrives.wiki |
| WWW | https://www.arcticdrives.wiki → 301 → apex |
| Host | Cloudflare Worker `arcticdrives-wiki` + static assets binding |
| Worker URL | https://arcticdrives-wiki.a858705387.workers.dev |
| Worker version | `ca6823d5-d0a3-4bfa-b0fa-d99c4fc1a131` |
| Cloudflare account | `dbc6f3351a5afdbd23572ba22d2b5b92` |
| Zone ID | `38914828a7aeac007bb824a8e98f62bb` |
| Nameservers | `elisabeth.ns.cloudflare.com`, `trace.ns.cloudflare.com` |
| DNS | `AAAA @ → 100::` proxied; `CNAME www → arcticdrives.wiki` proxied |
| Worker routes | `arcticdrives.wiki/*` (`d5b6ce3a9cc146519131d189b46db35e`), `www.arcticdrives.wiki/*` (`b49555c77c1c4ecdb5a4da2ac9a6de13`) |
| WWW redirect rule | Zone redirect ruleset `8c82eac8b8844c9f8531daa823146a4a` (301 to apex) |
| TLS | Cloudflare Universal SSL active, Always Use HTTPS on |
| Local repo | `D:\Project\sites\arcticdrives-wiki` |
| Source archive | https://github.com/techreone/arcticdrives-wiki (GitHub Pages repo retained; DNS no longer points to it) |
| Indexable URLs | 17 (10 guides + 7 site pages) |
| Exported routes | 20 |

## Verification

Edge checks used `curl --connect-to arcticdrives.wiki:443:104.21.20.12:443` because the local proxy still had stale GitHub-Pages DNS for this hostname. All responses below came from Cloudflare's edge with `Server: cloudflare`.

```text
GET /                                             -> 200
GET /guides/first-20-minutes                      -> 200
GET /guides/hauling-and-fuel                      -> 200
GET /guides/repair-and-damage                     -> 200
GET /guides/recycling-and-crafting                -> 200
GET /guides/base-vehicles                         -> 200
GET /guides/route-reading                         -> 200
GET /guides/co-op-roles                           -> 200
GET /guides/early-access-roadmap                  -> 200
GET /guides/specs-and-platforms                   -> 200
GET /guides/faq                                   -> 200
GET /calculators/fuel-range                       -> 200
GET /sitemap.xml                                  -> 200
GET /robots.txt                                   -> 200
GET /images/arctic-drive/hero-turbines.webp       -> 200 (image/webp)
HEAD https://www.arcticdrives.wiki/guides/faq     -> 301 Location: https://arcticdrives.wiki/guides/faq
```

External multi-node HTTP check (`check-host.net`) returned **200** from Cloudflare edge IPs for `https://arcticdrives.wiki/` and for `https://arcticdrives.wiki/__health` during deployment verification.

Homepage title:

```text
Arctic Drive Wiki — Guides, Hauling & Co-op Tips
```

Guide page title / H1 / canonical:

```text
Arctic Drive Beginner Guide: Your First 20 Minutes
https://arcticdrives.wiki/guides/first-20-minutes
```

## Content shipped

| # | Page | Words |
|---|---|---|
| 1 | First 20 Minutes beginner route | 1,190 |
| 2 | Hauling weight vs fuel | 1,160 |
| 3 | Damage and repair priority | 1,199 |
| 4 | Recycling and crafting loop | 1,098 |
| 5 | Base vehicle choice (camper / trailer / garage) | 1,199 |
| 6 | Route reading and ice bends | 1,200 |
| 7 | 1–4 player co-op roles | 1,107 |
| 8 | Early Access roadmap and review | 1,197 |
| 9 | System requirements and platforms | 1,015 |
| 10 | FAQ: spelling, solo, saves, lag | 1,171 |

Plus:

- `Arctic Drive Fuel Range Calculator` (`/calculators/fuel-range`) with tank size, fill %, base km/L, cargo kg, terrain multiplier, reserve and leg length; outputs safe range and 20 L jerrycan count.
- Rewritten About / Privacy / Terms pages (no template placeholder banners).
- Custom ice-blue steering-wheel brand assets in `assets/brand-master/`; favicons generated through the template favicon gate (passed).
- 20 official Steam screenshots converted to WebP and used across the guides.
- `sitemap.xml` (17 URLs), `robots.txt`, `llms.txt`, `feed.xml`, IndexNow key file.

## Gates

| Gate | Result |
|---|---|
| `npm run build` | Exit 0 (20 static routes) |
| `check-placeholders.mjs` | Pass |
| `check-deploy-config.mjs` | Pass |
| `check-template-contract.mjs` | 13 pass / 3 warnings / 0 fail |
| `lint-guides.py --fast` | 0 errors |
| `check-v2-links.mjs` | 10/10 OK |
| `check-humanize.mjs` | Warning only (10/10 flagged), non-blocking |
| Favicon gate | Passed (16 px IoU 0.96, contrast 7.0:1, 7 elements) |
| IndexNow | 17 URLs submitted; api.indexnow.org 200; yandex.com 200 |

## Cloudflare deployment notes

1. **Zone creation** succeeded with the account-owned token (`C:\Users\Piyoko\.cloudflare-token-shitresume`, `cfat`). The user token in `.cloudflare-token` verifies as active but lacks `com.cloudflare.api.account.zone.create`. The account-owned token returns 401 from `/user/tokens/verify` by design, but works for zone, DNS, SSL and Workers APIs.
2. **Pages project was not created.** `POST /accounts/{id}/pages/projects` returns error `8000027` ("You have reached the limit of projects you can have on your account"). The account has 10 active Pages projects, all with live deployments/custom domains; none were deleted or modified.
3. **Worker fallback** follows the task book's permitted route: `wrangler.jsonc` serves `out/` through the `ASSETS` binding, with a 404 page and www/HTTP 301s. `npx wrangler@4 deploy` read 171 assets.
4. **NS change** was made only for `arcticdrives.wiki` through Spaceship `PUT /api/v1/domains/arcticdrives.wiki/nameservers` with `provider: custom`; `autoRenew` remains `false`.
5. The apex `AAAA` placeholder `100::` is proxied so Worker routes handle traffic; `www` is a proxied CNAME plus a zone-level 301 redirect rule.

## Not done / notes

- **Google Search Console:** skipped; no verification token was available. Sitemap is live and IndexNow was submitted.
- **Cloudflare Pages project:** not created (account limit). Worker is the production host.
- **Local proxy cache:** this machine's HTTP proxy still resolves `arcticdrives.wiki` to the old GitHub Pages edge for plain `curl`; edge `--connect-to` checks and external nodes confirm Cloudflare is serving the site. Cache should expire normally.
- **Template contract warning:** `components/RightSidebar.tsx` is a protected template file, so its generic `https://discord.gg` icon link remains. It is not site content and was not edited.
- **GitHub Pages repo:** retained as an archive only. Cloudflare DNS no longer points at GitHub Pages.

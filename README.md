# Miracle Core

**Know your customers, your competitors and your market, from real data. All Miracle plugins use it.**

Miracle Core is a set of 6 skills for your AI agent. With them, your agent:

- 🥊 profiles your competitors as businesses
- 👥 finds your best buyer segments, in the words of your customers
- 🎯 learns why customers buy, switch and leave
- 💬 writes what to say to each segment, with proof
- 📈 measures your market: demand, trend, seasons and regions
- 🎨 saves your brand style: colors, fonts, logo and page blocks (optional)

You confirm each result before other skills use it. Miracle Core works in Claude Code, Codex, Cursor, Gemini CLI and more than 70 other agent tools.

## ✨ Why Miracle Core is different

- **Real customer words.** The skills read the reviews of your business and of your competitors, forum posts and the questions that people search. Each finding has its quotes and sources.
- **Real data, no guesses.** Search volumes, trends and review counts come from DataForSEO. When data is thin, the skill says so. It does not make up a finding.
- **You stay in control.** Each segment, job and message starts as a draft. You confirm or correct it. Other skills use drafts only with a warning.
- **Your customer data stays private.** The agent reads your CRM export or customer list where you keep it. Only counts and shares go into the workspace, never names or email addresses.
- **One base for all channels.** Miracle SEO, and the next Miracle plugins, read the same files for keywords, pages, ads and outreach.
- **No cost surprises.** Before a large batch, the agent shows the cost and waits for your approval.

## 💬 What you can do

| Ask your agent | Skill | What you get |
|---|---|---|
| "Who are my competitors and what do they offer?" | `miracle-core-competitors` | A profile of each competitor: offers, prices, main claims, target buyers, what their customers praise and hate, and their channels. A monthly check of the changes, if you want it. |
| "Who are my best customers?" | `miracle-core-icp` | Your buyer segments with their pains, triggers, objections and exact words. Also the groups that are not buyers. |
| "Why do customers buy from us?" | `miracle-core-jtbd` | The jobs that customers hire you for, the situation that starts the search, and the forces that make them switch or stay. A short questionnaire adds what only you know. |
| "What should we say to each segment?" | `miracle-core-positioning` | The market category, the main message, 3 message pillars, claims with proof, the differences from each competitor and answers to objections. 2 or 3 options to choose from. |
| "How big is my market?" | `miracle-core-market` | Search demand for each segment, the best countries and regions, the trend, the season months and the local competition. |
| "Create a style guide for my brand" | `miracle-core-style` | Optional. Your colors, fonts and logo files from your site or brand files, 14 landing page blocks in your style, and a preview page. No style yet? The agent offers 2 or 3 directions. |

Each skill works alone. They give the best results in the order of the table, because each skill reads the files of the skills before it. The brand style is optional, and you can run it at any time.

## ⚙️ How it works

```
  You ask            The agent works                          You decide
 ─────────────      ───────────────────────────────────      ──────────────
 "Who are my   ──▶  competitors ▶ ICP ▶ jobs              ──▶  confirm or
  customers?"       ▶ positioning ▶ market                     correct each card
                          │
                          ▼
                    .marketing/core/                     ──▶  other Miracle
                                                               plugins use it
```

All skills read and write one folder in your project: `.marketing/`. Miracle Core writes its results to `.marketing/core/` in plain Markdown and CSV files. You own all of it.

When a main item is still a draft, the skills remind you at the start of each run. At the end, they show one line. Say "later" to snooze the reminder for 7 days. You can also turn the reminder off in `.marketing/preferences.md`.

## 🚀 Quick start

1. Install the skills with one command (see [Install](#-install)).
2. Connect DataForSEO with a browser login (see [Connect DataForSEO](#-connect-dataforseo)). No account yet? [Make a DataForSEO account](https://try.dataforseo.com/4jn3oybe1hpb).
3. Open your agent tool in a project folder and write:

> Who are my competitors? My site is example.com

Then:

> Who are my best customers?

The agent asks a few questions about your business, shows the cost, and waits for your approval.

## ✅ The basis of the methods

Each rule of the skills has a basis label:

- `practice`: common marketing practice, for example Jobs to Be Done or a value proposition.
- `miracle`: a Miracle Core choice, for example a threshold or a default.

Reports never show these rules as facts. Facts come only from you, your files, API responses or public pages, with the source and the date.

The sources are in [methods.md](skills/miracle-core-icp/references/_shared/core/methods.md).

## 🌐 Part of the Miracle suite

Miracle Core is the base of the Miracle suite. Each part covers one direction of marketing. All parts share the same `.marketing/` workspace.

| Part | What it adds | Status |
|---|---|---|
| **Miracle Core** | Competitor profiles, ideal customer profile, jobs, positioning, market data and brand style | Available |
| Miracle SEO | Research, audit, content and fixes for organic search | Available |
| [Miracle GEO](https://github.com/DenPav/miracle-geo) | Visibility in AI answers: ChatGPT, Gemini, Perplexity, AI Overviews | Available |
| Miracle Paid Search | Google Ads and Microsoft Ads, with Google Shopping | Planned |
| Miracle Paid Social | Meta and LinkedIn ads, video ad creation | Planned |
| Miracle Social | Social media, LinkedIn posts, creator and influencer work | Planned |
| Miracle Outbound | Cold outreach, email marketing, lead magnets | Planned |
| Miracle RevOps | CRM analysis, funnel and attribution | Planned |
| Miracle Apps | App store optimization for the App Store and Google Play | Planned |

How Miracle SEO uses Miracle Core (Miracle SEO with workspace contract 1.19.0 or later):
- Your confirmed competitor profiles add the competitors that your buyers compare you with.
- The words and situations of your customers become extra keyword ideas. Searches of groups that are not buyers are removed, after you confirm them.
- Drafts use the jobs, the questions and the proven claims of your customers. Search intent stays first.
- New pages use your brand style, if you made it. Miracle SEO offers it one time before the first new page. You can say no. Then it does not ask again.

---

# 🔧 Technical details

## 📋 What you need

1. An AI agent tool, for example Claude Code, Codex, Cursor, Gemini CLI or Antigravity CLI.
2. A DataForSEO account. [Make a DataForSEO account](https://try.dataforseo.com/4jn3oybe1hpb).
3. Node.js, for 2 local scripts. One reads customer files (`miracle-core-icp` with your own files). The other makes the page blocks (`miracle-core-style`).
4. Optional: a CRM export, a customer list or survey answers (CSV or Excel). The skills work without them, but your own data gives better segments.

You do not need to write code, edit configuration files with passwords or keep API keys in files.

## 📦 Install

### All agent tools (recommended)

You need Node.js. Open a terminal and run one command. Replace `<tool>` with `claude-code`, `codex`, `cursor`, `gemini-cli` or `antigravity-cli`:

```bash
npx skills add DenPav/miracle-core -g -y -a <tool>
```

- `-g` installs the skills for all your projects.
- To install one skill only, add `--skill miracle-core-icp`.

### Claude Code plugin

In Claude Code, type:

```
/plugin marketplace add DenPav/miracle-core
/plugin install miracle-core@miracle-core
```

### Other native installs

| Tool | Steps |
|---|---|
| Codex | Run `codex plugin marketplace add DenPav/miracle-core`. Then type `/plugins` in Codex, or open the Plugins tab in the app, and install `miracle-core`. |
| Cursor | Open the plugin settings. Import the GitHub address `https://github.com/DenPav/miracle-core`. |
| Gemini CLI | Run `gemini extensions install https://github.com/DenPav/miracle-core`. |

The manifest files for these tools follow the same format as Miracle SEO. They are not tested in each tool yet.

## 🔌 Connect DataForSEO

The skills use the hosted DataForSEO MCP server with a browser login. You do not paste a password or a key into the chat.

The steps for each agent tool are in [connect DataForSEO](skills/miracle-core-competitors/references/_shared/setup/connect-dataforseo.md). The short form for Claude Code:

```bash
claude mcp add --transport http --scope user dataforseo https://mcp.dataforseo.com/v3/mcp
```

Then type `/mcp` in Claude Code and log in.

## 💰 Cost

You pay DataForSEO for the data. The prices are on the DataForSEO site ([DataForSEO](https://try.dataforseo.com/4jn3oybe1hpb)). They can change, so the skills do not keep a price list.

- The agent reads the current prices when it needs an estimate.
- Before a large batch, the agent shows the estimate and waits for your approval.
- There is no fixed spend limit. If you want a limit, set `spend.ask_above_usd` in `.marketing/preferences.md`.

These steps cost the most:

- the review collection of many competitors
- the local search volume for many cities
- the search results of many questions

Your agent tool also uses tokens of its AI model. The review collection and the page reading run in sub-agents.

## 🧪 Tested on

From 2026-12-15 to 2026-12-17 we ran the skills on live sites. We did not change any site. Each skill had its own rounds:

| Site type | Market |
|---|---|
| B2B HR software | United Kingdom |
| Coffee shop online | Germany |
| Therapy practice | United States |
| Habit app with store reviews | Global |
| Recipe publisher | Spain |
| Cycling studios with several locations | France |
| Small handmade soap shop | United States |
| Card shop online | Netherlands |
| Synthetic customer files: CRM export, Excel list, survey | — |

We also tested how Miracle SEO reads the Core files, on 3 of these sites.

On 2026-12-17 and 2026-12-18 we ran all 5 skills in order on 8 more live sites, each from an empty project:

| Site type | Market |
|---|---|
| Furniture brand on Shopify | United States |
| HR and shift-planning software | Germany |
| Dental group with 6 studios | United Kingdom |
| Plant care app with store reviews | United States |
| Consumer-rights publisher with ads and affiliate links | Spain |
| Home-fragrance brand on WooCommerce, also sold in drugstores | Poland |
| New small craft shop and gallery with few reviews | Ireland |
| Large email and CRM platform in 6 languages | France and Germany |

The tests found problems. Examples: a trend label from a short peak, and an audience tool that is not available in all countries. Also review sites that are important in one market only. We fixed them in this version. The changes are in [CHANGELOG.md](CHANGELOG.md). After the fixes, a short retest on 3 of these sites had no failed check. Check each card before you confirm it.

## 🛡️ Safety

- **You confirm each result.** Other skills use draft items only with a warning.
- **No personal data in files.** Customer files stay where you keep them. The skills write only counts, shares and quotes without names. This also applies to the names of people who wrote public reviews.
- **No secrets in files.** You log in to DataForSEO in your agent tool. The skills never ask for passwords or keys in the chat.
- **No made-up numbers.** The numbers come from API responses or from you. Each value has its source and date.
- **No fake testimonials.** A customer quote never becomes a testimonial without your approval.
- **Read only.** The skills read public pages. They do not send forms or messages.

## ⚠️ Limits

- Search volumes are monthly averages from Google Ads data. Small niches and B2B segments often have little search data. The skills then use reviews, forums and your answers.
- The audience size step is optional. It is not available in all countries.
- Review data depends on the platforms that DataForSEO supports. For other platforms, the skills read up to 20 review texts from the public page. Some platforms block this.
- The monthly competitor check needs an agent tool with scheduled tasks.

## 🤝 For contributors

Read [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 License

MIT. See [LICENSE](LICENSE).

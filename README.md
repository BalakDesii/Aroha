<div align="center">

# Aroha · आरोह

**Your personal growth workspace, inside Telegram.**

Track habits. Build consistency. Make space for what matters.

[**Open Aroha**](https://t.me/GrowthLogBot?startapp) · [Telegram bot](https://t.me/GrowthLogBot) · [Website](https://balakdesii.github.io/Aroha/)

</div>

---

## Everything in one workspace

| Area | What you can do |
| --- | --- |
| Today | Check in, track daily goals and review your routine. |
| Plan | Schedule tasks and private reminders. |
| Practice | Use a focus timer, chant counter and guided breathing. |
| Analytics | Explore activity charts, dated history and challenge standings. |
| Personal space | Write journal entries and manage your preferences. |

Your activities stay connected to the Telegram bot. You can check in using the app or existing bot commands without maintaining two separate trackers.

## Get started

1. [Open the Mini App](https://t.me/GrowthLogBot?startapp) in Telegram.
2. Create a habit and set an optional goal.
3. Use **Quick check-in** to log your progress.

**Add to Home Screen:** on supported Telegram clients, open Aroha, tap the three-dot menu at the top right and choose **Add to Home Screen**. Launch directly from your device next time.

Prefer chat? Use `/settask`, `/todo`, `/checkin`, `/ci`, `/reminders` or `/app` in [@GrowthLogBot](https://t.me/GrowthLogBot).

## Repository

This repository contains the web frontend. The Telegram bot backend and its activity records are managed separately on Telebot Creator.

| Path | Purpose |
| --- | --- |
| [`app/`](app/) | Production Mini App, served through GitHub Pages. |
| [`lab/`](lab/) | Separate development workspace for testing changes before release. |
| [`index.html`](index.html) | Public introduction and launch page. |

The frontend uses HTML, CSS, JavaScript and lightweight SVG visualizations. Production access requires a verified Telegram session; opening a browser page alone does not grant access to personal records.

### Development notes

- Keep production and development assets separate.
- Test changes in the development workspace before publishing to `app/`.
- Preserve the production URL and authentication flow.
- Never commit bot tokens, session credentials or personal user records.

## Feedback

Report frontend issues through [GitHub Issues](https://github.com/BalakDesii/Aroha/issues) or contact Aroha through Telegram. Do not include private activity records or authentication details in public reports.

---

<div align="center">

Small steps, real progress. 🌱

</div>

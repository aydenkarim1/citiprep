# Citi interview prep

A private, static study page for the Citi Services Summer Analyst first round.

1. **CV pass.** Every line Karim could pick at, riskiest first. Each card shows the line as written, why it's risky, the true version to say, the likely follow ups with answers, and boxes for facts only you know. Mark each one Solid or Fix (keys: J and K to move, 1 solid, 2 fix).
2. **Questions.** Sixteen questions. Each shows what he's testing, the research and interview intel to tailor it with, your evidence and what to avoid. Write what you want to get across, press **Copy for Claude**, paste it in the chat, and we tailor it together. Paste the tailored answers back with **Paste from Claude** (blocks that start with `@@q1`, `@@a1` and so on). Then **Practise final answers**: say it out loud against the timer, reveal, and rate yourself. Misses come back sooner.
3. **Ask Karim.** Eight candidate questions. Rate each on three tests, reword it, pick three.

Everything is saved in the browser only (localStorage key `citi-prep-v2`). Use Back up and Restore to move between devices.

## Run it

Open `index.html` in a browser. No build step.

## Deploy

Push to a **private** GitHub repo and import it in Vercel as a static site (no framework, no build command). `vercel.json` sends a noindex header. Keep the link private: the page has candid notes on stretched CV lines.

// Build and deploy to Cloudflare Pages using the private .env.cloudflare file.
// Usage: npm run deploy
import { readFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";

if (!existsSync(".env.cloudflare")) {
  console.error("Missing .env.cloudflare. Create it with your Cloudflare account ID and API token.");
  process.exit(1);
}
const env = {};
for (const line of readFileSync(".env.cloudflare", "utf8").split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
  if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
for (const k of ["CLOUDFLARE_ACCOUNT_ID", "CLOUDFLARE_API_TOKEN", "CLOUDFLARE_PROJECT_NAME"]) {
  if (!env[k]) {
    console.error(`${k} is empty in .env.cloudflare.`);
    process.exit(1);
  }
}
const project = env.CLOUDFLARE_PROJECT_NAME;
const run = (cmd, extra = {}) =>
  execSync(cmd, { stdio: "inherit", env: { ...process.env, ...env, ...extra } });

// The site URL feeds the sitemap, canonical link and social previews.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || `https://${project}.pages.dev`;
console.log(`\n> Building for ${siteUrl}\n`);
if (!process.argv.includes("--skip-build")) run("npx next build", { NEXT_PUBLIC_SITE_URL: siteUrl });

// Create the Pages project on first deploy, via the API. (`wrangler pages project create`
// in some versions starts an interactive auto-configure step and hangs.)
const api = `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}/pages/projects`;
const headers = { Authorization: `Bearer ${env.CLOUDFLARE_API_TOKEN}`, "Content-Type": "application/json" };
const existing = await fetch(`${api}/${project}`, { headers });
if (existing.status === 404) {
  const res = await fetch(api, {
    method: "POST",
    headers,
    body: JSON.stringify({ name: project, production_branch: "main" }),
  });
  const body = await res.json();
  if (!body.success) {
    console.error("Could not create the Pages project:", JSON.stringify(body.errors));
    process.exit(1);
  }
  console.log(`> Created Pages project "${project}"`);
} else if (!existing.ok) {
  const body = await existing.json().catch(() => ({}));
  console.error(`Cloudflare API error (${existing.status}):`, JSON.stringify(body.errors || body));
  process.exit(1);
}

const branch = process.argv.slice(2).find((a) => !a.startsWith("--")) || "main";
console.log(`\n> Deploying to "${project}" (branch: ${branch})\n`);
run(`node node_modules/wrangler/bin/wrangler.js pages deploy out --project-name ${project} --branch ${branch} --commit-dirty=true`);

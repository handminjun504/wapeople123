/**
 * wapeople.kr is served by the v2 project, which reads news-data.js / news/*.html from this repo
 * only at build time. After a production build here (e.g. /admin published a post), ask v2 to rebuild.
 *
 * Env (Vercel, production only):
 *   V2_DEPLOY_HOOK_URL  v2 project deploy hook. Never log it.
 * A failure here must not fail the v1 build; it is reported so the missing v2 rebuild is visible.
 */
const REQUEST_TIMEOUT_MS = 15000;
const ATTEMPTS = 3;

const log = message => console.log(`[v2-deploy] ${message}`);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function trigger(url) {
  for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(url, { method: 'POST', signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
      if (response.ok) {
        const body = await response.json().catch(() => ({}));
        log(`requested v2 rebuild (job ${body.job?.id ?? 'unknown'})`);
        return true;
      }
      log(`attempt ${attempt}/${ATTEMPTS} failed: HTTP ${response.status}`);
    } catch (error) {
      log(`attempt ${attempt}/${ATTEMPTS} failed: ${error.name}: ${error.message}`);
    }
    if (attempt < ATTEMPTS) await sleep(attempt * 2000);
  }
  return false;
}

async function main() {
  if (process.env.VERCEL_ENV !== 'production') {
    log(`skipped (VERCEL_ENV=${process.env.VERCEL_ENV ?? 'unset'})`);
    return;
  }
  const url = process.env.V2_DEPLOY_HOOK_URL;
  if (!url || !url.startsWith('https://api.vercel.com/')) {
    log('WARNING: V2_DEPLOY_HOOK_URL missing or invalid — wapeople.kr news will not update until v2 is redeployed');
    return;
  }
  if (!(await trigger(url))) {
    log('WARNING: could not trigger v2 rebuild — redeploy wapeople-v2 manually so new news posts appear');
  }
}

main().catch(error => log(`WARNING: unexpected error: ${error.stack || error}`));

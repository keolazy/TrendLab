const HOOKS = [
  { id: 'contrarian-claim', label: 'Contrarian claim', count: 35, note: 'Challenges a common belief or frames new evidence as a reversal.' },
  { id: 'problem-promise', label: 'Problem / promise', count: 25, note: 'Names a pain, then promises a useful fix.' },
  { id: 'demo-first', label: 'Demo first', count: 20, note: 'Opens on the result and shows it working before explaining.' },
  { id: 'list-tease', label: 'List tease', count: 17, note: 'Promises a number of steps or items and teases the payoff.' },
  { id: 'data-shock', label: 'Data shock', count: 15, note: 'Leads with a surprising number or quantified claim.' },
  { id: 'story-frame', label: 'Story frame', count: 6, note: 'Sets up a moment, change, or turning point.' },
  { id: 'identity-call', label: 'Identity call', count: 2, note: 'Names a specific group and speaks to its shared situation.' },
  { id: 'other', label: 'Other', count: 1, note: 'A hook that does not fit the current labels.' },
];

// Screenshot-derived facts are kept separate from future API data. No video files
// or complete transcripts were included in the reference screenshots.
const REFERENCE_REELS = [
  {
    id: 'fable-pricing', account: '@noevarner.ai', title: 'Fable 5 pricing shift pushes automations back to n8n',
    views: 22597, likes: 946, comments: 82, score: 9, hook: 'contrarian-claim',
    hookText: "New Fable 5 pricing model proves that AI's about to get a lot more expensive, and this is why.",
    excerpt: 'Beat 1: the mechanic — 50% of limits, then metered API charges…',
    excerptType: 'Visible hook and first beat excerpt', captureDate: '2026-07-03',
    source: 'User-provided dashboard screenshot', confidence: 'Visible in screenshot', tone: 'orange',
    toolMentions: ['Fable 5', 'n8n'], toolsSummary: null,
    interpretation: 'A pricing change is framed as a reason to revisit an existing automation setup. The actual product implications still need source verification.',
    idea: 'Try the changed pricing model against one automation in a real Keolgen project. Show the before and after workflow, then share what actually changed.'
  },
  {
    id: 'forward-deployed-engineer', account: '@angus.sewell', title: 'Forward-deployed engineer is the non-technical AI job',
    views: 410033, likes: 23647, comments: 3829, score: 8, hook: 'contrarian-claim',
    hookText: "You got—you got lied to, bro. Hottest job in AI right now, pays $200,000 plus and it's mostly like talking to Claude. Look up the word ‘forward-deployed engineer.’",
    excerpt: 'Opening transcript excerpt shown in the reference card. Full transcript unavailable.',
    excerptType: 'Visible opening excerpt', captureDate: '2026-07-03',
    source: 'User-provided dashboard screenshot', confidence: 'Visible in screenshot', tone: 'blue',
    toolMentions: ['Claude'], toolsSummary: null,
    interpretation: 'A job title is reframed as more accessible than its name suggests, then explained through a concrete example. The salary statement is the creator’s claim and is not verified here.',
    idea: 'Build one small feature by talking through the problem and acceptance criteria with an AI coding assistant. Show the handoff and working result, then explain the parts that still needed a builder.'
  },
  {
    id: 'claude-design-systems', account: '@jens.heitmann', title: 'Three design systems for Claude Code',
    views: 705140, likes: 43284, comments: 495, score: null, hook: 'list-tease',
    hookText: "You probably haven't unlocked the full design power of Claude Code… Here are three design systems…",
    excerpt: 'Partial opening excerpt visible in screenshot; ellipsis indicates omitted words.',
    excerptType: 'Partial title and opening excerpt', captureDate: '2026-07-03',
    source: 'User-provided dashboard screenshot', confidence: 'Title visible; hook label inferred from title', tone: 'green',
    toolMentions: ['Claude Code'], toolsSummary: null,
    interpretation: 'The title offers a concrete number and an outcome. “List tease” is an inference from the title, because the original hook badge is not visible in the screenshot.',
    idea: 'Try one design system in a project you are already building. Record the starting UI, the change, and where the system helped or got in the way.'
  }
];

const REFERENCE_SUMMARY = { reelCount: 121, accounts: 13, totalViews: 7064826, topAccount: '@nateherkai', topAccountViews: 2579408, captureDate: '2026-07-03' };
const REFERENCE_CREATORS = [
  { account: '@nateherkai', value: 2579408, unit: 'views', sourceLabel: 'Top account metric', captureDate: '2026-07-03' },
  { account: '@tenfoldmarc', value: 792354, sourceLabel: 'All-time leaderboard value', captureDate: '2026-07-03' },
  { account: '@angus.sewell', value: 613727, sourceLabel: 'All-time leaderboard value', captureDate: '2026-07-03' },
  { account: '@jasoncooperson', value: 254535, sourceLabel: 'All-time leaderboard value', captureDate: '2026-07-03' },
  { account: '@fifbuilds', value: 183370, sourceLabel: 'All-time leaderboard value', captureDate: '2026-07-03' },
  { account: '@chase.h.ai', value: 179913, sourceLabel: 'All-time leaderboard value', captureDate: '2026-07-03' },
  { account: '@cooper.simson', value: 92219, sourceLabel: 'All-time leaderboard value', captureDate: '2026-07-03' },
  { account: '@bashi_fuirkashi', value: 81400, sourceLabel: 'All-time leaderboard value', captureDate: '2026-07-03' },
  { account: '@noevarner.ai', value: 72712, sourceLabel: 'All-time leaderboard value', captureDate: '2026-07-03' },
  { account: '@softgirlnocode', value: 52545, sourceLabel: 'All-time leaderboard value', captureDate: '2026-07-03' },
  { account: '@thomas.lentine', value: 26666, sourceLabel: 'All-time leaderboard value', captureDate: '2026-07-03' },
  { account: '@jens.heitmann', value: null, sourceLabel: 'Visible on post card; leaderboard value not shown', captureDate: '2026-07-03' },
];
const EXTRA_SCRAPE_CREATORS = [
  { account: '@cindie.zhu', url: 'https://www.instagram.com/cindie.zhu/', note: 'User-added scrape source' },
  { account: '@bennett.spooner', url: 'https://www.instagram.com/bennett.spooner/', note: 'Highlighted for faceless animated slideshow formats' },
];
const PILOT_CREATORS = ['@angus.sewell', '@fifbuilds', '@cooper.simson', '@jasoncooperson', '@cindie.zhu', '@bennett.spooner'];
const MAX_PILOT_CREATORS = 6;
const STORAGE_KEY = 'keolgen-signal-desk-import-v1';
const CREATOR_STORAGE_KEY = 'trendlab-creators-v1';
const BUILD_NOTES_STORAGE_KEY = 'trendlab-build-notes-v1';
const REPO_SNAPSHOTS_STORAGE_KEY = 'trendlab-repo-snapshots-v1';
const APIFY_DATASET_STORAGE_KEY = 'trendlab-apify-dataset-v1';
const DATASET_SOURCE_STORAGE_KEY = 'trendlab-active-dataset-v1';
const REPO_CACHE_PREFIX = 'trendlab-repo-cache-v1:';
const REPO_CACHE_TTL = 30 * 60 * 1000;
const APIFY_CACHE_TTL = 30 * 60 * 1000;
let customDataset = null;
let apifyDataset = null;
let activeDatasetSource = 'reference';
let apifyPolling = false;
let localCreators = [];
let buildNotes = [];
let currentHookFilter = 'all';
let searchQuery = '';
let currentView = 'overview';
let toastTimer;

const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const activeApifyDataset = () => activeDatasetSource === 'apify' ? apifyDataset : null;
const activeCustomDataset = () => activeDatasetSource === 'imported' ? customDataset : null;
const reels = () => activeApifyDataset()?.reels || activeCustomDataset()?.reels || REFERENCE_REELS;
const hooks = () => activeApifyDataset()?.hooks || activeCustomDataset()?.hooks || HOOKS;
const summary = () => activeApifyDataset()?.summary || activeCustomDataset()?.summary || REFERENCE_SUMMARY;
const number = (value) => value == null || value === '' || !Number.isFinite(Number(value)) ? 'Not collected' : Number(value).toLocaleString('en-US');
const localDate = (value) => {
  if (value == null || value === '') return 'Date unavailable';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};
const validDateOnly = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value || '') && !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
function readLocalArray(key) {
  try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function saveLocalArray(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { showToast('Could not save locally. Check this browser’s available storage.'); return false; }
}
function reelIdentity(post) {
  const urls = [post?.sourceUrl, post?.source, post?.videoUrl].filter(Boolean);
  for (const value of urls) {
    const match = String(value).match(/instagram\.com\/(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/i);
    if (match) return `instagram:${match[1]}`;
  }
  const id = String(post?.id || '').trim();
  if (id) return `id:${id.replace(/^(apify-[A-Za-z0-9_-]+)-\d+$/, '$1')}`;
  return `fallback:${String(post?.account || '').toLowerCase()}|${String(post?.postedAt || '')}`;
}
function mergeReelRecords(existing, incoming) {
  const merged = { ...existing, ...incoming, id: existing.id || incoming.id };
  for (const field of ['views', 'likes', 'comments']) {
    if (incoming[field] == null) merged[field] = existing[field] ?? null;
  }
  for (const field of ['score', 'hook', 'hookText', 'transcript', 'transcriptLanguage', 'transcriptDurationSeconds', 'transcriptSegments', 'transcribedAt', 'transcriptionVersion', 'transcriptionProvider', 'transcriptAlignment', 'perplexityResearch', 'researchTopicSummary', 'toolMentions', 'toolsSummary', 'idea', 'confidence']) {
    if (existing[field] != null && existing[field] !== '' && !(Array.isArray(existing[field]) && existing[field].length === 0)) merged[field] = existing[field];
  }
  if (incoming.screenScore == null && existing.screenScore != null) {
    for (const field of ['screenScore', 'screenScoreMethod', 'screenScoreBasis', 'screenScoreCohort', 'screenScoredAt']) merged[field] = existing[field];
  }
  if (existing.transcriptAlignment?.verified !== true && incoming.transcriptAlignment != null) merged.transcriptAlignment = incoming.transcriptAlignment;
  merged.videoUrl = incoming.videoUrl || existing.videoUrl || '';
  merged.sourceUrl = incoming.sourceUrl || existing.sourceUrl || '';
  merged.firstCollectedAt = existing.firstCollectedAt || incoming.firstCollectedAt || null;
  merged.lastCollectedAt = incoming.lastCollectedAt || existing.lastCollectedAt || null;
  return merged;
}
function uniqueReelRecords(records) {
  const positions = new Map();
  const unique = [];
  for (const record of records) {
    const key = reelIdentity(record);
    if (positions.has(key)) {
      const index = positions.get(key);
      unique[index] = mergeReelRecords(unique[index], record);
    } else {
      positions.set(key, unique.length);
      unique.push(record);
    }
  }
  return unique;
}
function summarizeReelLibrary(records, base = {}) {
  const knownViews = records.filter((post) => post.views != null);
  const accountViews = new Map();
  knownViews.forEach((post) => accountViews.set(post.account, (accountViews.get(post.account) || 0) + Number(post.views)));
  const leader = [...accountViews.entries()].sort((a, b) => b[1] - a[1])[0];
  return {
    ...base,
    reelCount: records.length,
    accounts: new Set(records.map((post) => post.account)).size,
    totalViews: knownViews.length ? knownViews.reduce((sum, post) => sum + Number(post.views), 0) : null,
    knownViewCount: knownViews.length,
    topAccount: leader?.[0] || 'Not collected',
    topAccountViews: leader?.[1] ?? null,
    captureDate: base.captureDate || records.map((post) => post.captureDate).filter(Boolean).sort().at(-1) || null,
  };
}
function gateScore(post) {
  if (post?.screenScore != null && Number.isFinite(Number(post.screenScore))) return Number(post.screenScore);
  return null;
}
function percentileRank(value, values) {
  const below = values.filter((candidate) => candidate < value).length;
  const tied = values.filter((candidate) => candidate === value).length;
  return values.length < 2 ? null : (below + (tied - 1) / 2) / (values.length - 1);
}
const SCREEN_SCORE_METHOD_VERSION = 'within-creator-pull-v2';
function scoreCreatorSamples(records, { cohortId = 'local-sample', scoredAt = new Date().toISOString(), refresh = false } = {}) {
  const output = records.map((post) => ({ ...post }));
  const groups = new Map();
  output.forEach((post, index) => {
    const key = String(post.account || 'unknown').toLowerCase();
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push({ post, index });
  });
  const scoreTime = Date.parse(scoredAt) || Date.now();
  for (const [account, entries] of groups) {
    const eligible = entries.filter(({ post }) => {
      const postedTime = Date.parse(post.postedAt);
      return post.views != null && Number.isFinite(Number(post.views)) && post.postedAt && Number.isFinite(postedTime) && postedTime <= scoreTime + 5 * 60_000;
    });
    if (!refresh && entries.every(({ post }) => post.screenScore != null && String(post.screenScoreMethod || '').startsWith(SCREEN_SCORE_METHOD_VERSION))) continue;
    const engagementComplete = eligible.length >= 2 && eligible.every(({ post }) => post.views > 0 && post.likes != null && post.comments != null);
    const viewRates = eligible.map(({ post }) => {
      const ageDays = Math.max(1 / 24, (scoreTime - Date.parse(post.postedAt)) / 86_400_000);
      return Number(post.views) / ageDays;
    });
    const engagementRates = engagementComplete ? eligible.map(({ post }) => (Number(post.likes) + Number(post.comments)) / Number(post.views)) : [];
    const method = engagementComplete ? `${SCREEN_SCORE_METHOD_VERSION} · views/day 70%, interactions/view 30%` : `${SCREEN_SCORE_METHOD_VERSION} · views/day only; engagement metrics incomplete`;
    const reason = eligible.length < 2 ? 'Need at least two posts from this creator with a source post date and view count in the same sample.' : '';
    for (const { post, index } of entries) {
      const metricIndex = eligible.findIndex((entry) => entry.post === post);
      if (eligible.length < 2 || metricIndex < 0) {
        if (refresh || post.screenScore == null || !String(post.screenScoreMethod || '').startsWith(SCREEN_SCORE_METHOD_VERSION)) {
          output[index].screenScore = null;
          output[index].screenScoreMethod = method;
          output[index].screenScoreBasis = reason || 'This post is missing a usable post date or view count, or its post date is in the future.';
          output[index].screenScoreCohort = cohortId;
          output[index].screenScoredAt = scoredAt;
        }
        continue;
      }
      const viewsPercentile = percentileRank(viewRates[metricIndex], viewRates);
      const engagementPercentile = engagementComplete ? percentileRank(engagementRates[metricIndex], engagementRates) : null;
      const relative = engagementPercentile == null ? viewsPercentile : viewsPercentile * 0.7 + engagementPercentile * 0.3;
      output[index].screenScore = Math.round(relative * 10);
      output[index].screenScoreMethod = method;
      output[index].screenScoreBasis = `Compared with ${eligible.length} recent posts from ${post.account}; small sample, not a viral prediction or cross-creator ranking.`;
      output[index].screenScoreCohort = cohortId;
      output[index].screenScoredAt = scoredAt;
    }
  }
  return output;
}
function mergeApifyDatasets(previous, incoming) {
  const records = uniqueReelRecords(previous?.reels || []);
  const positions = new Map(records.map((post, index) => [reelIdentity(post), index]));
  let added = 0;
  let updated = 0;
  for (const post of incoming.reels) {
    const key = reelIdentity(post);
    if (positions.has(key)) {
      const index = positions.get(key);
      records[index] = mergeReelRecords(records[index], post);
      updated++;
    } else {
      positions.set(key, records.length);
      records.push(post);
      added++;
    }
  }
  const previousRuns = [...(previous?.runHistory || []), previous?.run].filter((run) => run?.id && run?.finishedAt);
  const runHistory = [...previousRuns, {
    id: incoming.run.id, finishedAt: incoming.run.finishedAt, requestKey: incoming.run.requestKey,
    usageTotalUsd: incoming.run.usageTotalUsd, handles: incoming.run.handles,
    resultsPerAccount: incoming.run.resultsPerAccount, newerThanDays: incoming.run.newerThanDays,
  }].filter((run) => run.id && run.finishedAt).reduce((unique, run) => {
    const index = unique.findIndex((item) => item.id === run.id);
    if (index >= 0) unique[index] = run;
    else unique.push(run);
    return unique;
  }, []).slice(-24);
  return {
    ...incoming,
    source: 'Apify Instagram Scraper · local deduplicated library',
    reels: records,
    summary: {
      ...summarizeReelLibrary(records, incoming.summary),
      scope: 'Deduplicated local library; latest observed metrics per Reel',
    },
    run: { ...incoming.run, newRecords: added, updatedRecords: updated, libraryRecords: records.length },
    runHistory,
  };
}
function updateApifySpendCard() {
  const run = apifyDataset?.run;
  if (!run?.finishedAt) return;
  const cost = run.usageTotalUsd == null ? 'cost unreported' : `US$${Number(run.usageTotalUsd).toFixed(4)}`;
  const excluded = (run.excludedOutsideWindow || 0) + (run.excludedWithoutDate || 0);
  document.querySelector('.cost-card strong').textContent = `Last pull · ${cost}`;
  document.querySelector('.cost-card p').textContent = `${apifyDataset.reels.length} unique posts in local library${excluded ? ` · ${excluded} excluded by date` : ''}. Apify only; Whisper is local.`;
}
function loadLocalWorkspace() {
  localCreators = readLocalArray(CREATOR_STORAGE_KEY).filter((item) => item && typeof item.handle === 'string' && typeof item.platform === 'string');
  buildNotes = readLocalArray(BUILD_NOTES_STORAGE_KEY).filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string');
  try {
    const saved = localStorage.getItem(APIFY_DATASET_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed.reels) && parsed.summary?.captureDate) {
        const uniqueReels = uniqueReelRecords(parsed.reels);
        const scoredReels = scoreCreatorSamples(uniqueReels, { cohortId: parsed.run?.id || 'saved-apify-sample', scoredAt: parsed.run?.finishedAt || `${parsed.summary.captureDate}T23:59:59Z` });
        apifyDataset = { ...parsed, reels: scoredReels, summary: summarizeReelLibrary(scoredReels, parsed.summary) };
        if (JSON.stringify(scoredReels) !== JSON.stringify(parsed.reels)) localStorage.setItem(APIFY_DATASET_STORAGE_KEY, JSON.stringify(apifyDataset));
      }
    }
  } catch { localStorage.removeItem(APIFY_DATASET_STORAGE_KEY); }
  const storedSource = localStorage.getItem(DATASET_SOURCE_STORAGE_KEY);
  activeDatasetSource = ['reference', 'imported', 'apify'].includes(storedSource) ? storedSource : apifyDataset ? 'apify' : customDataset ? 'imported' : 'reference';
  if (activeDatasetSource === 'apify' && !apifyDataset) activeDatasetSource = customDataset ? 'imported' : 'reference';
  if (activeDatasetSource === 'imported' && !customDataset) activeDatasetSource = apifyDataset ? 'apify' : 'reference';
}

function renderFreshness() {
  const date = new Date(`${summary().captureDate}T00:00:00Z`);
  const days = Math.max(0, Math.floor((Date.now() - date.getTime()) / 86400000));
  const label = activeApifyDataset() ? `Apify collection · ${days}d old` : activeCustomDataset() ? `Imported data · ${days}d old` : `Reference data · ${days}d old`;
  document.querySelector('#freshness-label').textContent = label;
  document.querySelector('#freshness-label').parentElement.title = `Last observed ${summary().captureDate} · ${days} days old · source: ${activeApifyDataset()?.source || activeCustomDataset()?.source || 'user-provided screenshots'}`;
}

function renderOverview() {
  const info = summary();
  document.querySelector('#stat-reels').textContent = number(info.reelCount);
  document.querySelector('#stat-views').textContent = number(info.totalViews);
  document.querySelector('.account-name').textContent = info.topAccount || 'Unavailable';
  const usingApify = Boolean(activeApifyDataset());
  document.querySelector('.stat-card.top-account-card .stat-bottom span').textContent = `${number(info.topAccountViews)} views in ${usingApify ? 'this collection' : 'source'}`;
  document.querySelector('#stat-reels').closest('.stat-card').querySelector('.stat-top span').textContent = usingApify ? 'UNIQUE REELS IN LIBRARY' : 'REELS IN SNAPSHOT';
  document.querySelector('#stat-views').closest('.stat-card').querySelector('.stat-top span').textContent = usingApify ? 'KNOWN VIEWS IN LIBRARY' : 'COMBINED VIEWS';
  document.querySelector('#stat-views').closest('.stat-card').querySelector('.stat-bottom span').textContent = usingApify ? `${info.knownViewCount} of ${info.reelCount} have a view count` : 'As displayed in reference';
  document.querySelector('.stat-card.top-account-card .stat-top span').textContent = usingApify ? 'LEADING ACCOUNT · LIBRARY' : 'TOP ACCOUNT';
  document.querySelector('#reel-count-nav').textContent = number(info.reelCount);
  const sortedHooks = [...hooks()].sort((a, b) => b.count - a.count);
  const maxHook = Math.max(1, ...sortedHooks.map((h) => Number(h.count) || 0));
  document.querySelector('#hook-list').innerHTML = sortedHooks.length ? sortedHooks.map((hook) => `
    <div class="hook-row" title="${esc(hook.note || '')}">
      <span class="hook-name">${esc(hook.label)}</span>
      <span class="hook-track"><span class="hook-fill" style="width:${Math.max(3, (hook.count / maxHook) * 100)}%"></span></span>
      <span class="hook-value">${number(hook.count)}</span>
    </div>`).join('') : '<div class="empty-filter">No hook labels assigned in this collection yet.</div>';
  const mostViewed = [...reels()].sort((a, b) => (b.views ?? -1) - (a.views ?? -1)).slice(0, 3);
  document.querySelector('#featured-posts').innerHTML = mostViewed.map((post) => `
    <div class="featured-post" data-post-id="${esc(post.id)}" tabindex="0" role="button" aria-label="Open ${esc(post.title)}">
      <span class="mini-poster ${toneClass(post)}">▷</span>
      <span><span class="featured-title">${esc(post.title)}</span><span class="featured-meta">${esc(post.account)} · ${hookLabel(post.hook)}</span></span>
      <span class="featured-views">${number(post.views)}<small>views</small></span>
    </div>`).join('');
  document.querySelectorAll('.featured-post').forEach((el) => {
    el.addEventListener('click', () => openPost(el.dataset.postId));
    el.addEventListener('keydown', (event) => { if (event.key === 'Enter') openPost(el.dataset.postId); });
  });
  const leadHook = sortedHooks[0];
  document.querySelector('.hook-lead').textContent = leadHook?.count ? leadHook.label : usingApify ? 'Not tagged yet' : leadHook?.label || 'Unavailable';
  const hookCountText = document.querySelector('.stat-card:has(.hook-lead) .stat-bottom span');
  if (hookCountText && leadHook) hookCountText.textContent = `${number(leadHook.count)} posts in source`;
  renderFreshness();
  renderHooksSelect();
}

function toneClass(post) { return post.tone === 'orange' ? 'orange-poster' : post.tone === 'green' ? 'green-poster' : ''; }
function posterClass(post) { return post.tone === 'orange' ? 'poster-orange' : post.tone === 'green' ? 'poster-green' : ''; }
function hookLabel(id) { return hooks().find((item) => item.id === id)?.label || id || 'Unclassified'; }

function renderHooksSelect() {
  const select = document.querySelector('#hook-filter');
  const current = select.value;
  select.innerHTML = '<option value="all">All hook styles</option>' + hooks().map((hook) => `<option value="${esc(hook.id)}">${esc(hook.label)}</option>`).join('');
  select.value = hooks().some((hook) => hook.id === current) ? current : 'all';
}

function renderCreators(query = '') {
  const normalized = query.trim().toLowerCase();
  const list = document.querySelector('#creator-list');
  const reference = REFERENCE_CREATORS.map((creator) => ({ ...creator, isLocal: false }));
  const saved = localCreators.map((creator) => ({
    account: creator.handle,
    value: null,
    sourceLabel: `${creator.platform} · saved locally · not collected`,
    captureDate: creator.addedAt,
    unit: '',
    isLocal: true,
    url: creator.url,
    platform: creator.platform,
  }));
  const addedSources = EXTRA_SCRAPE_CREATORS.map((creator) => ({
    account: creator.account, value: null, sourceLabel: `${creator.note} · not collected`,
    captureDate: null, unit: '', isLocal: false, isConfiguredSource: true, url: creator.url,
  }));
  const matches = [...reference, ...addedSources, ...saved].filter((creator) => creator.account.toLowerCase().includes(normalized));
  document.querySelector('#local-creator-count').textContent = number(localCreators.length);
  if (!matches.length) {
    list.innerHTML = '<div class="empty-filter">No creator matches this search. Try another handle or add a source to your local watchlist.</div>';
    return;
  }
  list.innerHTML = `<div class="creator-row creator-row-header"><span>ACCOUNT</span><span>REFERENCE VALUE</span><span>LAST OBSERVED</span><span></span></div>` + matches.map((creator) => `
    <button class="creator-row ${creator.isLocal ? 'local-creator-row' : ''}" data-account="${esc(creator.account)}" data-local="${creator.isLocal ? 'true' : 'false'}" title="${esc(creator.sourceLabel)}${creator.isLocal ? ' · local watchlist entry; no posts collected' : creator.isConfiguredSource ? '' : ' · source: supplied screenshot'}">
      <span class="creator-name"><i>${esc(creator.account.slice(1, 2).toUpperCase())}</i><b>${esc(creator.account)}</b><small>${esc(creator.sourceLabel)}</small></span>
      <span class="creator-value">${creator.value == null ? '<em>Not collected</em>' : `${number(creator.value)}${creator.unit ? ` <small>${esc(creator.unit)}</small>` : ''}`}</span>
      <span class="creator-date">${esc(localDate(creator.captureDate))}<small>${creator.isLocal ? 'added locally' : creator.isConfiguredSource ? 'scrape source' : 'reference capture'}</small></span>
      <span class="creator-open">${creator.isLocal ? 'Watchlist' : creator.isConfiguredSource ? 'Scrape source' : 'View posts ↗'}</span>
    </button>`).join('');
  list.querySelectorAll('.creator-row:not(.creator-row-header)').forEach((row) => row.addEventListener('click', (event) => {
    if (row.dataset.local === 'true') {
      if (event.target.closest('.creator-open')) {
        const creator = localCreators.find((item) => item.handle === row.dataset.account);
        if (creator && window.confirm(`Remove ${creator.handle} from your local watchlist?`)) {
          const updated = localCreators.filter((item) => item.id !== creator.id);
          if (!saveLocalArray(CREATOR_STORAGE_KEY, updated)) return;
          localCreators = updated;
          renderCreators(document.querySelector('#creator-search').value);
          showToast(`${creator.handle} removed from your local watchlist.`);
        }
        return;
      }
      showToast('Saved locally. Use the Pipeline view to run a capped Apify collection.');
      return;
    }
    if (EXTRA_SCRAPE_CREATORS.some((creator) => creator.account === row.dataset.account)) {
      showToast(`${row.dataset.account} is available in the Pipeline scrape list. No collection started.`);
      return;
    }
    searchQuery = row.dataset.account;
    document.querySelector('#reel-search').value = searchQuery;
    switchView('reels');
  }));
}

function apifyAccounts() {
  const accounts = REFERENCE_CREATORS.map((creator) => ({ handle: creator.account, source: 'reference screenshot' }));
  EXTRA_SCRAPE_CREATORS.forEach((creator) => accounts.push({ handle: creator.account, source: 'user-added scrape source' }));
  localCreators.filter((creator) => creator.platform === 'Instagram').forEach((creator) => accounts.push({ handle: creator.handle, source: 'local watchlist' }));
  return [...new Map(accounts.map((account) => [account.handle.toLowerCase(), account])).values()];
}

function renderApifyAccounts() {
  const list = document.querySelector('#apify-account-list');
  list.innerHTML = apifyAccounts().map((account) => `<label class="apify-account-choice"><input type="checkbox" name="apify-account" value="${esc(account.handle.replace(/^@/, ''))}" ${PILOT_CREATORS.includes(account.handle) ? 'checked' : ''} /><span>${esc(account.handle)}</span><small>${esc(account.source)}</small></label>`).join('');
  list.querySelectorAll('input[name="apify-account"]').forEach((input) => input.addEventListener('change', () => {
    const selected = list.querySelectorAll('input:checked');
    if (selected.length > MAX_PILOT_CREATORS) { input.checked = false; showToast(`Choose up to ${MAX_PILOT_CREATORS} accounts per pilot run.`); }
  }));
}

function renderDatasetSwitcher() {
  const button = document.querySelector('#dataset-switch');
  if (!button) return;
  button.hidden = !apifyDataset && !customDataset;
  if (activeDatasetSource === 'reference') button.textContent = apifyDataset ? 'Show latest Apify collection' : 'Show imported data';
  else button.textContent = 'Show screenshot reference';
}

function toggleDatasetSource() {
  if (activeDatasetSource === 'reference') activeDatasetSource = apifyDataset ? 'apify' : 'imported';
  else activeDatasetSource = 'reference';
  try { localStorage.setItem(DATASET_SOURCE_STORAGE_KEY, activeDatasetSource); } catch { /* selection remains active for this page */ }
  renderDatasetSwitcher();
  renderOverview(); renderReels(); renderIdeas();
}

async function checkApifyConnector() {
  const state = document.querySelector('#apify-connection-state');
  const providerState = document.querySelector('#apify-provider-state');
  const providerDetail = document.querySelector('#apify-provider-detail');
  const button = document.querySelector('#apify-run-button');
  try {
    const response = await fetch('/api/apify/config', { cache: 'no-store' });
    if (!response.ok) throw new Error('Local connector is unavailable.');
    const config = await response.json();
    if (config.ready) {
      state.textContent = 'TOKEN READY';
      state.classList.add('connected');
      providerState.textContent = 'READY LOCALLY';
      providerState.classList.add('connected');
      providerDetail.textContent = 'Private local API · capped Instagram Reel runs';
      button.disabled = false;
      button.textContent = 'Run capped Apify pilot';
      document.querySelector('#apify-setup-note').textContent = `Run limit: ${config.maxItems} results and US$${Number(config.maxChargeUsd).toFixed(2)} maximum per run. Only selected accounts and the chosen recent window are sent.`;
      document.querySelector('.cost-card strong').textContent = 'Apify ready · local';
      document.querySelector('.cost-card p').textContent = 'No run yet. Manual collection is capped at US$0.10 per run.';
      updateApifySpendCard();
    } else {
      state.textContent = 'TOKEN MISSING';
      providerState.textContent = 'TOKEN MISSING';
      providerDetail.textContent = 'Set APIFY_API_TOKEN in .env.local';
      button.textContent = 'Add Apify token locally';
      document.querySelector('.cost-card strong').textContent = 'No paid provider';
      document.querySelector('.cost-card p').textContent = 'Apify token is missing; local Whisper works without an API key, Perplexity is off.';
    }
  } catch {
    state.textContent = 'LOCAL SERVER ONLY';
    providerState.textContent = 'LOCAL SERVER OFF';
    providerDetail.textContent = 'Start node server.js on this machine';
    document.querySelector('.cost-card strong').textContent = 'Local server off';
    document.querySelector('.cost-card p').textContent = 'Run the local server to enable Apify; hosted browsing cannot use the token.';
    button.textContent = 'Start local server to collect';
    document.querySelector('#apify-setup-note').innerHTML = 'The hosted dashboard does not accept Apify credentials. Run this app locally with <code>APIFY_API_TOKEN</code> in ignored <code>.env.local</code> to enable collection.';
  }
}

function normalizeApifyItems(items, run, options = {}) {
  const capturedAt = run.finishedAt || new Date().toISOString();
  const cutoff = Number(options.newerThanDays) > 0 ? Date.parse(capturedAt) - Number(options.newerThanDays) * 86400000 : null;
  let excludedOutsideWindow = 0;
  let excludedWithoutDate = 0;
  const captureDate = new Date(capturedAt).toISOString().slice(0, 10);
  const seen = new Set();
  const data = [];
  const metric = (...values) => {
    const value = values.find((candidate) => candidate !== undefined && candidate !== null && candidate !== '');
    const numeric = Number(value);
    return value == null || value === '' || !Number.isFinite(numeric) || numeric < 0 ? null : numeric;
  };
  for (const row of items) {
    const url = row.url || row.postUrl || row.webVideoUrl || '';
    const shortCode = row.shortCode || row.shortcode || row.code || row.id || url;
    const stableId = `apify-${String(shortCode).replace(/[^a-zA-Z0-9_-]/g, '-')}`;
    if (!shortCode) continue;
    const username = row.ownerUsername || row.username || row.owner?.username || row.author?.username || 'unknown';
    const caption = String(row.caption || row.text || row.description || '').trim();
    const title = caption.split(/\r?\n/).map((line) => line.trim()).find(Boolean)?.slice(0, 120) || `Reel by @${username}`;
    const rawDate = row.takenAtIso || row.takenAt || row.timestamp || row.date;
    const numericDate = /^\d{10,13}$/.test(String(rawDate || '')) ? Number(rawDate) : null;
    const date = rawDate ? numericDate != null ? new Date(numericDate < 1e12 ? numericDate * 1000 : numericDate) : new Date(rawDate) : null;
    if (!date || Number.isNaN(date.getTime())) { excludedWithoutDate++; continue; }
    if (cutoff != null && date.getTime() < cutoff) { excludedOutsideWindow++; continue; }
    const views = metric(row.videoPlayCount, row.playCount, row.videoViewCount, row.viewCount, row.views);
    const likes = metric(row.likesCount, row.likes, row.likeCount);
    const comments = metric(row.commentsCount, row.comments, row.commentCount);
    const videoUrl = /^https:\/\//i.test(row.videoUrl || '') ? row.videoUrl : '';
    const post = {
      id: stableId, title, account: `@${username.replace(/^@/, '')}`, views, likes, comments,
      score: null, screenScore: null, hook: null, hookText: '', excerpt: caption || null,
      excerptType: caption ? 'Instagram caption · not a transcript' : 'Caption unavailable',
      transcript: '', transcriptAlignment: { verified: false }, captureDate,
      postedAt: date && !Number.isNaN(date.getTime()) ? date.toISOString() : null,
      source: `Apify run ${run.id}${url ? ` · ${url}` : ''}`, sourceUrl: url, videoUrl,
      firstCollectedAt: capturedAt, lastCollectedAt: capturedAt,
      confidence: 'Not classified · no transcript', toolMentions: [], toolsSummary: null,
      idea: '', metricBasis: `Raw public metrics observed by Apify at ${new Date(capturedAt).toLocaleString()}; no historical creator baseline or trend interval is available. The local screen compares only this creator's current sample.`,
    };
    const identity = reelIdentity(post);
    if (seen.has(identity)) continue;
    seen.add(identity);
    data.push(post);
  }
  const accountViews = new Map();
  data.forEach((post) => { if (post.views != null) accountViews.set(post.account, (accountViews.get(post.account) || 0) + post.views); });
  const leaders = [...accountViews.entries()].sort((a, b) => b[1] - a[1]);
  const knownViews = data.filter((post) => post.views != null);
  const totalViews = knownViews.reduce((sum, post) => sum + post.views, 0);
  return {
    source: `Apify Instagram Scraper · run ${run.id}`,
    run: { id: run.id, startedAt: run.startedAt, finishedAt: capturedAt, status: run.status, usageTotalUsd: run.usageTotalUsd ?? null, newerThanDays: options.newerThanDays ?? null, excludedOutsideWindow, excludedWithoutDate },
    summary: {
      reelCount: data.length, accounts: new Set(data.map((post) => post.account)).size,
      totalViews: knownViews.length ? totalViews : null, knownViewCount: knownViews.length,
      topAccount: leaders[0]?.[0] || 'Not collected', topAccountViews: leaders[0]?.[1] ?? null,
      captureDate, scope: 'This Apify collection only',
    },
    hooks: [], reels: data,
  };
}

function apifyRequestKey(handles, resultsPerAccount, newerThanDays) {
  return JSON.stringify({ handles: [...handles].map((handle) => handle.toLowerCase()).sort(), resultsPerAccount, newerThanDays });
}

function showApifyCollection(dataset, reused = false) {
  const result = document.querySelector('#apify-run-result');
  apifyDataset = dataset;
  activeDatasetSource = 'apify';
  try { localStorage.setItem(APIFY_DATASET_STORAGE_KEY, JSON.stringify(dataset)); }
  catch { showToast('Collection is visible now but could not be saved in this browser.'); }
  try { localStorage.setItem(DATASET_SOURCE_STORAGE_KEY, activeDatasetSource); } catch { /* collection remains active for this page */ }
  renderDatasetSwitcher();
  renderOverview(); renderReels(); renderIdeas();
  const cost = dataset.run.usageTotalUsd == null ? 'Cost not reported yet' : `Apify reported US$${Number(dataset.run.usageTotalUsd).toFixed(4)}`;
  const stamp = new Date(dataset.run.finishedAt).toLocaleString();
  const collectionNote = reused ? 'Same request reused from the 30-minute cache; no API call made.' : `${dataset.run.newRecords ?? dataset.reels.length} new · ${dataset.run.updatedRecords ?? 0} already-seen posts refreshed · ${dataset.run.libraryRecords ?? dataset.reels.length} unique Reels in the local library.`;
  const passed = dataset.reels.filter((post) => post.screenScore >= 7).length;
  result.innerHTML = `<div class="apify-success"><div><b>${dataset.run.libraryRecords ?? dataset.reels.length} unique Reel records in library</b><small>${dataset.summary.knownViewCount} include view counts · ${esc(stamp)} · ${esc(cost)}</small></div><button type="button" class="outline-button" id="apify-open-posts">Open collected posts ↗</button></div><p class="apify-result-note">${collectionNote} ${dataset.run.excludedOutsideWindow ? `Excluded ${dataset.run.excludedOutsideWindow} older records outside the ${dataset.run.newerThanDays}-day window. ` : ''}${passed} pass the local 7+ screen. Scores use same-creator sample metrics and no API tokens; captions are not transcripts, and hook labels remain unclassified.</p>`;
  document.querySelector('#apify-open-posts').addEventListener('click', () => switchView('reels'));
}

async function runApifyPilot() {
  if (apifyPolling) return;
  const selected = [...document.querySelectorAll('#apify-account-list input:checked')].map((input) => input.value);
  const resultsPerAccount = Number(document.querySelector('#apify-result-limit').value);
  const newerThanDays = Number(document.querySelector('#apify-recency').value);
  const requestKey = apifyRequestKey(selected, resultsPerAccount, newerThanDays);
  const result = document.querySelector('#apify-run-result');
  const button = document.querySelector('#apify-run-button');
  if (!selected.length) { showToast('Select at least one Instagram account first.'); return; }
  if (selected.length > MAX_PILOT_CREATORS) { showToast(`Choose up to ${MAX_PILOT_CREATORS} accounts per pilot run.`); return; }
  const cachedRun = [...(apifyDataset?.runHistory || []), apifyDataset?.run].filter(Boolean)
    .find((run) => run.requestKey === requestKey && Date.now() - Date.parse(run.finishedAt) < APIFY_CACHE_TTL);
  if (cachedRun && apifyDataset) {
    showApifyCollection({ ...apifyDataset, run: { ...apifyDataset.run, ...cachedRun, newRecords: 0, updatedRecords: 0, libraryRecords: apifyDataset.reels.length } }, true);
    showToast('Using the matching Apify result saved in this browser. No API call made.');
    return;
  }
  apifyPolling = true;
  const progress = [];
  const report = (title, detail) => {
    progress.push(`<li><b>${esc(title)}</b><small>${esc(detail)}</small></li>`);
    result.innerHTML = `<div class="repo-feedback loading"><b>Test scrape progress</b><ol>${progress.join('')}</ol></div>`;
  };
  button.disabled = true;
  button.textContent = 'Starting…';
  try {
    report('1 · Request prepared', `${selected.length} creators · up to ${selected.length * resultsPerAccount} Reels · last ${newerThanDays} days · Apify charge capped at US$0.10.`);
    report('2 · Submitting to Apify', 'Sending the selected public Instagram handles to the scraper. No transcription or AI model calls run in this step.');
    const started = await fetch('/api/apify/run', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ handles: selected, resultsPerAccount, newerThanDays }),
    });
    const startData = await started.json();
    if (!started.ok) throw new Error(startData.error || `Local server returned ${started.status}.`);
    report('3 · Scrape started', `Run ${startData.id} is ${startData.status}. Checking status every 4 seconds.`);
    const deadline = Date.now() + 5 * 60 * 1000;
    let finalRun;
    while (Date.now() < deadline) {
      await new Promise((resolve) => setTimeout(resolve, 4000));
      const check = await fetch(`/api/apify/run?id=${encodeURIComponent(startData.id)}`, { cache: 'no-store' });
      const statusData = await check.json();
      if (!check.ok) throw new Error(statusData.error || `Apify status returned ${check.status}.`);
      report(`4 · Collection ${statusData.status.toLowerCase()}`, statusData.statusMessage || `Apify is collecting up to ${selected.length * resultsPerAccount} Reels. Waiting for its next status update.`);
      if (statusData.status === 'SUCCEEDED') { finalRun = statusData; break; }
      if (['FAILED', 'ABORTED', 'TIMED-OUT', 'TIMING-OUT'].includes(statusData.status)) throw new Error(statusData.statusMessage || `The Apify run ended ${statusData.status}.`);
    }
    if (!finalRun) throw new Error('Timed out waiting for the Apify run. Check the Apify console before starting another run.');
    report('5 · Results received', `${(finalRun.items || []).length} raw records returned. Checking dates and removing duplicates locally.`);
    const dataset = normalizeApifyItems(finalRun.items || [], finalRun, { newerThanDays });
    dataset.reels = scoreCreatorSamples(dataset.reels, { cohortId: finalRun.id, scoredAt: finalRun.finishedAt, refresh: true });
    dataset.reels.sort((a, b) => (b.views ?? -1) - (a.views ?? -1));
    dataset.reels.forEach((post, index) => { post.rawViewRank = post.views == null ? null : index + 1; });
    report('6 · Local scoring complete', `${dataset.reels.filter((post) => post.screenScore != null).length} of ${dataset.reels.length} posts scored within creator samples. No API or model tokens used.`);
    report('7 · Local filtering complete', `${dataset.reels.length} recent unique posts kept; ${dataset.run.excludedOutsideWindow} outside the date window and ${dataset.run.excludedWithoutDate} without dates excluded.`);
    report('8 · Results ready', 'Posts are ordered by raw views by default; scores are sample-relative and are not cross-creator rankings or viral predictions.');
    if (!dataset.reels.length) {
      const returned = (finalRun.items || []).length;
      const detail = dataset.run.excludedOutsideWindow ? `${dataset.run.excludedOutsideWindow} were older than the selected ${newerThanDays}-day window` : `${dataset.run.excludedWithoutDate} had no usable post date`;
      throw new Error(`Apify returned ${returned} record${returned === 1 ? '' : 's'}, but none met the selected freshness window: ${detail}. No existing data was changed.`);
    }
    dataset.run.requestKey = requestKey;
    dataset.run.handles = [...selected].sort();
    dataset.run.resultsPerAccount = resultsPerAccount;
    dataset.run.newerThanDays = newerThanDays;
    const priorCollection = apifyDataset || (activeDatasetSource === 'imported' && customDataset?.reels.some((post) => reelIdentity(post).startsWith('instagram:')) ? customDataset : null);
    const mergedDataset = mergeApifyDatasets(priorCollection, dataset);
    showApifyCollection(mergedDataset);
    showToast(`${mergedDataset.run.newRecords} new Reels added; ${mergedDataset.run.updatedRecords} existing records refreshed. No transcription or Perplexity calls were made.`);
  } catch (error) {
    result.innerHTML = `<div class="repo-feedback error"><b>Apify collection failed.</b><span>${esc(error.message)}</span><small>No additional API call was attempted. Check the local token or Apify run status before retrying.</small></div>`;
  } finally {
    apifyPolling = false;
    button.disabled = document.querySelector('#apify-connection-state').textContent !== 'TOKEN READY';
    button.textContent = 'Run capped Apify pilot';
  }
}

function openCreatorForm() {
  document.querySelector('#modal-content').innerHTML = `
    <div class="info-modal-content local-form-wrap"><span class="panel-kicker">LOCAL WATCHLIST</span><h2 id="modal-title">Add a creator source</h2>
      <p>This saves a public creator handle in this browser. It does not scrape or notify the account.</p>
      <form id="creator-form" class="local-form">
        <label>Platform<select name="platform"><option>Instagram</option><option>TikTok</option><option>YouTube</option><option>X</option></select></label>
        <label>Public handle<input name="handle" required maxlength="80" placeholder="@creator" autocomplete="off" /></label>
        <label>Profile link <span class="optional-label">optional</span><input name="url" type="url" maxlength="300" placeholder="https://…" /></label>
        <label>Why you want to study them <span class="optional-label">optional</span><textarea name="note" rows="2" maxlength="300" placeholder="e.g. useful build breakdowns"></textarea></label>
        <div class="local-form-actions"><button type="button" class="outline-button" id="creator-cancel">Cancel</button><button type="submit" class="run-button">Save to watchlist</button></div>
      </form><div class="modal-provenance">Watchlist entries stay on this device. Scraping is not connected yet.</div>
    </div>`;
  openModal();
  document.querySelector('#creator-cancel').addEventListener('click', closeModal);
  document.querySelector('#creator-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const platform = form.elements.platform.value;
    const rawHandle = form.elements.handle.value.trim().replace(/^@+/, '');
    const handle = `@${rawHandle}`;
    if (!rawHandle || !/^[\w.\-]{1,80}$/.test(rawHandle)) { showToast('Enter a valid public handle.'); return; }
    if (localCreators.some((item) => item.platform === platform && item.handle.toLowerCase() === handle.toLowerCase())) { showToast('That creator is already on your watchlist.'); return; }
    const creator = { id: `${platform.toLowerCase()}-${rawHandle.toLowerCase()}`, handle, platform, url: form.elements.url.value.trim(), note: form.elements.note.value.trim(), addedAt: new Date().toISOString() };
    const updated = [...localCreators, creator];
    if (!saveLocalArray(CREATOR_STORAGE_KEY, updated)) return;
    localCreators = updated;
    renderCreators(document.querySelector('#creator-search').value);
    closeModal();
    showToast(`${handle} saved to your local watchlist.`);
  });
}

function openBuildNoteForm(seed = {}) {
  document.querySelector('#modal-content').innerHTML = `
    <div class="info-modal-content local-form-wrap"><span class="panel-kicker">BUILD NOTES → CONTENT</span><h2 id="modal-title">Capture a real experiment</h2>
      <p>Save what you plan to try or what you actually observed. Leave the result blank until you have one.</p>
      <form id="build-note-form" class="local-form">
        <label>Idea or experiment title<input name="title" required maxlength="140" value="${esc(seed.title || '')}" placeholder="What do you want to try?" /></label>
        <label>Project you’re building <span class="optional-label">optional</span><input name="project" maxlength="100" value="${esc(seed.project || '')}" placeholder="Project or feature" /></label>
        <label>Tool or repository <span class="optional-label">optional</span><input name="tool" maxlength="140" value="${esc(seed.tool || '')}" placeholder="Name the tool you’ll try" /></label>
        <label>What happened / result <span class="optional-label">optional · leave blank until tried</span><textarea name="result" rows="3" maxlength="1200" placeholder="Record the result, what failed, or what surprised you">${esc(seed.result || '')}</textarea></label>
        <label>Source link <span class="optional-label">optional</span><input name="url" type="url" maxlength="500" value="${esc(seed.url || '')}" placeholder="Repository or project link" /></label>
        <div class="local-form-actions"><button type="button" class="outline-button" id="note-cancel">Cancel</button><button type="submit" class="run-button">Save note</button></div>
      </form><div class="modal-provenance">Saved in this browser only. No post or performance claim is generated.</div>
    </div>`;
  openModal();
  document.querySelector('#note-cancel').addEventListener('click', closeModal);
  document.querySelector('#build-note-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const note = { id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, title: form.elements.title.value.trim(), project: form.elements.project.value.trim(), tool: form.elements.tool.value.trim(), result: form.elements.result.value.trim(), url: form.elements.url.value.trim(), createdAt: new Date().toISOString() };
    const updated = [note, ...buildNotes];
    if (!saveLocalArray(BUILD_NOTES_STORAGE_KEY, updated)) return;
    buildNotes = updated;
    renderBuildNotes();
    closeModal();
    showToast('Build note saved in this browser.');
  });
}

function renderBuildNotes() {
  const list = document.querySelector('#build-notes');
  const empty = document.querySelector('#build-note-empty');
  document.querySelector('#build-note-count').textContent = number(buildNotes.length);
  empty.hidden = buildNotes.length > 0;
  list.innerHTML = buildNotes.map((note) => `
    <article class="build-note-card">
      <div class="build-note-top"><span class="note-status">${note.result ? 'OBSERVED RESULT' : 'PLAN TO TRY'}</span><time>${esc(localDate(note.createdAt))}</time><button class="remove-note" data-remove-note="${esc(note.id)}" aria-label="Remove ${esc(note.title)}">×</button></div>
      <h3>${esc(note.title)}</h3>
      <p class="build-note-meta">${[note.project, note.tool].filter(Boolean).map(esc).join(' · ') || 'No project or tool specified'}</p>
      ${note.result ? `<p class="build-note-result">${esc(note.result)}</p>` : '<p class="build-note-result muted-note">Result not recorded yet. Update this note after trying it.</p>'}
      ${note.url ? `<a class="build-note-link" href="${esc(note.url)}" target="_blank" rel="noopener noreferrer">Open source ↗</a>` : ''}
    </article>`).join('');
  list.querySelectorAll('[data-remove-note]').forEach((button) => button.addEventListener('click', (event) => {
    event.stopPropagation();
    const note = buildNotes.find((item) => item.id === button.dataset.removeNote);
    if (!note || !window.confirm(`Remove “${note.title}” from this browser?`)) return;
    const updated = buildNotes.filter((item) => item.id !== note.id);
    if (!saveLocalArray(BUILD_NOTES_STORAGE_KEY, updated)) return;
    buildNotes = updated;
    renderBuildNotes();
  }));
}

function repoCacheKey(query, sort) { return `${REPO_CACHE_PREFIX}${encodeURIComponent(`${query.toLowerCase()}|${sort}`)}`; }
function readRepoCache(query, sort) {
  try { return JSON.parse(localStorage.getItem(repoCacheKey(query, sort)) || 'null'); }
  catch { return null; }
}
function formatRepoTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date unavailable';
  const elapsed = Math.max(0, Date.now() - date.getTime());
  const hours = Math.floor(elapsed / 3600000);
  if (hours < 1) return 'Updated less than an hour ago';
  if (hours < 24) return `Updated ${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `Updated ${days}d ago`;
  return `Updated ${localDate(value)}`;
}
function getRepoGrowth(query, items) {
  const history = readLocalArray(REPO_SNAPSHOTS_STORAGE_KEY);
  const previous = history.filter((entry) => entry.query === query.toLowerCase()).sort((a, b) => b.capturedAt - a.capturedAt)[0];
  const oldEnough = previous && Date.now() - previous.capturedAt >= 24 * 60 * 60 * 1000;
  const growth = new Map();
  if (oldEnough) {
    const priorItems = new Map((previous.items || []).map((item) => [item.id, item.stars]));
    items.forEach((item) => { if (priorItems.has(item.id)) growth.set(item.id, item.stargazers_count - priorItems.get(item.id)); });
  }
  if (!previous || oldEnough) {
    const snapshot = { query: query.toLowerCase(), capturedAt: Date.now(), items: items.map((item) => ({ id: item.id, stars: item.stargazers_count })) };
    saveLocalArray(REPO_SNAPSHOTS_STORAGE_KEY, [...history, snapshot].slice(-120));
  }
  return { growth, previousAt: oldEnough ? previous.capturedAt : null };
}
function renderRepoResults(data, { cached = false, stale = false } = {}) {
  const results = document.querySelector('#repo-results');
  const empty = document.querySelector('#repo-empty');
  const items = data.items || [];
  document.querySelector('#repo-result-total').textContent = number(data.totalCount);
  document.querySelector('#repo-result-note').textContent = `${items.length} shown · ${data.query}`;
  document.querySelector('#repo-last-check').textContent = localDate(data.cachedAt);
  document.querySelector('#repo-freshness').textContent = `${cached ? 'Cached' : 'Collected'} ${new Date(data.cachedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}${stale ? ' · older results' : ''}`;
  empty.hidden = items.length > 0;
  if (!items.length) {
    empty.querySelector('h3').textContent = 'No matching repositories';
    empty.querySelector('p').textContent = `GitHub returned no public repositories for “${data.query}”. Try a broader search phrase.`;
    results.innerHTML = '';
    return;
  }
  const growthDate = data.previousAt ? localDate(data.previousAt) : null;
  results.innerHTML = `<div class="repo-results-heading"><b>${items.length} public repositories</b><span>${data.incomplete ? 'GitHub marked this result set incomplete' : 'Source: GitHub public repository search'}${stale ? ' · showing saved results' : ''}</span></div><div class="repo-result-grid">${items.map((repo) => {
    const name = repo.full_name || 'Repository name unavailable';
    const url = typeof repo.html_url === 'string' && repo.html_url.startsWith('https://github.com/') ? repo.html_url : '';
    const delta = data.growth?.[String(repo.id)];
    const growthLabel = Number.isFinite(delta) ? `Observed ${delta >= 0 ? '+' : ''}${number(delta)} stars since ${growthDate}` : 'Star growth: needs another comparable snapshot';
    return `<article class="repo-result-card panel">
      <div class="repo-result-top"><span class="repo-owner">${esc(repo.owner?.login || '')}</span><span class="repo-language">${esc(repo.language || 'Language not set')}</span></div>
      <h3>${url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a>` : esc(name)}</h3>
      <p class="repo-description">${esc(repo.description || 'No description provided by the maintainer.')}</p>
      <div class="repo-metrics"><span>★ ${number(repo.stargazers_count)} stars</span><span>⑂ ${number(repo.forks_count)} forks</span></div>
      <div class="repo-result-freshness">${esc(formatRepoTime(repo.pushed_at || repo.updated_at))} · Created ${esc(localDate(repo.created_at))}</div>
      <div class="repo-growth ${Number.isFinite(delta) ? 'has-growth' : ''}">${esc(growthLabel)}</div>
      <button type="button" class="outline-button repo-save-note" data-repo-id="${esc(repo.id)}">Save to build ideas</button>
    </article>`;
  }).join('')}</div>`;
  results.querySelectorAll('.repo-save-note').forEach((button) => button.addEventListener('click', () => {
    const repo = items.find((item) => String(item.id) === button.dataset.repoId);
    if (!repo) return;
    openBuildNoteForm({ title: `Try ${repo.name}`, tool: repo.full_name, url: repo.html_url || '', result: '', project: '' });
  }));
}
function showRepoError(message, cached) {
  const feedback = `<div class="repo-feedback error"><b>GitHub search couldn’t finish.</b><span>${esc(message)}</span><small>Search again later. No automatic retry was made.</small></div>`;
  document.querySelector('#repo-empty').hidden = true;
  document.querySelector('#repo-results').innerHTML = feedback;
  if (cached) {
    const cache = readRepoCache(cached.query, cached.sort);
    if (cache?.items?.length) renderRepoResults(cache, { cached: true, stale: true });
    document.querySelector('#repo-results').insertAdjacentHTML('afterbegin', feedback);
  }
}
async function searchRepositories() {
  const query = document.querySelector('#repo-query').value.trim().replace(/\s+/g, ' ');
  const sort = document.querySelector('#repo-sort').value;
  const button = document.querySelector('#repo-search-button');
  const empty = document.querySelector('#repo-empty');
  const results = document.querySelector('#repo-results');
  if (query.length < 2) { showToast('Enter at least two characters to search.'); return; }
  if (query.length > 240) { showToast('Keep the search to 240 characters or fewer.'); return; }
  const cached = readRepoCache(query, sort);
  if (cached?.items && Date.now() - cached.cachedAt < REPO_CACHE_TTL) {
    renderRepoResults(cached, { cached: true });
    return;
  }
  button.disabled = true;
  button.textContent = 'Searching…';
  empty.hidden = true;
  results.innerHTML = '<div class="repo-feedback loading"><span class="loading-pulse"></span><b>Searching public GitHub repositories…</b><small>This query is sent to GitHub; no API key or model call is used.</small></div>';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const params = new URLSearchParams({ q: query, per_page: '20', order: 'desc' });
    if (sort !== 'best-match') params.set('sort', sort);
    const response = await fetch(`https://api.github.com/search/repositories?${params}`, {
      headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      signal: controller.signal,
    });
    if (!response.ok) {
      let reason = `GitHub returned ${response.status}.`;
      try { const payload = await response.json(); if (payload.message) reason += ` ${payload.message}`; } catch { /* keep status text */ }
      if ((response.status === 403 || response.status === 429) && response.headers.get('x-ratelimit-reset')) {
        reason = `Public search limit reached. Try again after ${new Date(Number(response.headers.get('x-ratelimit-reset')) * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}.`;
      }
      throw new Error(reason);
    }
    const payload = await response.json();
    const observedAt = Date.now();
    const growthInfo = getRepoGrowth(query, payload.items || []);
    const growth = Object.fromEntries(growthInfo.growth.entries());
    const data = { query, sort, totalCount: payload.total_count || 0, incomplete: Boolean(payload.incomplete_results), items: payload.items || [], cachedAt: observedAt, growth, previousAt: growthInfo.previousAt };
    try { localStorage.setItem(repoCacheKey(query, sort), JSON.stringify(data)); } catch { /* show fetched data even when local caching is unavailable */ }
    renderRepoResults(data);
  } catch (error) {
    const message = error.name === 'AbortError' ? 'The request timed out after 15 seconds.' : error.message || 'Network error.';
    showRepoError(message, cached);
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
    button.innerHTML = 'Search GitHub <span>↗</span>';
  }
}

function renderReels() {
  const refNotice = document.querySelector('#reels-reference-notice');
  const sourceBadge = document.querySelector('#reel-source-badge');
  const provenance = document.querySelector('#reels-provenance');
  const usingApify = Boolean(activeApifyDataset());
  const usingImport = Boolean(activeCustomDataset());
  refNotice.hidden = usingApify || usingImport;
  sourceBadge.textContent = usingApify ? 'APIFY COLLECTION' : usingImport ? 'IMPORTED DATA' : 'REFERENCE CAPTURE';
  provenance.textContent = usingApify
    ? `Apify run ${activeApifyDataset().run.id} · collected ${new Date(activeApifyDataset().run.finishedAt).toLocaleString()} · raw counts`
    : usingImport ? `${activeCustomDataset().source} · imported locally` : 'Reference source · 03 Jul 2026 · Video assets unavailable';
  renderDatasetSwitcher();
  const query = searchQuery.trim().toLowerCase();
  const hook = document.querySelector('#hook-filter').value;
  const transcriptionState = document.querySelector('#transcription-filter').value;
  const sort = document.querySelector('#sort-select').value;
  const all = [...reels()];
  const filtered = all.filter((post) => {
    const matchesHook = hook === 'all' || post.hook === hook;
    const score = gateScore(post);
    const matchesTranscription = transcriptionState === 'all'
      || (transcriptionState === 'passed' && score >= 7)
      || (transcriptionState === 'transcribed' && score >= 7 && Boolean(post.transcript));
    const haystack = [post.account, post.title, post.hookText, ...(post.toolMentions || [])].join(' ').toLowerCase();
    return matchesHook && matchesTranscription && (!query || haystack.includes(query));
  }).sort((a, b) => {
    if (sort === 'engagement') return ((b.likes ?? -1) + (b.comments ?? -1)) - ((a.likes ?? -1) + (a.comments ?? -1));
    if (sort === 'score') return (gateScore(b) ?? -1) - (gateScore(a) ?? -1);
    if (sort === 'recent') return new Date(b.captureDate) - new Date(a.captureDate);
    return (b.views ?? -1) - (a.views ?? -1);
  });
  document.querySelector('#results-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'record' : 'records'}`;
  const grid = document.querySelector('#reel-grid');
  if (!filtered.length) {
    grid.innerHTML = all.length ? '<div class="empty-filter">No posts match this search. Try another phrase or reset the filters.</div>' : '<div class="empty-filter">No creator posts imported yet. Add configured accounts and run the local research pipeline, or import a research JSON file.</div>';
    return;
  }
  grid.innerHTML = filtered.map((post) => `
    <article class="reel-card panel" tabindex="0" role="button" data-post-id="${esc(post.id)}" aria-label="Open post details: ${esc(post.title)}">
      <div class="reel-poster ${posterClass(post)}">
        <div class="poster-bar"><span>${esc(post.account)}</span><span>${usingApify ? 'APIFY RUN' : usingImport ? 'IMPORTED' : 'REFERENCE'}</span></div>
        <div class="poster-copy">${esc(post.title)}</div>
        <div class="poster-note">${post.videoUrl ? 'PUBLIC VIDEO PREVIEW' : 'ORIGINAL VIDEO NOT COLLECTED'}</div><span class="poster-play">▷</span>
      </div>
      <div class="reel-card-body">
        <div class="reel-card-top"><span class="reel-account">COLLECTED ${esc(post.captureDate || 'DATE UNKNOWN')}</span><span class="score-pill ${(post.screenScore ?? post.score) == null ? 'unknown-score' : ''}" title="${esc(post.screenScoreBasis || 'Source-provided score')}">${post.screenScore != null ? `SCREEN ${esc(post.screenScore)}/10 · LOCAL` : post.score != null ? `SOURCE ${esc(post.score)}/10` : 'SCREEN N/A'}</span></div>
        <div class="hook-pill">${esc(hookLabel(post.hook).toUpperCase())}${post.confidence?.includes('inferred') ? ' · INFERRED' : ''}</div>
        <h3 class="reel-title">${esc(post.title)}</h3>
        <div class="reel-metrics"><span>${number(post.views)}<small> views</small></span><span>${number(post.likes)}<small> likes</small></span><span>${number(post.comments)}<small> comments</small></span></div>
        <div class="reel-card-footer"><span>${esc(post.account)}${post.postedAt ? ` · posted ${esc(localDate(post.postedAt))}` : ''}</span><span class="open-detail">Inspect ↗</span></div>
      </div>
    </article>`).join('');
  grid.querySelectorAll('.reel-card').forEach((el) => {
    el.addEventListener('click', () => openPost(el.dataset.postId));
    el.addEventListener('keydown', (event) => { if (event.key === 'Enter') openPost(el.dataset.postId); });
  });
}

function openPost(id) {
  const post = reels().find((item) => item.id === id);
  if (!post) return;
  const hook = hooks().find((item) => item.id === post.hook);
  const postDate = post.captureDate || summary().captureDate;
  const alignment = post.transcriptAlignment;
  const postGateScore = gateScore(post);
  const alignmentVerified = alignment?.verified === true && typeof alignment.startMs === 'number' && typeof alignment.endMs === 'number' && Number.isFinite(alignment.startMs) && Number.isFinite(alignment.endMs) && alignment.startMs >= 0 && alignment.endMs > alignment.startMs;
  const alignmentText = alignmentVerified
    ? `verified at ${Math.floor(Number(alignment.startMs) / 1000)}–${Math.ceil(Number(alignment.endMs) / 1000)} seconds`
    : post.transcript ? 'transcript present · opening timing not verified' : post.excerptType === 'Instagram caption · not a transcript' ? 'transcription not run · caption only' : 'not verifiable · screenshot excerpt only';
  const metricWarning = post.metricBasis ? `Comparison basis: ${esc(post.metricBasis)}.` : 'Raw count only; no creator baseline is available in this reference capture, so these posts are not ranked against one another as relative outliers.';
  document.querySelector('#modal-content').innerHTML = `
    <div class="modal-layout">
      <div class="modal-preview ${posterClass(post)}">
        <div class="poster-art"><span class="poster-source">${esc(post.account)} · ${esc(postDate)}</span><span class="poster-title">${esc(post.title)}</span><span class="preview-unavailable">ORIGINAL VIDEO NOT IN SOURCE</span></div>
        <video controls playsinline preload="none" ${post.videoUrl ? `src="${esc(post.videoUrl)}"` : 'hidden'}></video>
      </div>
      <div class="modal-content">
        <div class="modal-account">${esc(post.account)} · COLLECTED ${esc(postDate)}</div><h2 id="modal-title">${esc(post.title)}</h2>
        <div class="modal-badges"><span class="hook-pill">${esc(hookLabel(post.hook).toUpperCase())}${post.confidence?.includes('inferred') ? ' · INFERRED' : ''}</span><span class="score-pill ${post.screenScore == null ? 'unknown-score' : ''}">${post.screenScore == null ? 'PERFORMANCE SCREEN N/A' : `PERFORMANCE SCREEN ${esc(post.screenScore)}/10 · LOCAL`}</span>${post.score != null ? `<span class="score-pill">SOURCE SCORE ${esc(post.score)}/10</span>` : ''}</div>
        ${post.screenScore != null ? `<p class="score-basis">${esc(post.screenScoreBasis)} · ${esc(post.screenScoreMethod)} · scored ${esc(new Date(post.screenScoredAt).toLocaleString())}</p>` : ''}
        <div class="modal-stats"><div class="modal-stat"><span>VIEWS</span><b>${number(post.views)}</b></div><div class="modal-stat"><span>LIKES</span><b>${number(post.likes)}</b></div><div class="modal-stat"><span>COMMENTS</span><b>${number(post.comments)}</b></div></div>
        <section class="detail-section"><h3>HOOK · ${esc(post.excerptType || 'SOURCE EXCERPT')}</h3><span class="alignment-label">Transcript alignment: ${esc(alignmentText)}</span><p>${esc(post.hookText || 'No hook excerpt available in source.')}</p></section>
        <section class="detail-section"><h3>HOOK LABEL · ${esc(post.confidence || (post.hook ? hook ? 'Classification basis unavailable' : 'Unrecognized label · review required' : 'Awaiting transcript'))}</h3><p>${esc(post.hook ? hook?.note || 'This hook label is not in the current taxonomy. Review it against the source before using it.' : 'No hook label has been assigned. Classify only after checking the opening against a transcript or the source video.')}</p></section>
        ${post.excerpt ? `<section class="detail-section"><h3>VISIBLE CONTEXT</h3><p>${esc(post.excerpt)}</p></section>` : ''}
        ${post.postedAt ? `<section class="detail-section"><h3>POSTED</h3><p>${esc(new Date(post.postedAt).toLocaleString())} · source post timestamp</p></section>` : ''}
        <section class="detail-section"><h3>LOCAL TRANSCRIPT · FASTER-WHISPER</h3>${post.transcript ? `<p class="transcript-meta">${esc(post.transcriptLanguage || 'Language not detected')} · ${Number(post.transcriptDurationSeconds || 0).toFixed(1)}s · ${esc(post.transcribedAt ? new Date(post.transcribedAt).toLocaleString() : 'saved transcript')}</p><p class="transcript-text">${esc(post.transcript)}</p>${Array.isArray(post.transcriptSegments) ? `<details class="transcript-timing"><summary>Show timestamped segments (${post.transcriptSegments.length})</summary><ol>${post.transcriptSegments.map((segment) => `<li><time>${Number(segment.startSeconds).toFixed(2)}–${Number(segment.endSeconds).toFixed(2)}s</time> ${esc(segment.text)}</li>`).join('')}</ol></details>` : ''}<p class="alignment-label">Transcript text is saved locally. Hook alignment still needs review.</p>` : postGateScore >= 7 && post.videoUrl ? '<p>Local CPU transcription; the small model may download on first use. One Reel at a time, up to 3 minutes and 50 MB.</p><button class="outline-button" type="button" id="transcribe-post-button">Transcribe this Reel locally</button><small class="transcript-status" id="transcript-status" aria-live="polite"></small>' : `<p>${postGateScore == null || postGateScore < 7 ? esc(post.screenScoreBasis || 'No score of 7+ yet, so transcription stays gated.') : 'No usable Reel media URL is available for this record.'} Transcripts are never inferred from captions.</p>`}</section>
        ${renderPerplexitySection(post)}
        <section class="detail-section"><h3>KEOLGEN ANGLE · DRAFT FOR REVIEW</h3><div class="detail-callout">${esc(post.idea || 'Try this pattern only when there is a real experiment or result to share. Add your project context before drafting.')}</div></section>
        <p class="modal-provenance">Source: ${esc(post.source || activeApifyDataset()?.source || activeCustomDataset()?.source || 'Local import')} · collection date: ${esc(postDate)} · ${metricWarning}${post.sourceUrl && /^https:\/\//i.test(post.sourceUrl) ? ` <a href="${esc(post.sourceUrl)}" target="_blank" rel="noopener noreferrer">Open original ↗</a>` : ''}</p>
      </div>
    </div>`;
  const video = document.querySelector('.modal-preview video');
  if (post.videoUrl && video) {
    video.hidden = false;
    video.previousElementSibling.style.display = 'none';
    video.addEventListener('error', () => { video.hidden = true; video.previousElementSibling.style.display = ''; showToast('Video preview could not be loaded.'); }, { once: true });
  }
  const transcribeButton = document.querySelector('#transcribe-post-button');
  if (transcribeButton) transcribeButton.addEventListener('click', () => transcribePost(post));
  const researchButton = document.querySelector('#perplexity-research-button');
  if (researchButton) researchButton.addEventListener('click', () => researchPost(post));
  openModal();
}

function renderPerplexitySection(post) {
  const analysis = post.perplexityResearch;
  const score = gateScore(post);
  if (analysis) {
    const hook = analysis.hook || {};
    const mentions = Array.isArray(analysis.toolMentions) ? analysis.toolMentions : [];
    const toolsMarkup = mentions.length ? mentions.map((tool) => `<div class="research-tool"><b>${esc(tool.name)}</b>${tool.transcriptEvidence ? `<small>Transcript: “${esc(tool.transcriptEvidence)}”</small>` : ''}<p>${esc(tool.explanation || 'No explanation returned.')}</p><p><strong>Use case:</strong> ${esc(tool.useCase || 'No use case returned.')}</p>${tool.officialUrl ? `<a href="${esc(tool.officialUrl)}" target="_blank" rel="noopener noreferrer">Official docs ↗</a>` : ''}</div>`).join('') : '<p>No explicit technology mentions were confirmed in this transcript.</p>';
    const sources = Array.isArray(analysis.sources) ? analysis.sources : [];
    return `<section class="detail-section"><h3>PERPLEXITY RESEARCH · ${esc(analysis.model || 'FAST')}</h3><p><strong>Topic:</strong> ${esc(analysis.topicSummary || 'No topic summary returned.')}</p>${hook.quote ? `<p><strong>Opening hook:</strong> “${esc(hook.quote)}” · ${esc(hook.style || 'unclassified')} · AI draft; verify before publishing.</p>` : ''}${toolsMarkup}${sources.length ? `<p class="research-sources"><strong>Sources:</strong> ${sources.map((source) => `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title || 'Source')} ↗</a>`).join(' · ')}</p>` : ''}<small>Research cost: ${analysis.costUsd == null ? 'not reported' : `US$${Number(analysis.costUsd).toFixed(5)}`}${analysis.cached ? ' · cached response' : ''} · ${esc(analysis.researchedAt || '')}</small></section>`;
  }
  if (score >= 7 && post.transcript) return `<section class="detail-section"><h3>TOPIC & TOOL RESEARCH · PERPLEXITY</h3><p>Research only runs on demand. It summarizes the transcript topic, drafts the opening hook label, and explains explicitly mentioned tools with cited sources.</p><button type="button" class="small-button" id="perplexity-research-button">Research this transcript</button><p class="source-hint" id="perplexity-research-status">One fast web search maximum. Actual API cost is shown after the response.</p></section>`;
  return `<section class="detail-section"><h3>TOPIC & TOOL RESEARCH · PERPLEXITY</h3><p>${score >= 7 ? 'Transcribe this Reel locally first; research stays behind the 7/10 gate.' : 'Perplexity runs only for posts with a score of 7+ and a saved transcript.'}</p></section>`;
}

function saveResearchedPost(post) {
  const dataset = activeApifyDataset() || activeCustomDataset();
  if (!dataset) throw new Error('Only locally collected or imported posts can save this research.');
  const key = activeApifyDataset() ? APIFY_DATASET_STORAGE_KEY : STORAGE_KEY;
  try { localStorage.setItem(key, JSON.stringify(dataset)); }
  catch { throw new Error('Research finished, but this browser could not save it.'); }
}

async function researchPost(post) {
  const button = document.querySelector('#perplexity-research-button');
  const status = document.querySelector('#perplexity-research-status');
  const score = gateScore(post);
  if (!button || score < 7 || !post.transcript || post.perplexityResearch) return;
  button.disabled = true;
  button.textContent = 'Researching topic and tools…';
  status.textContent = 'Sending the transcript to Perplexity Agent API for one fast, source-cited research pass.';
  try {
    const response = await fetch('/api/perplexity/research', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postId: post.id, gateScore: score, transcript: post.transcript, segments: (post.transcriptSegments || []).filter((segment) => Number(segment.startSeconds) <= 20).map((segment) => ({ start: segment.startSeconds, end: segment.endSeconds, text: segment.text })) }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || `Perplexity returned ${response.status}.`);
    post.perplexityResearch = { ...data, researchedAt: new Date().toISOString() };
    post.toolMentions = (data.toolMentions || []).map((tool) => tool.name);
    post.toolsSummary = (data.toolMentions || []).map((tool) => `${tool.name}: ${tool.explanation} Use case: ${tool.useCase}`).join(' ');
    post.researchTopicSummary = data.topicSummary;
    if (data.hook?.quote) {
      post.hookText = data.hook.quote;
      post.hook = data.hook.style || 'other';
      post.confidence = 'Perplexity draft · verify hook label and timing';
      post.transcriptAlignment = { verified: false };
    }
    saveResearchedPost(post);
    openPost(post.id);
    showToast(data.cached ? 'Loaded saved Perplexity research; no API call made.' : 'Perplexity research saved with sources and reported cost.');
  } catch (error) {
    if (status?.isConnected) status.textContent = error.message;
    button.disabled = false;
    button.textContent = 'Retry research';
  }
}

async function transcribePost(post) {
  const button = document.querySelector('#transcribe-post-button');
  const status = document.querySelector('#transcript-status');
  const score = gateScore(post);
  if (!button || score < 7 || !post.videoUrl || post.transcript) return;
  button.disabled = true;
  button.textContent = 'Loading local model and transcribing…';
  status.textContent = 'The first run may download the model. No API key or cloud transcription is used.';
  try {
    const response = await fetch('/api/transcription/run', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postId: post.id, gateScore: score, videoUrl: post.videoUrl }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || `Local transcription returned ${response.status}.`);
    post.transcript = data.text;
    post.transcriptLanguage = data.language;
    post.transcriptDurationSeconds = data.durationSeconds;
    post.transcriptSegments = data.segments;
    post.transcribedAt = new Date().toISOString();
    post.transcriptionVersion = data.modelVersion;
    post.transcriptionProvider = 'faster-whisper small · cpu · int8';
    post.transcriptAlignment = { verified: false };
    const storageKey = activeApifyDataset() ? APIFY_DATASET_STORAGE_KEY : STORAGE_KEY;
    const dataset = activeApifyDataset() || activeCustomDataset();
    if (!dataset) throw new Error('This source cannot be saved as a collected transcript.');
    try { localStorage.setItem(storageKey, JSON.stringify(dataset)); }
    catch { throw new Error('Transcription finished, but this browser could not save it.'); }
    openPost(post.id);
    showToast(data.cached ? 'Loaded the transcript saved by the local worker.' : 'Transcript saved in this browser.');
  } catch (error) {
    if (status?.isConnected) status.textContent = error.message;
    button.disabled = false;
    button.textContent = 'Retry local transcription';
  }
}

function openModal() {
  const backdrop = document.querySelector('#modal-backdrop');
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.querySelector('#modal-close').focus();
}
function closeModal() {
  document.querySelector('#modal-backdrop').classList.remove('open');
  document.querySelector('#modal-backdrop').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
}
function openInfo(title, body, actionLabel = 'Close') {
  document.querySelector('#modal-content').innerHTML = `<div class="info-modal-content"><span class="panel-kicker">TRENDLAB</span><h2 id="modal-title">${esc(title)}</h2><p>${body}</p><div class="modal-provenance">Imports and notes stay in this browser. The Apify token is read only by the local server; it is never stored in the page.</div><div class="info-actions"><button class="outline-button" id="modal-import">Import local JSON</button><button class="run-button" id="info-close">${esc(actionLabel)}</button></div><input id="json-import" type="file" accept="application/json,.json" hidden /></div>`;
  openModal();
  document.querySelector('#info-close').addEventListener('click', closeModal);
  document.querySelector('#modal-import').addEventListener('click', () => document.querySelector('#json-import').click());
  document.querySelector('#json-import').addEventListener('change', importDataset);
}

function switchView(view) {
  if (!document.querySelector(`#view-${CSS.escape(view)}`)) view = 'overview';
  currentView = view;
  document.querySelectorAll('.view').forEach((el) => el.classList.toggle('active-view', el.id === `view-${view}`));
  document.querySelectorAll('.nav-item').forEach((el) => el.classList.toggle('active', el.dataset.view === view));
  document.querySelector('#crumb-current').textContent = document.querySelector(`#view-${view}`).dataset.title;
  document.querySelector('#sidebar').classList.remove('mobile-open');
  history.replaceState(null, '', `#${view}`);
  if (view === 'reels') renderReels();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function importDataset(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const importButton = document.querySelector('#modal-import');
  if (importButton) { importButton.disabled = true; importButton.textContent = 'Reading local file…'; }
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const payload = JSON.parse(reader.result);
      if (!payload || !Array.isArray(payload.reels) || payload.reels.length === 0 || !payload.summary || !validDateOnly(payload.summary.captureDate)) throw new Error('Expected at least one Reel and a summary with a real YYYY-MM-DD captureDate.');
      for (const field of ['reelCount', 'accounts']) {
        if (!Number.isFinite(Number(payload.summary[field])) || Number(payload.summary[field]) < 0) throw new Error(`Summary ${field} must be a non-negative number.`);
      }
      for (const field of ['totalViews', 'topAccountViews']) if (payload.summary[field] != null && (!Number.isFinite(Number(payload.summary[field])) || Number(payload.summary[field]) < 0)) throw new Error(`Summary ${field} must be a non-negative number when provided.`);
      if (typeof payload.summary.topAccount !== 'string' || !payload.summary.topAccount.trim()) throw new Error('Summary topAccount is required.');
      for (const [index, item] of payload.reels.entries()) {
        const row = index + 1;
        if (!item.id || !item.title || !item.account || !validDateOnly(item.captureDate) || !item.source) throw new Error(`Reel ${row} needs id, title, account, a real captureDate, and source.`);
        for (const metric of ['views', 'likes', 'comments']) if (item[metric] != null && (item[metric] === '' || !Number.isFinite(Number(item[metric])) || Number(item[metric]) < 0)) throw new Error(`Reel ${row} ${metric} must be a non-negative number or null when unknown.`);
        if (item.score != null && (!Number.isFinite(Number(item.score)) || Number(item.score) < 0 || Number(item.score) > 10)) throw new Error(`Reel ${row} score must be between 0 and 10.`);
        if (item.screenScore != null && (!Number.isFinite(Number(item.screenScore)) || Number(item.screenScore) < 0 || Number(item.screenScore) > 10)) throw new Error(`Reel ${row} screenScore must be between 0 and 10.`);
        if (item.transcriptAlignment?.verified === true && (typeof item.transcriptAlignment.startMs !== 'number' || typeof item.transcriptAlignment.endMs !== 'number' || !Number.isFinite(item.transcriptAlignment.startMs) || !Number.isFinite(item.transcriptAlignment.endMs) || item.transcriptAlignment.startMs < 0 || item.transcriptAlignment.endMs <= item.transcriptAlignment.startMs)) throw new Error(`Reel ${row} verified transcript alignment needs numeric startMs and endMs timing.`);
      }
      const uniqueReels = uniqueReelRecords(payload.reels);
      const uniqueIds = new Set();
      for (const [index, item] of uniqueReels.entries()) {
        if (uniqueIds.has(String(item.id))) throw new Error(`Reel ${index + 1} repeats ID “${item.id}” for a different Instagram post.`);
        uniqueIds.add(String(item.id));
      }
      const expectedAccounts = new Set(payload.reels.map((item) => item.account)).size;
      const knownViews = payload.reels.filter((item) => item.views != null);
      const expectedViews = knownViews.reduce((sum, item) => sum + Number(item.views), 0);
      const accountViews = new Map();
      knownViews.forEach((item) => accountViews.set(item.account, (accountViews.get(item.account) || 0) + Number(item.views)));
      const expectedLeader = [...accountViews.entries()].sort((a, b) => b[1] - a[1])[0];
      const uniqueAccounts = new Set(uniqueReels.map((item) => item.account)).size;
      const uniqueKnownViews = uniqueReels.filter((item) => item.views != null);
      const uniqueTotalViews = uniqueKnownViews.reduce((sum, item) => sum + Number(item.views), 0);
      const uniqueAccountViews = new Map();
      uniqueKnownViews.forEach((item) => uniqueAccountViews.set(item.account, (uniqueAccountViews.get(item.account) || 0) + Number(item.views)));
      const uniqueLeader = [...uniqueAccountViews.entries()].sort((a, b) => b[1] - a[1])[0];
      const summaryCountMatches = Number(payload.summary.reelCount) === payload.reels.length || Number(payload.summary.reelCount) === uniqueReels.length;
      const summaryAccountMatches = Number(payload.summary.accounts) === expectedAccounts || Number(payload.summary.accounts) === uniqueAccounts;
      if (!summaryCountMatches || !summaryAccountMatches) throw new Error('Summary reelCount/accounts must match either the raw rows or the deduplicated Reel list.');
      const totalsMatch = payload.summary.totalViews == null
        ? knownViews.length === 0 && uniqueKnownViews.length === 0
        : Number(payload.summary.totalViews) === expectedViews || Number(payload.summary.totalViews) === uniqueTotalViews;
      if (!totalsMatch) throw new Error('Summary totalViews must match the raw rows or the deduplicated Reel list.');
      const leaderMatches = (leader) => leader
        ? payload.summary.topAccount === leader[0] && Number(payload.summary.topAccountViews) === leader[1]
        : payload.summary.topAccount === 'Not collected' && payload.summary.topAccountViews == null;
      if (!leaderMatches(expectedLeader) && !leaderMatches(uniqueLeader)) throw new Error('Summary topAccount/topAccountViews must match the raw rows or the deduplicated Reel list.');
      if (payload.hooks != null && (!Array.isArray(payload.hooks) || payload.hooks.some((hook) => !hook?.id || !hook?.label || !Number.isFinite(Number(hook.count)) || Number(hook.count) < 0))) throw new Error('Each hook needs an id, label, and non-negative count.');
    const scoredReels = scoreCreatorSamples(uniqueReels, { cohortId: file.name, scoredAt: new Date().toISOString(), refresh: true });
    const deduplicatedSummary = { ...summarizeReelLibrary(scoredReels, payload.summary), scope: 'Imported unique Reels' };
    const nextDataset = { summary: deduplicatedSummary, hooks: Array.isArray(payload.hooks) ? payload.hooks : HOOKS, reels: scoredReels, source: file.name, importedAt: new Date().toISOString() };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(nextDataset)); }
      catch { throw new Error('Could not save this import in local browser storage.'); }
      customDataset = nextDataset;
      activeDatasetSource = 'imported';
      try { localStorage.setItem(DATASET_SOURCE_STORAGE_KEY, activeDatasetSource); } catch { /* imported view remains active for this page */ }
      renderDatasetSwitcher();
      renderOverview(); renderReels(); renderIdeas(); closeModal(); switchView('reels');
      const duplicateCount = payload.reels.length - customDataset.reels.length;
      showToast(`Imported ${customDataset.reels.length} unique posts${duplicateCount ? `; removed ${duplicateCount} repeated Reel URL${duplicateCount === 1 ? '' : 's'}` : ''}.`);
    } catch (error) {
      showToast(`Import not loaded: ${error.message}`);
    }
    if (importButton?.isConnected) { importButton.disabled = false; importButton.textContent = 'Import local JSON'; }
    event.target.value = '';
  };
  reader.onerror = () => { if (importButton?.isConnected) { importButton.disabled = false; importButton.textContent = 'Import local JSON'; } showToast('Could not read that local file.'); };
  reader.readAsText(file);
}

function loadImportedDataset() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed.reels) && parsed.summary?.captureDate) {
        const uniqueReels = uniqueReelRecords(parsed.reels);
        const scoredReels = scoreCreatorSamples(uniqueReels, { cohortId: parsed.source || 'saved-import-sample', scoredAt: parsed.importedAt || `${parsed.summary.captureDate}T23:59:59Z` });
        customDataset = { ...parsed, reels: scoredReels, summary: summarizeReelLibrary(scoredReels, parsed.summary) };
        if (JSON.stringify(scoredReels) !== JSON.stringify(parsed.reels)) localStorage.setItem(STORAGE_KEY, JSON.stringify(customDataset));
      }
    }
  } catch { localStorage.removeItem(STORAGE_KEY); }
}

function renderIdeas() {
  const signals = reels().slice(0, 2);
  document.querySelector('#idea-signal-count').textContent = signals.length;
  document.querySelector('#signal-ideas').innerHTML = signals.length ? signals.map((post) => `
    <article class="signal-card" data-post-id="${esc(post.id)}" tabindex="0" role="button">
      <span class="signal-type">${esc(hookLabel(post.hook).toUpperCase())} · ${esc(post.account)}</span>
      <h3>${esc(post.idea || post.title)}</h3>
      <p>Pattern to test: ${esc(post.title)}. Add a real Keolgen build result before turning this into a script.</p>
      <footer><span>${number(post.views)} raw views · ${activeApifyDataset() ? 'Apify snapshot' : 'source capture'}</span><span>Draft signal ↗</span></footer>
    </article>`).join('') : '<div class="signal-card"><h3>No signals yet</h3><p>Import creator posts after a research run. Ideas will appear here only when source evidence exists.</p></div>';
  document.querySelectorAll('.signal-card').forEach((el) => el.addEventListener('click', () => openPost(el.dataset.postId)));
}

function renderPipeline() {
  const stages = [
    ['▶', 'Collect Reels', 'Apify · fetch recent posts, metrics, account and source URLs.', 'API · gated'],
    ['⊟', 'Deduplicate', 'Local hash + platform ID; skip posts already observed.', 'LOCAL'],
    ['◇', 'Score & gate', 'Within-creator pull: views/day and interactions per view; no model tokens.', 'LOCAL · SAMPLE'],
    ['♬', 'Transcribe passers', 'faster-whisper runs locally only when the score meets the threshold.', 'LOCAL · PASS ≥ 7'],
    ['⌕', 'Research tools', 'Perplexity only when a passed transcript names a tool.', 'API · ON DEMAND'],
  ];
  document.querySelector('#pipeline-stages').innerHTML = stages.map((stage, index) => `
    <article class="stage-card panel"><div class="stage-top"><span class="stage-icon">${stage[0]}</span><span class="stage-cost">${stage[3]}</span></div><h3>${stage[1]}</h3><p>${stage[2]}</p>${index < stages.length - 1 ? '<span class="stage-arrow">→</span>' : ''}</article>`).join('');
  const providers = [
    ['A', 'Apify', 'Collect only configured creator accounts and recent posts. Deduplicate before downloading media.', 'Scrape Reels', 'API token'],
    ['W', 'Whisper · local', 'faster-whisper small on CPU; one eligible Reel at a time, with transcript caching.', 'Local speech recognition', 'No API key'],
    ['P', 'Perplexity', 'On-demand topic, hook, and named-tool research for posts that pass the gate and have a transcript. Results include source links and reported cost.', 'Tool research', 'API key'],
  ];
  document.querySelector('#provider-grid').innerHTML = providers.map(([mark, name, desc, task, key]) => `
    <article class="provider-card panel"><div class="provider-head"><span class="provider-logo">${mark}</span><b>${name}</b><span class="provider-state" ${name === 'Apify' ? 'id="apify-provider-state"' : name.startsWith('Whisper') ? 'id="whisper-provider-state"' : name === 'Perplexity' ? 'id="perplexity-provider-state"' : ''}>${name === 'Apify' ? 'CHECKING LOCAL' : name.startsWith('Whisper') ? 'LOCAL MODEL' : 'CHECKING LOCAL'}</span></div><p>${desc}</p><div class="provider-setup"><span ${name === 'Apify' ? 'id="apify-provider-detail"' : name.startsWith('Whisper') ? 'id="whisper-provider-detail"' : name === 'Perplexity' ? 'id="perplexity-provider-detail"' : ''}>${name === 'Apify' ? 'Local connector status is checking.' : name.startsWith('Whisper') ? 'No API key required · loads the model when first used.' : 'Checking local key status.'}</span>${name === 'Apify' ? '<button type="button" data-provider="Apify">Open collector</button>' : name.startsWith('Whisper') ? '<button type="button" data-provider="Whisper">Open eligible posts</button>' : `<button type="button" data-provider="${name}">Open connector</button>`}</div></article>`).join('');
  document.querySelectorAll('[data-provider]').forEach((button) => button.addEventListener('click', () => {
    if (button.dataset.provider === 'Apify') { switchView('pipeline'); document.querySelector('#apify-heading').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    if (button.dataset.provider === 'Whisper') { switchView('reels'); showToast('Open a Reel scored 7+ with a collected video to run local transcription.'); return; }
    if (button.dataset.provider === 'Perplexity') { switchView('pipeline'); document.querySelector('#provider-grid').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    showToast(`${button.dataset.provider} credentials are not configured. No call was made.`);
  }));
}

async function checkTranscriptionConnector() {
  const state = document.querySelector('#whisper-provider-state');
  const detail = document.querySelector('#whisper-provider-detail');
  if (!state || !detail) return;
  try {
    const response = await fetch('/api/transcription/config', { cache: 'no-store' });
    if (!response.ok) throw new Error();
    const config = await response.json();
    state.textContent = 'LOCAL · NO KEY';
    state.classList.add('connected');
    detail.textContent = `${config.model} · ${config.device} · ${config.computeType} · ${config.status}`;
  } catch {
    state.textContent = 'LOCAL SERVER OFF';
    detail.textContent = 'Run node server.js to enable local transcription.';
  }
}

async function checkPerplexityConnector() {
  const state = document.querySelector('#perplexity-provider-state');
  const detail = document.querySelector('#perplexity-provider-detail');
  if (!state || !detail) return;
  try {
    const response = await fetch('/api/perplexity/config', { cache: 'no-store' });
    if (!response.ok) throw new Error();
    const config = await response.json();
    state.textContent = config.ready ? 'READY · ON DEMAND' : 'KEY MISSING';
    state.classList.toggle('connected', Boolean(config.ready));
    detail.textContent = config.ready
      ? 'Agent API · fast effort · one web search per post · actual cost returned'
      : 'Add PERPLEXITY_API_KEY to ignored .env.local; never put it in browser code.';
  } catch {
    state.textContent = 'LOCAL SERVER OFF';
    detail.textContent = 'Run node server.js to check the local Perplexity connector.';
  }
}

function setup() {
  loadImportedDataset();
  loadLocalWorkspace();
  renderOverview(); renderReels(); renderIdeas(); renderBuildNotes(); renderPipeline();
  renderDatasetSwitcher();
  renderCreators();
  renderApifyAccounts();
  checkApifyConnector();
  checkTranscriptionConnector();
  checkPerplexityConnector();
  document.querySelector('#apify-run-button').addEventListener('click', runApifyPilot);
  document.querySelector('#dataset-switch').addEventListener('click', toggleDatasetSource);
  const initial = location.hash.slice(1);
  if (initial && document.querySelector(`#view-${CSS.escape(initial)}`)) switchView(initial);
  document.querySelectorAll('.nav-item').forEach((el) => el.addEventListener('click', (event) => { event.preventDefault(); switchView(el.dataset.view); }));
  document.querySelectorAll('[data-go]').forEach((el) => el.addEventListener('click', () => switchView(el.dataset.go)));
  document.querySelectorAll('[data-filter-hook]').forEach((el) => el.addEventListener('click', () => { switchView('reels'); document.querySelector('#hook-filter').value = el.dataset.filterHook; renderReels(); }));
  document.querySelector('#reel-search').addEventListener('input', (event) => { searchQuery = event.target.value; renderReels(); });
  document.querySelector('#creator-search').addEventListener('input', (event) => renderCreators(event.target.value));
  document.querySelector('#hook-filter').addEventListener('change', renderReels);
  document.querySelector('#transcription-filter').addEventListener('change', renderReels);
  document.querySelector('#sort-select').addEventListener('change', renderReels);
  document.querySelector('#clear-filters').addEventListener('click', () => { searchQuery = ''; document.querySelector('#reel-search').value = ''; document.querySelector('#hook-filter').value = 'all'; document.querySelector('#transcription-filter').value = 'all'; document.querySelector('#sort-select').value = 'views'; renderReels(); });
  document.querySelector('#mobile-menu').addEventListener('click', () => document.querySelector('#sidebar').classList.toggle('mobile-open'));
  document.querySelector('#modal-close').addEventListener('click', closeModal);
  document.querySelector('#modal-backdrop').addEventListener('click', (event) => { if (event.target.id === 'modal-backdrop') closeModal(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
  ['#run-button', '#run-button-reels', '#pipeline-run-button'].forEach((selector) => document.querySelector(selector).addEventListener('click', () => switchView('pipeline')));
  document.querySelector('#source-button').addEventListener('click', () => openInfo('Data sources & provenance', '<p>Creator post metrics and excerpts in the reference view come from your screenshots, captured 03 Jul 2026. Full Reel files and transcripts were not in that capture.</p><p>Public GitHub search runs without a key and caches results locally. Apify Reel collection is available from the Pipeline view when the local server has a token. Each run is manual and capped. The hosted site does not expose the Apify token or run endpoint.</p><p>Eligible Reel videos can be transcribed locally with faster-whisper; no transcription API key is used. Perplexity tool research is still disconnected. Imported or collected posts show their source and collection date; unknown metrics stay uncollected rather than being guessed.</p>'));
  document.querySelector('#help-button').addEventListener('click', () => openInfo('Built for useful experiments', '<p>TrendLab studies successful creator formats and emerging tools, then helps turn the useful overlap into content grounded in a real build.</p><p>It is designed for faceless, value-first publishing. The dashboard can suggest structures; it cannot verify a claim or substitute for actually trying a tool.</p><p>Creator views are raw counts until comparable account baselines and time windows are collected. Do not read the source screenshot aggregates as evidence of relative performance.</p>'));
  document.querySelector('#dismiss-notice').addEventListener('click', () => document.querySelector('.notice-bar').remove());
  document.querySelector('#repo-search-button').addEventListener('click', searchRepositories);
  document.querySelector('#repo-settings').addEventListener('click', () => openInfo('GitHub radar', '<p>Search runs only when you press Search GitHub. The query goes to GitHub’s public repository search endpoint; the last successful result is cached in this browser for 30 minutes.</p><p>Unauthenticated search is limited by GitHub and can temporarily return a rate-limit or network error. No automatic retry is performed.</p><p>Star totals come from GitHub. A star change appears only after this browser has saved two matching queries at least a day apart; it is an observed difference, not a causal or viral-growth claim.</p>'));
  document.querySelector('#repo-query').addEventListener('keydown', (event) => { if (event.key === 'Enter') document.querySelector('#repo-search-button').click(); });
  document.querySelector('#add-idea-button').addEventListener('click', () => openBuildNoteForm());
  document.querySelector('#add-creator').addEventListener('click', openCreatorForm);
  document.querySelector('#add-experiment').addEventListener('click', () => openBuildNoteForm());
  const recentDate = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  document.querySelector('#repo-query').value = `AI developer tool created:>=${recentDate} stars:>5`;
}

setup();

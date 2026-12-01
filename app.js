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
const STORAGE_KEY = 'keolgen-signal-desk-import-v1';
let customDataset = null;
let currentHookFilter = 'all';
let searchQuery = '';
let currentView = 'overview';
let toastTimer;

const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const reels = () => customDataset?.reels || REFERENCE_REELS;
const hooks = () => customDataset?.hooks || HOOKS;
const summary = () => customDataset?.summary || REFERENCE_SUMMARY;
const number = (value) => Number(value || 0).toLocaleString('en-US');

function renderFreshness() {
  const date = new Date(`${summary().captureDate}T00:00:00Z`);
  const days = Math.max(0, Math.floor((Date.now() - date.getTime()) / 86400000));
  const label = customDataset ? `Imported data · ${days}d old` : `Reference data · ${days}d old`;
  document.querySelector('#freshness-label').textContent = label;
  document.querySelector('#freshness-label').parentElement.title = `Last observed ${summary().captureDate} · ${days} days old · source: ${customDataset?.source || 'user-provided screenshots'}`;
}

function renderOverview() {
  const info = summary();
  document.querySelector('#stat-reels').textContent = number(info.reelCount);
  document.querySelector('#stat-views').textContent = number(info.totalViews);
  document.querySelector('.account-name').textContent = info.topAccount || 'Unavailable';
  document.querySelector('.stat-card.top-account-card .stat-bottom span').textContent = `${number(info.topAccountViews)} views in source`;
  document.querySelector('#reel-count-nav').textContent = number(info.reelCount);
  const sortedHooks = [...hooks()].sort((a, b) => b.count - a.count);
  const maxHook = Math.max(1, ...sortedHooks.map((h) => Number(h.count) || 0));
  document.querySelector('#hook-list').innerHTML = sortedHooks.map((hook) => `
    <div class="hook-row" title="${esc(hook.note || '')}">
      <span class="hook-name">${esc(hook.label)}</span>
      <span class="hook-track"><span class="hook-fill" style="width:${Math.max(3, (hook.count / maxHook) * 100)}%"></span></span>
      <span class="hook-value">${number(hook.count)}</span>
    </div>`).join('');
  const mostViewed = [...reels()].sort((a, b) => b.views - a.views).slice(0, 3);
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
  document.querySelector('.hook-lead').textContent = leadHook?.label || 'Unavailable';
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
  const matches = REFERENCE_CREATORS.filter((creator) => creator.account.toLowerCase().includes(normalized));
  if (!matches.length) {
    list.innerHTML = '<div class="empty-filter">No named creator matches this search. The source screenshot has one additional account whose name is not visible.</div>';
    return;
  }
  list.innerHTML = `<div class="creator-row creator-row-header"><span>ACCOUNT</span><span>REFERENCE VALUE</span><span>LAST OBSERVED</span><span></span></div>` + matches.map((creator) => `
    <button class="creator-row" data-account="${esc(creator.account)}" title="${esc(creator.sourceLabel)} · source: supplied screenshot">
      <span class="creator-name"><i>${esc(creator.account.slice(1, 2).toUpperCase())}</i><b>${esc(creator.account)}</b><small>${esc(creator.sourceLabel)}</small></span>
      <span class="creator-value">${creator.value == null ? '<em>Not shown</em>' : `${number(creator.value)}${creator.unit ? ` <small>${esc(creator.unit)}</small>` : ''}`}</span>
      <span class="creator-date">${esc(creator.captureDate)}<small>reference</small></span>
      <span class="creator-open">View posts ↗</span>
    </button>`).join('');
  list.querySelectorAll('.creator-row:not(.creator-row-header)').forEach((row) => row.addEventListener('click', () => {
    searchQuery = row.dataset.account;
    document.querySelector('#reel-search').value = searchQuery;
    switchView('reels');
  }));
}

function renderReels() {
  const query = searchQuery.trim().toLowerCase();
  const hook = document.querySelector('#hook-filter').value;
  const sort = document.querySelector('#sort-select').value;
  const all = [...reels()];
  const filtered = all.filter((post) => {
    const matchesHook = hook === 'all' || post.hook === hook;
    const haystack = [post.account, post.title, post.hookText, ...(post.toolMentions || [])].join(' ').toLowerCase();
    return matchesHook && (!query || haystack.includes(query));
  }).sort((a, b) => {
    if (sort === 'engagement') return (b.likes + b.comments) - (a.likes + a.comments);
    if (sort === 'score') return (b.score ?? -1) - (a.score ?? -1);
    if (sort === 'recent') return new Date(b.captureDate) - new Date(a.captureDate);
    return b.views - a.views;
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
        <div class="poster-bar"><span>${esc(post.account)}</span><span>REFERENCE</span></div>
        <div class="poster-copy">${esc(post.title)}</div>
        <div class="poster-note">LOCAL PREVIEW SLOT · ORIGINAL VIDEO NOT COLLECTED</div><span class="poster-play">▷</span>
      </div>
      <div class="reel-card-body">
        <div class="reel-card-top"><span class="reel-account">COLLECTED ${esc(post.captureDate || 'DATE UNKNOWN')}</span><span class="score-pill ${post.score == null ? 'unknown-score' : ''}">${post.score == null ? 'HOOK N/A' : `HOOK ${esc(post.score)}/10 · SOURCE`}</span></div>
        <div class="hook-pill">${esc(hookLabel(post.hook).toUpperCase())}${post.confidence?.includes('inferred') ? ' · INFERRED' : ''}</div>
        <h3 class="reel-title">${esc(post.title)}</h3>
        <div class="reel-metrics"><span>${number(post.views)}<small> views</small></span><span>${number(post.likes)}<small> likes</small></span><span>${number(post.comments)}<small> comments</small></span></div>
        <div class="reel-card-footer"><span>${esc(post.account)}</span><span class="open-detail">Inspect ↗</span></div>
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
  const metricWarning = post.metricBasis ? `Comparison basis: ${esc(post.metricBasis)}.` : 'Raw count only; no creator baseline is available in this reference capture, so these posts are not ranked against one another as relative outliers.';
  document.querySelector('#modal-content').innerHTML = `
    <div class="modal-layout">
      <div class="modal-preview ${posterClass(post)}">
        <div class="poster-art"><span class="poster-source">${esc(post.account)} · ${esc(postDate)}</span><span class="poster-title">${esc(post.title)}</span><span class="preview-unavailable">ORIGINAL VIDEO NOT IN SOURCE</span></div>
        <video controls playsinline preload="none" ${post.videoUrl ? `src="${esc(post.videoUrl)}"` : 'hidden'}></video>
      </div>
      <div class="modal-content">
        <div class="modal-account">${esc(post.account)} · COLLECTED ${esc(postDate)}</div><h2 id="modal-title">${esc(post.title)}</h2>
        <div class="modal-badges"><span class="hook-pill">${esc(hookLabel(post.hook).toUpperCase())}${post.confidence?.includes('inferred') ? ' · INFERRED' : ''}</span><span class="score-pill ${post.score == null ? 'unknown-score' : ''}">${post.score == null ? 'HOOK SCORE N/A' : `HOOK SCORE ${esc(post.score)}/10 · SOURCE RATING`}</span></div>
        <div class="modal-stats"><div class="modal-stat"><span>VIEWS</span><b>${number(post.views)}</b></div><div class="modal-stat"><span>LIKES</span><b>${number(post.likes)}</b></div><div class="modal-stat"><span>COMMENTS</span><b>${number(post.comments)}</b></div></div>
        <section class="detail-section"><h3>HOOK · ${esc(post.excerptType || 'SOURCE EXCERPT')}</h3><span class="alignment-label">Transcript alignment: ${post.transcript ? 'verified against transcript' : 'not verifiable · screenshot excerpt only'}</span><p>${esc(post.hookText || 'No hook excerpt available in source.')}</p></section>
        <section class="detail-section"><h3>HOOK LABEL · ${esc(post.confidence || 'Source label; confidence unavailable')}</h3><p>${esc(hook?.note || 'No taxonomy definition available.')}</p></section>
        ${post.excerpt ? `<section class="detail-section"><h3>VISIBLE CONTEXT</h3><p>${esc(post.excerpt)}</p></section>` : ''}
        <section class="detail-section"><h3>TOOLS MENTIONED · PERPLEXITY RESEARCH</h3><p>${(post.toolMentions || []).length ? `Transcript-visible mentions: ${post.toolMentions.map(esc).join(', ')}. ${post.toolsSummary ? esc(post.toolsSummary) : 'Plain-language tool summaries and use cases have not been researched yet; Perplexity is not connected.'}` : 'No tool mentions confirmed. Transcription and Perplexity research have not run.'}</p></section>
        <section class="detail-section"><h3>KEOLGEN ANGLE · DRAFT FOR REVIEW</h3><div class="detail-callout">${esc(post.idea || 'Try this pattern only when there is a real experiment or result to share. Add your project context before drafting.')}</div></section>
        <p class="modal-provenance">Source: ${esc(post.source || customDataset?.source || 'Local import')} · collection date: ${esc(postDate)} · ${metricWarning}</p>
      </div>
    </div>`;
  const video = document.querySelector('.modal-preview video');
  if (post.videoUrl && video) {
    video.hidden = false;
    video.previousElementSibling.style.display = 'none';
    video.addEventListener('error', () => { video.hidden = true; video.previousElementSibling.style.display = ''; showToast('Video preview could not be loaded.'); }, { once: true });
  }
  openModal();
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
  document.querySelector('#modal-content').innerHTML = `<div class="info-modal-content"><span class="panel-kicker">KEOLGEN SIGNAL DESK</span><h2 id="modal-title">${esc(title)}</h2><p>${body}</p><div class="modal-provenance">No provider credentials are stored in this static frontend. Add a local backend before connecting paid APIs.</div><div class="info-actions"><button class="outline-button" id="modal-import">Import local JSON</button><button class="run-button" id="info-close">${esc(actionLabel)}</button></div><input id="json-import" type="file" accept="application/json,.json" hidden /></div>`;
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
      if (!payload || !Array.isArray(payload.reels) || !payload.summary || !payload.summary.captureDate) throw new Error('Expected { summary: { captureDate }, reels: [] }.');
      for (const [index, item] of payload.reels.entries()) {
        if (!item.id || !item.title || !item.account || !item.captureDate || !item.source || !Number.isFinite(Number(item.views))) throw new Error(`Reel ${index + 1} needs id, title, account, captureDate, source, and numeric views.`);
      }
      customDataset = { summary: payload.summary, hooks: Array.isArray(payload.hooks) ? payload.hooks : HOOKS, reels: payload.reels, source: file.name };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customDataset));
      renderOverview(); renderReels(); renderIdeas(); closeModal(); switchView('reels');
      showToast(`Imported ${customDataset.reels.length} records from ${file.name}.`);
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
      if (Array.isArray(parsed.reels) && parsed.summary?.captureDate) customDataset = parsed;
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
      <footer><span>${number(post.views)} raw views · source capture</span><span>Draft signal ↗</span></footer>
    </article>`).join('') : '<div class="signal-card"><h3>No signals yet</h3><p>Import creator posts after a research run. Ideas will appear here only when source evidence exists.</p></div>';
  document.querySelectorAll('.signal-card').forEach((el) => el.addEventListener('click', () => openPost(el.dataset.postId)));
}

function renderPipeline() {
  const stages = [
    ['▶', 'Collect Reels', 'Apify · fetch recent posts, metrics, account and source URLs.', 'API · gated'],
    ['⊟', 'Deduplicate', 'Local hash + platform ID; skip posts already observed.', 'LOCAL'],
    ['◇', 'Score & gate', 'Compare within account and a consistent collection window.', 'LOCAL'],
    ['♬', 'Transcribe passers', 'Scribe only when the score meets the threshold.', 'API · PASS ≥ 7'],
    ['⌕', 'Research tools', 'Perplexity only when a passed transcript names a tool.', 'API · ON DEMAND'],
  ];
  document.querySelector('#pipeline-stages').innerHTML = stages.map((stage, index) => `
    <article class="stage-card panel"><div class="stage-top"><span class="stage-icon">${stage[0]}</span><span class="stage-cost">${stage[3]}</span></div><h3>${stage[1]}</h3><p>${stage[2]}</p>${index < stages.length - 1 ? '<span class="stage-arrow">→</span>' : ''}</article>`).join('');
  const providers = [
    ['A', 'Apify', 'Collect only configured creator accounts and recent posts. Deduplicate before downloading media.', 'Scrape Reels', 'API token'],
    ['S', 'Scribe', 'Transcribe only posts that clear the score gate. Skip existing transcripts.', 'Transcription API', 'API key'],
    ['P', 'Perplexity', 'Research only detected tool names from passed transcripts. Cache summaries by tool/version.', 'Tool research', 'API key'],
  ];
  document.querySelector('#provider-grid').innerHTML = providers.map(([mark, name, desc, task, key]) => `
    <article class="provider-card panel"><div class="provider-head"><span class="provider-logo">${mark}</span><b>${name}</b><span class="provider-state">NOT CONNECTED</span></div><p>${desc}</p><div class="provider-setup"><span>${task} · ${key} missing</span><button type="button" data-provider="${name}">Setup later</button></div></article>`).join('');
  document.querySelectorAll('[data-provider]').forEach((button) => button.addEventListener('click', () => showToast(`${button.dataset.provider} credentials are not configured. No call was made.`)));
}

function setup() {
  loadImportedDataset();
  renderOverview(); renderReels(); renderIdeas(); renderPipeline();
  renderCreators();
  const initial = location.hash.slice(1);
  if (initial && document.querySelector(`#view-${CSS.escape(initial)}`)) switchView(initial);
  document.querySelectorAll('.nav-item').forEach((el) => el.addEventListener('click', (event) => { event.preventDefault(); switchView(el.dataset.view); }));
  document.querySelectorAll('[data-go]').forEach((el) => el.addEventListener('click', () => switchView(el.dataset.go)));
  document.querySelectorAll('[data-filter-hook]').forEach((el) => el.addEventListener('click', () => { switchView('reels'); document.querySelector('#hook-filter').value = el.dataset.filterHook; renderReels(); }));
  document.querySelector('#reel-search').addEventListener('input', (event) => { searchQuery = event.target.value; renderReels(); });
  document.querySelector('#creator-search').addEventListener('input', (event) => renderCreators(event.target.value));
  document.querySelector('#hook-filter').addEventListener('change', renderReels);
  document.querySelector('#sort-select').addEventListener('change', renderReels);
  document.querySelector('#clear-filters').addEventListener('click', () => { searchQuery = ''; document.querySelector('#reel-search').value = ''; document.querySelector('#hook-filter').value = 'all'; document.querySelector('#sort-select').value = 'views'; renderReels(); });
  document.querySelector('#mobile-menu').addEventListener('click', () => document.querySelector('#sidebar').classList.toggle('mobile-open'));
  document.querySelector('#modal-close').addEventListener('click', closeModal);
  document.querySelector('#modal-backdrop').addEventListener('click', (event) => { if (event.target.id === 'modal-backdrop') closeModal(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
  const noCredentials = () => showToast('No provider credentials are configured. API calls are intentionally disabled.');
  ['#run-button', '#run-button-reels', '#pipeline-run-button'].forEach((selector) => document.querySelector(selector).addEventListener('click', noCredentials));
  document.querySelector('#source-button').addEventListener('click', () => openInfo('Data sources & provenance', '<p>Creator post metrics and excerpts on this screen come only from your reference screenshots, captured 03 Jul 2026. No Reel video files, full transcripts, creator account configuration, or live scrape results are available yet.</p><p>Import a local JSON research run to replace the visible records. Every imported post must include a source and collection date so its provenance and freshness stay visible.</p><p>Planned connectors: Apify for collection, Scribe for transcription after the quality gate, and Perplexity for tool research on passed transcripts. GitHub public search remains disconnected.</p>'));
  document.querySelector('#help-button').addEventListener('click', () => openInfo('Built for useful experiments', '<p>Keolgen Signal Desk studies successful creator formats and emerging tools, then helps turn the useful overlap into content grounded in a real build.</p><p>It is designed for faceless, value-first publishing. The dashboard can suggest structures; it cannot verify a claim or substitute for actually trying a tool.</p><p>Creator views are raw counts until comparable account baselines and time windows are collected. Do not read the source screenshot aggregates as evidence of relative performance.</p>'));
  document.querySelector('#dismiss-notice').addEventListener('click', () => document.querySelector('.notice-bar').remove());
  document.querySelector('#repo-search-button').addEventListener('click', () => showToast('GitHub connector is a placeholder. No network call was made.'));
  document.querySelector('#repo-settings').addEventListener('click', () => openInfo('GitHub radar setup', '<p>The first connector can use GitHub public search without a key. It should rank repositories by recent creation, star delta, and recent activity, while keeping the collection time and query attached to each result.</p><p>LLM summaries should run only when you open a chosen repo. No repo summaries or search calls are active in this frontend.</p>'));
  document.querySelector('#pipeline-from-repos').addEventListener('click', () => switchView('pipeline'));
  document.querySelector('#repo-query').addEventListener('keydown', (event) => { if (event.key === 'Enter') document.querySelector('#repo-search-button').click(); });
  document.querySelector('#add-idea-button').addEventListener('click', () => openInfo('Add a real build note', '<p>Capture the project, repo/tool you tried, what changed, what failed, and one result you can show. A future automation can use this note to draft a short script and captions.</p><p>This front-end does not save new notes yet; add a local storage/backend path before using it as a planning database.</p>'));
  document.querySelector('#add-creator').addEventListener('click', () => openInfo('Add a creator source', '<p>Creator names visible in the screenshots are reference-only. Configuring an account will be local once the Apify connector is wired; nothing is being scraped now.</p><p>Store the platform handle, Apify actor/input, source platform, added date, and enabled status. Collect a consistent time window before comparing that creator against others.</p>'));
  document.querySelector('#add-experiment').addEventListener('click', () => showToast('Experiment notes are not saved yet. Add a real build log after backend setup.'));
}

setup();

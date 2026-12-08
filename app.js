/* ==========================================================================
   THE FAMILY ARCHIVE — EIGHT GENERATIONS (1795–PRESENT)
   Interactive Engine: Curtain, Living Climb-Up Tree, Bloodline Glow,
   Brass Magnifying Loupe, Antique-Brass Migration Map & Bound Ledger
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.FAMILY_DATA || window.TREE_DATA;
  if (!DATA) return;

  const PEOPLE = DATA.people;
  const LAYOUT = DATA.layout;
  const STORIES = DATA.stories || [];
  const CITATIONS = DATA.citations || [];
  const FRONTIER = DATA.frontier || [];
  const MIGRATIONS = DATA.migrations || { places: [], routes: [] };

  const ROMAN = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V', 6: 'VI', 7: 'VII', 8: 'VIII', 9: 'IX' };
  const GEN_ERA = {
    1: { kicker: 'Generation I · The Next Generation', title: 'Louis & Poppy Morton', hint: 'Scroll up to climb through nine generations · Click any name to inspect' },
    2: { kicker: 'Generation II · Present Anchor', title: 'James Morton & Siobhan Crompton', hint: 'Direct research anchor & spouse uniting nine documented generations (1771–Present)' },
    3: { kicker: 'Generation III · Parents & Siblings', title: 'Swansea & Memory', hint: 'Andrew, Gloria, Brian, Susan (1951), Graham, Royston & David Westron · Jayne, Stuart, Claire & Christopher Morton' },
    4: { kicker: 'Generation IV · Postwar South Wales', title: 'Swansea, Cheltenham & Pontardulais', hint: 'Fred Westron (1925–83) & Betty Bray (m. 1946) · Dayton Morton & Carol Davies · Andrew, Craig, Brian & Elaine' },
    5: { kicker: 'Generation V · 1884 – 1995', title: 'Liverpool, Swansea & Burma', hint: 'Arthur Alexander Westron (1886) & Annie Louisa Ledster · Jimmy Morton & Violet Skyrme · L/Bdr. Gareth Davies & Rosemary Isaac' },
    6: { kicker: 'Generation VI · 1854 – 1987', title: 'Falmouth, London & Swansea', hint: 'Richard Henry Westron & Alice Davies · John Ledster · Bdr. Gordon Morton & Marjorie Newman · Trevor Skyrme & Gladys Tucker · Davies & Isaac' },
    7: { kicker: 'Generation VII · 1822 – 1955', title: 'Cornish Artist, Leominster, Skyrme & Tinplate Valley', hint: 'Artist/Steward Richard A. Westron & 6 Falmouth Siblings · Robert & Rebecca Ledster · Henry Morton & Helen Key · Thomas R. Skyrme & Edward Isaac' },
    8: { kicker: 'Generation VIII · 1795 – 1877', title: 'Falmouth, Helston, Polesworth & Polwarth', hint: 'Richard Westron & Susanna Turner (1795 Falmouth) · Henry Burton (Helston) · Henry Morton & Sarah Atkins (1840) · Key & Virtue' },
    9: { kicker: 'Generation IX · 1771 – 1795 Canopy', title: 'Nathanael Westron & Anna Maria Warren · John Turner & Susanna Lower', hint: 'Earliest verified ancestors — Falmouth 1795 Westron marriage (Cullompton/Halberton Devon clan clue) & Talland 1771 Turners' }
  };

  /* ------------------------------------------------------------------------
     APPLICATION STATE
     ------------------------------------------------------------------------ */
  const state = {
    view: 'cover',
    theme: localStorage.getItem('archive-theme') || 'darkroom',
    treeMode: 'climb',       // 'climb' | 'free'
    activeGen: 1,            // 1..8 (Gen 1 at bottom trunk, climbing UP to Gen 8)
    climbPos: 0,             // Continuous 0.0 (Cover) -> 1.0 (Gen I) -> 8.0 (Gen VIII)
    climbTarget: 0,
    magnetTimer: null,
    activeBranch: 'all',     // 'all' | 'morton' | 'davies' | 'paternal'
    selectedPerson: null,
    hoveredPerson: null,
    scale: 0.72,
    tx: 0,
    ty: 0,
    targetScale: 0.72,
    targetTx: 0,
    targetTy: 0,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    stageStartX: 0,
    stageStartY: 0,
    touchStartY: null,
    expandedGroups: new Set(),
    activeLayout: null,
    activeStoryIdx: 0,
    storyPhotoMode: 'full',  // 'full' | 'closeup' | 'loupe'
    activeMapPlace: 'pontardulais',
    activeMapRegion: 'all',
    ledgerCat: 'all',
    ledgerQuery: ''
  };

  const DAVIES_ISAAC_IDS = new Set([
    'louis_morton', 'poppy_morton',
    'carol', 'andrew_davies', 'craig_davies', 'brian_davies', 'elaine_davies',
    'gareth_davies', 'joan_isaac', 'thomas_arthur_davies', 'agnes_roberts',
    'arthur_isaac', 'sarah_rees', 'edward_isaac', 'sarah_roach'
  ]);
  const MORTON_KEY_IDS = new Set([
    'louis_morton', 'poppy_morton',
    'james', 'jayne', 'stuart', 'claire', 'christian', 'dayton',
    'gordon_jimmy', 'violet', 'gordon_ll', 'marjorie', 'trevor_skyrme',
    'gladys_tucker', 'thomas_skyrme', 'margaretta_perkins',
    'henry_morton', 'helen_morton', 'henry_sarah', 'key_parents'
  ]);
  const PATERNAL_IDS = new Set([
    'louis_morton', 'poppy_morton',
    'james', 'andrew', 'gloria_westron', 'brian_westron', 'susan_westron',
    'graham_westron', 'royston_westron', 'david_westron',
    'fred', 'betty', 'arthur', 'annie',
    'richard_henry_westron', 'alice_jane_davies', 'john_ledster', 'elizabeth_lewis',
    'richard_alex_westron', 'mary_ann_burton', 'robert_ledster', 'rebecca_ledster',
    'cornwall_westron', 'henry_burton', 'nathanael_westron_anna_warren', 'john_turner_susanna_lower'
  ]);

  /* ------------------------------------------------------------------------
     STRICT PLANAR TOPOLOGY FOR ALL 133 VERIFIED LIVES (ZERO CROSSINGS)
     ------------------------------------------------------------------------ */
  const DIRECT_W = LAYOUT.cardW || 232;
  const EXT_W = 186;
  const COUPLE_GAP = 22;
  const SIB_GAP = 14;
  const UNIT_GAP = 34;

  const ALL_SIBLING_GROUPS = [
    'arthur+annie',
    'sidney_westron',
    'paul_westron',
    'mark_westron',
    'john_ledster+elizabeth_lewis',
    'richard_henry_westron+alice_jane_davies',
    'richard_alex_westron+mary_ann_burton',
    'mary_jane_westron',
    'bessie_burton_westron',
    'cornwall_westron',
    'helen_maria_westron',
    'cecilia_jane_westron',
    'robert_ledster+rebecca_ledster',
    'gordon_ll+marjorie',
    'trevor_skyrme+gladys_tucker',
    'arthur_isaac+sarah_rees',
    'henry_morton+helen_morton',
    'thomas_skyrme+margaretta_perkins',
    'edward_isaac+sarah_roach',
    'henry_sarah'
  ];

  // Nested collateral groups require their parent branch group to be expanded
  const GROUP_PARENT_GROUP = {
    helen_maria_westron: 'cornwall_westron',
    cecilia_jane_westron: 'cornwall_westron',
    mary_jane_westron: 'richard_alex_westron+mary_ann_burton',
    bessie_burton_westron: 'richard_alex_westron+mary_ann_burton',
    sidney_westron: 'arthur+annie',
    paul_westron: 'sidney_westron',
    mark_westron: 'paul_westron'
  };

  function isGroupVisible(groupKey, expandedSet) {
    if (!groupKey) return true;
    let cur = groupKey;
    const seen = new Set();
    while (cur) {
      if (seen.has(cur) || !expandedSet.has(cur)) return false;
      seen.add(cur);
      cur = GROUP_PARENT_GROUP[cur] || null;
    }
    return true;
  }

  const PLANAR_ROWS = {
    9: [
      { ids: ['nathanael_westron_anna_warren'] },
      { ids: ['john_turner_susanna_lower'] }
    ],
    8: [
      { ids: ['cornwall_westron'] },
      { ids: ['henry_burton'] },
      { ids: ['henry_sarah'] },
      { ids: ['key_parents'] }
    ],
    7: [
      { ids: ['nathaniel_james_westron'], group: 'cornwall_westron' },
      { ids: ['helen_maria_westron'], group: 'cornwall_westron' },
      { ids: ['susan_turner_westron'], group: 'cornwall_westron' },
      { ids: ['john_william_turner_westron'], group: 'cornwall_westron' },
      { ids: ['james_turner_westron'], group: 'cornwall_westron' },
      { ids: ['cecilia_jane_westron'], group: 'cornwall_westron' },
      { ids: ['richard_alex_westron', 'mary_ann_burton'] },
      { ids: ['robert_ledster', 'rebecca_ledster'] },
      { ids: ['thomas_morton_1842'], group: 'henry_sarah' },
      { ids: ['henry_morton', 'helen_morton'] },
      { ids: ['thomas_skyrme', 'margaretta_perkins'] },
      { ids: ['edward_isaac', 'sarah_roach'] }
    ],
    6: [
      { ids: ['robert_james_brobson'], group: 'helen_maria_westron' },
      { ids: ['helen_m_brobson'], group: 'helen_maria_westron' },
      { ids: ['richard_thomas_brobson'], group: 'helen_maria_westron' },
      { ids: ['hannah_matilda_brobson'], group: 'helen_maria_westron' },
      { ids: ['walter_john_brobson'], group: 'helen_maria_westron' },
      { ids: ['edwin_brobson'], group: 'helen_maria_westron' },
      { ids: ['james_frederick_horn'], group: 'cecilia_jane_westron' },
      { ids: ['cecilia_horn'], group: 'cecilia_jane_westron' },
      { ids: ['mary_a_horn'], group: 'cecilia_jane_westron' },
      { ids: ['mary_jane_westron'], group: 'richard_alex_westron+mary_ann_burton' },
      { ids: ['thomas_john_burton_westron'], group: 'richard_alex_westron+mary_ann_burton' },
      { ids: ['bessie_burton_westron'], group: 'richard_alex_westron+mary_ann_burton' },
      { ids: ['helen_turner_westron'], group: 'richard_alex_westron+mary_ann_burton' },
      { ids: ['henrietta_nicholls_westron'], group: 'richard_alex_westron+mary_ann_burton' },
      { ids: ['richard_henry_westron', 'alice_jane_davies'] },
      { ids: ['william_robert_ledster'], group: 'robert_ledster+rebecca_ledster' },
      { ids: ['elizabeth_rebecca_ledster'], group: 'robert_ledster+rebecca_ledster' },
      { ids: ['louisa_ledster'], group: 'robert_ledster+rebecca_ledster' },
      { ids: ['thomas_henry_ledster'], group: 'robert_ledster+rebecca_ledster' },
      { ids: ['john_ledster', 'elizabeth_lewis'] },
      { ids: ['george_henry_morton'], group: 'henry_morton+helen_morton' },
      { ids: ['jessie_mary_morton'], group: 'henry_morton+helen_morton' },
      { ids: ['james_morton_1881'], group: 'henry_morton+helen_morton' },
      { ids: ['william_john_morton'], group: 'henry_morton+helen_morton' },
      { ids: ['sarah_helen_morton'], group: 'henry_morton+helen_morton' },
      { ids: ['hilda_margaret_morton'], group: 'henry_morton+helen_morton' },
      { ids: ['elsie_virtue_morton'], group: 'henry_morton+helen_morton' },
      { ids: ['gordon_ll', 'marjorie'] },
      { ids: ['john_cecil_skyrme'], group: 'thomas_skyrme+margaretta_perkins' },
      { ids: ['margretta_louisa_skyrme'], group: 'thomas_skyrme+margaretta_perkins' },
      { ids: ['ethany_adeline_skyrme'], group: 'thomas_skyrme+margaretta_perkins' },
      { ids: ['trevor_skyrme', 'gladys_tucker'] },
      { ids: ['thomas_arthur_davies', 'agnes_roberts'] },
      { ids: ['arthur_isaac', 'sarah_rees'] },
      { ids: ['sarah_ann_isaac'], group: 'edward_isaac+sarah_roach' },
      { ids: ['elizabeth_isaac_1877'], group: 'edward_isaac+sarah_roach' },
      { ids: ['ivor_isaac_1879'], group: 'edward_isaac+sarah_roach' },
      { ids: ['rosetta_isaac'], group: 'edward_isaac+sarah_roach' },
      { ids: ['sophia_isaac'], group: 'edward_isaac+sarah_roach' }
    ],
    5: [
      { ids: ['ethel_homer'], group: 'mary_jane_westron' },
      { ids: ['hattie_homer'], group: 'mary_jane_westron' },
      { ids: ['helen_homer_pendleton'], group: 'bessie_burton_westron' },
      { ids: ['bessie_b_pendleton'], group: 'bessie_burton_westron' },
      { ids: ['ethel_maude_pendleton'], group: 'bessie_burton_westron' },
      { ids: ['lionel_ernest_westron'], group: 'richard_henry_westron+alice_jane_davies' },
      { ids: ['arthur', 'annie'] },
      { ids: ['rebecca_ledster_1874'], group: 'john_ledster+elizabeth_lewis' },
      { ids: ['elizabeth_ledster_1876'], group: 'john_ledster+elizabeth_lewis' },
      { ids: ['mary_hannah_ledster'], group: 'john_ledster+elizabeth_lewis' },
      { ids: ['sarah_jane_ledster'], group: 'john_ledster+elizabeth_lewis' },
      { ids: ['frances_ledster'], group: 'john_ledster+elizabeth_lewis' },
      { ids: ['robert_john_ledster'], group: 'john_ledster+elizabeth_lewis' },
      { ids: ['thomas_ledster_1893'], group: 'john_ledster+elizabeth_lewis' },
      { ids: ['william_henry_ledster'], group: 'john_ledster+elizabeth_lewis' },
      { ids: ['eunice_rosamond_ledster'], group: 'john_ledster+elizabeth_lewis' },
      { ids: ['john_thomas_ledster'], group: 'john_ledster+elizabeth_lewis' },
      { ids: ['hilda_m_morton_1919'], group: 'gordon_ll+marjorie' },
      { ids: ['john_d_morton'], group: 'gordon_ll+marjorie' },
      { ids: ['jean_c_morton'], group: 'gordon_ll+marjorie' },
      { ids: ['gordon_jimmy', 'violet'] },
      { ids: ['kenneth_skyrme'], group: 'trevor_skyrme+gladys_tucker' },
      { ids: ['richard_r_skyrme'], group: 'trevor_skyrme+gladys_tucker' },
      { ids: ['gareth_davies', 'joan_isaac'] },
      { ids: ['ivor_isaac_1923'], group: 'arthur_isaac+sarah_rees' },
      { ids: ['richard_j_isaac'], group: 'arthur_isaac+sarah_rees' },
      { ids: ['elizabeth_isaac_c1926'], group: 'arthur_isaac+sarah_rees' }
    ],
    4: [
      { ids: ['alice_westron'], group: 'arthur+annie' },
      { ids: ['ernest_westron'], group: 'arthur+annie' },
      { ids: ['sidney_westron'], group: 'arthur+annie' },
      { ids: ['henry_j_westron'], group: 'arthur+annie' },
      { ids: ['beryl_westron'], group: 'arthur+annie' },
      { ids: ['fred', 'betty'] },
      { ids: ['dayton', 'carol'] },
      { ids: ['andrew_davies'] },
      { ids: ['craig_davies'] },
      { ids: ['brian_davies'] },
      { ids: ['elaine_davies'] }
    ],
    3: [
      { ids: ['paul_westron'], group: 'sidney_westron' },
      { ids: ['sheila_a_westron'], group: 'sidney_westron' },
      { ids: ['eileen_m_westron'], group: 'sidney_westron' },
      { ids: ['mary_westron'], group: 'sidney_westron' },
      { ids: ['gloria_westron'] },
      { ids: ['brian_westron'] },
      { ids: ['susan_westron'] },
      { ids: ['graham_westron'] },
      { ids: ['royston_westron'] },
      { ids: ['david_westron'] },
      { ids: ['andrew', 'jayne'] },
      { ids: ['stuart'] },
      { ids: ['claire'] },
      { ids: ['christian'] }
    ],
    2: [
      { ids: ['mark_westron'], group: 'paul_westron' },
      { ids: ['alison_westron'], group: 'paul_westron' },
      { ids: ['james', 'siobhan_crompton'] }
    ],
    1: [
      { ids: ['kurt_aaron_westron'], group: 'mark_westron' },
      { ids: ['louis_morton'] },
      { ids: ['poppy_morton'] }
    ]
  };

  // Map each extended person id to its parent sibling-group key
  const PERSON_GROUP_MAP = {};
  Object.values(PLANAR_ROWS).forEach(row => {
    row.forEach(u => {
      if (u.group) u.ids.forEach(id => { PERSON_GROUP_MAP[id] = u.group; });
    });
  });

  function computePlanarLayout(expandedGroups) {
    if (!expandedGroups || expandedGroups.size === 0) {
      return { width: LAYOUT.width, positions: LAYOUT.positions };
    }

    const rows = {};
    const unitOf = {};
    const visible = new Set();

    for (let g = 1; g <= 9; g++) {
      rows[g] = PLANAR_ROWS[g]
        .filter(u => isGroupVisible(u.group, expandedGroups))
        .map((u, idx) => {
          const isExt = Boolean(u.group);
          const cardW = isExt ? EXT_W : DIRECT_W;
          const w = u.ids.length === 2 ? (cardW * 2 + COUPLE_GAP) : cardW;
          const obj = { gen: g, idx, ids: u.ids, group: u.group || null, isExt, cardW, w, x: 0 };
          u.ids.forEach(id => { unitOf[id] = obj; visible.add(id); });
          return obj;
        });
    }

    function gapBetween(a, b) {
      if (a.group && b.group && a.group === b.group) return SIB_GAP;
      if (a.group || b.group) return 18;
      return UNIT_GAP;
    }

    // Initial compact centered placement per row
    const rowWidths = {};
    let maxRowW = 0;
    for (let g = 1; g <= 9; g++) {
      let cur = 0;
      rows[g].forEach((u, i) => {
        if (i > 0) cur += gapBetween(rows[g][i - 1], u);
        u.x = cur;
        cur += u.w;
      });
      rowWidths[g] = cur;
      if (cur > maxRowW) maxRowW = cur;
    }
    for (let g = 1; g <= 9; g++) {
      const off = (maxRowW - rowWidths[g]) / 2;
      rows[g].forEach(u => { u.x += off; });
    }

    const px = id => {
      const u = unitOf[id];
      if (!u) return null;
      if (u.ids.length === 1) return u.x + u.w / 2;
      return u.ids[0] === id ? (u.x + u.cardW / 2) : (u.x + u.cardW + COUPLE_GAP + u.cardW / 2);
    };

    // Pool Adjacent Violators isotonic projection: exact L2-optimal non-overlapping positions!
    function solveRowPAV(row, targets) {
      const off = [0];
      for (let i = 1; i < row.length; i++) {
        off[i] = off[i - 1] + row[i - 1].w + gapBetween(row[i - 1], row[i]);
      }
      const blocks = [];
      for (let i = 0; i < row.length; i++) {
        const y = (targets[i] - row[i].w / 2) - off[i];
        blocks.push({ start: i, end: i, sum: y, count: 1 });
        while (blocks.length >= 2) {
          const b = blocks[blocks.length - 1];
          const a = blocks[blocks.length - 2];
          if (a.sum / a.count > b.sum / b.count) {
            a.end = b.end;
            a.sum += b.sum;
            a.count += b.count;
            blocks.pop();
          } else break;
        }
      }
      blocks.forEach(b => {
        const val = b.sum / b.count;
        for (let i = b.start; i <= b.end; i++) {
          row[i].x = val + off[i];
        }
      });
    }

    for (let iter = 0; iter < 28; iter++) {
      for (let g = 8; g >= 1; g--) {
        const row = rows[g];
        const targets = row.map(u => {
          const anchors = [];
          u.ids.forEach(id => {
            const p = PEOPLE[id];
            if (!p) return;
            const visPar = (p.parents || []).filter(pid => visible.has(pid));
            if (visPar.length) {
              anchors.push({ val: visPar.reduce((s, pid) => s + px(pid), 0) / visPar.length, w: 2.0 });
            }
            const visKid = (p.children || []).filter(cid => visible.has(cid));
            if (visKid.length) {
              const xs = visKid.map(cid => px(cid));
              anchors.push({ val: (Math.min(...xs) + Math.max(...xs)) / 2, w: 1.5 });
            }
          });
          if (!anchors.length) return u.x + u.w / 2;
          const wSum = anchors.reduce((s, a) => s + a.w, 0);
          return anchors.reduce((s, a) => s + a.val * a.w, 0) / wSum;
        });
        solveRowPAV(row, targets);
      }

      for (let g = 2; g <= 9; g++) {
        const row = rows[g];
        const targets = row.map(u => {
          const anchors = [];
          u.ids.forEach(id => {
            const p = PEOPLE[id];
            if (!p) return;
            const visKid = (p.children || []).filter(cid => visible.has(cid));
            if (visKid.length) {
              const xs = visKid.map(cid => px(cid));
              anchors.push({ val: (Math.min(...xs) + Math.max(...xs)) / 2, w: 3.0 });
            }
            const visPar = (p.parents || []).filter(pid => visible.has(pid));
            if (visPar.length) {
              anchors.push({ val: visPar.reduce((s, pid) => s + px(pid), 0) / visPar.length, w: 1.2 });
            }
          });
          if (!anchors.length) return u.x + u.w / 2;
          const wSum = anchors.reduce((s, a) => s + a.w, 0);
          return anchors.reduce((s, a) => s + a.val * a.w, 0) / wSum;
        });
        solveRowPAV(row, targets);
      }
    }

    let minX = Infinity, maxX = -Infinity;
    for (let g = 1; g <= 9; g++) {
      rows[g].forEach(u => {
        if (u.x < minX) minX = u.x;
        if (u.x + u.w > maxX) maxX = u.x + u.w;
      });
    }
    const shift = 120 - minX;
    const positions = {};
    for (let g = 1; g <= 9; g++) {
      rows[g].forEach(u => {
        const left = Math.round(u.x + shift);
        if (u.ids.length === 1) {
          positions[u.ids[0]] = { x: left, w: u.cardW };
        } else {
          positions[u.ids[0]] = { x: left, w: u.cardW };
          positions[u.ids[1]] = { x: left + u.cardW + COUPLE_GAP, w: u.cardW };
        }
      });
    }
    return { width: Math.round(maxX - minX + 240), positions };
  }

  /* ------------------------------------------------------------------------
     DOM REFERENCES
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const els = {
    curtain: $('#curtain'),
    curtainYear: $('#curtain-year'),
    masthead: $('#masthead'),
    themeToggle: $('#theme-toggle'),
    themeLabel: $('#theme-switch-label'),
    viewCover: $('#view-cover'),
    coverBackdrop: $('.cover-backdrop'),
    coverContent: $('.cover-content'),
    coverScrollCue: $('#cover-scroll-cue'),
    viewTree: $('#view-tree'),
    viewport: $('#tree-viewport'),
    stage: $('#tree-stage'),
    edgesSvg: $('#tree-edges'),
    nodesWrap: $('#tree-nodes'),
    genRail: $('#gen-rail'),
    eraKicker: $('#era-kicker'),
    eraTitle: $('#era-title'),
    eraHint: $('#era-hint'),
    zoomReadout: $('#zoom-readout'),
    modeClimb: $('#mode-climb'),
    modeFree: $('#mode-free'),
    toggleExpandAll: $('#toggle-expand-all'),
    scopeLabel: $('#scope-label'),
    scopeBadge: $('#scope-badge'),
    folioDrawer: $('#folio-drawer'),
    folioGenTag: $('#folio-gen-tag'),
    folioBody: $('#folio-body'),
    folioClose: $('#folio-close'),
    storiesRail: $('#stories-rail'),
    storyStage: $('#story-stage'),
    storiesTimeline: $('#stories-timeline'),
    mapDossier: $('#map-dossier'),
    ledgerTable: $('#ledger-table'),
    ledgerInput: $('#ledger-filter-input'),
    frontierGrid: $('#frontier-grid'),
    searchModal: $('#search-modal'),
    spotlightInput: $('#spotlight-input'),
    spotlightResults: $('#spotlight-results'),
    lightbox: $('#lightbox'),
    lightboxImg: $('#lightbox-img'),
    lightboxTitle: $('#lightbox-title'),
    lightboxCaption: $('#lightbox-caption')
  };

  /* ------------------------------------------------------------------------
     UTILITIES
     ------------------------------------------------------------------------ */
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function genToRowIndex(gen) {
    // Roots Up: Gen 9 at top (row 0) ... Gen 1 at bottom trunk (row 8)
    return 9 - gen;
  }

  function getActiveLayout() {
    return state.activeLayout || LAYOUT;
  }

  function personRect(id) {
    const p = PEOPLE[id];
    const L = getActiveLayout();
    const pos = L.positions[id];
    if (!p || !pos) return null;
    const x = pos.x;
    const y = LAYOUT.rowStart + genToRowIndex(p.gen) * LAYOUT.rowGap;
    const w = pos.w || LAYOUT.cardW;
    const h = p.portrait ? LAYOUT.cardH + 14 : (p.extended ? LAYOUT.cardH - 10 : LAYOUT.cardH);
    return { x, y, w, h, cx: x + w / 2, cy: y + h / 2, top: y, bottom: y + h };
  }

  function computeBloodline(startId) {
    const set = new Set();
    if (!startId || !PEOPLE[startId]) return set;
    set.add(startId);

    // Walk ancestors up
    const upQ = [startId];
    while (upQ.length) {
      const cur = PEOPLE[upQ.shift()];
      if (!cur) continue;
      (cur.parents || []).forEach(pid => {
        if (PEOPLE[pid] && !set.has(pid)) {
          set.add(pid);
          upQ.push(pid);
        }
      });
    }

    // Walk descendants down
    const downQ = [startId];
    while (downQ.length) {
      const cur = PEOPLE[downQ.shift()];
      if (!cur) continue;
      (cur.children || []).forEach(cid => {
        if (PEOPLE[cid] && !set.has(cid)) {
          set.add(cid);
          downQ.push(cid);
        }
      });
    }

    // Include direct spouse of selected node for marriage clarity
    const sp = PEOPLE[startId].spouse;
    if (sp && PEOPLE[sp]) set.add(sp);
    return set;
  }

  /* ------------------------------------------------------------------------
     CURTAIN PRELOADER
     ------------------------------------------------------------------------ */
  function initCurtain() {
    if (!els.curtain) return;
    const milestones = [1771, 1795, 1840, 1858, 1886, 1914, 1945, 2026];
    let step = 0;
    let dismissed = false;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      els.curtain.classList.add('is-done');
      setTimeout(() => { els.curtain.style.display = 'none'; }, 950);
    };

    els.curtain.addEventListener('click', dismiss);

    const tick = setInterval(() => {
      step++;
      if (step < milestones.length) {
        els.curtainYear.textContent = milestones[step];
      } else {
        clearInterval(tick);
        setTimeout(dismiss, 240);
      }
    }, 200);
  }

  /* ------------------------------------------------------------------------
     THEME MANAGEMENT (DARKROOM <-> LINEN)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme === 'linen' ? 'linen' : 'darkroom';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('archive-theme', state.theme);
    if (els.themeLabel) {
      els.themeLabel.textContent = state.theme === 'darkroom' ? 'Linen' : 'Darkroom';
    }
    if (typeof syncLeafletTheme === 'function') syncLeafletTheme();
  }

  /* ------------------------------------------------------------------------
     VIEW ROUTING & SILKY COVER <-> TREE PARALLAX ENGINE
     ------------------------------------------------------------------------ */
  function setView(viewName, opts = {}) {
    state.view = viewName;

    // Reset cover/tree inline blend styles cleanly whenever jumping to Stories/Map/Ledger
    if (viewName !== 'cover' && viewName !== 'tree') {
      els.viewCover.style.opacity = '';
      els.viewCover.style.pointerEvents = '';
      els.viewTree.classList.remove('is-under-cover');
      els.viewTree.style.opacity = '';
      els.viewTree.style.transform = '';
      $$('.view').forEach(v => v.classList.toggle('is-active', v.id === `view-${viewName}`));
      $$('.mnav-link').forEach(b => b.classList.toggle('is-active', b.dataset.goView === viewName));
      els.masthead.classList.remove('is-over-hero');
      if (viewName === 'map') {
        requestAnimationFrame(() => {
          renderMigrationMap();
        });
      }
      return;
    }

    // Cover <-> Tree live in one unified depth-layered cinema space!
    $$('.view').forEach(v => {
      if (v.id !== 'view-cover' && v.id !== 'view-tree') v.classList.remove('is-active');
    });

    if (viewName === 'cover') {
      state.treeMode = 'climb';
      els.modeClimb.classList.add('is-active');
      els.modeFree.classList.remove('is-active');
      state.climbTarget = 0;
      if (opts.instant) state.climbPos = 0;
      $$('.mnav-link').forEach(b => b.classList.remove('is-active'));
      return;
    }

    // viewName === 'tree'
    $$('.mnav-link').forEach(b => b.classList.toggle('is-active', b.dataset.goView === 'tree'));
    if (opts.personId) {
      ensurePersonVisible(opts.personId);
      state.climbPos = Math.max(state.climbPos, 1);
      state.climbTarget = PEOPLE[opts.personId] ? PEOPLE[opts.personId].gen : 1;
      setTreeMode('free', { silent: true });
      focusPerson(opts.personId, true);
    } else if (opts.mode === 'free') {
      state.treeMode = 'free';
      els.modeClimb.classList.remove('is-active');
      els.modeFree.classList.add('is-active');
      state.climbTarget = 1;
      fitTreeToViewport(true);
    } else {
      state.treeMode = 'climb';
      els.modeClimb.classList.add('is-active');
      els.modeFree.classList.remove('is-active');
      state.climbTarget = Math.max(1, opts.gen || 1);
      updateEraBanner(Math.round(state.climbTarget));
    }
  }

  /* ------------------------------------------------------------------------
     PEDIGREE TREE: INLINE PLANAR EXPANSION & GOLDEN-BRASS SVG BRANCHES
     ------------------------------------------------------------------------ */
  function householdKeyForParents(parents) {
    if (!parents || !parents.length) return null;
    if (parents.length === 1) return parents[0];
    const m = LAYOUT.marriages.find(([a, b]) =>
      (a === parents[0] && b === parents[1]) || (a === parents[1] && b === parents[0])
    );
    return m ? `${m[0]}+${m[1]}` : parents.slice().sort().join('+');
  }

  function expandableSiblingCount(personId) {
    const p = PEOPLE[personId];
    if (!p || p.extended || !p.parents || !p.parents.length) return 0;
    const set = new Set();
    p.parents.forEach(pid => {
      const par = PEOPLE[pid];
      if (par && par.children) {
        par.children.forEach(cid => {
          if (cid !== personId && PEOPLE[cid] && PEOPLE[cid].extended) set.add(cid);
        });
      }
    });
    return set.size;
  }

  function expandableChildrenCount(personId) {
    const p = PEOPLE[personId];
    if (!p || !p.extended || !p.children || !p.children.length) return 0;
    return p.children.filter(cid => PEOPLE[cid] && PEOPLE[cid].extended && PERSON_GROUP_MAP[cid] === personId).length;
  }

  function ensurePersonVisible(id) {
    let cur = PERSON_GROUP_MAP[id];
    let changed = false;
    const seen = new Set();
    while (cur && !seen.has(cur)) {
      seen.add(cur);
      if (!state.expandedGroups.has(cur)) {
        state.expandedGroups.add(cur);
        changed = true;
      }
      cur = GROUP_PARENT_GROUP[cur] || null;
    }
    if (changed) buildTree();
  }

  function syncScopeButton() {
    const L = getActiveLayout();
    const visibleCount = Object.keys(L.positions).length;
    const totalCount = Object.keys(PEOPLE).length;
    const allOpen = state.expandedGroups.size >= ALL_SIBLING_GROUPS.length;

    if (els.scopeLabel) {
      els.scopeLabel.textContent = allOpen ? 'Collapse Extended' : 'Expand All Branches';
    }
    if (els.scopeBadge) {
      els.scopeBadge.textContent = `${visibleCount} / ${totalCount}`;
    }
    if (els.toggleExpandAll) {
      els.toggleExpandAll.classList.toggle('is-active', state.expandedGroups.size > 0);
    }
  }

  function buildTree() {
    state.activeLayout = computePlanarLayout(state.expandedGroups);
    const L = state.activeLayout;
    const totalH = LAYOUT.rowStart * 2 + 8 * LAYOUT.rowGap + LAYOUT.cardH + 100;
    const totalW = L.width;

    els.stage.style.width = `${totalW}px`;
    els.stage.style.height = `${totalH}px`;
    els.edgesSvg.setAttribute('width', totalW);
    els.edgesSvg.setAttribute('height', totalH);
    els.edgesSvg.setAttribute('viewBox', `0 0 ${totalW} ${totalH}`);

    // Build SVG defs (burnished brass glow filter) + filigree + organic Bezier branches
    let svgHtml = `
      <defs>
        <filter id="brass-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
    `;

    // Subtle organic botanical canopy & root filigree lines
    const lRect = personRect('louis_morton');
    const pRect = personRect('poppy_morton');
    if (lRect && pRect) {
      const rx = (lRect.cx + pRect.cx) / 2;
      const ry = Math.max(lRect.bottom, pRect.bottom);
      svgHtml += `
        <path class="pedigree-filigree" d="M ${lRect.cx} ${lRect.bottom} C ${lRect.cx} ${ry + 65}, ${rx - 190} ${ry + 100}, ${rx - 310} ${ry + 132}"/>
        <path class="pedigree-filigree" d="M ${pRect.cx} ${pRect.bottom} C ${pRect.cx} ${ry + 65}, ${rx + 190} ${ry + 100}, ${rx + 310} ${ry + 132}"/>
        <path class="pedigree-filigree" d="M ${rx} ${ry + 8} C ${rx - 18} ${ry + 55}, ${rx - 28} ${ry + 90}, ${rx - 62} ${ry + 138}"/>
      `;
    }
    ['nathanael_westron_anna_warren', 'john_turner_susanna_lower', 'henry_burton', 'henry_sarah', 'key_parents', 'edward_isaac', 'sarah_roach'].forEach(topId => {
      const r = personRect(topId);
      if (!r) return;
      svgHtml += `
        <path class="pedigree-filigree" d="M ${r.cx} ${r.top} C ${r.cx} ${r.top - 42}, ${r.cx - 75} ${r.top - 58}, ${r.cx - 125} ${r.top - 82}"/>
        <path class="pedigree-filigree" d="M ${r.cx} ${r.top} C ${r.cx} ${r.top - 42}, ${r.cx + 75} ${r.top - 58}, ${r.cx + 125} ${r.top - 82}"/>
      `;
    });

    // Marriages & organic Bezier child stems (including ALL currently visible extended siblings!)
    (LAYOUT.marriages || []).forEach(([aId, bId, kids]) => {
      const rA = personRect(aId);
      const rB = personRect(bId);
      if (!rA || !rB) return;

      const left = rA.cx < rB.cx ? rA : rB;
      const right = rA.cx < rB.cx ? rB : rA;
      const unionX = (left.cx + right.cx) / 2;
      const unionY = (left.cy + right.cy) / 2;

      svgHtml += `<path class="pedigree-path edge-marriage" data-from="${aId}" data-to="${bId}" d="M ${left.x + left.w} ${unionY} L ${right.x} ${unionY}" />`;
      svgHtml += `<circle class="union-knot" data-from="${aId}" data-to="${bId}" cx="${unionX}" cy="${unionY}" r="3.6" />`;

      // Collect direct + any visible extended children of this couple
      const visibleKids = new Set(kids || []);
      ((PEOPLE[aId] && PEOPLE[aId].children) || []).forEach(cId => visibleKids.add(cId));
      ((PEOPLE[bId] && PEOPLE[bId].children) || []).forEach(cId => visibleKids.add(cId));

      visibleKids.forEach(cId => {
        const rC = personRect(cId);
        if (!rC) return;
        const startY = unionY + 4;
        const endY = rC.top - (PEOPLE[cId].portrait ? 34 : 2);
        const midY = startY + (endY - startY) * 0.52;
        const d = `M ${unionX} ${startY} C ${unionX} ${midY}, ${rC.cx} ${midY}, ${rC.cx} ${endY}`;
        const extCls = PEOPLE[cId].extended ? ' is-extended-edge' : '';
        svgHtml += `<path class="pedigree-path edge-child${extCls}" data-parent-a="${aId}" data-parent-b="${bId}" data-child="${cId}" d="${d}" />`;
      });
    });

    // Single-parent & collateral descendant links (including Brobson, Horn, Homer, Pendleton & Sidney Westron lines!)
    const drawnSingle = new Set();
    const singleSpecs = new Map();
    (LAYOUT.singleLinks || []).forEach(([pId, cId, isSpec]) => {
      singleSpecs.set(`${pId}->${cId}`, Boolean(isSpec));
    });
    const singleParents = new Set((LAYOUT.singleLinks || []).map(([pId]) => pId));
    Object.values(PEOPLE).forEach(p => {
      if (p.extended && p.children && p.children.length && L.positions[p.id]) {
        singleParents.add(p.id);
      }
    });
    singleParents.forEach(pId => {
      const rP = personRect(pId);
      if (!rP) return;
      const kids = new Set();
      (LAYOUT.singleLinks || []).forEach(([p, c]) => { if (p === pId) kids.add(c); });
      ((PEOPLE[pId] && PEOPLE[pId].children) || []).forEach(c => kids.add(c));

      kids.forEach(cId => {
        const key = `${pId}->${cId}`;
        if (drawnSingle.has(key)) return;
        drawnSingle.add(key);
        const rC = personRect(cId);
        if (!rC) return;
        const isSpec = singleSpecs.get(key) || false;
        const startY = rP.bottom;
        const endY = rC.top - (PEOPLE[cId].portrait ? 34 : 2);
        const midY = startY + (endY - startY) * 0.5;
        const d = `M ${rP.cx} ${startY} C ${rP.cx} ${midY}, ${rC.cx} ${midY}, ${rC.cx} ${endY}`;
        const extCls = PEOPLE[cId].extended ? ' is-extended-edge' : '';
        svgHtml += `<path class="pedigree-path edge-child ${isSpec ? 'is-dashed' : ''}${extCls}" data-parent-a="${pId}" data-parent-b="${pId}" data-child="${cId}" d="${d}" />`;
      });
    });

    els.edgesSvg.innerHTML = svgHtml;

    // Build engraved museum bookplate nodes
    const frag = document.createDocumentFragment();
    Object.values(PEOPLE).forEach(p => {
      const rect = personRect(p.id);
      if (!rect) return;

      const sibCount = expandableSiblingCount(p.id);
      const childCount = expandableChildrenCount(p.id);
      const groupKey = sibCount > 0 ? householdKeyForParents(p.parents) : (childCount > 0 ? p.id : null);
      const pillCount = sibCount > 0 ? sibCount : childCount;
      const pillNoun = sibCount > 0
        ? (pillCount > 1 ? 'Siblings' : 'Sibling')
        : (pillCount > 1 ? 'Children' : 'Child');
      const isGroupOpen = Boolean(groupKey && state.expandedGroups.has(groupKey));

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `node-plate tier-${p.tier || 'strong'}${p.portrait ? ' has-portrait' : ''}${p.extended ? ' is-extended' : ''}`;
      btn.dataset.id = p.id;
      btn.dataset.gen = p.gen;
      btn.style.left = `${rect.x}px`;
      btn.style.top = `${rect.y}px`;
      btn.style.width = `${rect.w}px`;

      const portraitHtml = p.portrait
        ? `<div class="node-medallion"><img src="${esc(p.portrait)}" alt="${esc(p.name)}" loading="lazy" /></div>`
        : '';

      const sibPillHtml = pillCount > 0 && groupKey
        ? `<span class="node-sib-pill${isGroupOpen ? ' is-expanded' : ''}" data-toggle-group="${esc(groupKey)}" title="${isGroupOpen ? 'Collapse' : 'Expand'} ${pillCount} verified ${pillNoun.toLowerCase()} right on this tree">${isGroupOpen ? `− Hide ${pillCount}` : `+${pillCount} ${pillNoun}`}</span>`
        : '';

      const extBadge = p.extended ? ` · ${esc(p.extTag || 'Sibling')}` : '';

      btn.innerHTML = `
        ${portraitHtml}
        <div class="node-gen-mark">Gen ${ROMAN[p.gen]}${extBadge}</div>
        <div class="node-name">${esc(p.name)}</div>
        <div class="node-dates">${esc(p.dates)}</div>
        <div class="node-place">${esc(p.place)}</div>
        ${sibPillHtml}
      `;

      btn.addEventListener('mouseenter', () => {
        state.hoveredPerson = p.id;
        updateTreeHighlights();
      });
      btn.addEventListener('mouseleave', () => {
        if (state.hoveredPerson === p.id) {
          state.hoveredPerson = null;
          updateTreeHighlights();
        }
      });
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const pill = e.target.closest('[data-toggle-group]');
        if (pill) {
          toggleSiblingGroup(pill.dataset.toggleGroup, p.id);
          return;
        }
        openFolio(p.id);
        focusPerson(p.id, true);
      });

      frag.appendChild(btn);
    });

    els.nodesWrap.innerHTML = '';
    els.nodesWrap.appendChild(frag);
    syncScopeButton();
    updateTreeHighlights();
  }

  /* ------------------------------------------------------------------------
     LIVE BLOODLINE ILLUMINATION & BRANCH SPOTLIGHT
     ------------------------------------------------------------------------ */
  function isInActiveBranch(id) {
    if (state.activeBranch === 'all') return true;
    const p = PEOPLE[id];
    if (state.activeBranch === 'morton') return MORTON_KEY_IDS.has(id) || (p && p.branch === 'morton');
    if (state.activeBranch === 'davies') return DAVIES_ISAAC_IDS.has(id) || (p && p.branch === 'davies');
    if (state.activeBranch === 'paternal') return PATERNAL_IDS.has(id) || (p && p.branch === 'paternal');
    return true;
  }

  function updateTreeHighlights() {
    const focusId = state.hoveredPerson || state.selectedPerson;
    const litSet = focusId ? computeBloodline(focusId) : null;
    const hasBranch = state.activeBranch !== 'all';

    $$('.node-plate', els.nodesWrap).forEach(el => {
      const id = el.dataset.id;
      const gen = Number(el.dataset.gen);
      el.classList.toggle('is-selected', id === state.selectedPerson);
      el.classList.toggle('is-gen-focus', state.treeMode === 'climb' && !litSet && gen === state.activeGen);

      if (litSet) {
        el.classList.toggle('is-lit', litSet.has(id));
        el.classList.toggle('is-dimmed', !litSet.has(id));
      } else if (hasBranch) {
        const hit = isInActiveBranch(id);
        el.classList.toggle('is-lit', hit);
        el.classList.toggle('is-dimmed', !hit);
      } else {
        el.classList.remove('is-lit', 'is-dimmed');
      }
    });

    $$('.pedigree-path', els.edgesSvg).forEach(path => {
      if (litSet) {
        let isLit = false;
        if (path.classList.contains('edge-marriage')) {
          const a = path.dataset.from;
          const b = path.dataset.to;
          isLit = litSet.has(a) && litSet.has(b);
        } else {
          const a = path.dataset.parentA;
          const b = path.dataset.parentB;
          const c = path.dataset.child;
          isLit = litSet.has(c) && (litSet.has(a) || litSet.has(b));
        }
        path.classList.toggle('is-lit', isLit);
        path.classList.toggle('is-dimmed', !isLit);
      } else if (hasBranch) {
        const a = path.dataset.from || path.dataset.parentA;
        const b = path.dataset.to || path.dataset.parentB;
        const c = path.dataset.child;
        const inBranch = c
          ? (isInActiveBranch(c) && (isInActiveBranch(a) || isInActiveBranch(b)))
          : (isInActiveBranch(a) && isInActiveBranch(b));
        path.classList.toggle('is-lit', inBranch);
        path.classList.toggle('is-dimmed', !inBranch);
      } else {
        path.classList.remove('is-lit', 'is-dimmed');
      }
    });

    $$('.union-knot', els.edgesSvg).forEach(knot => {
      if (!litSet) {
        knot.classList.remove('is-lit');
      } else {
        knot.classList.toggle('is-lit', litSet.has(knot.dataset.from) && litSet.has(knot.dataset.to));
      }
    });
  }

  /* ------------------------------------------------------------------------
     60/120FPS SPRING-DAMPED CAMERA & CONTINUOUS COVER <-> TREE CLIMB ENGINE
     ------------------------------------------------------------------------ */
  function computeGenFrame(gen) {
    const g = Math.max(1, Math.min(9, gen));
    const vw = els.viewport.clientWidth || window.innerWidth;
    const vh = els.viewport.clientHeight || (window.innerHeight - 64);
    const folioOpen = els.folioDrawer.classList.contains('is-open');
    const rightSafe = folioOpen ? 456 : 112;
    const leftSafe = 48;
    const topSafe = 152;
    const bottomSafe = 118;

    const L = getActiveLayout();
    const members = Object.values(PEOPLE).filter(p => p.gen === g && L.positions[p.id]);
    if (!members.length) return { tx: 0, ty: 0, scale: 0.72 };

    let minX = Infinity, maxX = -Infinity, sumY = 0;
    members.forEach(m => {
      const r = personRect(m.id);
      if (!r) return;
      minX = Math.min(minX, r.x);
      maxX = Math.max(maxX, r.x + r.w);
      sumY += r.cy;
    });

    const spanW = Math.max(460, (maxX - minX) + 120);
    const availW = Math.max(300, vw - leftSafe - rightSafe);
    const availH = Math.max(240, vh - topSafe - bottomSafe);
    const minClimbSc = state.expandedGroups.size > 0 ? 0.16 : 0.42;
    const sc = Math.max(minClimbSc, Math.min(0.92, availW / spanW));
    const centerX = (minX + maxX) / 2;
    const centerY = sumY / members.length;

    return {
      scale: sc,
      tx: leftSafe + availW / 2 - centerX * sc,
      ty: topSafe + availH / 2 - centerY * sc
    };
  }

  function sampleClimbSpline(pos) {
    // pos <= 1.0 stays gently zoomed slightly wider behind Gen I so the tree emerges smoothly forward out of depth
    if (pos <= 1) {
      const f1 = computeGenFrame(1);
      const p = Math.max(0, Math.min(1, pos));
      const ease = p * p * (3 - 2 * p);
      const depthScale = f1.scale * (0.86 + 0.14 * ease);
      const vw = els.viewport.clientWidth || window.innerWidth;
      const vh = els.viewport.clientHeight || (window.innerHeight - 64);
      const cx = (f1.tx - vw / 2) / f1.scale;
      const cy = (f1.ty - vh / 2) / f1.scale;
      return {
        scale: depthScale,
        tx: vw / 2 + cx * depthScale,
        ty: vh / 2 + cy * depthScale + (1 - ease) * 68
      };
    }

    const lo = Math.max(1, Math.min(9, Math.floor(pos)));
    const hi = Math.max(1, Math.min(9, Math.ceil(pos)));
    if (lo === hi) return computeGenFrame(lo);
    const frac = pos - lo;
    const t = frac * frac * (3 - 2 * frac); // smoothstep spline ease
    const a = computeGenFrame(lo);
    const b = computeGenFrame(hi);
    return {
      scale: a.scale + (b.scale - a.scale) * t,
      tx: a.tx + (b.tx - a.tx) * t,
      ty: a.ty + (b.ty - a.ty) * t
    };
  }

  function applyStageTransform() {
    els.stage.style.transform = `translate3d(${state.tx.toFixed(2)}px, ${state.ty.toFixed(2)}px, 0) scale(${state.scale.toFixed(4)})`;
    if (els.zoomReadout) {
      els.zoomReadout.textContent = `${Math.round(state.scale * 100)}%`;
    }
  }

  function updateEraBanner(gen) {
    const info = GEN_ERA[gen] || GEN_ERA[1];
    els.eraKicker.textContent = info.kicker;
    els.eraTitle.textContent = info.title;
    els.eraHint.textContent = state.treeMode === 'climb'
      ? info.hint
      : 'Drag to pan · Scroll to zoom · Click +Siblings on any card or Expand All to open linked branches in place';

    $$('.gen-rail-btn').forEach(b => {
      b.classList.toggle('is-active', Number(b.dataset.gen) === gen);
    });
  }

  function applyCoverTreeBlend(pos) {
    // Only manage layered Cover/Tree when active in cover or tree views
    if (state.view !== 'cover' && state.view !== 'tree') return;

    const p = Math.max(0, Math.min(1, pos));
    const ease = p * p * (3 - 2 * p);

    if (p < 0.995) {
      // Cover smoothly expands & dissolves forward into dusk while Tree rises out of depth underneath!
      els.viewCover.classList.add('is-active');
      els.viewCover.style.opacity = (1 - Math.pow(ease, 1.25)).toFixed(4);
      els.viewCover.style.pointerEvents = p < 0.45 ? 'auto' : 'none';

      if (els.coverBackdrop) {
        const bgScale = 1 + ease * 0.22;
        const blurPx = (ease * 9).toFixed(2);
        els.coverBackdrop.style.transform = `scale(${bgScale.toFixed(4)})`;
        els.coverBackdrop.style.filter = `blur(${blurPx}px)`;
      }
      if (els.coverContent) {
        els.coverContent.style.transform = `translate3d(0, ${(-ease * 86).toFixed(1)}px, 0)`;
        els.coverContent.style.opacity = Math.max(0, 1 - ease * 1.55).toFixed(4);
      }
      if (els.coverScrollCue) {
        els.coverScrollCue.style.opacity = Math.max(0, 1 - ease * 2.4).toFixed(4);
      }

      // Tree emerges seamlessly right underneath with zero flash!
      els.viewTree.classList.add('is-active');
      els.viewTree.classList.toggle('is-under-cover', p < 0.55);
      els.viewTree.style.opacity = Math.min(1, Math.pow(ease, 0.72) * 1.15).toFixed(4);
      els.viewTree.style.pointerEvents = p >= 0.55 ? 'auto' : 'none';

      els.masthead.classList.toggle('is-over-hero', p < 0.52);
      if (p >= 0.55 && state.view === 'cover') {
        state.view = 'tree';
        $$('.mnav-link').forEach(b => b.classList.toggle('is-active', b.dataset.goView === 'tree'));
      } else if (p < 0.45 && state.view === 'tree') {
        state.view = 'cover';
        $$('.mnav-link').forEach(b => b.classList.remove('is-active'));
      }
    } else {
      // Fully inside the Living Pedigree Tree
      els.viewCover.classList.remove('is-active');
      els.viewCover.style.opacity = '0';
      els.viewCover.style.pointerEvents = 'none';
      els.viewTree.classList.add('is-active');
      els.viewTree.classList.remove('is-under-cover');
      els.viewTree.style.opacity = '1';
      els.viewTree.style.pointerEvents = 'auto';
      els.masthead.classList.remove('is-over-hero');
    }
  }

  function scheduleSoftMagnet() {
    clearTimeout(state.magnetTimer);
    state.magnetTimer = setTimeout(() => {
      if (state.view !== 'cover' && state.view !== 'tree') return;
      if (state.treeMode !== 'climb' && state.climbTarget >= 1) return;
      if (state.climbTarget < 1) {
        state.climbTarget = state.climbTarget < 0.36 ? 0 : 1;
      } else {
        state.climbTarget = Math.max(1, Math.min(9, Math.round(state.climbTarget)));
      }
    }, 240);
  }

  function handleContinuousScrollDelta(deltaY) {
    // Normalize trackpad micro-scrolls vs mouse-wheel detents smoothly
    const clamped = Math.max(-140, Math.min(140, deltaY));
    const speed = state.climbTarget < 1 ? 0.0022 : 0.0018;
    state.climbTarget = Math.max(0, Math.min(9, state.climbTarget + clamped * speed));
    scheduleSoftMagnet();
  }

  function startMotionLoop() {
    let lastTs = performance.now();
    function frame(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      if (state.view === 'cover' || state.view === 'tree') {
        // Frame-rate-independent exponential silk damping (feels buttery at 60Hz, 120Hz & 144Hz!)
        const dampClimb = 1 - Math.exp(-dt * 6.8);
        const dampCam = 1 - Math.exp(-dt * 8.4);

        const diffClimb = state.climbTarget - state.climbPos;
        if (Math.abs(diffClimb) > 0.0004) {
          state.climbPos += diffClimb * dampClimb;
        } else {
          state.climbPos = state.climbTarget;
        }

        applyCoverTreeBlend(state.climbPos);

        if (state.treeMode === 'climb' && !state.dragging) {
          const desired = sampleClimbSpline(state.climbPos);
          state.targetTx = desired.tx;
          state.targetTy = desired.ty;
          state.targetScale = desired.scale;

          const nearestGen = Math.max(1, Math.min(9, Math.round(Math.max(1, state.climbPos))));
          if (nearestGen !== state.activeGen) {
            state.activeGen = nearestGen;
            updateEraBanner(state.activeGen);
            updateTreeHighlights();
          }
        }

        if (!state.dragging) {
          state.tx += (state.targetTx - state.tx) * dampCam;
          state.ty += (state.targetTy - state.ty) * dampCam;
          state.scale += (state.targetScale - state.scale) * dampCam;
          applyStageTransform();
        }
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function focusGeneration(gen, instant = false) {
    const g = Math.max(1, Math.min(9, gen));
    state.activeGen = g;
    state.treeMode = 'climb';
    els.modeClimb.classList.add('is-active');
    els.modeFree.classList.remove('is-active');
    state.climbTarget = g;
    if (instant) {
      state.climbPos = g;
      const f = computeGenFrame(g);
      state.tx = state.targetTx = f.tx;
      state.ty = state.targetTy = f.ty;
      state.scale = state.targetScale = f.scale;
      applyStageTransform();
    }
    updateEraBanner(g);
    updateTreeHighlights();
  }

  function frameNodes(ids, glide = true, maxScale = 0.85) {
    const rects = ids.map(id => personRect(id)).filter(Boolean);
    if (!rects.length) return;

    const vw = els.viewport.clientWidth || window.innerWidth;
    const vh = els.viewport.clientHeight || (window.innerHeight - 64);
    const folioOpen = els.folioDrawer.classList.contains('is-open');
    const rightSafe = folioOpen ? 456 : 112;
    const leftSafe = 48;
    const topSafe = 136;
    const bottomSafe = 114;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    rects.forEach(r => {
      minX = Math.min(minX, r.x);
      maxX = Math.max(maxX, r.x + r.w);
      minY = Math.min(minY, r.top - 36);
      maxY = Math.max(maxY, r.bottom + 12);
    });

    const boxW = Math.max(360, (maxX - minX) + 110);
    const boxH = Math.max(260, (maxY - minY) + 80);
    const availW = Math.max(300, vw - leftSafe - rightSafe);
    const availH = Math.max(240, vh - topSafe - bottomSafe);
    const sc = Math.max(0.14, Math.min(maxScale, Math.min(availW / boxW, availH / boxH)));

    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;

    state.treeMode = 'free';
    els.modeClimb.classList.remove('is-active');
    els.modeFree.classList.add('is-active');
    state.climbTarget = Math.max(1, state.climbTarget);

    state.targetScale = sc;
    state.targetTx = leftSafe + availW / 2 - cx * sc;
    state.targetTy = topSafe + availH / 2 - cy * sc;

    if (!glide) {
      state.scale = state.targetScale;
      state.tx = state.targetTx;
      state.ty = state.targetTy;
      applyStageTransform();
    }
    updateTreeHighlights();
  }

  function toggleSiblingGroup(groupKey, anchorId) {
    if (!groupKey) return;
    const wasOpen = state.expandedGroups.has(groupKey);
    if (wasOpen) {
      state.expandedGroups.delete(groupKey);
    } else {
      state.expandedGroups.add(groupKey);
    }
    buildTree();

    if (wasOpen) {
      if (anchorId && PEOPLE[anchorId]) focusPerson(anchorId, true);
      else fitTreeToViewport(true);
    } else {
      // Smoothly frame the parents + all newly visible children of this expanded family!
      const parentIds = groupKey.split('+').filter(id => PEOPLE[id]);
      const familyIds = new Set(parentIds);
      parentIds.forEach(pid => {
        ((PEOPLE[pid] && PEOPLE[pid].children) || []).forEach(cid => familyIds.add(cid));
      });
      if (anchorId) {
        familyIds.add(anchorId);
        if (PEOPLE[anchorId]) state.activeGen = PEOPLE[anchorId].gen;
      }
      updateEraBanner(state.activeGen);
      frameNodes([...familyIds], true, 0.84);
    }
  }

  function toggleAllBranches() {
    const allOpen = state.expandedGroups.size >= ALL_SIBLING_GROUPS.length;
    if (allOpen) {
      state.expandedGroups.clear();
    } else {
      ALL_SIBLING_GROUPS.forEach(g => state.expandedGroups.add(g));
    }
    buildTree();
    setTreeMode('free', { silent: true });
    updateEraBanner(state.activeGen);

    if (state.activeBranch !== 'all') {
      const L = getActiveLayout();
      const visIds = Object.keys(L.positions).filter(id => isInActiveBranch(id));
      frameNodes(visIds, true, 0.78);
    } else {
      fitTreeToViewport(true);
    }
  }

  function focusPerson(id, glide = true) {
    ensurePersonVisible(id);
    const r = personRect(id);
    if (!r) return;
    const vw = els.viewport.clientWidth || window.innerWidth;
    const vh = els.viewport.clientHeight || (window.innerHeight - 64);
    const folioOpen = els.folioDrawer.classList.contains('is-open');
    const rightSafe = folioOpen ? 456 : 112;
    const leftSafe = 48;
    const availW = Math.max(300, vw - leftSafe - rightSafe);

    state.activeGen = PEOPLE[id].gen;
    state.treeMode = 'free';
    els.modeClimb.classList.remove('is-active');
    els.modeFree.classList.add('is-active');
    state.climbTarget = Math.max(1, state.climbTarget);

    const sc = Math.max(0.72, Math.min(1.02, state.scale));
    state.targetScale = sc;
    state.targetTx = leftSafe + availW / 2 - r.cx * sc;
    state.targetTy = vh * 0.50 - r.cy * sc;

    if (!glide) {
      state.scale = state.targetScale;
      state.tx = state.targetTx;
      state.ty = state.targetTy;
      applyStageTransform();
    }
    updateEraBanner(state.activeGen);
    updateTreeHighlights();
  }

  function fitTreeToViewport(glide = true) {
    const L = getActiveLayout();
    const vw = els.viewport.clientWidth || window.innerWidth;
    const vh = els.viewport.clientHeight || (window.innerHeight - 64);
    const totalH = LAYOUT.rowStart * 2 + 8 * LAYOUT.rowGap + LAYOUT.cardH + 60;
    const totalW = L.width;
    const topSafe = 132;
    const bottomSafe = 104;
    const rightSafe = 104;
    const leftSafe = 44;

    const sx = (vw - leftSafe - rightSafe) / totalW;
    const sy = (vh - topSafe - bottomSafe) / totalH;
    const sc = Math.max(0.12, Math.min(0.85, Math.min(sx, sy)));
    state.targetScale = sc;
    state.targetTx = leftSafe + (vw - leftSafe - rightSafe - totalW * sc) / 2;
    state.targetTy = topSafe + (vh - topSafe - bottomSafe - totalH * sc) / 2;

    if (!glide) {
      state.scale = state.targetScale;
      state.tx = state.targetTx;
      state.ty = state.targetTy;
      applyStageTransform();
    }
    updateTreeHighlights();
  }

  function setTreeMode(mode, opts = {}) {
    state.treeMode = mode;
    els.modeClimb.classList.toggle('is-active', mode === 'climb');
    els.modeFree.classList.toggle('is-active', mode === 'free');
    if (opts.silent) return;

    if (mode === 'climb') {
      focusGeneration(opts.gen || state.activeGen || 1, false);
    } else {
      updateEraBanner(state.activeGen);
      fitTreeToViewport(true);
    }
  }

  function bindTreeInteractions() {
    // Mouse & Pointer Pan
    els.viewport.addEventListener('pointerdown', e => {
      if (e.target.closest('.node-plate')) return;
      state.dragging = true;
      state.dragStartX = e.clientX;
      state.dragStartY = e.clientY;
      state.stageStartX = state.tx;
      state.stageStartY = state.ty;
      els.viewport.setPointerCapture(e.pointerId);
    });

    els.viewport.addEventListener('pointermove', e => {
      if (!state.dragging) return;
      if (state.treeMode === 'climb') {
        state.treeMode = 'free';
        els.modeClimb.classList.remove('is-active');
        els.modeFree.classList.add('is-active');
      }
      state.tx = state.targetTx = state.stageStartX + (e.clientX - state.dragStartX);
      state.ty = state.targetTy = state.stageStartY + (e.clientY - state.dragStartY);
      applyStageTransform();
    });

    els.viewport.addEventListener('pointerup', () => { state.dragging = false; });
    els.viewport.addEventListener('pointercancel', () => { state.dragging = false; });

    // Click empty canvas closes Folio Drawer
    els.viewport.addEventListener('click', e => {
      if (!e.target.closest('.node-plate') && Math.hypot(e.clientX - state.dragStartX, e.clientY - state.dragStartY) < 6) {
        closeFolio();
      }
    });

    // Wheel: Continuous silky Climb-Up spline OR smooth cursor-anchored zoom in Free mode!
    els.viewport.addEventListener('wheel', e => {
      e.preventDefault();
      if (state.treeMode === 'climb') {
        handleContinuousScrollDelta(e.deltaY);
      } else {
        const rect = els.viewport.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const factor = Math.exp(-e.deltaY * 0.0014);
        const nextScale = Math.max(0.12, Math.min(1.65, state.targetScale * factor));
        const ratio = nextScale / state.targetScale;
        state.targetTx = mx - (mx - state.targetTx) * ratio;
        state.targetTy = my - (my - state.targetTy) * ratio;
        state.targetScale = nextScale;
      }
    }, { passive: false });

    // Generational Rail
    $$('.gen-rail-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        focusGeneration(Number(btn.dataset.gen), false);
      });
    });

    // Mode toggle buttons & inline Expand All Branches toggle
    els.modeClimb.addEventListener('click', () => setTreeMode('climb'));
    els.modeFree.addEventListener('click', () => setTreeMode('free'));
    if (els.toggleExpandAll) {
      els.toggleExpandAll.addEventListener('click', toggleAllBranches);
    }

    // Branch spotlight buttons — highlight AND smoothly frame that entire sorted clan branch!
    $$('.branch-link').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeBranch = btn.dataset.branch;
        $$('.branch-link').forEach(b => b.classList.toggle('is-active', b === btn));
        updateTreeHighlights();
        if (state.activeBranch === 'all') {
          setTreeMode('free', { silent: true });
          fitTreeToViewport(true);
        } else {
          const L = getActiveLayout();
          const visIds = Object.keys(L.positions).filter(id => isInActiveBranch(id));
          frameNodes(visIds, true, 0.78);
        }
      });
    });

    // Zoom controls
    $('#zoom-in').addEventListener('click', () => {
      setTreeMode('free', { silent: true });
      const vw = els.viewport.clientWidth / 2;
      const vh = els.viewport.clientHeight / 2;
      const next = Math.min(1.65, state.targetScale * 1.22);
      const ratio = next / state.targetScale;
      state.targetTx = vw - (vw - state.targetTx) * ratio;
      state.targetTy = vh - (vh - state.targetTy) * ratio;
      state.targetScale = next;
    });
    $('#zoom-out').addEventListener('click', () => {
      setTreeMode('free', { silent: true });
      const vw = els.viewport.clientWidth / 2;
      const vh = els.viewport.clientHeight / 2;
      const next = Math.max(0.12, state.targetScale * 0.82);
      const ratio = next / state.targetScale;
      state.targetTx = vw - (vw - state.targetTx) * ratio;
      state.targetTy = vh - (vh - state.targetTy) * ratio;
      state.targetScale = next;
    });
    $('#fit-all').addEventListener('click', () => {
      setTreeMode('free', { silent: true });
      fitTreeToViewport(true);
    });
  }

  /* ------------------------------------------------------------------------
     CURATORIAL FOLIO DRAWER
     ------------------------------------------------------------------------ */
  function openFolio(id) {
    const p = PEOPLE[id];
    if (!p) return;
    state.selectedPerson = id;
    els.folioGenTag.textContent = p.relationship || `Generation ${ROMAN[p.gen]}`;

    let html = '';

    // Primary photograph frame if media or portrait exists
    const heroMedia = (p.media && p.media[0]) || (p.portrait ? { src: p.portrait, title: p.name, caption: '' } : null);
    if (heroMedia) {
      html += `
        <figure class="folio-photo-frame" data-lb-src="${esc(heroMedia.src)}" data-lb-title="${esc(heroMedia.title || p.name)}" data-lb-cap="${esc(heroMedia.caption || '')}">
          <img src="${esc(heroMedia.src)}" alt="${esc(heroMedia.title || p.name)}" />
          ${heroMedia.caption ? `<figcaption class="folio-photo-cap">${esc(heroMedia.caption)}</figcaption>` : ''}
        </figure>
      `;
    }

    html += `<h2 class="folio-name">${esc(p.name)}</h2>`;
    if (p.aka) html += `<div class="folio-aka">${esc(p.aka)}</div>`;
    html += `<div class="folio-meta">${esc(p.dates)} · ${esc(p.place)}</div>`;
    html += `<p class="folio-summary">${esc(p.summary)}</p>`;

    // Clickable Family Connections (Parents, Spouse, Siblings, Children)
    const rels = [];
    (p.parents || []).forEach(pid => { if (PEOPLE[pid]) rels.push({ role: 'Parent', p: PEOPLE[pid] }); });
    if (p.spouse && PEOPLE[p.spouse]) rels.push({ role: 'Spouse', p: PEOPLE[p.spouse] });
    (p.children || []).forEach(cid => { if (PEOPLE[cid]) rels.push({ role: 'Child', p: PEOPLE[cid] }); });

    // Compute siblings cleanly from parents' children lists
    const sibIds = new Set();
    (p.parents || []).forEach(pid => {
      const par = PEOPLE[pid];
      if (par && par.children) {
        par.children.forEach(cid => { if (cid !== id && PEOPLE[cid]) sibIds.add(cid); });
      }
    });
    sibIds.forEach(sid => rels.push({ role: 'Sibling', p: PEOPLE[sid] }));

    if (rels.length) {
      html += `<div class="folio-section-label">Connected Lineage</div><div class="folio-rel-list">`;
      rels.forEach(item => {
        html += `<button type="button" class="folio-rel-btn" data-jump-person="${esc(item.p.id)}">${esc(item.role)}: ${esc(item.p.name)}</button>`;
      });
      html += `</div>`;
    }

    // Structured Archival Facts
    if (p.facts && p.facts.length) {
      html += `<div class="folio-section-label">Archival Record</div><ul class="folio-facts">`;
      p.facts.forEach(([k, v]) => {
        html += `<li><span class="fk">${esc(k)}</span><span class="fv">${esc(v)}</span></li>`;
      });
      html += `</ul>`;
    }

    // Additional archival plates
    if (p.media && p.media.length > 1) {
      html += `<div class="folio-section-label">Archival Plates (${p.media.length})</div><div class="folio-gallery-strip">`;
      p.media.forEach(m => {
        html += `
          <button type="button" class="folio-thumb" data-lb-src="${esc(m.src)}" data-lb-title="${esc(m.title)}" data-lb-cap="${esc(m.caption || '')}">
            <img src="${esc(m.src)}" alt="${esc(m.title)}" />
          </button>
        `;
      });
      html += `</div>`;
    }

    if (p.history) {
      html += `<div class="folio-history">${p.history}</div>`;
    }

    if (p.sources && p.sources.length) {
      html += `<div class="folio-section-label">Primary Citations</div><ul class="folio-sources">`;
      p.sources.forEach(s => { html += `<li>— ${esc(s)}</li>`; });
      html += `</ul>`;
    }

    if (p.links && p.links.length) {
      p.links.forEach(l => {
        html += `<a class="folio-ext-link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a> `;
      });
    }

    els.folioBody.innerHTML = html;
    els.folioBody.scrollTop = 0;
    els.folioDrawer.classList.add('is-open');
    els.folioDrawer.setAttribute('aria-hidden', 'false');
    els.genRail.classList.add('is-shifted');

    // Bind internal family jumps & photo lightbox triggers
    $$('[data-jump-person]', els.folioBody).forEach(b => {
      b.addEventListener('click', () => {
        const targetId = b.dataset.jumpPerson;
        ensurePersonVisible(targetId);
        if (state.view !== 'tree') {
          setView('tree', { personId: targetId });
        } else {
          focusPerson(targetId, true);
        }
        openFolio(targetId);
      });
    });
    $$('[data-lb-src]', els.folioBody).forEach(el => {
      el.addEventListener('click', () => openLightbox(el.dataset.lbSrc, el.dataset.lbTitle, el.dataset.lbCap));
    });

    updateTreeHighlights();
  }

  function closeFolio() {
    state.selectedPerson = null;
    els.folioDrawer.classList.remove('is-open');
    els.folioDrawer.setAttribute('aria-hidden', 'true');
    els.genRail.classList.remove('is-shifted');
    updateTreeHighlights();
  }

  /* ------------------------------------------------------------------------
     VIEW 2: DARKROOM DOCUMENTARY STORIES + BRASS MAGNIFYING LOUPE
     ------------------------------------------------------------------------ */
  const STORY_YEARS = ['1914', '1945', '1846', '1853', '1310'];

  function renderStoriesShell() {
    els.storiesRail.innerHTML = STORIES.map((st, idx) => `
      <button type="button" class="chapter-btn ${idx === state.activeStoryIdx ? 'is-active' : ''}" data-story-idx="${idx}">
        <span class="ch-num">Chapter ${ROMAN[idx + 1] || (idx + 1)} · ${STORY_YEARS[idx] || ''}</span>
        <span class="ch-name">${esc(st.title.split(':')[0])}</span>
      </button>
    `).join('');

    els.storiesTimeline.innerHTML = STORY_YEARS.map((yr, idx) => `
      <button type="button" class="st-year-btn ${idx === state.activeStoryIdx ? 'is-active' : ''}" data-story-idx="${idx}">${yr}</button>
    `).join('');

    $$('[data-story-idx]', els.storiesRail).forEach(b => b.addEventListener('click', () => selectStory(Number(b.dataset.storyIdx))));
    $$('[data-story-idx]', els.storiesTimeline).forEach(b => b.addEventListener('click', () => selectStory(Number(b.dataset.storyIdx))));

    renderActiveStory();
  }

  function selectStory(idx) {
    state.activeStoryIdx = idx;
    state.storyPhotoMode = 'full';
    renderStoriesShell();
  }

  function renderActiveStory() {
    const st = STORIES[state.activeStoryIdx];
    if (!st) return;

    const isGunners = state.activeStoryIdx === 0;
    const isBurma = state.activeStoryIdx === 1;

    // Determine primary image & gallery
    const gallery = [];
    if (st.hero) gallery.push(st.hero);
    if (st.gallery) st.gallery.forEach(g => gallery.push(g));

    let mainImg = gallery[0] || null;
    let burmaClipping = null;

    if (isBurma && gallery.length >= 2) {
      mainImg = gallery[1];
      burmaClipping = gallery[0];
    }

    const activeSrc = (isGunners && state.storyPhotoMode === 'closeup' && gallery[1])
      ? gallery[1].src
      : (mainImg ? mainImg.src : 'assets/hero-welsh-oak.jpg');
    const activeTitle = (isGunners && state.storyPhotoMode === 'closeup' && gallery[1])
      ? gallery[1].title
      : (mainImg ? mainImg.title : st.title);
    const activeCap = (isGunners && state.storyPhotoMode === 'closeup' && gallery[1])
      ? gallery[1].caption
      : (mainImg ? mainImg.caption : '');

    const visualControls = isGunners
      ? `
        <div class="exhibit-controls">
          <button type="button" class="ex-ctrl-btn ${state.storyPhotoMode === 'full' ? 'is-active' : ''}" data-pmode="full">Full Group Photo</button>
          <span class="ex-ctrl-sep">|</span>
          <button type="button" class="ex-ctrl-btn ${state.storyPhotoMode === 'closeup' ? 'is-active' : ''}" data-pmode="closeup">Spotlight Bdr. Gordon</button>
          <span class="ex-ctrl-sep">|</span>
          <button type="button" class="ex-ctrl-btn ${state.storyPhotoMode === 'loupe' ? 'is-active' : ''}" data-pmode="loupe">Brass Loupe</button>
          <span class="ex-ctrl-sep">|</span>
          <button type="button" class="ex-ctrl-btn" id="story-fullscreen">Inspect Fullscreen</button>
        </div>
      `
      : `
        <div class="exhibit-controls">
          <button type="button" class="ex-ctrl-btn" id="story-fullscreen">Inspect Plate Fullscreen</button>
        </div>
      `;

    const thumbsHtml = (!isGunners && gallery.length > 1)
      ? `<div class="exhibit-thumbs">
          ${gallery.map(g => `
            <button type="button" class="ex-thumb ${g.src === activeSrc ? 'is-active' : ''}" data-swap-src="${esc(g.src)}" data-swap-title="${esc(g.title)}" data-swap-cap="${esc(g.caption || '')}">
              <img src="${esc(g.src)}" alt="${esc(g.title)}" />
            </button>
          `).join('')}
        </div>`
      : '';

    const clippingInsetHtml = burmaClipping
      ? `<div class="clipping-inset" data-lb-src="${esc(burmaClipping.src)}" data-lb-title="${esc(burmaClipping.title)}" data-lb-cap="${esc(burmaClipping.caption || '')}" title="Click to read original 1945 Pontardulais clipping">
           <img src="${esc(burmaClipping.src)}" alt="Pontardulais Gunner's Story 1945 Clipping" />
         </div>`
      : '';

    const quoteHtml = st.quote
      ? `<blockquote class="story-quote">
           <p>${esc(st.quote.text)}</p>
           <cite>— ${esc(st.quote.source)}</cite>
         </blockquote>`
      : '';

    const peopleBtns = (st.people || []).filter(pid => PEOPLE[pid]).map(pid => `
      <button type="button" class="story-tree-btn" data-trace-person="${esc(pid)}">Trace ${esc(PEOPLE[pid].name)} →</button>
    `).join('');

    els.storyStage.innerHTML = `
      <div class="story-visual-col">
        <div class="exhibit-frame">
          <div class="exhibit-img-wrap" id="exhibit-img-wrap">
            <img id="exhibit-main-img" class="exhibit-img" src="${esc(activeSrc)}" alt="${esc(activeTitle)}" />
            <div id="brass-loupe" class="brass-loupe"></div>
            ${isGunners && state.storyPhotoMode === 'loupe' ? '<div class="loupe-caption">Move cursor across the 1914 photograph to inspect · 5th Row, 2nd from Left: Bdr. G. L. Morton</div>' : ''}
          </div>
          ${clippingInsetHtml}
        </div>
        ${visualControls}
        ${thumbsHtml}
      </div>

      <article class="story-text-col">
        <div class="story-kicker">Chapter ${ROMAN[state.activeStoryIdx + 1] || (state.activeStoryIdx + 1)} · ${esc(st.kicker)}</div>
        <h2 class="story-headline">${esc(st.title)}</h2>
        <div class="story-prose">
          ${(st.paragraphs || []).map(para => `<p>${para}</p>`).join('')}
        </div>
        ${quoteHtml}
        <div class="story-cite-strip">${esc(st.tierLabel || 'Primary Archive')} · ${esc(activeTitle)}</div>
        <div class="story-people-links">${peopleBtns}</div>
      </article>
    `;

    // Wire photo mode buttons (1914 Swansea Gunners)
    $$('[data-pmode]', els.storyStage).forEach(b => {
      b.addEventListener('click', () => {
        state.storyPhotoMode = b.dataset.pmode;
        renderActiveStory();
      });
    });

    // Wire fullscreen lightbox
    const fsBtn = $('#story-fullscreen', els.storyStage);
    const mainImgEl = $('#exhibit-main-img', els.storyStage);
    if (fsBtn && mainImgEl) {
      fsBtn.addEventListener('click', () => openLightbox(mainImgEl.src, mainImgEl.alt, activeCap));
      mainImgEl.addEventListener('click', () => {
        if (state.storyPhotoMode !== 'loupe') openLightbox(mainImgEl.src, mainImgEl.alt, activeCap);
      });
    }

    // Wire clipping inset lightbox
    $$('[data-lb-src]', els.storyStage).forEach(el => {
      el.addEventListener('click', () => openLightbox(el.dataset.lbSrc, el.dataset.lbTitle, el.dataset.lbCap));
    });

    // Wire gallery thumbnail swaps (Burma / Polesworth)
    $$('[data-swap-src]', els.storyStage).forEach(btn => {
      btn.addEventListener('click', () => {
        mainImgEl.src = btn.dataset.swapSrc;
        mainImgEl.alt = btn.dataset.swapTitle;
        $$('.ex-thumb', els.storyStage).forEach(t => t.classList.toggle('is-active', t === btn));
      });
    });

    // Wire interactive Circular Burnished-Brass Magnifying Loupe!
    if (isGunners && state.storyPhotoMode === 'loupe') {
      const wrap = $('#exhibit-img-wrap', els.storyStage);
      const loupe = $('#brass-loupe', els.storyStage);
      const zoom = 2.6;

      const moveLoupe = (clientX, clientY) => {
        const rect = mainImgEl.getBoundingClientRect();
        const wrapRect = wrap.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
          loupe.classList.remove('is-visible');
          return;
        }
        loupe.style.left = `${clientX - wrapRect.left}px`;
        loupe.style.top = `${clientY - wrapRect.top}px`;
        loupe.style.backgroundImage = `url('${mainImgEl.src}')`;
        loupe.style.backgroundSize = `${rect.width * zoom}px ${rect.height * zoom}px`;
        loupe.style.backgroundPosition = `${-(x * zoom - 84)}px ${-(y * zoom - 84)}px`;
        loupe.classList.add('is-visible');
      };

      wrap.addEventListener('pointermove', e => moveLoupe(e.clientX, e.clientY));
      wrap.addEventListener('pointerleave', () => loupe.classList.remove('is-visible'));
    }

    // Wire "Trace on Pedigree Tree" buttons
    $$('[data-trace-person]', els.storyStage).forEach(b => {
      b.addEventListener('click', () => {
        const pid = b.dataset.tracePerson;
        setView('tree', { personId: pid });
        openFolio(pid);
      });
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 3: INTERACTIVE 3D ANTIQUE-BRASS HERITAGE GLOBE (50m NATURAL EARTH)
     Zero API keys ever — 60fps Retina Canvas 3D Sphere + Animated Geodesic Arcs
     ------------------------------------------------------------------------ */
  const globe = {
    ready: false,
    loading: false,
    canvas: null,
    ctx: null,
    countries: null,
    borders: null,
    graticule: null,
    // Current & spring target rotation [lambda, phi] + zoom multiplier
    rot: [3.2, -52.8],
    targetRot: [3.2, -52.8],
    zoom: 3.6,
    targetZoom: 3.6,
    dragging: false,
    dragStart: null,
    rotStart: null,
    moved: false,
    hitTargets: [],
    rafRunning: false
  };

  function loadGlobeGeo() {
    if (globe.ready || globe.loading || typeof window.d3 === 'undefined' || typeof window.topojson === 'undefined') return;
    globe.loading = true;
    fetch('assets/world-50m.json')
      .then(r => r.json())
      .then(topo => {
        const feats = window.topojson.feature(topo, topo.objects.countries);
        globe.countries = feats;
        globe.land = window.topojson.merge(topo, topo.objects.countries.geometries);
        globe.heritage = {
          type: 'FeatureCollection',
          features: feats.features.filter(f => f.id === '826' || f.id === '104')
        };
        globe.borders = window.topojson.mesh(topo, topo.objects.countries, (a, b) => a !== b);
        globe.graticule = window.d3.geoGraticule10();
        globe.ready = true;
        globe.loading = false;
        drawGlobeFrame(performance.now());
      })
      .catch(() => { globe.loading = false; });
  }

  function initGlobeCanvas() {
    if (globe.canvas) return;
    globe.canvas = $('#heritage-globe');
    if (!globe.canvas) return;
    globe.ctx = globe.canvas.getContext('2d');

    globe.canvas.addEventListener('pointerdown', e => {
      globe.dragging = true;
      globe.moved = false;
      globe.dragStart = [e.clientX, e.clientY];
      globe.rotStart = [...globe.rot];
      globe.canvas.setPointerCapture(e.pointerId);
    });

    globe.canvas.addEventListener('pointermove', e => {
      if (!globe.dragging) {
        const rect = globe.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const over = globe.hitTargets.some(t => Math.hypot(mx - t.x, my - t.y) < 18);
        globe.canvas.style.cursor = over ? 'pointer' : 'grab';
        return;
      }
      const dx = e.clientX - globe.dragStart[0];
      const dy = e.clientY - globe.dragStart[1];
      if (Math.hypot(dx, dy) > 4) globe.moved = true;
      const sens = 0.28 / Math.max(0.8, globe.zoom * 0.65);
      globe.rot[0] = globe.targetRot[0] = globe.rotStart[0] + dx * sens;
      globe.rot[1] = globe.targetRot[1] = Math.max(-80, Math.min(80, globe.rotStart[1] - dy * sens));
      drawGlobeFrame(performance.now());
    });

    globe.canvas.addEventListener('pointerup', e => {
      const wasClick = !globe.moved;
      globe.dragging = false;
      if (wasClick) {
        const rect = globe.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        let best = null, bestDist = 24;
        globe.hitTargets.forEach(t => {
          const d = Math.hypot(mx - t.x, my - t.y);
          if (d < bestDist) { bestDist = d; best = t; }
        });
        if (best) {
          state.activeMapPlace = best.place.id;
          renderMapDossier();
          globe.targetRot = [-best.place.lng, -best.place.lat];
          globe.targetZoom = Math.max(globe.targetZoom, best.place.id === 'burma' ? 3.2 : 5.4);
        }
      }
    });
    globe.canvas.addEventListener('pointercancel', () => { globe.dragging = false; });

    globe.canvas.addEventListener('wheel', e => {
      e.preventDefault();
      const factor = Math.exp(-e.deltaY * 0.0014);
      globe.targetZoom = Math.max(0.88, Math.min(16, globe.targetZoom * factor));
    }, { passive: false });

    const zin = $('#globe-zoom-in');
    const zout = $('#globe-zoom-out');
    if (zin) zin.addEventListener('click', () => { globe.targetZoom = Math.min(16, globe.targetZoom * 1.38); });
    if (zout) zout.addEventListener('click', () => { globe.targetZoom = Math.max(0.88, globe.targetZoom * 0.72); });

    if (!globe.rafRunning) {
      globe.rafRunning = true;
      let prev = performance.now();
      let lastIdleDraw = 0;
      const loop = now => {
        const dt = Math.min(0.05, Math.max(0.001, (now - prev) / 1000));
        prev = now;
        if (state.view === 'map') {
          const damp = 1 - Math.exp(-dt * 6.5);
          const moving = globe.dragging
            || Math.abs(globe.targetRot[0] - globe.rot[0]) > 0.015
            || Math.abs(globe.targetRot[1] - globe.rot[1]) > 0.015
            || Math.abs(globe.targetZoom - globe.zoom) > 0.003;

          if (!globe.dragging) {
            globe.rot[0] += (globe.targetRot[0] - globe.rot[0]) * damp;
            globe.rot[1] += (globe.targetRot[1] - globe.rot[1]) * damp;
          }
          globe.zoom += (globe.targetZoom - globe.zoom) * damp;

          if (moving || (now - lastIdleDraw) > 48) {
            lastIdleDraw = now;
            drawGlobeFrame(now);
          }
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  function drawGlobeFrame(now) {
    if (!globe.canvas || !globe.ctx || typeof window.d3 === 'undefined') return;
    const wrap = $('#globe-wrap');
    if (!wrap) return;
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (w < 10 || h < 10) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (globe.canvas.width !== Math.round(w * dpr) || globe.canvas.height !== Math.round(h * dpr)) {
      globe.canvas.width = Math.round(w * dpr);
      globe.canvas.height = Math.round(h * dpr);
    }

    const ctx = globe.ctx;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const isLinen = state.theme === 'linen';
    const baseRadius = Math.min(w, h) * 0.41;
    const radius = baseRadius * globe.zoom;
    const cx = w * 0.5;
    const cy = h * 0.5;

    const proj = window.d3.geoOrthographic()
      .scale(radius)
      .translate([cx, cy])
      .rotate([globe.rot[0], globe.rot[1], 0])
      .clipAngle(90);

    const path = window.d3.geoPath(proj, ctx);

    // 1. Atmospheric Outer Brass Halo
    const haloGrad = ctx.createRadialGradient(cx, cy, radius * 0.88, cx, cy, radius * 1.16);
    if (isLinen) {
      haloGrad.addColorStop(0, 'rgba(142, 110, 59, 0.14)');
      haloGrad.addColorStop(1, 'rgba(245, 239, 228, 0)');
    } else {
      haloGrad.addColorStop(0, 'rgba(201, 168, 106, 0.22)');
      haloGrad.addColorStop(1, 'rgba(13, 12, 10, 0)');
    }
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.16, 0, Math.PI * 2);
    ctx.fill();

    // 2. Ocean Sphere with 3D Museum Spotlight Shading
    const oceanGrad = ctx.createRadialGradient(cx - radius * 0.28, cy - radius * 0.28, radius * 0.1, cx, cy, radius);
    if (isLinen) {
      oceanGrad.addColorStop(0, '#FBF7EE');
      oceanGrad.addColorStop(0.72, '#EDE4D2');
      oceanGrad.addColorStop(1, '#DDD0B8');
    } else {
      oceanGrad.addColorStop(0, '#1B1814');
      oceanGrad.addColorStop(0.68, '#100E0C');
      oceanGrad.addColorStop(1, '#070605');
    }
    ctx.beginPath();
    path({ type: 'Sphere' });
    ctx.fillStyle = oceanGrad;
    ctx.fill();

    // 3. Antique Brass Graticule Meridians
    if (globe.graticule) {
      ctx.beginPath();
      path(globe.graticule);
      ctx.strokeStyle = isLinen ? 'rgba(142, 110, 59, 0.18)' : 'rgba(201, 168, 106, 0.11)';
      ctx.lineWidth = 0.65;
      ctx.stroke();
    }

    // 4. Batched 50m Natural Earth Continents (single path = 15x faster!) + Gilded UK & Burma
    if (globe.ready && globe.land) {
      ctx.beginPath();
      path(globe.land);
      ctx.fillStyle = isLinen ? '#E5DAC5' : '#1E1A15';
      ctx.fill();
      ctx.strokeStyle = isLinen ? 'rgba(142, 110, 59, 0.45)' : 'rgba(201, 168, 106, 0.34)';
      ctx.lineWidth = 0.75;
      ctx.stroke();

      if (globe.borders) {
        ctx.beginPath();
        path(globe.borders);
        ctx.strokeStyle = isLinen ? 'rgba(142, 110, 59, 0.24)' : 'rgba(201, 168, 106, 0.16)';
        ctx.lineWidth = 0.55;
        ctx.stroke();
      }

      if (globe.heritage) {
        ctx.beginPath();
        path(globe.heritage);
        ctx.fillStyle = isLinen ? 'rgba(168, 129, 66, 0.32)' : 'rgba(201, 168, 106, 0.24)';
        ctx.fill();
        ctx.strokeStyle = isLinen ? '#7D5B26' : '#E0BF7D';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = isLinen ? '#8E6E3B' : '#C9A86A';
      ctx.font = 'italic 16px "Cormorant Garamond", serif';
      ctx.textAlign = 'center';
      ctx.fillText('Loading 50m Earth Cartography…', cx, cy);
    }

    // Sphere brass armillary rim
    ctx.beginPath();
    path({ type: 'Sphere' });
    ctx.strokeStyle = isLinen ? 'rgba(142, 110, 59, 0.55)' : 'rgba(201, 168, 106, 0.42)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 5. Luminous Animated 3D Great-Circle Migration Arcs + Travelling Golden Sparks
    const placesById = {};
    MIGRATIONS.places.forEach(p => { placesById[p.id] = p; });
    const pulseT = (now * 0.00022) % 1;

    MIGRATIONS.routes.forEach((rt, idx) => {
      const a = placesById[rt.from];
      const b = placesById[rt.to];
      if (!a || !b) return;
      const inRegion = state.activeMapRegion === 'all' || state.activeMapRegion === rt.region;
      const isSelected = state.activeMapPlace === rt.from || state.activeMapPlace === rt.to;

      const interp = window.d3.geoInterpolate([a.lng, a.lat], [b.lng, b.lat]);
      const coords = [];
      for (let i = 0; i <= 60; i++) coords.push(interp(i / 60));

      ctx.save();
      ctx.beginPath();
      path({ type: 'LineString', coordinates: coords });
      ctx.strokeStyle = isLinen
        ? (isSelected && inRegion ? '#6B4E1F' : 'rgba(142, 110, 59, 0.65)')
        : (isSelected && inRegion ? '#F0D59B' : 'rgba(201, 168, 106, 0.68)');
      ctx.globalAlpha = inRegion ? (isSelected ? 1 : 0.72) : 0.14;
      ctx.lineWidth = isSelected && inRegion ? 2.4 : 1.5;
      if (rt.dashed) ctx.setLineDash([4, 6]);
      if (!isLinen && isSelected && inRegion) {
        ctx.shadowColor = 'rgba(234, 208, 151, 0.85)';
        ctx.shadowBlur = 10;
      }
      ctx.stroke();

      // Travelling luminous golden spark gliding along each active great-circle route!
      if (inRegion) {
        const sparkPos = interp((pulseT + idx * 0.17) % 1);
        const visDist = window.d3.geoDistance(sparkPos, [-globe.rot[0], -globe.rot[1]]);
        if (visDist < Math.PI / 2) {
          const sp = proj(sparkPos);
          if (sp) {
            ctx.setLineDash([]);
            ctx.beginPath();
            ctx.arc(sp[0], sp[1], 3.2, 0, Math.PI * 2);
            ctx.fillStyle = isLinen ? '#6B4E1F' : '#FFF4D4';
            ctx.fill();
          }
        }
      }
      ctx.restore();
    });

    // 6. Glowing Burnished-Brass City Beacons & Crisp Labels (horizon-culled!)
    globe.hitTargets = [];
    const pulseRing = 1 + 0.35 * Math.sin(now * 0.004);
    const labelOffsets = {
      pontardulais: { dx: -14, dy: -16, align: 'right' },
      pembrey:      { dx: -14, dy: 14,  align: 'right' },
      swansea:      { dx: 14,  dy: 14,  align: 'left' },
      cornwall:     { dx: -14, dy: 6,   align: 'right' },
      liverpool:    { dx: -14, dy: -4,  align: 'right' },
      leominster:   { dx: 14,  dy: -10, align: 'left' },
      midlands:     { dx: 14,  dy: 8,   align: 'left' },
      polwarth:     { dx: 14,  dy: 4,   align: 'left' },
      burma:        { dx: 14,  dy: 4,   align: 'left' }
    };

    MIGRATIONS.places.forEach(pl => {
      const dist = window.d3.geoDistance([pl.lng, pl.lat], [-globe.rot[0], -globe.rot[1]]);
      if (dist >= Math.PI / 2 - 0.04) return; // behind horizon
      const pt = proj([pl.lng, pl.lat]);
      if (!pt) return;

      const [px, py] = pt;
      globe.hitTargets.push({ x: px, y: py, place: pl });

      const isSel = pl.id === state.activeMapPlace;
      const haloR = (isSel ? 13 : 8) * pulseRing;

      // Pulsing halo
      ctx.beginPath();
      ctx.arc(px, py, haloR, 0, Math.PI * 2);
      ctx.fillStyle = isLinen ? 'rgba(142, 110, 59, 0.24)' : 'rgba(234, 208, 151, 0.26)';
      ctx.fill();

      // Core brass beacon
      ctx.beginPath();
      ctx.arc(px, py, isSel ? 5.5 : 4, 0, Math.PI * 2);
      ctx.fillStyle = isLinen ? '#7D5B26' : '#F3DBA4';
      ctx.fill();
      ctx.strokeStyle = isLinen ? '#FAF6EE' : '#0D0C0A';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Only show tight South Wales neighbors cleanly when zoomed in or selected
      const tightNeighbor = (pl.id === 'pembrey' || pl.id === 'pontardulais') && globe.zoom < 2.1 && !isSel;
      if (!tightNeighbor) {
        const off = labelOffsets[pl.id] || { dx: 14, dy: 4, align: 'left' };
        const label = pl.name.split(' (')[0];
        ctx.font = `${isSel ? '600 15px' : '500 13.5px'} "Cormorant Garamond", Georgia, serif`;
        ctx.textAlign = off.align;
        ctx.fillStyle = isLinen ? '#1C1814' : '#F2ECE1';
        if (!isLinen) { ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 6; }
        ctx.fillText(label, px + off.dx, py + off.dy);

        ctx.font = '400 9.5px "JetBrains Mono", monospace';
        ctx.fillStyle = isLinen ? '#8E6E3B' : '#C9A86A';
        ctx.fillText(pl.era, px + off.dx, py + off.dy + 13);
        ctx.shadowBlur = 0;
      }
    });

    ctx.restore();
  }

  function syncLeafletTheme() {
    // 3D Globe reads state.theme dynamically on every frame — zero tile reload needed!
  }

  function flyMapRegion(mode) {
    loadGlobeGeo();
    initGlobeCanvas();
    $$('.map-jump-btn').forEach(b => b.classList.toggle('is-active', b.dataset.fly === mode));
    if (mode === 'uk') {
      globe.targetRot = [3.2, -52.8];
      globe.targetZoom = 3.8;
    } else if (mode === 'wales') {
      state.activeMapPlace = 'pontardulais';
      renderMapDossier();
      globe.targetRot = [4.04, -51.68];
      globe.targetZoom = 9.5;
    } else if (mode === 'burma') {
      state.activeMapPlace = 'burma';
      renderMapDossier();
      globe.targetRot = [-96.08, -21.97];
      globe.targetZoom = 3.2;
    } else if (mode === 'world') {
      globe.targetRot = [-46, -38];
      globe.targetZoom = 1.05;
    }
  }

  function renderMigrationMap() {
    loadGlobeGeo();
    initGlobeCanvas();
    renderMapDossier();
  }

  function renderMapDossier() {
    const pl = MIGRATIONS.places.find(p => p.id === state.activeMapPlace) || MIGRATIONS.places[0];
    if (!pl) return;

    const peopleHtml = (pl.people || []).filter(id => PEOPLE[id]).map(id => {
      const p = PEOPLE[id];
      const avatar = p.portrait
        ? `<img src="${esc(p.portrait)}" alt="${esc(p.name)}" />`
        : esc(p.monogram || p.name.slice(0, 2));
      return `
        <button type="button" class="md-person-row" data-map-jump="${esc(p.id)}">
          <div class="md-avatar">${avatar}</div>
          <div>
            <div class="md-pname">${esc(p.name)}</div>
            <div class="md-pdates">${esc(p.dates)} · Gen ${ROMAN[p.gen]}</div>
          </div>
        </button>
      `;
    }).join('');

    els.mapDossier.innerHTML = `
      <div class="md-kicker">Location Dossier · ${esc(pl.kicker)}</div>
      <h2 class="md-title">${esc(pl.name)}</h2>
      <div class="md-era">${esc(pl.era)} · ${(pl.people || []).length} Linked Ancestors</div>
      <p class="md-summary">${esc(pl.summary)}</p>
      <div class="md-people-list">${peopleHtml}</div>
      <button type="button" class="story-tree-btn" id="map-jump-tree">Jump to Pedigree Tree →</button>
    `;

    $$('[data-map-jump]', els.mapDossier).forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.mapJump;
        setView('tree', { personId: pid });
        openFolio(pid);
      });
    });

    const jumpBtn = $('#map-jump-tree', els.mapDossier);
    if (jumpBtn && pl.people && pl.people[0]) {
      jumpBtn.addEventListener('click', () => {
        const pid = pl.people[0];
        setView('tree', { personId: pid });
        openFolio(pid);
      });
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 4: BOUND ARCHIVAL LEDGER & RESEARCH FRONTIER
     ------------------------------------------------------------------------ */
  function citationMatchesCat(c, cat) {
    if (cat === 'all') return true;
    const t = `${c.ref} ${c.type}`.toLowerCase();
    if (cat === 'gro') return t.includes('gro') || t.includes('bmd');
    if (cat === 'military') return t.includes('tna') || t.includes('wo ') || t.includes('wwi') || t.includes('wwii') || t.includes('clipping') || t.includes('leader');
    if (cat === 'census') return t.includes('census') || t.includes('freereg') || t.includes('parish') || t.includes('baptism') || t.includes('register');
    return true;
  }

  function renderLedger() {
    const q = state.ledgerQuery.trim().toLowerCase();
    const filtered = CITATIONS.filter(c => {
      if (!citationMatchesCat(c, state.ledgerCat)) return false;
      if (!q) return true;
      return `${c.ref} ${c.date} ${c.type} ${c.detail}`.toLowerCase().includes(q);
    });

    els.ledgerTable.innerHTML = filtered.length
      ? filtered.map(c => `
          <div class="ledger-row" data-ledger-person="${esc(c.personId || '')}">
            <div class="lr-ref">${esc(c.ref)}</div>
            <div class="lr-date">${esc(c.date)}</div>
            <div class="lr-type">${esc(c.type)}</div>
            <div class="lr-detail">${esc(c.detail)}</div>
          </div>
        `).join('')
      : `<p style="padding: 28px 0; color: var(--ink-muted); font-family: var(--serif); font-style: italic; font-size: 19px;">No archival entries match your filter.</p>`;

    $$('[data-ledger-person]', els.ledgerTable).forEach(row => {
      row.addEventListener('click', () => {
        const pid = row.dataset.ledgerPerson;
        if (pid && PEOPLE[pid]) {
          setView('tree', { personId: pid });
          openFolio(pid);
        }
      });
    });

    els.frontierGrid.innerHTML = FRONTIER.map(f => `
      <article class="frontier-card">
        <div class="fc-num">${esc(f.num)}</div>
        <h4 class="fc-title">${esc(f.title)}</h4>
        <div class="fc-query">${esc(f.query)}</div>
        <p class="fc-why">${esc(f.why)}</p>
      </article>
    `).join('');
  }

  /* ------------------------------------------------------------------------
     SPOTLIGHT SEARCH OVERLAY & DARKROOM LIGHTBOX
     ------------------------------------------------------------------------ */
  function openSearch() {
    els.searchModal.classList.add('is-open');
    els.searchModal.setAttribute('aria-hidden', 'false');
    els.spotlightInput.value = '';
    renderSpotlightResults('');
    setTimeout(() => els.spotlightInput.focus(), 40);
  }

  function closeSearch() {
    els.searchModal.classList.remove('is-open');
    els.searchModal.setAttribute('aria-hidden', 'true');
  }

  function renderSpotlightResults(q) {
    const term = q.trim().toLowerCase();
    const matches = Object.values(PEOPLE).filter(p => {
      if (!term) return true;
      const hay = `${p.name} ${p.aka || ''} ${p.place} ${p.dates} ${p.footnote || ''} ${p.summary || ''}`.toLowerCase();
      return hay.includes(term);
    }).slice(0, 14);

    els.spotlightResults.innerHTML = matches.map(p => `
      <button type="button" class="sr-item" data-sr-id="${esc(p.id)}">
        <span class="sr-name">${esc(p.name)}</span>
        <span class="sr-meta">Gen ${ROMAN[p.gen]} · ${esc(p.dates)}</span>
      </button>
    `).join('');

    $$('[data-sr-id]', els.spotlightResults).forEach(b => {
      b.addEventListener('click', () => {
        const pid = b.dataset.srId;
        closeSearch();
        ensurePersonVisible(pid);
        setView('tree', { personId: pid });
        openFolio(pid);
      });
    });
  }

  function openLightbox(src, title, caption) {
    els.lightboxImg.src = src;
    els.lightboxImg.alt = title || '';
    els.lightboxTitle.textContent = title || '';
    els.lightboxCaption.textContent = caption || '';
    els.lightbox.classList.add('is-open');
    els.lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    els.lightbox.classList.remove('is-open');
    els.lightbox.setAttribute('aria-hidden', 'true');
  }

  /* ------------------------------------------------------------------------
     GLOBAL BINDINGS & BOOTSTRAP
     ------------------------------------------------------------------------ */
  function bindGlobal() {
    // Nav & view links
    $$('[data-go-view]').forEach(btn => {
      btn.addEventListener('click', () => setView(btn.dataset.goView));
    });

    // Cover instant doors
    $('#btn-climb-tree').addEventListener('click', () => setView('tree', { mode: 'climb', gen: 1 }));
    $('#btn-explore-free').addEventListener('click', () => setView('tree', { mode: 'free' }));
    $('#cover-scroll-cue').addEventListener('click', () => setView('tree', { mode: 'climb', gen: 1 }));

    // Continuous 60fps wheel & touch scrubbing on Cover -> smoothly flies through the mist into Gen I!
    els.viewCover.addEventListener('wheel', e => {
      e.preventDefault();
      handleContinuousScrollDelta(e.deltaY);
    }, { passive: false });

    const bindTouchScrub = el => {
      el.addEventListener('touchstart', e => {
        if (e.touches.length === 1) state.touchStartY = e.touches[0].clientY;
      }, { passive: true });
      el.addEventListener('touchmove', e => {
        if (state.touchStartY === null || e.touches.length !== 1) return;
        if (state.view === 'tree' && state.treeMode !== 'climb') return;
        const dy = state.touchStartY - e.touches[0].clientY;
        state.touchStartY = e.touches[0].clientY;
        handleContinuousScrollDelta(dy * 2.2);
      }, { passive: true });
      el.addEventListener('touchend', () => { state.touchStartY = null; });
    };
    bindTouchScrub(els.viewCover);
    bindTouchScrub(els.viewport);

    // Theme toggle
    els.themeToggle.addEventListener('click', () => {
      applyTheme(state.theme === 'darkroom' ? 'linen' : 'darkroom');
    });

    // Folio close
    els.folioClose.addEventListener('click', closeFolio);

    // Map quick camera jumps
    $$('.map-jump-btn').forEach(btn => {
      btn.addEventListener('click', () => flyMapRegion(btn.dataset.fly));
    });

    // Map route filters
    $$('.map-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeMapRegion = btn.dataset.region;
        $$('.map-filter-btn').forEach(b => b.classList.toggle('is-active', b === btn));
        renderMigrationMap();
        if (state.activeMapRegion === 'burma') flyMapRegion('world');
        else if (state.activeMapRegion === 'wales') flyMapRegion('wales');
        else if (state.activeMapRegion === 'all') flyMapRegion('uk');
      });
    });

    // Ledger filters
    $$('.ledger-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.ledgerCat = btn.dataset.cat;
        $$('.ledger-tab').forEach(b => b.classList.toggle('is-active', b === btn));
        renderLedger();
      });
    });
    els.ledgerInput.addEventListener('input', e => {
      state.ledgerQuery = e.target.value;
      renderLedger();
    });

    // Search & Lightbox
    $('#open-search').addEventListener('click', openSearch);
    $('#search-backdrop').addEventListener('click', closeSearch);
    $('#search-close').addEventListener('click', closeSearch);
    els.spotlightInput.addEventListener('input', e => renderSpotlightResults(e.target.value));

    $('#lightbox-close').addEventListener('click', closeLightbox);
    els.lightbox.addEventListener('click', e => { if (e.target === els.lightbox) closeLightbox(); });

    // Keyboard shortcuts
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeSearch();
        closeFolio();
      } else if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        openSearch();
      } else if ((state.view === 'tree' || state.view === 'cover') && state.treeMode === 'climb' && !els.searchModal.classList.contains('is-open')) {
        if (e.key === 'ArrowUp') { e.preventDefault(); focusGeneration(Math.min(9, Math.round(state.climbTarget) + 1), false); }
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = Math.round(state.climbTarget) - 1;
          if (next <= 0) setView('cover');
          else focusGeneration(next, false);
        }
      }
    });

    window.addEventListener('resize', () => {
      if (state.view === 'tree') {
        if (state.treeMode === 'climb') {
          const f = sampleClimbSpline(state.climbPos);
          state.tx = state.targetTx = f.tx;
          state.ty = state.targetTy = f.ty;
          state.scale = state.targetScale = f.scale;
          applyStageTransform();
        } else {
          fitTreeToViewport(false);
        }
      }
    });
  }

  function preloadArchivalImages() {
    const urls = new Set();
    STORIES.forEach(st => {
      if (st.hero && st.hero.src) urls.add(st.hero.src);
      (st.gallery || []).forEach(g => { if (g.src) urls.add(g.src); });
    });
    urls.forEach(src => { const img = new Image(); img.src = src; });
  }

  function boot() {
    applyTheme(state.theme);
    initCurtain();
    buildTree();
    bindTreeInteractions();
    renderStoriesShell();
    renderMigrationMap();
    renderLedger();
    bindGlobal();

    // Prime camera silently underneath Cover at pos=0 so scrolling reveals the tree with ZERO flash!
    const initFrame = sampleClimbSpline(0);
    state.tx = state.targetTx = initFrame.tx;
    state.ty = state.targetTy = initFrame.ty;
    state.scale = state.targetScale = initFrame.scale;
    applyStageTransform();
    applyCoverTreeBlend(0);
    updateEraBanner(1);
    updateTreeHighlights();
    startMotionLoop();

    setTimeout(preloadArchivalImages, 350);
  }

  boot();
})();

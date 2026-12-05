/* ==========================================================================
   Morton & Westron — Interactive Pedigree Engine & Archival Interface
   ========================================================================== */

(function () {
  const DATA = window.FAMILY_DATA;
  const PEOPLE = DATA.people;
  const LAYOUT = DATA.layout;

  const state = {
    view: 'tree',          // 'tree' | 'chronicle' | 'ledger'
    filter: 'all',         // 'all' | 'maternal' | 'paternal' | 'verified'
    rootsUp: true,         // true = Gen I at bottom, Gen VII canopy at top
    selectedId: null,
    hoveredId: null,
    scale: 1,
    tx: 0,
    ty: 0,
    isPanning: false,
    panStartX: 0,
    panStartY: 0,
    dragMoved: false
  };

  /* ---------- DOM References ---------- */
  const els = {
    navBtns: document.querySelectorAll('.nav-btn'),
    viewPanels: document.querySelectorAll('.view-panel'),
    subbar: document.getElementById('tree-subbar'),
    filterPills: document.querySelectorAll('.filter-pill'),
    viewport: document.getElementById('tree-viewport'),
    stage: document.getElementById('tree-stage'),
    edgesSvg: document.getElementById('tree-edges'),
    nodesLayer: document.getElementById('tree-nodes'),
    zoomOut: document.getElementById('zoom-out'),
    zoomIn: document.getElementById('zoom-in'),
    zoomReadout: document.getElementById('zoom-readout'),
    fitBtn: document.getElementById('fit-view'),
    flipBtn: document.getElementById('flip-order'),
    themeBtn: document.getElementById('theme-toggle'),
    searchInput: document.getElementById('ancestor-search'),
    searchDropdown: document.getElementById('search-dropdown'),
    storiesStack: document.getElementById('stories-stack'),
    chronicleList: document.getElementById('chronicle-list'),
    ledgerBody: document.getElementById('ledger-body'),
    frontierGrid: document.getElementById('frontier-grid'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    drawer: document.getElementById('dossier-drawer'),
    drawerClose: document.getElementById('dossier-close'),
    drawerCrest: document.getElementById('dossier-crest'),
    drawerGen: document.getElementById('dossier-gen'),
    drawerName: document.getElementById('dossier-name'),
    drawerAka: document.getElementById('dossier-aka'),
    drawerBody: document.getElementById('dossier-body'),
    lightbox: document.getElementById('archival-lightbox'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxTitle: document.getElementById('lightbox-title'),
    lightboxCredit: document.getElementById('lightbox-credit'),
    lightboxClose: document.getElementById('lightbox-close')
  };

  /* ---------- Helpers ---------- */
  function getRowY(gen) {
    const idx = state.rootsUp ? (7 - gen) : (gen - 1);
    return LAYOUT.rowStart + idx * LAYOUT.rowGap;
  }

  function getStageHeight() {
    return LAYOUT.rowStart + 6 * LAYOUT.rowGap + LAYOUT.cardH + 130;
  }

  function getNodeRect(id) {
    const p = PEOPLE[id];
    const pos = LAYOUT.positions[id];
    const x = pos.x;
    const y = getRowY(p.gen);
    return {
      x,
      y,
      w: LAYOUT.cardW,
      h: LAYOUT.cardH,
      cx: x + LAYOUT.cardW / 2,
      cy: y + LAYOUT.cardH / 2,
      top: y,
      bottom: y + LAYOUT.cardH,
      left: x,
      right: x + LAYOUT.cardW
    };
  }

  /* Collect entire direct bloodline (ancestors + descendants + spouse) for highlighting */
  function getLineageSet(startId) {
    const set = new Set();
    if (!startId || !PEOPLE[startId]) return set;
    set.add(startId);

    const walkUp = (id) => {
      const p = PEOPLE[id];
      if (!p) return;
      (p.parents || []).forEach(pid => {
        if (!set.has(pid)) {
          set.add(pid);
          walkUp(pid);
        }
      });
    };

    const walkDown = (id) => {
      const p = PEOPLE[id];
      if (!p) return;
      (p.children || []).forEach(cid => {
        if (!set.has(cid)) {
          set.add(cid);
          walkDown(cid);
        }
      });
    };

    walkUp(startId);
    walkDown(startId);
    const sp = PEOPLE[startId].spouse;
    if (sp) set.add(sp);
    return set;
  }

  function tierBadgeHTML(tier, label) {
    const icon = tier === 'strong'
      ? '<svg width="10" height="10" viewBox="0 0 16 16" fill="none"><path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : tier === 'moderate'
        ? '<svg width="10" height="10" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5" stroke="currentColor" stroke-width="2"/></svg>'
        : '<svg width="10" height="10" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2.5 2.5"/></svg>';
    return `<span class="tier-tag tier-${tier}">${icon}${label}</span>`;
  }

  /* ---------- Render Tree Stage ---------- */
  function renderTree() {
    const stageH = getStageHeight();
    els.stage.style.width = `${LAYOUT.width}px`;
    els.stage.style.height = `${stageH}px`;
    els.edgesSvg.setAttribute('width', LAYOUT.width);
    els.edgesSvg.setAttribute('height', stageH);
    els.edgesSvg.setAttribute('viewBox', `0 0 ${LAYOUT.width} ${stageH}`);

    // Clear layers
    els.nodesLayer.innerHTML = '';
    els.edgesSvg.innerHTML = '';

    // 1. Generation Bands along left edge
    DATA.generations.forEach(g => {
      const y = getRowY(g.gen);
      const band = document.createElement('div');
      band.className = 'gen-band';
      band.style.top = `${y + 18}px`;
      band.innerHTML = `
        <span class="gen-roman">${g.roman}</span>
        <span class="gen-title">${g.title}</span>
        <span class="gen-roman" style="opacity:0.75; letter-spacing:0.04em;">${g.era}</span>
      `;
      els.nodesLayer.appendChild(band);

      const rule = document.createElement('div');
      rule.className = 'gen-rule';
      rule.style.top = `${y - 26}px`;
      els.nodesLayer.appendChild(rule);
    });

    // 2. SVG Edges (Marriages + Parent-Child Bezier Curves)
    const svgNS = 'http://www.w3.org/2000/svg';
    const addPath = (d, classes, meta = {}) => {
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', `edge-path ${classes}`);
      Object.entries(meta).forEach(([k, v]) => path.dataset[k] = v);
      els.edgesSvg.appendChild(path);
    };

    const addCircle = (cx, cy, r, classes, meta = {}) => {
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', cx);
      c.setAttribute('cy', cy);
      c.setAttribute('r', r);
      c.setAttribute('class', classes);
      Object.entries(meta).forEach(([k, v]) => c.dataset[k] = v);
      els.edgesSvg.appendChild(c);
    };

    // Marriage Unions & Child Connections (supports single child or multi-sibling fan)
    LAYOUT.marriages.forEach(([p1Id, p2Id, childIds]) => {
      const children = Array.isArray(childIds) ? childIds : [childIds];
      const r1 = getNodeRect(p1Id);
      const r2 = getNodeRect(p2Id);

      // Left & right partner order
      const leftR = r1.cx < r2.cx ? r1 : r2;
      const rightR = r1.cx < r2.cx ? r2 : r1;
      const unionX = (leftR.right + rightR.left) / 2;
      const unionY = leftR.cy;

      const isPaternal = PEOPLE[p1Id].branch === 'paternal' && PEOPLE[p2Id].branch === 'paternal';
      const branchEdgeClass = isPaternal ? 'is-paternal-edge' : '';

      // Marriage horizontal bar
      addPath(
        `M ${leftR.right} ${unionY} L ${rightR.left} ${unionY}`,
        `is-marriage ${branchEdgeClass}`,
        { from: p1Id, to: p2Id, children: children.join(',') }
      );

      // Branch curve from union midpoint to each child
      children.forEach(childId => {
        const rc = getNodeRect(childId);
        const startY = unionY;
        const endX = rc.cx;
        const endY = state.rootsUp ? rc.top : rc.bottom;
        const midY = (startY + endY) / 2;

        addPath(
          `M ${unionX} ${startY} C ${unionX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`,
          `${branchEdgeClass}`,
          { from: p1Id, from2: p2Id, to: childId }
        );
      });

      // Union medallion dot
      addCircle(unionX, unionY, 4.5, 'edge-union-dot', { from: p1Id, from2: p2Id, children: children.join(',') });
    });

    // Single-Node Parent Links (Gen 7 couples / Earlier candidates)
    LAYOUT.singleLinks.forEach(([parentId, childId, isSpec]) => {
      const rp = getNodeRect(parentId);
      const rc = getNodeRect(childId);

      const startX = rp.cx;
      const startY = state.rootsUp ? rp.bottom : rp.top;
      const endX = rc.cx;
      const endY = state.rootsUp ? rc.top : rc.bottom;
      const midY = (startY + endY) / 2;

      const branchClass = PEOPLE[parentId].branch === 'paternal'
        ? 'is-paternal-edge'
        : PEOPLE[parentId].branch === 'scottish'
          ? 'is-scottish-edge'
          : '';

      addPath(
        `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`,
        `${branchClass} ${isSpec ? 'is-speculative' : ''}`,
        { from: parentId, to: childId }
      );
    });

    // 3. Ancestor Node Cards
    Object.values(PEOPLE).forEach(p => {
      const rect = getNodeRect(p.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'node-card';
      card.id = `node-${p.id}`;
      card.dataset.id = p.id;
      card.dataset.branch = p.branch;
      card.dataset.tier = p.tier;
      card.style.left = `${rect.x}px`;
      card.style.top = `${rect.y}px`;
      card.style.height = `${rect.h}px`;

      card.innerHTML = `
        <div class="node-head">
          <span class="node-monogram">${p.monogram}</span>
          ${tierBadgeHTML(p.tier, p.tierLabel)}
        </div>
        <h3 class="node-name">${p.name}</h3>
        <p class="node-dates">${p.dates}</p>
        <div class="node-place">${p.place}</div>
        <div class="node-footnote">
          <span class="node-footnote-text">${p.footnote}</span>
          <span class="node-arrow" aria-hidden="true">→</span>
        </div>
      `;

      card.addEventListener('mouseenter', () => {
        state.hoveredId = p.id;
        applyVisualStates();
      });
      card.addEventListener('mouseleave', () => {
        state.hoveredId = null;
        applyVisualStates();
      });
      card.addEventListener('click', (e) => {
        if (state.dragMoved) return;
        e.stopPropagation();
        openDossier(p.id);
      });

      els.nodesLayer.appendChild(card);
    });

    applyVisualStates();
  }

  /* ---------- Highlighting & Filtering ---------- */
  function matchesFilter(p) {
    if (state.filter === 'all') return true;
    if (state.filter === 'maternal') return p.branch === 'maternal' || p.branch === 'scottish' || p.branch === 'self';
    if (state.filter === 'paternal') return p.branch === 'paternal' || p.branch === 'self';
    if (state.filter === 'verified') return p.tier === 'strong';
    return true;
  }

  function applyVisualStates() {
    const activeId = state.hoveredId || state.selectedId;
    const lineage = activeId ? getLineageSet(activeId) : null;

    els.stage.classList.toggle('has-highlight', Boolean(activeId));

    document.querySelectorAll('.node-card').forEach(card => {
      const id = card.dataset.id;
      const p = PEOPLE[id];
      card.classList.toggle('is-selected', id === state.selectedId);
      card.classList.toggle('is-highlighted', Boolean(lineage && lineage.has(id)));
      card.classList.toggle('is-dimmed-filter', !matchesFilter(p));
    });

    els.edgesSvg.querySelectorAll('.edge-path, .edge-union-dot').forEach(el => {
      const { from, from2, to, children } = el.dataset;
      let lit = false;
      if (lineage) {
        if (children) {
          const childList = children.split(',');
          const anyChildLit = childList.some(cid => lineage.has(cid));
          lit = anyChildLit && (lineage.has(from) || lineage.has(to || from2));
        } else if (from2) {
          lit = lineage.has(to) && (lineage.has(from) || lineage.has(from2));
        } else {
          lit = lineage.has(from) && lineage.has(to);
        }
      }
      el.classList.toggle('is-highlighted', lit);
    });
  }

  /* ---------- Pan & Zoom Controls ---------- */
  function updateTransform(animate = false) {
    els.stage.style.transition = animate ? 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    els.stage.style.transform = `translate3d(${state.tx}px, ${state.ty}px, 0) scale(${state.scale})`;
    els.zoomReadout.textContent = `${Math.round(state.scale * 100)}%`;
  }

  function fitToView(animate = true) {
    const vw = els.viewport.clientWidth || window.innerWidth;
    const vh = els.viewport.clientHeight || (window.innerHeight - 120);
    const stageH = getStageHeight();
    const padX = vw < 768 ? 24 : 52;
    const padY = 44;

    const scaleX = (vw - padX * 2) / LAYOUT.width;
    const scaleY = (vh - padY * 2) / stageH;
    const targetScale = Math.max(0.22, Math.min(1.0, Math.min(scaleX, scaleY)));

    state.scale = targetScale;
    state.tx = (vw - LAYOUT.width * targetScale) / 2;
    state.ty = Math.max(18, (vh - stageH * targetScale) / 2 - 12);
    updateTransform(animate);
  }

  function centerOnNode(id, targetScale = 0.92) {
    if (!PEOPLE[id]) return;
    const vw = els.viewport.clientWidth || window.innerWidth;
    const vh = els.viewport.clientHeight || (window.innerHeight - 120);
    const r = getNodeRect(id);
    const drawerOffset = vw > 960 ? 210 : 0;

    state.scale = Math.max(state.scale, targetScale);
    state.tx = (vw - drawerOffset) / 2 - r.cx * state.scale;
    state.ty = vh / 2 - r.cy * state.scale;
    updateTransform(true);
  }

  function zoomBy(delta, pivotX, pivotY) {
    const vw = els.viewport.clientWidth;
    const vh = els.viewport.clientHeight;
    const px = pivotX ?? vw / 2;
    const py = pivotY ?? vh / 2;

    const oldScale = state.scale;
    const newScale = Math.max(0.22, Math.min(1.65, oldScale * delta));
    const ratio = newScale / oldScale;

    state.tx = px - (px - state.tx) * ratio;
    state.ty = py - (py - state.ty) * ratio;
    state.scale = newScale;
    updateTransform(false);
  }

  /* Pointer Panning */
  els.viewport.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.canvas-hud')) return;
    state.isPanning = true;
    state.dragMoved = false;
    state.panStartX = e.clientX - state.tx;
    state.panStartY = e.clientY - state.ty;
    els.viewport.classList.add('is-panning');
  });

  window.addEventListener('pointermove', (e) => {
    if (!state.isPanning) return;
    const nextTx = e.clientX - state.panStartX;
    const nextTy = e.clientY - state.panStartY;
    if (Math.hypot(nextTx - state.tx, nextTy - state.ty) > 4) {
      state.dragMoved = true;
    }
    state.tx = nextTx;
    state.ty = nextTy;
    updateTransform(false);
  });

  window.addEventListener('pointerup', () => {
    if (!state.isPanning) return;
    state.isPanning = false;
    els.viewport.classList.remove('is-panning');
    setTimeout(() => { state.dragMoved = false; }, 30);
  });

  els.viewport.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = els.viewport.getBoundingClientRect();
    const factor = e.deltaY < 0 ? 1.09 : 0.92;
    zoomBy(factor, e.clientX - rect.left, e.clientY - rect.top);
  }, { passive: false });

  els.viewport.addEventListener('dblclick', (e) => {
    if (e.target.closest('.node-card')) return;
    fitToView(true);
  });

  els.zoomIn.addEventListener('click', () => zoomBy(1.18));
  els.zoomOut.addEventListener('click', () => zoomBy(0.84));
  els.fitBtn.addEventListener('click', () => fitToView(true));
  els.flipBtn.addEventListener('click', () => {
    state.rootsUp = !state.rootsUp;
    els.flipBtn.querySelector('span').textContent = state.rootsUp ? 'Roots Up ↑' : 'Top Down ↓';
    renderTree();
    fitToView(true);
  });

  /* ---------- Archival Dossier Drawer ---------- */
  function openDossier(id, shouldCenter = false) {
    const p = PEOPLE[id];
    if (!p) return;

    state.selectedId = id;
    applyVisualStates();

    els.drawerCrest.textContent = p.monogram;
    els.drawerCrest.dataset.branch = p.branch;
    els.drawerGen.textContent = p.relationship;
    els.drawerName.textContent = p.name;
    els.drawerAka.textContent = p.aka || '';
    els.drawerAka.style.display = p.aka ? 'block' : 'none';

    const relationChips = [];
    (p.parents || []).forEach(pid => {
      if (PEOPLE[pid]) relationChips.push({ role: 'Parent', person: PEOPLE[pid] });
    });
    if (p.spouse && PEOPLE[p.spouse]) {
      relationChips.push({ role: 'Spouse', person: PEOPLE[p.spouse] });
    }
    (p.children || []).forEach(cid => {
      if (PEOPLE[cid]) relationChips.push({ role: 'Child', person: PEOPLE[cid] });
    });

    els.drawerBody.innerHTML = `
      <div class="dossier-meta-row">
        ${tierBadgeHTML(p.tier, p.tierLabel)}
        <span class="dossier-dates-pill">${p.dates}</span>
        <span class="dossier-dates-pill">${p.place}</span>
      </div>

      <p class="dossier-summary">${p.summary}</p>

      ${p.media && p.media.length ? `
        <div>
          <h4 class="dossier-section-title">Archival Clippings &amp; Photographs</h4>
          <div class="dossier-media-list">
            ${p.media.map(m => `
              <figure class="media-figure ${m.clipping ? 'is-clipping' : ''}" data-lightbox-src="${m.src}" data-lightbox-title="${m.title.replace(/"/g, '&quot;')}" data-lightbox-caption="${m.caption.replace(/"/g, '&quot;')}">
                <img src="${m.src}" alt="${m.title.replace(/"/g, '&quot;')}" loading="lazy" />
                <figcaption class="media-caption">
                  <span class="media-caption-title">${m.title}</span>
                  <span class="media-caption-sub">${m.caption}</span>
                </figcaption>
              </figure>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${p.history ? `<div class="dossier-history-box">${p.history}</div>` : ''}

      <div>
        <h4 class="dossier-section-title">Archival Record &amp; Vital Facts</h4>
        <div class="dossier-facts">
          ${p.facts.map(([k, v]) => `
            <div class="fact-row">
              <span class="fact-key">${k}</span>
              <span class="fact-val">${v}</span>
            </div>
          `).join('')}
        </div>
      </div>

      ${p.links && p.links.length ? `
        <div>
          <h4 class="dossier-section-title">External Archives &amp; Records</h4>
          <div class="archive-links">
            ${p.links.map(l => `
              <a class="archive-link-btn" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${relationChips.length ? `
        <div>
          <h4 class="dossier-section-title">Direct Family Connections</h4>
          <div class="relation-group">
            ${relationChips.map(r => `
              <button type="button" class="person-chip" data-jump="${r.person.id}">
                <span style="opacity:0.65;">${r.role}:</span> ${r.person.name}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div>
        <h4 class="dossier-section-title">Primary Sources &amp; Citations</h4>
        <ul class="dossier-sources">
          ${p.sources.map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>
    `;

    els.drawerBody.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.jump;
        openDossier(targetId, true);
      });
    });

    bindLightboxTriggers(els.drawerBody);

    els.drawerBackdrop.classList.add('is-open');
    els.drawer.classList.add('is-open');

    if (shouldCenter && state.view === 'tree') {
      centerOnNode(id);
    }
  }

  function closeDossier() {
    state.selectedId = null;
    applyVisualStates();
    els.drawerBackdrop.classList.remove('is-open');
    els.drawer.classList.remove('is-open');
  }

  els.drawerClose.addEventListener('click', closeDossier);
  els.drawerBackdrop.addEventListener('click', closeDossier);

  /* ---------- Full-Screen Archival Lightbox ---------- */
  function openLightbox(src, title, credit) {
    els.lightboxImg.src = src;
    els.lightboxImg.alt = title || '';
    els.lightboxTitle.textContent = title || '';
    els.lightboxCredit.textContent = credit || '';
    els.lightbox.classList.add('is-open');
  }

  function closeLightbox() {
    els.lightbox.classList.remove('is-open');
  }

  function bindLightboxTriggers(root) {
    root.querySelectorAll('[data-lightbox-src]').forEach(el => {
      el.addEventListener('click', () => {
        openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxTitle, el.dataset.lightboxCaption);
      });
    });
  }

  els.lightboxClose.addEventListener('click', closeLightbox);
  els.lightbox.addEventListener('click', (e) => {
    if (e.target === els.lightbox) closeLightbox();
  });

  /* ---------- Render Stories & Clippings ---------- */
  function renderStories() {
    if (!els.storiesStack || !DATA.stories) return;
    els.storiesStack.innerHTML = DATA.stories.map(st => `
      <article class="story-article">
        ${st.hero ? `
          <div class="story-hero-media ${st.hero.clipping ? 'is-clipping' : ''}" data-lightbox-src="${st.hero.src}" data-lightbox-title="${st.hero.title.replace(/"/g, '&quot;')}" data-lightbox-caption="${st.hero.caption.replace(/"/g, '&quot;')}">
            <img src="${st.hero.src}" alt="${st.hero.title.replace(/"/g, '&quot;')}" loading="lazy" />
            <span class="story-zoom-badge">Click to inspect full resolution ⤢</span>
          </div>
        ` : ''}
        <div class="story-content">
          <div class="story-kicker-row">
            <span class="story-kicker">${st.kicker}</span>
            ${tierBadgeHTML(st.tier, st.tierLabel)}
          </div>
          <h3 class="story-title">${st.title}</h3>
          ${st.paragraphs.map(para => `<p class="story-prose">${para}</p>`).join('')}

          ${st.quote ? `
            <blockquote class="newspaper-quote">
              <div class="newspaper-quote-head">${st.quote.source}</div>
              <p>${st.quote.text}</p>
            </blockquote>
          ` : ''}

          ${st.gallery && st.gallery.length ? `
            <div class="story-gallery">
              ${st.gallery.map(g => `
                <figure class="media-figure ${g.clipping ? 'is-clipping' : ''}" data-lightbox-src="${g.src}" data-lightbox-title="${g.title.replace(/"/g, '&quot;')}" data-lightbox-caption="${g.caption.replace(/"/g, '&quot;')}">
                  <img src="${g.src}" alt="${g.title.replace(/"/g, '&quot;')}" loading="lazy" />
                  <figcaption class="media-caption">
                    <span class="media-caption-title">${g.title}</span>
                    <span class="media-caption-sub">${g.caption}</span>
                  </figcaption>
                </figure>
              `).join('')}
            </div>
          ` : ''}

          <div class="story-footer">
            <div class="chronicle-links">
              ${(st.people || []).filter(id => PEOPLE[id]).map(id => `
                <button type="button" class="person-chip" data-open="${id}">${PEOPLE[id].name} →</button>
              `).join('')}
            </div>
            ${st.links && st.links.length ? `
              <div class="archive-links">
                ${st.links.map(l => `<a class="archive-link-btn" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      </article>
    `).join('');

    els.storiesStack.querySelectorAll('[data-open]').forEach(btn => {
      btn.addEventListener('click', () => openDossier(btn.dataset.open));
    });
    bindLightboxTriggers(els.storiesStack);
  }

  /* ---------- Render Chronicle & Archival Ledger ---------- */
  function renderChronicle() {
    els.chronicleList.innerHTML = DATA.chronicle.map(item => `
      <article class="chronicle-entry" data-tier="${item.tier}">
        <div class="chronicle-top">
          <span class="chronicle-year">${item.year}</span>
          ${tierBadgeHTML(item.tier, item.tier === 'strong' ? 'Verified Record' : item.tier === 'moderate' ? 'Moderate / Lead' : 'Candidate')}
        </div>
        <h2 class="chronicle-title">${item.title}</h2>
        <p class="chronicle-desc">${item.desc}</p>
        ${item.context ? `<div class="chronicle-context">${item.context}</div>` : ''}
        <div class="chronicle-links">
          ${item.people.filter(id => PEOPLE[id]).map(id => `
            <button type="button" class="person-chip" data-open="${id}">${PEOPLE[id].name} →</button>
          `).join('')}
        </div>
      </article>
    `).join('');

    els.chronicleList.querySelectorAll('[data-open]').forEach(btn => {
      btn.addEventListener('click', () => openDossier(btn.dataset.open));
    });
  }

  function renderLedger() {
    els.ledgerBody.innerHTML = DATA.citations.map(c => `
      <tr data-open="${c.personId}">
        <td><span class="mono-code">${c.ref}</span></td>
        <td style="white-space:nowrap;">${c.date}</td>
        <td style="font-weight:500; color:var(--ink-primary);">${c.type}</td>
        <td>${c.detail}</td>
        <td>${tierBadgeHTML(c.tier, c.tier === 'strong' ? 'Verified' : 'Moderate')}</td>
      </tr>
    `).join('');

    els.ledgerBody.querySelectorAll('[data-open]').forEach(row => {
      row.addEventListener('click', () => openDossier(row.dataset.open));
    });

    els.frontierGrid.innerHTML = DATA.frontier.map(f => `
      <div class="frontier-card">
        <span class="frontier-num">${f.num}</span>
        <h3 class="frontier-title">${f.title}</h3>
        <div class="frontier-query">${f.query}</div>
        <p class="frontier-why">${f.why}</p>
      </div>
    `).join('');
  }

  /* ---------- View Switching & Filters ---------- */
  function switchView(view) {
    state.view = view;
    els.navBtns.forEach(b => b.classList.toggle('is-active', b.dataset.view === view));
    els.viewPanels.forEach(p => p.classList.toggle('is-active', p.id === `view-${view}`));
    els.subbar.style.display = view === 'tree' ? 'block' : 'none';
    if (view === 'tree') {
      requestAnimationFrame(() => fitToView(false));
    }
  }

  els.navBtns.forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  els.filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      state.filter = pill.dataset.filter;
      els.filterPills.forEach(p => p.classList.toggle('is-active', p === pill));
      applyVisualStates();
    });
  });

  /* ---------- Search (⌘K / Instant) ---------- */
  function runSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      els.searchDropdown.classList.remove('is-open');
      return;
    }
    const matches = Object.values(PEOPLE).filter(p => {
      const hay = `${p.name} ${p.aka || ''} ${p.place} ${p.dates} ${p.footnote} ${p.summary}`.toLowerCase();
      return hay.includes(q);
    });

    if (!matches.length) {
      els.searchDropdown.innerHTML = `<div style="padding:12px; font-size:0.8rem; color:var(--ink-muted);">No matching ancestor or record found.</div>`;
    } else {
      els.searchDropdown.innerHTML = matches.map(p => `
        <button type="button" class="search-item" data-pick="${p.id}">
          <span class="search-item-name">${p.name}</span>
          <span class="search-item-meta">${p.relationship} · ${p.place}</span>
        </button>
      `).join('');

      els.searchDropdown.querySelectorAll('[data-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.pick;
          els.searchDropdown.classList.remove('is-open');
          els.searchInput.value = '';
          if (state.view !== 'tree') switchView('tree');
          openDossier(id, true);
        });
      });
    }
    els.searchDropdown.classList.add('is-open');
  }

  els.searchInput.addEventListener('input', (e) => runSearch(e.target.value));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrap')) {
      els.searchDropdown.classList.remove('is-open');
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      els.searchInput.focus();
    } else if (e.key === 'Escape') {
      closeLightbox();
      closeDossier();
      els.searchDropdown.classList.remove('is-open');
    }
  });

  /* ---------- Theme Toggle (Paper vs Library Dark) ---------- */
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('mw-tree-theme', theme);
    els.themeBtn.querySelector('span').textContent = theme === 'dark' ? 'Paper' : 'Library';
  }

  const savedTheme = localStorage.getItem('mw-tree-theme') || 'light';
  applyTheme(savedTheme);

  els.themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  /* ---------- Init ---------- */
  const hudCit = document.getElementById('hud-citations-count');
  if (hudCit && DATA.citations) hudCit.textContent = String(DATA.citations.length);
  renderTree();
  renderStories();
  renderChronicle();
  renderLedger();
  window.addEventListener('resize', () => {
    if (state.view === 'tree') fitToView(false);
  });
  requestAnimationFrame(() => fitToView(false));
})();

/* Shared utilities for the MTH028 review site. */
(function () {
  'use strict';

  const KEY = 'mth028.fieldnotes.v1';
  const STATE_VERSION = 1;
  const GATE_ORIGIN = 'https://mth028-field-notes.pages.dev';

  const gateUrl = (path) =>
    location.hostname.endsWith('.pages.dev') ? path : `${GATE_ORIGIN}/${path}`;

  const defaultState = () => ({
    version: STATE_VERSION,
    studied: [],          // section ids
    attempts: {},         // qid -> { right, wrong, last }
    bookmarks: [],        // qids
    exams: []             // { date, score, total }
  });

  let cache = null;

  function load() {
    if (cache) return cache;
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { /* storage blocked */ }
    if (!raw) { cache = defaultState(); return cache; }
    try {
      const data = JSON.parse(raw);
      if (!data || data.version !== STATE_VERSION) throw new Error('version');
      cache = Object.assign(defaultState(), data);
    } catch (e) {
      cache = defaultState();
    }
    return cache;
  }

  function save() {
    if (!cache) return;
    try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch (e) { /* ignore */ }
    document.dispatchEvent(new CustomEvent('mth028:state'));
  }

  const Store = {
    get state() { return load(); },
    isStudied(id) { return load().studied.includes(id); },
    markStudied(id, on = true) {
      const s = load();
      const i = s.studied.indexOf(id);
      if (on && i < 0) s.studied.push(id);
      if (!on && i >= 0) s.studied.splice(i, 1);
      save();
    },
    record(qid, correct) {
      const s = load();
      const a = s.attempts[qid] || { right: 0, wrong: 0, last: null };
      if (correct) a.right += 1; else a.wrong += 1;
      a.last = correct ? 'right' : 'wrong';
      s.attempts[qid] = a;
      save();
    },
    attempt(qid) { return load().attempts[qid] || null; },
    isBookmarked(qid) { return load().bookmarks.includes(qid); },
    toggleBookmark(qid) {
      const s = load();
      const i = s.bookmarks.indexOf(qid);
      if (i >= 0) s.bookmarks.splice(i, 1); else s.bookmarks.push(qid);
      save();
      return i < 0;
    },
    addExam(score, total) {
      const s = load();
      s.exams.push({ date: new Date().toISOString(), score, total });
      save();
    },
    stats() {
      const s = load();
      let right = 0, wrong = 0;
      Object.values(s.attempts).forEach(a => { right += a.right; wrong += a.wrong; });
      return {
        studied: s.studied.length,
        attempted: Object.keys(s.attempts).length,
        right, wrong,
        bookmarks: s.bookmarks.length
      };
    },
    reset() {
      cache = defaultState();
      save();
    }
  };

  /* ---------- tiny DOM helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  function param(name) {
    return new URLSearchParams(location.search).get(name);
  }

  function daysUntil(dateStr) {
    const target = new Date(dateStr + 'T00:00:00+08:00');
    const now = new Date();
    const a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const b = Date.UTC(target.getFullYear(), target.getMonth(), target.getDate());
    return Math.max(0, Math.round((b - a) / 86400000));
  }

  /* ---------- nav ---------- */
  function initNav() {
    const toggle = $('.nav-toggle');
    const nav = $('.nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    const file = location.pathname.split('/').pop() || 'index.html';
    $$('.nav a').forEach(a => {
      const href = a.getAttribute('href');
      if (href === file || (file === '' && href === 'index.html')) a.classList.add('active');
    });
    const stats = Store.stats();
    const badge = $('.nav-count');
    if (badge) {
      const n = stats.wrong > 0 ? stats.wrong : 0;
      badge.textContent = n;
      badge.classList.toggle('hide', n === 0);
    }
  }

  async function initAuthNav() {
    const nav = $('.nav');
    if (!nav) return;
    const shopLink = () => {
      const a = document.createElement('a');
      a.className = 'nav-auth';
      a.href = gateUrl('login.html');
      a.textContent = '解锁题库';
      nav.appendChild(a);
    };
    if (!/^https?:$/.test(location.protocol)) return;
    if (!location.hostname.endsWith('.pages.dev')) { shopLink(); return; }
    try {
      const res = await fetch('/api/me', {
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      });
      if (!res.ok) { shopLink(); return; }
      const me = await res.json();
      const a = document.createElement('a');
      a.className = 'nav-auth';
      if (me.authenticated) {
        a.href = '#';
        a.textContent = me.role === 'owner' ? '站长 · 退出' : '已解锁 · 退出';
        a.addEventListener('click', async (e) => {
          e.preventDefault();
          try { await fetch('/api/logout', { method: 'POST' }); } catch (err) { /* ignore */ }
          location.href = '/';
        });
      } else {
        a.href = 'login.html';
        a.textContent = '解锁题库';
      }
      nav.appendChild(a);
    } catch (err) {
      shopLink();
    }
  }

  /* ---------- home ---------- */
  function initHome() {
    const d = $('#days-left');
    if (d) d.textContent = daysUntil('2026-12-14');

    const s = Store.stats();
    const studiedEl = $('#stat-studied');
    if (studiedEl) studiedEl.textContent = s.studied;
    const attEl = $('#stat-attempted');
    if (attEl) attEl.textContent = s.attempted;
    const accEl = $('#stat-accuracy');
    if (accEl) {
      const total = s.right + s.wrong;
      accEl.textContent = total ? Math.round(s.right / total * 100) + '%' : '—';
    }
    const bmEl = $('#stat-bookmarks');
    if (bmEl) bmEl.textContent = s.bookmarks;

    // chapter progress
    if (window.CURRICULUM) {
      window.CURRICULUM.forEach(ch => {
        const card = document.querySelector(`[data-chapter="${ch.id}"]`);
        if (!card) return;
        const total = ch.sections.length;
        const done = ch.sections.filter(x => Store.isStudied(x.id)).length;
        const bar = card.querySelector('.bar > i');
        const label = card.querySelector('[data-progress-label]');
        if (bar) bar.style.width = total ? Math.round(done / total * 100) + '%' : '0%';
        if (label) label.textContent = `${done}/${total} 节`;
      });
    }

    // today's suggestion
    const planTitle = $('#plan-title');
    const planText = $('#plan-text');
    if (planTitle && window.PLAN) {
      const left = daysUntil('2026-12-14');
      const item = window.PLAN.find(p => p.daysLeft <= left) || window.PLAN[window.PLAN.length - 1];
      planTitle.textContent = item.title;
      planText.textContent = item.text;
      const planDate = $('#plan-date');
      if (planDate) {
        const day = new Date(2026, 11, 14 - item.daysLeft);
        planDate.textContent = `${pad(day.getMonth() + 1)}/${pad(day.getDate())}`;
      }
    }
  }

  /* ---------- learn ---------- */
  function initLearn() {
    if (!window.CURRICULUM) return;
    const params = new URLSearchParams(location.search);
    let active = params.get('s') || (window.CURRICULUM[0].sections[0] && window.CURRICULUM[0].sections[0].id);
    const doc = $('#doc');
    const side = $('#side');
    if (!doc || !side) return;

    const flat = [];
    window.CURRICULUM.forEach(ch => ch.sections.forEach(sec => flat.push({ ch, sec })));

    function renderSide() {
      side.innerHTML = '';
      window.CURRICULUM.forEach(ch => {
        const h = el('div', 'side-chapter', `CH ${ch.num} · ${ch.short}`);
        side.appendChild(h);
        ch.sections.forEach(sec => {
          const a = el('a', '', sec.title);
          a.href = `learn.html?s=${encodeURIComponent(sec.id)}`;
          if (sec.id === active) a.classList.add('active');
          side.appendChild(a);
        });
      });
    }

    function renderDoc() {
      const idx = flat.findIndex(x => x.sec.id === active);
      const item = flat[idx] || flat[0];
      if (!item) return;
      const { ch, sec } = item;
      const done = Store.isStudied(sec.id);
      const html = `
        <div class="doc-intro">
          <div class="eyebrow">Chapter ${ch.num} · ${ch.en}</div>
          <h2>${ch.num} ${ch.title}</h2>
          <div class="en">${ch.en} · ${ch.sections.length} sections</div>
          <p>${ch.intro}</p>
        </div>
        <article class="sec-card" id="sec-${sec.id}">
          <div class="sec-head">
            <span class="sec-no">${sec.no}</span>
            <h3>${sec.title}<span class="en">${sec.en}</span></h3>
          </div>
          <ul class="points">${sec.points.map(p => `<li>${p}</li>`).join('')}</ul>
          ${sec.formulas && sec.formulas.length ? `
          <div class="formula-box">
            ${sec.formulas.map(f => `<div class="f">${f}</div>`).join('')}
          </div>` : ''}
          ${sec.example ? `
          <div class="example">
            <div class="label">Worked example</div>
            <p><b>${sec.example.q}</b></p>
            <p class="sol">${sec.example.sol}</p>
          </div>` : ''}
          ${sec.pitfall ? `<div class="pitfall"><span class="label">Trap</span>${sec.pitfall}</div>` : ''}
          <div class="sec-foot">
            <button class="btn btn-sm ${done ? 'btn-accent' : ''}" id="mark-done">${done ? '✓ 已掌握' : '标记为已掌握'}</button>
            <a class="btn btn-sm btn-ghost" href="${gateUrl('practice.html')}?chapter=${ch.id}">刷本章题 →</a>
          </div>
        </article>
        <div class="prevnext">
          ${idx > 0 ? `<a class="btn btn-ghost btn-sm" href="learn.html?s=${flat[idx - 1].sec.id}">← ${flat[idx - 1].sec.title}</a>` : '<span></span>'}
          ${idx < flat.length - 1 ? `<a class="btn btn-sm" href="learn.html?s=${flat[idx + 1].sec.id}">${flat[idx + 1].sec.title} →</a>` : '<span></span>'}
        </div>`;
      doc.innerHTML = html;
      const btn = $('#mark-done');
      btn.addEventListener('click', () => {
        const now = !Store.isStudied(sec.id);
        Store.markStudied(sec.id, now);
        btn.textContent = now ? '✓ 已掌握' : '标记为已掌握';
        btn.classList.toggle('btn-accent', now);
      });
      renderSide();
      const activeLink = side.querySelector('a.active');
      if (activeLink) {
        const r = activeLink.getBoundingClientRect();
        const sr = side.getBoundingClientRect();
        side.scrollTop += r.top - sr.top - 80;
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const sideToggle = $('#side-toggle');
    if (sideToggle) {
      sideToggle.addEventListener('click', () => {
        const open = side.classList.toggle('open');
        sideToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        sideToggle.textContent = open ? '收起目录' : '章节目录';
      });
    }

    renderDoc();
    document.addEventListener('mth028:state', () => { /* keep local UI */ });
  }

  /* ---------- expose ---------- */
  window.MTH = { Store, $, $$, el, esc, param, daysUntil, pad, LETTERS };
  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initAuthNav();
    initHome();
    initLearn();
  });
})();

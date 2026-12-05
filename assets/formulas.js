/* Build the per-chapter formula sheet from CURRICULUM. */
(function () {
  'use strict';
  const wrap = document.getElementById('sheets');
  if (!wrap || !window.CURRICULUM) return;

  window.CURRICULUM.forEach(ch => {
    const sec = document.createElement('section');
    sec.style.marginTop = '34px';
    sec.innerHTML = `
      <div class="section-head">
        <div>
          <h2>${ch.num} ${ch.title}</h2>
          <p>${ch.en}</p>
        </div>
        <a class="more" href="learn.html?s=${ch.sections[0].id}">读这一章 →</a>
      </div>
      <div class="formula-grid">
        ${ch.sections.map(s => `
          <div class="formula-card">
            <h3>${s.no} ${s.title}</h3>
            <div class="en">${s.en || ''}</div>
            ${s.formulas.map(f => `<div class="f-row"><div class="val">${f}</div></div>`).join('')}
          </div>`).join('')}
      </div>`;
    wrap.appendChild(sec);
  });
})();

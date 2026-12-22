/* ApexBoards '27 — Crisp Offline SVG Charts */

window.BOARDPREP_CHARTS = {
  readinessRing(pct, size = 112, stroke = 10, color = "#2563EB") {
    const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (clamped / 100) * c;
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform: rotate(-90deg);">
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--surface-2)" stroke-width="${stroke}" />
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}"
          stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
          style="transition: stroke-dashoffset 0.55s ease;" />
      </svg>
    `;
  },

  subjectMasteryBars(bySubject) {
    const subjects = window.BOARDPREP_SCHEMA.subjects;
    return `
      <div style="display:flex; flex-direction:column; gap:12px;">
        ${subjects.map(s => {
          const st = bySubject[s.id] || { avgPct: 0, attempts: 0, chaptersDone: 0 };
          const pct = Math.round(st.avgPct || 0);
          return `
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px; font-size:13px;">
                <span style="display:flex; align-items:center; gap:8px; font-weight:700;">
                  <span style="width:9px; height:9px; border-radius:99px; background:${s.accent};"></span>
                  ${s.name}
                </span>
                <span class="font-mono" style="font-weight:700; color:${st.attempts ? 'var(--text)' : 'var(--text-muted)'};">
                  ${st.attempts ? `${pct}% · ${st.chaptersDone}/${s.expectedChapters} ch` : 'Not started'}
                </span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%; background:${s.accent};"></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  },

  scoreTrendLine(attempts) {
    if (!attempts || attempts.length === 0) {
      return `<div class="empty-state" style="padding:28px 10px;"><div class="emoji">📈</div><h4>No attempts yet</h4><p class="text-sm">Complete your first 40-mark test to see your board score trend.</p></div>`;
    }
    const pts = [...attempts].slice(0, 12).reverse();
    const w = 520, h = 180, padX = 36, padY = 22;
    const innerW = w - padX * 2;
    const innerH = h - padY * 2;

    const coords = pts.map((a, i) => {
      const x = pts.length === 1 ? padX + innerW / 2 : padX + (i / (pts.length - 1)) * innerW;
      const y = padY + innerH - ((Math.max(0, Math.min(100, a.percentage || 0)) / 100) * innerH);
      return { x, y, a };
    });

    const linePath = coords.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const areaPath = coords.length > 1
      ? `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(padY + innerH).toFixed(1)} L${coords[0].x.toFixed(1)},${(padY + innerH).toFixed(1)} Z`
      : "";

    return `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:auto; display:block;">
        <defs>
          <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2563EB" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#2563EB" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        ${[0, 25, 50, 75, 100].map(val => {
          const y = padY + innerH - (val / 100) * innerH;
          return `
            <line x1="${padX}" y1="${y}" x2="${w - padX}" y2="${y}" stroke="var(--border)" stroke-dasharray="${val === 0 ? '' : '4 4'}" />
            <text x="${padX - 8}" y="${y + 4}" text-anchor="end" fill="var(--text-muted)" font-size="10" font-family="var(--font-mono)">${val}</text>
          `;
        }).join("")}
        ${areaPath ? `<path d="${areaPath}" fill="url(#trendGrad)" />` : ""}
        ${coords.length > 1 ? `<path d="${linePath}" fill="none" stroke="#2563EB" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />` : ""}
        ${coords.map((p, i) => `
          <g>
            <circle cx="${p.x}" cy="${p.y}" r="5" fill="var(--surface)" stroke="#2563EB" stroke-width="2.5">
              <title>${window.BOARDPREP_UTILS.escapeHtml(p.a.testTitle || "Test")}: ${p.a.score}/${p.a.maxMarks} (${p.a.percentage}%)</title>
            </circle>
            <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" fill="var(--text)" font-size="10" font-weight="700" font-family="var(--font-mono)">${Math.round(p.a.percentage)}%</text>
            <text x="${p.x}" y="${h - 4}" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-family="var(--font-mono)">#${i + 1}</text>
          </g>
        `).join("")}
      </svg>
    `;
  },

  sectionBars(secTotals) {
    const meta = [
      { key: "A", label: "Sec A · MCQs", max: 15, color: "#4F46E5" },
      { key: "B", label: "Sec B · 2-Mark", max: 6, color: "#0284C7" },
      { key: "C", label: "Sec C · 3-Mark", max: 9, color: "#059669" },
      { key: "D", label: "Sec D · 5-Mark", max: 10, color: "#D97706" }
    ];
    return `
      <div class="grid-4" style="gap:12px;">
        ${meta.map(m => {
          const got = Math.round(((secTotals[m.key] && secTotals[m.key].awarded) || 0) * 10) / 10;
          const max = (secTotals[m.key] && secTotals[m.key].max) || m.max;
          const pct = max > 0 ? Math.min(100, Math.round((got / max) * 100)) : 0;
          return `
            <div style="background:var(--surface-2); border-radius:12px; padding:12px 14px;">
              <div style="font-size:11.5px; font-weight:700; color:var(--text-muted);">${m.label}</div>
              <div class="font-mono" style="font-size:20px; font-weight:800; margin:4px 0 8px;">${got} <span style="font-size:13px; color:var(--text-muted);">/ ${max}</span></div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%; background:${m.color};"></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }
};

// NOVA • NAVI shared helpers
window.NN = {
  saveState(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
  loadState(key, fallback=null) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  nav(page) { window.location.href = page; },
  score(choices, occupations) {
    // simple tag overlap scoring
    const set = new Set(choices);
    return occupations.map(o => {
      const hits = o.traits.filter(t => set.has(t)).length;
      return {...o, score: hits};
    }).sort((a,b)=>b.score-a.score);
  }
};

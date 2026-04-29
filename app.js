// SDS Calculator App
// - Implements gating logic
// - Updates score and UI in real time

(function() {
  const questions = [
    { id: 0, text: 'Gibt es eine reale Alternative für die entsprechende Software?', values: { ja: 5, nein: 5 } },
    { id: 1, text: 'Ist der Firmensitz des Anbieters in der EU?', values: { ja: -1, nein: 0 } },
    { id: 2, text: 'Handelt es sich um Open Source Software?', values: { ja: -1, nein: 0 } },
    { id: 3, text: 'Besteht Support für Security Updates des Anbieters?', values: { ja: -1, nein: 0 } },
    { id: 4, text: 'Nutzt die Software ausschließlich standardisierte Schnittstellen.', values: { ja: -1, nein: 0 } },
    { id: 5, text: 'Nutzt die Software ausschließlich standardisierte Dateiformate?', values: { ja: -1, nein: 0 } },
  ];

  const state = {
    answers: { 0: null, 1: null, 2: null, 3: null, 4: null, 5: null },
    score: null,
  };

  function computeSDS(answers) {
    const a0 = answers[0];
    if (a0 === 'nein') return 5;
    if (a0 !== 'ja') return null; // not decided yet

    let score = 5;
    for (let i = 1; i <= 5; i++) {
      if (answers[i] === 'ja') score += -1; // Nein contributes 0
    }
    return score;
  }

  function setGroupDisabled(disabled) {
    for (let i = 1; i <= 5; i++) {
      const fs = document.getElementById(`q${i}-fieldset`);
      const inputs = fs.querySelectorAll('input[type="radio"]');
      inputs.forEach((inp) => {
        inp.disabled = disabled;
      });
      fs.classList.toggle('is-disabled', disabled);
    }
  }

  function updateScoreUI() {
    const scoreEl = document.getElementById('score-value');
    const fillEl = document.getElementById('score-fill');
    const liveEl = document.getElementById('score-live');

    const score = state.score;
    if (score == null) {
      scoreEl.textContent = '–';
      fillEl.style.width = '0%';
      liveEl.textContent = 'Score noch nicht berechnet. Bitte Frage 0 beantworten.';
    } else {
      scoreEl.textContent = String(score);
      const pct = Math.max(0, Math.min(5, score)) / 5 * 100;
      fillEl.style.width = `${pct}%`;
      liveEl.textContent = `Aktueller SDS-Score: ${score} von 5.`;
    }
  }

  function handleChange(e) {
    const input = e.target;
    if (!(input instanceof HTMLInputElement)) return;
    const name = input.name; // e.g., q3
    const idx = Number(name.replace('q', ''));
    const value = input.value; // 'ja' | 'nein'

    state.answers[idx] = value;
    const s = computeSDS(state.answers);
    state.score = s;

    // Gate Q1..Q5 based on Q0
    const q0 = state.answers[0];
    setGroupDisabled(q0 === 'nein');

    updateScoreUI();
  }

  function init() {
    // Default: Q0 unselected; score shows dash
    updateScoreUI();

    // Wire listeners for all radios
    const allRadios = document.querySelectorAll('input[type="radio"][name^="q"]');
    allRadios.forEach((r) => {
      r.addEventListener('change', handleChange);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

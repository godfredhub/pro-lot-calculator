// Instrument Configuration Database
const INSTRUMENTS = {
  EURUSD: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  GBPUSD: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  USDJPY: { pipSize: 0.01, pipValueUSD: 8.85, type: 'forex', digits: 3 },
  USDCHF: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  USDCAD: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  AUDUSD: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  NZDUSD: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  EURGBP: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  EURJPY: { pipSize: 0.01, pipValueUSD: 8.85, type: 'forex', digits: 3 },
  GBPJPY: { pipSize: 0.01, pipValueUSD: 8.85, type: 'forex', digits: 3 },
  AUDJPY: { pipSize: 0.01, pipValueUSD: 8.85, type: 'forex', digits: 3 },
  CADJPY: { pipSize: 0.01, pipValueUSD: 8.85, type: 'forex', digits: 3 },
  CHFJPY: { pipSize: 0.01, pipValueUSD: 8.85, type: 'forex', digits: 3 },
  EURAUD: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  EURCAD: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  USDTRY: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  USDZAR: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  USDMXN: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  USDSGD: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  USDNOK: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  USDSEK: { pipSize: 0.0001, pipValueUSD: 10, type: 'forex', digits: 5 },
  XAUUSD: { pipSize: 0.01, pipValueUSD: 10, type: 'metal', digits: 2 },
  XAGUSD: { pipSize: 0.001, pipValueUSD: 50, type: 'metal', digits: 3 },
  XPTUSD: { pipSize: 0.01, pipValueUSD: 10, type: 'metal', digits: 2 },
  XPDUSD: { pipSize: 0.01, pipValueUSD: 10, type: 'metal', digits: 2 },
  WTI: { pipSize: 0.001, pipValueUSD: 10, type: 'commodity', digits: 3 },
  BRENT: { pipSize: 0.001, pipValueUSD: 10, type: 'commodity', digits: 3 },
  NGAS: { pipSize: 0.001, pipValueUSD: 100, type: 'commodity', digits: 3 },
  SPX500: { pipSize: 0.1, pipValueUSD: 5, type: 'index', digits: 1 },
  NAS100: { pipSize: 0.1, pipValueUSD: 5, type: 'index', digits: 1 },
  DJ30: { pipSize: 0.1, pipValueUSD: 5, type: 'index', digits: 1 },
  UK100: { pipSize: 0.1, pipValueUSD: 5, type: 'index', digits: 1 },
  GER40: { pipSize: 0.1, pipValueUSD: 5, type: 'index', digits: 1 },
  JPN225: { pipSize: 0.1, pipValueUSD: 5, type: 'index', digits: 1 },
  HK50: { pipSize: 0.1, pipValueUSD: 5, type: 'index', digits: 1 },
  AUS200: { pipSize: 0.1, pipValueUSD: 5, type: 'index', digits: 1 },
  BTCUSD: { pipSize: 1, pipValueUSD: 1, type: 'crypto', digits: 0 },
  ETHUSD: { pipSize: 0.1, pipValueUSD: 1, type: 'crypto', digits: 1 },
  LTCUSD: { pipSize: 0.01, pipValueUSD: 1, type: 'crypto', digits: 2 }
};

// Toast Notification System
class Toast {
  constructor() {
    this.container = document.getElementById('toastContainer');
  }

  show(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };
    
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
      <span class="toast-message">${message}</span>
      <button class="toast-close">✕</button>
    `;
    
    this.container.appendChild(toast);
    
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => this.removeToast(toast));
    
    setTimeout(() => this.removeToast(toast), duration);
  }
  
  removeToast(toast) {
    toast.style.animation = 'toastOut 0.2s ease';
    setTimeout(() => toast.remove(), 200);
  }
}

const toast = new Toast();

// DOM Elements
const balanceInput = document.getElementById('balance');
const pairSelect = document.getElementById('pair');
const entryInput = document.getElementById('entry');
const slInput = document.getElementById('sl');
const tpInput = document.getElementById('tp');
const calcBtn = document.getElementById('calcBtn');
const saveTradeBtn = document.getElementById('saveTradeBtn');
const askExpertBtn = document.getElementById('askExpertBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const clearFormBtn = document.getElementById('clearFormBtn');
const resetBtn = document.getElementById('resetBtn');
const resultsSection = document.getElementById('resultsSection');
const journalList = document.getElementById('journalList');

let currentRiskPercent = 1;
let currentTradeData = null;

// Initialize quick amount buttons
document.querySelectorAll('.quick-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const amount = parseInt(btn.dataset.amount);
    balanceInput.value = amount;
    toast.show(`Balance set to ${getCurrencySymbol()}${amount.toLocaleString()}`, 'info', 1500);
  });
});

// Risk preset buttons
document.querySelectorAll('.risk-preset').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.risk-preset').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const customContainer = document.querySelector('.custom-risk-container');
    if (btn.dataset.risk === 'custom') {
      customContainer.style.display = 'block';
      currentRiskPercent = parseFloat(document.getElementById('customRisk').value) || 1;
    } else {
      customContainer.style.display = 'none';
      currentRiskPercent = parseFloat(btn.dataset.risk);
      toast.show(`Risk set to ${currentRiskPercent}%`, 'info', 1200);
    }
  });
});

// Custom risk input
const customRiskInput = document.getElementById('customRisk');
if (customRiskInput) {
  customRiskInput.addEventListener('input', () => {
    if (document.querySelector('.risk-preset.active')?.dataset.risk === 'custom') {
      currentRiskPercent = parseFloat(customRiskInput.value) || 1;
    }
  });
}

// Clear Form Function
function clearForm() {
  balanceInput.value = '';
  entryInput.value = '';
  slInput.value = '';
  tpInput.value = '';
  resultsSection.style.display = 'none';
  currentTradeData = null;
  
  // Reset risk to default 1%
  document.querySelectorAll('.risk-preset').forEach(b => b.classList.remove('active'));
  document.querySelector('.risk-preset[data-risk="1"]').classList.add('active');
  document.querySelector('.custom-risk-container').style.display = 'none';
  currentRiskPercent = 1;
  
  toast.show('Form cleared. Ready for new calculation', 'success', 2000);
}

// Reset Function (clears form and history)
function resetAll() {
  if (confirm('Reset all data? This will clear the current form AND all trade history.')) {
    clearForm();
    localStorage.removeItem('pro_lot_history');
    renderJournal();
    toast.show('All data reset successfully', 'success', 2000);
  }
}

// Get currency symbol
function getCurrencySymbol() {
  const symbols = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', AUD: 'A$', CAD: 'C$', CHF: 'Fr', NZD: 'NZ$' };
  return symbols.USD || '$';
}

// Calculate function
function calculatePosition() {
  let balance = parseFloat(balanceInput.value);
  if (isNaN(balance) || balance <= 0) {
    toast.show('Please enter a valid account balance', 'error', 2500);
    return false;
  }
  
  const entry = parseFloat(entryInput.value);
  const sl = parseFloat(slInput.value);
  
  if (isNaN(entry) || isNaN(sl) || entry === sl) {
    toast.show('Please enter valid Entry and Stop Loss prices', 'error', 2500);
    return false;
  }
  
  const pair = pairSelect.value;
  const instrument = INSTRUMENTS[pair];
  if (!instrument) {
    toast.show('Instrument not recognized', 'error', 2000);
    return false;
  }
  
  const slDistance = Math.abs(entry - sl);
  const slPips = slDistance / instrument.pipSize;
  
  if (slPips <= 0) {
    toast.show('Invalid stop loss distance', 'error', 2000);
    return false;
  }
  
  const riskAmount = balance * (currentRiskPercent / 100);
  let lotSize = riskAmount / (slPips * instrument.pipValueUSD);
  lotSize = Math.max(0.01, Math.min(100, parseFloat(lotSize.toFixed(2))));
  
  let tpPips = 0;
  let reward = 0;
  let rrRatio = 0;
  const tp = parseFloat(tpInput.value);
  
  if (!isNaN(tp) && tp > 0) {
    tpPips = Math.abs(tp - entry) / instrument.pipSize;
    reward = lotSize * tpPips * instrument.pipValueUSD;
    rrRatio = tpPips / slPips;
  }
  
  // Update UI
  document.getElementById('lotSizeVal').textContent = lotSize.toFixed(2);
  document.getElementById('riskAmountVal').textContent = `${getCurrencySymbol()}${riskAmount.toFixed(2)}`;
  document.getElementById('slPipsVal').textContent = slPips.toFixed(1);
  document.getElementById('tpPipsVal').textContent = tpPips > 0 ? tpPips.toFixed(1) : '—';
  document.getElementById('rewardVal').textContent = reward > 0 ? `${getCurrencySymbol()}${reward.toFixed(2)}` : '—';
  document.getElementById('rrVal').textContent = rrRatio > 0 ? `${rrRatio.toFixed(2)}:1` : '—';
  
  generateAnalysis(currentRiskPercent, rrRatio, slPips);
  
  resultsSection.style.display = 'block';
  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  
  currentTradeData = {
    id: Date.now(),
    timestamp: new Date().toLocaleString(),
    pair: pairSelect.options[pairSelect.selectedIndex]?.text || pair,
    pairCode: pair,
    entry: entry,
    sl: sl,
    tp: tp || null,
    lotSize: lotSize,
    riskAmount: riskAmount,
    riskPercent: currentRiskPercent,
    slPips: slPips,
    tpPips: tpPips,
    reward: reward,
    rrRatio: rrRatio > 0 ? rrRatio.toFixed(2) : 'N/A',
    score: calculateScore(currentRiskPercent, rrRatio, slPips),
    currency: 'USD'
  };
  
  toast.show(`Position calculated: ${lotSize.toFixed(2)} lots`, 'success', 2000);
  return true;
}

function calculateScore(riskPercent, rrRatio, slPips) {
  let score = 50;
  if (riskPercent <= 1) score += 25;
  else if (riskPercent <= 2) score += 15;
  else score -= 15;
  
  if (rrRatio >= 3) score += 25;
  else if (rrRatio >= 2) score += 15;
  else if (rrRatio >= 1.5) score += 5;
  else if (rrRatio > 0) score -= 10;
  
  if (slPips < 10 && slPips > 0) score -= 15;
  else if (slPips > 100) score -= 5;
  else score += 10;
  
  return Math.min(100, Math.max(0, score));
}

function generateAnalysis(riskPercent, rrRatio, slPips) {
  const score = calculateScore(riskPercent, rrRatio, slPips);
  let statusClass = 'score-risky';
  let statusText = 'RISKY SETUP';
  
  if (score >= 75) {
    statusClass = 'score-strong';
    statusText = 'STRONG SETUP';
  } else if (score >= 55) {
    statusClass = 'score-good';
    statusText = 'GOOD SETUP';
  }
  
  let html = `
    <div class="analysis-metrics">
      <div class="score-badge ${statusClass}">
        <span>🏆 Trade Quality: ${score}%</span>
        <span>${statusText}</span>
      </div>
  `;
  
  if (riskPercent <= 1) html += `<div class="metric-row">✅ Excellent risk management (${riskPercent}% risk)</div>`;
  else if (riskPercent <= 2) html += `<div class="metric-row">✔️ Acceptable risk level (${riskPercent}%)</div>`;
  else html += `<div class="metric-row">⚠️ High risk exposure (${riskPercent}% > recommended)</div>`;
  
  if (rrRatio >= 3) html += `<div class="metric-row">🔥 Exceptional risk-to-reward (${rrRatio.toFixed(2)}:1)</div>`;
  else if (rrRatio >= 2) html += `<div class="metric-row">👍 Good risk-to-reward (${rrRatio.toFixed(2)}:1)</div>`;
  else if (rrRatio >= 1.5) html += `<div class="metric-row">📊 Moderate R:R ratio (${rrRatio.toFixed(2)}:1)</div>`;
  else if (rrRatio > 0) html += `<div class="metric-row">⚠️ Low reward potential (${rrRatio.toFixed(2)}:1)</div>`;
  
  if (slPips < 10) html += `<div class="metric-row">⚠️ Stop loss too tight (${slPips.toFixed(1)} pips)</div>`;
  else if (slPips > 100) html += `<div class="metric-row">📏 Wide stop loss (${slPips.toFixed(1)} pips)</div>`;
  else html += `<div class="metric-row">✅ Optimal stop loss distance</div>`;
  
  html += `</div>`;
  document.getElementById('analysisContainer').innerHTML = html;
}

function saveTrade(note = '') {
  if (!currentTradeData) {
    toast.show('Please calculate a trade first', 'warning', 2000);
    return false;
  }
  
  const history = JSON.parse(localStorage.getItem('pro_lot_history') || '[]');
  currentTradeData.note = note;
  history.unshift(currentTradeData);
  
  if (history.length > 100) history.pop();
  localStorage.setItem('pro_lot_history', JSON.stringify(history));
  renderJournal();
  toast.show('Trade saved to journal', 'success', 1800);
  return true;
}

function renderJournal() {
  const history = JSON.parse(localStorage.getItem('pro_lot_history') || '[]');
  
  if (!history.length) {
    journalList.innerHTML = `
      <div class="empty-journal">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M4 4h16v16H4zM8 8h8M8 12h6M8 16h4"/>
        </svg>
        <p>No trades recorded</p>
        <span>Save your first trade above</span>
      </div>
    `;
    return;
  }
  
  let html = '';
  history.forEach(trade => {
    html += `
      <div class="journal-entry" data-id="${trade.id}">
        <div class="journal-header">
          <span class="journal-pair">${trade.pair}</span>
          <span class="journal-date">${trade.timestamp}</span>
          <button class="delete-entry" data-id="${trade.id}">Delete</button>
        </div>
        <div class="journal-details">
          <span>Lot ${trade.lotSize}</span>
          <span>Risk ${getCurrencySymbol()}${trade.riskAmount.toFixed(2)}</span>
          <span>SL ${trade.slPips.toFixed(1)}p</span>
          <span>RR ${trade.rrRatio}</span>
          <span>Score ${trade.score}%</span>
        </div>
        <div class="journal-note" data-id="${trade.id}">
          📝 ${escapeHtml(trade.note) || 'Click to add trading notes...'}
        </div>
      </div>
    `;
  });
  
  journalList.innerHTML = html;
  
  document.querySelectorAll('.delete-entry').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      deleteTrade(id);
    });
  });
  
  document.querySelectorAll('.journal-note').forEach(noteDiv => {
    noteDiv.addEventListener('click', () => {
      const id = parseInt(noteDiv.dataset.id);
      const currentNote = noteDiv.textContent.replace('📝 ', '').replace('Click to add trading notes...', '');
      const newNote = prompt('Add your trading notes:', currentNote);
      if (newNote !== null) updateTradeNote(id, newNote);
    });
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}

function deleteTrade(id) {
  if (confirm('Delete this trade from journal?')) {
    let history = JSON.parse(localStorage.getItem('pro_lot_history') || '[]');
    history = history.filter(t => t.id !== id);
    localStorage.setItem('pro_lot_history', JSON.stringify(history));
    renderJournal();
    toast.show('Trade deleted', 'info', 1500);
  }
}

function updateTradeNote(id, note) {
  let history = JSON.parse(localStorage.getItem('pro_lot_history') || '[]');
  const trade = history.find(t => t.id === id);
  if (trade) {
    trade.note = note;
    localStorage.setItem('pro_lot_history', JSON.stringify(history));
    renderJournal();
    toast.show('Note saved', 'success', 1200);
  }
}

function clearAllHistory() {
  if (confirm('⚠️ Delete ALL trade history? This cannot be undone.')) {
    localStorage.removeItem('pro_lot_history');
    renderJournal();
    toast.show('All trade history cleared', 'warning', 2000);
  }
}

function askExpert() {
  if (!currentTradeData) {
    toast.show('Please calculate a trade first', 'warning', 2000);
    return;
  }
  
  const d = currentTradeData;
  const message = `📊 *TRADE CONSULTATION* 📊%0A%0A🔹 *Instrument:* ${d.pair}%0A🔹 *Entry:* ${d.entry}%0A🔹 *Stop Loss:* ${d.sl} (${d.slPips} pips)%0A🔹 *Take Profit:* ${d.tp || 'Not set'} (${d.tpPips || 0} pips)%0A🔹 *Position Size:* ${d.lotSize} lots%0A🔹 *Risk Amount:* ${getCurrencySymbol()}${d.riskAmount.toFixed(2)}%0A🔹 *Risk %:* ${d.riskPercent}%%0A🔹 *R:R Ratio:* ${d.rrRatio}%0A🔹 *Quality Score:* ${d.score}%0A%0A_Requesting professional analysis._`;
  
  window.open(`https://wa.me/233597148011?text=${encodeURIComponent(message)}`, '_blank');
  toast.show('Opening WhatsApp...', 'info', 1500);
}

// Event listeners
calcBtn.addEventListener('click', () => calculatePosition());
saveTradeBtn.addEventListener('click', () => saveTrade(''));
askExpertBtn.addEventListener('click', askExpert);
clearAllBtn.addEventListener('click', clearAllHistory);
clearFormBtn.addEventListener('click', clearForm);
resetBtn.addEventListener('click', resetAll);

// Initial render
renderJournal();

// PWA Install Prompt
let deferredPrompt;
const installBanner = document.getElementById('installBanner');
const installBtn = document.getElementById('installBtn');
const installHeaderBtn = document.getElementById('installHeaderBtn');
const closeBannerBtn = document.getElementById('closeBannerBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBanner.style.display = 'block';
  installHeaderBtn.style.display = 'flex';
});

installBtn.addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      toast.show('Installing Pro Lot Calculator...', 'success', 2000);
    }
    deferredPrompt = null;
    installBanner.style.display = 'none';
    installHeaderBtn.style.display = 'none';
  }
});

installHeaderBtn.addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      toast.show('Installing Pro Lot Calculator...', 'success', 2000);
    }
    deferredPrompt = null;
    installBanner.style.display = 'none';
    installHeaderBtn.style.display = 'none';
  }
});

closeBannerBtn.addEventListener('click', () => {
  installBanner.style.display = 'none';
  toast.show('You can install later from browser menu', 'info', 2500);
});

// Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(reg => console.log('SW registered:', reg))
      .catch(err => console.log('SW error:', err));
  });
}
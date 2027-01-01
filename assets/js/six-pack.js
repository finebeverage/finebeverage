// The drink list comes from _data/six_pack.yml
const drinks = window.SIX_PACK_DRINKS;
let selected = [];
let packName = '';

// ── CUSTOMER CARDS ──
function renderCards() {
  const grid = document.getElementById('drinkCards');
  grid.innerHTML = '';
  const atMax = selected.length >= 6;
  drinks.forEach((drink, idx) => {
    const count = selected.filter(s => s.idx === idx).length;
    const card = document.createElement('div');
    card.className = 'drink-card' + (count > 0 ? ' selected' : '') + (atMax && !count ? ' maxed' : '');
    const media = drink.image
      ? `<img class="drink-card-img" src="${drink.image}" alt="${drink.name}">`
      : `<div class="drink-card-emoji">${drink.emoji}</div>`;
    card.innerHTML = `
      ${count > 0 ? `<div class="qty-dot">${count}</div>` : ''}
      ${media}
      <div class="drink-card-name">${drink.name}</div>
      <span class="drink-card-type">${drink.type}</span>
      <button class="add-btn ${count > 0 ? 'added' : ''}" onclick="addDrink(${idx})" ${atMax && !count ? 'disabled' : ''}>
        ${count > 0 ? (atMax ? '✓ Added' : '+ Add another') : '+ Add'}
      </button>
    `;
    grid.appendChild(card);
  });
  updatePackBox();
  updateCounter();
}

function addDrink(idx) {
  if (selected.length >= 6) return;
  selected.push({ ...drinks[idx], idx });
  renderCards();
}
function removeFromPack(slotIdx) {
  selected.splice(slotIdx, 1); renderCards();
}
function updatePackBox() {
  for (let i = 0; i < 6; i++) {
    const slot = document.getElementById('slot' + i);
    if (selected[i]) {
      slot.className = 'pack-slot filled';
      const inner = selected[i].image
        ? `<img class="pack-slot-img" src="${selected[i].image}" alt="${selected[i].name}">`
        : `<span class="pack-slot-emoji">${selected[i].emoji}</span>`;
      slot.innerHTML = inner + `<button class="slot-remove-btn" onclick="removeFromPack(${i})">✕</button>`;
    } else {
      slot.className = 'pack-slot';
      slot.innerHTML = `<span class="pack-slot-num">${i + 1}</span>`;
    }
  }
  const btn = document.getElementById('proceedBtn');
  btn.classList.toggle('on', selected.length === 6);
}
function updateCounter() {
  const el = document.getElementById('counter');
  el.textContent = `${selected.length} / 6`;
  el.classList.toggle('full', selected.length === 6);
}

// ── NAVIGATION ──
function goTo(step) {
  [1,2,3].forEach(s => {
    document.getElementById('step' + s).classList.toggle('active', s === step);
    const t = document.getElementById('tab' + s);
    t.classList.toggle('active', s === step);
    t.classList.toggle('done', s < step);
  });
  document.querySelector('.progress-bar').scrollIntoView({ behavior: 'smooth' });
}
function goToStep2() {
  if (selected.length < 6) return;
  const mini = document.getElementById('packMini2');
  mini.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const s = document.createElement('div'); s.className = 'pack-slot filled';
    s.innerHTML = selected[i].image
      ? `<img class="pack-slot-img" src="${selected[i].image}" alt="">`
      : `<span class="pack-slot-emoji">${selected[i].emoji}</span>`;
    mini.appendChild(s);
  }
  goTo(2);
}
function goToStep3() {
  packName = document.getElementById('packName').value.trim() || 'My Six-Pack';
  buildSummary(); buildQR(); goTo(3);
}
function buildSummary() {
  const chips = document.getElementById('summaryChips');
  chips.innerHTML = '';
  const counts = {};
  selected.forEach(b => { counts[b.name] = (counts[b.name] || 0) + 1; });
  Object.entries(counts).forEach(([name, cnt]) => {
    const c = document.createElement('div'); c.className = 'chip';
    c.textContent = cnt > 1 ? `${name} ×${cnt}` : name;
    chips.appendChild(c);
  });
  document.getElementById('summaryName').textContent = `"${packName}"`;
}
function buildQR() {
  const qrDiv = document.getElementById('qrcode'); qrDiv.innerHTML = '';
  const counts = {};
  selected.forEach(b => { counts[b.name] = (counts[b.name] || 0) + 1; });
  const list = Object.entries(counts).map(([n, c]) => c > 1 ? `${n} x${c}` : n).join(', ');
  const text = `Fine Beverage Six-Pack\nName: ${packName}\nDrinks: ${list}\nPickup: Fine Beverage, Ogontz Ave`;
  try {
    new QRCode(qrDiv, { text, width: 160, height: 160, colorDark: '#111111', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
  } catch(e) { qrDiv.innerHTML = '<p style="color:#999;font-size:0.8rem">QR unavailable</p>'; }
}
function submitOrder() {
  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  const counts = {};
  selected.forEach(b => { counts[b.name] = (counts[b.name] || 0) + 1; });
  const drinksList = Object.entries(counts).map(([n,c]) => c > 1 ? `${n} x${c}` : n).join('\n');

  emailjs.send('service_2fu2uw9', 'template_kknp6qi', {
    pack_name: packName,
    drinks_list: drinksList,
  })
  .then(() => {
    btn.textContent = '✓ Order Sent!';
    document.getElementById('successMsg').style.display = 'block';
  })
  .catch(err => {
    console.error('EmailJS error:', err);
    btn.disabled = false;
    btn.textContent = 'Submit My Six-Pack';
    alert('Something went wrong sending your order. Please try again.');
  });
}
function startOver() {
  selected = [];
  document.getElementById('packName').value = '';
  document.getElementById('successMsg').style.display = 'none';
  document.getElementById('submitBtn').disabled = false;
  document.getElementById('submitBtn').textContent = 'Submit My Six-Pack';
  renderCards(); goTo(1);
}

// ── INIT ──
emailjs.init('kRR1Ip0D-ICuyQvQx');
renderCards();

const cardsContainer = document.getElementById('cards');
const buttons = document.querySelectorAll('.time-options button');
let data = [];

async function loadData() {
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error('Не вдалося завантажити data.json');
    data = await res.json();
    renderCards('daily'); // default view
  } catch (err) {
    cardsContainer.innerHTML = `<p style="color:red;">❌ ${err.message}</p>`;
  }
}

function renderCards(period) {
  cardsContainer.innerHTML = '';

  data.forEach(item => {
    const { title, timeframes } = item;
    const current = timeframes[period].current;
    const previous = timeframes[period].previous;
    const periodLabel = period === 'daily' ? 'Yesterday' : 'Last Week';

    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.title = title;
    card.innerHTML = `
      <div class="card-bg"></div>
      <div class="card-content">
        <div class="card-header">
          <h2>${title}</h2>
          <span>...</span>
        </div>
        <div class="hours">${current}hrs</div>
        <div class="previous">${periodLabel} - ${previous}hrs</div>
      </div>
    `;
    cardsContainer.appendChild(card);
  });
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCards(btn.dataset.period);
  });
});

loadData();

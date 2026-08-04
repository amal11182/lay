/**
 * createPricingCard
 * Reusable pricing card component: Card(title, price, features)
 *
 * @param {Object} opts
 * @param {string} opts.title - Plan name, e.g. "Basic Plan"
 * @param {string} opts.price - Price string, e.g. "$9.99"
 * @param {string} [opts.period] - Billing period, e.g. "/month"
 * @param {string[]} opts.features - List of feature strings
 * @param {boolean} [opts.featured] - Highlights the card as the recommended plan
 * @param {(title: string) => void} [opts.onSelect] - Called when the button is clicked
 * @returns {HTMLElement}
 */
function createPricingCard({ title, price, period = '', features = [], featured = false, onSelect }) {
  const card = document.createElement('div');
  card.className = 'pricing' + (featured ? ' pricing--featured' : '');

  const heading = document.createElement('h2');
  heading.className = 'title';
  heading.textContent = title;

  const priceEl = document.createElement('p');
  priceEl.className = 'price';
  priceEl.textContent = price + ' ';
  if (period) {
    const periodEl = document.createElement('span');
    periodEl.className = 'period';
    periodEl.textContent = period;
    priceEl.appendChild(periodEl);
  }

  const list = document.createElement('ul');
  list.className = 'features';
  features.forEach((feature) => {
    const li = document.createElement('li');
    li.textContent = feature;
    list.appendChild(li);
  });

  const button = document.createElement('button');
  button.className = 'btn';
  button.type = 'button';
  button.textContent = 'Start Trial';

  // This is the fix for the "unresponsive button" bug — the original
  // markup had no JS attached to .btn at all, so clicks did nothing.
  button.addEventListener('click', () => {
    if (typeof onSelect === 'function') {
      onSelect(title);
    }
  });

  card.append(heading, priceEl, list, button);
  return card;
}
import { productStorageKey, defaultProducts } from '../data/products.js';

export function initProductGallery() {
  const roots = Array.from(document.querySelectorAll('[data-product-gallery]'));

  roots.forEach(root => {
    const grid = root.querySelector('[data-product-grid]');
    const filtersContainer = root.querySelector('[data-product-filters]');
    if (!grid || !filtersContainer) return;

    const storageKey = root.dataset.productStorageKey || productStorageKey;
    const compact = root.dataset.compact === 'true';
    const cards = Array.from(grid.querySelectorAll('[data-product-card]'));
    const source = root.querySelector('[data-product-source]');
    const fallbackProducts = parseProducts(source?.textContent) || defaultProducts;

    function loadState() {
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (!raw) return fallbackProducts;
        const parsed = JSON.parse(raw);
        return fallbackProducts.map(product => {
          const stored = parsed.find(item => item.id === product.id);
          return stored ? { ...product, ...stored } : product;
        });
      } catch {
        return fallbackProducts;
      }
    }

    function render(state) {
      const ordered = [...state].sort((left, right) => Number(left.order ?? 0) - Number(right.order ?? 0));
      const categorySet = new Set();

      ordered.forEach(product => {
        const card = cards.find(node => node.dataset.productId === product.id);
        if (!card) return;

        card.dataset.category = product.category;
        categorySet.add(product.category);
        card.style.setProperty('--product-bg', product.background);
        card.style.setProperty('--product-text', product.textColor);
        card.style.setProperty('--product-accent', product.accent);

        const image = card.querySelector('.product-card-image');
        const badge = card.querySelector('[data-field="badge"]');
        const category = card.querySelector('[data-field="category"]');
        const price = card.querySelector('[data-field="price"]');
        const name = card.querySelector('[data-field="name"]');
        const description = card.querySelector('[data-field="description"]');

        if (image) image.src = product.image;
        if (image) image.alt = product.name;
        if (badge) badge.textContent = product.badge;
        if (category) category.textContent = product.category;
        if (price) price.textContent = product.price;
        if (name) name.textContent = product.name;
        if (description) description.textContent = product.description;
      });

      renderFilters([...categorySet], getActiveFilter());

      ordered.forEach(product => {
        const card = cards.find(node => node.dataset.productId === product.id);
        if (card) grid.appendChild(card);
      });
    }

    function getActiveFilter() {
      const activeButton = getFilterButtons().find(button => button.classList.contains('is-active'));
      return activeButton?.dataset.filter || 'all';
    }

    function renderFilters(categories, activeFilter) {
      const currentButtons = ['all', ...categories];
      const existingButtons = getFilterButtons();
      const existingLabels = existingButtons.map(button => button.dataset.filter || 'all');
      const sameShape = currentButtons.length === existingLabels.length && currentButtons.every((value, index) => value === existingLabels[index]);

      if (!sameShape) {
        const html = currentButtons
          .map((value, index) => `<button type="button" class="product-filter${index === 0 ? ' is-active' : ''}" data-filter="${value}">${index === 0 ? 'Todas' : value}</button>`)
          .join('');

        filtersContainer.innerHTML = html;
      }

      setActiveFilter(activeFilter);
    }

    function setActiveFilter(value) {
      getFilterButtons().forEach(button => {
        button.classList.toggle('is-active', button.dataset.filter === value);
      });
    }

    function applyFilter(value) {
      cards.forEach(card => {
        const match = value === 'all' || card.dataset.category === value;
        card.hidden = !match;
      });
      setActiveFilter(value);
      window.localStorage.setItem(`${storageKey}:filter`, value);
    }

    const state = loadState();
    render(state);

    const savedFilter = window.localStorage.getItem(`${storageKey}:filter`) || 'all';
    applyFilter(savedFilter);

    filtersContainer.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');
      if (!button || !filtersContainer.contains(button)) return;
      applyFilter(button.dataset.filter || 'all');
    });

    if (compact) {
      root.classList.add('compact');
    }
  });
}

function getFilterButtons(root = document) {
  return Array.from(root.querySelectorAll('[data-product-filters] [data-filter]'));
}

function parseProducts(value) {
  if (!value) return null;

  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}
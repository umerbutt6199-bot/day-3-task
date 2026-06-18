// navbar scroll state — switch from transparent to solid once we leave the hero area
const navbar = document.getElementById('navbar');

function updateNavbarOnScroll() {
  if (window.scrollY > 40) {
    navbar.classList.add('is-scrolled');
  } else {
    navbar.classList.remove('is-scrolled');
  }
}

window.addEventListener('scroll', updateNavbarOnScroll);
updateNavbarOnScroll();

// mobile menu toggle
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

navToggle.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// close the mobile menu once a link is tapped
primaryNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navbar.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// ===== Menu page: search + category filtering =====
// (guarded — this block only runs on menu.html, where #menuGrid exists)
const menuGrid = document.getElementById('menuGrid');

if (menuGrid) {
  const searchInput = document.getElementById('menuSearch');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const menuCards = Array.from(menuGrid.querySelectorAll('.food-card'));
  const emptyState = document.getElementById('menuEmpty');

  let activeCategory = 'all';

  function applyMenuFilters() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    menuCards.forEach((card) => {
      const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
      const haystack = `${card.dataset.name} ${card.dataset.description}`.toLowerCase();
      const matchesSearch = query === '' || haystack.includes(query);
      const isVisible = matchesCategory && matchesSearch;

      card.style.display = isVisible ? '' : 'none';
      if (isVisible) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount !== 0;
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('is-active');
      button.setAttribute('aria-pressed', 'true');
      activeCategory = button.dataset.category;
      applyMenuFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyMenuFilters);
  }

  applyMenuFilters();
}

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

// Мобильное меню открывается по нажатию и закрывается после выбора раздела.
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    menuButton.textContent = isOpen ? '×' : '☰';
  });

  navigation.querySelectorAll('a').forEach((item) => {
    item.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Открыть меню');
      menuButton.textContent = '☰';
    });
  });
}

// Год в подвале всегда актуальный.
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Укажите Telegram username без символа @.
const TELEGRAM_USERNAME = 'nedik';
const telegramLink = document.getElementById('telegramLink');
const telegramLabel = document.getElementById('telegramLabel');

if (telegramLink) {
  telegramLink.href = `https://t.me/${TELEGRAM_USERNAME}`;
}
if (telegramLabel) {
  telegramLabel.textContent = `@${TELEGRAM_USERNAME}`;
}

// Форма подготавливает текст и открывает Telegram. Отправка остаётся за пользователем.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !message) return;

    const preparedMessage = `Здравствуйте! Меня зовут ${name}. Хочу обсудить проект: ${message}`;
    const telegramUrl = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(preparedMessage)}`;
    window.open(telegramUrl, '_blank', 'noopener,noreferrer');
  });
}

// Ненавязчивое появление блоков при прокрутке. При отключённой анимации всё видно сразу.
const revealTargets = document.querySelectorAll(
  '.service-row, .project-card, .about-copy, .process-grid article, .contact-card'
);

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach((element) => element.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => revealObserver.observe(element));
}

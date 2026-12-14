// Navbar scroll state & active section highlighting
const navbar = document.getElementById('navbar');
const navAnchors = document.querySelectorAll('.nav-links a');
const pageSections = document.querySelectorAll('main section[id]');

function handleScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  let activeId = '';
  const scrollPos = window.scrollY + 140;
  pageSections.forEach((sec) => {
    if (scrollPos >= sec.offsetTop) {
      activeId = sec.id;
    }
  });

  navAnchors.forEach((anchor) => {
    anchor.classList.toggle('active', anchor.getAttribute('href') === `#${activeId}`);
  });
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// Mobile navigation drawer
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

function setMobileMenu(open) {
  burger.classList.toggle('open', open);
  mobileMenu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
}

burger.addEventListener('click', () => {
  setMobileMenu(!mobileMenu.classList.contains('open'));
});

mobileLinks.forEach((link) => {
  link.addEventListener('click', () => setMobileMenu(false));
});

// Graceful fallback if profile.png is not yet in the folder
const profileImg = document.getElementById('profileImg');
const portraitBox = document.getElementById('portraitBox');

if (profileImg && portraitBox) {
  profileImg.addEventListener('error', () => {
    portraitBox.classList.add('is-fallback');
  });

  // Handle cached broken image on initial load
  if (profileImg.complete && profileImg.naturalWidth === 0) {
    portraitBox.classList.add('is-fallback');
  }
}

// Scroll reveal & animated skill bars
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.bar-fill').forEach((bar) => {
        const width = bar.getAttribute('data-width');
        if (width) {
          bar.style.width = `${width}%`;
        }
      });

      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

document
  .querySelectorAll('.reveal, .timeline-item, .project-card, .ach-card, .skill-card')
  .forEach((el) => observer.observe(el));

// Copy email utility button
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.getAttribute('data-email');
    const labelSpan = copyEmailBtn.querySelector('span');
    if (!email || !labelSpan) return;

    try {
      await navigator.clipboard.writeText(email);
      labelSpan.textContent = 'Email Copied';
      setTimeout(() => {
        labelSpan.textContent = 'Copy Email';
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

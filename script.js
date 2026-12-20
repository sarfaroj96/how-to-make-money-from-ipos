(() => {
  // Enable progressive reveal animations only when JS runs
  document.documentElement.classList.add('js-enabled');

  // Dynamic footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Reading progress bar + sticky mobile CTA visibility
  const progressBar = document.getElementById('progressBar');
  const stickyBar = document.getElementById('stickyBar');
  const hero = document.getElementById('hero');

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    if (stickyBar && hero) {
      const heroBottom = hero.getBoundingClientRect().bottom;
      stickyBar.classList.toggle('visible', heroBottom < 80);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll-reveal observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }

  // Smooth FAQ accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-q');
    const answer = item.querySelector('.faq-a');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          const otherBtn = other.querySelector('.faq-q');
          const otherAns = other.querySelector('.faq-a');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherAns) otherAns.style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  // Meta Pixel standard events (safe guard if blocked by ad blockers)
  if (typeof window.fbq === 'function') {
    const productData = {
      content_name: "How to Make Money from IPOs – Beginner's Guide",
      content_ids: ['ipo-beginners-guide'],
      content_type: 'product',
      value: 99,
      currency: 'INR'
    };

    window.fbq('track', 'ViewContent', productData);

    document.querySelectorAll('a[href*="superprofile.bio/vp/how-to-make-money-from-ipo"]').forEach((link) => {
      link.addEventListener('click', () => {
        window.fbq('track', 'InitiateCheckout', productData);
      });
    });
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  // Sticky navbar scroll effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  // Mobile menu drawer toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuToggle.innerHTML = navLinks.classList.contains('open') ? '✕' : '☰';
    });
  }

  // Monthly / Annual billing toggle (15% annual discount)
  const billingToggle = document.getElementById('billingToggle');
  const priceEls = document.querySelectorAll('.tier-price');
  const periodEls = document.querySelectorAll('.tier-period');
  if (billingToggle && priceEls.length) {
    let isAnnual = false;
    billingToggle.addEventListener('click', () => {
      isAnnual = !isAnnual;
      billingToggle.classList.toggle('annual', isAnnual);
      priceEls.forEach(el => {
        const monthly = parseFloat(el.dataset.monthly);
        if (isAnnual) {
          const discounted = Math.round(monthly * 0.85);
          el.textContent = `₹${discounted.toLocaleString('en-IN')}`;
        } else {
          el.textContent = `₹${monthly.toLocaleString('en-IN')}`;
        }
      });
      periodEls.forEach(el => {
        el.textContent = isAnnual
          ? 'per month, billed annually (15% off)'
          : 'per month, billed monthly';
      });
    });
  }
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Variant buttons
document.querySelectorAll('.pd-var-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.pd-variants').querySelectorAll('.pd-var-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Thumb gallery
document.querySelectorAll('.pd-thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    document.querySelectorAll('.pd-thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    const main = document.querySelector('.pd-main-img');
    if (main) main.textContent = thumb.textContent;
  });
});

// Add to cart feedback
document.querySelectorAll('.pc-add').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btn.textContent = '✓ Added';
    btn.style.background = 'rgba(0,212,255,.25)';
    setTimeout(() => { btn.textContent = 'Add to Cart'; btn.style.background = ''; }, 1500);
  });
});

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.product-card, .cat-card, .hps-card').forEach(el => {
  el.style.opacity = '0'; el.style.transform = 'translateY(16px)'; el.style.transition = 'opacity .4s ease, transform .4s ease';
  observer.observe(el);
});

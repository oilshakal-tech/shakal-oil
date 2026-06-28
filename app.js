// app.js

// ====== PARTICLES ======
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      animation-duration:${Math.random()*15+10}s;
      animation-delay:${Math.random()*10}s;
      opacity:${Math.random()*0.5+0.1};
    `;
    container.appendChild(p);
  }
}
createParticles();

// ====== NAVBAR SCROLL ======
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ====== HAMBURGER ======
function toggleMenu() {
  document.getElementById('navLinks')?.classList.toggle('open');
}
function closeMenu() {
  document.getElementById('navLinks')?.classList.remove('open');
}
window.toggleMenu = toggleMenu;
window.closeMenu = closeMenu;

// ====== MAP ======
function openMap() {
  window.open('https://maps.google.com/?q=33.164848,44.439926', '_blank');
}
window.openMap = openMap;

// ====== FIREBASE AUTH CHECK ======
async function checkAuthState() {
  try {
    const { auth, db, onAuthStateChanged } = await import('./firebase-config.js');
    const { doc, collection, addDoc, serverTimestamp } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");

    onAuthStateChanged(auth, (user) => {
      const guestMsg = document.getElementById('bookingGuestMsg');
      const bookingForm = document.getElementById('bookingForm');
      if (user && guestMsg && bookingForm) {
        guestMsg.style.display = 'none';
        bookingForm.style.display = 'block';
        setupBookingForm(user, db, collection, addDoc, serverTimestamp);
      }
    });

    // Contact form
    setupContactForm(db, collection, addDoc, serverTimestamp);
  } catch (e) {
    // Firebase not configured yet – forms work in demo mode
    setupDemoForms();
  }
}

function setupBookingForm(user, db, collection, addDoc, serverTimestamp) {
  const form = document.getElementById('appointmentForm');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const msg = document.getElementById('bookingMsg');
    try {
      await addDoc(collection(db, 'appointments'), {
        ...data, uid: user.uid, email: user.email,
        createdAt: serverTimestamp(), status: 'pending'
      });
      msg.textContent = '✅ تم حجز موعدك بنجاح! سنتواصل معك قريباً.';
      msg.className = 'form-msg success';
      form.reset();
    } catch (err) {
      msg.textContent = '❌ حدث خطأ، حاول مرة أخرى.';
      msg.className = 'form-msg error';
    }
  });
}

function setupContactForm(db, collection, addDoc, serverTimestamp) {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const msg = document.getElementById('contactMsg');
    try {
      await addDoc(collection(db, 'messages'), { ...data, createdAt: serverTimestamp() });
      msg.textContent = '✅ تم إرسال رسالتك! سنرد عليك قريباً.';
      msg.className = 'form-msg success';
      form.reset();
    } catch {
      msg.textContent = '❌ حدث خطأ، حاول مرة أخرى.';
      msg.className = 'form-msg error';
    }
  });
}

function setupDemoForms() {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('contactMsg');
      msg.textContent = '✅ تم إرسال رسالتك! سنرد عليك قريباً.';
      msg.className = 'form-msg success';
      contactForm.reset();
    });
  }
}

checkAuthState();

// ====== SCROLL ANIMATIONS ======
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.glass-card, .stat-card, .section-header').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

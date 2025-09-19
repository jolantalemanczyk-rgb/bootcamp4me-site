// --- Configuration ---
// Replace with your real webhook (Zapier/Make/Apps Script). If empty -> fallback to mailto.
const WEBHOOK_URL = ""; // e.g. "https://hooks.zapier.com/hooks/catch/XXXXX/XXXXX"

// --- Course data ---
const courses = {
  basic: {
    title: "BASIC - Fundamenty AI w Twojej Branży",
    price: "1.299 zł",
    subtitle: "Idealne wprowadzenie do świata AI dla specjalistów finansów i HR",
    duration: "4–6 tygodni (25h materiałów)",
    format: "100% Online + Live Q&A",
    support: "Email + 2 sesje Q&A",
    modules: [
      { title: "Moduł 1: Fundamenty AI (8h)", description: "Podstawy AI, ChatGPT, Claude, Gemini — jak działają i kiedy których używać" },
      { title: "Moduł 2: Prompt Engineering (6h)", description: "Skuteczna komunikacja z AI — jak pisać prompty, które dają lepsze rezultaty" },
      { title: "Moduł 3: AI w Excel i analizie danych (5h)", description: "Automatyzacja raportów, formuły, analiza danych z pomocą AI" },
      { title: "Moduł 4: Branżowe zastosowania (6h)", description: "Case studies dla finansów i HR — od teorii do praktyki" },
    ],
    includes: [
      "25h materiałów video HD",
      "Workbook z ćwiczeniami praktycznymi",
      "2 sesje Q&A z ekspertami na żywo",
      "Certyfikat ukończenia",
      "Dostęp na 6 miesięcy",
      "Szablony promptów dla Twojej branży",
    ],
    outcomes: [
      "Efektywne korzystanie z AI w codziennej pracy",
      "Najlepsze narzędzia AI dla finansów/HR",
      "Automatyzacja rutynowych zadań",
      "Przewaga konkurencyjna na rynku pracy",
      "Certyfikat potwierdzający kompetencje AI",
    ],
  },
  premium: {
    title: "PREMIUM - AI Expert w Twojej Branży",
    price: "1.899 zł",
    subtitle: "Kompleksowe przygotowanie + wsparcie eksperta",
    duration: "6–8 tygodni (35h materiałów)",
    format: "Online + Konsultacje + AI Update",
    support: "2h konsultacji + Email + Q&A + Społeczność",
    modules: [
      { title: "Wszystko z pakietu BASIC +", description: "Kompletny program podstawowy z modułami fundamentów i branżowych" },
      { title: "Moduł 5: Zaawansowane narzędzia AI (4h)", description: "API, integracje, custom GPTs, zaawansowane funkcje" },
      { title: "Moduł 6: AI w strategii biznesowej (3h)", description: "Wdrażanie AI w organizacji, ROI, change management" },
      { title: "Moduł 7: Przyszłość AI (3h)", description: "Trendy, nadchodzące technologie, przygotowanie na zmiany" },
    ],
    includes: [
      "Wszystko z pakietu BASIC",
      "2h konsultacji indywidualnych z ekspertem",
      "Dostęp do AI Update przez 6 miesięcy",
      "Ekskluzywne szablony i narzędzia",
      "Dostęp do społeczności absolwentów",
      "Wsparcie po ukończeniu kursu",
      "Certyfikat Premium",
    ],
    outcomes: [
      "Ekspercki poziom znajomości AI w branży",
      "Umiejętność wdrażania AI w zespole",
      "Dostęp do najnowszych trendów AI",
      "Network kontaktów branżowych",
      "Wsparcie w rozwoju kariery z AI",
      "Możliwość zostania AI Championem w firmie",
    ],
  },
  elite: {
    title: "ELITE - AI Leader & Innovator",
    price: "2.799 zł",
    subtitle: "Najwyższy poziom + warsztaty stacjonarne + networking",
    duration: "8–10 tygodni (50h materiałów + warsztaty)",
    format: "Online + Stacjonarne warsztaty + VIP Support",
    support: "Nieograniczone wsparcie + Mentoring + Społeczność VIP",
    modules: [
      { title: "Wszystko z pakietów BASIC + PREMIUM +", description: "Kompletny program online z wszystkimi modułami" },
      { title: "Weekend 1: AI Strategy Workshop", description: "2 dni intensywnych warsztatów w Warszawie — strategia AI, case studies, networking" },
      { title: "Weekend 2: AI Implementation Lab", description: "Praktyczne wdrożenia, praca nad prawdziwymi projektami, prezentacje" },
      { title: "Moduł VIP: AI Leadership (5h)", description: "Zarządzanie zmianą, kultura AI, komunikacja z zarządem" },
    ],
    includes: [
      "Wszystko z pakietów BASIC + PREMIUM",
      "2 weekendy warsztatów stacjonarnych w Warszawie",
      "Networking z topowymi ekspertami AI",
      "Indywidualne wsparcie przez cały kurs",
      "Dożywotni dostęp do materiałów",
      "VIP społeczność absolwentów",
      "Certyfikat ELITE z rekomendacjami",
    ],
    outcomes: [
      "Pozycja lidera AI w swojej branży",
      "Network topowych specjalistów AI",
      "Prowadzenie projektów AI",
      "Gotowość na role Chief AI Officer",
      "Możliwość prowadzenia szkoleń AI",
      "Dożywotnie wsparcie w rozwoju",
    ],
  },
};

// --- Elements ---
const landing = document.getElementById('landing');
const coursePage = document.getElementById('course');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('menu');
const courseSelect = document.getElementById('courseSelect');
const signupForm = document.getElementById('signupForm');
const formStatus = document.getElementById('formStatus');

// --- Mobile nav toggle ---
navToggle?.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});
navMenu?.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// --- Choose course -> prefill form ---
document.addEventListener('click', (e) => {
  const chooseBtn = e.target.closest('[data-choose]');
  if (chooseBtn) {
    const key = chooseBtn.getAttribute('data-choose');
    if (courseSelect) {
      courseSelect.value = key;
      location.hash = '#signup';
      courseSelect.focus();
    }
  }
});

// --- Open course detail from buttons ---
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-open-course]');
  if (btn) {
    const key = btn.getAttribute('data-open-course');
    if (courses[key]) location.hash = `#course/${key}`;
  }
});

// --- Back link in course page ---
document.querySelector('[data-back]')?.addEventListener('click', () => {
  location.hash = '#packages';
});

// --- Render course ---
function renderCourse(key) {
  const course = courses[key];
  if (!course) return;
  document.getElementById('courseTitle').textContent = course.title;
  document.getElementById('coursePrice').textContent = course.price;
  document.getElementById('courseSubtitle').textContent = course.subtitle;
  document.getElementById('courseDuration').textContent = course.duration;
  document.getElementById('courseFormat').textContent = course.format;
  document.getElementById('courseSupport').textContent = course.support;

  const modulesWrap = document.getElementById('courseModules');
  modulesWrap.innerHTML = '';
  course.modules.forEach(m => {
    const el = document.createElement('div');
    el.className = 'module';
    el.innerHTML = `<h4>${m.title}</h4><p>${m.description}</p>`;
    modulesWrap.appendChild(el);
  });

  const includes = document.getElementById('courseIncludes');
  includes.innerHTML = '';
  course.includes.forEach(i => {
    const li = document.createElement('li');
    li.textContent = i; includes.appendChild(li);
  });

  const outcomes = document.getElementById('courseOutcomes');
  outcomes.innerHTML = '';
  course.outcomes.forEach(o => {
    const li = document.createElement('li');
    li.textContent = o; outcomes.appendChild(li);
  });
}

// --- Simple router ---
function onRoute() {
  const hash = location.hash || '#start';
  const courseMatch = hash.match(/^#course\/(.+)$/);
  if (courseMatch) {
    landing.style.display = 'none';
    coursePage.style.display = 'block';
    renderCourse(courseMatch[1]);
    window.scrollTo(0, 0);
    return;
  }
  // Default: landing
  coursePage.style.display = 'none';
  landing.style.display = 'block';
}
window.addEventListener('hashchange', onRoute);
window.addEventListener('DOMContentLoaded', onRoute);

// --- Buy button (fallback mailto) ---
document.getElementById('buyButton')?.addEventListener('click', () => {
  const title = document.getElementById('courseTitle').textContent || 'Kurs AI';
  const price = document.getElementById('coursePrice').textContent || '';
  const subject = encodeURIComponent(`Zapis na ${title} (${price})`);
  const body = encodeURIComponent('Cześć! Chcę zapisać się na kurs. Proszę o dalsze instrukcje.');
  window.location.href = `mailto:hello@bootcamp4me.ai?subject=${subject}&body=${body}`;
});

// --- Signup form ---
if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.textContent = '';
    formStatus.className = 'form-status';
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;

    const fd = new FormData(signupForm);
    // Basic validation
    const email = String(fd.get('email') || '').trim();
    const name = String(fd.get('name') || '').trim();
    const course = String(fd.get('course') || '').trim();
    const consent = fd.get('consent');

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !emailOk || !course || !consent) {
      formStatus.textContent = 'Uzupełnij wymagane pola i zaakceptuj zgodę.';
      formStatus.classList.add('error');
      submitBtn.disabled = false;
      return;
    }

    const payload = {
      name,
      email,
      phone: String(fd.get('phone') || '').trim(),
      company: String(fd.get('company') || '').trim(),
      message: String(fd.get('message') || '').trim(),
      course,
      utm_source: new URLSearchParams(location.search).get('utm_source') || '',
      utm_campaign: new URLSearchParams(location.search).get('utm_campaign') || '',
      page: location.href,
      timestamp: new Date().toISOString(),
    };

    try {
      if (WEBHOOK_URL) {
        const resp = await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!resp.ok) throw new Error('Błąd serwera');
        formStatus.textContent = 'Dziękujemy! Zgłoszenie zostało wysłane. Skontaktujemy się wkrótce.';
        formStatus.classList.add('success');
        signupForm.reset();
      } else {
        // Fallback: open mailto with prefilled body
        const subject = encodeURIComponent(`Zgłoszenie na kurs: ${course.toUpperCase()}`);
        const body = encodeURIComponent(`Imię i nazwisko: ${name}\nE-mail: ${email}\nTelefon: ${payload.phone}\nFirma: ${payload.company}\nKurs: ${course}\nWiadomość: ${payload.message}`);
        window.location.href = `mailto:hello@bootcamp4me.ai?subject=${subject}&body=${body}`;
        formStatus.textContent = 'Otworzyliśmy klienta poczty. Jeśli nie widzisz okna, skontaktuj się na hello@bootcamp4me.ai';
        formStatus.classList.add('success');
      }
    } catch (err) {
      formStatus.textContent = 'Nie udało się wysłać formularza. Spróbuj ponownie lub napisz na hello@bootcamp4me.ai';
      formStatus.classList.add('error');
    } finally {
      submitBtn.disabled = false;
    }
  });
}

// Improve focus visibility for keyboard users
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') document.body.classList.add('show-focus');
}, { once: true });

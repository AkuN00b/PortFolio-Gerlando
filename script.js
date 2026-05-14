// ─── Mobile Hamburger Menu ───
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navItems = navLinks.querySelectorAll('a');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close menu when clicking on a link
navItems.forEach(item => {
  item.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.navbar')) {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  }
});

// ─── Lazy Loading Polyfill ───
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
        }
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ─── Theme Toggle ───
const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

// Load saved theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ─── Navbar scrolled ───
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ─── Active nav link highlight ───
const navLinkElements = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinkElements.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveLink);

// ─── Contact Form ───
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const formSuccess = document.getElementById('formSuccess');

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function clearError(input, errorId) {
  input.classList.remove('error');
  document.getElementById(errorId).classList.remove('show');
}

function showError(input, errorId, message) {
  input.classList.add('error');
  document.getElementById(errorId).textContent = message;
  document.getElementById(errorId).classList.add('show');
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Clear previous errors
  clearError(nameInput, 'nameError');
  clearError(emailInput, 'emailError');
  clearError(subjectInput, 'subjectError');
  clearError(messageInput, 'messageError');
  formSuccess.style.display = 'none';
  
  let isValid = true;
  
  // Validate name
  if (!nameInput.value.trim()) {
    showError(nameInput, 'nameError', 'Nama tidak boleh kosong');
    isValid = false;
  }
  
  // Validate email
  if (!emailInput.value.trim()) {
    showError(emailInput, 'emailError', 'Email tidak boleh kosong');
    isValid = false;
  } else if (!validateEmail(emailInput.value)) {
    showError(emailInput, 'emailError', 'Email tidak valid');
    isValid = false;
  }
  
  // Validate subject
  if (!subjectInput.value.trim()) {
    showError(subjectInput, 'subjectError', 'Subjek tidak boleh kosong');
    isValid = false;
  }
  
  // Validate message
  if (!messageInput.value.trim()) {
    showError(messageInput, 'messageError', 'Pesan tidak boleh kosong');
    isValid = false;
  } else if (messageInput.value.trim().length < 10) {
    showError(messageInput, 'messageError', 'Pesan minimal 10 karakter');
    isValid = false;
  }
  
  // If valid, show success message and reset form
  if (isValid) {
    // Simulate sending (in production, you'd send to a backend)
    console.log('Form data:', {
      name: nameInput.value,
      email: emailInput.value,
      subject: subjectInput.value,
      message: messageInput.value
    });
    
    formSuccess.style.display = 'block';
    contactForm.reset();
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      formSuccess.style.display = 'none';
    }, 5000);
  }
});

// ─── Advanced Search & Filter ───
const projectSearch = document.getElementById('projectSearch');
const techFilters = document.querySelectorAll('.tech-filter');
const resetFilterBtn = document.getElementById('resetFilter');
const projectCards = document.querySelectorAll('.project-card');
const noProjectsMsg = document.getElementById('noProjectsMsg');
const resultsCount = document.getElementById('resultsCount');

function filterProjects() {
  const searchQuery = projectSearch.value.toLowerCase();
  const selectedTechs = Array.from(techFilters)
    .filter(checkbox => checkbox.checked)
    .map(checkbox => checkbox.value);
  
  let visibleCount = 0;
  
  projectCards.forEach(card => {
    const projectText = card.textContent.toLowerCase();
    const projectTags = card.getAttribute('data-tags').split(',');
    
    // Check if search matches project text
    const matchesSearch = searchQuery === '' || projectText.includes(searchQuery);
    
    // Check if selected techs match (ALL selected techs must be present)
    const matchesTechs = selectedTechs.length === 0 || 
      selectedTechs.every(tech => projectTags.includes(tech));
    
    const shouldShow = matchesSearch && matchesTechs;
    
    if (shouldShow) {
      card.classList.remove('hidden');
      visibleCount++;
    } else {
      card.classList.add('hidden');
    }
  });
  
  // Show/hide no results message
  if (visibleCount === 0) {
    noProjectsMsg.style.display = 'block';
  } else {
    noProjectsMsg.style.display = 'none';
  }
  
  // Update results count
  resultsCount.textContent = `Menampilkan ${visibleCount} dari ${projectCards.length} project`;
}

projectSearch.addEventListener('input', filterProjects);
techFilters.forEach(checkbox => {
  checkbox.addEventListener('change', filterProjects);
});

resetFilterBtn.addEventListener('click', () => {
  projectSearch.value = '';
  techFilters.forEach(checkbox => {
    checkbox.checked = false;
  });
  filterProjects();
});

// Initial results count
resultsCount.textContent = `Menampilkan ${projectCards.length} dari ${projectCards.length} project`;

// ─── Project Filter ───
const filterBtns = document.querySelectorAll('.filter-btn');
const basicFilterProjectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');
    
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Filter projects
    basicFilterProjectCards.forEach(card => {
      if (filter === 'all') {
        card.classList.remove('hidden');
      } else {
        const tags = card.getAttribute('data-tags').split(',');
        if (tags.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      }
    });
  });
});

// ─── Animated Counter ───
function animateCounter(el, target) {
  const duration = 1500;
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const counter = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target + '+';
      clearInterval(counter);
    } else {
      el.textContent = Math.floor(current) + '+';
    }
  }, 16);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNums = entry.target.querySelectorAll('.stat-num');
      const targets = [3, 15, 10];
      
      statNums.forEach((el, i) => {
        if (!el.dataset.animated) {
          animateCounter(el, targets[i]);
          el.dataset.animated = 'true';
        }
      });
      
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: .5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) statsObserver.observe(aboutStats);

// ─── Scroll to Top Button ───
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── Project Modal ───
const projectViewBtns = document.querySelectorAll('.project-view-btn');
const modals = document.querySelectorAll('.modal');

projectViewBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const modalId = btn.getAttribute('data-modal') + '-modal';
    document.getElementById(modalId).classList.add('show');
    document.body.style.overflow = 'hidden';
  });
});

modals.forEach(modal => {
  const closeBtn = modal.querySelector('.modal-close');
  
  closeBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
  });
  
  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('show');
      document.body.style.overflow = 'auto';
    }
  });
});

// ─── Intersection observer ───
const animEls = document.querySelectorAll(
  '.skill-card, .project-card, .testimonial-card, .contact-item, .timeline-item'
);

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
}, { threshold: .12 });

animEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `all .45s ease ${i * 0.06}s`;
  observer.observe(el);
});

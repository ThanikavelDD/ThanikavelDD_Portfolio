/**
 * Thanikavel DD - Personal Portfolio JS Functionality
 * Refactored for Split-Pane Tabbed Layout.
 * Handles: Tabbed Panel Switching, Contacts Drawer Toggle, Achievements Lightbox, 
 * Simulated Contact Form Submission, and Copyright Year updater.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. Copyright Year Auto-Updater
     ========================================== */
  const copyrightYearSpan = document.getElementById('copyright-year');
  if (copyrightYearSpan) {
    copyrightYearSpan.textContent = new Date().getFullYear();
  }


  /* ==========================================
     2. Tab Navigation Switcher
     ========================================== */
  const tabLinks = document.querySelectorAll('.navbar-tab-link');
  const contentSections = document.querySelectorAll('.content-section');

  function switchTab(targetTabId) {
    // 1. Update tab button state
    tabLinks.forEach(link => {
      if (link.getAttribute('data-nav-tab') === targetTabId) {
        link.classList.add('active');
        link.setAttribute('aria-selected', 'true');
      } else {
        link.classList.remove('active');
        link.setAttribute('aria-selected', 'false');
      }
    });

    // 2. Update visible content sections
    contentSections.forEach(section => {
      if (section.getAttribute('data-page-content') === targetTabId) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    });

    // 3. Scroll main content panel into view on mobile
    if (window.innerWidth <= 900) {
      const mainContentPanel = document.querySelector('.main-content-panel');
      if (mainContentPanel) {
        mainContentPanel.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  tabLinks.forEach(link => {
    link.addEventListener('click', () => {
      const targetTabId = link.getAttribute('data-nav-tab');
      if (targetTabId) {
        switchTab(targetTabId);
      }
    });
  });


  /* ==========================================
     3. Mobile Sidebar Contacts Toggle
     ========================================== */
  const toggleContactsBtn = document.getElementById('toggle-contacts-btn');
  const contactsDrawer = document.getElementById('sidebar-contacts-drawer');

  if (toggleContactsBtn && contactsDrawer) {
    toggleContactsBtn.addEventListener('click', () => {
      const isOpen = contactsDrawer.classList.contains('open');
      
      contactsDrawer.classList.toggle('open');
      toggleContactsBtn.setAttribute('aria-expanded', !isOpen);
      
      // Update toggle button text
      const btnSpan = toggleContactsBtn.querySelector('span');
      if (btnSpan) {
        btnSpan.textContent = isOpen ? 'Show Contacts' : 'Hide Contacts';
      }
    });
  }


  /* ==========================================
     4. Achievements Lightbox Gallery
     ========================================== */
  const galleryCards = document.querySelectorAll('.gallery-item-card');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-active-image');
  const lightboxCaption = document.getElementById('lightbox-active-caption');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');

  let activeIndex = 0;
  const galleryData = [];

  // Parse gallery items
  galleryCards.forEach((item, index) => {
    galleryData.push({
      src: item.getAttribute('data-src'),
      caption: item.getAttribute('data-caption')
    });

    item.addEventListener('click', () => openLightbox(index));

    // Support keyboard activation
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  function openLightbox(index) {
    activeIndex = index;
    updateLightboxContent();
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (galleryCards[activeIndex]) {
      galleryCards[activeIndex].focus();
    }
  }

  function updateLightboxContent() {
    const currentItem = galleryData[activeIndex];
    if (currentItem) {
      lightboxImg.src = currentItem.src;
      lightboxImg.alt = currentItem.caption;
      lightboxCaption.textContent = currentItem.caption;
    }
  }

  function navigateLightbox(direction) {
    if (direction === 'next') {
      activeIndex = (activeIndex + 1) % galleryData.length;
    } else if (direction === 'prev') {
      activeIndex = (activeIndex - 1 + galleryData.length) % galleryData.length;
    }
    updateLightboxContent();
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => navigateLightbox('prev'));
  if (nextBtn) nextBtn.addEventListener('click', () => navigateLightbox('next'));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.getAttribute('aria-hidden') === 'false') {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        navigateLightbox('next');
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox('prev');
      }
    }
  });


  /* ==========================================
     5. Contact Form Simulation Handler
     ========================================== */
  const contactForm = document.getElementById('portfolio-contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const feedbackMsg = document.getElementById('form-feedback-message');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve and sanitize fields
      const nameInput = document.getElementById('contact-name').value.trim();
      const emailInput = document.getElementById('contact-email').value.trim();
      const messageInput = document.getElementById('contact-message').value.trim();

      if (!nameInput || !emailInput || !messageInput) {
        showFeedback('Please fill out all required fields.', 'error');
        return;
      }

      // Start simulated roundtrip
      setLoadingState(true);

      setTimeout(() => {
        setLoadingState(false);
        showFeedback(`Thank you, ${nameInput}. Your message has been sent successfully. I will get back to you shortly!`, 'success');
        contactForm.reset();
      }, 1000);
    });
  }

  function setLoadingState(isLoading) {
    if (isLoading) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
      feedbackMsg.style.display = 'none';
    } else {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  }

  function showFeedback(text, type) {
    feedbackMsg.textContent = text;
    feedbackMsg.className = 'form-feedback-box'; // reset classes
    feedbackMsg.classList.add(type);
    feedbackMsg.style.display = 'block';
  }

});

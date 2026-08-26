// ─────────────────────────────────────────────
// PORTFOLIO JAVASCRIPT — OPTIMIZED VERSION
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // ─────────────────────────────────────────────
  // ELEMENTS
  // ─────────────────────────────────────────────

  const loader = document.getElementById('loader');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  const modalOverlay = document.getElementById('modalOverlay');
  const projectCards = document.querySelectorAll('[data-modal]');

  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');


  // ─────────────────────────────────────────────
  // LOADER
  // ─────────────────────────────────────────────

  window.addEventListener('load', () => {
    if (!loader) return;

    setTimeout(() => {
      loader.classList.add('hidden');

      // Remove from accessibility tree after animation
      setTimeout(() => {
        loader.setAttribute('hidden', '');
      }, 500);

    }, 300);
  });


  // ─────────────────────────────────────────────
  // NAVBAR + BACK TO TOP
  // ─────────────────────────────────────────────

  let ticking = false;

  function updateScrollState() {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 500);
    }

    ticking = false;
  }

  function handleScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  }

  window.addEventListener('scroll', handleScroll, {
    passive: true
  });

  updateScrollState();


  // ─────────────────────────────────────────────
  // MOBILE MENU
  // ─────────────────────────────────────────────

  function closeMobileMenu() {

    if (hamburger) {
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }

    if (mobileMenu) {
      mobileMenu.classList.remove('active');
    }

    document.body.style.overflow = '';
  }

  if (hamburger && mobileMenu) {

    hamburger.addEventListener('click', () => {

      const isActive =
        !hamburger.classList.contains('active');

      hamburger.classList.toggle(
        'active',
        isActive
      );

      mobileMenu.classList.toggle(
        'active',
        isActive
      );

      hamburger.setAttribute(
        'aria-expanded',
        String(isActive)
      );

      document.body.style.overflow =
        isActive ? 'hidden' : '';

    });


    document
      .querySelectorAll('.mobile-link')
      .forEach(link => {
        link.addEventListener(
          'click',
          closeMobileMenu
        );
      });

  }


  // ─────────────────────────────────────────────
  // BACK TO TOP
  // ─────────────────────────────────────────────

  if (backToTop) {

    backToTop.addEventListener('click', () => {

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

    });

  }


  // ─────────────────────────────────────────────
  // SCROLL REVEAL
  // ─────────────────────────────────────────────

  const revealEls =
    document.querySelectorAll('.reveal-up');

  if (
    'IntersectionObserver' in window &&
    revealEls.length
  ) {

    const revealObserver =
      new IntersectionObserver(
        (entries, observer) => {

          entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            entry.target.classList.add(
              'visible'
            );

            observer.unobserve(
              entry.target
            );

          });

        },
        {
          threshold: 0.1,
          rootMargin:
            '0px 0px -50px 0px'
        }
      );


    revealEls.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    // Fallback for older browsers
    revealEls.forEach(element => {
      element.classList.add('visible');
    });

  }


  // ─────────────────────────────────────────────
  // ACTIVE NAV LINK ON SCROLL
  // ─────────────────────────────────────────────

  const sections =
    document.querySelectorAll(
      'main section, header.hero'
    );

  const navLinks =
    document.querySelectorAll(
      '.nav-links a'
    );


  if (
    'IntersectionObserver' in window &&
    sections.length &&
    navLinks.length
  ) {

    const sectionObserver =
      new IntersectionObserver(
        entries => {

          entries.forEach(entry => {

            if (!entry.isIntersecting)
              return;

            const id =
              entry.target.getAttribute('id');

            if (!id) return;


            navLinks.forEach(link => {

              const isActive =
                link.getAttribute('href') ===
                `#${id}`;

              link.classList.toggle(
                'active-link',
                isActive
              );

            });

          });

        },
        {
          threshold: 0,
          rootMargin:
            '-35% 0px -55% 0px'
        }
      );


    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }


  // ─────────────────────────────────────────────
  // PROJECT DETAILS MODALS
  // ─────────────────────────────────────────────

  let activeModal = null;
  let previousFocusedElement = null;


  function openModal(modal) {

    if (!modal || !modalOverlay)
      return;

    activeModal = modal;

    previousFocusedElement =
      document.activeElement;


    modal.classList.add('active');

    modalOverlay.classList.add(
      'active'
    );

    document.body.style.overflow =
      'hidden';


    // Accessibility
    modal.setAttribute(
      'aria-hidden',
      'false'
    );


    const closeButton =
      modal.querySelector(
        '.modal-close'
      );


    if (closeButton) {

      setTimeout(() => {
        closeButton.focus();
      }, 50);

    }

  }


  function closeModal() {

    if (activeModal) {

      activeModal.classList.remove(
        'active'
      );

      activeModal.setAttribute(
        'aria-hidden',
        'true'
      );

    }


    if (modalOverlay) {

      modalOverlay.classList.remove(
        'active'
      );

    }


    document.body.style.overflow = '';


    if (
      previousFocusedElement &&
      typeof previousFocusedElement.focus ===
        'function'
    ) {

      previousFocusedElement.focus();

    }


    activeModal = null;
    previousFocusedElement = null;

  }


  projectCards.forEach(card => {

    const modalId =
      card.dataset.modal;

    if (!modalId) return;


    const modal =
      document.getElementById(
        modalId
      );

    if (!modal) return;


    // Initial accessibility state
    modal.setAttribute(
      'aria-hidden',
      'true'
    );


    // Card click
    card.addEventListener(
      'click',
      event => {

        // Don't open modal when
        // clicking links/buttons
        if (
          event.target.closest('a') ||
          event.target.closest('button')
        ) {
          return;
        }


        openModal(modal);

      }
    );


    // Keyboard support
    card.addEventListener(
      'keydown',
      event => {

        if (
          event.key === 'Enter' ||
          event.key === ' '
        ) {

          event.preventDefault();

          openModal(modal);

        }

      }
    );


    // Details button
    const detailsBtn =
      card.querySelector(
        '.project-details-btn'
      );


    if (detailsBtn) {

      detailsBtn.addEventListener(
        'click',
        event => {

          event.preventDefault();

          event.stopPropagation();

          openModal(modal);

        }
      );

    }


    // Close button
    const closeBtn =
      modal.querySelector(
        '.modal-close'
      );


    if (closeBtn) {

      closeBtn.addEventListener(
        'click',
        event => {

          event.preventDefault();

          closeModal();

        }
      );

    }

  });


  // ─────────────────────────────────────────────
  // CLOSE MODAL WHEN CLICKING OUTSIDE
  // ─────────────────────────────────────────────

  if (modalOverlay) {

    modalOverlay.addEventListener(
      'click',
      event => {

        if (
          event.target === modalOverlay
        ) {

          closeModal();

        }

      }
    );

  }


  // ─────────────────────────────────────────────
  // ESCAPE KEY
  // ─────────────────────────────────────────────

  document.addEventListener(
    'keydown',
    event => {

      if (
        event.key === 'Escape' &&
        activeModal
      ) {

        closeModal();

      }

    }
  );


  // ─────────────────────────────────────────────
  // CONTACT FORM
  // ─────────────────────────────────────────────

  if (contactForm) {

    contactForm.addEventListener(
      'submit',
      event => {

        event.preventDefault();


        const nameInput =
          document.getElementById(
            'cf-name'
          );

        const emailInput =
          document.getElementById(
            'cf-email'
          );

        const subjectInput =
          document.getElementById(
            'cf-subject'
          );

        const messageInput =
          document.getElementById(
            'cf-message'
          );


        const name =
          nameInput
            ? nameInput.value.trim()
            : '';

        const email =
          emailInput
            ? emailInput.value.trim()
            : '';

        const subject =
          subjectInput
            ? subjectInput.value.trim()
            : '';

        const message =
          messageInput
            ? messageInput.value.trim()
            : '';


        if (
          !name ||
          !email ||
          !subject ||
          !message
        ) {

          if (formNote) {

            formNote.textContent =
              'Please fill in all fields before sending.';

          }

          return;

        }


        const body =
          `Name: ${name}\n` +
          `Email: ${email}\n\n` +
          `${message}`;


        const mailto =
          'mailto:manojkumar.r12121@gmail.com' +
          `?subject=${encodeURIComponent(
            subject
          )}` +
          `&body=${encodeURIComponent(
            body
          )}`;


        if (formNote) {

          formNote.textContent =
            'Opening your email app — press send there to deliver your message.';

        }


        // Open email client
        window.location.href =
          mailto;

      }
    );

  }


  // ─────────────────────────────────────────────
  // EXTERNAL LINKS
  // ─────────────────────────────────────────────

  document
    .querySelectorAll(
      'a[target="_blank"]'
    )
    .forEach(link => {

      link.setAttribute(
        'rel',
        'noopener noreferrer'
      );

    });


  // ─────────────────────────────────────────────
  // REDUCE MOTION ACCESSIBILITY
  // ─────────────────────────────────────────────

  const prefersReducedMotion =
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;


  if (prefersReducedMotion) {

    document.documentElement.classList.add(
      'reduce-motion'
    );


    revealEls.forEach(element => {
      element.classList.add(
        'visible'
      );
    });

  }


  // ─────────────────────────────────────────────
  // IMAGE OPTIMIZATION
  // ─────────────────────────────────────────────

  document
    .querySelectorAll('img')
    .forEach((img, index) => {

      img.decoding = 'async';


      // First image gets priority.
      // Other images are lazy-loaded.

      if (index === 0) {

        img.fetchPriority = 'high';

      } else if (
        !img.hasAttribute('loading')
      ) {

        img.loading = 'lazy';

      }

    });

});
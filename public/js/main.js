/**
 * EasyPG Landing Page Client-Side Interactive Engine
 * Handles premium UI mechanics, the interactive smartphone simulator,
 * pricing toggles, accordion animations, and AJAX waitlist completion.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* ==========================================================================
     1. Navigation and Drawer Mechanics
     ========================================================================== */
  const header = document.querySelector('.main-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-item');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Toggle mobile drawer
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.classList.toggle('active');
      
      // Transform hamburger to X
      const bars = mobileToggle.querySelectorAll('.bar');
      if (isOpen) {
        bars[0].style.transform = 'rotate(45deg) translate(6px, 5px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(6px, -5px)';
        document.body.style.overflow = 'hidden'; // Lock background scroll
      } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
        document.body.style.overflow = '';
      }
    });
  }

  // Close drawer when clicking a link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      document.body.style.overflow = '';
      const bars = mobileToggle.querySelectorAll('.bar');
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    });
  });

  /* ==========================================================================
     2. Pricing Switcher Controller
     ========================================================================== */
  const pricingToggle = document.getElementById('pricing-toggle');
  const labelMonthly = document.getElementById('label-monthly');
  const labelYearly = document.getElementById('label-yearly');
  const priceLite = document.getElementById('price-lite');
  const pricePro = document.getElementById('price-pro');

  if (pricingToggle && priceLite && pricePro) {
    pricingToggle.addEventListener('click', () => {
      const isAnnual = pricingToggle.classList.toggle('active');
      
      if (isAnnual) {
        labelMonthly.classList.remove('active');
        labelYearly.classList.add('active');
        
        // Update prices with a quick bounce scale animation
        animatePriceChange(priceLite, '799');
        animatePriceChange(pricePro, '1,999');
      } else {
        labelMonthly.classList.add('active');
        labelYearly.classList.remove('active');
        
        animatePriceChange(priceLite, '999');
        animatePriceChange(pricePro, '2,499');
      }
    });
  }

  function animatePriceChange(element, newPrice) {
    element.style.transform = 'scale(0.85)';
    element.style.opacity = '0.5';
    
    setTimeout(() => {
      element.textContent = newPrice;
      element.style.transform = 'scale(1)';
      element.style.opacity = '1';
    }, 150);
  }

  /* ==========================================================================
     3. Frequently Asked Questions (Accordion)
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const response = item.querySelector('.faq-response');

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all open items first for a accordion focus effect
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('open');
        otherItem.querySelector('.faq-response').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        response.style.maxHeight = response.scrollHeight + 'px';
      }
    });
  });

  /* ==========================================================================
     4. Interactive Smartphone Simulator Engine
     ========================================================================== */
  const simTabBtns = document.querySelectorAll('.sim-tab-btn');
  const simNavBtns = document.querySelectorAll('.sim-nav-btn');
  const simScreens = document.querySelectorAll('.sim-screen-content');

  // Synchronize controls
  function switchSimulatorTab(targetTab) {
    // 1. Update side tab buttons active state
    simTabBtns.forEach(btn => {
      if (btn.getAttribute('data-tab') === targetTab) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Update simulated phone bottom nav buttons active state
    simNavBtns.forEach(btn => {
      if (btn.getAttribute('data-tab') === targetTab) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // 3. Swap the active viewscreen on the phone
    simScreens.forEach(screen => {
      screen.classList.remove('active');
    });

    const activeScreen = document.getElementById(`sim-content-${targetTab}`);
    if (activeScreen) {
      activeScreen.classList.add('active');
    }
  }

  // Bind side tab clicks
  simTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      switchSimulatorTab(tab);
    });
  });

  // Bind phone bottom nav bar clicks
  simNavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      switchSimulatorTab(tab);
    });
  });

  // Simulated Tenant Lifecycle status toggles
  const rosterItems = document.querySelectorAll('.sim-roster-item');
  const activeCountTag = document.getElementById('sim-tenant-count');

  rosterItems.forEach(item => {
    const pill = item.querySelector('.status-pill');
    pill.addEventListener('click', () => {
      const currentStatus = item.getAttribute('data-status');
      
      if (currentStatus === 'Active') {
        item.setAttribute('data-status', 'Paused');
        pill.className = 'status-pill status-paused';
        pill.textContent = 'Paused';
      } else {
        item.setAttribute('data-status', 'Active');
        pill.className = 'status-pill status-active';
        pill.textContent = 'Active';
      }
      
      updateSimActiveTenantsCount();
    });
  });

  function updateSimActiveTenantsCount() {
    if (activeCountTag) {
      const activeItems = document.querySelectorAll('.sim-roster-item[data-status="Active"]').length;
      activeCountTag.textContent = `${activeItems} Active`;
    }
  }

  // Simulated Maintenance Ticket Resolution mechanics
  const resolveButtons = document.querySelectorAll('.sim-ticket-resolve-btn');
  const ticketCountTag = document.getElementById('sim-ticket-count');
  const allClearPane = document.getElementById('sim-ticket-all-clear');
  const ticketInteractiveList = document.getElementById('ticket-interactive-list');

  resolveButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const ticketId = btn.getAttribute('data-id');
      const ticketItem = document.getElementById(`ticket-${ticketId}`);
      
      if (ticketItem) {
        ticketItem.classList.add('fade-out');
        
        // Remove from view completely after transition finishes
        setTimeout(() => {
          ticketItem.style.display = 'none';
          checkTicketCompletion();
        }, 400);
      }
    });
  });

  function checkTicketCompletion() {
    const visibleTickets = Array.from(document.querySelectorAll('.sim-ticket-item'))
      .filter(item => item.style.display !== 'none').length;
      
    if (ticketCountTag) {
      ticketCountTag.textContent = `${visibleTickets} Pending`;
    }

    if (visibleTickets === 0) {
      if (ticketInteractiveList) ticketInteractiveList.style.display = 'none';
      if (allClearPane) {
        allClearPane.style.display = 'flex';
      }
    }
  }

  // Let user reset maintenance tickets inside simulator
  window.resetSimTickets = function() {
    const tickets = document.querySelectorAll('.sim-ticket-item');
    tickets.forEach(item => {
      item.style.display = 'block';
      item.classList.remove('fade-out');
    });

    if (ticketInteractiveList) ticketInteractiveList.style.display = 'flex';
    if (allClearPane) allClearPane.style.display = 'none';
    if (ticketCountTag) ticketCountTag.textContent = '2 Pending';
  };

  /* ==========================================================================
     5. AJAX Form Waitlist Sign-up Action
     ========================================================================== */
  const waitlistForm = document.getElementById('waitlist-form-hero');
  const formSuccessState = document.getElementById('hero-success-state');
  const successMsgText = document.getElementById('hero-success-msg');

  if (waitlistForm && formSuccessState) {
    waitlistForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = waitlistForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.querySelector('span').textContent;
      
      // Loading State Indicator
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'Authenticating Registry...';
      submitBtn.style.opacity = '0.7';

      // Gather input data
      const formData = new FormData(waitlistForm);
      const payload = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        propertyCount: formData.get('propertyCount')
      };

      try {
        const response = await fetch('/api/waitlist', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok && data.success) {
          // Fade out the inputs
          waitlistForm.style.display = 'none';
          
          // Display success state with animation
          formSuccessState.style.display = 'flex';
          if (successMsgText) {
            successMsgText.textContent = data.message;
          }
        } else {
          alert(data.message || 'An unexpected error occurred. Please try again.');
          resetSubmitButton();
        }
      } catch (err) {
        console.error('[Waitlist Submit Error]:', err);
        alert('Could not sync with the registry server. Please check your network connection.');
        resetSubmitButton();
      }

      function resetSubmitButton() {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = originalText;
        submitBtn.style.opacity = '1';
      }
    });
  }
});

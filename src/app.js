if (typeof Storage !== 'undefined') {
  // PAUSE/PLAY CONTROLS FOR FOOTER MARQUEE
  const marqueeControl = document.getElementById('marquee-play-pause');
  const marqueeTrack = document.querySelector('.marquee-content-track');

  function playMarqueeAnimation() {
    marqueeTrack.style.animationPlayState = 'running';
    marqueeControl.setAttribute('aria-pressed', 'false');
    marqueeControl.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6"
              aria-hidden="true">
              <path fill-rule="evenodd"
                d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z"
                clip-rule="evenodd" />
            </svg>
          `;
  }

  function stopMarqueeAnimation() {
    marqueeTrack.style.animationPlayState = 'paused';
    marqueeControl.setAttribute('aria-pressed', 'true');
    marqueeControl.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
              <path fill-rule="evenodd"
                d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
                clip-rule="evenodd" />
            </svg>
          `;
  }

  if (!localStorage.getItem('playPause')) {
    marqueeTrack.style.animationPlayState = 'running';
    marqueeControl.setAttribute('aria-pressed', 'false');
    marqueeControl.setAttribute('aria-label', 'Pause scrolling content');
    marqueeControl.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6"
              aria-hidden="true">
              <path fill-rule="evenodd"
                d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z"
                clip-rule="evenodd" />
            </svg>
          `;
  } else {
    if (localStorage.getItem('playPause') === 'running') {
      playMarqueeAnimation();
    } else {
      stopMarqueeAnimation();
    }
  }

  function toggleMarquee() {
    if (marqueeControl.getAttribute('aria-pressed') === 'false') {
      stopMarqueeAnimation();
      localStorage.setItem('playPause', 'paused');
    } else {
      playMarqueeAnimation();
      localStorage.setItem('playPause', 'running');
    }
  }

  marqueeControl.addEventListener('click', () => {
    toggleMarquee();
  });
}

// Mega Menu - Primary Navigation
const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('.primary-nav');
const megaItems = document.querySelectorAll('.has-mega');

function closeAllMegaMenus() {
  megaItems.forEach((item) => {
    const button = item.querySelector('.nav-button');

    item.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
  });
}

function closeMobileMenu() {
  primaryNav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('is-open');

  menuToggle.setAttribute('aria-expanded', String(isOpen));

  if (!isOpen) {
    closeAllMegaMenus();
  }
});

megaItems.forEach((item) => {
  const button = item.querySelector('.nav-button');

  button.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');

    closeAllMegaMenus();

    item.classList.toggle('is-open', !isOpen);
    button.setAttribute('aria-expanded', String(!isOpen));
  });
});

document.addEventListener('click', (event) => {
  const clickedInsideNav = event.target.closest('.site-header');

  if (!clickedInsideNav) {
    closeAllMegaMenus();
    closeMobileMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeAllMegaMenus();
    closeMobileMenu();
    menuToggle.focus();
  }
});

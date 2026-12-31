"use strict";

if (typeof Storage !== 'undefined') {
  var playMarqueeAnimation = function playMarqueeAnimation() {
    marqueeTrack.style.animationPlayState = 'running';
    marqueeControl.setAttribute('aria-pressed', 'false');
    marqueeControl.innerHTML = "\n            <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"size-6\"\n              aria-hidden=\"true\">\n              <path fill-rule=\"evenodd\"\n                d=\"M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z\"\n                clip-rule=\"evenodd\" />\n            </svg>\n          ";
  };
  var stopMarqueeAnimation = function stopMarqueeAnimation() {
    marqueeTrack.style.animationPlayState = 'paused';
    marqueeControl.setAttribute('aria-pressed', 'true');
    marqueeControl.innerHTML = "\n            <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"size-6\">\n              <path fill-rule=\"evenodd\"\n                d=\"M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z\"\n                clip-rule=\"evenodd\" />\n            </svg>\n          ";
  };
  var toggleMarquee = function toggleMarquee() {
    if (marqueeControl.getAttribute('aria-pressed') === 'false') {
      stopMarqueeAnimation();
      localStorage.setItem('playPause', 'paused');
    } else {
      playMarqueeAnimation();
      localStorage.setItem('playPause', 'running');
    }
  };
  // PAUSE/PLAY CONTROLS FOR FOOTER MARQUEE
  var marqueeControl = document.getElementById('marquee-play-pause');
  var marqueeTrack = document.querySelector('.marquee-content-track');
  if (!localStorage.getItem('playPause')) {
    marqueeTrack.style.animationPlayState = 'running';
    marqueeControl.setAttribute('aria-pressed', 'false');
    marqueeControl.setAttribute('aria-label', 'Pause scrolling content');
    marqueeControl.innerHTML = "\n            <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" class=\"size-6\"\n              aria-hidden=\"true\">\n              <path fill-rule=\"evenodd\"\n                d=\"M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z\"\n                clip-rule=\"evenodd\" />\n            </svg>\n          ";
  } else {
    if (localStorage.getItem('playPause') === 'running') {
      playMarqueeAnimation();
    } else {
      stopMarqueeAnimation();
    }
  }
  marqueeControl.addEventListener('click', function () {
    toggleMarquee();
  });
}
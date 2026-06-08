/* ================================================================
   TEMA 01: MINIMALIS MODERN — Theme-specific enhancements
   Subtle parallax, gentle hover animations, clean aesthetics.
   ================================================================ */

(function() {
  'use strict';

  /* ── Subtle parallax on hero section ── */
  const hero = document.getElementById('ws-hero');
  if (hero) {
    window.addEventListener('scroll', function() {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        hero.style.transform = 'translateY(' + (scrolled * 0.15) + 'px)';
        hero.style.opacity = 1 - (scrolled / (window.innerHeight * 1.2));
      }
    }, { passive: true });
  }

  /* ── Gentle hover glow on couple photos ── */
  document.querySelectorAll('.couple-photo').forEach(function(photo) {
    photo.addEventListener('mouseenter', function() {
      this.style.boxShadow = '0 8px 40px rgba(201, 169, 110, 0.2)';
    });
    photo.addEventListener('mouseleave', function() {
      this.style.boxShadow = '';
    });
  });

  /* ── Smooth number animation on countdown ── */
  var prevValues = {};
  var cdBoxes = document.querySelectorAll('.cd-box span');
  if (cdBoxes.length) {
    setInterval(function() {
      cdBoxes.forEach(function(span) {
        var id = span.id;
        var val = span.textContent;
        if (prevValues[id] && prevValues[id] !== val) {
          span.style.transition = 'none';
          span.style.transform = 'translateY(-4px)';
          span.style.opacity = '0.5';
          requestAnimationFrame(function() {
            span.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
            span.style.transform = 'translateY(0)';
            span.style.opacity = '1';
          });
        }
        prevValues[id] = val;
      });
    }, 1000);
  }

})();


/* Portfolio-only interactions. ZIP2 remains responsible for global navigation. */
(function () {
  'use strict';

  function initPortfolio() {
    var root = document.querySelector('.portfolio-page');
    if (!root) return;

    var filters = Array.prototype.slice.call(root.querySelectorAll('.filter'));
    var cards = Array.prototype.slice.call(root.querySelectorAll('.project-card'));

    filters.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-filter');

        filters.forEach(function (b) {
          var active = b === button;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        cards.forEach(function (card) {
          var matches = filter === 'all' || card.getAttribute('data-category') === filter;

          if (!matches) {
            card.classList.add('hidden');
            return;
          }

          card.classList.remove('hidden');
          card.animate(
            [
              { opacity: 0, transform: 'translateY(14px) scale(.985)' },
              { opacity: 1, transform: 'translateY(0) scale(1)' }
            ],
            {
              duration: 320,
              easing: 'cubic-bezier(.2,.7,.2,1)',
              fill: 'both'
            }
          );
        });
      });
    });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      root.querySelectorAll('.reveal').forEach(function (el) {
        observer.observe(el);
      });
    } else {
      root.querySelectorAll('.reveal').forEach(function (el) {
        el.classList.add('visible');
      });
    }

    /* High-performance lazy video observer: loads & plays videos only when in viewport */
    var lazyVideos = Array.prototype.slice.call(root.querySelectorAll('video[data-src]'));
    if (lazyVideos.length) {
      if ('IntersectionObserver' in window) {
        var videoObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            var video = entry.target;
            if (entry.isIntersecting) {
              if (!video.src && video.getAttribute('data-src')) {
                video.src = video.getAttribute('data-src');
                video.load();
              }
              var p = video.play();
              if (p !== undefined) {
                p.catch(function () {});
              }
            } else {
              if (!video.paused) {
                video.pause();
              }
            }
          });
        }, { rootMargin: '200px 0px', threshold: 0.1 });

        lazyVideos.forEach(function (v) {
          videoObserver.observe(v);
        });
      } else {
        lazyVideos.forEach(function (v) {
          if (v.getAttribute('data-src')) {
            v.src = v.getAttribute('data-src');
            v.play().catch(function () {});
          }
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
  } else {
    initPortfolio();
  }
})();

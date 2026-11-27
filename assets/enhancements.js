/* ==========================================================================
   Sell Karo Online — Interactive Enhancements Script
   ========================================================================== */

(function () {
  'use strict';


  /* ---------------------------------------------------------
     4. Interactive Searchable & Categorized FAQ System
     --------------------------------------------------------- */
  function initFAQSystem() {
    var searchInput = document.getElementById('faq-search-input');
    var clearBtn = document.getElementById('faq-clear-btn');
    var catPills = document.querySelectorAll('.faq-cat-pill');
    var faqCards = document.querySelectorAll('.faq-item-card');
    var countBadge = document.getElementById('faq-results-count');
    var noMatch = document.getElementById('faq-no-match');
    var toggleAllBtn = document.getElementById('faq-toggle-all');
    var showMoreWrap = document.getElementById('faq-show-more-wrap');
    var showMoreBtn = document.getElementById('faq-show-more-btn');
    var isDedicatedFAQPage = document.body.getAttribute('data-faq-page') === 'true' || !!searchInput;

    if (!faqCards.length) return;

    var currentCategory = 'all';
    var currentQuery = '';
    var showAllInDefault = false;

    function filterFAQs() {
      if (!isDedicatedFAQPage) return;

      var visibleCount = 0;
      var query = currentQuery.trim().toLowerCase();
      var isSearching = query.length > 0;
      var isSpecificCat = currentCategory !== 'all';

      faqCards.forEach(function (card) {
        var cardCat = card.getAttribute('data-category') || '';
        var isFeatured = card.getAttribute('data-featured') === 'true';
        var questionText = (card.querySelector('.faq-question-text') ? card.querySelector('.faq-question-text').textContent : '').toLowerCase();
        var tagText = (card.querySelector('.faq-tag') ? card.querySelector('.faq-tag').textContent : '').toLowerCase();
        var answerText = (card.querySelector('.faq-item-body') ? card.querySelector('.faq-item-body').textContent : '').toLowerCase();

        var matchesCategory = (currentCategory === 'all' || cardCat === currentCategory);
        var matchesQuery = !isSearching || questionText.indexOf(query) !== -1 || tagText.indexOf(query) !== -1 || answerText.indexOf(query) !== -1;

        if (matchesCategory && matchesQuery) {
          // If on default 'all' view without searching and user hasn't clicked 'View All', show only top 5 featured questions
          if (!isSearching && !isSpecificCat && !showAllInDefault) {
            if (isFeatured) {
              card.style.display = 'block';
              visibleCount++;
            } else {
              card.style.display = 'none';
            }
          } else {
            card.style.display = 'block';
            visibleCount++;
          }
        } else {
          card.style.display = 'none';
        }
      });

      if (countBadge) {
        if (!isSearching && !isSpecificCat && !showAllInDefault) {
          countBadge.textContent = 'Showing Top ' + visibleCount + ' Popular Questions';
        } else if (visibleCount === 0) {
          countBadge.textContent = '0 questions found';
        } else {
          countBadge.textContent = 'Showing ' + visibleCount + ' question' + (visibleCount === 1 ? '' : 's');
        }
      }

      if (showMoreWrap) {
        if (!isSearching && !isSpecificCat && !showAllInDefault) {
          showMoreWrap.style.display = 'block';
        } else {
          showMoreWrap.style.display = 'none';
        }
      }

      if (noMatch) {
        noMatch.style.display = visibleCount === 0 ? 'block' : 'none';
      }

      if (clearBtn) {
        clearBtn.style.display = isSearching ? 'flex' : 'none';
      }

      if (toggleAllBtn) {
        var anyVisibleOpen = false;
        faqCards.forEach(function (card) {
          if (card.style.display !== 'none' && card.classList.contains('is-active')) {
            anyVisibleOpen = true;
          }
        });
        toggleAllBtn.textContent = anyVisibleOpen ? 'Collapse All' : 'Expand All';
      }
    }

    // Category click
    catPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        catPills.forEach(function (p) { p.classList.remove('active'); });
        pill.classList.add('active');
        currentCategory = pill.getAttribute('data-cat') || 'all';
        if (currentCategory === 'all') {
          showAllInDefault = false;
        }
        filterFAQs();
      });
    });

    // "View All 24 Questions" button click
    if (showMoreBtn) {
      showMoreBtn.addEventListener('click', function () {
        showAllInDefault = true;
        filterFAQs();
      });
    }

    // Search input (searches ALL questions immediately)
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        currentQuery = searchInput.value;
        filterFAQs();
      });
    }

    // Clear search
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (searchInput) {
          searchInput.value = '';
          currentQuery = '';
          showAllInDefault = false;
          searchInput.focus();
          filterFAQs();
        }
      });
    }

    // Accordion Toggle
    faqCards.forEach(function (card) {
      var header = card.querySelector('.faq-item-header');
      var body = card.querySelector('.faq-item-body');

      if (!header || !body) return;

      header.addEventListener('click', function () {
        var isOpen = card.classList.contains('is-active');
        
        if (isOpen) {
          card.classList.remove('is-active');
          header.setAttribute('aria-expanded', 'false');
          body.style.display = 'none';
        } else {
          card.classList.add('is-active');
          header.setAttribute('aria-expanded', 'true');
          body.style.display = 'block';
        }

        // Update toggle all button text
        if (toggleAllBtn) {
          var anyVisibleOpen = false;
          faqCards.forEach(function (c) {
            if (c.style.display !== 'none' && c.classList.contains('is-active')) {
              anyVisibleOpen = true;
            }
          });
          toggleAllBtn.textContent = anyVisibleOpen ? 'Collapse All' : 'Expand All';
        }
      });
    });

    // Toggle All
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', function () {
        var anyVisibleOpen = false;
        faqCards.forEach(function (card) {
          if (card.style.display !== 'none' && card.classList.contains('is-active')) {
            anyVisibleOpen = true;
          }
        });

        var shouldOpen = !anyVisibleOpen;

        faqCards.forEach(function (card) {
          if (card.style.display !== 'none') {
            var header = card.querySelector('.faq-item-header');
            var body = card.querySelector('.faq-item-body');
            if (header && body) {
              if (shouldOpen) {
                card.classList.add('is-active');
                header.setAttribute('aria-expanded', 'true');
                body.style.display = 'block';
              } else {
                card.classList.remove('is-active');
                header.setAttribute('aria-expanded', 'false');
                body.style.display = 'none';
              }
            }
          }
        });
        toggleAllBtn.textContent = shouldOpen ? 'Collapse All' : 'Expand All';
      });
    }

    // Initialize counts
    var counts = { all: faqCards.length };
    faqCards.forEach(function (c) {
      var cat = c.getAttribute('data-category');
      if (cat) {
        counts[cat] = (counts[cat] || 0) + 1;
      }
    });

    catPills.forEach(function (pill) {
      var cat = pill.getAttribute('data-cat');
      var countEl = pill.querySelector('.faq-badge-count');
      if (countEl && counts[cat] !== undefined) {
        countEl.textContent = counts[cat];
      }
    });

    // Initial filter run to set initial state correctly
    filterFAQs();

    // Handle deep link hash
    if (window.location.hash) {
      var targetId = window.location.hash.substring(1);
      var targetCard = document.getElementById(targetId);
      if (targetCard) {
        var targetCat = targetCard.getAttribute('data-category');
        if (targetCat && targetCat !== currentCategory) {
          currentCategory = 'all';
          catPills.forEach(function (p) {
            p.classList.toggle('active', p.getAttribute('data-cat') === 'all');
          });
          filterFAQs();
        }
        var header = targetCard.querySelector('.faq-item-header');
        var body = targetCard.querySelector('.faq-item-body');
        if (header && body) {
          targetCard.classList.add('is-active');
          header.setAttribute('aria-expanded', 'true');
          body.style.display = 'block';
          setTimeout(function () {
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 200);
        }
      }
    }
  }




  /* ---------------------------------------------------------
     Home hero image — subtle mouse parallax
     --------------------------------------------------------- */
  function initHomeHeroVisual() {
    var visual = document.querySelector('[data-home-hero-visual]');
    var shell = visual ? visual.querySelector('.home-hero-image-shell') : null;
    var image = visual ? visual.querySelector('.home-hero-image') : null;
    if (!visual || !shell || !image) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var coarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (reduceMotion || coarsePointer) return;

    var rafId = 0;
    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;

    function render() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      image.style.setProperty('--hero-parallax-x', currentX.toFixed(2) + 'px');
      image.style.setProperty('--hero-parallax-y', currentY.toFixed(2) + 'px');

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    }

    function handleMove(event) {
      var rect = visual.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var nx = ((event.clientX - rect.left) / rect.width) - 0.5;
      var ny = ((event.clientY - rect.top) / rect.height) - 0.5;
      targetX = Math.max(-8, Math.min(8, nx * 16));
      targetY = Math.max(-6, Math.min(6, ny * 12));
      if (!rafId) rafId = requestAnimationFrame(render);
    }

    function reset() {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(render);
    }

    visual.addEventListener('pointermove', handleMove, { passive: true });
    visual.addEventListener('pointerleave', reset, { passive: true });
  }

  /* ---------------------------------------------------------
     DOM Ready Bootstrapper
     --------------------------------------------------------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initFAQSystem();
      initHomeHeroVisual();
    });
  } else {
    initFAQSystem();
    initHomeHeroVisual();
  }
})();



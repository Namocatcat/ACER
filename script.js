// Clean implementation for dropdowns, panels, districts and galleries
document.addEventListener('DOMContentLoaded', () => {
  // Animate each main section on load
  ['Home', 'About', 'Album', 'History', 'Contact'].forEach(id => {
    const section = document.getElementById(id) || document.querySelector(`[id="${id}"]`);
    if (section) {
      section.classList.add('page-entry-anim');
      section.addEventListener('animationend', () => {
        section.classList.remove('page-entry-anim');
      }, { once: true });
    }
  });

  // ...rest of your script.js logic...
});

document.addEventListener('DOMContentLoaded', () => {
  // Album elements
  const cityMenu = document.getElementById('cityMenu');
  const albumToggleSpan = document.querySelector('.album-section .dropdown-toggle span');
  const albumTokyoRadio = document.getElementById('tokyoChk');
  const albumKyotoRadio = document.getElementById('kyotoChk');
  const albumTokyoPanel = document.querySelector('.album-section .tokyo-options');
  const albumKyotoPanel = document.querySelector('.album-section .kyoto-options');

  // History elements
  const historyMenu = document.getElementById('historyCityMenu');
  const historyToggleSpan = document.querySelector('.history-section .dropdown-toggle span');
  const historyTokyoRadio = document.getElementById('history-tokyoChk');
  const historyKyotoRadio = document.getElementById('history-kyotoChk');
  const historyTokyoPanel = document.querySelector('.history-section .tokyo-options.history-options');
  const historyKyotoPanel = document.querySelector('.history-section .kyoto-options.history-options');

  // Utility selectors
  const allPanelsSelector = '.tokyo-options, .kyoto-options';
  const allSublistsSelector = '.sublist';
  const allGalleriesSelector = '.place-gallery';
  const allHistoryContentSelector = '.history-content';
  const featuredHistorySelector = '.featured-history';

  function hideAllPanels() {
    // Hide all galleries
    document.querySelectorAll(allGalleriesSelector).forEach(g => { 
      g.style.display = 'none'; 
      g.style.opacity = '0'; 
      g.classList.remove('visible'); 
    });
    
    // Hide all history content
    document.querySelectorAll(allHistoryContentSelector).forEach(h => { 
      h.style.display = 'none'; 
      h.classList.remove('visible'); 
    });
    
    // Hide featured history
    const featured = document.querySelector(featuredHistorySelector);
    if (featured) { 
      featured.style.display = 'none'; 
      featured.classList.remove('visible'); 
    }
    
    // Hide all custom history sections
    ['.akihabara-history', '.ginza-history', '.hamarikyu-gardens-history', '.tsukiji-fish-market-history', '.kabukiza-history', '.nezu-museum-history', '.zojoji-temple-history', '.tokyo-tower-history', '.gyoen-national-garden-history', '.kabukicho-history', '.golden-gai-history', '.shibuya-crossing-history', '.hatchiko-statue-history', '.meiji-shrine-history', '.yasaka-shrine-history', '.kenninji-temple-history', '.kiyumizudera-temple-history', '.yasaka-pagoda-history', '.jakkoin-temple-history', '.otonashi-waterfalls-history', '.kuramadera-temple-history', '.tengu-statue-history', '.okazaki-castle-history', '.daijuji-temple-history', '.fushimi-inari-shrine-history', '.featured-history'].forEach(selector => {
      const element = document.querySelector(selector);
      if (element) {
        element.style.display = 'none';
        element.classList.remove('visible');
      }
    });
  }

  function hideAllOptions() {
    document.querySelectorAll(allPanelsSelector).forEach(p => p.classList.remove('show'));
    document.querySelectorAll(allSublistsSelector).forEach(s => s.classList.remove('show'));
  }

  function showPanel(panel, labelSpan, labelText, menuCheckbox) {
    if (!panel) return;
    hideAllOptions();
    panel.classList.add('show');
    if (labelSpan) labelSpan.textContent = labelText;
  }

  // Album handlers
  if (albumTokyoRadio) {
    albumTokyoRadio.addEventListener('change', (e) => {
      if (e.target.checked) {
        showPanel(albumTokyoPanel, albumToggleSpan, 'Tokyo');
        // close the album dropdown so the options disappear; reopening will show them again
        if (cityMenu) cityMenu.checked = false;
      }
    });
  }

  if (albumKyotoRadio) {
    albumKyotoRadio.addEventListener('change', (e) => {
      if (e.target.checked) {
        showPanel(albumKyotoPanel, albumToggleSpan, 'Kyoto');
        if (cityMenu) cityMenu.checked = false;
      }
    });
  }

  // History handlers
  if (historyTokyoRadio) {
    historyTokyoRadio.addEventListener('change', (e) => {
      if (e.target.checked) {
        showPanel(historyTokyoPanel, historyToggleSpan, 'Tokyo');
        // close the history dropdown so the options disappear; reopening will show them again
        if (historyMenu) historyMenu.checked = false;
      }
    });
  }

  if (historyKyotoRadio) {
    historyKyotoRadio.addEventListener('change', (e) => {
      if (e.target.checked) {
        showPanel(historyKyotoPanel, historyToggleSpan, 'Kyoto');
        if (historyMenu) historyMenu.checked = false;
      }
    });
  }

  // District handlers - click to toggle sublists
  document.querySelectorAll('input[name="district"], input[name="history-district"]').forEach(input => {
    // First hide all sublists when the script loads
    const sublist = input.closest('li')?.querySelector('.sublist');
    if (sublist) sublist.classList.remove('show');

    // Add click handler
    input.addEventListener('change', (e) => {
      const li = e.target.closest('li');
      if (!li) return;
      const sublist = li.querySelector('.sublist');
      if (!sublist) return;
      
      const section = e.target.closest('section');
      if (!section) return;
      
      // If district is selected, show its sublist and hide others
      if (e.target.checked) {
        section.querySelectorAll('.sublist').forEach(s => {
          if (s !== sublist) s.classList.remove('show');
        });
        sublist.classList.add('show');
      } else {
        sublist.classList.remove('show');
      }
    });
  });

  // Place selection -> galleries or history content
  document.querySelectorAll('input[name="place"], input[name="history-place"]').forEach(place => {
    place.addEventListener('change', (e) => {
      if (!e.target.checked) return;
      
      const id = e.target.id;
      // Only hide content areas, keep the panels visible
      hideAllPanels();

      // History content mapping
      if (id.startsWith('history-')) {
        const historyMapping = {
          'history-chiyoda-palace': '.imperial-palace-history',
          'history-chiyoda-station': '.tokyo-station-history',
          'history-chiyoda-akihabara': '.akihabara-history',
          'history-chuo-ginza': '.ginza-history',
          'history-chuo-hamarikyu': '.hamarikyu-gardens-history',
          'history-chuo-tsukiji': '.tsukiji-fish-market-history',
          'history-chuo-kabukiza': '.kabukiza-history',
          'history-minato-nezu': '.nezu-museum-history',
          'history-minato-zojoji': '.zojoji-temple-history',
          'history-minato-tower': '.tokyo-tower-history',
          'history-shinjuku-gyoen': '.gyoen-national-garden-history',
          'history-shinjuku-kabukicho': '.kabukicho-history',
          'history-shinjuku-goldengai': '.golden-gai-history',
          'history-shibuya-crossing': '.shibuya-crossing-history'
          , 'history-shibuya-hachiko': '.hatchiko-statue-history'
          , 'history-shibuya-meiji': '.meiji-shrine-history'
          , 'history-gion-yasaka': '.yasaka-shrine-history'
          , 'history-gion-kenninji': '.kenninji-temple-history'
          , 'history-higashiyama-kiyomizu': '.kiyumizudera-temple-history'
          , 'history-higashiyama-yasakapagoda': '.yasaka-pagoda-history'
          , 'history-ohara-jakkoin': '.jakkoin-temple-history'
          , 'history-ohara-ottonashi': '.otonashi-waterfalls-history'
          , 'history-kurama-temple': '.kuramadera-temple-history'
          , 'history-kurama-tengu': '.tengu-statue-history'
          , 'history-okazaki-castle': '.okazaki-castle-history'
          , 'history-okazaki-daijuji': '.daijuji-temple-history'
          , 'history-fushimi-inari': '.fushimi-inari-shrine-history'
        };

        const contentSelector = historyMapping[id];
        if (contentSelector) {
          const content = document.querySelector(contentSelector);
          const featured = document.querySelector(featuredHistorySelector);
          
          // For Imperial Palace, show both featured area and specific content
          if (id === 'history-chiyoda-palace') {
            if (featured) {
              featured.style.display = 'block';
              featured.classList.add('visible');
            }
          }
          
          // Show the specific history content
          if (content) {
            content.style.display = 'block';
            content.classList.add('visible');
          }
        }
        return;
      }

      // Album gallery mapping
      const mapping = {
        'chiyoda-palace': '.imperial-palace-gallery',
        'chiyoda-station': '.tokyo-station-gallery',
        'chiyoda-akihabara': '.akihabara-gallery',
        'chuo-ginza': '.ginza-gallery',
        'chuo-hamarikyu': '.hamarikyu-gallery',
        'chuo-tsukiji': '.tsukiji-gallery',
        'chuo-kabukiza': '.kabukiza-gallery',
        'minato-nezu': '.nezu-gallery',
        'minato-zojoji': '.zojoji-gallery',
        'minato-tower': '.tower-gallery',
        'shinjuku-gyoen': '.gyoen-gallery',
        'shinjuku-kabukicho': '.kabukicho-gallery',
        'shinjuku-goldengai': '.goldengai-gallery',
        'shibuya-crossing': '.crossing-gallery',
        'shibuya-hachiko': '.hachiko-gallery',
        'shibuya-meiji': '.meiji-gallery',
        'gion-yasaka': '.yasaka-gallery',
        'gion-kenninji': '.kenninji-gallery',
        'higashiyama-kiyomizu': '.kiyomizu-gallery',
        'higashiyama-yasakapagoda': '.yasaka-pagoda-gallery',
        'ohara-jakkoin': '.jakkoin-gallery',
        'ohara-ottonashi': '.ottonashi-gallery',
        'kurama-temple': '.kuramadera-gallery',
        'kurama-tengu': '.tengu-gallery',
        'okazaki-castle': '.okazaki-castle-gallery',
        'okazaki-daijuji': '.daijuji-gallery',
        'fushimi-inari': '.fushimi-gallery'
      };

      const gallerySel = mapping[id];
      if (gallerySel) {
        const g = document.querySelector(gallerySel);
        if (g) {
          g.style.display = 'block';
          g.style.opacity = '1';
          g.classList.add('visible');
        }
      }
    });
  });

  // Dropdown toggle handlers - implement double-click to close
  document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    let lastClickTime = 0;
    
    toggle.addEventListener('click', (e) => {
      const currentTime = new Date().getTime();
      const timeDiff = currentTime - lastClickTime;
      
      if (timeDiff < 300) { // Double click detected
        const menu = toggle.previousElementSibling;
        if (menu) {
          menu.checked = false;
          e.preventDefault();
          e.stopPropagation();
        }
      }
      
      lastClickTime = currentTime;
    });
  });

    // Close buttons inside dropdown menus: uncheck the associated checkbox so the menu closes
    document.querySelectorAll('.dropdown-close').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const menu = btn.closest('.dropdown-menu');
        if (!menu) return;
        // parent of .dropdown-menu is .city-dropdown or .history-dropdown
        const dropdownBlock = menu.parentElement;
        if (!dropdownBlock) return;
        // the checkbox controlling visibility is the previous sibling input.dropdown-toggle-input
        const toggleInput = dropdownBlock.previousElementSibling;
        if (toggleInput && toggleInput.classList && toggleInput.classList.contains('dropdown-toggle-input')) {
          toggleInput.checked = false;
        }
      });
    });

    // Panel close buttons inside the district panels: remove the .show class to hide the panel
    document.querySelectorAll('.panel-close').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const panel = btn.closest('.tokyo-options, .kyoto-options');
        if (!panel) return;
        
        // Reset radio buttons in both album and history sections
        const isHistoryPanel = panel.classList.contains('history-options');
        if (isHistoryPanel) {
          // Reset history radio buttons
          const historyCityNone = document.getElementById('history-city-none');
          if (historyCityNone) historyCityNone.checked = true;
          document.querySelectorAll('input[name="history-district"]').forEach(radio => radio.checked = false);
          document.querySelectorAll('input[name="history-place"]').forEach(radio => radio.checked = false);
          if (historyToggleSpan) historyToggleSpan.textContent = 'Select City';
        } else {
          // Reset album radio buttons
          const cityNone = document.getElementById('city-none');
          if (cityNone) cityNone.checked = true;
          document.querySelectorAll('input[name="district"]').forEach(radio => radio.checked = false);
          document.querySelectorAll('input[name="place"]').forEach(radio => radio.checked = false);
          if (albumToggleSpan) albumToggleSpan.textContent = 'Select City';
        }

        // Hide the panel and sublists
        panel.classList.remove('show');
        panel.querySelectorAll('.sublist').forEach(s => s.classList.remove('show'));
        
        // Hide any galleries, history content and featured area
        hideAllPanels();
        
        // Uncheck the controlling dropdown checkboxes
        if (cityMenu) cityMenu.checked = false;
        if (historyMenu) historyMenu.checked = false;
      });
    });
      // --- Navigation: scroll to the clicked section while keeping all sections in flow ---
      // Clicking a nav link will smoothly scroll the target section into view under the
      // sticky header. Sections are not hidden; they remain in the document and are
      // reachable via normal scrolling.
      const menuLinks = document.querySelectorAll('.menu-link');

      menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          const href = link.getAttribute('href') || '';
          if (href.startsWith('#')) {
            const targetId = href.slice(1);
            if (!targetId) return;
            const target = document.getElementById(targetId);
            if (target) {
              // scrollIntoView will respect section's scroll-margin-top set in CSS
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }
        });
      });

      // If the page loads with a hash, scroll to it but keep all sections visible
      if (location.hash) {
        const id = location.hash.replace('#', '');
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }

      // Start Journey / Learn More button behavior:
      // - Start Your Journey -> scroll to Album section
      // - Learn More -> scroll to History section
      const startBtn = document.querySelector('.hero-buttons .btn-primary');
      const learnBtn = document.querySelector('.hero-buttons .btn-secondary');

      if (startBtn) {
        startBtn.addEventListener('click', (e) => {
          // prevent any default button form behavior
          e.preventDefault();
          const albumSection = document.getElementById('Album');
          if (albumSection) {
            albumSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            // fallback to change hash if element not found
            location.hash = 'Album';
          }
        });
      }

      if (learnBtn) {
        learnBtn.addEventListener('click', (e) => {
          e.preventDefault();
          const historySection = document.getElementById('History');
          if (historySection) {
            historySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            location.hash = 'History';
          }
        });
      }

      // ensure panels hidden on initial load
      hideAllPanels();

      // --- Lightbox for album images ---
      (function setupLightbox(){
        let overlay = null;
        let imgs = [];
        let currentIndex = 0;

        function createOverlay(){
          overlay = document.createElement('div');
          overlay.className = 'lightbox-overlay';

          const closeBtn = document.createElement('button');
          closeBtn.className = 'lightbox-close';
          closeBtn.innerHTML = '✕';
          closeBtn.setAttribute('aria-label','Close');

          const prevBtn = document.createElement('button');
          prevBtn.className = 'lightbox-prev';
          prevBtn.innerHTML = '&#10094;';
          prevBtn.setAttribute('aria-label','Previous');

          const nextBtn = document.createElement('button');
          nextBtn.className = 'lightbox-next';
          nextBtn.innerHTML = '&#10095;';
          nextBtn.setAttribute('aria-label','Next');

          const content = document.createElement('div');
          content.className = 'lightbox-content';
          const imgEl = document.createElement('img');
          content.appendChild(imgEl);

          const caption = document.createElement('div');
          caption.className = 'lightbox-caption';

          overlay.appendChild(closeBtn);
          overlay.appendChild(prevBtn);
          overlay.appendChild(content);
          overlay.appendChild(nextBtn);
          overlay.appendChild(caption);

          document.body.appendChild(overlay);

          // Event listeners
          closeBtn.addEventListener('click', closeLightbox);
          prevBtn.addEventListener('click', (e)=>{ e.stopPropagation(); showPrev(); });
          nextBtn.addEventListener('click', (e)=>{ e.stopPropagation(); showNext(); });

          overlay.addEventListener('click', (e)=>{
            if (e.target === overlay) closeLightbox();
          });

          // keyboard
          window.addEventListener('keydown', onKey);

          return overlay;
        }

        function onKey(e){
          if (!overlay || !overlay.classList.contains('open')) return;
          if (e.key === 'Escape') closeLightbox();
          else if (e.key === 'ArrowLeft') showPrev();
          else if (e.key === 'ArrowRight') showNext();
        }

        function openLightbox(list, startIndex){
          imgs = list;
          currentIndex = startIndex || 0;
          if (!overlay) createOverlay();
          updateLightbox();
          overlay.classList.add('open');
          document.body.style.overflow = 'hidden'; // prevent background scroll
        }

        function closeLightbox(){
          if (!overlay) return;
          overlay.classList.remove('open');
          document.body.style.overflow = '';
        }

        function showPrev(){
          currentIndex = (currentIndex - 1 + imgs.length) % imgs.length;
          updateLightbox();
        }

        function showNext(){
          currentIndex = (currentIndex + 1) % imgs.length;
          updateLightbox();
        }

        function updateLightbox(){
          if (!overlay) return;
          const imgEl = overlay.querySelector('.lightbox-content img');
          const caption = overlay.querySelector('.lightbox-caption');
          const src = imgs[currentIndex].getAttribute('data-full') || imgs[currentIndex].src;
          imgEl.src = src;
          imgEl.alt = imgs[currentIndex].alt || '';
          caption.textContent = imgs[currentIndex].alt || '';
        }

        // Attach click handlers to gallery images
        document.querySelectorAll('.gallery-grid').forEach(grid => {
          const galleryImgs = Array.from(grid.querySelectorAll('.gallery-img'));
          galleryImgs.forEach((el, idx) => {
            el.style.cursor = 'pointer';
            el.addEventListener('click', (e) => {
              // When opening, use the images that belong to this grid
              openLightbox(galleryImgs, idx);
            });
          });
        });
      })();
});
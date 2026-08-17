/* ============================================
   İpek Sıla Kaplanlı — Portfolio JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- CURSOR GLOW ---------- */
  const glow = document.querySelector('.cursor-glow');
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }, { passive: true });
  }

  /* ---------- NAVBAR SCROLL EFFECT ---------- */
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ---------- MOBILE MENU ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.classList.toggle('drawer-open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.classList.remove('drawer-open');
    });
  });

  /* ---------- SMOOTH SCROLL FOR ANCHOR LINKS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const observerNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { threshold: 0.2, rootMargin: '-80px 0px -30% 0px' });

  sections.forEach(s => observerNav.observe(s));

  /* ---------- SCROLL REVEAL ---------- */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  /* ---------- SKILL BAR ANIMATION ---------- */
  const skillItems = document.querySelectorAll('.skill-item');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = entry.target;
        const level = item.dataset.level;
        const fill = item.querySelector('.skill-bar-fill');
        if (fill) {
          setTimeout(() => {
            fill.style.width = level + '%';
          }, 200);
        }
        item.classList.add('animated');
        skillObserver.unobserve(item);
      }
    });
  }, { threshold: 0.3 });

  skillItems.forEach(el => skillObserver.observe(el));

  /* ---------- FILTER TABS ---------- */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all') {
          card.classList.remove('hidden');
        } else {
          const categories = card.dataset.categories.split(',');
          if (categories.includes(filter)) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        }
      });
    });
  });

  /* ---------- CASE STUDY DRAWER ---------- */
  const drawerOverlay = document.querySelector('.drawer-overlay');
  const drawer = document.querySelector('.drawer');
  const drawerBody = document.querySelector('.drawer-body');
  const drawerHeaderTitle = document.querySelector('.drawer-header-title');
  const drawerCloseBtn = document.querySelector('.drawer-close');

  const projectData = {
    travio: {
      title: 'Travio',
      category: 'City Branding / Product Identity & UI/UX',
      year: '2025',
      objective: 'Simplify travel planning by consolidating scattered steps into an intuitive, AI-supported single platform. Travio integrates artificial intelligence to help users make faster decisions, organize group plans, and discover destinations more efficiently, turning inspiration into actionable travel plans.',
      problem: 'The travel planning process becomes complex for users due to the fragmentation of steps such as flights, accommodation, and visa procedures across different platforms. <strong>Especially for first-time international travelers, budgeting and visa processes can appear difficult and costly, which may delay or discourage travel decisions.</strong>',
      solution: 'Travio is an AI-powered travel application that brings the entire planning process together on a single platform, enabling users to shape their travel plans according to their needs and preferences. <strong>The application presents planning steps within a simplified interface, allowing users to make faster, more confident, and more controlled decisions.</strong>',
      audience: [
        'Young travelers and university students',
        'First-time and independent travelers',
        'Groups planning trips together',
        'Digital-native users seeking fast and personalized travel solutions'
      ],
      approach: 'User-centered and decision-focused interface design, AI-supported recommendation and planning system, simple and intuitive visual hierarchy with 3D bird mascot identity and modular UI cards.',
      deliverables: ['Mobile UI System', 'Smart Question System', 'Boarding Passes & Luggage Merchandise', 'Passport Cover Design', 'Outdoor Billboards', 'Website Design'],
      features: ['Real-Time Planning', 'Smart Question System', 'Preference Analysis', 'Personalized Recommendations', 'Community-Based Discovery', 'Collaborative Planning'],
      sections: [
        { type: 'hero', image: 'projects/travio kapak.png' },
        { type: 'text-block', key: 'problem-solution' },
        { type: 'section-heading', label: 'Core Features' },
        { type: 'visual-grid', cols: 4, items: [
          { image: 'projects/travio/Layer 20.png', caption: 'Home Screen' },
          { image: 'projects/travio/Layer 21.png', caption: 'AI Assistant' },
          { image: 'projects/travio/Layer 22.png', caption: 'Plan Management' },
          { image: 'projects/travio/Layer 23.png', caption: 'Discovery' }
        ]},
        { type: 'visual-grid', cols: 3, items: [
          { image: 'projects/travio/Layer 24.png', caption: 'Smart Questions' },
          { image: 'projects/travio/Layer 25.png', caption: 'Preferences' },
          { image: 'projects/travio/Layer 26.png', caption: 'Recommendations' }
        ]},
        { type: 'section-heading', label: 'Merchandise & Print' },
        { type: 'visual-grid', cols: 2, items: [
          { image: 'projects/travio/bavul_2.png', caption: 'Suitcase Design' },
          { image: 'projects/travio/pasaport kılıfı.png', caption: 'Passport Cover' }
        ]},
        { type: 'visual-full', image: 'projects/travio/kurumsal kimlik kitapçığı.png', caption: 'Brand Identity Booklet' },
        { type: 'visual-full', image: 'projects/travio/WEBSİTE.png', caption: 'Website Design' }
      ]
    },
    izmir: {
      title: 'İzmir',
      category: 'City Branding',
      year: '2025',
      objective: 'Reinterpret İzmir\'s cultural heritage through a contemporary and dynamic visual language, creating a cohesive city brand identity that enhances visitor experience and brings local values into everyday design.',
      audience: [
        'Young travelers',
        'City explorers',
        'Local and international visitors',
        'Design-conscious users'
      ],
      approach: 'Flat and minimal illustrations, warm and vibrant Mediterranean-inspired color palette, easily adaptable and scalable graphic elements.',
      deliverables: ['Museum Card', 'Tourist Walking Map', 'Ceramic Mugs', 'Pin Badges', 'T-shirts', 'Merchandise Bags', 'Cartoon Illustrations'],
      sections: [
        { type: 'hero', image: 'projects/izmir kapak.png' },
        { type: 'visual-grid', cols: 2, items: [
          { image: 'projects/izmir/müze kartları.png', caption: 'Museum Cards' },
          { image: 'projects/izmir/harita.png', caption: 'Tourist Walking Map' }
        ]},
        { type: 'section-heading', label: 'Illustrations' },
        { type: 'visual-grid', cols: 3, items: [
          { image: 'projects/izmir/Asset 1@4x.png', caption: 'İzmir Illustration' },
          { image: 'projects/izmir/Asset 2@4x.png', caption: 'İzmir Illustration' },
          { image: 'projects/izmir/Asset 3@4x.png', caption: 'İzmir Illustration' }
        ]},
        { type: 'visual-grid', cols: 2, items: [
          { image: 'projects/izmir/Asset 4@4x.png', caption: 'İzmir Illustration' },
          { image: 'projects/izmir/Asset 5@4x.png', caption: 'İzmir Illustration' }
        ]}
      ]
    },
    beypazari: {
      title: 'Beypazarı',
      category: 'City Branding, Editorial & Web',
      year: '2025',
      objective: 'Reinterpret Beypazarı\'s cultural heritage through contemporary visual communication and storytelling. By combining documentary media, promotional products and digital platforms, the project creates a cohesive identity that increases cultural visibility and connects local values with modern audiences.',
      audience: [
        'Cultural and heritage-focused visitors',
        'Local and international tourists',
        'Young digital audiences',
        'Design-conscious viewers and travelers'
      ],
      approach: 'Storytelling-driven visual communication, documentary-based narrative structure, integration of digital and physical outputs, contemporary and accessible visual language.',
      deliverables: ['Website Design', 'Social Media Layouts', 'Metro Billboards', 'Stickers', 'Bags', 'Magnets'],
      sections: [
        { type: 'hero', image: 'projects/beypazarı kapak.png' },
        { type: 'visual-full', image: 'projects/beypazarı/insta mockup.png', caption: 'Social Media Design' },
        { type: 'visual-grid', cols: 2, items: [
          { image: 'projects/beypazarı/insta phone.png', caption: 'Instagram Post' },
          { image: 'projects/beypazarı/insta story.png', caption: 'Instagram Story' }
        ]},
        { type: 'section-heading', label: 'Merchandise' },
        { type: 'visual-grid', cols: 3, items: [
          { image: 'projects/beypazarı/eşantiyon@4x.png', caption: 'Souvenirs' },
          { image: 'projects/beypazarı/çanta.png', caption: 'Bag' },
          { image: 'projects/beypazarı/magnet.png', caption: 'Magnet' }
        ]}
      ]
    },
    matito: {
      title: 'Matito',
      category: 'Packaging & Character Branding',
      year: '2025',
      objective: 'Build a playful and trustworthy jewelry brand identity that reflects creativity, imagination, and emotional connection. By using character-based visuals and soft design elements, the brand seeks to create a warm and memorable experience for children.',
      audience: [
        'Children and young users',
        'Parents and gift buyers',
        'Design-conscious families',
        'Lifestyle and kids-focused retail audiences'
      ],
      approach: 'Character-driven brand identity, soft and playful visual language, pastel color palette and organic shapes, emotion-focused storytelling.',
      deliverables: ['Seed-Paper Thank You Cards', 'Custom Jewelry Boxes', 'First Jewelry Certificates', 'Sticker Designs', 'Pastel Bags', 'Business Cards', 'Social Media Design'],
      sections: [
        { type: 'hero', image: 'projects/matito kapak.png' },
        { type: 'visual-grid', cols: 2, items: [
          { image: 'projects/matito/ürün kutuları_1.png', caption: 'Custom Jewelry Boxes' },
          { image: 'projects/matito/stickers.png', caption: 'Sticker Designs' }
        ]},
        { type: 'visual-grid', cols: 3, items: [
          { image: 'projects/matito/tohum kartı.png', caption: 'Seed-Paper Thank You Card' },
          { image: 'projects/matito/kartvizit.png', caption: 'Business Cards' },
          { image: 'projects/matito/çanta.png', caption: 'Pastel Bags' }
        ]},
        { type: 'visual-full', image: 'projects/matito/pelur + sticker_1.png', caption: 'Tissue Paper & Sticker' },
        { type: 'visual-full', image: 'projects/matito/ürün sertfikası_MOCKUP.png', caption: 'Product Certificate' }
      ]
    },
    akbank: {
      title: 'Akbank — Şehrin İyi Hali',
      category: 'Social Media & Brand Campaign',
      year: '2025',
      objective: 'Visualize kindness across the city and transform everyday spaces into moments of positive impact. By encouraging young people to take small but meaningful actions, Akbank becomes a catalyst for social awareness, empathy, and collective change.',
      audience: [
        'University students and young adults',
        'Socially aware and community-driven individuals',
        'Urban residents seeking meaningful social engagement',
        'Young people who want to make a visible impact in their city'
      ],
      approach: 'Bold and recognizable Akbank visual language, red as a symbol of visibility, action, and impact, urban storytelling through outdoor and digital media.',
      deliverables: ['OOH Billboards', 'City Key Visuals', 'Multi-Slide Social Media Posts and Stories', 'Outdoor Installations'],
      sections: [
        { type: 'hero', image: 'projects/akbank_kapak.png' },
        { type: 'visual-grid', cols: 2, items: [
          { image: 'projects/akbank/Genç Kristal_Sunum_2.png', caption: 'Campaign Presentation' },
          { image: 'projects/akbank/Genç Kristal_Sunum_4.png', caption: 'Campaign Strategy' }
        ]},
        { type: 'visual-full', image: 'projects/akbank/Genç Kristal_Sunum_5.png', caption: 'Campaign Details' },
        { type: 'section-heading', label: 'Guerilla Marketing' },
        { type: 'visual-grid', cols: 3, items: [
          { image: 'projects/akbank/gerilla_1.1.png', caption: 'Street Installation' },
          { image: 'projects/akbank/gerilla_1.2.png', caption: 'Urban Activation' },
          { image: 'projects/akbank/gerilla_1.3.png', caption: 'Public Space' }
        ]},
        { type: 'visual-grid', cols: 2, items: [
          { image: 'projects/akbank/sosual medya.png', caption: 'Social Media Design' },
          { image: 'projects/akbank/sticker paketi.png', caption: 'Sticker Pack' }
        ]}
      ]
    },
    petty: {
      title: "Pett'y",
      category: 'Editorial Design',
      year: '2024',
      objective: "Design a visually engaging editorial magazine that blends playful illustration with refined typography. Pett'y brings together cat-inspired storytelling and contemporary editorial layout to create a distinctive reading experience.",
      audience: [
        'Design and illustration enthusiasts',
        'Cat lovers and pet culture followers',
        'Editorial design professionals',
        'Young creative audiences'
      ],
      approach: 'Illustrated cover art with hand-drawn character design, balanced typographic spreads, playful yet editorial tone, warm and inviting color palette.',
      deliverables: ['Magazine Cover Design', 'Typography Spreads', 'Illustrated Cover Art', 'Layout System'],
      sections: [
        { type: 'hero', image: 'projects/petty/petty dergi mockup.jpg' },
        { type: 'visual-grid', cols: 2, items: [
          { image: 'projects/petty/dergi_1.png', caption: 'Magazine Layout' },
          { image: 'projects/petty/dergi_2.png', caption: 'Typography Spread' }
        ]}
      ]
    },
    carrefour: {
      title: 'Carrefour',
      category: 'Packaging Design',
      year: '2024',
      objective: 'Create a sustainable and contemporary packaging design for Carrefour Osmancık Pirinç that reflects both product quality and environmental responsibility. The design aims to stand out on shelf while communicating trust and authenticity.',
      audience: [
        'Everyday grocery shoppers',
        'Health-conscious consumers',
        'Sustainability-minded buyers',
        'Families and home cooks'
      ],
      approach: 'Clean and modern visual language, sustainable packaging considerations, warm earthy tones reflecting the natural product, clear hierarchy for product information.',
      deliverables: ['Product Packaging', 'Label Design', 'Shelf-Ready Visuals', 'Brand-Aligned Graphics'],
      sections: [
        { type: 'hero', image: 'projects/carrefour kapak.png' }
      ]
    },
    meteksan: {
      title: 'Meteksan',
      category: 'Print Design',
      year: '2024',
      objective: 'Design a series of institutional print materials — academic agendas, desktop planners, and calendars — for Meteksan that balance professionalism with visual appeal. The designs serve both functional and branding purposes within academic and corporate settings.',
      audience: [
        'University students and academics',
        'Corporate professionals',
        'Institutional partners',
        'Administrative staff'
      ],
      approach: 'Clean grid-based layouts, institutional color palette with subtle branding accents, functional design prioritizing readability and daily usability, print-ready production files.',
      deliverables: ['Academic Agendas', 'Desktop Planners', 'Calendar Designs', 'Print-Ready Production Files'],
      sections: [
        { type: 'hero', image: 'projects/meteksan/meteksan_1.png' },
        { type: 'visual-grid', cols: 2, items: [
          { image: 'projects/meteksan/meteksan_2.png', caption: 'Academic Agenda' },
          { image: 'projects/meteksan/meteksan_3.png', caption: 'Desktop Planner' }
        ]}
      ]
    }
  };

  function openDrawer(projectKey) {
    const data = projectData[projectKey];
    if (!data) return;

    drawerHeaderTitle.textContent = data.title;
    let html = '';

    // --- HERO BANNER ---
    const heroSection = data.sections?.find(s => s.type === 'hero');
    if (heroSection) {
      if (heroSection.image) {
        html += `<div class="drawer-hero"><img src="${heroSection.image}" alt="${data.title}" class="drawer-hero-img"></div>`;
      } else {
        html += `<div class="drawer-hero"><div class="drawer-hero-placeholder">${heroSection.placeholder || ''}</div></div>`;
      }
    }

    // --- TITLE BLOCK ---
    html += `<div class="drawer-content">`;
    html += `
      <div class="drawer-title-block">
        <span class="drawer-category">${data.category}</span>
        <h3>${data.title}</h3>
        <div class="drawer-tags">
          <span class="drawer-tag">${data.year}</span>
          ${data.category.split(/[,&/]/).map(c => `<span class="drawer-tag">${c.trim()}</span>`).join('')}
        </div>
      </div>
    `;

    // --- OBJECTIVE ---
    html += `
      <div class="drawer-section">
        <span class="drawer-section-label">Project Objective</span>
        <p>${data.objective}</p>
      </div>
    `;

    // --- RENDER VISUAL SECTIONS ---
    if (data.sections) {
      data.sections.forEach(section => {
        if (section.type === 'hero') return; // already rendered

        if (section.type === 'text-block' && section.key === 'problem-solution') {
          html += `
            <div class="drawer-section">
              <span class="drawer-section-label">Problem Definition & Solution</span>
              <p>${data.problem || ''}</p>
              <br>
              <p>${data.solution || ''}</p>
            </div>
          `;
        }

        if (section.type === 'section-heading') {
          html += `<div class="drawer-section"><span class="drawer-section-label">${section.label}</span></div>`;
        }

        if (section.type === 'visual-full') {
          html += `<div class="drawer-visual-full">`;
          if (section.image) {
            html += `<img src="${section.image}" alt="${section.caption || ''}" loading="lazy">`;
          } else {
            html += `<div class="drawer-img-placeholder tall">${section.placeholder || ''}</div>`;
          }
          html += `</div>`;
          if (section.caption) {
            html += `<p class="drawer-visual-caption" style="margin-top:-36px;margin-bottom:48px;">${section.caption}</p>`;
          }
        }

        if (section.type === 'visual-grid') {
          const colClass = section.cols === 4 ? 'cols-4' : section.cols === 3 ? 'cols-3' : 'cols-2';
          html += `<div class="drawer-visual-grid ${colClass}">`;
          section.items.forEach(item => {
            html += `<div class="drawer-visual-item">`;
            if (item.image) {
              html += `<img src="${item.image}" alt="${item.caption || ''}" loading="lazy">`;
            } else {
              const isPhone = section.cols >= 3;
              html += `<div class="drawer-img-placeholder${isPhone ? ' phone' : ''}">${item.placeholder || ''}</div>`;
            }
            if (item.caption) {
              html += `<span class="drawer-visual-caption">${item.caption}</span>`;
            }
            html += `</div>`;
          });
          html += `</div>`;
        }
      });
    }

    // --- TARGET AUDIENCE ---
    html += `
      <hr class="drawer-divider">
      <div class="drawer-section">
        <span class="drawer-section-label">Target Audience</span>
        <ul>
          ${data.audience.map(a => `<li>${a}</li>`).join('')}
        </ul>
      </div>
    `;

    // --- DESIGN APPROACH ---
    if (data.approach) {
      html += `
        <div class="drawer-section">
          <span class="drawer-section-label">Design Approach</span>
          <p>${data.approach}</p>
        </div>
      `;
    }

    // --- DELIVERABLES ---
    html += `
      <div class="drawer-section">
        <span class="drawer-section-label">Deliverables</span>
        <ul>
          ${data.deliverables.map(d => `<li>${d}</li>`).join('')}
        </ul>
      </div>
    `;

    html += `</div>`; // close .drawer-content

    drawerBody.innerHTML = html;
    drawerBody.scrollTop = 0;

    drawerOverlay.classList.add('active');
    drawer.classList.add('active');
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    drawerOverlay.classList.remove('active');
    drawer.classList.remove('active');
    document.body.classList.remove('drawer-open');
  }

  document.querySelectorAll('[data-open-drawer]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openDrawer(trigger.dataset.openDrawer);
    });
  });

  drawerOverlay.addEventListener('click', closeDrawer);
  drawerCloseBtn.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  /* ---------- SOCIAL MEDIA CAROUSEL ---------- */
  const carousel = document.querySelector('.social-carousel');
  if (carousel) {
    const track = carousel.querySelector('.social-carousel-track');
    const slides = carousel.querySelectorAll('.social-slide');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const dotsContainer = carousel.querySelector('.carousel-dots');
    let current = 0;

    // Create dots
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Slide ' + (i + 1));
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });
    const dots = dotsContainer.querySelectorAll('.carousel-dot');

    function goTo(index) {
      current = Math.max(0, Math.min(index, slides.length - 1));
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    // Touch/swipe support
    let startX = 0, diffX = 0, dragging = false;
    track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      dragging = true;
    }, { passive: true });
    track.addEventListener('touchmove', (e) => {
      if (!dragging) return;
      diffX = e.touches[0].clientX - startX;
    }, { passive: true });
    track.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      if (Math.abs(diffX) > 50) {
        goTo(current + (diffX < 0 ? 1 : -1));
      }
      diffX = 0;
    });

    // Mouse drag support
    track.addEventListener('mousedown', (e) => {
      startX = e.clientX;
      dragging = true;
      track.style.cursor = 'grabbing';
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      diffX = e.clientX - startX;
    });
    window.addEventListener('mouseup', () => {
      if (!dragging) return;
      dragging = false;
      track.style.cursor = 'grab';
      if (Math.abs(diffX) > 50) {
        goTo(current + (diffX < 0 ? 1 : -1));
      }
      diffX = 0;
    });
  }

  /* ---------- COPYRIGHT YEAR ---------- */
  const yearEl = document.querySelector('.footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});

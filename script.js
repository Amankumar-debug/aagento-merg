

function initWtaAnimation() {
  // Kill any existing ScrollTrigger for this section first
  ScrollTrigger.getAll()
    .filter(t => t.vars.trigger === "#wta-section")
    .forEach(t => t.kill());

  const wtaImgTallEl = document.querySelector(".wta-img-tall");
  const wcOutputEl = document.querySelector("#wc-output");

  if (!wtaImgTallEl || !wcOutputEl) return;

  // Reset any inline styles GSAP may have set previously
  gsap.set("#wc-output", { clearProps: "all" });
  gsap.set(".wta-img-tall", { clearProps: "all" });
  gsap.set(".run-button-wrapper", { clearProps: "all" });
  gsap.set("#wc-compositor, #wc-color, #wc-model, #wc-survey", { clearProps: "all" });
  gsap.set("#wta-from, #wta-to, #wta-knob, #wta-toggle", { clearProps: "all" });

  // Measure FRESH every time this function runs
  const startLeft = wcOutputEl.offsetLeft;
  const targetLeft = startLeft * 0.70;
  const growBy = startLeft - targetLeft;

  // void wcOutputEl.offsetWidth; // force reflow

  // const isMobile = window.innerWidth <= 600;
  // const canvas = document.querySelector("#wta-canvas");
  // const canvasRect = canvas ? canvas.getBoundingClientRect() : { left: 0, width: window.innerWidth };
  // const promptRect = document.querySelector("#wc-prompt")?.getBoundingClientRect();
  // const promptRight = promptRect ? (promptRect.right - canvasRect.left) : canvasRect.width * 0.44;
  // const gap = isMobile ? 8 : 14;
  // const targetLeft = promptRight + gap;
  // const targetWidth = canvasRect.width - targetLeft - (canvasRect.width * 0.04);
  // const targetHeight = wtaImgTallEl.offsetHeight * (isMobile ? 1.5 : 1.8);




  gsap.timeline({
    scrollTrigger: {
      trigger: "#wta-section",
      start: "top -5%",
      end: "+=200%",
      scrub: 3,
      pin: true,
      // markers:true,
    }
  })
    .to("#wc-output", {
      left: targetLeft,
      width: wcOutputEl.offsetWidth + growBy,
      height: wtaImgTallEl.offsetHeight * 1.8,
      x: "-7vw",
      duration: 3
    }, 3)

    .to(".wta-img-tall", {
      height: wtaImgTallEl.offsetHeight * 1.8,
      duration: 3,
    }, 3)

    .from("#wc-output, #wc-prompt", {
      y: "13.8vw",
      duration: 3,
    }, 0)

    .from("#wc-model, #wc-compositor", {
      y: "4.2vw",
      duration: 3,
    }, 0)

    .from("#wc-color, #wc-survey", {
      y: "3vw",
      duration: 3,
    }, .5)

    .from(".run-button-wrapper", {
      opacity: 0,
      duration: 3,
    }, 3)

    .to(".run-button-wrapper", {
      x: "7vw",
      duration: 1
    }, 0)

    .to("#wc-compositor, #wc-color, #wc-model, #wc-survey", {
      opacity: 0,
      duration: 1,
    }, 3)

    .to("#wta-from", {
      opacity: 0.5,
      duration: .5,
    }, 3)

    .from("#wta-to", {
      opacity: 0.5,
      duration: .5,
    }, 3)

    .to("#wta-knob", {
      left: "46%",
      duration: 1,
    }, 3)

    .to("#wta-toggle", {
      backgroundColor: "#325ff4",
      duration: .5,
    }, 3)

    .to("#wc-prompt", {
      x: "7vw",
      duration: 3,
    }, 3);

  ScrollTrigger.refresh();

}


let aiLoaderTimer = null;

function formatLoaderTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
}

function updateAiLoaderTime() {
  const timeEl = document.getElementById('ai-loader-time');
  if (!timeEl) return;
  timeEl.textContent = `Current time: ${formatLoaderTime(new Date())}`;
}

function startAiLoaderClock() {
  updateAiLoaderTime();
  aiLoaderTimer = setInterval(updateAiLoaderTime, 1000);
}

function stopAiLoaderClock() {
  if (aiLoaderTimer !== null) {
    clearInterval(aiLoaderTimer);
    aiLoaderTimer = null;
  }
}

let aiLoaderStart = null;

function updateAiLoaderProgress(progress) {
  const fill = document.getElementById('ai-loader-bar-fill');
  const percent = document.getElementById('ai-loader-percent');
  if (fill) fill.style.width = `${progress}%`;
  if (percent) percent.textContent = `${Math.floor(progress)}%`;
}

function hideAiLoader() {
  const loader = document.getElementById('ai-loader');
  if (!loader) return;
  if (loader._vantaEffect && typeof loader._vantaEffect.destroy === 'function') {
    loader._vantaEffect.destroy();
    loader._vantaEffect = null;
  }
  updateAiLoaderProgress(100);
  loader.classList.add('ai-loader-hidden');
  document.body.classList.remove('ai-loading');
  stopAiLoaderClock();
  setTimeout(() => {
    if (loader.parentNode) loader.parentNode.removeChild(loader);
  }, 500);
}

document.addEventListener('DOMContentLoaded', () => {
  aiLoaderStart = Date.now();
  startAiLoaderClock();
  startAiLoaderProgress(2000);
  setTimeout(hideAiLoader, 2000);
});

window.addEventListener("load", () => {
  try {
    ScrollTrigger.refresh();
    initWtaAnimation();
  } catch (error) {
    console.warn('AI loader safe hide after script error:', error);
  }

  const minDuration = 2000;
  const elapsed = Date.now() - (aiLoaderStart || 0);
  if (elapsed >= minDuration) {
    hideAiLoader();
  } else {
    setTimeout(hideAiLoader, minDuration - elapsed);
  }
});

const terminal = document.getElementById("ai-loader-terminal");

const aiLogs = [
  "Loading bridge design intelligence...",
  "Connecting CAD automation engine...",
  "Analyzing structural design patterns...",
  "Loading parametric bridge templates...",
  // "Optimizing span configurations...",
  // "Validating engineering constraints...",
  // "Activating AI Design Copilot...",
  // "Generating intelligent workspace...",
  // "Loading digital bridge twin...",
  // "Preparing infrastructure design suite...",
  "Welcome to Aagento."
];

let logIndex = 0;

function addTerminalLine(text) {
  const line = document.createElement("div");

  line.className = "terminal-line";

  line.innerHTML = `
    <span class="prompt">▸</span>
    <span class="message">${text}</span>
  `;

  terminal.appendChild(line);

  terminal.scrollTop = terminal.scrollHeight;
}

const logInterval = setInterval(() => {
  if (logIndex >= aiLogs.length) {
    clearInterval(logInterval);
    return;
  }

  addTerminalLine(aiLogs[logIndex]);
  logIndex++;

}, 700);

function startAiLoaderProgress(durationMs) {
  const start = Date.now();
  const step = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(100, (elapsed / durationMs) * 100);
    updateAiLoaderProgress(progress);
    if (progress < 100) {
      requestAnimationFrame(step);
    }
  };
  step();
}

// Re-run animation on resize with debounce
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    initWtaAnimation();
    ScrollTrigger.refresh();
  }, 500); // waits 300ms after resize stops
});

/* ══════════════════════════════════════════════
   CUSTOM VIDEO PLAYER — Showcase Section
══════════════════════════════════════════════ */
(function () {
  const video = document.getElementById('showcaseVideo');
  if (!video) return;

  const centerPlay = document.getElementById('videoCenterPlay');
  const centerPlayBtn = document.getElementById('videoCenterPlayBtn');

  function togglePlay() {
    if (video.paused) { video.play(); } else { video.pause(); }
  }

  video.addEventListener('play', () => {
    if (centerPlay) centerPlay.classList.add('hidden');
  });
  video.addEventListener('pause', () => {
    if (centerPlay) centerPlay.classList.remove('hidden');
  });

  video.addEventListener('click', togglePlay);

  if (centerPlayBtn) {
    centerPlayBtn.addEventListener('click', () => {
      centerPlayBtn.classList.remove('flash');
      void centerPlayBtn.offsetWidth;
      centerPlayBtn.classList.add('flash');
      togglePlay();
    });
  }

  document.addEventListener('keydown', e => {
    const section = document.getElementById('videoShowcase');
    if (!section) return;
    const r = section.getBoundingClientRect();
    if (r.top > window.innerHeight || r.bottom < 0) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  });

})();


















document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!hamburger || !mobileMenu) return;

  function toggleMenu() {
    const isOpen = hamburger.classList.toggle('is-open');
    mobileMenu.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  }

  function closeMenu() {
    hamburger.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', toggleMenu);

  // Close drawer when a link is tapped
  mobileMenu.querySelectorAll('.mobile-nav-link, .mobile-cta').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close when clicking outside the menu/hamburger
  document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });
});

/* ── Node thread connections ────────────────────────────────────────────────
   All drawing is inside the SVG overlay — zero impact on card layout/size.
   Each entry: [fromCardId, 'right'|'left', toCardId, 'right'|'left']
   ────────────────────────────────────────────────────────────────────────── */
const NODE_CONNECTIONS = [
  ['card-text-1', 'right', 'card-flux-1', 'left'],
  ['card-text-1', 'right', 'card-flux', 'left'],
];

function getEdgePoint(cardId, side, svgElem, offsetFraction = 0.5) {
  const card = document.getElementById(cardId);
  if (!card || !svgElem) return null;
  const svgR = svgElem.getBoundingClientRect();
  const cardR = card.getBoundingClientRect();

  if (side === 'bottom') {
    return {
      x: cardR.left + cardR.width * offsetFraction - svgR.left,
      y: cardR.bottom - svgR.top
    };
  } else if (side === 'top') {
    return {
      x: cardR.left + cardR.width * offsetFraction - svgR.left,
      y: cardR.top - svgR.top
    };
  }

  return {
    x: (side === 'right' ? cardR.right : cardR.left) - svgR.left,
    y: cardR.top + cardR.height * offsetFraction - svgR.top,
  };
}

function drawLine(p1, p2, svg, NS, fromSide = 'right', toSide = 'left', options = {}) {
  if (!p1 || !p2) return;
  const curveStrength = options.curveStrength ?? 0.38; // Optimized default strength for smoother S-curves
  const minCurveWidth = options.minCurveWidth ?? 25;   // Prevents overshooting/pinching on short-range connections
  
  let d = '';
  
  // If flowing vertically (top/bottom)
  if (fromSide === 'bottom' || fromSide === 'top' || toSide === 'bottom' || toSide === 'top') {
    const dy = Math.max(Math.abs(p2.y - p1.y) * curveStrength, minCurveWidth);
    let cp1y = p1.y + dy;
    let cp2y = p2.y - dy;
    
    if (fromSide === 'top') cp1y = p1.y - dy;
    if (toSide === 'bottom') cp2y = p2.y + dy;
    
    d = `M ${p1.x} ${p1.y} C ${p1.x} ${cp1y}, ${p2.x} ${cp2y}, ${p2.x} ${p2.y}`;
  } else {
    // Standard horizontal flow
    const dx = Math.max(Math.abs(p2.x - p1.x) * curveStrength, minCurveWidth);
    let cp1x = p1.x + dx;
    let cp2x = p2.x - dx;

    if (fromSide === 'left') cp1x = p1.x - dx;
    if (toSide === 'right') cp2x = p2.x + dx;

    d = `M ${p1.x} ${p1.y} C ${cp1x} ${p1.y}, ${cp2x} ${p2.y}, ${p2.x} ${p2.y}`;
  }

  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', '#aaaaaa');
  path.setAttribute('stroke-width', '1.5');
  path.setAttribute('stroke-dasharray', '5 4');
  path.setAttribute('stroke-dashoffset', '0');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('opacity', '0.85');
  path.classList.add('node-thread');
  svg.appendChild(path);

  if (!options.skipStartDot) {
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('cx', p1.x);
    dot.setAttribute('cy', p1.y);
    dot.setAttribute('r', '3');
    dot.setAttribute('fill', '#ffffff');
    dot.setAttribute('stroke', '#999999');
    dot.setAttribute('stroke-width', '1.5');
    svg.appendChild(dot);
  }

  if (!options.skipEndDot) {
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('cx', p2.x);
    dot.setAttribute('cy', p2.y);
    dot.setAttribute('r', '3');
    dot.setAttribute('fill', '#ffffff');
    dot.setAttribute('stroke', '#999999');
    dot.setAttribute('stroke-width', '1.5');
    svg.appendChild(dot);
  }
}

function drawNodeConnections() {
  const NS = 'http://www.w3.org/2000/svg';

  // First scene
  const svg1 = document.getElementById('node-svg');
  if (svg1) {
    svg1.innerHTML = '';
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    if (isMobile) {
      // Mobile Layout: Staggered Grid (Vertical Flow)
      // Custom merge: Survey Data & Prompt -> Duplicated Text Box
      const pRodin = getEdgePoint('card-rodin', 'bottom', svg1);
      const pColor = getEdgePoint('card-color', 'bottom', svg1);
      const pText1Top = getEdgePoint('card-text-1', 'top', svg1);

      if (pRodin && pColor && pText1Top) {
        drawLine(pRodin, pText1Top, svg1, NS, 'bottom', 'top', { curveStrength: 0.2 });
        drawLine(pColor, pText1Top, svg1, NS, 'bottom', 'top', { curveStrength: 0.2 });
      }

      // From Text Box -> 2D & 3D Gen
      const pText1Bottom = getEdgePoint('card-text-1', 'bottom', svg1);
      const p3d = getEdgePoint('card-flux-1', 'top', svg1);
      const p2d = getEdgePoint('card-flux', 'top', svg1);
      
      if (pText1Bottom && p3d && p2d) {
        drawLine(pText1Bottom, p3d, svg1, NS, 'bottom', 'top', { curveStrength: 0.2 });
        drawLine(pText1Bottom, p2d, svg1, NS, 'bottom', 'top', { curveStrength: 0.2 });
      }

      // From 2D & 3D Gen -> Export Icons container
      const p3dBottom = getEdgePoint('card-flux-1', 'bottom', svg1);
      const p2dBottom = getEdgePoint('card-flux', 'bottom', svg1);
      
      const pDxf = getEdgePoint('export-icon-dxf', 'top', svg1);
      const pIfc = getEdgePoint('export-icon-ifc', 'top', svg1);
      const pPdf = getEdgePoint('export-icon-pdf', 'top', svg1);

      if (p3dBottom && p2dBottom && pDxf && pIfc && pPdf) {
        // Create a junction point above the middle icon (Ifc)
        const junctionX = pIfc.x;
        const minY = Math.max(p3dBottom.y, p2dBottom.y);
        const junctionY = minY + (pIfc.y - minY) * 0.4;
        const pJunction = { x: junctionX, y: junctionY };

        pDxf.y += 5;
        pIfc.y += 5;
        pPdf.y += 5;

        // Draw lines from cards to junction
        drawLine(p3dBottom, pJunction, svg1, NS, 'bottom', 'top', { curveStrength: 0.2 });
        drawLine(p2dBottom, pJunction, svg1, NS, 'bottom', 'top', { skipEndDot: true, curveStrength: 0.2 });

        // Draw lines from junction to icons
        drawLine(pJunction, pDxf, svg1, NS, 'bottom', 'top', { skipStartDot: true, curveStrength: 0.2 });
        drawLine(pJunction, pIfc, svg1, NS, 'bottom', 'top', { skipStartDot: true, curveStrength: 0.2 });
        drawLine(pJunction, pPdf, svg1, NS, 'bottom', 'top', { skipStartDot: true, curveStrength: 0.2 });
      }

    } else {
      // Desktop Layout: Horizontal Flow
      // Custom merge: Survey Data & Prompt -> Duplicated Text Box (card-text-1)
      const pRodin = getEdgePoint('card-rodin', 'right', svg1);
      const pColor = getEdgePoint('card-color', 'right', svg1);
      const pText1Left = getEdgePoint('card-text-1', 'left', svg1);

      if (pRodin && pColor && pText1Left) {
        drawLine(pRodin, pText1Left, svg1, NS, 'right', 'left');
        drawLine(pColor, pText1Left, svg1, NS, 'right', 'left');
      }

      // Standard connections for the rest
      NODE_CONNECTIONS.forEach(([fromId, fromSide, toId, toSide]) => {
        const p1 = getEdgePoint(fromId, fromSide, svg1);
        const p2 = getEdgePoint(toId, toSide, svg1);
        drawLine(p1, p2, svg1, NS, fromSide, toSide);
      });

      // Direct connections: 2D & 3D Gen -> Export Icons (DXF, IFC, PDF)
      const p3d = getEdgePoint('card-flux-1', 'right', svg1);
      const p2d = getEdgePoint('card-flux', 'right', svg1);
      const pDxf = getEdgePoint('export-icon-dxf', 'left', svg1);
      const pIfc = getEdgePoint('export-icon-ifc', 'left', svg1);
      const pPdf = getEdgePoint('export-icon-pdf', 'left', svg1);

      if (p3d && p2d && pDxf && pIfc && pPdf) {
        const junctionX = p3d.x + (pDxf.x - p3d.x) * 0.42;
        const junctionY = (p3d.y + p2d.y) / 2;
        const pJunction = { x: junctionX, y: junctionY };

        pDxf.x += 14;
        pIfc.x += 14;
        pPdf.x += 14;

        drawLine(p3d, pJunction, svg1, NS, 'right', 'left', { curveStrength: 0.38, minCurveWidth: 25 });
        drawLine(p2d, pJunction, svg1, NS, 'right', 'left', { skipEndDot: true, curveStrength: 0.38, minCurveWidth: 25 });

        drawLine(pJunction, pDxf, svg1, NS, 'right', 'left', { skipStartDot: true, curveStrength: 0.38, minCurveWidth: 25 });
        drawLine(pJunction, pIfc, svg1, NS, 'right', 'left', { skipStartDot: true, curveStrength: 0.38, minCurveWidth: 25 });
        drawLine(pJunction, pPdf, svg1, NS, 'right', 'left', { skipStartDot: true, curveStrength: 0.38, minCurveWidth: 25 });
      }
    }
  }

  // Second scene (Why Aagento)
  const svg2 = document.getElementById('node-svg-2');
  if (svg2) {
    svg2.innerHTML = '';
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const whyConnections = isMobile
      ? [
        ['why-card-stable', 'left', 'why-card-text', 'left'],
        ['why-card-stable', 'left', 'why-card-flux', 'left']
      ]
      : [
        ['why-card-stable', 'right', 'why-card-text', 'left'],
        ['why-card-stable', 'right', 'why-card-flux', 'left']
      ];

    whyConnections.forEach(([fromId, fromSide, toId, toSide]) => {
      const p1 = getEdgePoint(fromId, fromSide, svg2);
      const p2 = getEdgePoint(toId, toSide, svg2);
      drawLine(p1, p2, svg2, NS, fromSide, toSide, {
        curveStrength: 0.28,
        minCurveWidth: 28
      });
    });
  }
}

// Draw once layout is painted, redraw on resize
window.addEventListener('load', drawNodeConnections);
window.addEventListener('resize', drawNodeConnections);

/* ── Hero Parallax Mouse Effect ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  const heroBg = document.getElementById('hero-bg');

  if (hero && heroBg) {
    hero.addEventListener('mousemove', (e) => {
      // Calculate mouse position relative to the center of the viewport
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      // Move background slightly in the opposite direction
      // Max displacement is 1.5% of viewport width/height
      const moveX = (x - 0.5) * 2;
      const moveY = (y - 0.5) * 2;

      heroBg.style.transform = `translate(${-moveX}%, ${-moveY}%)`;
    });

    // Reset when mouse leaves
    hero.addEventListener('mouseleave', () => {
      heroBg.style.transform = `translate(0, 0)`;
    });
  }
});

/* ─────────────────────────────────────────────────────────────────────────── */

// const canvas = document.getElementById("canvas");
// const context = canvas.getContext("2d");


// canvas.width = window.innerWidth;
// canvas.height = window.innerHeight;

// const frameCount = 200; // number of images

// const currentFrame = index => 
//   `assets/ezgif-89ca856d59fc8554-png-split/ezgif-frame-${index.toString().padStart(3, '0')}.png`;

// const images = [];
// let currentImage = 0;

// // preload images
// for (let i = 1; i <= frameCount; i++) {
//   const img = new Image();
//   img.src = currentFrame(i);
//   images.push(img);
// }

// // draw first frame
// images[0].onload = () => {
//   context.drawImage(images[0], 0, 0, canvas.width, canvas.height);
// };

// // scroll animation
// window.addEventListener("scroll", () => {
//   const scrollTop = window.scrollY;
//   const maxScroll = document.body.scrollHeight - window.innerHeight;

//   const scrollFraction = scrollTop / maxScroll;
//   const frameIndex = Math.min(
//     frameCount - 1,
//     Math.floor(scrollFraction * frameCount)
//   );

//   if (frameIndex !== currentImage) {
//     currentImage = frameIndex;
//     context.clearRect(0, 0, canvas.width, canvas.height);
//     context.drawImage(images[frameIndex], 0, 0, canvas.width, canvas.height);
//   }
// });

const canvas = document.getElementById("canvas");
if (canvas) {
  const context = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawFrame(currentImage);
  }

  window.addEventListener("resize", resizeCanvas);

  const frameCount = 200;

  const currentFrame = index =>
    `assets/ezgif-89ca856d59fc8554-png-split/ezgif-frame-${index.toString().padStart(3, '0')}.png`;

  const images = [];
  let currentImage = 0;

  for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    images.push(img);
  }

  function drawFrame(index) {
    const img = images[index];
    if (!img || !img.complete) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
  }

  images[0].onload = () => {
    resizeCanvas();
  };

  function updateOnScroll() {
    const section = document.querySelector(".scroll-section");
    if (!section) return; // Add check just in case
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const scrollY = window.scrollY;

    const start = sectionTop;
    const end = sectionTop + sectionHeight - window.innerHeight;

    let progress = (scrollY - start) / (end - start);
    progress = Math.max(0, Math.min(1, progress));

    const frameIndex = Math.floor(progress * (frameCount - 1));

    if (frameIndex !== currentImage) {
      currentImage = frameIndex;
      requestAnimationFrame(() => drawFrame(frameIndex));
    }
  }

  window.addEventListener("scroll", updateOnScroll);
}




// const img = document.getElementById("mainImage");
// const tools = document.querySelectorAll(".tool");

// const defaultImg = img.src;

// function changeImage(newSrc) {
//   img.style.opacity = 0;

//   setTimeout(() => {
//     img.src = newSrc;
//     img.style.opacity = 1;
//   }, 150);
// }

// tools.forEach(tool => {
//   const newImg = tool.dataset.img;

//   tool.addEventListener("mouseenter", () => {
//     changeImage(newImg);
//   });

//   tool.addEventListener("mouseleave", () => {
//     changeImage(defaultImg);
//   });
// });


/* ── Bridge Components Interaction ───────────────────────────────────────── */
const bridgeData = {
  "open-web-girder": {
    name: "Open Web Girder",
    mainImage: "assets/Bridges/open-web-girder.jpeg",
    views: [
      { label: "Soffit", src: "assets/Bridges/open-web-girder.jpeg" },
      { label: "Elevation", src: "assets/Bridges/bridges/owg/Elevation.png" },
      { label: "Plan", src: "assets/Bridges/bridges/owg/Plan.png" },
      { label: "Cross Section", src: "assets/Bridges/bridges/owg/Cross Section.png" },
      { label: "Half Top / Half Bottom", src: "assets/Bridges/bridges/owg/Top-Bottom.png" }
    ]
  },
  "road-over-bridge": {
    name: "Road Over Bridge",
    mainImage: "assets/Bridges/road-over-bridge.jpeg",
    views: [
      { label: "Soffit", src: "assets/Bridges/bridges/rob/soffit.png" },
      { label: "Elevation", src: "assets/Bridges/bridges/rob/elevation (2).png" },
      { label: "Plan", src: "assets/Bridges/bridges/rob/plan.png" },
      { label: "Cross Section", src: "assets/Bridges/bridges/rob/cross section.png" },
      { label: "Half Top / Half Bottom", src: "assets/Bridges/bridges/rob/half top-half bottom.png" }
    ]
  },
  "psc-slab": {
    name: "PSC Slab",
    mainImage: "assets/Bridges/psc-slab.jpeg",
    views: [
      { label: "Soffit", src: "assets/Bridges/bridges/psc/soffit.png" },
      { label: "Elevation", src: "assets/Bridges/bridges/psc/Elevation.png" },
      { label: "Plan", src: "assets/Bridges/bridges/psc/Plan.png" },
      { label: "Cross Section", src: "assets/Bridges/bridges/psc/Cross section.png" },
      { label: "Half Top / Half Bottom", src: "assets/Bridges/bridges/psc/half top-half bottom.png" }
    ]
  },
  "composite-girder": {
    name: "Composite Girder",
    mainImage: "assets/Bridges/composite-girder.jpeg",
    views: [
      { label: "Soffit", src: "assets/Bridges/composite-girder.jpeg" },
      { label: "Elevation", src: "assets/Bridges/bridges/composite/Elevation (2).png" },
      { label: "Plan", src: "assets/Bridges/bridges/composite/Plan.png" },
      { label: "Cross Section", src: "assets/bridge-images/images/ChatGPT Image Apr 23, 2026, 03_21_13 PM.png" },
      { label: "Half Top / Half Bottom", src: "assets/bridge-images/images/ChatGPT Image Apr 23, 2026, 03_24_53 PM.png" }
    ]
  },
  "rcc-box": {
    name: "RCC Box",
    mainImage: "assets/Bridges/rcc-box.jpeg",
    views: [
      { label: "Soffit", src: "assets/Bridges/rcc-box.jpeg" },
      { label: "Elevation", src: "assets/Bridges/bridges/rcc/side elevation.png" },
      { label: "Plan", src: "assets/Bridges/bridges/rcc/Plan Top.png" },
      { label: "Cross Section", src: "assets/Bridges/bridges/rcc/rcc section.png" },
      { label: "Half Top / Half Bottom", src: "assets/Bridges/bridges/rcc/half section.png" }
    ]
  }
};

const img = document.getElementById("mainImage");
const bridgeBtns = document.querySelectorAll('.bridge-btn');
const viewBtns = document.querySelectorAll('.view-btn');

const bridgeKeys = Object.keys(bridgeData);
let currentBridgeIndex = 0;
let currentViewIndex = -1; // -1 means main bridge image, 0-4 means view images
let activeBridgeId = bridgeKeys[0];
let activeViewSrc = null;
let autoSlideInterval = null;
let resumeTimeout = null;

function changeImage(src) {
  if (!img) return;
  const safeSrc = src.trim();
  if (img.src.endsWith(safeSrc)) return;

  img.style.opacity = 0;
  setTimeout(() => {
    img.src = safeSrc;
    img.style.opacity = 1;
  }, 100);
}

function updateActiveBridge(bridgeId, viewIndex = -1) {
  activeBridgeId = bridgeId;
  currentBridgeIndex = bridgeKeys.indexOf(bridgeId);
  currentViewIndex = viewIndex;

  const bridge = bridgeData[bridgeId];
  if (!bridge) return;

  // Set active class on bridge buttons
  bridgeBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.bridgeId === bridgeId);
  });

  // Update view buttons texts and data-img
  viewBtns.forEach(btn => {
    const index = parseInt(btn.dataset.viewIndex, 10);
    const viewInfo = bridge.views[index];
    if (viewInfo) {
      btn.textContent = viewInfo.label;
      btn.dataset.img = viewInfo.src;
    }
    // Set active state for views
    btn.classList.toggle('active', index === viewIndex);
  });

  if (viewIndex === -1) {
    activeViewSrc = null;
    changeImage(bridge.mainImage);
  } else {
    activeViewSrc = bridge.views[viewIndex].src;
    changeImage(activeViewSrc);
  }
}

function nextSlide() {
  const bridge = bridgeData[bridgeKeys[currentBridgeIndex]];
  currentViewIndex++;

  if (currentViewIndex >= bridge.views.length) {
    // Move to next bridge
    currentBridgeIndex = (currentBridgeIndex + 1) % bridgeKeys.length;
    updateActiveBridge(bridgeKeys[currentBridgeIndex], -1);
  } else {
    // Show next view
    updateActiveBridge(bridgeKeys[currentBridgeIndex], currentViewIndex);
  }
}

function startAutoSlide() {
  stopAutoSlide();
  if (resumeTimeout) {
    clearTimeout(resumeTimeout);
    resumeTimeout = null;
  }
  autoSlideInterval = setInterval(nextSlide, 1500); // Change image every 1.5 seconds
}

function stopAutoSlide() {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval);
    autoSlideInterval = null;
  }
}

function pauseAutoSlide() {
  stopAutoSlide(); // Stop the interval
  if (resumeTimeout) {
    clearTimeout(resumeTimeout);
  }
  // Resume after 5 seconds
  resumeTimeout = setTimeout(() => {
    startAutoSlide();
  }, 5000);
}

// Event listeners for Bridge Buttons
bridgeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    pauseAutoSlide();
    updateActiveBridge(btn.dataset.bridgeId, -1);
  });
});

// Event listeners for View Buttons
viewBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    pauseAutoSlide();
    const index = parseInt(btn.dataset.viewIndex, 10);
    const isActive = btn.classList.contains('active');

    if (isActive) {
      // Toggle off -> go back to main bridge image
      updateActiveBridge(activeBridgeId, -1);
    } else {
      // Toggle on -> lock this view
      updateActiveBridge(activeBridgeId, index);
    }
  });
});

// Initialize on load
if (img && bridgeBtns.length > 0) {
  updateActiveBridge(bridgeKeys[0], -1);
  startAutoSlide();
}


/* ── 3-Card Carousel Engine ───────────────────────────────────────────────── */
(function () {
  const stage = document.getElementById('deckStage');
  if (!stage) return;

  const cards = Array.from(stage.querySelectorAll('.cap-card'));
  const dotsEl = document.getElementById('deckDots');
  const prevBtn = document.getElementById('deckPrev');
  const nextBtn = document.getElementById('deckNext');
  const currentEl = document.getElementById('deckCurrent');
  const totalEl = document.getElementById('deckTotal');

  const TOTAL = cards.length;
  let current = 0;
  let animated = false;

  if (totalEl) totalEl.textContent = TOTAL;

  /* Position class names */
  const POS = ['pos-far-left', 'pos-left', 'pos-center', 'pos-right', 'pos-far-right'];

  /* Build dots */
  cards.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'deck-dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(d);
  });

  /* Apply position classes based on current index (circular) */
  function updateCarousel() {
    cards.forEach((c, i) => {
      c.classList.remove(...POS);
      // Compute shortest circular distance from current to i
      let rel = i - current;
      // Wrap to range [-floor(N/2), floor(N/2)]
      if (rel > Math.floor(TOTAL / 2)) rel -= TOTAL;
      if (rel < -Math.floor(TOTAL / 2)) rel += TOTAL;

      if (rel === 0) c.classList.add('pos-center');
      else if (rel === -1) c.classList.add('pos-left');
      else if (rel === 1) c.classList.add('pos-right');
      else if (rel < -1) c.classList.add('pos-far-left');
      else c.classList.add('pos-far-right');
    });

    dotsEl.querySelectorAll('.deck-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
    if (currentEl) currentEl.textContent = current + 1;
    // Buttons are always enabled for infinite loop
    if (prevBtn) prevBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;
  }

  /* Circular next / prev */
  function next() { current = (current + 1) % TOTAL; updateCarousel(); }
  function prev() { current = (current - 1 + TOTAL) % TOTAL; updateCarousel(); }

  function goTo(idx) {
    current = ((idx % TOTAL) + TOTAL) % TOTAL;
    updateCarousel();
  }


  /* Entrance: stagger cards flying in from the left */
  function playEntrance() {
    if (animated) return;
    animated = true;
    // Strip all position classes so cards go back to default (off-left)
    cards.forEach(c => c.classList.remove(...POS));
    // Stagger each card sliding into its final position
    cards.forEach((_, i) => {
      setTimeout(() => updateCarousel(), i * 90 + 80);
    });
  }

  /* IntersectionObserver to trigger entrance */
  const section = document.getElementById('capabilitiesSection');
  if (section && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { playEntrance(); obs.disconnect(); }
    }, { threshold: 0.1 });
    obs.observe(section);
  } else {
    updateCarousel(); // immediate fallback — no animation
  }

  /* Buttons */
  if (nextBtn) nextBtn.addEventListener('click', next);
  if (prevBtn) prevBtn.addEventListener('click', prev);

  /* Click side cards to navigate */
  stage.addEventListener('click', e => {
    const card = e.target.closest('.cap-card');
    if (!card) return;
    if (card.classList.contains('pos-left')) prev();
    if (card.classList.contains('pos-right')) next();
  });

  /* Swipe */
  let tx = 0;
  stage.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx;
    if (dx < -50) next();
    else if (dx > 50) prev();
  });

  /* Keyboard */
  document.addEventListener('keydown', e => {
    if (!section) return;
    const r = section.getBoundingClientRect();
    if (r.top > window.innerHeight || r.bottom < 0) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // Always show cards immediately on load as fallback (in case IO doesn't fire)
  updateCarousel();
})();








// image preload
const hoverImages = [
  "assets/Bridges/open-web-girder.jpeg",
  "assets/Bridges/road-over-bridge.jpeg",
  "assets/Bridges/psc-slab.jpeg",
  "assets/Bridges/composite-girder.jpeg",
  "assets/Bridges/rcc-box.jpeg",
  "assets/bridge-images/images/ChatGPT Image Apr 23, 2026, 03_20_05 PM.png ",
  "assets/bridge-images/images/ChatGPT Image Apr 23, 2026, 03_21_13 PM.png",
  "assets/bridge-images/images/ChatGPT Image Apr 23, 2026, 03_24_53 PM.png",
  "assets/bridge-images/images/owg-elevation.png",
  "assets/bridge-images/images/owg-plan.png"
];

const preloadedHoverImages = [];

// Delay image preloading until after initial page load
window.addEventListener('load', () => {
  hoverImages.forEach(src => {
    const img = new Image();
    img.src = src;
    preloadedHoverImages.push(img);
  });
});

/* ── Lazy Load Videos ─────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  const lazyVideos = document.querySelectorAll("video.lazy-video");

  if ("IntersectionObserver" in window) {
    const lazyVideoObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(video => {
        if (video.isIntersecting) {
          const videoElement = video.target;
          for (let source in videoElement.children) {
            const videoSource = videoElement.children[source];
            if (typeof videoSource.tagName === "string" && videoSource.tagName === "SOURCE") {
              videoSource.src = videoSource.dataset.src;
            }
          }
          videoElement.load();
          videoElement.play();
          videoElement.classList.remove("lazy-video");
          lazyVideoObserver.unobserve(videoElement);
        }
      });
    });

    lazyVideos.forEach(lazyVideo => {
      lazyVideoObserver.observe(lazyVideo);
    });
  }
});

/* ── Bridge Gallery Section ── */
(function () {
  const BRIDGES = [
    {
      id: 'suspension',
      name: 'Open WEb Grider',
      icon: 'assets/icon/ICON/ICONS_OWG.svg',
      images: [
        { url: 'assets/bridges-2/bridges/owg-white/ChatGPT Image May 5, 2026, 01_20_03 PM.png', title: 'Elevation', desc: 'San Francisco, California — opened 1937' },
        { url: 'assets/bridges-2/bridges/owg-white/ChatGPT Image May 5, 2026, 01_19_03 PM.png', title: 'Half Top / Half Bottom', desc: 'Classic main cable & hanger rod system' },
        { url: 'assets/bridges-2/bridges/owg-white/ChatGPT Image May 5, 2026, 01_18_43 PM.png', title: 'Plan', desc: 'Concrete pylons anchoring 250m main span' },
        { url: 'assets/bridges-2/bridges/owg-white/ChatGPT Image May 5, 2026, 01_21_06 PM.png', title: 'Cross section', desc: 'Illuminated hangers reflect on the water below' },
        { url: 'assets/bridges-2/bridges/owg-white/ChatGPT Image May 5, 2026, 01_25_29 PM.png', title: 'Longitudinal Elevation', desc: 'Remote 180m suspension crossing, built 2001' },
      ]
    },
    {
      id: 'arch',
      name: 'Road Over Bridge',
      icon: 'assets/icon/ICON/ICONS_ROB.svg',
      images: [
        { url: 'assets/bridges-2/bridges/rob-white/ChatGPT Image May 5, 2026, 03_32_17 PM.png', title: 'Elevation', desc: 'Single-rib through-arch, 305m span' },
        { url: 'assets/bridges-2/bridges/rob-white/ChatGPT Image May 5, 2026, 03_33_31 PM.png', title: 'Half Top / Half Bottom', desc: 'Roman masonry arch — still in use after 2,000 years' },
        { url: 'assets/bridges-2/bridges/rob-white/ChatGPT Image May 5, 2026, 03_35_10 PM.png', title: 'Plan', desc: 'Tied-arch design over an urban waterway' },
        { url: 'assets/bridges-2/bridges/rob-white/ChatGPT Image May 5, 2026, 03_31_20 PM.png', title: 'Cross Section', desc: 'Gorge arch in granite, 92m rise' },
        { url: 'assets/bridges-2/bridges/rob-white/ChatGPT Image May 5, 2026, 03_30_05 PM.png', title: 'Cross Section Of Foundation and Pier', desc: 'Welded steel half-arch, asymmetric profile' },
      ]
    },
    {
      id: 'cable',
      name: 'PSC Slab',
      icon: 'assets/icon/ICON/ICONS_PSC.svg',
      images: [
        { url: 'assets/bridges-2/bridges/psc-white/ChatGPT Image May 5, 2026, 03_19_45 PM.png', title: 'Elevation', desc: 'Millau-inspired harp-fan cable arrangement' },
        { url: 'assets/bridges-2/bridges/psc-white/ChatGPT Image May 5, 2026, 03_20_55 PM.png', title: 'Half Top / Half Bottom', desc: 'LED-lit pylons, 220m tall, delta cable pattern' },
        { url: 'assets/bridges-2/bridges/psc-white/ChatGPT Image May 5, 2026, 03_22_35 PM.png', title: 'Plan', desc: 'Post-tension galvanised wire bundles, 127 stays' },
        { url: 'assets/bridges-2/bridges/psc-white/ChatGPT Image May 5, 2026, 03_18_18 PM.png', title: 'Cross Section', desc: 'A-frame pylon over navigable river channel' },
        { url: 'assets/bridges-2/bridges/psc-white/ChatGPT Image May 5, 2026, 03_16_38 PM.png', title: 'Pier Cross Section', desc: 'Composite deck, 400m main span, built 2009' },
      ]
    },
    {
      id: 'beam',
      name: 'RCC Box',
      icon: 'assets/icon/ICON/ICONS_RCC.svg',
      images: [
        { url: 'assets/bridges-2/bridges/rcc-white/ChatGPT Image May 5, 2026, 03_25_08 PM.png', title: 'Elevation', desc: 'Precast prestressed beams, 38m typical span' },
        { url: 'assets/bridges-2/bridges/rcc-white/ChatGPT Image May 5, 2026, 03_28_27 PM.png', title: 'Half Top / Half Bottom', desc: 'Continuous box-girder over tidal estuary' },
        { url: 'assets/bridges-2/bridges/rcc-white/ChatGPT Image May 5, 2026, 03_27_29 PM.png', title: 'Plan', desc: '12-span beam bridge, cast-in-place slab' },
        { url: 'assets/bridges-2/bridges/rcc-white/ChatGPT Image May 5, 2026, 03_26_21 PM.png', title: 'Cross Section', desc: 'Glulam laminated timber, small rural crossing' },
        { url: 'assets/bridges-2/bridges/rcc-white/ChatGPT Image May 5, 2026, 03_24_09 PM.png', title: 'Return Wall', desc: 'Horizontally curved steel girder, 6-lane urban' },
      ]
    },
    {
      id: 'truss',
      name: 'Composite Girder',
      icon: 'assets/icon/ICON/ICONS_Composite grider.svg',
      images: [
        { url: 'assets/bridges-2/bridges/composite-white/ChatGPT Image May 5, 2026, 01_35_07 PM.png', title: 'Elevation', desc: 'Wrought iron Pratt truss, converted to trail use' },
        { url: 'assets/bridges-2/bridges/composite-white/ChatGPT Image May 5, 2026, 01_32_44 PM.png', title: 'Half Top / Half Bottom', desc: 'Equilateral triangles, no verticals, 1880 design' },
        { url: 'assets/bridges-2/bridges/composite-white/ChatGPT Image May 5, 2026, 01_30_44 PM.png', title: 'Plan', desc: 'Sub-divided panels for longer 19th-century spans' },
        { url: 'assets/bridges-2/bridges/composite-white/ChatGPT Image May 5, 2026, 01_27_08 PM.png', title: 'Detail At Abutment', desc: 'Camelback Pratt, varying top-chord elevation' },
        { url: 'assets/bridges-2/bridges/composite-white/ChatGPT Image May 5, 2026, 01_28_40 PM.png', title: 'Abutment Cap Plan', desc: 'Welded K-truss on urban transit corridor, 2015' },
      ]
    }
  ];

  let activeBridge = 0;
  let activeCar = 2;

  const typeBar = document.getElementById('typeBar');
  const track = document.getElementById('track');
  const dotsEl = document.getElementById('dots');

  if (!typeBar || !track || !dotsEl) return;

  /* ── build type tabs ── */
  BRIDGES.forEach((b, i) => {
    const btn = document.createElement('button');
    btn.className = 'type-btn' + (i === 0 ? ' active' : '');
    btn.innerHTML = `
    <img class="type-icon" src="${b.icon}" alt="${b.name}">
    <span class="type-name">${b.name}</span>
    <span class="type-count">${b.images.length} views</span>`;
    btn.addEventListener('click', () => { switchBridge(i); pauseAutoAdvance(); });
    typeBar.appendChild(btn);
  });

  /* ── build cards ── */
  function buildCards() {
    track.innerHTML = '';
    const imgs = BRIDGES[activeBridge].images;
    imgs.forEach((img, i) => {
      const c = document.createElement('div');
      c.className = 'bg-card';
      c.dataset.i = i;
      c.innerHTML = `
      <img src="${img.url}" alt="${img.title}" loading="lazy" draggable="false">
      <span class="card-num">${String(i + 1).padStart(2, '0')} / ${imgs.length}</span>
      <div class="cov">
        <span class="cov-num">${BRIDGES[activeBridge].name} bridge &middot; ${img.title} view</span>
      </div>`;
      c.addEventListener('click', () => { pauseAutoAdvance(); goTo(i); });
      track.appendChild(c);
    });
  }

  /* ── build dots ── */
  function buildDots() {
    dotsEl.innerHTML = '';
    BRIDGES[activeBridge].images.forEach((_, i) => {
      const d = document.createElement('div');
      d.className = 'dot';
      d.addEventListener('click', () => { pauseAutoAdvance(); goTo(i); });
      dotsEl.appendChild(d);
    });
  }

  /* positions for 5 slots */
  const POS = [
    { tx: -420, tz: -200, ry: 40, s: 0.65, op: .3, z: 1 },
    { tx: -210, tz: -95, ry: 22, s: 0.82, op: 0.62, z: 3 },
    { tx: 0, tz: 0, ry: 0, s: 1, op: 1, z: 5 },
    { tx: 210, tz: -95, ry: -22, s: 0.82, op: 0.62, z: 3 },
    { tx: 420, tz: -200, ry: -40, s: 0.65, op: 0.3, z: 1 },
  ];

  function render() {
    const cards = track.querySelectorAll('.bg-card');
    const dots = dotsEl.querySelectorAll('.dot');
    const N = BRIDGES[activeBridge].images.length;

    cards.forEach((c, i) => {
      let rel = i - activeCar;
      if (rel < -2) rel += N;
      if (rel > 2) rel -= N;
      const inView = rel >= -2 && rel <= 2;
      if (!inView) { c.style.opacity = '0'; c.style.pointerEvents = 'none'; c.style.zIndex = '0'; return; }
      const { tx, tz, ry, s, op, z } = POS[rel + 2];
      c.style.transform = `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${s})`;
      c.style.opacity = op;
      c.style.zIndex = z;
      c.style.pointerEvents = 'all';
      c.classList.toggle('active', rel === 0);
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === activeCar));

    const cur = BRIDGES[activeBridge].images[activeCar];
    const infoTitleEl = document.getElementById('infoTitle');
    const infoDescEl = document.getElementById('infoDesc');
    if (infoTitleEl) infoTitleEl.textContent = cur.title;
    if (infoDescEl) infoDescEl.textContent = cur.desc;
  }

  function goTo(idx) {
    const N = BRIDGES[activeBridge].images.length;
    activeCar = ((idx % N) + N) % N;
    render();
  }

  function switchBridge(idx, startCar = 0) {
    if (idx === activeBridge) return;
    activeBridge = idx;
    activeCar = startCar;
    track.classList.add('switching');
    setTimeout(() => {
      buildCards();
      buildDots();
      track.classList.remove('switching');
      render();
    }, 50);
    document.querySelectorAll('.type-btn').forEach((b, i) => {
      b.classList.toggle('active', i === idx);
      if (i === idx) {
        const typeBar = document.getElementById('typeBar');
        if (typeBar) {
          const scrollPos = b.offsetLeft - (typeBar.offsetWidth / 2) + (b.offsetWidth / 2);
          typeBar.scrollTo({ left: scrollPos, behavior: 'smooth' });
        }
      }
    });
  }

  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  if (prevBtn) prevBtn.addEventListener('click', () => { pauseAutoAdvance(); goTo(activeCar - 1); });
  if (nextBtn) nextBtn.addEventListener('click', () => { pauseAutoAdvance(); goTo(activeCar + 1); });
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') goTo(activeCar - 1);
    if (e.key === 'ArrowRight') goTo(activeCar + 1);
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const dir = e.key === 'ArrowUp' ? -1 : 1;
      switchBridge((activeBridge + dir + BRIDGES.length) % BRIDGES.length);
    }
  });

  let sx = 0;
  track.addEventListener('touchstart', e => { sx = e.touches[0].clientX }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) dx < 0 ? goTo(activeCar + 1) : goTo(activeCar - 1);
  });

  function autoAdvance() {
    const N = BRIDGES[activeBridge].images.length;
    if (activeCar + 1 >= N) {
      const nextBridgeIdx = (activeBridge + 1) % BRIDGES.length;
      switchBridge(nextBridgeIdx, 0);
    } else {
      goTo(activeCar + 1);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("waitlistModal");
    const openBtn = document.getElementById("earlyAccessBtn");
    const closeBtn = document.getElementById("closeModal");
    const form = document.getElementById("waitlistForm");

    if (!modal || !openBtn) return;

    function openModal() {
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", openModal);

    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", e => {
      if (e.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeModal();
      }
    });

    // Helper to POST waitlist data
    async function postWaitlist(data) {
      const response = await fetch('https://bridge-gad-dev.aagento.ai/api/v1/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    }

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('.submit-btn');
      btn.textContent = 'Submitting...';
      // Simple validation: ensure all inputs have values
      const inputs = Array.from(form.querySelectorAll('#wl-name, #wl-email'));
      let valid = true;
      inputs.forEach(inp => {
        if (!inp.value.trim()) {
          valid = false;
          inp.classList.add('error');
          const err = document.getElementById(`${inp.id}-error`);
          if (err) { err.textContent = 'This field is required.'; err.style.display = 'block'; }
        }
      });
      if (!valid) {
        btn.textContent = 'Request Access';
        return;
      }
      const data = {
        name: form.querySelector('#wl-name').value.trim(),
        email: form.querySelector('#wl-email').value.trim(),
        phone: '',
        organisation: '',
        description: '',
        type: 'WAITLIST',
        heardFrom: ''
      };
      try {
        await postWaitlist(data);
        // Show success modal (reuse existing success overlay if desired)
        const successOverlay = document.createElement('div');
        successOverlay.className = 'modal-overlay active';
        successOverlay.innerHTML = `<div class="modal-box"><h2>Success</h2><p>You have been added to the waitlist.</p></div>`;
        document.body.appendChild(successOverlay);
        setTimeout(() => { document.body.removeChild(successOverlay); }, 3000);
      } catch (err) {
        console.error('Waitlist submission failed', err);
        alert('Submission failed. Please try again later.');
      } finally {
        btn.textContent = 'Request Access';
        form.reset();
      }
    });
  });
  (function () {

    const canvas = document.getElementById('bg-canvas1');

    const ctx = canvas.getContext('2d');

    let W, H, particles = [];

    function resize() {

      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;

    }

    resize();

    window.addEventListener('resize', resize);

    const NODE_COUNT = Math.min(
      60,
      Math.floor(window.innerWidth / 22)
    );

    const COLORS = [
      '#2563eb',
      '#38bdf8',
      '#14b8a6',
      '#6d28d9'
    ];

    const CONNECT_DIST = 160;

    for (let i = 0; i < NODE_COUNT; i++) {

      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2.2 + 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.5 + 0.15,
      });

    }

    function draw() {

      ctx.clearRect(0, 0, W, H);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {

        for (let j = i + 1; j < particles.length; j++) {

          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;

          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECT_DIST) {

            const alpha = (1 - dist / CONNECT_DIST) * 0.18;

            ctx.beginPath();

            ctx.strokeStyle = `rgba(37,99,235,${alpha})`;

            ctx.lineWidth = 0.8;

            ctx.moveTo(
              particles[i].x,
              particles[i].y
            );

            ctx.lineTo(
              particles[j].x,
              particles[j].y
            );

            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {

        ctx.beginPath();

        ctx.arc(
          p.x,
          p.y,
          p.r,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          p.color +
          Math.round(p.alpha * 255)
            .toString(16)
            .padStart(2, '0');

        ctx.fill();

        // Update movement
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > W) p.vx *= -1;

        if (p.y < 0 || p.y > H) p.vy *= -1;
      }

      requestAnimationFrame(draw);
    }

    draw();

  })();

  let timer = setInterval(autoAdvance, 1000);
  let resumeTimer = null;
  let isHovering = false;
  let clickPauseUntil = 0;

  function startTimer() {
    if (!timer && !isHovering) {
      const now = Date.now();
      if (now >= clickPauseUntil) {
        timer = setInterval(autoAdvance, 1000);
      } else {
        if (resumeTimer) clearTimeout(resumeTimer);
        resumeTimer = setTimeout(startTimer, clickPauseUntil - now);
      }
    }
  }

  function pauseAutoAdvance() {
    if (timer) clearInterval(timer);
    timer = null;
    if (resumeTimer) clearTimeout(resumeTimer);

    clickPauseUntil = Date.now() + 5000;

    if (!isHovering) {
      resumeTimer = setTimeout(startTimer, 5000);
    }
  }

  const sceneElement = document.getElementById('scene');
  if (sceneElement) {
    sceneElement.addEventListener('mouseenter', () => {
      isHovering = true;
      if (timer) clearInterval(timer);
      timer = null;
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = null;
    });

    sceneElement.addEventListener('mouseleave', () => {
      isHovering = false;
      startTimer();
    });
  }


  buildCards();
  buildDots();
  render();
})();

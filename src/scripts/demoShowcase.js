import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import { defaultModules, storageKey } from '../data/modules.js';

export function initDemoShowcase() {
  const root = document.querySelector('[data-demo-showcase]');
  if (!root) return;

  const frameDirectory = root.dataset.frameDirectory || '/frames/';
  const frameCount = Number(root.dataset.frameCount || 130);
  const canvas = root.querySelector('#cat-canvas');
  const context = canvas?.getContext('2d');
  const scrollContainer = root.querySelector('#scroll-container');
  const images = [];
  const frames = { frame: 0 };

  if (!canvas || !context || !scrollContainer) return;

  gsap.registerPlugin(ScrollTrigger);

  function frameName(index) {
    return String(index + 1).padStart(4, '0');
  }

  function framePath(index) {
    return `${frameDirectory}${frameName(index)}.webp`;
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function render() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    const image = images[frames.frame];
    if (!image) return;

    const hRatio = canvas.width / image.width;
    const vRatio = canvas.height / image.height;
    const ratio = Math.max(hRatio, vRatio);
    const shiftX = (canvas.width - image.width * ratio) / 2;
    const shiftY = (canvas.height - image.height * ratio) / 2;

    context.drawImage(
      image,
      0,
      0,
      image.width,
      image.height,
      shiftX,
      shiftY,
      image.width * ratio,
      image.height * ratio
    );
  }

  function loadStoredModules() {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return defaultModules;

      const parsed = JSON.parse(raw);
      return defaultModules.map(module => {
        const stored = parsed.find(item => item.id === module.id);
        return stored ? { ...module, ...stored } : module;
      });
    } catch {
      return defaultModules;
    }
  }

  function syncModule(section, module) {
    section.dataset.align = module.align;
    section.style.setProperty('--module-bg', module.background);
    section.style.setProperty('--module-text', module.textColor);
    section.style.setProperty('--module-accent', module.accent);

    const label = section.querySelector('[data-field="label"]');
    const title = section.querySelector('[data-field="title"]');
    const body = section.querySelector('[data-field="body"]');
    const icon = section.querySelector('[data-field="icon"]');
    const primaryAction = section.querySelector('[data-field="primaryAction"]');
    const secondaryAction = section.querySelector('[data-field="secondaryAction"]');
    const banner = section.querySelector('[data-field="banner"]');
    const progressLabel = section.querySelector('[data-field="progressLabel"]');
    const progressFill = section.querySelector('[data-field="progressFill"]');

    if (label) label.textContent = module.label;
    if (title) title.textContent = module.title;
    if (body) body.textContent = module.body;
    if (icon) icon.textContent = module.icon;
    if (primaryAction) primaryAction.textContent = module.primaryAction;
    if (secondaryAction) secondaryAction.textContent = module.secondaryAction;
    if (banner) banner.textContent = module.banner;
    if (progressLabel) progressLabel.textContent = module.progressLabel;
    if (progressFill) progressFill.style.width = `${module.progressValue ?? 0}%`;
  }

  function applyModuleState() {
    const modulesState = loadStoredModules().sort((left, right) => Number(left.order ?? 0) - Number(right.order ?? 0));
    const sections = Array.from(root.querySelectorAll('[data-module-id]'));

    modulesState.forEach(module => {
      const section = sections.find(node => node.dataset.moduleId === module.id);
      if (section) syncModule(section, module);
    });

    const orderedSections = modulesState
      .map(module => sections.find(section => section.dataset.moduleId === module.id))
      .filter(Boolean);

    orderedSections.forEach(section => scrollContainer.appendChild(section));
  }

  function setupFrames() {
    for (let index = 0; index < frameCount; index += 1) {
      const image = new Image();
      image.src = encodeURI(framePath(index));
      images.push(image);
    }

    images[0].onload = render;
    resizeCanvas();
    render();
  }

  function setupAnimations() {
    gsap.set(root.querySelectorAll('.window-box'), {
      opacity: 0,
      y: 50
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: scrollContainer,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        invalidateOnRefresh: true
      }
    });

    timeline.to(frames, {
      frame: frameCount - 1,
      snap: 'frame',
      ease: 'none',
      onUpdate: render
    });

    gsap.utils.toArray(root.querySelectorAll('.window-box')).forEach(box => {
      gsap.to(box, {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: box,
          start: 'top 80%',
          end: 'top 50%',
          scrub: true,
          invalidateOnRefresh: true
        }
      });
    });

    ScrollTrigger.refresh();
  }

  window.addEventListener('resize', () => {
    resizeCanvas();
    render();
    ScrollTrigger.refresh();
  });

  applyModuleState();
  setupFrames();
  setupAnimations();
}
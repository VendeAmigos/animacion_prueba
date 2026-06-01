gsap.registerPlugin(ScrollTrigger);

const canvas = document.getElementById("cat-canvas");
const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const frameCount = 130;
const frameName = index => (index + 1).toString().padStart(4, '0');
const currentFrame = index => `animacion en png para pagina/${frameName(index)}.webp`;
const fallbackFrame = index => `animacion en png para pagina/${frameName(index)}.png`;

const images = [];
const frames = {
  frame: 0
};

for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.onerror = () => {
    if (img.dataset.fallbackLoaded === "true") return;
    img.dataset.fallbackLoaded = "true";
    img.src = fallbackFrame(i);
  };
  img.src = currentFrame(i);
  images.push(img);
}

// Draw the first image once loaded
images[0].onload = render;

function render() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  const img = images[frames.frame];
  if(!img) return;

  // Calculate aspects to cover the screen while maintaining ratio
  const hRatio = canvas.width / img.width;
  const vRatio = canvas.height / img.height;
  const ratio = Math.max(hRatio, vRatio);
  
  const centerShift_x = (canvas.width - img.width * ratio) / 2;
  const centerShift_y = (canvas.height - img.height * ratio) / 2;  

  context.drawImage(
    img, 
    0, 0, img.width, img.height,
    centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
  ); 
}

// Main timeline pinned to the body to scrub through frames
let tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#scroll-container",
    start: "top top",
    end: "bottom bottom",
    scrub: 1, // Smooth scrubbing
  }
});

tl.to(frames, {
  frame: frameCount - 1,
  snap: "frame",
  ease: "none",
  onUpdate: render
});

// Since the sections are already spaced out with 150vh each, 
// let's animate the windows fading in and sliding up when they enter the viewport
gsap.utils.toArray('.window-box').forEach(box => {
    gsap.to(box, {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
            trigger: box,
            start: "top 80%",
            end: "top 50%",
            scrub: true
        }
    });
});

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
});
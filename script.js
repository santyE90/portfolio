//Scroll to homepage function
function homeScroll(){
    window.scrollTo({top: 0, behavior: "smooth"});
}




//Background effects
function initParticlesFor(section) {
    const canvas = document.createElement("canvas");
    canvas.className = "fx-canvas";
    section.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let w, h;

    function resize() {
        w = canvas.width = section.offsetWidth;
        h = canvas.height = section.offsetHeight;
    }
    window.addEventListener("resize", resize);
    resize();

  
    const particles = Array.from({ length: 40 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 2 + Math.random() * 2,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
    }));

    function animate() {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "rgba(109, 65, 161, 0.50)"; 
        particles.forEach(p => {
            p.x += p.dx;
            p.y += p.dy;

      
            if (p.x < 0 || p.x > w) p.dx *= -1;
            if (p.y < 0 || p.y > h) p.dy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
  
    animate();
}


document.querySelectorAll(".fx-bg").forEach(initParticlesFor);



//Mobile Implementation
(function setupMobileNav() {
  const nav = document.querySelector("nav");
  const links = document.querySelector(".navLinks");
  if (!nav || !links) return;

  if (!document.querySelector(".menuToggle")) {
    const btn = document.createElement("button");
    btn.className = "menuToggle";
    btn.setAttribute("aria-label", "Toggle navigation");
    btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    nav.appendChild(btn);

    btn.addEventListener("click", () => {
      links.classList.toggle("open");
    });

    // Close menu when a link is tapped
    links.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
      }
    });
  }
})();



// Project carousel logic
(function setupProjectCarousel() {
  const cards = document.querySelectorAll(".project-card");
  const prevBtn = document.querySelector(".carousel-btn.left");
  const nextBtn = document.querySelector(".carousel-btn.right");

  if (!cards.length || !prevBtn || !nextBtn) return;

  let currentIndex = 0;

  function showCard(index) {
    cards.forEach(card => card.classList.remove("active"));
    cards[index].classList.add("active");
  }

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    showCard(currentIndex);
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % cards.length;
    showCard(currentIndex);
  });

})();

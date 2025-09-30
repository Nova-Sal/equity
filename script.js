//  Minimal JS for carousel, quick quote and particle background
    // set year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Simple carousel (infinite loop)
    (function(){
      const slides = document.getElementById('slides');
      const total = slides.children.length;
      let idx = 0;
      const prev = document.getElementById('prev');
      const next = document.getElementById('next');

      function go(i){
        idx = (i + total) % total;
        slides.style.transform = `translateX(${-idx * 100}%)`;
      }
      prev.addEventListener('click', () => go(idx-1));
      next.addEventListener('click', () => go(idx+1));

      // auto-advance
      let ticker = setInterval(()=> go(idx+1), 5000);
      [prev,next,slides].forEach(el=> el.addEventListener('mouseenter', ()=> clearInterval(ticker)));
      [prev,next,slides].forEach(el=> el.addEventListener('mouseleave', ()=> ticker = setInterval(()=> go(idx+1), 5000)));
    })();

    // quick quote placeholder
    function quickQuote(){
      const name = document.getElementById('qname').value || 'Friend';
      alert('Thanks ' + name + '! We received your request — we will contact you shortly.');
      document.getElementById('quick-quote').reset();
    }
    function submitContact(){
      const name = document.getElementById('name').value || 'Client';
      alert('Thanks ' + name + '! Message sent.');
      document.getElementById('contact-form').reset();
    }

    // Particle background (lightweight canvas animation)
    (function(){
      const canvas = document.getElementById('particles');
      const ctx = canvas.getContext('2d');
      let W = canvas.width = innerWidth;
      let H = canvas.height = innerHeight;
      const particles = [];
      const count = Math.floor((W*H)/90000);

      function rand(min,max){return Math.random()*(max-min)+min}
      function create(){
        for(let i=0;i<count;i++){
          particles.push({x:rand(0,W), y:rand(0,H), r:rand(0.6,2.2), vx:rand(-0.2,0.2), vy:rand(-0.15,0.15), alpha:rand(0.05,0.25)});
        }
      }
      function resize(){W=canvas.width=innerWidth;H=canvas.height=innerHeight}
      window.addEventListener('resize', resize);

      function draw(){
        ctx.clearRect(0,0,W,H);
        for(const p of particles){
          p.x += p.vx; p.y += p.vy;
          if(p.x< -10) p.x = W+10;
          if(p.x> W+10) p.x = -10;
          if(p.y< -10) p.y = H+10;
          if(p.y> H+10) p.y = -10;
          ctx.beginPath();
          ctx.fillStyle = `rgba(14,165,164,${p.alpha})`;
          ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
          ctx.fill();
        }
        requestAnimationFrame(draw);
      }
      create(); draw();
    })();

    // Small progressive enhancement: keyboard access to dropdowns
    document.querySelectorAll('.dropdown > a').forEach(link => {
      link.addEventListener('keydown', e => {
        if(e.key === 'Enter' || e.key === ' ') {
          e.preventDefault(); link.parentElement.querySelector('.dropdown-menu').classList.toggle('open');
        }
      });
    });
// Simple interactive behaviors for the portfolio template
(function(){
  // DOM helpers
  const qs = (s, el=document) => el.querySelector(s);
  const qsa = (s, el=document) => Array.from(el.querySelectorAll(s));

  // Mobile menu toggle
  const hamburger = qs('.hamburger');
  const nav = qs('.main-nav');
  if(hamburger){
    hamburger.addEventListener('click', ()=>{
      if(nav.style.display === 'block') nav.style.display = '';
      else nav.style.display = 'block';
    });
  }

  // Reveal on scroll
  const reveal = ()=>{
    const els = qsa('.reveal');
    const windowH = window.innerHeight;
    els.forEach(el=>{
      const rect = el.getBoundingClientRect();
      if(rect.top < windowH - 60){ el.classList.add('visible'); }
    });
  };
  window.addEventListener('scroll', reveal);
  window.addEventListener('resize', reveal);
  document.addEventListener('DOMContentLoaded', ()=>{
    reveal();

    // Typing-like glance on hero name
    const name = qs('.hero h1');
    if(name){
      const span = qs('.accent', name) || name;
      span.animate([{opacity:0},{opacity:1}],{duration:900,fill:'forwards'});
    }

    // Portfolio filtering
    const filters = qsa('.filter');
    const projects = qsa('#projects .card');
    const search = qs('#search');

    function applyFilter(cat, query){
      projects.forEach(p=>{
        const c = p.dataset.category || '';
        const title = (p.querySelector('h3')||{textContent:''}).textContent.toLowerCase();
        const matchesCat = (cat==='*') || c===cat;
        const matchesQuery = !query || title.includes(query.toLowerCase());
        if(matchesCat && matchesQuery){ p.style.display = ''; }
        else { p.style.display = 'none'; }
      });
    }

    filters.forEach(f=>{
      f.addEventListener('click', ()=>{
        filters.forEach(x=>x.classList.remove('active'));
        f.classList.add('active');
        applyFilter(f.dataset.filter, search.value);
      });
    });

    search.addEventListener('input', ()=>{
      const active = qs('.filter.active');
      applyFilter(active ? active.dataset.filter : '*', search.value);
    });

    // Simple form interaction — show a temporary confirmation
    const form = qs('.contact-form');
    if(form){
      form.addEventListener('submit', (e)=>{
        e.preventDefault();
        const btn = qs('.form-actions .btn', form);
        if(btn){
          const orig = btn.textContent;
          btn.textContent = 'Wysłano ✓';
          btn.classList.add('disabled');
          setTimeout(()=>{ btn.textContent = orig; btn.classList.remove('disabled'); form.reset(); }, 1600);
        }
      });
    }
  });
})();

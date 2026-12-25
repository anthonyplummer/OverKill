// OverKill — modern interactions
const projects = [
  { title: "Secure Payments Pipeline", desc: "Hardened transaction systems (Fiserv / BofA lineage)." },
  { title: "Quant Execution Layer", desc: "Python/R models turned into production-grade practical systems." },
  { title: "Lab Protocol Automation", desc: "Precision workflows for biomedical and high-integrity processes." },
  { title: "Enterprise Mapping", desc: "End-to-end architecture that stays lightweight and portable." }
];

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('projects');
  if (grid) {
    projects.forEach(p => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p>`;
      grid.appendChild(card);
    });
  }

  // Smooth active nav highlight
  const sections = document.querySelectorAll('.scene');
  const navLinks = document.querySelectorAll('.nav a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const id = entry.target.id;
        const active = document.querySelector(`.nav a[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => observer.observe(s));
});

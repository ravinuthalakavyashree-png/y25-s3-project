function showSection(sectionId) {
  const sections = document.querySelectorAll('.section');
  const buttons = document.querySelectorAll('nav button');

  sections.forEach(section => section.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');

  buttons.forEach(btn => btn.classList.remove('active-btn'));
  event.target.classList.add('active-btn');
}
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

function submitForm(event) {
  event.preventDefault();
  const formMessage = document.getElementById('formMessage');
  formMessage.style.color = '#c77dff';
  formMessage.style.marginTop = '15px';
  formMessage.style.fontWeight = 'bold';
  formMessage.innerText = 'Message sent successfully! We will get back to you soon.';
  
  // Clear the form
  event.target.reset();
}

function toggleMenu() {
  const navMenu = document.getElementById('nav-menu');
  if (navMenu) {
    navMenu.classList.toggle('active');
  }
}
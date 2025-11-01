document.addEventListener('DOMContentLoaded', function() {
  // Load theme from localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) toggleBtn.textContent = '☀️ Light Mode';
  }

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function() {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      themeBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    });
  }

  // Show More button
  const showMoreBtn = document.getElementById('showMoreBtn');
  const introText = document.getElementById('introText');
  if (showMoreBtn) {
    showMoreBtn.addEventListener('click', function() {
      const extraInfo = document.createElement('p');
      extraInfo.innerHTML =
        "I enjoy working with HTML, CSS, JavaScript, and Bootstrap. My goal is to become a full-stack developer.";
      extraInfo.classList.add('mt-3');
      introText.insertAdjacentElement('afterend', extraInfo);
      showMoreBtn.disabled = true;
    });
  }

  // Contact form confirmation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const messageBox = document.createElement('p');
      messageBox.classList.add('mt-3', 'text-success');
      messageBox.textContent = `Thank you, ${name}! I’ll reply soon at ${email}.`;
      contactForm.appendChild(messageBox);
      contactForm.reset();
    });
  }

  // Project info toggle
  const moreInfoButtons = document.querySelectorAll('.more-info-btn');
  moreInfoButtons.forEach(button => {
    button.addEventListener('click', function() {
      const projectId = this.getAttribute('data-project');
      const infoBox = document.getElementById(`project-info-${projectId}`);

      const projectDetails = {
        1: `<strong>Tools Used:</strong> HTML, CSS (Grid, Flexbox)<br>
            <strong>Key Learning:</strong> Structuring layouts using CSS Grid and making them responsive.`,
        2: `<strong>Tools Used:</strong> Bootstrap , Custom CSS<br>
            <strong>Key Learning:</strong> Using Bootstrap’s grid system and responsive design.`,
        3: `<strong>Tools Used:</strong> JavaScript (DOM), CSS Animations<br>
            <strong>Key Learning:</strong> Adding interactivity through event listeners and dynamic DOM updates.`
      };

      if (infoBox.style.display === 'block') {
        infoBox.style.display = 'none';
        infoBox.innerHTML = '';
        this.textContent = 'More Info';
      } else {
        infoBox.style.display = 'block';
        infoBox.innerHTML = projectDetails[projectId];
        this.textContent = 'Hide Info';
      }
    });
  });
});

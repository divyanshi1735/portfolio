/* ==========================================================================
   MAIN UI LOGIC & SYSTEM MONITOR
   Handling section scroll highlighting, live laboratory system clock, and email copy
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Live System Time Clock (UTC / IST)
  const systemClock = document.getElementById('systemClock');
  if (systemClock) {
    function updateClock() {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0] + ' IST';
      systemClock.textContent = `SYSTEM CLOCK: ${timeStr} | STATUS: LOGIC HIGH`;
    }
    updateClock();
    setInterval(updateClock, 1000);
  }

  // Scroll Navigation Highlight
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function highlightNav() {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 80;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav);

  // Email Copy to Clipboard Feature
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyNotice = document.getElementById('copyNotice');

  if (copyBtn) {
    copyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'divyanshi1735@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        if (copyNotice) {
          copyNotice.style.display = 'inline-block';
          copyNotice.textContent = '[ COPIED TO CLIPBOARD ]';
          setTimeout(() => {
            copyNotice.style.display = 'none';
          }, 3000);
        }
      }).catch(err => {
        console.error('Copy failed', err);
      });
    });
  }
});

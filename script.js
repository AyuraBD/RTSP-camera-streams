function openModal(cameraId) {
    const modal = document.getElementById('modal-' + cameraId);
    const video = document.getElementById('video-' + cameraId);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    video.play();
  }

  function closeModal(cameraId) {
    const modal = document.getElementById('modal-' + cameraId);
    const video = document.getElementById('video-' + cameraId);
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    video.pause();
    video.currentTime = 0;
  }

  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal('camera1');
      closeModal('camera2');
    }
  });

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  mobileMenuBtn.addEventListener('click', function() {
    mobileMenu.classList.toggle('hidden');
  });
  
  // Close mobile menu when clicking a link
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', function() {
      mobileMenu.classList.add('hidden');
    });
  });

  // Randomize logo positions on page load
  window.addEventListener('load', function() {
    const logos = document.querySelectorAll('.floating-logo');
    logos.forEach(logo => {
      const randomTop = Math.random() * 80 + 5;
      const randomLeft = Math.random() * 80 + 5;
      logo.style.top = randomTop + '%';
      logo.style.left = randomLeft + '%';
    });
  });
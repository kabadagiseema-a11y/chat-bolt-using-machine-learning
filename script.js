document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Lucide Icons
  lucide.createIcons();

  // 2. Navbar Scroll Effect
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
      navbar.classList.remove("py-5");
    } else {
      navbar.classList.remove("scrolled");
      navbar.classList.add("py-5");
    }
  });

  // 3. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  let isMenuOpen = false;
  
  mobileMenuBtn.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
      mobileMenu.classList.remove("hidden");
      mobileMenu.classList.add("flex");
      mobileMenuBtn.innerHTML = '<i data-lucide="x" class="text-white"></i>';
    } else {
      mobileMenu.classList.add("hidden");
      mobileMenu.classList.remove("flex");
      mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="text-white"></i>';
    }
    lucide.createIcons();
  });

  // 4. Scroll Animations (Intersection Observer)
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  animatedElements.forEach(el => observer.observe(el));

  // 5. FAQ Accordion
  const faqButtons = document.querySelectorAll('.faq-btn');
  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      
      const isOpen = answer.classList.contains('open');
      
      // Close all others
      document.querySelectorAll('.faq-answer').forEach(ans => ans.classList.remove('open'));
      document.querySelectorAll('.faq-icon').forEach(ic => ic.classList.remove('open'));
      
      // Toggle current
      if (!isOpen) {
        answer.classList.add('open');
        icon.classList.add('open');
      }
    });
  });

  // 6. Hero Typing Animation Simulation
  const typingText = document.getElementById("typing-text");
  if(typingText) {
    const textToType = "Write a python script to analyze our weekly sales data and generate a chart.";
    let i = 0;
    typingText.textContent = "";
    
    function typeWriter() {
      if (i < textToType.length) {
        typingText.textContent += textToType.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      } else {
        // Stop typing cursor
        const cursor = document.querySelector('.typing-cursor');
        if(cursor) cursor.style.display = 'none';
        
        // Show response after a delay
        setTimeout(() => {
          document.getElementById('ai-response').classList.remove('opacity-0', 'translate-y-4');
          document.getElementById('ai-typing-indicator').classList.add('hidden');
        }, 800);
      }
    }
    
    setTimeout(typeWriter, 1000);
  }
});

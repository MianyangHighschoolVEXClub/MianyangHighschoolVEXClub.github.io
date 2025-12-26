// 滚动时的导航栏效果
export const handleHeaderScroll = () => {
  const header = document.querySelector('header');
  if (window.scrollY > 100) {
    header.style.backgroundColor = 'rgba(15, 23, 42, 0.98)';
  } else {
    header.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
  }
};

// 淡入动画
export const handleFadeAnimations = () => {
  const fadeElements = document.querySelectorAll('.fade-in');
  fadeElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('visible');
    }
  });
};

// 平滑滚动
export const handleSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // 关闭移动端菜单
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        if (hamburger && navLinks) {
          hamburger.classList.remove('active');
          navLinks.classList.remove('active');
        }
        
        // 更新活动导航链接
        document.querySelectorAll('.nav-links a').forEach(link => {
          link.classList.remove('active');
        });
        this.classList.add('active');
      }
    });
  });
};

// 初始化所有滚动相关功能
export const initScrollAnimations = () => {
  window.addEventListener('scroll', () => {
    handleHeaderScroll();
    handleFadeAnimations();
  });
  
  handleSmoothScroll();
  
  // 初始调用一次，确保元素在视口中时也能触发动画
  handleHeaderScroll();
  handleFadeAnimations();
};
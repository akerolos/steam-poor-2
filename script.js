// بنستنى الصفحة تحمل بالكامل الأول عشان مفيش حاجة تقع
window.addEventListener('DOMContentLoaded', () => {

    // 1. تشغيل زراير النافبار
    const navButtons = document.querySelectorAll('.nav-btn');
    
    navButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            const targetId = button.getAttribute('data-target');
            
            if (targetId === 'home') {
                
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else {
                
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                } else {
                    console.log(`السكشن الي اسمه ${targetId} مش موجود في الصفحة دي`);
                }
            }
        });
    });

    // 2. تشغيل زرار Browse Store الي في الـ Hero Section فوق
    const heroBtn = document.querySelector('.hero-btn');
    if (heroBtn) {
        heroBtn.removeAttribute('onclick'); 
        heroBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const storeSection = document.getElementById('store');
            if (storeSection) {
                storeSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
});
// Optional: Enhance parallax effect for mobile devices
// and add smooth fade-in on scroll

document.addEventListener('DOMContentLoaded', function() {
    const parallaxEls = document.querySelectorAll('.parallax');
    window.addEventListener('scroll', function() {
        parallaxEls.forEach(function(el) {
            let speed = 0.4;
            let offset = window.pageYOffset;
            el.style.backgroundPositionY = (offset * speed) + 'px';
        });
    });

    // Fade-in effect for content sections
    const sections = document.querySelectorAll('.content-section');
    const fadeInOnScroll = () => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                section.style.opacity = 1;
                section.style.transform = 'translateY(0)';
            }
        });
    };
    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(40px)';
        section.style.transition = 'opacity 0.8s, transform 0.8s';
    });
    window.addEventListener('scroll', fadeInOnScroll);
    fadeInOnScroll();
});

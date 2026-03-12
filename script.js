// Animation configuration
const config = {
    wordAnimationDelay: 500, // ms between words
    subtitleDelay: 1500,     // ms before subtitle shows
    animationDuration: 1000  // ms duration of animations
};

// Start animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initAnimations();

    // For digital signage, we might want to occasionally reset
    // the animation to keep things feeling fresh
    setInterval(() => {
        resetAnimations();
        setTimeout(initAnimations, 500);
    }, 30000); // Reset every 30 seconds
});

function initAnimations() {
    const words = document.querySelectorAll('.word');
    const subtitle = document.querySelector('.subtitle');

    // Animate the main words sequentially
    words.forEach((word, index) => {
        setTimeout(() => {
            word.style.transition = `all ${config.animationDuration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
            word.style.opacity = '1';
            word.style.transform = 'translateY(0)';
        }, index * config.wordAnimationDelay + 500); // Initial 500ms delay
    });

    // Animate the subtitle
    setTimeout(() => {
        subtitle.style.transition = `all ${config.animationDuration}ms ease-out`;
        subtitle.style.opacity = '1';
        subtitle.style.transform = 'translateY(0)';
    }, config.subtitleDelay);
}

function resetAnimations() {
    const words = document.querySelectorAll('.word');
    const subtitle = document.querySelector('.subtitle');

    words.forEach(word => {
        word.style.transition = 'none';
        word.style.opacity = '0';
        word.style.transform = 'translateY(50px)';
    });

    subtitle.style.transition = 'none';
    subtitle.style.opacity = '0';
    subtitle.style.transform = 'translateY(20px)';
}
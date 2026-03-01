// Simple scroll reveal animation
const cards = document.querySelectorAll('.project-card');

window.addEventListener('scroll', () => {
    const triggerBottom = window.innerHeight * 0.8;

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < triggerBottom) {
            card.style.opacity = 1;
            card.style.transform = "translateY(0)";
        }
    });
});
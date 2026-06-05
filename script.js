let index = 0;

function c1() {
    let cards = document.querySelectorAll('.card');

    index++;
    if (index >= cards.length) index = 0;

    cards.forEach(function(card, i) {
        let offset = i - index;

        card.style.transform =
            'translateY(' + (offset * 60) + 'px) scale(' + (1 - Math.abs(offset) * 0.2) + ')';

        card.style.opacity = 1 - Math.abs(offset) * 0.3;

        card.classList.remove('active');

        if (offset === 0) {
            card.classList.add('active');
        }
    });

    setTimeout(c1, 1200);
}

setTimeout(c1, 1000);
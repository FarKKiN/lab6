document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт полностью загружен');
    
    // Анимация для карточек
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.5s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });
});


const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Форма отправлена! (Это демо, данные никуда не отправляются)');
        this.reset();
    });
}

/* Код галереи Task */
var taskCurrentIndex = 0;
var taskImagesList = ["../images/i1.webp", "../images/i2.jpeg", "../images/i3.jpeg"];

window.taskChangeImage = function(n) {
    taskCurrentIndex += n;
    if (taskCurrentIndex >= taskImagesList.length) taskCurrentIndex = 0;
    if (taskCurrentIndex < 0) taskCurrentIndex = taskImagesList.length - 1;
    taskApplyUpdate();
};

window.taskSetImage = function(index) {
    taskCurrentIndex = index;
    taskApplyUpdate();
};

function taskApplyUpdate() {
    var mainImg = document.getElementById('task-current-img');
    var thumbs = document.querySelectorAll('.task-thumb');
    if (mainImg) {
        mainImg.src = taskImagesList[taskCurrentIndex];
    }
    for (var i = 0; i < thumbs.length; i++) {
        thumbs[i].classList.toggle('active', i === taskCurrentIndex);
    }
}

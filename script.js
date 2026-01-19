// Инициализация переменных
let currentPage = 1;
const totalPages = 3;
const correctAnswer = "день рождения";
let answerSubmitted = false;

// Элементы DOM
const answerInput = document.getElementById('answer-input');
const submitButton = document.getElementById('submit-answer');
const secretLink = document.getElementById('secret-link');
const prevPageBtn = document.getElementById('prev-page');
const nextPageBtn = document.getElementById('next-page');
const currentPageSpan = document.getElementById('current-page');
const pages = document.querySelectorAll('.page');
const giftTemplate = document.getElementById('gift-template');
const modalGift = document.getElementById('modal-gift');

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Показываем первую страницу книжки
    showPage(currentPage);
    
    // Обработчик для кнопки ответа
    submitButton.addEventListener('click', checkAnswer);
    
    // Обработчик для поля ввода (можно отвечать по Enter)
    answerInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
    
    // Обработчики для перелистывания страниц книжки
    prevPageBtn.addEventListener('click', goToPrevPage);
    nextPageBtn.addEventListener('click', goToNextPage);
    
    // Клик по подсказке для автозаполнения
    document.querySelector('.hint-answer').addEventListener('click', function() {
        answerInput.value = correctAnswer;
        answerInput.focus();
    });
    
    // Инициализация подсказки в поле ввода
    answerInput.placeholder = "Попробуй ввести 'день рождения'";
});

// Функция проверки ответа
function checkAnswer() {
    const userAnswer = answerInput.value.trim().toLowerCase();
    
    if (!userAnswer) {
        showAlert('Введи ответ в поле!', 'warning');
        answerInput.focus();
        return;
    }
    
    if (userAnswer === correctAnswer) {
        // Правильный ответ
        answerSubmitted = true;
        
        // Активируем секретную ссылку
        secretLink.classList.remove('disabled');
        
        // Показываем праздничные эффекты
        launchConfetti();
        createCelebrationEffects();
        
        // Показываем подарок
        showGift();
        
        // Показываем модальное окно с поздравлением
        const modal = new bootstrap.Modal(document.getElementById('congratulationModal'));
        modal.show();
        
        // Меняем текст кнопки
        submitButton.innerHTML = '<i class="fas fa-check-circle"></i> Ответ принят!';
        submitButton.classList.remove('btn-primary');
        submitButton.classList.add('btn-success');
        submitButton.disabled = true;
        
        // Показываем подарок в модальном окне
        modalGift.innerHTML = createGiftHTML();
        
    } else {
        // Неправильный ответ
        showAlert('Попробуй еще раз! Подсказка: это связано с сегодняшним праздником.', 'danger');
        answerInput.classList.add('is-invalid');
        
        // Через 2 секунды убираем класс ошибки
        setTimeout(() => {
            answerInput.classList.remove('is-invalid');
        }, 2000);
    }
}

// Функция показа подарка
function showGift() {
    giftTemplate.innerHTML = createGiftHTML();
}

// Функция создания HTML для подарка
function createGiftHTML() {
    return `
        <div class="gift-box">
            <div class="gift-lid"></div>
            <div class="gift-ribbon"></div>
            <i class="fas fa-gift"></i>
        </div>
        <p class="text-center mt-2">Твой виртуальный подарок! Открой секретную страницу!</p>
    `;
}

// Функция создания праздничных эффектов
function createCelebrationEffects() {
    const celebrationArea = document.getElementById('celebration-area');
    
    // Создаем элементы конфетти
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Случайный цвет
        const colors = ['#ff66b2', '#ffcc00', '#33ccff', '#ff6666', '#66ff66'];
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Случайная позиция и размер
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.width = Math.random() * 15 + 10 + 'px';
        confetti.style.height = Math.random() * 15 + 10 + 'px';
        
        // Анимация
        confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
        confetti.style.animationDelay = Math.random() * 2 + 's';
        
        celebrationArea.appendChild(confetti);
        
        // Удаляем элемент после анимации
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
    
    // Добавляем звуковой эффект (если браузер позволяет)
    playCelebrationSound();
}

// Функция для запуска конфетти (библиотека)
function launchConfetti() {
    // Запускаем конфетти из библиотеки
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff66b2', '#ffcc00', '#33ccff', '#ff6666', '#66ff66']
    });
    
    // Дополнительный выстрел через 500мс
    setTimeout(() => {
        confetti({
            particleCount: 100,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff66b2', '#ffcc00', '#33ccff']
        });
    }, 500);
    
    // Еще один выстрел с другой стороны
    setTimeout(() => {
        confetti({
            particleCount: 100,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff66b2', '#ffcc00', '#33ccff']
        });
    }, 1000);
}

// Функция воспроизведения звука (если разрешено)
function playCelebrationSound() {
    // Создаем аудио контекст для браузеров, которые требуют взаимодействия пользователя
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // До
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // Ми
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // Соль
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log("Аудио контекст не поддерживается или заблокирован");
    }
}

// Функция показа уведомления
function showAlert(message, type) {
    // Создаем элемент уведомления
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.role = 'alert';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Вставляем перед первым блоком
    const firstCard = document.querySelector('.question-card');
    firstCard.parentNode.insertBefore(alertDiv, firstCard);
    
    // Автоматически скрываем через 5 секунд
    setTimeout(() => {
        const bsAlert = new bootstrap.Alert(alertDiv);
        bsAlert.close();
    }, 5000);
}

// Функции для управления книжкой
function showPage(pageNumber) {
    // Скрываем все страницы
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Показываем нужную страницу
    const pageToShow = document.querySelector(`.page-${pageNumber}`);
    if (pageToShow) {
        pageToShow.classList.add('active');
        currentPageSpan.textContent = pageNumber;
        
        // Обновляем состояние кнопок
        prevPageBtn.disabled = (pageNumber === 1);
        nextPageBtn.disabled = (pageNumber === totalPages);
    }
}

function goToPrevPage() {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
    }
}

function goToNextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        showPage(currentPage);
    }
}
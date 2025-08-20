import '../scss/index.scss';

let count = 0;
const imp = ['default', 'important', 'so-so'];

document.addEventListener('DOMContentLoaded', function() {
  const importanceButton = document.querySelector('.button-importance');
  
  if (importanceButton) {
    importanceButton.addEventListener('click', ({target}) => {
      count += 1;
      if (count >= imp.length) {
        count = 0;
      }

      for (let i = 0; i < imp.length; i++) {
        if (count === i) {
          target.classList.add(imp[i]);
        } else {
          target.classList.remove(imp[i]);
        }
      }
    });
  }

  // Добавляем функциональность для всплывающих окон
  const taskButtons = document.querySelectorAll('.tasks__button');
  taskButtons.forEach(button => {
    button.addEventListener('click', function() {
      const popup = this.parentElement.querySelector('.popup');
      if (popup) {
        popup.classList.toggle('popup_active');
      }
    });
  });

  // Закрытие модального окна
  const modalOverlay = document.querySelector('.modal-overlay');
  const closeModalButton = document.querySelector('.modal-delete__close-button');
  const cancelModalButton = document.querySelector('.modal-delete__cancel-button');

  if (closeModalButton) {
    closeModalButton.addEventListener('click', () => {
      modalOverlay.style.display = 'none';
    });
  }

  if (cancelModalButton) {
    cancelModalButton.addEventListener('click', () => {
      modalOverlay.style.display = 'none';
    });
  }

  // Функциональность кнопок старт/стоп
  const startButton = document.querySelector('.button-primary');
  const stopButton = document.querySelector('.button-secondary');

  if (startButton && stopButton) {
    startButton.addEventListener('click', () => {
      startButton.classList.add('hidden');
      stopButton.classList.remove('hidden');
      // Здесь будет логика таймера
    });

    stopButton.addEventListener('click', () => {
      stopButton.classList.add('hidden');
      startButton.classList.remove('hidden');
      // Здесь будет остановка таймера
    });
  }
});
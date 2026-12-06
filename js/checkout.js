document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('orderForm');
    const successModalEl = document.getElementById('successModal');
    const successModal = new bootstrap.Modal(successModalEl);

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        event.stopPropagation();

        // Проверка только на заполненность обязательных полей + чекбокс
        if (form.checkValidity()) {
            const name = document.getElementById('firstName').value.trim();
            const phone = document.getElementById('phone').value.trim();

            // Подставляем данные в модальное окно
            document.getElementById('modalName').textContent = name;
            document.getElementById('modalPhone').textContent = phone;

            // Показываем модальное окно
            successModal.show();

            // Сброс формы и классов валидации
            form.reset();
            form.classList.remove('was-validated');
        } else {
            // Показываем ошибки
            form.classList.add('was-validated');
        }
    });
});
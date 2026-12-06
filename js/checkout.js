document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('orderForm');
    const openPrivacyBtn = document.getElementById('openPrivacy');

    function showPrivacyModal() {
        const privacyHTML = `
            <div class="modal fade" id="privacyModal" tabindex="-1" aria-labelledby="privacyModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
                    <div class="modal-content rounded-4 shadow">
                        <div class="modal-header">
                            <h2 class="modal-title fs-5" id="privacyModalLabel">Политика конфиденциальности</h2>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Закрыть"></button>
                        </div>
                        <div class="modal-body">
                            <p>Настоящая политика конфиденциальности разработана в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных» и описывает, как мы собираем, используем и защищаем ваши персональные данные при оформлении заказа на нашем сайте.</p>
                            <h3 class="fs-6 mt-4">1. Какие данные мы собираем</h3>
                            <p>Мы запрашиваем только те данные, которые необходимы для выполнения заказа: имя, номер телефона и (по желанию) адрес доставки.</p>
                            <h3 class="fs-6 mt-4">2. Как мы используем данные</h3>
                            <p>Ваши данные используются исключительно для связи с вами по вопросам заказа, уточнения деталей и организации доставки. Мы не передаём их третьим лицам и не используем для рассылок без вашего согласия.</p>
                            <h3 class="fs-6 mt-4">3. Защита данных</h3>
                            <p>Мы принимаем разумные меры для защиты ваших данных от несанкционированного доступа в соответствии с требованиями законодательства РФ. Доступ к данным имеют только сотрудники, участвующие в обработке заказа.</p>
                            <h3 class="fs-6 mt-4">4. Ваши права</h3>
                            <p>В соответствии со ст. 14 Федерального закона № 152-ФЗ вы имеете право в любой момент запросить удаление или изменение ваших персональных данных, а также отозвать согласие на их обработку, связавшись с нами по телефону или электронной почте, указанным в подвале сайта.</p>
                            <p class="mt-4 mb-0">Нажимая «Согласен», вы подтверждаете, что ознакомлены с настоящей политикой и даёте согласие на обработку ваших персональных данных в соответствии с Федеральным законом № 152-ФЗ.</p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn my-btn w-100" data-bs-dismiss="modal">Согласен</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const old = document.getElementById('privacyModal');
        if (old) old.remove();

        document.body.insertAdjacentHTML('beforeend', privacyHTML);
        const modalElement = document.getElementById('privacyModal');
        const modal = new bootstrap.Modal(modalElement);
        modal.show();

        modalElement.addEventListener('hidden.bs.modal', function () {
            modalElement.remove();
        });
    }

    // Открытие политики по клику на ссылку
    openPrivacyBtn.addEventListener('click', function (event) {
        event.preventDefault();
        showPrivacyModal();
    });

    // ---------- ОТПРАВКА ФОРМЫ ----------
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        event.stopPropagation();

        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return;
        }

        const name = document.getElementById('firstName').value.trim();
        const phone = document.getElementById('phone').value.trim();

        const successHTML = `
            <div class="modal fade" id="successModal" tabindex="-1" aria-labelledby="successModalLabel" aria-hidden="true">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content rounded-4 shadow">
                        <div class="modal-body p-5 text-center">
                            <h2 class="fw-bold mb-3" id="successModalLabel">Заявка отправлена!</h2>
                            <p class="mb-2">Спасибо, <strong>${name}</strong>!</p>
                            <p class="mb-2">Мы получили ваш номер: <strong>${phone}</strong>.</p>
                            <p class="mb-4">Наш менеджер свяжется с вами в ближайшее время.</p>
                            <button type="button" class="btn btn-lg my-btn w-100" data-bs-dismiss="modal">Хорошо</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const old = document.getElementById('successModal');
        if (old) old.remove();

        document.body.insertAdjacentHTML('beforeend', successHTML);
        const modalElement = document.getElementById('successModal');
        const modal = new bootstrap.Modal(modalElement);
        modal.show();

        modalElement.addEventListener('hidden.bs.modal', function () {
            form.reset();
            form.classList.remove('was-validated');
            modalElement.remove();
        });
    });
});

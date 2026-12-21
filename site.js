document.addEventListener('DOMContentLoaded', function () {
    const form = document.forms[0];

    if (!form) return;

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        console.log('Данные формы:', data);

        if (!data.name || data.name.trim().length < 2) {
            Swal.fire({
                icon: 'error',
                title: 'Ошибка',
                text: 'Введите корректное имя (минимум 2 символа).'
            });
            return;
        }

        if (!data.email || !data.email.includes('@')) {
            Swal.fire({
                icon: 'error',
                title: 'Ошибка',
                text: 'Введите корректный e-mail.'
            });
            return;
        }

        const tickets = Number(data.tickets);
        if (!data.tickets || isNaN(tickets) || tickets <= 0) {
            Swal.fire({
                icon: 'error',
                title: 'Ошибка',
                text: 'Количество билетов должно быть положительным числом.'
            });
            return;
        }

        Swal.fire({
            icon: 'success',
            title: 'Вы записаны!',
            text: 'Ждём вас на сеансе в киноклубе.'
        });

        form.reset();
    });
});
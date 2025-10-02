document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData
            });

            const result = await response.json();
            if (result.success) {
                formMessage.textContent = result.message;
                formMessage.className = 'success';
                form.reset();
            } else {
                formMessage.textContent = result.message;
                formMessage.className = 'error';
            }
        } catch (error) {
            formMessage.textContent = 'حدث خطأ غير متوقع. يرجى المحاولة لاحقاً.';
            formMessage.className = 'error';
        }
    });
});

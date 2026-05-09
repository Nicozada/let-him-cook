/* formulario */
document.addEventListener("DOMContentLoaded", function() {
    const formNewsletter = document.getElementById('form-newsletter');
    const emailInput = document.getElementById('email-input');

    if (formNewsletter) {
        formNewsletter.addEventListener("submit", function(event) {
            event.preventDefault(); // Impede o recarregamento da página

            const email = emailInput.value;

            alert(`Obrigado,\nNovidades serão enviadas para: ${email}`);
            emailInput.value = "";
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");

    if (!form) return;


    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const project = document.getElementById("project").value;
        const message = document.getElementById("message").value.trim();


        if (!name || !email || !message) {

            status.textContent =
                "ERRO: preencha os campos obrigatórios.";

            status.style.color = "#ff3030";

            return;
        }


        const subject =
            `Projeto — ${name}`;

        const body =
            `Olá, João!%0D%0A%0D%0A` +
            `Nome: ${name}%0D%0A` +
            `E-mail: ${email}%0D%0A` +
            `Projeto: ${project || "Não informado"}%0D%0A%0D%0A` +
            `Mensagem:%0D%0A${message}`;


        const mailto =
            `mailto:saleirodevcontato.dev@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;


        status.textContent =
            "ABRINDO CLIENTE DE E-MAIL...";

        status.style.color = "#54e38e";


        setTimeout(() => {

            window.location.href = mailto;

        }, 500);

    });

});
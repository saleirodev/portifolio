// SALEIRO.DEV — SOBRE

document.addEventListener("DOMContentLoaded", () => {

    console.log(
        "%c⚠ ARQUIVO RESTRITO",
        "color: #ff3030; font-size: 18px; font-weight: bold;"
    );

    console.log(
        "%cSe você encontrou isso, provavelmente também deveria estar programando.",
        "color: #888; font-size: 12px;"
    );


    // Pequeno efeito de entrada nos elementos

    const elements = document.querySelectorAll(
        ".criminal-file, .personality, .evidence, .disclaimer"
    );

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );


    elements.forEach((element) => {

        element.style.opacity = "0";
        element.style.transform = "translateY(25px)";
        element.style.transition = "opacity .7s ease, transform .7s ease";

        observer.observe(element);

    });


    // Data do sistema

    const now = new Date();

    console.log(
        `Sistema acessado em ${now.toLocaleString("pt-BR")}`
    );

});
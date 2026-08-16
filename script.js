/* =========================================================
   SALEIRO.DEV
   Script principal

   Feitos por mim.
   Nunca esquecidos por você.
========================================================= */


/* =========================================================
   ENTRADA DO SITE
========================================================= */

const botaoEntrar = document.getElementById("entrar");
const telaEntrada = document.getElementById("entrada");
const site = document.getElementById("site");


if (botaoEntrar && telaEntrada && site) {

    botaoEntrar.addEventListener("click", () => {

        telaEntrada.classList.add("saida");

        setTimeout(() => {

            site.classList.add("ativo");

        }, 500);

    });

}


/* =========================================================
   ANIMAÇÃO AO ROLAR A PÁGINA
========================================================= */

/*
   Tudo que aparecer nesta lista recebe a animação
   de entrada quando chegar na tela.
*/

const elementos = document.querySelectorAll(
    [
        ".manifesto",
        ".universo-card",
        ".destaque",
        ".precos",
        ".preco-card",
        ".assinatura",
        ".estado",
        ".final"
    ].join(", ")
);


elementos.forEach((elemento) => {

    elemento.classList.add("revelar");

});


const observador = new IntersectionObserver(
    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visivel");

                /*
                   Depois de revelar o elemento, paramos de
                   observá-lo. Assim a animação não fica
                   reiniciando toda vez que o usuário sobe
                   e desce a página.
                */

                observador.unobserve(entrada.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


elementos.forEach((elemento) => {

    observador.observe(elemento);

});


/* =========================================================
   COPIAR PIX
========================================================= */

const botaoPix = document.getElementById("copiarPix");


/*
   ATENÇÃO:
   Esta é a chave PIX atualmente configurada no seu
   script original.

   O e-mail de contato do site é outra coisa.
*/

const chavePix = "saleiro.dev@gmail.com";


if (botaoPix) {

    botaoPix.addEventListener(
        "click",
        async () => {

            try {

                await navigator.clipboard.writeText(chavePix);

                botaoPix.innerHTML =
                    "chave copiada ✓";


                setTimeout(() => {

                    botaoPix.innerHTML =
                        "copiar chave";

                }, 2500);


            } catch (erro) {

                /*
                   Fallback para navegadores onde o
                   clipboard não estiver disponível.
                */

                try {

                    const campo =
                        document.createElement("textarea");

                    campo.value = chavePix;

                    campo.style.position = "fixed";
                    campo.style.opacity = "0";

                    document.body.appendChild(campo);

                    campo.focus();
                    campo.select();

                    document.execCommand("copy");

                    campo.remove();

                    botaoPix.innerHTML =
                        "chave copiada ✓";


                    setTimeout(() => {

                        botaoPix.innerHTML =
                            "copiar chave";

                    }, 2500);


                } catch (erroFallback) {

                    botaoPix.innerHTML =
                        "erro ao copiar";


                    setTimeout(() => {

                        botaoPix.innerHTML =
                            "copiar chave";

                    }, 2500);

                }

            }

        }
    );

}


/* =========================================================
   EFEITO DE CURSOR
========================================================= */

const cursor = document.createElement("div");

cursor.classList.add("cursor-saleiro");

document.body.appendChild(cursor);


document.addEventListener(
    "mousemove",
    (evento) => {

        cursor.style.left =
            evento.clientX + "px";

        cursor.style.top =
            evento.clientY + "px";

    }
);


/*
   Links e botões ativam o estado maior do cursor.
*/

const links = document.querySelectorAll(
    "a, button"
);


links.forEach((item) => {

    item.addEventListener(
        "mouseenter",
        () => {

            cursor.classList.add("ativo");

        }
    );


    item.addEventListener(
        "mouseleave",
        () => {

            cursor.classList.remove("ativo");

        }
    );

});


/* =========================================================
   ANO AUTOMÁTICO
========================================================= */

const anoAtual = document.querySelector(
    ".ano-atual"
);


if (anoAtual) {

    anoAtual.textContent =
        new Date().getFullYear();

}


/* =========================================================
   PREÇOS
========================================================= */

/*
   Os cards de preço não precisam de um sistema complexo
   de JavaScript.

   O CSS cuida da interação visual.

   Aqui deixamos apenas uma pequena identificação
   para o console e possíveis expansões futuras.
*/

const cardsPrecos = document.querySelectorAll(
    ".preco-card"
);


if (cardsPrecos.length) {

    console.log(
        `SALEIRO.DEV — ${cardsPrecos.length} opções de serviço carregadas.`
    );

}


/* =========================================================
   EFEITO DOS LINKS DE PREÇO
========================================================= */

/*
   Permite que os links dos cards funcionem normalmente
   com a navegação do site.

   Não impedimos o comportamento padrão do <a>.
*/

const linksPrecos = document.querySelectorAll(
    ".preco-card a"
);


linksPrecos.forEach((link) => {

    link.addEventListener(
        "click",
        () => {

            console.log(
                `Serviço selecionado: ${link.textContent.trim()}`
            );

        }
    );

});


/* =========================================================
   SCROLL SUAVE PARA LINKS INTERNOS
========================================================= */

/*
   Caso o novo Index possua links como:

   #sobre
   #precos
   #contato

   o navegador já faz isso normalmente, mas este bloco
   garante um comportamento suave e consistente.
*/

const linksInternos = document.querySelectorAll(
    'a[href^="#"]'
);


linksInternos.forEach((link) => {

    link.addEventListener(
        "click",
        (evento) => {

            const destino =
                link.getAttribute("href");


            if (
                !destino ||
                destino === "#"
            ) {
                return;
            }


            const elementoDestino =
                document.querySelector(destino);


            if (!elementoDestino) {
                return;
            }


            evento.preventDefault();


            elementoDestino.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }
    );

});


/* =========================================================
   CONSOLE PERSONALIZADO
========================================================= */

console.log(
`
███████╗ █████╗ ██╗     ███████╗██╗██████╗  ██████╗
██╔════╝██╔══██╗██║     ██╔════╝██║██╔══██╗██╔═══██╗
███████╗███████║██║     █████╗  ██║██████╔╝██║   ██║
╚════██║██╔══██║██║     ██╔══╝  ██║██╔══██╗██║   ██║
███████║██║  ██║███████╗███████╗██║██║  ██║╚██████╔╝
╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝╚═╝╚═╝  ╚═════╝


SALEIRO.DEV

Se você abriu o console,
provavelmente está procurando algo.

Boa escolha.

---

PREÇOS: carregados.
UNIVERSO: carregado.
DOM: carregado.
SISTEMA: online.
`
);


/* =========================================================
   FUTURO
========================================================= */

/*
   - Stevie AI
   - Easter eggs
   - comandos secretos
   - interações especiais
   - sistema de orçamento
   - formulário de contato
*/
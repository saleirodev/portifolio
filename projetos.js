document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       ELEMENTOS
       ===================================================== */

    const botoesPasta =
        document.querySelectorAll(".icone-pasta");

    const janela =
        document.getElementById("janela");

    const fechar =
        document.getElementById("fecharJanela");

    const titulo =
        document.getElementById("tituloJanela");

    const conteudo =
        document.getElementById("conteudoJanela");

    const alerta =
        document.getElementById("alerta");

    const tituloAlerta =
        document.getElementById("tituloAlerta");

    const textoAlerta =
        document.getElementById("textoAlerta");

    const mensagem =
        document.getElementById("mensagemSistema");

    const pesquisa =
        document.getElementById("pesquisa");

    const arquivos =
        document.querySelectorAll(".arquivo");



    /* =====================================================
       ABRIR PASTAS
       ===================================================== */

    botoesPasta.forEach((botao) => {

        botao.addEventListener("click", () => {

            const projeto =
                botao.dataset.projeto;


            if (projeto === "dom") {

                abrirJanela(
                    "DOM_MARTINS",
                    `
                    <h2>DOM MARTINS</h2>

                    <p>
                        Site e sistema desenvolvido
                        para a DOM MARTINS BARBEARIA.
                    </p>

                    <p>
                        Projeto com apresentação das
                        unidades, serviços, agendamento
                        e experiência personalizada.
                    </p>

                    <br>

                    <strong>
                        HTML · CSS · JAVASCRIPT · IA
                    </strong>

                    <br><br>

                    <button
                        class="abrir-site"
                        id="abrirDom"
                    >
                        abrir projeto ↗
                    </button>
                    `
                );


                setTimeout(() => {

                    const abrir =
                        document.getElementById(
                            "abrirDom"
                        );


                    if (abrir) {

                        abrir.addEventListener(
                            "click",
                            () => {

                                
                                https://saleirodev.github.io/dom-martins-barbearia/
                                 

                                window.open(
                                    "https://saleirodev.github.io/dom-martins-barbearia/",
                                    "_blank"
                                );

                            }
                        );

                    }

                }, 50);

            }



            else if (projeto === "lab") {

                abrirJanela(
                    "LABORATORIO",
                    `
                    <h2>LABORATÓRIO</h2>

                    <p>
                        Um espaço para experimentos,
                        ideias estranhas e projetos
                        que talvez não devessem funcionar.
                    </p>

                    <p>
                        Esta pasta ainda está em construção.
                    </p>

                    <br>

                    <strong>
                        STATUS: EM DESENVOLVIMENTO
                    </strong>
                    `
                );

            }



            else if (projeto === "secreto") {

                mostrarAlerta(
                    "ACESSO NEGADO",
                    "Você ainda não possui autorização para abrir este arquivo."
                );

            }



            else if (projeto === "nao-abrir") {

                abrirJanela(
                    "NAO_ABRIR.txt",
                    `
                    <h2>você abriu.</h2>

                    <p>
                        literalmente estava escrito
                        "não abrir".
                    </p>

                    <p>
                        parabéns.
                    </p>

                    <br>

                    <strong>
                        comportamento registrado.
                    </strong>
                    `
                );

            }

        });

    });



    /* =====================================================
       JANELA
       ===================================================== */

    function abrirJanela(nome, html) {

        titulo.textContent =
            nome;

        conteudo.innerHTML =
            html;

        janela.classList.add(
            "aberta"
        );

        mensagem.textContent =
            `abrindo ${nome}...`;

    }


    fechar.addEventListener(
        "click",
        () => {

            janela.classList.remove(
                "aberta"
            );

            mensagem.textContent =
                "pronto.";

        }
    );



    /* =====================================================
       ALERTA
       ===================================================== */

    function mostrarAlerta(tituloTexto, mensagemTexto) {

        tituloAlerta.textContent =
            tituloTexto;

        textoAlerta.textContent =
            mensagemTexto;

        alerta.classList.add(
            "mostrar"
        );


        setTimeout(() => {

            alerta.classList.remove(
                "mostrar"
            );

        }, 2800);

    }



    /* =====================================================
       PESQUISA
       ===================================================== */

    pesquisa.addEventListener(
        "input",
        () => {

            const termo =
                pesquisa.value
                    .toLowerCase()
                    .trim();


            arquivos.forEach((arquivo) => {

                const nome =
                    arquivo.dataset.nome;


                if (
                    nome.includes(termo)
                    ||
                    termo === ""
                ) {

                    arquivo.style.display =
                        "";

                }

                else {

                    arquivo.style.display =
                        "none";

                }

            });

        }
    );



    /* =====================================================
       BOTÃO INÍCIO
       ===================================================== */

    document
        .getElementById("inicio")
        .addEventListener(
            "click",
            () => {

                window.location.href =
                    "index.html";

            }
        );



    /* =====================================================
       BOTÃO VOLTAR
       ===================================================== */

    document
        .getElementById("voltar")
        .addEventListener(
            "click",
            () => {

                history.back();

            }
        );



    /* =====================================================
       BOTÃO AVANÇAR
       ===================================================== */

    document
        .getElementById("avancar")
        .addEventListener(
            "click",
            () => {

                history.forward();

            }
        );



    /* =====================================================
       ESC FECHA JANELAS
       ===================================================== */

    document.addEventListener(
        "keydown",
        (evento) => {

            if (
                evento.key === "Escape"
            ) {

                janela.classList.remove(
                    "aberta"
                );

                alerta.classList.remove(
                    "mostrar"
                );

            }

        }
    );


});
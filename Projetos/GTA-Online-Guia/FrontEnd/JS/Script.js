/* ========================================
   GTA ONLINE — GUIA
   Script principal do site
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {
    destacarPaginaAtual();
    configurarMenuMobile();
    configurarHeaderAoRolar();
    criarBotaoVoltarAoTopo();
    configurarFormularioContato();
    configurarAnimacaoDasSecoes();
    preencherAnoAtual();
});


/* ========================================
   1. DESTACAR A PÁGINA ATUAL NO MENU
   ======================================== */

function destacarPaginaAtual() {
    const paginaAtual = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".menu a").forEach((link) => {
        if (link.getAttribute("href") === paginaAtual) {
            link.classList.add("ativo");
            link.setAttribute("aria-current", "page");
        }
    });
}


/* ========================================
   2. MENU MOBILE (botão ☰)
   ======================================== */

function configurarMenuMobile() {
    const botao = document.querySelector(".menu-botao");
    const menu = document.getElementById("menu");
    if (!botao || !menu) return;

    function abrirOuFechar(abrir) {
        menu.classList.toggle("aberto", abrir);
        botao.setAttribute("aria-expanded", abrir);
        botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
        botao.textContent = abrir ? "✕" : "☰";
    }

    botao.addEventListener("click", () => {
        abrirOuFechar(!menu.classList.contains("aberto"));
    });

    // Fecha ao clicar em um link do menu
    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => abrirOuFechar(false));
    });

    // Fecha com a tecla Esc
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && menu.classList.contains("aberto")) {
            abrirOuFechar(false);
            botao.focus();
        }
    });

    // Fecha ao clicar fora do menu
    document.addEventListener("click", (evento) => {
        if (!menu.contains(evento.target) && !botao.contains(evento.target)) {
            abrirOuFechar(false);
        }
    });
}


/* ========================================
   3. HEADER MUDA DE ESTILO AO ROLAR
   ======================================== */

function configurarHeaderAoRolar() {
    const header = document.querySelector(".topo");
    if (!header) return;

    const atualizar = () => header.classList.toggle("rolado", window.scrollY > 20);

    window.addEventListener("scroll", atualizar, { passive: true });
    atualizar();
}


/* ========================================
   4. BOTÃO "VOLTAR AO TOPO"
   Criado pelo JavaScript para não precisar
   repetir o HTML em todas as páginas.
   ======================================== */

function criarBotaoVoltarAoTopo() {
    const botao = document.createElement("button");
    botao.className = "voltar-topo";
    botao.type = "button";
    botao.textContent = "↑";
    botao.setAttribute("aria-label", "Voltar ao topo");
    document.body.appendChild(botao);

    botao.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const atualizar = () => botao.classList.toggle("mostrar", window.scrollY > 500);

    window.addEventListener("scroll", atualizar, { passive: true });
    atualizar();
}


/* ========================================
   5. FORMULÁRIO DE CONTATO
   ======================================== */

const LIMITE_MENSAGEM = 500;

// Regras de cada campo: a função devolve a mensagem de erro, ou "" se estiver certo
const regras = {
    nome: (valor) => valor.length < 3 ? "Digite pelo menos 3 letras." : "",
    email: (valor) => emailValido(valor) ? "" : "Digite um e-mail válido (ex.: nome@email.com).",
    mensagem: (valor) => {
        if (valor.length < 10) return "A mensagem precisa de pelo menos 10 caracteres.";
        if (valor.length > LIMITE_MENSAGEM) return `A mensagem pode ter no máximo ${LIMITE_MENSAGEM} caracteres.`;
        return "";
    },
};

function configurarFormularioContato() {
    const formulario = document.querySelector(".formulario-contato");
    if (!formulario) return;

    const botaoEnviar = formulario.querySelector("button[type='submit']");
    const campoMensagem = formulario.elements.mensagem;
    const contador = document.getElementById("contador");

    // Contador de caracteres da mensagem
    function atualizarContador() {
        const total = campoMensagem.value.length;
        contador.textContent = `${total}/${LIMITE_MENSAGEM}`;
        contador.style.color = total > LIMITE_MENSAGEM ? "var(--cor-alerta)" : "";
    }

    campoMensagem.addEventListener("input", atualizarContador);
    atualizarContador();

    // Valida cada campo quando o usuário sai dele, e limpa o erro enquanto digita
    Object.keys(regras).forEach((nomeCampo) => {
        const campo = formulario.elements[nomeCampo];
        campo.addEventListener("blur", () => validarCampo(campo));
        campo.addEventListener("input", () => {
            if (campo.closest(".campo").classList.contains("erro")) validarCampo(campo);
        });
    });

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault(); // impede a página de recarregar

        const campos = Object.keys(regras).map((nome) => formulario.elements[nome]);
        const todosValidos = campos.map(validarCampo).every(Boolean);

        if (!todosValidos) {
            // Leva o usuário até o primeiro campo com erro
            formulario.querySelector(".campo.erro input, .campo.erro textarea").focus();
            return;
        }

        // Simula o envio (o site não tem servidor para receber a mensagem)
        const nome = formulario.elements.nome.value.trim().split(" ")[0];
        botaoEnviar.disabled = true;
        botaoEnviar.textContent = "Enviando...";

        setTimeout(() => {
            mostrarToast(`Valeu, ${nome}! Mensagem enviada com sucesso. ✅`);
            formulario.reset();
            atualizarContador();
            botaoEnviar.disabled = false;
            botaoEnviar.textContent = "Enviar mensagem";
        }, 1200);
    });
}

// Mostra ou esconde o erro de um campo. Devolve true se o campo estiver válido.
function validarCampo(campo) {
    const mensagemErro = regras[campo.name](campo.value.trim());
    const grupo = campo.closest(".campo");

    grupo.classList.toggle("erro", mensagemErro !== "");
    grupo.querySelector(".campo-erro").textContent = mensagemErro;
    campo.setAttribute("aria-invalid", mensagemErro !== "");

    return mensagemErro === "";
}

function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


/* ========================================
   6. TOAST (notificação no canto da tela)
   ======================================== */

let temporizadorToast;

function mostrarToast(texto, duracao = 3500) {
    const toast = document.querySelector(".toast");
    if (!toast) return;

    toast.textContent = texto;
    toast.classList.add("mostrar");

    clearTimeout(temporizadorToast);
    temporizadorToast = setTimeout(() => toast.classList.remove("mostrar"), duracao);
}


/* ========================================
   7. ANIMAÇÃO DOS ELEMENTOS AO ROLAR
   ======================================== */

function configurarAnimacaoDasSecoes() {
    const prefereMenosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefereMenosMovimento || !("IntersectionObserver" in window)) return;

    const elementos = document.querySelectorAll(".secao-titulo, .card, .dica, .contato > *");

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;

            const elemento = entrada.target;
            elemento.classList.add("visivel");
            observador.unobserve(elemento);

            // Quando a animação termina, tira as classes para não atrapalhar o hover dos cards
            elemento.addEventListener("transitionend", () => {
                elemento.classList.remove("revelar", "visivel");
                elemento.style.transitionDelay = "";
            }, { once: true });
        });
    }, { threshold: 0.15 });

    elementos.forEach((elemento, indice) => {
        elemento.classList.add("revelar");
        // Pequeno atraso entre os cards, para aparecerem um depois do outro
        elemento.style.transitionDelay = `${(indice % 3) * 100}ms`;
        observador.observe(elemento);
    });
}


/* ========================================
   8. ANO ATUAL NO RODAPÉ
   ======================================== */

function preencherAnoAtual() {
    const ano = document.getElementById("ano");
    if (ano) ano.textContent = new Date().getFullYear();
}

// #region Autodigit

const frases = [
    "Tecnologia do futuro",
    "Futuros devs",
    "Inovação em site",
    "HTML,CSS e Javascript"
];

const el = document.getElementById('autodigit');

const VELOCIDADE_DIGITACAO = 70;   // ms por caractere ao escrever
const VELOCIDADE_APAGAR = 35;      // ms por caractere ao apagar
const PAUSA_FRASE = 1800;          // pausa com frase completa
const PAUSA_PROXIMA = 400;         // pausa antes de escrever a próxima

let fraseAtual = 0;
let charAtual = 0;
let apagando = false;

function loop() {
    const textoAlvo = frases[fraseAtual];

    if (!apagando) {
        charAtual++;
        el.textContent = textoAlvo.slice(0, charAtual);

        if (charAtual === textoAlvo.length) {
            apagando = true;
            setTimeout(loop, PAUSA_FRASE);
            return;
        }
        setTimeout(loop, VELOCIDADE_DIGITACAO);
    } else {
        charAtual--;
        el.textContent = textoAlvo.slice(0, charAtual);

        if (charAtual === 0) {
            apagando = false;
            fraseAtual = (fraseAtual + 1) % frases.length;
            setTimeout(loop, PAUSA_PROXIMA);
            return;
        }
        setTimeout(loop, VELOCIDADE_APAGAR);
    }
}

loop();




// #endregion

// #region swiper

const swiperEl = document.querySelector('swiper-container');
Object.assign(swiperEl, {
    slidesPerView: 1,

    // Habilidade o autoplay
    autoplay: true,

    // Habilidade o loop
    loop: true,

    spaceBetween: 10,
    pagination: {
        clickable: true,
    },
    breakpoints: {
        640: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 40,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 50,
        },
    },
});
swiperEl.initialize();



// #endregion








// #region menu hamburguer RESPONSIVO

// Seleciona o icone do hamburger pelo id que colocamos no HTML
const menuIcon = document.getElementById('menu-icon');

// Seleciona o nav ( o menu com os links) que fica dentro do header
const nav = document.querySelector(' header nav');

// Quando houver o click no icone do header a função executa ativando o nav
menuIcon.addEventListener('click', () => {

    // Liga ou desliga a class ativo no nav (é ela que faz o manu aparecer/sumir no media.css)
    nav.classList.toggle('ativo');

    // troca o icone de hamburger para X quando o menu AbstractRange, e quando volta a fechado

    // Quando estiver desligado
    menuIcon.classList.toggle('bx-menu');

    // Quando estiver ligado
    menuIcon.classList.toggle('bx-x');

});


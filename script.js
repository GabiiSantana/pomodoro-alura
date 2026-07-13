const btnFoco = document.querySelector('.app__card-button--foco');
const btnCurto = document.querySelector('.app__card-button--curto');
const btnLongo = document.querySelector('.app__card-button--longo');
const btnStartPause = document.getElementById('start-pause');

const imagemFoco = document.querySelector('.app__image');
const htmlTag = document.querySelector('html'); 
const txtMainElement = document.querySelector('.app__title');
const txtStrongElement = document.querySelector('.app__title-strong');
const textStartBtn = document.querySelector('#start-pause span')
const imagePlay = document.querySelector('.app__card-primary-butto-icon');
const timerDiv = document.getElementById('timer');

const alternarMusica = document.getElementById('alternar-musica');
const musica = new Audio('/sons/luna-rise-part-one.mp3');
const beep = new Audio('/sons/beep.mp3');
musica.loop = true;

let tempoDecorrido = 1500;
let intervalo = null;


const btns = [
    { btn: btnFoco, contexto: 'foco', textoPrincipal: 'Otimize sua produtividade, ', textoStrong: 'mergulhe no que importa.'},
    { btn: btnCurto, contexto: 'descanso-curto', textoPrincipal: 'Que tal dar uma respirada? ', textoStrong: 'Faça uma pausa curta!'},
    { btn: btnLongo, contexto: 'descanso-longo', textoPrincipal: 'Hora de voltar à superfície. ', textoStrong: 'Faça uma pausa longa.'}
];

btns.forEach(({contexto, btn, textoPrincipal, textoStrong}) => {
    btn.addEventListener('click', () => {
        ativarBtn(btn);
        alterandoContexto(contexto);
        console.log(btn.textContent.toLowerCase())
        if (btn.textContent.toLowerCase() === 'foco') {
            tempoDecorrido = 1500;
        } else if (btn.textContent.toLowerCase() == 'descanso curto') {
            tempoDecorrido = 300;
        } else if (btn.textContent.toLowerCase() == 'descanso longo') {
            tempoDecorrido = 900;
        } else {
            console.log('ERRO')
        }

        timer();

        txtMainElement.innerHTML = `${textoPrincipal}<strong class="app__title-strong">${textoStrong}</strong>`
    });
});

alternarMusica.addEventListener("change", () => {
    if(musica.paused) {
        musica.play();
    } else {
        musica.pause();
    }
})

const contagemRegressiva = () => {
    tempoDecorrido -= 1;
    if (tempoDecorrido <= 0){
        zerar()
        alert('Tempo finalizado!')
        return
    }
    timer()
}

btnStartPause.addEventListener("click", iniciarPausar)
function iniciarPausar() {
    const pausar = new Audio('/sons/pause.mp3');
    if (intervalo) {    
        pausar.play()  
        textStartBtn.textContent = "Começar"
        imagePlay.src = './imagens/play_arrow.png';
        zerar()
        return;
    }
    if(tempoDecorrido <= 5) {
        //beep.play();
    }

    const iniciar = new Audio('/sons/play.wav');
    iniciar.play();
    
    imagePlay.src = './imagens/pause.png';
    textStartBtn.textContent = "Pausar";
    intervalo = setInterval(contagemRegressiva, 1000);
}

function zerar() {
    textStartBtn.textContent = "Começar"
    clearInterval(intervalo)
    intervalo = null
}

function alterandoContexto(contexto) {
    htmlTag.setAttribute('data-contexto', contexto);
    imagemFoco.src = `./imagens/${contexto}.png`;
}

function ativarBtn(btn) {
    btnFoco.classList.remove('active');
    btnCurto.classList.remove('active');
    btnLongo.classList.remove('active');

    btn.classList.add('active');
}

function timer() {
    const tempo = new Date(tempoDecorrido * 1000)
    const tempoFormatado = tempo.toLocaleTimeString('pt-br', {minute: '2-digit', second: '2-digit'})
    timerDiv.innerHTML = `${tempoFormatado}`;
}
timer()
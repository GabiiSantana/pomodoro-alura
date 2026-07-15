// Seleciona os botões de cada modo do temporizador
const btnFoco = document.querySelector('.app__card-button--foco');
const btnCurto = document.querySelector('.app__card-button--curto');
const btnLongo = document.querySelector('.app__card-button--longo');

// Seleciona o botão responsável por iniciar e pausar o timer
const btnStartPause = document.getElementById('start-pause');

// Elementos visuais que serão alterados conforme o contexto
const imagemFoco = document.querySelector('.app__image');
const htmlTag = document.querySelector('html');
const txtMainElement = document.querySelector('.app__title');
const txtStrongElement = document.querySelector('.app__title-strong');

// Elementos do botão de iniciar/pausar
const textStartBtn = document.querySelector('#start-pause span');
const imagePlay = document.querySelector('.app__card-primary-butto-icon');

// Elemento onde o tempo será exibido
const timerDiv = document.getElementById('timer');

// Controle da música ambiente
const alternarMusica = document.getElementById('alternar-musica');
const musica = new Audio('/sons/luna-rise-part-one.mp3');
const beep = new Audio('/sons/beep.mp3');

// Faz a música tocar continuamente quando ativada
musica.loop = true;

// Guarda o tempo atual em segundos
// 1500 segundos = 25 minutos (modo foco)
let tempoDecorrido = 5;

// Guarda o identificador do setInterval
// É usado para saber se o timer está rodando ou pausado
let intervalo = null;

// Array contendo os botões e suas configurações
// Evita repetir código criando um evento para cada botão separadamente
const btns = [
    { 
        btn: btnFoco, 
        contexto: 'foco', 
        textoPrincipal: 'Otimize sua produtividade, ', 
        textoStrong: 'mergulhe no que importa.'
    },
    { 
        btn: btnCurto, 
        contexto: 'descanso-curto', 
        textoPrincipal: 'Que tal dar uma respirada? ', 
        textoStrong: 'Faça uma pausa curta!'
    },
    { 
        btn: btnLongo, 
        contexto: 'descanso-longo', 
        textoPrincipal: 'Hora de voltar à superfície. ', 
        textoStrong: 'Faça uma pausa longa.'
    }
];

// Percorre todos os botões criando um evento de clique para cada um
btns.forEach(({contexto, btn, textoPrincipal, textoStrong}) => {
    btn.addEventListener('click', () => {
        // Marca visualmente o botão selecionado
        ativarBtn(btn);

        // Troca o tema e a imagem conforme o contexto escolhido
        alterandoContexto(contexto);

        // Define o tempo inicial de cada modo
        // Converte o texto do botão para identificar qual botão foi clicado
        console.log(btn.textContent.toLowerCase());

        if (btn.textContent.toLowerCase() === 'foco') {
            tempoDecorrido = 1500; // 25 minutos 1500

        } else if (btn.textContent.toLowerCase() == 'descanso curto') {
            tempoDecorrido = 300; // 5 minutos

        } else if (btn.textContent.toLowerCase() == 'descanso longo') {
            tempoDecorrido = 900; // 15 minutos

        } else {
            console.log('ERRO');
        }

        // Atualiza o tempo mostrado na tela
        timer();

        // Atualiza o texto principal da página
        txtMainElement.innerHTML =  `${textoPrincipal}<strong class="app__title-strong">${textoStrong}</strong>`;
    });
});

// Controle do botão de música
alternarMusica.addEventListener("change", () => {
    // Se a música estiver pausada, inicia
    if(musica.paused) {
        musica.play();
    // Caso contrário, pausa
    } else {
        musica.pause();
    }
});

// Função executada a cada segundo pelo setInterval
const contagemRegressiva = () => {
    // Diminui um segundo do tempo restante
    tempoDecorrido -= 1;

    // Quando chega a zero, encerra o timer
    if (tempoDecorrido <= 0){
        zerar();
        alert('Tempo finalizado!');
        const focoAtivo = htmlTag.getAttribute('data-contexto') == 'foco'
        if (focoAtivo) {
            const evento = new CustomEvent('focoFinalizado')
            document.dispatchEvent(evento)
        }

        return;
    }

    // Atualiza o relógio na tela
    timer();
};

// Evento do botão iniciar/pausar
btnStartPause.addEventListener("click", iniciarPausar);

function iniciarPausar() {
    // Som executado ao pausar
    const pausar = new Audio('/sons/pause.mp3');

    // Se já existe um intervalo, significa que o timer está rodando
    if (intervalo) {
        // Executa som de pausa
        pausar.play();

        // Altera textos e ícone do botão
        textStartBtn.textContent = "Começar";
        imagePlay.src = './imagens/play_arrow.png';

        // Para o contador
        zerar();
        return;
    }

    // Som executado ao iniciar
    const iniciar = new Audio('/sons/play.wav');
    iniciar.play();

    // Altera o botão para estado de pausa
    imagePlay.src = './imagens/pause.png';
    textStartBtn.textContent = "Pausar";

    // Executa a contagem regressiva a cada 1 segundo
    intervalo = setInterval(contagemRegressiva, 1000);
}

// Para o contador e limpa o intervalo
function zerar() {
    textStartBtn.textContent = "Começar";

    // Remove o setInterval ativo
    clearInterval(intervalo);

    // Volta o controle para o estado inicial
    intervalo = null;
}

// Altera o tema visual da página
function alterandoContexto(contexto) {
    // Modifica o atributo data-contexto no HTML
    // O CSS pode usar esse atributo para mudar cores e estilos
    htmlTag.setAttribute('data-contexto', contexto);

    // Troca a imagem de acordo com o modo selecionado
    imagemFoco.src = `./imagens/${contexto}.png`;
}

// Controla qual botão fica destacado como ativo
function ativarBtn(btn) {
    // Remove a classe active de todos os botões
    btnFoco.classList.remove('active');
    btnCurto.classList.remove('active');
    btnLongo.classList.remove('active');

    // Adiciona a classe active somente no botão clicado
    btn.classList.add('active');
}

// Atualiza o relógio exibido na tela
function timer() {
    // Cria uma data utilizando os segundos restantes
    const tempo = new Date(tempoDecorrido * 1000);

    // Formata o tempo no padrão minutos:segundos
    const tempoFormatado = tempo.toLocaleTimeString(
        'pt-br',
        {
            minute: '2-digit',
            second: '2-digit'
        }
    );

    // Mostra o tempo formatado na página
    timerDiv.innerHTML = `${tempoFormatado}`;
}

// Executa a função uma vez ao carregar a página
// Assim o relógio aparece inicialmente
timer();
// 4 perguntas: 2 de Sociologia e 2 de Geografia
const perguntas = [
    {
        pergunta:
            "[Sociologia] Quem formulou o conceito de 'Modernidade Líquida', que descreve a fluidez das relações humanas contemporâneas?",
        opcoes: ['Karl Marx', 'Zygmunt Bauman', 'Émile Durkheim', 'Max Weber'],
        correta: 1,
    },
    {
        pergunta:
            '[Geografia] Qual fenômeno climático provoca o aquecimento anormal das águas do Pacífico Equatorial, aumentando chuvas no Sul do Brasil?',
        opcoes: ['La Niña', 'Inversão Térmica', 'El Niño', 'Ilha de Calor'],
        correta: 2,
    },
    {
        pergunta:
            '[Sociologia] Qual é o principal objetivo das políticas de ações afirmativas no ensino superior público?',
        opcoes: [
            'Privatizar as universidades federais',
            'Reduzir o número de vagas disponíveis',
            'Promover equidade de oportunidades e combater desigualdades históricas',
            'Substituir o vestibular por sorteio',
        ],
        correta: 2,
    },
    {
        pergunta:
            '[Geografia] Qual modal de transporte concentra mais de 60% do escoamento de cargas no Brasil?',
        opcoes: ['Ferroviário', 'Hidroviário', 'Aeroviário', 'Rodoviário'],
        correta: 3,
    },
];


let indiceAtual = 0;
let pontuacao = 0;


const progressoEl = document.getElementById('progresso');
const perguntaTextoEl = document.getElementById('pergunta-texto');
const opcoesContainerEl = document.getElementById('opcoes-container');
const feedbackEl = document.getElementById('feedback');
const btnProxima = document.getElementById('btn-proxima');
const quizContainer = document.getElementById('quiz-container');
const resultadoContainer = document.getElementById('resultado-container');
const pontuacaoFinalEl = document.getElementById('pontuacao-final');
const mensagemFinalEl = document.getElementById('mensagem-final');


function carregarPergunta() {
    resultadoContainer.style.display = 'none';
    quizContainer.style.display = 'block';
    feedbackEl.textContent = '';
    btnProxima.style.display = 'none';
    opcoesContainerEl.innerHTML = '';


    const atual = perguntas[indiceAtual];
    progressoEl.textContent = 'Pergunta ' + (indiceAtual + 1) + ' de ' + perguntas.length;
    perguntaTextoEl.textContent = atual.pergunta;


    for (let i = 0; i < atual.opcoes.length; i++) {
        const botao = document.createElement('button');
        botao.textContent = atual.opcoes[i];
        botao.className = 'opcao-btn';
        botao.onclick = function () {
            verificarResposta(i, botao);
        };
        opcoesContainerEl.appendChild(botao);
    }
}


function verificarResposta(indiceEscolhido, botaoClicado) {
    const atual = perguntas[indiceAtual];
    const todosBotoes = document.querySelectorAll('.opcao-btn');


    for (let i = 0; i < todosBotoes.length; i++) {
        todosBotoes[i].disabled = true;
    }


    if (indiceEscolhido === atual.correta) {
        botaoClicado.className = 'opcao-btn correta';
        feedbackEl.textContent = 'Resposta correta!';
        feedbackEl.style.color = '#4ade80';
        pontuacao++;
    } else {
        botaoClicado.className = 'opcao-btn errada';
        todosBotoes[atual.correta].className = 'opcao-btn correta';
        feedbackEl.textContent = 'Resposta incorreta!';
        feedbackEl.style.color = '#f87171';
    }


    btnProxima.style.display = 'inline-block';
}


function proximaPergunta() {
    indiceAtual++;
    if (indiceAtual < perguntas.length) {
        carregarPergunta();
    } else {
        mostrarResultado();
    }
}


function mostrarResultado() {
    quizContainer.style.display = 'none';
    resultadoContainer.style.display = 'block';
    pontuacaoFinalEl.textContent =
        'Você acertou ' + pontuacao + ' de ' + perguntas.length + ' perguntas!';


    if (pontuacao === perguntas.length) {
        mensagemFinalEl.textContent =
            'Excelente! Você domina os temas de Sociologia e Geografia do portal.';
    } else if (pontuacao >= 2) {
        mensagemFinalEl.textContent =
            'Bom desempenho! Continue lendo as notícias para gabaritar na próxima.';
    } else {
        mensagemFinalEl.textContent =
            'Vale a pena revisar as notícias de Sociologia e Geografia e tentar novamente!';
    }
}


function reiniciarQuiz() {
    indiceAtual = 0;
    pontuacao = 0;
    carregarPergunta();
}


carregarPergunta();
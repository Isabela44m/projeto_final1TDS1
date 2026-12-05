
const perguntas = [
    {
        materia: "Português",
        pergunta: "O que a gramática estuda?",
        alternativas: [
            "As regras da língua portuguesa",
            "Apenas histórias e poemas",
            "A cultura de outros países",
            "A criação de personagens"
        ],
        resposta: "As regras da língua portuguesa"
    },
    {
        materia: "Português",
        pergunta: "Qual é uma característica da literatura?",
        alternativas: [
            "Ensinar somente regras gramaticais",
            "Expressar histórias, sentimentos e culturas",
            "Trabalhar apenas com números",
            "Corrigir erros de pontuação"
        ],
        resposta: "Expressar histórias, sentimentos e culturas"
    },
    {
        materia: "Português",
        pergunta: "Qual é o objetivo da interpretação de texto?",
        alternativas: [
            "Decorar todas as palavras",
            "Escrever poemas",
            "Compreender ideias e informações de um texto",
            "Aprender somente acentuação"
        ],
        resposta: "Compreender ideias e informações de um texto"
    },
    {
        materia: "Português",
        pergunta: "Quais são as partes principais de uma redação?",
        alternativas: [
            "Título, personagem e cenário",
            "Introdução, desenvolvimento e conclusão",
            "Verbos, substantivos e adjetivos",
            "Pergunta, resposta e resumo"
        ],
        resposta: "Introdução, desenvolvimento e conclusão"
    },
    {
        materia: "Português",
        pergunta: "O que a produção textual ensina?",
        alternativas: [
            "Organizar ideias e escrever com clareza",
            "Identificar apenas movimentos literários",
            "Decorar regras de pontuação",
            "Reconhecer somente a intenção do autor"
        ],
        resposta: "Organizar ideias e escrever com clareza"
    },
    {
        materia: "Filosofia",
        pergunta: "O que a Filosofia busca compreender?",
        alternativas: [
            "Apenas as regras de uma sociedade",
            "O mundo, a vida e a existência humana",
            "Somente os acontecimentos históricos",
            "Apenas os animais"
        ],
        resposta: "O mundo, a vida e a existência humana"
    },
    {
        materia: "Filosofia",
        pergunta: "Qual filósofo valorizava o diálogo e o conhecimento?",
        alternativas: [
            "Aristóteles",
            "Platão",
            "Sócrates",
            "Nenhuma das alternativas"
        ],
        resposta: "Sócrates"
    },
    {
        materia: "Filosofia",
        pergunta: "Qual era um dos temas estudados por Platão?",
        alternativas: [
            "Justiça e mundo das ideias",
            "Gramática e literatura",
            "Natureza e animais",
            "Política e economia apenas"
        ],
        resposta: "Justiça e mundo das ideias"
    },
    {
        materia: "Filosofia",
        pergunta: "Qual é a diferença entre ética e moral?",
        alternativas: [
            "Não existe diferença",
            "A ética reflete sobre o certo e o errado, e a moral envolve costumes e valores",
            "A ética estuda a natureza e a moral estuda a lógica",
            "A moral trata apenas de leis"
        ],
        resposta: "A ética reflete sobre o certo e o errado, e a moral envolve costumes e valores"
    },
    {
        materia: "Filosofia",
        pergunta: "O que os estudos sobre sociedade ajudam a compreender?",
        alternativas: [
            "Apenas a história dos filósofos",
            "Somente as regras da língua",
            "Os problemas sociais e a convivência entre as pessoas",
            "Apenas os costumes antigos"
        ],
        resposta: "Os problemas sociais e a convivência entre as pessoas"
    }
]

let numero = 0
let pontos = 0

const materia = document.querySelector("#materia")
const pergunta = document.querySelector("#pergunta")
const alternativas = document.querySelector("#alternativas")
const proximo = document.querySelector("#proximo")
const resultado = document.querySelector("#resultado")

function mostrarPergunta() {
    materia.textContent = perguntas[numero].materia
    pergunta.textContent = perguntas[numero].pergunta

    alternativas.innerHTML = ""
    resultado.textContent = ""

    for (let i = 0; i < 4; i++) {
        let botao = document.createElement("button")

        botao.textContent = perguntas[numero].alternativas[i]

        botao.onclick = function() {
            let botoes = alternativas.querySelectorAll("button")

            for (let j = 0; j < botoes.length; j++) {
                if (botoes[j].textContent == perguntas[numero].resposta) {
                    botoes[j].classList.add("correta")
                }

                botoes[j].disabled = true
            }

            if (botao.textContent == perguntas[numero].resposta) {
                pontos++
                resultado.textContent = "Você acertou!"
            } else {
                resultado.textContent = "Você errou!"
                botao.classList.add("errada")
            }
        }

        alternativas.appendChild(botao)
    }
}

proximo.onclick = function() {
    let botoes = alternativas.querySelectorAll("button")
    let respondeu = false

    for (let i = 0; i < botoes.length; i++) {
        if (botoes[i].disabled == true) {
            respondeu = true
        }
    }

    if (respondeu == false) {
        resultado.textContent = "Escolha uma alternativa primeiro!"
    } else {
        numero++

        if (numero < perguntas.length) {
            mostrarPergunta()
        } else {
            materia.textContent = "Quiz finalizado!"
            pergunta.textContent = "Você acertou " + pontos + " de 10 perguntas!"
            alternativas.innerHTML = ""
            resultado.textContent = "Parabéns por participar!"
            proximo.style.display = "none"
        }
    }
}

mostrarPergunta()

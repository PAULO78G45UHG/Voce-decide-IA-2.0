const missionData = [
    {
        title: "Constelação I — O Despertar da Consciência",
        description: "Uma nova Inteligência Artificial gerativa surge como uma estrela cadente. Ela é capaz de prever comportamentos humanos com precisão cirúrgica. Qual o seu alinhamento cósmico diante disso?",
        options: [
            {
                text: "Canalizar a energia da IA para automatizar tarefas cotidianas sem hesitação.",
                archetype: "Tecnomante",
                log: "Você busca moldar o futuro com velocidade, abraçando a inovação como força primordial."
            },
            {
                text: "Estudar o alinhamento ético e estabelecer limites de proteção antes do uso.",
                archetype: "Guardião",
                log: "Sua sabedoria busca proteger a essência humana e a privacidade contra os excessos."
            },
            {
                text: "Observar à distância, usando a IA apenas para consulta e expansão de conhecimento.",
                archetype: "Sábio",
                log: "Você prefere a contemplação e a busca do saber profundo antes de agir."
            }
        ]
    },
    {
        title: "Constelação II — O Labirinto Algorítmico",
        description: "Em sua jornada, você encontra um algoritmo de IA enviesado que favorece certos caminhos em detrimento de outros. O que a sua bússola astral indica?",
        options: [
            {
                text: "Reescrever o código do zero, implementando diversidade e dados neutros.",
                archetype: "Guardião",
                log: "Você corrige a rota para restaurar o equilíbrio e a justiça no ecossistema."
            },
            {
                text: "Ajustar os parâmetros em tempo real enquanto o sistema continua rodando.",
                archetype: "Tecnomante",
                log: "Você valoriza a eficiência contínua, resolvendo problemas sem parar o progresso."
            },
            {
                text: "Criar uma auditoria transparente para que todos vejam as falhas do sistema.",
                archetype: "Sábio",
                log: "Sua escolha ilumina a verdade, trazendo clareza e transparência para a comunidade."
            }
        ]
    },
    {
        title: "Constelação III — A Ilha da Criação Artefata",
        description: "A IA agora consegue gerar arte, música e literatura indistinguíveis das obras humanas. Como o seu espírito percebe esta transformação?",
        options: [
            {
                text: "Colaborar com a IA para expandir sua capacidade criativa a horizontes jamais vistos.",
                archetype: "Tecnomante",
                log: "Você vê a tecnologia como um amplificador da alma criativa."
            },
            {
                text: "Exigir selos de autenticidade para identificar o que é humano e o que é sintético.",
                archetype: "Guardião",
                log: "Você preserva o valor da origem e o trabalho dos artesãos humanos."
            },
            {
                text: "Usar a IA para analisar a história da arte e prever as próximas tendências globais.",
                archetype: "Sábio",
                log: "Sua mente estratégica enxerga padrões onde outros veem apenas caos."
            }
        ]
    },
    {
        title: "Constelação IV — A Convergência Final",
        description: "O oráculo pergunta: qual deve ser o papel supremo da Inteligência Artificial no destino da humanidade?",
        options: [
            {
                text: "Liderar a otimização de recursos do planeta e resolver crises complexas.",
                archetype: "Tecnomante",
                log: "Você confia a governança lógica à precisão das máquinas."
            },
            {
                text: "Atuar estritamente como serva da humanidade, sempre sob controle ético humano.",
                archetype: "Guardião",
                log: "Você garante que o livre arbítrio humano continue no centro do universo."
            },
            {
                text: "Ser uma ponte de aprendizado, ensinando os humanos a evoluírem seu próprio pensamento.",
                archetype: "Sábio",
                log: "Você busca a evolução conjunta através do conhecimento compartilhado."
            }
        ]
    }
];

const titleEl = document.getElementById("question-title");
const descEl = document.getElementById("question-description");
const optionsGridEl = document.getElementById("options-grid");
const progressBarEl = document.getElementById("progress-bar");

const cardMission = document.getElementById("card-mission");
const cardResult = document.getElementById("card-result");
const resultTextEl = document.getElementById("result-text");
const resultProfileEl = document.getElementById("result-profile");

let currentIndex = 0;
let userChoices = [];
let archetypeCounts = { Tecnomante: 0, Guardião: 0, Sábio: 0 };

function loadPhase() {
    if (currentIndex >= missionData.length) {
        showSummary();
        return;
    }

    const currentPhase = missionData[currentIndex];
    
    titleEl.textContent = currentPhase.title;
    descEl.textContent = currentPhase.description;
    
    const progressPercent = (currentIndex / missionData.length) * 100;
    progressBarEl.style.width = `${progressPercent}%`;

    optionsGridEl.innerHTML = "";
    currentPhase.options.forEach(option => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `<span>${option.text}</span> <span class="option-symbol">✦</span>`;
        btn.onclick = () => selectOption(option);
        optionsGridEl.appendChild(btn);
    });
}

function selectOption(option) {
    userChoices.push(option);
    archetypeCounts[option.archetype]++;
    currentIndex++;
    loadPhase();
}

function getDominantArchetype() {
    return Object.keys(archetypeCounts).reduce((a, b) => 
        archetypeCounts[a] > archetypeCounts[b] ? a : b
    );
}

function showSummary() {
    progressBarEl.style.width = "100%";
    cardMission.classList.add("hidden");
    cardResult.classList.remove("hidden");

    const dominant = getDominantArchetype();
    
    const titles = {
        Tecnomante: "Arquétipo: O Tecnomante místico",
        Guardião: "Arquétipo: O Guardião do Equilíbrio",
        Sábio: "Arquétipo: O Sábio das Estrelas"
    };

    resultProfileEl.textContent = titles[dominant];

    let summaryHTML = `<p style="margin-bottom: 12px; color: #c084fc;"><strong>Seu histórico de alinhamento:</strong></p>`;
    userChoices.forEach((choice, idx) => {
        summaryHTML += `<p style="margin-bottom: 8px;">✦ <strong>Fase ${idx + 1}:</strong> ${choice.log}</p>`;
    });

    resultTextEl.innerHTML = summaryHTML;
}

function restartMission() {
    currentIndex = 0;
    userChoices = [];
    archetypeCounts = { Tecnomante: 0, Guardião: 0, Sábio: 0 };
    cardResult.classList.add("hidden");
    cardMission.classList.remove("hidden");
    loadPhase();
}

loadPhase();
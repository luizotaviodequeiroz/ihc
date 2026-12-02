// ==========================================
// BANCO DE CONTEÚDO: 15 MISSÕES (5 POR IDADE)
// ==========================================

const bancoMissoes = {
    '6-8': [
        {
            numero: 1,
            tema: "Necessidade vs. Desejo",
            titulo: "A Mochila do Explorador",
            resumo: "O que levar antes de anoitecer na vila?",
            texto: "Vai anoitecer na vila e você tem 50 moedas. Precisa de energia para explorar amanhã. O que você compra?",
            opcaoA: {
                rotulo: "Comida e Tocha (20 moedas)",
                custo: 20, retorno: 0, tipo: "compra", correta: true,
                tituloFeedback: "Boa escolha!",
                textoFeedback: "Você garantiu o que era necessário para sobreviver à noite e ainda guardou moedas!"
            },
            opcaoB: {
                rotulo: "Capa Brilhante (45 moedas)",
                custo: 45, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Atenção ao impulso!",
                textoFeedback: "A capa é bonita, mas não mata a fome nem ilumina o caminho. Sobraram poucas moedas."
            }
        },
        {
            numero: 2,
            tema: "Trabalho e Valor",
            titulo: "A Colheita da Vila",
            resumo: "Como conquistar novas moedas com esforço?",
            texto: "A fazenda da vila precisa de ajuda para colher trigo antes da chuva. Como você aproveita seu tempo?",
            opcaoA: {
                rotulo: "Ajudar na colheita (+20 moedas)",
                custo: 0, retorno: 20, tipo: "ganho", correta: true,
                tituloFeedback: "Esforço recompensado!",
                textoFeedback: "Você trabalhou na colheita, ajudou a vila e ganhou 20 moedas pelo seu esforço."
            },
            opcaoB: {
                rotulo: "Ficar descansando (0 moedas)",
                custo: 0, retorno: 0, tipo: "ganho", correta: false,
                tituloFeedback: "Sem trabalho, sem ganho",
                textoFeedback: "O dinheiro não aparece sozinho. Como você não ajudou na colheita, seu saldo não aumentou."
            }
        },
        {
            numero: 3,
            tema: "Poupar para o Futuro",
            titulo: "O Cofrinho de Pedra",
            resumo: "Guardar hoje ou gastar tudo agora?",
            texto: "Você encontrou um baú seguro na vila. Guardar moedas ajuda a construir seu abrigo depois. O que faz?",
            opcaoA: {
                rotulo: "Guardar no baú (+10 bônus)",
                custo: 0, retorno: 10, tipo: "ganho", correta: true,
                tituloFeedback: "Hábito de poupador!",
                textoFeedback: "Ao guardar suas moedas no cofrinho em vez de gastar à toa, você ganhou +10 moedas de bônus!"
            },
            opcaoB: {
                rotulo: "Fogos de artifício (15 moedas)",
                custo: 15, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Gasto passageiro!",
                textoFeedback: "Os fogos duraram só alguns segundos e levaram 15 moedas que fariam falta no futuro."
            }
        },
        {
            numero: 4,
            tema: "Pesquisa de Preços",
            titulo: "A Feira de Trocas",
            resumo: "Compare o preço das maçãs antes de pagar.",
            texto: "Você precisa de 3 maçãs iguais para a viagem. Duas barracas vendem o mesmo pacote. Qual você escolhe?",
            opcaoA: {
                rotulo: "Barraca Justa (5 moedas)",
                custo: 5, retorno: 0, tipo: "compra", correta: true,
                tituloFeedback: "Compra inteligente!",
                textoFeedback: "Pesquisar preços antes de comprar faz o seu dinheiro render muito mais!"
            },
            opcaoB: {
                rotulo: "Barraca Cara (20 moedas)",
                custo: 20, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Pagou caro sem precisar!",
                textoFeedback: "As maçãs eram idênticas às da outra barraca, mas você gastou 15 moedas a mais."
            }
        },
        {
            numero: 5,
            tema: "Uso da Reserva",
            titulo: "A Tempestade na Vila",
            resumo: "Um raio atingiu seu abrigo! Você tem reserva?",
            texto: "Uma tempestade quebrou o telhado do seu abrigo! O conserto custa 25 moedas. Como você resolve?",
            opcaoA: {
                rotulo: "Consertar telhado (25 moedas)",
                custo: 25, retorno: 0, tipo: "emergencia", correta: true,
                tituloFeedback: "Abrigo protegido!",
                textoFeedback: "Graças às suas escolhas anteriores, você tinha reserva para pagar o conserto sem aperto!"
            },
            opcaoB: {
                rotulo: "Deixar quebrado (0 moedas)",
                custo: 0, retorno: 0, tipo: "emergencia", correta: false,
                tituloFeedback: "Risco na proteção!",
                textoFeedback: "Adiar um conserto urgente deixa seu abrigo vulnerável. Guardar moedas serve para emergências!"
            }
        }
    ],

    '9-11': [
        {
            numero: 1,
            tema: "Custo-Benefício",
            titulo: "A Oficina de Ferramentas",
            resumo: "Compare utilidade real contra aparência.",
            texto: "Você tem 50 moedas e precisa minerar. Duas picaretas têm exatamente a mesma força. Qual você escolhe?",
            opcaoA: {
                rotulo: "Picareta de Ferro (25 moedas)",
                custo: 25, retorno: 0, tipo: "compra", correta: true,
                tituloFeedback: "Ótimo custo-benefício!",
                textoFeedback: "Você escolheu pela eficiência, fez o mesmo trabalho e manteve 25 moedas de reserva."
            },
            opcaoB: {
                rotulo: "Picareta Dourada (45 moedas)",
                custo: 45, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Cuidado com o status!",
                textoFeedback: "Ela tem a mesma força da de ferro, mas custou quase todo o seu dinheiro."
            }
        },
        {
            numero: 2,
            tema: "Metas e Receita",
            titulo: "A Expedição à Caverna",
            resumo: "Trabalhe para bater a meta da expedição.",
            texto: "Para atravessar o rio você precisará juntar recursos. Como você organiza seu turno na vila?",
            opcaoA: {
                rotulo: "Minerar carvão (+25 moedas)",
                custo: 0, retorno: 25, tipo: "ganho", correta: true,
                tituloFeedback: "Meta mais próxima!",
                textoFeedback: "Você focou no objetivo, vendeu o carvão extraído e somou +25 moedas ao seu caixa."
            },
            opcaoB: {
                rotulo: "Comprar tintas decorativas (20 moedas)",
                custo: 20, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Desvio de foco!",
                textoFeedback: "Gastar com itens supérfluos antes de atingir sua meta atrasa todo o planejamento."
            }
        },
        {
            numero: 3,
            tema: "Reserva de Emergência",
            titulo: "O Creeper no Armazém",
            resumo: "Um imprevisto danificou o muro da base!",
            texto: "Uma explosão abriu um buraco no muro do seu armazém. Reconstruir agora custa 25 moedas. O que faz?",
            opcaoA: {
                rotulo: "Reconstruir muro (25 moedas)",
                custo: 25, retorno: 0, tipo: "emergencia", correta: true,
                tituloFeedback: "Reserva bem utilizada!",
                textoFeedback: "Ter moedas guardadas permitiu resolver o imprevisto na hora sem perder seus itens."
            },
            opcaoB: {
                rotulo: "Deixar aberto (perde 15 moedas)",
                custo: 15, retorno: 0, tipo: "emergencia", correta: false,
                tituloFeedback: "Prejuízo evitável!",
                textoFeedback: "Sem o muro, animais entraram no armazém e você perdeu suprimentos equivalentes a 15 moedas."
            }
        },
        {
            numero: 4,
            tema: "Consumo Consciente",
            titulo: "O Mercador Ambulante",
            resumo: "Cuidado com promoções de itens desnecessários.",
            texto: "Você só precisa de 1 bússola. O mercador oferece 1 por 10 moedas ou um pacote com 4 por 35 moedas.",
            opcaoA: {
                rotulo: "Comprar só 1 bússola (10 moedas)",
                custo: 10, retorno: 0, tipo: "compra", correta: true,
                tituloFeedback: "Consumo consciente!",
                textoFeedback: "Comprar apenas o que você realmente precisa evita desperdício e preserva seu saldo."
            },
            opcaoB: {
                rotulo: "Combo 4 bússolas (35 moedas)",
                custo: 35, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Armadilha do desconto!",
                textoFeedback: "Mesmo saindo mais barato por unidade, você gastou 25 moedas a mais em 3 itens inúteis."
            }
        },
        {
            numero: 5,
            tema: "Crédito e Juros",
            titulo: "O Empréstimo do Ferreiro",
            resumo: "Pagar à vista com desconto ou parcelar com juros?",
            texto: "Você precisa de uma armadura completa. Comprando à vista custa 30 moedas; pegando emprestado sai por 45.",
            opcaoA: {
                rotulo: "Pagar à vista (30 moedas)",
                custo: 30, retorno: 10, tipo: "emergencia", correta: true,
                tituloFeedback: "Livre de dívidas!",
                textoFeedback: "Por ter planejado seu saldo, você pagou à vista, evitou juros e ganhou +10 moedas de bônus!"
            },
            opcaoB: {
                rotulo: "Empréstimo com juros (45 moedas)",
                custo: 45, retorno: 0, tipo: "emergencia", correta: false,
                tituloFeedback: "Peso dos juros!",
                textoFeedback: "Quando não temos dinheiro guardado, o empréstimo cobra juros que consomem nosso saldo futuro."
            }
        }
    ],

    '12-14': [
        {
            numero: 1,
            tema: "Capital e Lucro",
            titulo: "A Bancada do Empreendedor",
            resumo: "Invista seu capital ou arrisque em ganho fácil.",
            texto: "Você tem 50 moedas de capital inicial para a feira da vila. Como vai aplicar seu dinheiro?",
            opcaoA: {
                rotulo: "Comprar insumos (30 moedas)",
                custo: 30, retorno: 45, tipo: "compra", correta: true,
                tituloFeedback: "Visão de negócio!",
                textoFeedback: "Você investiu 30 moedas, vendeu sua produção por 45 e lucrou 15 moedas líquidas!"
            },
            opcaoB: {
                rotulo: "Caixa Misteriosa 3x (50 moedas)",
                custo: 50, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Você caiu em uma armadilha!",
                textoFeedback: "Promessas de multiplicar dinheiro rápido sem trabalho são apostas arriscadas. Seu caixa zerou."
            }
        },
        {
            numero: 2,
            tema: "Orçamento e Prioridades",
            titulo: "O Orçamento da Guilda",
            resumo: "Despesas obrigatórias vêm antes de supérfluos.",
            texto: "Chegou o fechamento do mês na base. Você deve pagar a manutenção obrigatória (25 moedas) ou comprar skins?",
            opcaoA: {
                rotulo: "Pagar manutenção (25 moedas)",
                custo: 25, retorno: 10, tipo: "emergencia", correta: true,
                tituloFeedback: "Orçamento equilibrado!",
                textoFeedback: "Pagar contas essenciais em dia evita multas e ainda garantiu +10 moedas de produtividade da guilda."
            },
            opcaoB: {
                rotulo: "Comprar skins da base (40 moedas)",
                custo: 40, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Descontrole orçamentário!",
                textoFeedback: "Priorizar gastos variáveis antes das despesas fixas compromete a saúde financeira do projeto."
            }
        },
        {
            numero: 3,
            tema: "Juros e Inflação",
            titulo: "O Baú do Rendimento",
            resumo: "Proteja seu dinheiro da perda de poder de compra.",
            texto: "Os preços na vila estão subindo (inflação). O que você faz com 30 moedas paradas no inventário?",
            opcaoA: {
                rotulo: "Aplicar no Baú (+15 rendimento)",
                custo: 30, retorno: 45, tipo: "compra", correta: true,
                tituloFeedback: "O tempo trabalhou a seu favor!",
                textoFeedback: "Investir com rendimento superou a inflação da vila e adicionou +15 moedas reais ao seu saldo."
            },
            opcaoB: {
                rotulo: "Deixar parado (-10 inflação)",
                custo: 10, retorno: 0, tipo: "emergencia", correta: false,
                tituloFeedback: "Perda de poder de compra!",
                textoFeedback: "Dinheiro parado sem rendimento perde valor quando os preços dos itens aumentam."
            }
        },
        {
            numero: 4,
            tema: "Gestão de Riscos",
            titulo: "A Proteção da Base",
            resumo: "Seguro preventivo contra perdas catastróficas.",
            texto: "Uma tempestade elétrica ameaça seus equipamentos raros. O seguro custa 15 moedas. Você contrata?",
            opcaoA: {
                rotulo: "Contratar seguro (15 moedas)",
                custo: 15, retorno: 0, tipo: "compra", correta: true,
                tituloFeedback: "Risco controlado!",
                textoFeedback: "O raio atingiu a oficina, mas o seguro cobriu os danos e evitou um prejuízo muito maior."
            },
            opcaoB: {
                rotulo: "Arriscar sem seguro (-35 dano)",
                custo: 35, retorno: 0, tipo: "emergencia", correta: false,
                tituloFeedback: "Impacto no patrimônio!",
                textoFeedback: "Sem proteção, o conserto dos equipamentos consumiu 35 moedas do seu caixa de uma só vez."
            }
        },
        {
            numero: 5,
            tema: "Segurança Digital",
            titulo: "O Portal Suspeito",
            resumo: "Identifique golpes e phishing no ambiente digital.",
            texto: "Um desconhecido envia um link prometendo '100 Diamantes Grátis se digitar sua senha'. Qual sua atitude?",
            opcaoA: {
                rotulo: "Bloquear e denunciar (+10 bônus)",
                custo: 0, retorno: 10, tipo: "ganho", correta: true,
                tituloFeedback: "Segurança em primeiro lugar!",
                textoFeedback: "Você identificou uma tentativa de phishing, protegeu sua conta e ganhou +10 moedas de recompensa."
            },
            opcaoB: {
                rotulo: "Clicar e digitar senha (-40 roubo)",
                custo: 40, retorno: 0, tipo: "emergencia", correta: false,
                tituloFeedback: "Conta invadida!",
                textoFeedback: "Nunca informe senhas ou dados pessoais em links suspeitos. O golpista levou 40 moedas."
            }
        }
    ]
};


// ==========================================
// TELA 1: LOGIN E ESCOLHA DE PERFIL
// ==========================================

function mostrarIdades() {
    document.getElementById('escolha-perfil').classList.add('oculto');
    document.getElementById('escolha-idade').classList.remove('oculto');
}

function voltarPerfil() {
    document.getElementById('escolha-idade').classList.add('oculto');
    document.getElementById('escolha-perfil').classList.remove('oculto');
}

function entrarComoAluno(idadeEscolhida) {
    localStorage.setItem('usuarioTipo', 'aluno');
    localStorage.setItem('alunoIdade', idadeEscolhida);
    localStorage.setItem('alunoSaldo', 50);
    localStorage.setItem('historicoMissoes', JSON.stringify({}));
    
    window.location.href = 'cutscene.html';
}

function entrarComoProfessor() {
    localStorage.setItem('usuarioTipo', 'professor');
    window.location.href = 'dashboard.html';
}


// ==========================================
// TELA 2: O MAPA (HUB DAS 5 MISSÕES)
// ==========================================

function carregarHub() {
    let idade = localStorage.getItem('alunoIdade');
    let saldo = Number(localStorage.getItem('alunoSaldo') || 50);
    let historico = JSON.parse(localStorage.getItem('historicoMissoes') || '{}');

    if (!idade || !bancoMissoes[idade]) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('hub-idade').innerText = "Faixa: " + idade + " anos";
    document.getElementById('hub-saldo').innerText = saldo;

    let listaMissoes = bancoMissoes[idade];
    let containerLista = document.getElementById('lista-missoes');
    containerLista.innerHTML = "";

    let concluidas = Object.keys(historico).length;
    document.getElementById('hub-progresso').innerText = concluidas + "/5";

    let banner = document.getElementById('banner-jornada');
    if (concluidas === 5) {
        banner.classList.remove('oculto');
        banner.className = "banner-info banner-sucesso";
        banner.innerText = "Parabéns! Você concluiu as 5 missões com " + saldo + " moedas!";
    } else if (saldo <= 0) {
        banner.classList.remove('oculto');
        banner.className = "banner-info banner-alerta";
        banner.innerText = "Seu saldo zerou! Você pode continuar ou clicar em Reiniciar Jornada.";
    } else {
        banner.classList.add('oculto');
    }

    listaMissoes.forEach(function(missao) {
        let statusAnterior = historico[missao.numero - 1];
        let statusAtual = historico[missao.numero];
        let desbloqueada = (missao.numero === 1) || Boolean(statusAnterior);

        let card = document.createElement('div');
        card.className = "missao-item " + (desbloqueada ? "ativa" : "bloqueada");

        let tagStatus = "";
        if (statusAtual === 'acertou') {
            tagStatus = " [Concluída ✔]";
        } else if (statusAtual === 'errou') {
            tagStatus = " [Feita ⚠]";
        }

        let htmlBotao = "";
        if (desbloqueada) {
            let textoBtn = statusAtual ? "Jogar Novamente" : "Jogar Missão " + missao.numero;
            htmlBotao = '<button class="btn-bloco grama" onclick="irParaMissao(' + missao.numero + ')">' + textoBtn + '</button>';
        } else {
            htmlBotao = '<button class="btn-bloco pedra" disabled>Bloqueado</button>';
        }

        card.innerHTML = 
            '<span class="tag-tema">Missão ' + missao.numero + ' • ' + missao.tema + '</span>' +
            '<h3>' + missao.titulo + tagStatus + '</h3>' +
            '<p>' + missao.resumo + '</p>' +
            htmlBotao;

        containerLista.appendChild(card);
    });
}

function irParaMissao(numeroMissao) {
    localStorage.setItem('missaoAtual', numeroMissao);
    window.location.href = 'missao.html';
}

function reiniciarJornada() {
    localStorage.setItem('alunoSaldo', 50);
    localStorage.setItem('historicoMissoes', JSON.stringify({}));
    carregarHub();
}

function reverCutscene() {
    window.location.href = 'cutscene.html';
}

function sair() {
    localStorage.clear();
    window.location.href = 'index.html';
}


// ==========================================
// TELA 3: MISSÃO ATIVA E ATRITO POSITIVO
// ==========================================

let escolhaPendente = null;

function carregarMissao() {
    let idade = localStorage.getItem('alunoIdade');
    let numMissao = Number(localStorage.getItem('missaoAtual') || 1);
    let saldoAtual = Number(localStorage.getItem('alunoSaldo') || 50);

    if (!idade || !bancoMissoes[idade]) {
        window.location.href = 'index.html';
        return;
    }

    let missao = bancoMissoes[idade][numMissao - 1];
    if (!missao) {
        window.location.href = 'hub.html';
        return;
    }

    document.getElementById('missao-indicador').innerText = "Missão " + numMissao + "/5";
    document.getElementById('missao-saldo').innerText = saldoAtual;
    document.getElementById('missao-tema').innerText = missao.tema;
    document.getElementById('missao-titulo').innerText = missao.titulo;
    document.getElementById('missao-texto').innerText = missao.texto;

    configurarBotaoOpcao('btn-opcao-a', missao.opcaoA, saldoAtual);
    configurarBotaoOpcao('btn-opcao-b', missao.opcaoB, saldoAtual);
}

function configurarBotaoOpcao(idBotao, opcao, saldoAtual) {
    let botao = document.getElementById(idBotao);
    if (opcao.tipo === 'compra' && saldoAtual < opcao.custo) {
        botao.innerText = opcao.rotulo + " - Saldo Insuficiente";
        botao.disabled = true;
        botao.classList.add('bloqueada');
    } else {
        botao.innerText = opcao.rotulo;
        botao.disabled = false;
        botao.classList.remove('bloqueada');
    }
}

function abrirConfirmacao(letraOpcao) {
    let idade = localStorage.getItem('alunoIdade');
    let numMissao = Number(localStorage.getItem('missaoAtual') || 1);
    let saldoAtual = Number(localStorage.getItem('alunoSaldo') || 50);
    let missao = bancoMissoes[idade][numMissao - 1];
    let opcao = (letraOpcao === 'A') ? missao.opcaoA : missao.opcaoB;

    escolhaPendente = opcao;

    let saldoPrevisto = Math.max(0, saldoAtual - opcao.custo + opcao.retorno);
    let mensagem = "";

    if (opcao.custo > 0 && opcao.retorno > 0) {
        mensagem = "Você vai investir " + opcao.custo + " moedas e deve receber " + opcao.retorno + " moedas de volta. Saldo previsto: " + saldoPrevisto + " moedas.";
    } else if (opcao.custo > 0) {
        mensagem = "Essa escolha vai descontar " + opcao.custo + " moedas. Você ficará com " + saldoPrevisto + " moedas na carteira.";
    } else if (opcao.retorno > 0) {
        mensagem = "Você vai ganhar +" + opcao.retorno + " moedas e ficará com " + saldoPrevisto + " moedas.";
    } else {
        mensagem = "Você não vai gastar nem ganhar moedas agora. Saldo continuará em " + saldoPrevisto + " moedas.";
    }

    document.getElementById('texto-confirmacao').innerText = mensagem + " Confirmar?";
    document.getElementById('modal-confirmacao').classList.remove('oculto');
}

function fecharConfirmacao() {
    escolhaPendente = null;
    document.getElementById('modal-confirmacao').classList.add('oculto');
}

function confirmarEscolha() {
    if (!escolhaPendente) return;

    let saldoAtual = Number(localStorage.getItem('alunoSaldo') || 50);
    let numMissao = Number(localStorage.getItem('missaoAtual') || 1);
    let semReservaSuficiente = (escolhaPendente.tipo === 'emergencia' && saldoAtual < escolhaPendente.custo);

    let novoSaldo = Math.max(0, saldoAtual - escolhaPendente.custo + escolhaPendente.retorno);

    localStorage.setItem('alunoSaldo', novoSaldo);
    let historico = JSON.parse(localStorage.getItem('historicoMissoes') || '{}');
    historico[numMissao] = (escolhaPendente.correta && !semReservaSuficiente) ? 'acertou' : 'errou';
    localStorage.setItem('historicoMissoes', JSON.stringify(historico));

    document.getElementById('modal-confirmacao').classList.add('oculto');
    document.getElementById('tela-dilema').classList.add('oculto');
    document.getElementById('tela-feedback').classList.remove('oculto');

    document.getElementById('missao-saldo').innerText = novoSaldo;
    document.getElementById('feedback-saldo').innerText = novoSaldo;

    if (semReservaSuficiente) {
        document.getElementById('feedback-titulo').innerText = "Reserva Insuficiente!";
        document.getElementById('feedback-texto').innerText = 
            "Você precisava de " + escolhaPendente.custo + " moedas, mas só tinha " + saldoAtual + ". Suas moedas zeraram! Isso mostra a importância de guardar reserva.";
    } else {
        document.getElementById('feedback-titulo').innerText = escolhaPendente.tituloFeedback;
        document.getElementById('feedback-texto').innerText = escolhaPendente.textoFeedback;
    }

    let btnProx = document.getElementById('btn-proxima-missao');
    if (numMissao >= 5) {
        btnProx.innerText = "Concluir Jornada ✔";
    } else {
        btnProx.innerText = "Ir para Missão " + (numMissao + 1) + " ➡";
    }
}

function avancarProximaMissao() {
    let numMissao = Number(localStorage.getItem('missaoAtual') || 1);
    if (numMissao < 5) {
        localStorage.setItem('missaoAtual', numMissao + 1);
        window.location.href = 'missao.html';
    } else {
        window.location.href = 'hub.html';
    }
}

function voltarParaMapa() {
    window.location.href = 'hub.html';
}


// ==========================================
// TELA 4: DASHBOARD DO PROFESSOR (MATRIZ M1-M5)
// ==========================================

const dadosTurmas = {
    '6-8': {
        dicaBncc: "Promova uma roda de conversa (BNCC EF02PLA02) pedindo aos alunos que listem 2 itens essenciais e 2 desejos da mochila.",
        alunos: [
            { nome: "Lucas M.", saldo: 5, progresso: ["errou", "errou", "acertou", "errou", "errou"] },
            { nome: "Helena R.", saldo: 10, progresso: ["errou", "acertou", "errou", "errou", "pendente"] },
            { nome: "Arthur S.", saldo: 50, progresso: ["acertou", "acertou", "acertou", "acertou", "acertou"] },
            { nome: "Maya L.", saldo: 55, progresso: ["acertou", "acertou", "acertou", "acertou", "pendente"] }
        ]
    },
    '9-11': {
        dicaBncc: "Compare na lousa duas ofertas reais do mercado (BNCC EF04MA25) calculando quanto sobra para reserva de emergência.",
        alunos: [
            { nome: "Pedro H.", saldo: 0, progresso: ["errou", "errou", "errou", "errou", "errou"] },
            { nome: "Sofia C.", saldo: 45, progresso: ["acertou", "acertou", "acertou", "acertou", "acertou"] },
            { nome: "Davi K.", saldo: 35, progresso: ["acertou", "acertou", "acertou", "errou", "pendente"] },
            { nome: "Lara B.", saldo: 45, progresso: ["acertou", "acertou", "acertou", "acertou", "pendente"] }
        ]
    },
    '12-14': {
        dicaBncc: "Analise com a turma exemplos de mensagens falsas de ganho fácil (Programa Na Ponta do Lápis / BCB) e calcule juros simples.",
        alunos: [
            { nome: "João V.", saldo: 0, progresso: ["errou", "errou", "errou", "errou", "errou"] },
            { nome: "Camila T.", saldo: 10, progresso: ["acertou", "errou", "errou", "errou", "errou"] },
            { nome: "Enzo G.", saldo: 70, progresso: ["acertou", "acertou", "acertou", "acertou", "acertou"] },
            { nome: "Beatriz N.", saldo: 60, progresso: ["acertou", "acertou", "acertou", "acertou", "pendente"] }
        ]
    }
};

function carregarDashboard() {
    let seletor = document.getElementById('filtro-turma');
    let turma = seletor ? seletor.value : '6-8';
    let base = dadosTurmas[turma];

    let alunosExibidos = base.alunos.slice();
    let idadeAtiva = localStorage.getItem('alunoIdade');
    let historicoAtivo = JSON.parse(localStorage.getItem('historicoMissoes') || '{}');

    if (idadeAtiva === turma && Object.keys(historicoAtivo).length > 0) {
        let saldoAtivo = Number(localStorage.getItem('alunoSaldo') || 0);
        let matrizAtiva = [1, 2, 3, 4, 5].map(function(m) {
            return historicoAtivo[m] || "pendente";
        });
        alunosExibidos.unshift({
            nome: "Aluno Teste (Atual)",
            saldo: saldoAtivo,
            progresso: matrizAtiva
        });
    }

    let emAlerta = alunosExibidos.filter(function(a) {
        let erros = a.progresso.filter(function(p) { return p === 'errou'; }).length;
        return a.saldo <= 15 || erros >= 2;
    });

    document.getElementById('dash-alerta-titulo').innerText = "Atenção: " + emAlerta.length + " aluno(s)";
    document.getElementById('dash-alerta-desc').innerText = emAlerta.length > 0
        ? "Apresentam baixo saldo ou compras por impulso nas missões."
        : "Toda a turma mantém saldo saudável até o momento.";
    document.getElementById('dash-dica-bncc').innerText = base.dicaBncc;
    document.getElementById('dash-progresso').innerText = "Alunos monitorados na turma: " + alunosExibidos.length;

    let lista = document.getElementById('lista-alunos');
    lista.innerHTML = "";

    alunosExibidos.forEach(function(aluno) {
        let precisaAjuda = emAlerta.indexOf(aluno) !== -1;
        let item = document.createElement('div');
        item.className = "aluno-card " + (precisaAjuda ? "status-alerta" : "status-ok");

        let badgesHtml = aluno.progresso.map(function(st, idx) {
            return '<span class="mini-badge badge-' + st + '">M' + (idx + 1) + '</span>';
        }).join('');

        item.innerHTML = 
            '<div class="aluno-topo">' +
                '<strong>' + aluno.nome + '</strong>' +
                '<span>' + aluno.saldo + ' moedas</span>' +
            '</div>' +
            '<div class="matriz-missoes">' + badgesHtml + '</div>';

        lista.appendChild(item);
    });
}

function atualizarDashboard() {
    carregarDashboard();
    alert("Painel atualizado com o progresso mais recente!");
}


// ==========================================
// TELA 5: CUTSCENE DE ABERTURA
// ==========================================

const cenasAbertura = [
    {
        titulo: "1. A Vila do Saber",
        texto: "Bem-vindo à Vila do Saber! Aqui, cada casa, ferramenta e conquista foi construída com muito planejamento.",
        cenario: "cenario-dia",
        mostrar: "vila"
    },
    {
        titulo: "2. Sua Mochila Inicial",
        texto: "Você é um estudante explorador e começa com 50 moedas. Elas são limitadas: se acabarem, sua evolução para!",
        cenario: "cenario-dia",
        mostrar: "personagem-moedas"
    },
    {
        titulo: "3. Escolhas e Desafios",
        texto: "Na vila, você enfrentará desejos imediatos, imprevistos e armadilhas. Cada escolha muda o seu futuro.",
        cenario: "cenario-entardecer",
        mostrar: "escolhas"
    },
    {
        titulo: "4. Sua Jornada Começa",
        texto: "Pense bem antes de gastar, guarde reservas e proteja suas moedas. Pronto para entrar na vila?",
        cenario: "cenario-dia",
        mostrar: "personagem-final"
    }
];

let indiceCena = 0;

function carregarCutscene() {
    let idade = localStorage.getItem('alunoIdade');
    if (!idade) {
        window.location.href = 'index.html';
        return;
    }
    indiceCena = 0;
    renderizarCena();
}

function renderizarCena() {
    let cena = cenasAbertura[indiceCena];

    document.getElementById('cena-indicador').innerText = "Cena " + (indiceCena + 1) + "/4";
    document.getElementById('cena-titulo').innerText = cena.titulo;
    document.getElementById('cena-texto').innerText = cena.texto;

    let palco = document.getElementById('palco-cutscene');
    palco.className = "palco-cutscene " + cena.cenario;

    document.getElementById('objeto-vila').classList.add('oculto');
    document.getElementById('objeto-personagem').classList.add('oculto');
    document.getElementById('objeto-escolhas').classList.add('oculto');
    document.getElementById('badge-50-moedas').classList.add('oculto');

    if (cena.mostrar === "vila") {
        document.getElementById('objeto-vila').classList.remove('oculto');
    } else if (cena.mostrar === "personagem-moedas") {
        document.getElementById('objeto-personagem').classList.remove('oculto');
        document.getElementById('badge-50-moedas').classList.remove('oculto');
    } else if (cena.mostrar === "escolhas") {
        document.getElementById('objeto-escolhas').classList.remove('oculto');
    } else if (cena.mostrar === "personagem-final") {
        document.getElementById('objeto-personagem').classList.remove('oculto');
    }

    document.getElementById('btn-cena-ant').disabled = (indiceCena === 0);
    let btnProx = document.getElementById('btn-cena-prox');
    btnProx.innerText = (indiceCena === cenasAbertura.length - 1) ? "Entrar na Vila ✔" : "Próximo ➡";
}

function mudarCena(direcao) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }

    indiceCena += direcao;

    if (indiceCena >= cenasAbertura.length) {
        pularCutscene();
        return;
    }
    if (indiceCena < 0) {
        indiceCena = 0;
    }
    renderizarCena();
}

function narrarCena() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        let fala = new SpeechSynthesisUtterance(cenasAbertura[indiceCena].texto);
        fala.lang = 'pt-BR';
        fala.rate = 0.95;
        window.speechSynthesis.speak(fala);
    } else {
        alert("Seu navegador não suporta leitura em voz alta.");
    }
}

function pularCutscene() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    localStorage.setItem('cutsceneVista', 'true');
    window.location.href = 'hub.html';
}
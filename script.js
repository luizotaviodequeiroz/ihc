// ==========================================
// BANCO DE CONTEÚDO: 15 MISSÕES EM REAIS (R$)
// ==========================================

const bancoMissoes = {
    '6-8': [
        {
            numero: 1,
            cena: "m1-anoitecer",
            tema: "Necessidade vs. Desejo",
            titulo: "A Mochila do Explorador",
            resumo: "O que levar antes de anoitecer na vila?",
            texto: "Vai anoitecer na vila e você tem R$ 50. Precisa de energia para explorar amanhã. O que você compra?",
            opcaoA: {
                rotulo: "Comida e Tocha (R$ 20)",
                custo: 20, retorno: 0, tipo: "compra", correta: true,
                tituloFeedback: "Boa escolha!",
                textoFeedback: "Você garantiu o que era necessário para sobreviver à noite e ainda economizou reais!"
            },
            opcaoB: {
                rotulo: "Capa Brilhante (R$ 45)",
                custo: 45, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Atenção ao impulso!",
                textoFeedback: "A capa é bonita, mas não mata a fome nem ilumina o caminho. Sobrou quase nada dos seus reais."
            }
        },
        {
            numero: 2,
            cena: "m2-colheita",
            tema: "Trabalho e Valor",
            titulo: "A Colheita da Vila",
            resumo: "Como conquistar reais com seu esforço?",
            texto: "A fazenda da vila precisa de ajuda para colher trigo antes da chuva. Como você aproveita seu tempo?",
            opcaoA: {
                rotulo: "Ajudar na colheita (+R$ 20)",
                custo: 0, retorno: 20, tipo: "ganho", correta: true,
                tituloFeedback: "Esforço recompensado!",
                textoFeedback: "Você trabalhou na colheita, ajudou a vila e ganhou R$ 20 pelo seu esforço."
            },
            opcaoB: {
                rotulo: "Ficar descansando (R$ 0)",
                custo: 0, retorno: 0, tipo: "ganho", correta: false,
                tituloFeedback: "Sem trabalho, sem ganho",
                textoFeedback: "O dinheiro não aparece sozinho. Como você não ajudou na colheita, seu saldo não aumentou."
            }
        },
        {
            numero: 3,
            cena: "m3-cofrinho",
            tema: "Poupar para o Futuro",
            titulo: "O Cofrinho de Pedra",
            resumo: "Guardar hoje ou gastar tudo agora?",
            texto: "Você encontrou um cofre seguro na vila. Guardar reais ajuda a construir seu abrigo depois. O que faz?",
            opcaoA: {
                rotulo: "Guardar no cofre (+R$ 10 bônus)",
                custo: 0, retorno: 10, tipo: "ganho", correta: true,
                tituloFeedback: "Hábito de poupador!",
                textoFeedback: "Ao guardar seus reais no cofrinho em vez de gastar à toa, você ganhou +R$ 10 de bônus!"
            },
            opcaoB: {
                rotulo: "Fogos de artifício (R$ 15)",
                custo: 15, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Gasto passageiro!",
                textoFeedback: "Os fogos duraram só alguns segundos e levaram R$ 15 que fariam falta no futuro."
            }
        },
        {
            numero: 4,
            cena: "m4-feira",
            tema: "Pesquisa de Preços",
            titulo: "A Feira de Trocas",
            resumo: "Compare o preço das maçãs antes de pagar.",
            texto: "Você precisa de 3 maçãs iguais para a viagem. Duas barracas vendem o mesmo pacote. Qual você escolhe?",
            opcaoA: {
                rotulo: "Barraca Justa (R$ 5)",
                custo: 5, retorno: 0, tipo: "compra", correta: true,
                tituloFeedback: "Compra inteligente!",
                textoFeedback: "Pesquisar preços antes de comprar faz os seus reais renderem muito mais!"
            },
            opcaoB: {
                rotulo: "Barraca Cara (R$ 20)",
                custo: 20, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Pagou caro sem precisar!",
                textoFeedback: "As maçãs eram idênticas às da outra barraca, mas você gastou R$ 15 a mais."
            }
        },
        {
            numero: 5,
            cena: "m5-tempestade",
            tema: "Uso da Reserva",
            titulo: "A Tempestade na Vila",
            resumo: "Um raio atingiu seu abrigo! Você tem reserva?",
            texto: "Uma tempestade quebrou o telhado do seu abrigo! O conserto custa R$ 25. Como você resolve?",
            opcaoA: {
                rotulo: "Consertar telhado (R$ 25)",
                custo: 25, retorno: 0, tipo: "emergencia", correta: true,
                tituloFeedback: "Abrigo protegido!",
                textoFeedback: "Graças às suas escolhas anteriores, você tinha reserva para pagar o conserto sem aperto!"
            },
            opcaoB: {
                rotulo: "Deixar quebrado (R$ 0)",
                custo: 0, retorno: 0, tipo: "emergencia", correta: false,
                tituloFeedback: "Risco na proteção!",
                textoFeedback: "Adiar um conserto urgente deixa seu abrigo vulnerável. Guardar reais serve para emergências!"
            }
        }
    ],

    '9-11': [
        {
            numero: 1,
            tema: "Custo-Benefício",
            titulo: "A Oficina de Ferramentas",
            resumo: "Compare utilidade real contra aparência.",
            texto: "Você tem R$ 50 e precisa minerar. Duas picaretas têm exatamente a mesma força. Qual você escolhe?",
            opcaoA: {
                rotulo: "Picareta de Ferro (R$ 25)",
                custo: 25, retorno: 0, tipo: "compra", correta: true,
                tituloFeedback: "Ótimo custo-benefício!",
                textoFeedback: "Você escolheu pela eficiência, fez o mesmo trabalho e manteve R$ 25 de reserva."
            },
            opcaoB: {
                rotulo: "Picareta Dourada (R$ 45)",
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
                rotulo: "Minerar carvão (+R$ 25)",
                custo: 0, retorno: 25, tipo: "ganho", correta: true,
                tituloFeedback: "Meta mais próxima!",
                textoFeedback: "Você focou no objetivo, vendeu o carvão extraído e somou +R$ 25 ao seu caixa."
            },
            opcaoB: {
                rotulo: "Comprar tintas decorativas (R$ 20)",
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
            texto: "Uma explosão abriu um buraco no muro do seu armazém. Reconstruir agora custa R$ 25. O que faz?",
            opcaoA: {
                rotulo: "Reconstruir muro (R$ 25)",
                custo: 25, retorno: 0, tipo: "emergencia", correta: true,
                tituloFeedback: "Reserva bem utilizada!",
                textoFeedback: "Ter reais guardados permitiu resolver o imprevisto na hora sem perder seus itens."
            },
            opcaoB: {
                rotulo: "Deixar aberto (perde R$ 15)",
                custo: 15, retorno: 0, tipo: "emergencia", correta: false,
                tituloFeedback: "Prejuízo evitável!",
                textoFeedback: "Sem o muro, animais entraram no armazém e você perdeu suprimentos equivalentes a R$ 15."
            }
        },
        {
            numero: 4,
            tema: "Consumo Consciente",
            titulo: "O Mercador Ambulante",
            resumo: "Cuidado com promoções de itens desnecessários.",
            texto: "Você só precisa de 1 bússola. O mercador oferece 1 por R$ 10 ou um pacote com 4 por R$ 35.",
            opcaoA: {
                rotulo: "Comprar só 1 bússola (R$ 10)",
                custo: 10, retorno: 0, tipo: "compra", correta: true,
                tituloFeedback: "Consumo consciente!",
                textoFeedback: "Comprar apenas o que você realmente precisa evita desperdício e preserva seu saldo."
            },
            opcaoB: {
                rotulo: "Combo 4 bússolas (R$ 35)",
                custo: 35, retorno: 0, tipo: "compra", correta: false,
                tituloFeedback: "Armadilha do desconto!",
                textoFeedback: "Mesmo saindo mais barato por unidade, você gastou R$ 25 a mais em 3 itens inúteis."
            }
        },
        {
            numero: 5,
            tema: "Crédito e Juros",
            titulo: "O Empréstimo do Ferreiro",
            resumo: "Pagar à vista com desconto ou parcelar com juros?",
            texto: "Você precisa de uma armadura completa. Comprando à vista custa R$ 30; pegando emprestado sai por R$ 45.",
            opcaoA: {
                rotulo: "Pagar à vista (R$ 30)",
                custo: 30, retorno: 10, tipo: "emergencia", correta: true,
                tituloFeedback: "Livre de dívidas!",
                textoFeedback: "Por ter planejado seu saldo, você pagou à vista, evitou juros e ganhou +R$ 10 de bônus!"
            },
            opcaoB: {
                rotulo: "Empréstimo com juros (R$ 45)",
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
            texto: "Você tem R$ 50 de capital inicial para a feira da vila. Como vai aplicar seu dinheiro?",
            opcaoA: {
                rotulo: "Comprar insumos (R$ 30)",
                custo: 30, retorno: 45, tipo: "compra", correta: true,
                tituloFeedback: "Visão de negócio!",
                textoFeedback: "Você investiu R$ 30, vendeu sua produção por R$ 45 e lucrou R$ 15 líquidos!"
            },
            opcaoB: {
                rotulo: "Caixa Misteriosa 3x (R$ 50)",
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
            texto: "Chegou o fechamento do mês na base. Você deve pagar a manutenção obrigatória (R$ 25) ou comprar skins?",
            opcaoA: {
                rotulo: "Pagar manutenção (R$ 25)",
                custo: 25, retorno: 10, tipo: "emergencia", correta: true,
                tituloFeedback: "Orçamento equilibrado!",
                textoFeedback: "Pagar contas essenciais em dia evita multas e ainda garantiu +R$ 10 de produtividade da guilda."
            },
            opcaoB: {
                rotulo: "Comprar skins da base (R$ 40)",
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
            texto: "Os preços na vila estão subindo (inflação). O que você faz com R$ 30 parados no inventário?",
            opcaoA: {
                rotulo: "Aplicar no Baú (+R$ 15 rendimento)",
                custo: 30, retorno: 45, tipo: "compra", correta: true,
                tituloFeedback: "O tempo trabalhou a seu favor!",
                textoFeedback: "Investir com rendimento superou a inflação da vila e adicionou +R$ 15 reais ao seu saldo."
            },
            opcaoB: {
                rotulo: "Deixar parado (-R$ 10 inflação)",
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
            texto: "Uma tempestade elétrica ameaça seus equipamentos raros. O seguro custa R$ 15. Você contrata?",
            opcaoA: {
                rotulo: "Contratar seguro (R$ 15)",
                custo: 15, retorno: 0, tipo: "compra", correta: true,
                tituloFeedback: "Risco controlado!",
                textoFeedback: "O raio atingiu a oficina, mas o seguro cobriu os danos e evitou um prejuízo muito maior."
            },
            opcaoB: {
                rotulo: "Arriscar sem seguro (-R$ 35 dano)",
                custo: 35, retorno: 0, tipo: "emergencia", correta: false,
                tituloFeedback: "Impacto no patrimônio!",
                textoFeedback: "Sem proteção, o conserto dos equipamentos consumiu R$ 35 do seu caixa de uma só vez."
            }
        },
        {
            numero: 5,
            tema: "Segurança Digital",
            titulo: "O Portal Suspeito",
            resumo: "Identifique golpes e phishing no ambiente digital.",
            texto: "Um desconhecido envia um link prometendo '100 Diamantes Grátis se digitar sua senha'. Qual sua atitude?",
            opcaoA: {
                rotulo: "Bloquear e denunciar (+R$ 10 bônus)",
                custo: 0, retorno: 10, tipo: "ganho", correta: true,
                tituloFeedback: "Segurança em primeiro lugar!",
                textoFeedback: "Você identificou uma tentativa de phishing, protegeu sua conta e ganhou +R$ 10 de recompensa."
            },
            opcaoB: {
                rotulo: "Clicar e digitar senha (-R$ 40 roubo)",
                custo: 40, retorno: 0, tipo: "emergencia", correta: false,
                tituloFeedback: "Conta invadida!",
                textoFeedback: "Nunca informe senhas ou dados pessoais em links suspeitos. O golpista levou R$ 40."
            }
        }
    ]
};


// ==========================================
// MOTOR DE ÁUDIO / ACESSIBILIDADE (VOZ PT-BR)
// ==========================================

function falarTexto(texto) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        let textoLimpo = texto.replace(/[✔⚠➡⬅🔊🎬•]/g, ' ').replace(/\s+/g, ' ').trim();
        let fala = new SpeechSynthesisUtterance(textoLimpo);
        fala.lang = 'pt-BR';
        fala.rate = 0.95;
        window.speechSynthesis.speak(fala);
    } else {
        alert("Seu navegador não suporta leitura em voz alta.");
    }
}

function pararAudio() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
}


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
    document.getElementById('hub-saldo').innerText = "R$ " + saldo;

    let listaMissoes = bancoMissoes[idade];
    let containerLista = document.getElementById('lista-missoes');
    containerLista.innerHTML = "";

    let concluidas = Object.keys(historico).length;
    document.getElementById('hub-progresso').innerText = concluidas + "/5";

    let banner = document.getElementById('banner-jornada');
    if (concluidas === 5) {
        banner.classList.remove('oculto');
        banner.className = "banner-info banner-sucesso";
        banner.innerText = "Parabéns! Você concluiu as 5 missões com R$ " + saldo + "!";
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
            '<div class="topo-dialogo">' +
                '<span class="tag-tema" style="margin-bottom: 0;">Missão ' + missao.numero + ' • ' + missao.tema + '</span>' +
                '<button type="button" class="btn-audio" onclick="narrarResumoMissao(' + missao.numero + ')" title="Ouvir resumo da missão">🔊 Ouvir</button>' +
            '</div>' +
            '<h3>' + missao.titulo + tagStatus + '</h3>' +
            '<p>' + missao.resumo + '</p>' +
            htmlBotao;

        containerLista.appendChild(card);
    });
}

function narrarResumoMissao(numeroMissao) {
    let idade = localStorage.getItem('alunoIdade');
    if (!idade || !bancoMissoes[idade]) return;

    let missao = bancoMissoes[idade][numeroMissao - 1];
    if (missao) {
        falarTexto("Missão " + missao.numero + ". " + missao.titulo + ". " + missao.resumo);
    }
}

function irParaMissao(numeroMissao) {
    pararAudio();
    localStorage.setItem('missaoAtual', numeroMissao);
    window.location.href = 'missao.html';
}

function reiniciarJornada() {
    pararAudio();
    localStorage.setItem('alunoSaldo', 50);
    localStorage.setItem('historicoMissoes', JSON.stringify({}));
    carregarHub();
}

function reverCutscene() {
    pararAudio();
    window.location.href = 'cutscene.html';
}

function sair() {
    pararAudio();
    localStorage.clear();
    window.location.href = 'index.html';
}


// ==========================================
// TELA 3: MISSÃO ATIVA, CENAS (6-8) E ÁUDIO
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
    document.getElementById('missao-saldo').innerText = "R$ " + saldoAtual;
    document.getElementById('missao-tema').innerText = missao.tema;
    document.getElementById('missao-titulo').innerText = missao.titulo;
    document.getElementById('missao-texto').innerText = missao.texto;

    renderizarCenaMissao(idade, missao);

    configurarBotaoOpcao('btn-opcao-a', missao.opcaoA, saldoAtual);
    configurarBotaoOpcao('btn-opcao-b', missao.opcaoB, saldoAtual);
}

function gerarHtmlExploradorEspera() {
    return (
        '<div class="cena-explorador-direita">' +
            '<div class="balao-espera">?</div>' +
            '<div class="avatar-bloco">' +
                '<div class="avatar-cabelo"></div>' +
                '<div class="avatar-cabeca">' +
                    '<span class="olho esq olho-piscando"></span>' +
                    '<span class="olho dir olho-piscando"></span>' +
                    '<span class="boca"></span>' +
                '</div>' +
                '<div class="avatar-tronco-area">' +
                    '<div class="manga-farda"></div>' +
                    '<div class="camisa-farda">' +
                        '<div class="if-grid farda-if">' +
                            '<span class="if-circulo branco"></span>' +
                            '<span class="if-bloco branco"></span>' +
                            '<span class="if-bloco branco"></span>' +
                            '<span class="if-bloco branco"></span>' +
                            '<span class="if-bloco branco"></span>' +
                            '<span class="if-vazio"></span>' +
                            '<span class="if-bloco branco"></span>' +
                            '<span class="if-bloco branco"></span>' +
                            '<span class="if-bloco branco"></span>' +
                            '<span class="if-bloco branco"></span>' +
                            '<span class="if-bloco branco"></span>' +
                            '<span class="if-vazio"></span>' +
                        '</div>' +
                    '</div>' +
                    '<div class="manga-farda">' +
                        '<span class="moeda-mao">R$</span>' +
                    '</div>' +
                '</div>' +
                '<div class="avatar-pernas">' +
                    '<span class="perna"></span>' +
                    '<span class="perna"></span>' +
                '</div>' +
            '</div>' +
        '</div>'
    );
}

function renderizarCenaMissao(idade, missao) {
    let palco = document.getElementById('palco-missao');
    if (!palco) return;

    if (idade !== '6-8' || !missao.cena) {
        palco.classList.add('oculto');
        palco.innerHTML = "";
        return;
    }

    palco.classList.remove('oculto');
    let exploradorHtml = gerarHtmlExploradorEspera();
    let soloHtml = '<div class="chao-grama solo-frente"></div><div class="chao-terra solo-frente"></div>';

    if (missao.cena === 'm1-anoitecer') {
        palco.className = "palco-cutscene cenario-anoitecer";
        palco.innerHTML =
            '<span class="estrela-pixel est-1"></span>' +
            '<span class="estrela-pixel est-2"></span>' +
            '<span class="estrela-pixel est-3"></span>' +
            '<span class="estrela-pixel est-4"></span>' +
            '<div class="sol-poente-direita"></div>' +
            '<div class="nuvem-bloco nuvem-alta-1"></div>' +
            '<div class="nuvem-bloco nuvem-alta-2"></div>' +
            '<div class="cena-vila-esquerda">' +
                '<div class="cidade-vila vila-compacta">' +
                    '<div class="casa-bloco">' +
                        '<div class="telhado-bloco"></div>' +
                        '<div class="parede-madeira">' +
                            '<span class="janela-bloco janela-acesa"></span>' +
                            '<span class="porta-bloco"></span>' +
                        '</div>' +
                    '</div>' +
                    '<div class="arvore-bloco">' +
                        '<div class="copa-arvore"></div>' +
                        '<div class="tronco-arvore"></div>' +
                    '</div>' +
                    '<div class="casa-bloco casa-grande">' +
                        '<div class="telhado-bloco"></div>' +
                        '<div class="parede-pedra">' +
                            '<span class="janela-bloco janela-acesa"></span>' +
                            '<span class="janela-bloco janela-acesa"></span>' +
                            '<span class="porta-bloco"></span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            exploradorHtml +
            '<div class="filtro-luminosidade"></div>' +
            soloHtml;
    }

    else if (missao.cena === 'm2-colheita') {
        palco.className = "palco-cutscene cenario-pre-chuva";
        palco.innerHTML =
            '<div class="nuvem-chuva nc-1"></div>' +
            '<div class="nuvem-chuva nc-2"></div>' +
            '<div class="cena-esquerda-base">' +
                '<div class="fazenda-bloco">' +
                    '<div class="celeiro-bloco">' +
                        '<div class="telhado-celeiro"></div>' +
                        '<div class="parede-celeiro">' +
                            '<span class="porta-celeiro"></span>' +
                        '</div>' +
                    '</div>' +
                    '<div class="canteiro-trigo">' +
                        '<span class="placa-recompensa">+R$ 20</span>' +
                        '<div class="fileira-trigo">' +
                            '<span class="haste-trigo t1"></span>' +
                            '<span class="haste-trigo t2"></span>' +
                            '<span class="haste-trigo t3"></span>' +
                            '<span class="haste-trigo t4"></span>' +
                            '<span class="haste-trigo t5"></span>' +
                        '</div>' +
                        '<div class="terra-arada"></div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            exploradorHtml +
            soloHtml;
    }

    else if (missao.cena === 'm3-cofrinho') {
        palco.className = "palco-cutscene cenario-dia";
        palco.innerHTML =
            '<div class="sol-esquerda"></div>' +
            '<div class="nuvem-bloco nuvem-alta-2"></div>' +
            '<div class="cena-esquerda-base">' +
                '<div class="grupo-cofrinho">' +
                    '<div class="bau-area">' +
                        '<div class="moeda-pulando">R$</div>' +
                        '<div class="bau-pedra">' +
                            '<div class="bau-tampa"></div>' +
                            '<div class="bau-corpo">' +
                                '<span class="fechadura-ouro"></span>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="meta-abrigo">' +
                        '<span class="tag-meta-casa">META</span>' +
                        '<div class="esboco-casa">' +
                            '<div class="esboco-telhado"></div>' +
                            '<div class="esboco-parede"></div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            exploradorHtml +
            soloHtml;
    }

    else if (missao.cena === 'm4-feira') {
        palco.className = "palco-cutscene cenario-dia";
        palco.innerHTML =
            '<div class="sol-esquerda"></div>' +
            '<div class="cena-esquerda-base">' +
                '<div class="grupo-barracas">' +
                    '<div class="barraca-feira">' +
                        '<span class="etiqueta-preco preco-justo">R$ 5</span>' +
                        '<div class="toldo-verde"></div>' +
                        '<div class="area-macas">' +
                            '<span class="maca-pixel"></span>' +
                            '<span class="maca-pixel"></span>' +
                            '<span class="maca-pixel"></span>' +
                        '</div>' +
                        '<div class="balcao-madeira"></div>' +
                    '</div>' +
                    '<div class="barraca-feira">' +
                        '<span class="etiqueta-preco preco-caro">R$ 20</span>' +
                        '<div class="toldo-vermelho"></div>' +
                        '<div class="area-macas">' +
                            '<span class="maca-pixel"></span>' +
                            '<span class="maca-pixel"></span>' +
                            '<span class="maca-pixel"></span>' +
                        '</div>' +
                        '<div class="balcao-madeira"></div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            exploradorHtml +
            soloHtml;
    }

    else if (missao.cena === 'm5-tempestade') {
        palco.className = "palco-cutscene cenario-tempestade";
        palco.innerHTML =
            '<div class="clarão-raio"></div>' +
            '<div class="nuvem-tempestade nt-1"></div>' +
            '<div class="nuvem-tempestade nt-2"></div>' +
            '<span class="gota-chuva g1"></span>' +
            '<span class="gota-chuva g2"></span>' +
            '<span class="gota-chuva g3"></span>' +
            '<span class="gota-chuva g4"></span>' +
            '<span class="gota-chuva g5"></span>' +
            '<span class="gota-chuva g6"></span>' +
            '<div class="cena-esquerda-base">' +
                '<div class="abrigo-danificado">' +
                    '<span class="etiqueta-preco preco-caro">R$ 25</span>' +
                    '<div class="telhado-quebrado">' +
                        '<span class="parte-telhado"></span>' +
                        '<span class="buraco-telhado"></span>' +
                        '<span class="parte-telhado"></span>' +
                    '</div>' +
                    '<div class="parede-abrigo">' +
                        '<span class="janela-bloco"></span>' +
                        '<span class="porta-bloco"></span>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            exploradorHtml +
            soloHtml;
    }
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

function narrarDilema() {
    let idade = localStorage.getItem('alunoIdade');
    let numMissao = Number(localStorage.getItem('missaoAtual') || 1);
    let missao = bancoMissoes[idade][numMissao - 1];
    if (!missao) return;

    let rotuloA = document.getElementById('btn-opcao-a').innerText;
    let rotuloB = document.getElementById('btn-opcao-b').innerText;

    let textoCompleto = missao.titulo + ". " + missao.texto + 
        " Primeira opção: " + rotuloA + ". Segunda opção: " + rotuloB + ".";
    falarTexto(textoCompleto);
}

function narrarConfirmacao() {
    let textoModal = document.getElementById('texto-confirmacao').innerText;
    falarTexto("Tem certeza? " + textoModal);
}

function narrarFeedback() {
    let titulo = document.getElementById('feedback-titulo').innerText;
    let texto = document.getElementById('feedback-texto').innerText;
    let saldo = document.getElementById('feedback-saldo').innerText;

    falarTexto(titulo + ". " + texto + " Seu saldo atual é de " + saldo + ".");
}

function abrirConfirmacao(letraOpcao) {
    pararAudio();
    let idade = localStorage.getItem('alunoIdade');
    let numMissao = Number(localStorage.getItem('missaoAtual') || 1);
    let saldoAtual = Number(localStorage.getItem('alunoSaldo') || 50);
    let missao = bancoMissoes[idade][numMissao - 1];
    let opcao = (letraOpcao === 'A') ? missao.opcaoA : missao.opcaoB;

    escolhaPendente = opcao;

    let saldoPrevisto = Math.max(0, saldoAtual - opcao.custo + opcao.retorno);
    let mensagem = "";

    if (opcao.custo > 0 && opcao.retorno > 0) {
        mensagem = "Você vai investir R$ " + opcao.custo + " e deve receber R$ " + opcao.retorno + " de volta. Saldo previsto: R$ " + saldoPrevisto + ".";
    } else if (opcao.custo > 0) {
        mensagem = "Essa escolha vai descontar R$ " + opcao.custo + ". Você ficará com R$ " + saldoPrevisto + " na carteira.";
    } else if (opcao.retorno > 0) {
        mensagem = "Você vai ganhar +R$ " + opcao.retorno + " e ficará com R$ " + saldoPrevisto + ".";
    } else {
        mensagem = "Você não vai gastar nem ganhar dinheiro agora. Saldo continuará em R$ " + saldoPrevisto + ".";
    }

    document.getElementById('texto-confirmacao').innerText = mensagem + " Confirmar?";
    document.getElementById('modal-confirmacao').classList.remove('oculto');
}

function fecharConfirmacao() {
    pararAudio();
    escolhaPendente = null;
    document.getElementById('modal-confirmacao').classList.add('oculto');
}

function confirmarEscolha() {
    if (!escolhaPendente) return;
    pararAudio();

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

    document.getElementById('missao-saldo').innerText = "R$ " + novoSaldo;
    document.getElementById('feedback-saldo').innerText = "R$ " + novoSaldo;

    if (semReservaSuficiente) {
        document.getElementById('feedback-titulo').innerText = "Reserva Insuficiente!";
        document.getElementById('feedback-texto').innerText = 
            "Você precisava de R$ " + escolhaPendente.custo + ", mas só tinha R$ " + saldoAtual + ". Seu saldo zerou! Isso mostra a importância de guardar reserva.";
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
    pararAudio();
    let numMissao = Number(localStorage.getItem('missaoAtual') || 1);
    if (numMissao < 5) {
        localStorage.setItem('missaoAtual', numMissao + 1);
        window.location.href = 'missao.html';
    } else {
        window.location.href = 'hub.html';
    }
}

function voltarParaMapa() {
    pararAudio();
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
                '<span>R$ ' + aluno.saldo + '</span>' +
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
        texto: "Você é um estudante explorador e começa com R$ 50. O dinheiro é limitado: se acabar, sua evolução para!",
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
        texto: "Pense bem antes de gastar, guarde reservas e proteja seus reais. Pronto para entrar na vila?",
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
    pararAudio();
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
    falarTexto(cenasAbertura[indiceCena].texto);
}

function pularCutscene() {
    pararAudio();
    localStorage.setItem('cutsceneVista', 'true');
    window.location.href = 'hub.html';
}
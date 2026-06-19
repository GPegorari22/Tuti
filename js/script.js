const header = document.querySelector('header');

header.addEventListener('mouseenter', () => {
    header.classList.add('header-expandido');
});

header.addEventListener('mouseleave', () => {
    header.classList.remove('header-expandido');
});

const logoHeader = document.querySelector('.logo-header');

if (logoHeader) {
    logoHeader.setAttribute('role', 'link');
    logoHeader.setAttribute('tabindex', '0');
    logoHeader.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
    logoHeader.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            window.location.href = 'index.html';
        }
    });
}

function configurarLinksRodape() {
    const linkWhatsApp = 'https://wa.me/5516981964333';
    const redes = {
        Instagram: 'https://www.instagram.com/',
        WhatsApp: linkWhatsApp,
        Facebook: 'https://www.facebook.com/'
    };
    const centralDuvidas = document.querySelector('.rodape-duvidas');

    if (centralDuvidas) {
        centralDuvidas.href = linkWhatsApp;
        centralDuvidas.target = '_blank';
        centralDuvidas.rel = 'noopener noreferrer';
        centralDuvidas.setAttribute('aria-label', 'Abrir central de dúvidas no WhatsApp');
    }

    Object.entries(redes).forEach(([nome, href]) => {
        const link = document.querySelector(`.rodape-redes a[aria-label="${nome}"]`);

        if (!link) {
            return;
        }

        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
    });
}

const obrasProgresso = [
    { slug: 'cancao-para-ninar', titulo: 'Canção para ninar menino grande', href: 'paginas-livro/cancao-para-ninar.html' },
    { slug: 'opusculo', titulo: 'Opúsculo Humanitário', href: 'paginas-livro/opusculo.html' },
    { slug: 'memorias-de-martha', titulo: 'Memórias de Martha', href: 'paginas-livro/memorias-de-martha.html' },
    { slug: 'geografia', titulo: 'Geografia', href: 'paginas-livro/geografia.html' },
    { slug: 'nebulosas', titulo: 'Nebulosas', href: 'paginas-livro/nebulosas.html' },
    { slug: 'paixao-segundo-gh', titulo: 'A paixão segundo G.H.', href: 'paginas-livro/paixao-segundo-gh.html' },
    { slug: 'a-visao-das-plantas', titulo: 'A visão das plantas', href: 'paginas-livro/a-visao-das-plantas.html' },
    { slug: 'caminho-de-pedras', titulo: 'Caminho de pedras', href: 'paginas-livro/caminho-de-pedras.html' },
    { slug: 'balada-de-amor-ao-vento', titulo: 'Balada de amor ao vento', href: 'paginas-livro/balada-de-amor-ao-vento.html' }
];

const chaveProgresso = 'tutiProgressoUsuario';

function progressoPadrao() {
    return {
        obrasVisitadas: [],
        obrasConcluidas: [],
        flashcards: {
            acertos: 0,
            erros: 0,
            respondidos: []
        },
        atualizadoEm: null
    };
}

function carregarProgresso() {
    try {
        const salvo = JSON.parse(localStorage.getItem(chaveProgresso));

        return {
            ...progressoPadrao(),
            ...salvo,
            flashcards: {
                ...progressoPadrao().flashcards,
                ...(salvo?.flashcards || {})
            }
        };
    } catch (error) {
        return progressoPadrao();
    }
}

function salvarProgresso(progresso) {
    progresso.atualizadoEm = new Date().toISOString();
    localStorage.setItem(chaveProgresso, JSON.stringify(progresso));
}

function atualizarPainelProgresso() {
    const painel = document.querySelector('.progresso-usuario');

    if (!painel) {
        return;
    }

    const progresso = carregarProgresso();
    const concluidas = progresso.obrasConcluidas.filter((slug) =>
        obrasProgresso.some((obra) => obra.slug === slug)
    );
    const percentual = Math.round((concluidas.length / obrasProgresso.length) * 100);
    const proximasObras = obrasProgresso.filter((obra) => !concluidas.includes(obra.slug)).slice(0, 3);
    const obraParaContinuar = obrasProgresso.find((obra) =>
        progresso.obrasVisitadas.includes(obra.slug) && !concluidas.includes(obra.slug)
    ) || proximasObras[0] || obrasProgresso[0];
    const percentualElemento = painel.querySelector('[data-progresso-percentual]');
    const barra = painel.querySelector('[data-progresso-barra]');
    const obras = painel.querySelector('[data-progresso-obras]');
    const flashcards = painel.querySelector('[data-progresso-flashcards]');
    const continuar = painel.querySelector('[data-progresso-continuar]');
    const lista = painel.querySelector('[data-progresso-lista]');

    percentualElemento.textContent = `${percentual}%`;
    barra.style.width = `${percentual}%`;
    obras.textContent = `${concluidas.length}/${obrasProgresso.length}`;
    flashcards.textContent = progresso.flashcards.acertos;
    continuar.href = obraParaContinuar.href;
    lista.innerHTML = '';

    (proximasObras.length ? proximasObras : obrasProgresso.slice(0, 3)).forEach((obra) => {
        const item = document.createElement('li');
        const link = document.createElement('a');

        link.href = obra.href;
        link.textContent = obra.titulo;
        item.appendChild(link);
        lista.appendChild(item);
    });
}

function registrarFlashcard(resposta, idFlashcard) {
    const progresso = carregarProgresso();

    if (!progresso.flashcards.respondidos.includes(idFlashcard)) {
        progresso.flashcards.respondidos.push(idFlashcard);
    }

    progresso.flashcards[resposta] += 1;
    salvarProgresso(progresso);
    atualizarPainelProgresso();
}

function configurarPainelProgresso() {
    const botaoLimpar = document.querySelector('[data-progresso-limpar]');

    if (!botaoLimpar) {
        return;
    }

    botaoLimpar.addEventListener('click', () => {
        localStorage.removeItem(chaveProgresso);
        atualizarPainelProgresso();
    });
}

const tituloCarrosel = document.querySelector('.carrosel h1');

function curvarTitulo() {
    const texto = tituloCarrosel.textContent.trim();
    const letras = [...texto];
    const meio = (letras.length - 1) / 2;
    let palavraAtual = null;

    tituloCarrosel.innerHTML = '';

    letras.forEach((letra, index) => {
        const distanciaDoCentro = (index - meio) / meio;
        const altura = Math.pow(Math.abs(distanciaDoCentro), 2) * 86;
        const rotacao = distanciaDoCentro * 34;

        if (letra === ' ') {
            const espaco = document.createElement('span');
            espaco.textContent = '\u00a0';
            espaco.classList.add('espaco-titulo');
            tituloCarrosel.appendChild(espaco);
            palavraAtual = null;
            return;
        }

        if (!palavraAtual) {
            palavraAtual = document.createElement('span');
            palavraAtual.classList.add('titulo-palavra');
            tituloCarrosel.appendChild(palavraAtual);
        }

        const span = document.createElement('span');
        span.textContent = letra === ' ' ? '\u00a0' : letra;
        span.classList.add('letra-titulo');
        span.style.setProperty('--altura-letra', `${altura}px`);
        span.style.setProperty('--rotacao-letra', `${rotacao}deg`);

        palavraAtual.appendChild(span);
    });
}

const livros = document.querySelectorAll('.livro-card');
let livroAtual = 2;
let intervaloCarrosel;

function atualizarCarrosel() {
    livros.forEach((livro, index) => {
        livro.className = 'livro-card';

        const posicao = (index - livroAtual + livros.length) % livros.length;

        if (posicao === 0) {
            livro.classList.add('ativo');
        } else if (posicao === 1) {
            livro.classList.add('proximo');
        } else if (posicao === 2) {
            livro.classList.add('distante-proximo');
        } else if (posicao === livros.length - 1) {
            livro.classList.add('anterior');
        } else if (posicao === livros.length - 2) {
            livro.classList.add('distante-anterior');
        }
    });
}

function proximoLivro() {
    livroAtual = (livroAtual + 1) % livros.length;
    atualizarCarrosel();
}

function iniciarCarrosel() {
    intervaloCarrosel = setInterval(proximoLivro, 2800);
}

livros.forEach((livro, index) => {
    livro.addEventListener('click', () => {
        if (index === livroAtual && livro.dataset.obra) {
            window.location.href = `paginas-livro/${livro.dataset.obra}.html`;
            return;
        }

        livroAtual = index;
        atualizarCarrosel();
        clearInterval(intervaloCarrosel);
        iniciarCarrosel();
    });
});

const recomendacoes = [
    {
        titulo: 'A vis\u00e3o das plantas',
        slug: 'a-visao-das-plantas',
        src: 'img/carrosel-img/plantas.jpg',
        alt: 'Capa do livro A vis\u00e3o das plantas'
    },
    {
        titulo: 'A paix\u00e3o segundo G.H.',
        slug: 'paixao-segundo-gh',
        src: 'img/carrosel-img/paixao.jpg',
        alt: 'Capa do livro A paix\u00e3o segundo G.H.'
    },
    {
        titulo: 'Caminho de pedras',
        slug: 'caminho-de-pedras',
        src: 'img/carrosel-img/pedras.jpg',
        alt: 'Capa do livro Caminho de pedras'
    },
    {
        titulo: 'Balada de amor ao vento',
        slug: 'balada-de-amor-ao-vento',
        src: 'img/carrosel-img/71ppoL8T3gL.jpg',
        alt: 'Capa do livro Balada de amor ao vento'
    },
    {
        titulo: 'Nebulosas',
        slug: 'nebulosas',
        src: 'img/carrosel-img/nebulosas.jpg',
        alt: 'Capa do livro Nebulosas'
    }
];

recomendacoes.forEach((livro) => {
    const imagem = new Image();
    imagem.src = livro.src;
});

const trilhoRecomendacoes = document.querySelector('.recomendacoes-livros');
const tituloRecomendacao = document.querySelector('.titulo-recomendacao');
const botaoRecomendacaoAnterior = document.querySelector('.seta-esquerda');
const botaoRecomendacaoProxima = document.querySelector('.seta-direita');
let recomendacaoAtual = 2;
let recomendacaoAnimando = false;

function normalizarIndice(indice, total) {
    return (indice + total) % total;
}

function criarCardRecomendacao(indiceLivro, destaque) {
    const livro = recomendacoes[indiceLivro];
    const card = document.createElement('article');
    const imagem = document.createElement('img');

    card.className = 'recomendacao-livro';
    card.dataset.indiceLivro = indiceLivro;

    if (destaque) {
        card.classList.add('recomendacao-destaque');
    }

    imagem.src = livro.src;
    imagem.alt = livro.alt;

    card.appendChild(imagem);
    card.addEventListener('click', () => {
        if (destaque && indiceLivro === recomendacaoAtual) {
            window.location.href = `paginas-livro/${livro.slug}.html`;
            return;
        }

        selecionarRecomendacao(indiceLivro);
    });

    return card;
}

function renderizarRecomendacoes(inicioOffset, quantidade, indiceDestaque) {
    trilhoRecomendacoes.innerHTML = '';

    for (let index = 0; index < quantidade; index += 1) {
        const indiceLivro = normalizarIndice(
            recomendacaoAtual + inicioOffset + index,
            recomendacoes.length
        );

        trilhoRecomendacoes.appendChild(
            criarCardRecomendacao(indiceLivro, index === indiceDestaque)
        );
    }
}

function atualizarTituloRecomendacao(indice = recomendacaoAtual) {
    tituloRecomendacao.textContent = `\u201c${recomendacoes[indice].titulo}\u201d`;
}

function deslocamentoCentralRecomendacao(indiceCentro = 2) {
    const janela = trilhoRecomendacoes.parentElement;
    const cardCentral = trilhoRecomendacoes.children[indiceCentro];

    if (!janela || !cardCentral || window.innerWidth > 640) {
        return 0;
    }

    return (janela.clientWidth / 2) - (cardCentral.offsetLeft + (cardCentral.offsetWidth / 2));
}

function posicaoRecomendacaoMobile(posicao, indiceCentro = 2) {
    return posicao + deslocamentoCentralRecomendacao(indiceCentro);
}

function aplicarPosicaoTrilho(posicao) {
    trilhoRecomendacoes.classList.remove('animando-slide');
    trilhoRecomendacoes.style.transform = `translate3d(${posicaoRecomendacaoMobile(posicao)}px, 0, 0)`;
    trilhoRecomendacoes.offsetWidth;
}

function distanciaEntreCards() {
    const primeiroCard = trilhoRecomendacoes.children[0];
    const segundoCard = trilhoRecomendacoes.children[1];

    if (!primeiroCard || !segundoCard) {
        return 0;
    }

    return segundoCard.offsetLeft - primeiroCard.offsetLeft;
}

function renderizarRecomendacoesParadas() {
    renderizarRecomendacoes(-2, 5, 2);
    aplicarPosicaoTrilho(0);
    atualizarTituloRecomendacao();
}

function animarTrocaRecomendacao(proximaRecomendacao, direcao) {
    if (recomendacaoAnimando) {
        return;
    }

    recomendacaoAnimando = true;
    const proximoIndice = normalizarIndice(proximaRecomendacao, recomendacoes.length);
    let distancia;

    atualizarTituloRecomendacao(proximoIndice);

    if (direcao > 0) {
        renderizarRecomendacoes(-2, 6, 3);
        aplicarPosicaoTrilho(0);
        distancia = distanciaEntreCards();
    } else {
        renderizarRecomendacoes(-3, 6, 2);
        distancia = distanciaEntreCards();
        aplicarPosicaoTrilho(-distancia);
    }

    function finalizarAnimacao(event) {
        if (event && event.target !== trilhoRecomendacoes) {
            return;
        }

        clearTimeout(tempoLimite);
        trilhoRecomendacoes.removeEventListener('transitionend', finalizarAnimacao);
        recomendacaoAtual = proximoIndice;
        renderizarRecomendacoesParadas();
        recomendacaoAnimando = false;
    }

    const tempoLimite = setTimeout(finalizarAnimacao, 700);
    trilhoRecomendacoes.addEventListener('transitionend', finalizarAnimacao);

    requestAnimationFrame(() => {
        trilhoRecomendacoes.classList.add('animando-slide');
        const posicaoFinal = direcao > 0 ? -distancia : 0;
        trilhoRecomendacoes.style.transform = `translate3d(${posicaoRecomendacaoMobile(posicaoFinal)}px, 0, 0)`;
    });
}

function mudarRecomendacao(direcao) {
    animarTrocaRecomendacao(recomendacaoAtual + direcao, direcao);
}

function selecionarRecomendacao(indiceSelecionado) {
    if (recomendacaoAnimando || indiceSelecionado === recomendacaoAtual) {
        return;
    }

    const diferenca = normalizarIndice(
        indiceSelecionado - recomendacaoAtual,
        recomendacoes.length
    );
    const direcao = diferenca <= Math.floor(recomendacoes.length / 2) ? 1 : -1;

    animarTrocaRecomendacao(indiceSelecionado, direcao);
}

botaoRecomendacaoAnterior.addEventListener('click', () => {
    mudarRecomendacao(-1);
});

botaoRecomendacaoProxima.addEventListener('click', () => {
    mudarRecomendacao(1);
});

window.addEventListener('resize', () => {
    if (!recomendacaoAnimando) {
        renderizarRecomendacoesParadas();
    }
});

const dataFuvest = new Date(2026, 10, 1);
const elementosContagem = {
    diasCentena: document.querySelector('[data-contagem="dias-centena"]'),
    diasDezena: document.querySelector('[data-contagem="dias-dezena"]'),
    diasUnidade: document.querySelector('[data-contagem="dias-unidade"]'),
    horasDezena: document.querySelector('[data-contagem="horas-dezena"]'),
    horasUnidade: document.querySelector('[data-contagem="horas-unidade"]'),
    minutosDezena: document.querySelector('[data-contagem="minutos-dezena"]'),
    minutosUnidade: document.querySelector('[data-contagem="minutos-unidade"]')
};

function separarDigitos(valor, quantidade = 2) {
    return String(Math.max(0, valor)).padStart(quantidade, '0').slice(-quantidade);
}

function atualizarGrupoContagem(elementos, valor) {
    const digitos = separarDigitos(valor, elementos.length);

    elementos.forEach((elemento, indice) => {
        elemento.textContent = digitos[indice];
    });
}

function calcularContagemFuvest() {
    const agora = new Date();
    const diferenca = Math.max(0, dataFuvest - agora);
    const minutosTotais = Math.floor(diferenca / (1000 * 60));
    const dias = Math.floor(minutosTotais / (60 * 24));
    const horas = Math.floor((minutosTotais % (60 * 24)) / 60);
    const minutos = minutosTotais % 60;

    return { dias, horas, minutos };
}

function atualizarContagemFuvest() {
    const { dias, horas, minutos } = calcularContagemFuvest();

    atualizarGrupoContagem(
        [
            elementosContagem.diasCentena,
            elementosContagem.diasDezena,
            elementosContagem.diasUnidade
        ],
        dias
    );
    atualizarGrupoContagem(
        [elementosContagem.horasDezena, elementosContagem.horasUnidade],
        horas
    );
    atualizarGrupoContagem(
        [elementosContagem.minutosDezena, elementosContagem.minutosUnidade],
        minutos
    );
}

curvarTitulo();
atualizarCarrosel();
iniciarCarrosel();
renderizarRecomendacoesParadas();
atualizarContagemFuvest();
configurarPainelProgresso();
atualizarPainelProgresso();
configurarLinksRodape();
setInterval(atualizarContagemFuvest, 1000);

const autoras = [
    {
        nome: 'Clarice Lispector',
        src: 'img/autoras/clarice.png',
        modalSrc: 'img/autoras-modal/clarice.png',
        alt: 'Clarice Lispector',
        cor: '#98231C',
        bio: 'Clarice Lispector nasceu em 1920, na Ucrânia, e chegou ao Brasil ainda bebê. Tornou-se uma das maiores escritoras brasileiras do século XX, conhecida por romances e contos de forte introspecção, como Perto do coração selvagem, A paixão segundo G.H. e A hora da estrela.'
    },
    {
        nome: 'Conceição Evaristo',
        src: 'img/autoras/conceicao.png',
        modalSrc: 'img/autoras-modal/conceicao.png',
        alt: 'Conceição Evaristo',
        cor: '#7F5D52',
        bio: 'Maria da Conceição Evaristo de Brito nasceu em Belo Horizonte, em 1946. Escritora, professora e pesquisadora, criou uma obra marcada pela memória, pela experiência negra e pela ideia de escrevivência, presente em livros como Ponciá Vicêncio, Becos da memória e Olhos d água.'
    },
    {
        nome: 'Djaimilia Pereira de Almeida',
        src: 'img/autoras/djamila.png',
        modalSrc: 'img/autoras-modal/djaimilia.png',
        alt: 'Djaimilia Pereira de Almeida',
        cor: '#A42693',
        bio: 'Djaimilia Pereira de Almeida nasceu em Luanda, em 1982, e cresceu nos arredores de Lisboa. Escritora e ensaísta luso-angolana, doutorou-se em Teoria da Literatura e estreou em 2015 com Esse cabelo, abrindo uma obra que pensa identidade, memória, colonialidade e língua portuguesa.'
    },
    {
        nome: 'Júlia Lopes de Almeida',
        src: 'img/autoras/julia.png',
        modalSrc: 'img/autoras-modal/julia.png',
        alt: 'Júlia Lopes de Almeida',
        cor: '#884B7B',
        bio: 'Júlia Valentina da Silveira Lopes de Almeida nasceu no Rio de Janeiro, em 1862. Foi romancista, cronista, dramaturga e jornalista, uma das primeiras escritoras profissionais do Brasil, com atuação importante em debat?s sobre educação, abolição e direitos das mulheres.'
    },
    {
        nome: 'Narcisa Amália',
        src: 'img/autoras/narcisa.png',
        modalSrc: 'img/autoras-modal/narcisia.png',
        alt: 'Narcisa Amália',
        cor: '#F3B021',
        bio: 'Narcisa Amália de Oliveira Campos nasceu em São João da Barra, em 1856. Poeta, jornalista e ativista, publicou Nebulosas e participou de discussões sobre abolição, educação e direitos das mulheres, tornando-se uma voz marcante da literatura brasileira do século XIX.'
    },
    {
        nome: 'Nísia Floresta',
        src: 'img/autoras/nisia.png',
        modalSrc: 'img/autoras-modal/nisia.png',
        alt: 'Nísia Floresta',
        cor: '#A1CB61',
        bio: 'Dionísia Gonçalves Pinto, conhecida como Nísia Floresta Brasileira Augusta, nasceu no Rio Grande do Norte, em 1810. Escritora e educadora, é lembrada como pioneira do feminismo no Brasil por defender a educação feminina e publicar obras como Direitos das mulheres e injustiça dos homens e Opúsculo humanitário.'
    },
    {
        nome: 'Paulina Chiziane',
        src: 'img/autoras/paulina.png',
        modalSrc: 'img/autoras-modal/paulina.png',
        alt: 'Paulina Chiziane',
        cor: '#DB7A1B',
        bio: 'Paulina Chiziane nasceu em Manjacaze, Moçambique, em 1955. Considerada a primeira mulher moçambicana a publicar um romance, estreou com Balada de amor ao vento e recebeu o Prêmio Camões em 2021. Sua escrita aborda oralidade, gênero, tradição e conflitos sociais.'
    },
    {
        nome: 'Rachel de Queiroz',
        src: 'img/autoras/rachel.png',
        modalSrc: 'img/autoras-modal/rachel.png',
        alt: 'Rachel de Queiroz',
        cor: '#FB7C21',
        bio: 'Rachel de Queiroz nasceu em Fortaleza, em 1910. Romancista, cronista, jornalista e tradutora, destacou-se no modernismo de crítica social com O quinze e tornou-se a primeira mulher a ingressar na Academia Brasileira de Letras, em 1977.'
    },
    {
        nome: 'Sophia de Mello Breyner Andresen',
        src: 'img/autoras/sophia.png',
        modalSrc: 'img/autoras-modal/sophia.png',
        alt: 'Sophia de Mello Breyner Andresen',
        cor: '#112F6E',
        bio: 'Sophia de Mello Breyner Andresen nasceu no Porto, em 1919, e morreu em Lisboa, em 2004. É uma das grandes poetas portuguesas do século XX, autora de uma poesia ligada ao mar, à justiça, à claridade e ao compromisso ético.'
    }
];

const autorasExtras = [
    {
        obraSrc: 'img/mockups/paixao-mockup.png',
        obraAlt: 'Capa do livro A paixao segundo G.H.',
        obraTitulo: 'A paixão segundo G.H.',
        obraHref: 'paginas-livro/paixao-segundo-gh.html',
        temas: ['Introspecção', 'Existência', 'Linguagem'],
        bioModal: 'Clarice Lispector é uma das maiores escritoras brasileiras do século XX. Sua obra combina investigacao interior, estranhámento e linguagem intensa para pensar identidade, desejo e existência.'
    },
    {
        obraSrc: 'img/mockups/cancao-mockup.png',
        obraAlt: 'Capa do livro Canção para ninar menino grande',
        obraTitulo: 'Canção para ninar menino grande',
        obraHref: 'paginas-livro/cancao-para-ninar.html',
        temas: ['Escrevivência', 'Memória', 'Ancestralidade'],
        bioModal: 'Conceição Evaristo é escritora, professora e pesquisadora brasileira. Sua literatura transforma memória, experiência negra e vida coletiva em narrativa sensível e crítica.'
    },
    {
        obraSrc: 'img/mockups/plantas-mockup.png',
        obraAlt: 'Capa do livro A visão das plantas',
        obraTitulo: 'A visão das plantas',
        obraHref: 'paginas-livro/a-visao-das-plantas.html',
        temas: ['Literatura africana', 'Colonialismo', 'Angola, Portugal.'],
        bioModal: 'Djaimilia Pereira de Almeida é uma escritora angolana contemporânea reconhecida pela escrita sensível e poética. Suas obras abordam identidade, deslocamento, memoria e os impactos do colonialismo nas relações humanas.'
    },
    {
        obraSrc: 'img/mockups/memorias-mockup.png',
        obraAlt: 'Capa do livro Memórias de Martha',
        obraTitulo: 'Memórias de Martha',
        obraHref: 'paginas-livro/memorias-de-martha.html',
        temas: ['Sociedade', 'Educação', 'Mulheres'],
        bioModal: 'Julia Lopes de Almeida foi romancista, cronista, dramaturga e jornalista. Uma das primeiras escritoras profissionais do Brasil, discutiu educacao, sociedade e direitos das mulheres.'
    },
    {
        obraSrc: 'img/mockups/nebulosas-mockup.png',
        obraAlt: 'Capa do livro Nebulosas',
        obraTitulo: 'Nebulosas',
        obraHref: 'paginas-livro/nebulosas.html',
        temas: ['Poesia', 'Abolição', 'Natureza'],
        bioModal: 'Narcisa Amalia foi poeta, jornalista e ativista brasileira do século XIX. Sua escrita lirica dialoga com natureza, liberdade, educacao e defesa de direitos.'
    },
    {
        obraSrc: 'img/mockups/opusculo-mockup.png',
        obraAlt: 'Capa do livro Opúsculo humanitario',
        obraTitulo: 'Opúsculo Humanitário',
        obraHref: 'paginas-livro/opusculo.html',
        temas: ['Educação', 'Feminismo', 'Cidadania'],
        bioModal: 'Nísia Floresta foi escritora e educadora brasileira, lembrada como pioneira do feminismo no Brasil. Defendeu educacao feminina, cidadania e participacao intelectual das mulheres.'
    },
    {
        obraSrc: 'img/mockups/balada-mockup.png',
        obraAlt: 'Capa do livro Balada de amor ao vento',
        obraTitulo: 'Balada de amor ao vento',
        obraHref: 'paginas-livro/balada-de-amor-ao-vento.html',
        temas: ['Oralidade', 'Tradição', 'Gênero'],
        bioModal: 'Paulina Chiziane é uma escritora moçambicana essencial. Sua obra aproxima oralidade, crítica social, tradição e autonomia feminina em narrativas de grande força cultural.'
    },
    {
        obraSrc: 'img/mockups/caminho-mockup.png',
        obraAlt: 'Capa do livro Caminho de pedras',
        obraTitulo: 'Caminho de pedras',
        obraHref: 'paginas-livro/caminho-de-pedras.html',
        temas: ['Modernismo', 'Política', 'Conflito social'],
        bioModal: 'Rachel de Queiroz foi romancista, cronista, jornalista e tradutora. Sua escrita modernista trabalha tensões sociais, escolhas afetivas e a vida brasileira do século XX.'
    },
    {
        obraSrc: 'img/mockups/geografia-mockup.png',
        obraAlt: 'Capa do livro Geografia',
        obraTitulo: 'Geografia',
        obraHref: 'paginas-livro/geografia.html',
        temas: ['Mar', 'Justiça', 'Paisagem'],
        bioModal: 'Sophia de Mello Breyner Andresen é uma das grandes poetas portuguesas do século XX. Sua poesia une mar, claridade, memoria, paisagem e compromisso ético.'
    }
];

const paletasLivros = {
    'A paixão segundo G.H.': ['#F2B199', '#8C764D', '#F2D6B3', '#40331B'],
    'Canção para ninar menino grande': ['#BF8C4E', '#8C5C32', '#73351F', '#590F0F'],
    'A visão das plantas': ['#F26398', '#0367A6', '#C0222C', '#1E2026'],
    'Memórias de Martha': ['#592A19', '#A6691F', '#D98218', '#F2AE2E'],
    Nebulosas: ['#261E59', '#1C1740', '#2C2973', '#5FCDD9', '#F2F2F2'],
    'Opúsculo Humanitário': ['#4E4BA6', '#8A88BF', '#5D60A6', '#A3A4BF', '#F2F2F2'],
    'Balada de amor ao vento': ['#BF4E78', '#664A8C', '#4A8C4F', '#8A8C4A', '#D99543'],
    'Caminho de pedras': ['#59040C', '#A60F1B', '#F2B807', '#D98218'],
    Geografia: ['#A60D61', '#BF048D', '#D9751E', '#A62626']
};

autoras.forEach((autora, indice) => {
    Object.assign(autora, autorasExtras[indice]);
});

const trilhoAutoras = document.querySelector('.autoras-trilho');
const botaoAutoraAnterior = document.querySelector('.seta-autora-esquerda');
const botaoAutoraProxima = document.querySelector('.seta-autora-direita');
const modalAutora = document.createElement('section');

let autoraAtual = 0;
let autoraAnimando = false;

modalAutora.className = 'autora-modal';
modalAutora.setAttribute('aria-hidden', 'true');
modalAutora.innerHTML = `
    <div class="autora-modal-card" role="dialog" aria-modal="true" aria-labelledby="autora-modal-titulo">
        <div class="autora-modal-topo">
            <h2 id="autora-modal-titulo"></h2>
            <button class="autora-modal-fechar" type="button" aria-label="Fechar biografia">X</button>
        </div>
        <div class="autora-modal-corpo">
            <p class="autora-modal-bio"></p>
            <div class="autora-modal-imagem-area">
                <img class="autora-modal-imagem" src="" alt="">
            </div>
            <div class="autora-modal-detalhes">
                <section class="autora-modal-temas" aria-label="Temas da autora">
                    <div>
                        <strong>TEMAS</strong>
                        <ul class="autora-modal-temas-lista"></ul>
                    </div>
                    <img class="autora-modal-livro" src="" alt="">
                </section>
                <a class="autora-modal-obra" href="#outros-titulos">Ler obra</a>
            </div>
        </div>
    </div>
`;
document.body.appendChild(modalAutora);

const modalAutoraCard = modalAutora.querySelector('.autora-modal-card');
const modalAutoraTitulo = modalAutora.querySelector('#autora-modal-titulo');
const modalAutoraImagem = modalAutora.querySelector('.autora-modal-imagem');
const modalAutoraBio = modalAutora.querySelector('.autora-modal-bio');
const modalAutoraLivro = modalAutora.querySelector('.autora-modal-livro');
const modalAutoraTemas = modalAutora.querySelector('.autora-modal-temas-lista');
const modalAutoraObra = modalAutora.querySelector('.autora-modal-obra');
const botaoFecharModalAutora = modalAutora.querySelector('.autora-modal-fechar');

function abrirModalAutora(indiceAutora) {
    const autora = autoras[indiceAutora];
    const paleta = paletasLivros[autora.obraTitulo] || [autora.cor, autora.cor, autora.cor, '#ffffff'];

    modalAutora.style.setProperty('--cor-autora', paleta[0]);
    modalAutora.style.setProperty('--cor-autora-secundaria', paleta[1] || paleta[0]);
    modalAutora.style.setProperty('--cor-autora-terciaria', paleta[2] || paleta[0]);
    modalAutora.style.setProperty('--cor-autora-acento', paleta[3] || paleta[0]);
    modalAutora.style.setProperty('--cor-autora-clara', paleta[4] || '#F2F2F2');
    modalAutoraTitulo.textContent = autora.nome;
    modalAutoraImagem.src = autora.modalSrc;
    modalAutoraImagem.alt = autora.alt;
    modalAutoraLivro.src = autora.obraSrc;
    modalAutoraLivro.alt = autora.obraAlt;
    modalAutoraBio.textContent = autora.bioModal || autora.bio;
    modalAutoraTemas.innerHTML = autora.temas.map((tema) => `<li>${tema}</li>`).join('');
    modalAutoraObra.href = autora.obraHref || '#outros-titulos';
    modalAutoraObra.style.setProperty('--cor-autora', paleta[0]);
    modalAutora.classList.add('autora-modal-aberto');
    modalAutora.setAttribute('aria-hidden', 'false');
    document.body.classList.add('autora-modal-sem-scroll');
    botaoFecharModalAutora.focus();
}

function fecharModalAutora() {
    modalAutora.classList.remove('autora-modal-aberto');
    modalAutora.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('autora-modal-sem-scroll');
}

function criarCardAutora(indiceAutora) {
    const autora = autoras[indiceAutora];
    const card = document.createElement('article');
    const imagem = document.createElement('img');

    card.className = 'autora-card';
    card.dataset.indiceAutora = indiceAutora;
    card.title = autora.nome;

    imagem.src = autora.src;
    imagem.alt = autora.alt;

    card.appendChild(imagem);
    card.addEventListener('click', () => {
        abrirModalAutora(indiceAutora);
    });

    return card;
}

function normalizarIndiceAutora(indice) {
    return (indice + autoras.length) % autoras.length;
}

function renderizarAutoras(indiceInicio, quantidade) {
    trilhoAutoras.innerHTML = '';

    for (let i = 0; i < quantidade; i++) {
        const indice = normalizarIndiceAutora(indiceInicio + i);
        trilhoAutoras.appendChild(criarCardAutora(indice));
    }
}

function distanciaEntreAutoras() {
    const primeiroCard = trilhoAutoras.children[0];
    const segundoCard = trilhoAutoras.children[1];

    if (!primeiroCard || !segundoCard) {
        return 0;
    }

    return segundoCard.offsetLeft - primeiroCard.offsetLeft;
}

function renderizarAutorasParadas() {
    renderizarAutoras(autoraAtual - 3, 7);
    trilhoAutoras.style.transform = 'translate3d(0, 0, 0)';
    trilhoAutoras.classList.remove('animando-autoras');
}

function animarTrocaAutora(proximaAutora, direcao) {
    if (autoraAnimando) {
        return;
    }

    autoraAnimando = true;
    const proximoIndice = normalizarIndiceAutora(proximaAutora);
    let distancia;

    if (direcao > 0) {
        renderizarAutoras(autoraAtual - 3, 8);
        trilhoAutoras.style.transform = 'translate3d(0, 0, 0)';
        trilhoAutoras.offsetWidth;
        distancia = distanciaEntreAutoras();
    } else {
        renderizarAutoras(autoraAtual - 4, 8);
        distancia = distanciaEntreAutoras();
        trilhoAutoras.style.transform = `translate3d(${-distancia}px, 0, 0)`;
        trilhoAutoras.offsetWidth;
    }

    function finalizarAnimacao(event) {
        if (event && event.target !== trilhoAutoras) {
            return;
        }

        clearTimeout(tempoLimite);
        trilhoAutoras.removeEventListener('transitionend', finalizarAnimacao);
        autoraAtual = proximoIndice;
        renderizarAutorasParadas();
        autoraAnimando = false;
    }

    const tempoLimite = setTimeout(finalizarAnimacao, 700);
    trilhoAutoras.addEventListener('transitionend', finalizarAnimacao);

    requestAnimationFrame(() => {
        trilhoAutoras.classList.add('animando-autoras');
        trilhoAutoras.style.transform = direcao > 0
            ? `translate3d(${-distancia}px, 0, 0)`
            : 'translate3d(0, 0, 0)';
    });
}

function mudarAutora(direcao) {
    animarTrocaAutora(autoraAtual + direcao, direcao);
}

function selecionarAutora(indiceSelecionado) {
    if (autoraAnimando || indiceSelecionado === autoraAtual) {
        return;
    }

    const diferenca = normalizarIndiceAutora(
        indiceSelecionado - autoraAtual
    );
    const direcao = diferenca <= Math.floor(autoras.length / 2) ? 1 : -1;

    animarTrocaAutora(indiceSelecionado, direcao);
}

botaoAutoraAnterior.addEventListener('click', () => {
    mudarAutora(-1);
});

botaoAutoraProxima.addEventListener('click', () => {
    mudarAutora(1);
});

renderizarAutorasParadas();

botaoFecharModalAutora.addEventListener('click', fecharModalAutora);

modalAutora.addEventListener('click', (event) => {
    if (event.target === modalAutora) {
        fecharModalAutora();
    }
});

const flashcardsPorLivro = [
    {
        titulo: 'A vis\u00e3o das plantas',
        cards: [
            {
                frente: 'Qual \u00e9 uma chave de leitura importante em A vis\u00e3o das plantas?',
                verso: 'Observar como natureza, corpo e percep\u00e7\u00e3o criam formas diferentes de conhecer o mundo.',
                explicacao: 'A obra n\u00e3o trabalha apenas enredo. Ela pede at?n\u00e7\u00e3o \u00e0s imagens e ao modo como o olhar organiza a experi\u00eancia.'
            },
            {
                frente: 'Por que a natureza \u00e9 central nessa obra?',
                verso: 'Porque ela funciona como linguagem, mem\u00f3ria e forma de questionar a rela\u00e7\u00e3o humana com o mundo.',
                explicacao: 'A natureza n\u00e3o aparece s\u00f3 como cen\u00e1rio. Ela participa da constru\u00e7\u00e3o dos sentidos e das reflex\u00f5es da obra.'
            },
            {
                frente: 'Que tipo de leitura a obra exige?',
                verso: 'Uma leitura atenta \u00e0 linguagem, \u00e0s imagens e aos deslocamentos de perspectiva.',
                explicacao: 'Tentar estudar s\u00f3 por resumo pode esconder o mais importante: como a forma do texto produz interpreta\u00e7\u00e3o.'
            }
        ]
    },
    {
        titulo: 'A paix\u00e3o segundo G.H.',
        cards: [
            {
                frente: 'O que desencadeia a crise existêncial de G.H.?',
                verso: 'O encontro com uma barata no quarto da empregada, que faz G.H. questionar sua identidade e o sentido da vida.',
                explicacao: 'A barata provoca uma experi\u00eancia-limite. A cena desmonta certezas de classe, identidade, controle e humanidade.'
            },
            {
                frente: 'Qual \u00e9 o papel de Janair na obra?',
                verso: 'Mesmo ausente, Janair revela tens\u00f5es de classe, apagamento e o olhar limitado de G.H. sobre o outro.',
                explicacao: 'O quarto de Janair confronta G.H. com uma presen\u00e7a que ela ignorava. Isso torna a aus\u00eancia da personagem muito significativa.'
            },
            {
                frente: 'Por que a linguagem \u00e9 t\u00e3o importante no romance?',
                verso: 'Porque G.H. tenta transformar uma experi\u00eancia quase indiz\u00edvel em palavra.',
                explicacao: 'O romance \u00e9 tamb\u00e9m uma luta com a linguagem: narrar a crise \u00e9 parte da pr\u00f3pria crise.'
            }
        ]
    },
    {
        titulo: 'Caminho de pedras',
        cards: [
            {
                frente: 'Que conflito aparece com for\u00e7a em Caminho de pedras?',
                verso: 'O choque entre vida pessoal, milit\u00e2ncia, desigualdade social e escolhas afetivas.',
                explicacao: 'A obra relaciona drama individual e contexto social. Por isso, ler apenas como hist\u00f3ria amorosa deixa uma parte essencial de fora.'
            },
            {
                frente: 'Por que o contexto hist\u00f3rico importa nessa obra?',
                verso: 'Porque as personagens s\u00e3o atravessadas por tens\u00f5es pol\u00edticas, sociais e de classe.',
                explicacao: 'As escolhas das personagens n\u00e3o acontecem no vazio. Elas respondem a press\u00f5es coletivas do tempo em que vivem.'
            },
            {
                frente: 'Qual tema ajuda a estudar a obra para vestibular?',
                verso: 'Engajamento social, amadurecimento, trabalho, g\u00eanero e conflito entre desejo individual e responsabilidade coletiva.',
                explicacao: 'Esses temas conectam forma, personagem e sociedade, que costumam ser caminhos fortes de an\u00e1lise em prova.'
            }
        ]
    },
    {
        titulo: 'Balada de amor ao vento',
        cards: [
            {
                frente: 'Que cr\u00edtica social aparece em Balada de amor ao vento?',
                verso: 'A cr\u00edtica ao patriarcado e \u00e0s tradi\u00e7\u00f5es que limitam a autonomia feminina.',
                explicacao: 'A obra coloca amor, casamento e poder em conflito. O ponto n\u00e3o \u00e9 s\u00f3 romance, mas tamb\u00e9m estrutura social.'
            },
            {
                frente: 'Como a tradi\u00e7\u00e3o aparece na narrativa?',
                verso: 'Como uma for\u00e7a coletiva que organiza expectativas, afetos e pap\u00e9is sociais.',
                explicacao: 'A tradi\u00e7\u00e3o influencia decis\u00f5es pessoais. Por isso, comunidade e indiv\u00edduo precisam ser lidos juntos.'
            },
            {
                frente: 'Qual tema \u00e9 central para entender as personagens femininas?',
                verso: 'A busca por autonomia em uma sociedade marcada por normas patriarcais.',
                explicacao: 'As personagens enfrentam limites impostos por costume, fam\u00edlia e poder masculino.'
            }
        ]
    },
    {
        titulo: 'Nebulosas',
        cards: [
            {
                frente: 'Que tipo de obra \u00e9 Nebulosas?',
                verso: 'Uma obra po\u00e9tica marcada por subjetividade, imagens da natureza, amor, melancolia e idealiza\u00e7\u00e3o.',
                explicacao: 'Por ser poesia, o foco n\u00e3o est\u00e1 em enredo tradicional, mas no eu l\u00edrico, nas imagens e no tom.'
            },
            {
                frente: 'O que analisar em vez de personagens?',
                verso: 'O eu l\u00edrico, as imagens po\u00e9ticas, o ritmo, o tom emocional e a rela\u00e7\u00e3o com a natureza.',
                explicacao: 'Aplicar o mesmo m\u00e9todo de romance pode atrapalhar. Em poesia, a voz e a linguagem conduzem a leitura.'
            },
            {
                frente: 'Quais temas se repetem em Nebulosas?',
                verso: 'Amor, melancolia, religiosidade, natureza, idealiza\u00e7\u00e3o e mundo interior.',
                explicacao: 'Esses temas ajudam a reconhecer o projeto l\u00edrico da obra e seu di\u00e1logo com tradi\u00e7\u00f5es liter\u00e1rias.'
            }
        ]
    },
    {
        titulo: 'Can\u00e7\u00e3o para ninar menino grande',
        cards: [
            {
                frente: 'Qual ideia de Concei\u00e7\u00e3o Evaristo ajuda a ler a obra?',
                verso: 'A escreviv\u00eancia: uma escrita atravessada por mem\u00f3ria, corpo, experi\u00eancia e vida coletiva.',
                explicacao: 'A obra n\u00e3o separa forma liter\u00e1ria e viv\u00eancia social. A experi\u00eancia vira mat\u00e9ria de escrita.'
            },
            {
                frente: 'Que temas aparecem com for\u00e7a nessa narrativa?',
                verso: 'Mem\u00f3ria, afeto, identidade, experi\u00eancia negra, rela\u00e7\u00f5es sociais e marcas da viol\u00eancia simb\u00f3lica.',
                explicacao: 'Esses temas ajudam a entender como a narrativa combina intimidade e dimens\u00e3o social.'
            }
        ]
    },
    {
        titulo: 'Op\u00fasculo Humanit\u00e1rio',
        cards: [
            {
                frente: 'Qual \u00e9 a defesa central de Op\u00fasculo Humanit\u00e1rio?',
                verso: 'A defesa da educa\u00e7\u00e3o feminina e da participa\u00e7\u00e3o das mulheres na vida social e intelectual.',
                explicacao: 'O texto \u00e9 argumentativo. Seu centro est\u00e1 na cr\u00edtica \u00e0 exclus\u00e3o das mulheres e na defesa da instru\u00e7\u00e3o.'
            },
            {
                frente: 'Por que n\u00e3o faz sentido estudar personagens nessa obra?',
                verso: 'Porque ela \u00e9 um texto ensa\u00edstico, voltado a ideias, argumentos e interven\u00e7\u00e3o social.',
                explicacao: 'A leitura deve focar tese, contexto, argumenta\u00e7\u00e3o e projeto cr\u00edtico, n\u00e3o personagens narrativos.'
            }
        ]
    },
    {
        titulo: 'Mem\u00f3rias de Martha',
        cards: [
            {
                frente: 'Por que a mem\u00f3ria \u00e9 importante em Mem\u00f3rias de Martha?',
                verso: 'Porque organiza a forma\u00e7\u00e3o da personagem e revela limites sociais, afetivos e famíliares.',
                explicacao: 'As lembran\u00e7as n\u00e3o s\u00e3o detalhe: elas estruturam a narrativa e mostram como Martha entende sua trajet\u00f3ria.'
            },
            {
                frente: 'Que tema ajuda a ler Martha como personagem?',
                verso: 'A condi\u00e7\u00e3o feminina e a constru\u00e7\u00e3o de identidade em meio a expectativas sociais.',
                explicacao: 'Martha precisa ser lida dentro das normas e restri\u00e7\u00f5es que moldam sua experi\u00eancia.'
            }
        ]
    },
    {
        titulo: 'Geografia',
        cards: [
            {
                frente: 'O que o t\u00edtulo Geografia sugere na leitura da obra?',
                verso: 'Uma at?n\u00e7\u00e3o aos espa\u00e7os, paisagens, deslocamentos e rela\u00e7\u00e3o entre mundo exterior e interior.',
                explicacao: 'A paisagem n\u00e3o \u00e9 s\u00f3 pano de fundo. Ela organiza percep\u00e7\u00e3o, mem\u00f3ria e linguagem po\u00e9tica.'
            },
            {
                frente: 'Como estudar uma obra po\u00e9tica como Geografia?',
                verso: 'Observando imagens, eu l\u00edrico, ritmo, repeti\u00e7\u00f5es, paisagens e escolhas de linguagem.',
                explicacao: 'Em poesia, a resposta costuma estar no modo como o texto diz, n\u00e3o apenas no que ele diz.'
            }
        ]
    }
];

const flashcardsModal = document.querySelector('.flashcards-modal');
const botoesAbrirFlashcards = document.querySelectorAll('.abrir-flashcards, .atalho-flash');
const botaoFecharFlashcards = document.querySelector('.flashcards-fechar');
const listaLivrosFlashcards = document.querySelector('.flashcards-livros');
const flashcardElemento = document.querySelector('.flashcard');
const flashcardLado = document.querySelector('.flashcard-lado');
const flashcardTexto = document.querySelector('.flashcard-texto');
const botaoVirarFlashcard = document.querySelector('.flashcard-virar');
const textoBotaoVirarFlashcard = document.querySelector('.flashcard-virar span:last-child');
const botaoErroFlashcard = document.querySelector('.flashcard-erro');
const botaoAcertoFlashcard = document.querySelector('.flashcard-acerto');
const botaoProximoFlashcard = document.querySelector('.flashcard-proximo');
const explicacaoFlashcard = document.querySelector('.flashcard-explicacao');
const contadorPosicaoFlashcard = document.querySelector('[data-flashcard-posicao]');
const contadorAcertosFlashcard = document.querySelector('[data-flashcard-acertos]');
const contadorErrosFlashcard = document.querySelector('[data-flashcard-erros]');
const resultadoTituloFlashcards = document.querySelector('[data-flashcard-resultado-titulo]');
const resultadoAcertosFlashcards = document.querySelector('[data-flashcard-total-acertos]');
const resultadoErrosFlashcards = document.querySelector('[data-flashcard-total-erros]');
const botaoRefazerFlashcards = document.querySelector('.flashcard-refazer');

let livroFlashcardAtual = null;
let indiceLivroFlashcardAtual = null;
let indiceFlashcardAtual = 0;
let flashcardNoVerso = false;
let flashcardRespostaRegistrada = false;
let flashcardsFinalizados = false;
let rodadaFlashcards = {
    acertos: 0,
    erros: 0
};
let tempoCelebracaoFlashcard;

function cardFlashcardAtual() {
    return livroFlashcardAtual.cards[indiceFlashcardAtual];
}

function idFlashcardAtual() {
    return `${livroFlashcardAtual.titulo}-${indiceFlashcardAtual}`;
}

function animarTrocaFlashcard() {
    flashcardElemento.classList.remove('flashcard-troca');
    flashcardElemento.offsetWidth;
    flashcardElemento.classList.add('flashcard-troca');
}

function esconderExplicacaoFlashcard() {
    explicacaoFlashcard.textContent = '';
    explicacaoFlashcard.classList.remove('flashcard-explicacao-aberta');
}

function atualizarContadorFlashcards() {
    if (!livroFlashcardAtual) {
        contadorPosicaoFlashcard.textContent = '0/0';
        contadorAcertosFlashcard.textContent = '0';
        contadorErrosFlashcard.textContent = '0';
        return;
    }

    contadorPosicaoFlashcard.textContent = `${indiceFlashcardAtual + 1}/${livroFlashcardAtual.cards.length}`;
    contadorAcertosFlashcard.textContent = rodadaFlashcards.acertos;
    contadorErrosFlashcard.textContent = rodadaFlashcards.erros;
}

function registrarRespostaRodada(tipo) {
    if (flashcardRespostaRegistrada) {
        return;
    }

    rodadaFlashcards[tipo] += 1;
    registrarFlashcard(tipo, idFlashcardAtual());
    flashcardRespostaRegistrada = true;
    atualizarContadorFlashcards();
}

function mostrarResultadoFlashcards() {
    flashcardsFinalizados = true;
    flashcardsModal.classList.add('flashcards-finalizado');
    resultadoTituloFlashcards.textContent = `${livroFlashcardAtual.titulo} concluído`;
    resultadoAcertosFlashcards.textContent = rodadaFlashcards.acertos;
    resultadoErrosFlashcards.textContent = rodadaFlashcards.erros;
    textoBotaoVirarFlashcard.textContent = 'Ir para o verso';
    botaoRefazerFlashcards.focus();
}

function limparConfetesFlashcard() {
    document.querySelectorAll('.flashcard-confete').forEach((confete) => {
        confete.remove();
    });
}

function resetarFlashcards() {
    livroFlashcardAtual = null;
    indiceLivroFlashcardAtual = null;
    indiceFlashcardAtual = 0;
    flashcardNoVerso = false;
    flashcardRespostaRegistrada = false;
    flashcardsFinalizados = false;
    rodadaFlashcards = {
        acertos: 0,
        erros: 0
    };
    clearTimeout(tempoCelebracaoFlashcard);
    esconderExplicacaoFlashcard();
    limparConfetesFlashcard();
    flashcardsModal.classList.remove('flashcards-tem-livro', 'flashcards-celebrando', 'flashcards-finalizado');
    flashcardElemento.classList.remove('flashcard-troca');
    flashcardLado.textContent = 'Frente';
    flashcardTexto.textContent = '';
    textoBotaoVirarFlashcard.textContent = 'Ir para o verso';
    botaoProximoFlashcard.querySelector('span:first-child').textContent = 'Próximo flashcard';
    atualizarContadorFlashcards();

    listaLivrosFlashcards.querySelectorAll('button').forEach((botao) => {
        botao.classList.remove('flashcard-livro-ativo');
    });
}

function renderizarFlashcard() {
    if (!livroFlashcardAtual || flashcardsFinalizados) {
        flashcardsModal.classList.remove('flashcards-tem-livro');
        esconderExplicacaoFlashcard();
        return;
    }

    const card = cardFlashcardAtual();
    flashcardsModal.classList.add('flashcards-tem-livro');
    flashcardLado.textContent = flashcardNoVerso ? 'Verso' : 'Frente';
    flashcardTexto.textContent = flashcardNoVerso ? card.verso : card.frente;
    textoBotaoVirarFlashcard.textContent = flashcardNoVerso ? 'Ir para a frente' : 'Ir para o verso';
    botaoProximoFlashcard.querySelector('span:first-child').textContent =
        indiceFlashcardAtual === livroFlashcardAtual.cards.length - 1
            ? 'Ver resultado'
            : 'Próximo flashcard';
    atualizarContadorFlashcards();
    animarTrocaFlashcard();
}

function selecionarLivroFlashcard(indiceLivro) {
    livroFlashcardAtual = flashcardsPorLivro[indiceLivro];
    indiceLivroFlashcardAtual = indiceLivro;
    indiceFlashcardAtual = 0;
    flashcardNoVerso = false;
    flashcardRespostaRegistrada = false;
    flashcardsFinalizados = false;
    rodadaFlashcards = {
        acertos: 0,
        erros: 0
    };
    esconderExplicacaoFlashcard();
    flashcardsModal.classList.remove('flashcards-finalizado');

    listaLivrosFlashcards.querySelectorAll('button').forEach((botao, indice) => {
        botao.classList.toggle('flashcard-livro-ativo', indice === indiceLivro);
    });

    renderizarFlashcard();
}

function renderizarLivrosFlashcards() {
    listaLivrosFlashcards.innerHTML = '';

    flashcardsPorLivro.forEach((livro, indice) => {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.textContent = livro.titulo;
        botao.addEventListener('click', () => selecionarLivroFlashcard(indice));
        listaLivrosFlashcards.appendChild(botao);
    });
}

function abrirFlashcards(event) {
    if (event) {
        event.preventDefault();
    }

    flashcardsModal.classList.add('flashcards-aberto');
    flashcardsModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('flashcards-sem-scroll');
    botaoFecharFlashcards.focus();
}

function fecharFlashcards() {
    flashcardsModal.classList.remove('flashcards-aberto');
    flashcardsModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('flashcards-sem-scroll');
    resetarFlashcards();
}

function virarFlashcard() {
    if (!livroFlashcardAtual) {
        return;
    }

    flashcardNoVerso = !flashcardNoVerso;
    esconderExplicacaoFlashcard();
    renderizarFlashcard();
}

function mostrarExplicacaoErro() {
    if (!livroFlashcardAtual || flashcardsFinalizados) {
        return;
    }

    registrarRespostaRodada('erros');

    if (!flashcardNoVerso) {
        flashcardNoVerso = true;
        renderizarFlashcard();
    }

    explicacaoFlashcard.textContent = `Por que essa resposta? ${cardFlashcardAtual().explicacao}`;
    explicacaoFlashcard.classList.add('flashcard-explicacao-aberta');
}

function soltarConfeteFlashcard() {
    const cores = ['#3f4ea6', '#b4c8d9', '#f2c166', '#a63232', '#ffffff'];
    const formas = ['', 'confete-bolinha', 'confete-triangulo'];
    const quantidade = 118;
    const origem = flashcardElemento.getBoundingClientRect();
    const centroX = origem.left + origem.width / 2;
    const centroY = origem.top + origem.height / 2;

    for (let i = 0; i < quantidade; i += 1) {
        const confete = document.createElement('span');
        const tamanho = Math.random() * 8 + 5;
        const angulo = Math.random() * Math.PI * 2;
        const distancia = Math.random() * 250 + 95;
        const deslocamentoX = Math.cos(angulo) * distancia;
        const deslocamentoY = Math.sin(angulo) * distancia - Math.random() * 80;
        const forma = formas[Math.floor(Math.random() * formas.length)];

        confete.className = forma ? `flashcard-confete ${forma}` : 'flashcard-confete';
        confete.style.left = `${centroX}px`;
        confete.style.top = `${centroY}px`;
        confete.style.width = `${tamanho}px`;
        confete.style.height = `${tamanho * 0.55}px`;
        confete.style.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
        confete.style.animationDelay = `${Math.random() * 0.12}s`;
        confete.style.animationDuration = `${Math.random() * 0.8 + 1.15}s`;
        confete.style.setProperty('--confete-x', `${deslocamentoX}px`);
        confete.style.setProperty('--confete-y', `${deslocamentoY}px`);
        confete.style.setProperty('--confete-meio-x', `${deslocamentoX * 0.72}px`);
        confete.style.setProperty('--confete-meio-y', `${deslocamentoY * 0.72}px`);
        const rotacao = Math.random() * 980 - 490;
        confete.style.setProperty('--confete-meio-rotacao', `${rotacao * 0.58}deg`);
        confete.style.setProperty('--confete-rotacao', `${rotacao}deg`);
        document.body.appendChild(confete);

        setTimeout(() => {
            confete.remove();
        }, 2400);
    }
}

function marcarAcertoFlashcard() {
    if (!livroFlashcardAtual || flashcardsFinalizados) {
        return;
    }

    registrarRespostaRodada('acertos');

    if (!flashcardNoVerso) {
        flashcardNoVerso = true;
        renderizarFlashcard();
    }

    esconderExplicacaoFlashcard();
    clearTimeout(tempoCelebracaoFlashcard);
    flashcardsModal.classList.remove('flashcards-celebrando');
    flashcardsModal.offsetWidth;
    flashcardsModal.classList.add('flashcards-celebrando');
    soltarConfeteFlashcard();
    tempoCelebracaoFlashcard = setTimeout(() => {
        flashcardsModal.classList.remove('flashcards-celebrando');
    }, 700);
}

function proximoFlashcard() {
    if (!livroFlashcardAtual) {
        return;
    }

    if (flashcardsFinalizados) {
        selecionarLivroFlashcard(indiceLivroFlashcardAtual);
        return;
    }

    if (indiceFlashcardAtual === livroFlashcardAtual.cards.length - 1) {
        esconderExplicacaoFlashcard();
        mostrarResultadoFlashcards();
        return;
    }

    indiceFlashcardAtual = (indiceFlashcardAtual + 1) % livroFlashcardAtual.cards.length;
    flashcardNoVerso = false;
    flashcardRespostaRegistrada = false;
    esconderExplicacaoFlashcard();
    renderizarFlashcard();
}

renderizarLivrosFlashcards();

botoesAbrirFlashcards.forEach((botao) => {
    botao.addEventListener('click', abrirFlashcards);
});

botaoFecharFlashcards.addEventListener('click', fecharFlashcards);
botaoVirarFlashcard.addEventListener('click', virarFlashcard);
botaoErroFlashcard.addEventListener('click', mostrarExplicacaoErro);
botaoAcertoFlashcard.addEventListener('click', marcarAcertoFlashcard);
botaoProximoFlashcard.addEventListener('click', proximoFlashcard);
botaoRefazerFlashcards.addEventListener('click', () => {
    if (indiceLivroFlashcardAtual !== null) {
        selecionarLivroFlashcard(indiceLivroFlashcardAtual);
    }
});

flashcardsModal.addEventListener('click', (event) => {
    if (event.target === flashcardsModal) {
        fecharFlashcards();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalAutora.classList.contains('autora-modal-aberto')) {
        fecharModalAutora();
    }

    if (event.key === 'Escape' && flashcardsModal.classList.contains('flashcards-aberto')) {
        fecharFlashcards();
    }
});


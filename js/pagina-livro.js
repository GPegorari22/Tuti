const headerLivro = document.querySelector('header');

if (headerLivro) {
    headerLivro.addEventListener('mouseenter', () => {
        headerLivro.classList.add('header-expandido');
    });

    headerLivro.addEventListener('mouseleave', () => {
        headerLivro.classList.remove('header-expandido');
    });
}

const logoHeaderLivro = document.querySelector('.logo-header');

if (logoHeaderLivro) {
    logoHeaderLivro.setAttribute('role', 'link');
    logoHeaderLivro.setAttribute('tabindex', '0');
    logoHeaderLivro.addEventListener('click', () => {
        window.location.href = '../index.html';
    });
    logoHeaderLivro.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            window.location.href = '../index.html';
        }
    });
}

function configurarLinksRodapeLivro() {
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

const obrasProgressoLivro = [
    { slug: 'cancao-para-ninar', titulo: 'Canção para ninar menino grande' },
    { slug: 'opusculo', titulo: 'Opúsculo Humanitário' },
    { slug: 'memorias-de-martha', titulo: 'Memórias de Martha' },
    { slug: 'geografia', titulo: 'Geografia' },
    { slug: 'nebulosas', titulo: 'Nebulosas' },
    { slug: 'paixao-segundo-gh', titulo: 'A paixão segundo G.H.' },
    { slug: 'a-visao-das-plantas', titulo: 'A visão das plantas' },
    { slug: 'caminho-de-pedras', titulo: 'Caminho de pedras' },
    { slug: 'balada-de-amor-ao-vento', titulo: 'Balada de amor ao vento' }
];

const chaveProgressoLivro = 'tutiProgressoUsuario';

function progressoLivroPadrao() {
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

function carregarProgressoLivro() {
    try {
        const salvo = JSON.parse(localStorage.getItem(chaveProgressoLivro));

        return {
            ...progressoLivroPadrao(),
            ...salvo,
            flashcards: {
                ...progressoLivroPadrao().flashcards,
                ...(salvo?.flashcards || {})
            }
        };
    } catch (error) {
        return progressoLivroPadrao();
    }
}

function salvarProgressoLivro(progresso) {
    progresso.atualizadoEm = new Date().toISOString();
    localStorage.setItem(chaveProgressoLivro, JSON.stringify(progresso));
}

function slugDaPaginaAtual() {
    return obrasProgressoLivro.find((obra) =>
        document.body.classList.contains(`livro-${obra.slug}`)
    )?.slug;
}

function configurarProgressoLivro() {
    const slugAtual = slugDaPaginaAtual();
    const areaHero = document.querySelector('.leitura-hero-texto');
    const botaoAnalise = document.querySelector('.leitura-botao');

    if (!slugAtual || !areaHero || !botaoAnalise) {
        return;
    }

    const progresso = carregarProgressoLivro();

    if (!progresso.obrasVisitadas.includes(slugAtual)) {
        progresso.obrasVisitadas.push(slugAtual);
        salvarProgressoLivro(progresso);
    }

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'leitura-progresso-botao';
    botao.setAttribute('aria-pressed', String(progresso.obrasConcluidas.includes(slugAtual)));
    areaHero.insertBefore(botao, botaoAnalise.nextSibling);

    function atualizarBotao() {
        const progressoAtual = carregarProgressoLivro();
        const concluida = progressoAtual.obrasConcluidas.includes(slugAtual);

        botao.classList.toggle('leitura-progresso-concluido', concluida);
        botao.setAttribute('aria-pressed', String(concluida));
        botao.textContent = concluida ? 'Análise concluída' : 'Marcar como concluída';
    }

    botao.addEventListener('click', () => {
        const progressoAtual = carregarProgressoLivro();
        const concluida = progressoAtual.obrasConcluidas.includes(slugAtual);

        progressoAtual.obrasConcluidas = concluida
            ? progressoAtual.obrasConcluidas.filter((slug) => slug !== slugAtual)
            : [...progressoAtual.obrasConcluidas, slugAtual];

        if (!progressoAtual.obrasVisitadas.includes(slugAtual)) {
            progressoAtual.obrasVisitadas.push(slugAtual);
        }

        salvarProgressoLivro(progressoAtual);
        atualizarBotao();
    });

    atualizarBotao();
}

const modalAutora = document.querySelector('[data-autora-modal]');
const botaoFecharAutora = document.querySelector('[data-autora-fechar]');

function abrirModalAutora() {
    if (!modalAutora || !botaoFecharAutora) {
        return;
    }

    modalAutora.classList.add('autora-modal-aberto');
    modalAutora.setAttribute('aria-hidden', 'false');
    document.body.classList.add('autora-modal-sem-scroll');
    botaoFecharAutora.focus();
}

function fecharModalAutora() {
    if (!modalAutora) {
        return;
    }

    modalAutora.classList.remove('autora-modal-aberto');
    modalAutora.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('autora-modal-sem-scroll');
}

document.querySelectorAll('[data-autora-open]').forEach((botao) => {
    botao.addEventListener('click', abrirModalAutora);
});

if (botaoFecharAutora) {
    botaoFecharAutora.addEventListener('click', fecharModalAutora);
}

if (modalAutora) {
    modalAutora.addEventListener('click', (event) => {
        if (event.target === modalAutora) {
            fecharModalAutora();
        }
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalAutora?.classList.contains('autora-modal-aberto')) {
        fecharModalAutora();
    }
});

configurarProgressoLivro();
configurarLinksRodapeLivro();

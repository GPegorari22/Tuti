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

const favoritosKey = 'tuti-favoritos-podio-v2';
const ordemEstanteKey = 'tuti-favoritos-estante-ordem';
const favoritosPadrao = ['caminho', null, null];
const slotsFavoritos = [...document.querySelectorAll('.favorito-slot')];
const livrosFavoritos = [...document.querySelectorAll('.favorito-livro')];
const prateleirasFavoritos = [...document.querySelectorAll('.favoritos-livros')];
const estanteFavoritos = document.querySelector('.favoritos-estante');
let livroSelecionado = null;

const obrasFavoritas = {
    cancao: {
        titulo: 'Canção para ninar menino grande',
        src: 'img/mockups/cancao-mockup.png'
    },
    opusculo: {
        titulo: 'Opúsculo Humanitário',
        src: 'img/mockups/opusculo-mockup.png'
    },
    memorias: {
        titulo: 'Memórias de Martha',
        src: 'img/mockups/memorias-mockup.png'
    },
    plantas: {
        titulo: 'A visão das plantas',
        src: 'img/mockups/plantas-mockup.png'
    },
    balada: {
        titulo: 'Balada de amor ao vento',
        src: 'img/mockups/balada-mockup.png'
    },
    nebulosas: {
        titulo: 'Nebulosas',
        src: 'img/mockups/nebulosas-mockup.png'
    },
    caminho: {
        titulo: 'Caminho de pedras',
        src: 'img/mockups/caminho-mockup.png'
    },
    paixao: {
        titulo: 'A paixão segundo G.H.',
        src: 'img/mockups/paixao-mockup.png'
    },
    geografia: {
        titulo: 'Geografia',
        src: 'img/mockups/geografia-mockup.png'
    }
};

function lerPodioSalvo() {
    try {
        const itemSalvo = localStorage.getItem(favoritosKey);

        if (!itemSalvo) {
            return [...favoritosPadrao];
        }

        const favoritos = JSON.parse(itemSalvo);
        return Array.isArray(favoritos) ? favoritos.slice(0, 3) : [...favoritosPadrao];
    } catch (error) {
        return [...favoritosPadrao];
    }
}

function salvarPodio(favoritos) {
    localStorage.setItem(favoritosKey, JSON.stringify(favoritos));
}

function ordemInicialEstante() {
    return livrosFavoritos.map((livro) => livro.dataset.livro);
}

function lerOrdemEstante() {
    const idsValidos = ordemInicialEstante();

    try {
        const ordemSalva = JSON.parse(localStorage.getItem(ordemEstanteKey));
        const ordem = Array.isArray(ordemSalva)
            ? ordemSalva.filter((idLivro) => idsValidos.includes(idLivro))
            : [];

        idsValidos.forEach((idLivro) => {
            if (!ordem.includes(idLivro)) {
                ordem.push(idLivro);
            }
        });

        return ordem;
    } catch (error) {
        return idsValidos;
    }
}

function salvarOrdemEstante(ordem) {
    localStorage.setItem(ordemEstanteKey, JSON.stringify(ordem));
}

function renderizarEstante(ordem) {
    const livrosPorId = new Map(livrosFavoritos.map((livro) => [livro.dataset.livro, livro]));

    prateleirasFavoritos.forEach((prateleira) => {
        prateleira.innerHTML = '';
    });

    ordem.forEach((idLivro, indice) => {
        const livro = livrosPorId.get(idLivro);
        const prateleira = indice < 4 ? prateleirasFavoritos[0] : prateleirasFavoritos[1];

        if (livro && prateleira) {
            prateleira.appendChild(livro);
        }
    });
}

function moverLivroNaEstante(idLivro, idLivroDestino = null, inserirDepois = false) {
    const ordem = lerOrdemEstante().filter((idAtual) => idAtual !== idLivro);
    const indiceDestino = idLivroDestino ? ordem.indexOf(idLivroDestino) : -1;

    if (indiceDestino >= 0) {
        ordem.splice(indiceDestino + (inserirDepois ? 1 : 0), 0, idLivro);
    } else {
        ordem.push(idLivro);
    }

    salvarOrdemEstante(ordem);
    renderizarEstante(ordem);
}

function destinoPelaPosicao(event, idLivroArrastado) {
    const livrosVisiveis = livrosFavoritos.filter((livro) => {
        return livro.dataset.livro !== idLivroArrastado
            && !livro.classList.contains('favorito-livro-no-podio');
    });

    if (!livrosVisiveis.length) {
        return { idLivroDestino: null, inserirDepois: false };
    }

    const livroMaisProximo = livrosVisiveis.reduce((maisProximo, livro) => {
        const caixa = livro.getBoundingClientRect();
        const centroX = caixa.left + caixa.width / 2;
        const centroY = caixa.top + caixa.height / 2;
        const distancia = Math.hypot(event.clientX - centroX, event.clientY - centroY);

        if (!maisProximo || distancia < maisProximo.distancia) {
            return { livro, caixa, distancia };
        }

        return maisProximo;
    }, null);

    return {
        idLivroDestino: livroMaisProximo.livro.dataset.livro,
        inserirDepois: event.clientX > livroMaisProximo.caixa.left + livroMaisProximo.caixa.width / 2
    };
}

function criarLivroNoSlot(idLivro) {
    const livro = obrasFavoritas[idLivro];
    const imagem = document.createElement('img');

    imagem.src = livro.src;
    imagem.alt = livro.titulo;
    imagem.draggable = false;

    return imagem;
}

function limparSlot(slot) {
    slot.querySelectorAll('img').forEach((imagem) => imagem.remove());
    slot.classList.remove('favorito-slot-preenchido');
}

function renderizarPodio(favoritos) {
    slotsFavoritos.forEach((slot) => {
        const indiceSlot = Number(slot.dataset.slot);
        const idLivro = favoritos[indiceSlot];

        limparSlot(slot);
        slot.dataset.livro = idLivro || '';

        if (idLivro && obrasFavoritas[idLivro]) {
            slot.appendChild(criarLivroNoSlot(idLivro));
            slot.classList.add('favorito-slot-preenchido');
        }
    });

    livrosFavoritos.forEach((livro) => {
        livro.classList.toggle(
            'favorito-livro-no-podio',
            favoritos.includes(livro.dataset.livro)
        );
    });
}

function atualizarPodio(idLivro, destinoSlot) {
    const favoritos = lerPodioSalvo();
    const indiceDestino = Number(destinoSlot.dataset.slot);
    const indiceAtual = favoritos.indexOf(idLivro);
    const livroNoDestino = favoritos[indiceDestino];

    if (indiceAtual >= 0) {
        favoritos[indiceAtual] = livroNoDestino || null;
    }

    favoritos[indiceDestino] = idLivro;
    salvarPodio(favoritos);
    renderizarPodio(favoritos);
}

function devolverLivro(idLivro) {
    const favoritos = lerPodioSalvo();
    const indiceLivro = favoritos.indexOf(idLivro);

    if (indiceLivro < 0) {
        return;
    }

    favoritos[indiceLivro] = null;
    salvarPodio(favoritos);
    renderizarPodio(favoritos);
}

function selecionarLivro(idLivro) {
    livroSelecionado = livroSelecionado === idLivro ? null : idLivro;

    livrosFavoritos.forEach((livro) => {
        livro.classList.toggle('favorito-livro-selecionado', livro.dataset.livro === livroSelecionado);
    });

    slotsFavoritos.forEach((slot) => {
        slot.classList.toggle('favorito-slot-selecionavel', Boolean(livroSelecionado));
    });
}

livrosFavoritos.forEach((livro) => {
    livro.addEventListener('dragstart', (event) => {
        event.dataTransfer.setData('text/plain', livro.dataset.livro);
        event.dataTransfer.setData('origem', 'estante');
        event.dataTransfer.effectAllowed = 'move';
        livro.classList.add('favorito-livro-arrastando');
    });

    livro.addEventListener('dragend', () => {
        livro.classList.remove('favorito-livro-arrastando');
    });

    livro.addEventListener('click', () => {
        selecionarLivro(livro.dataset.livro);
    });

    livro.addEventListener('dragover', (event) => {
        event.preventDefault();
        livro.classList.add('favorito-livro-devolvendo');
    });

    livro.addEventListener('dragleave', () => {
        livro.classList.remove('favorito-livro-devolvendo');
    });

    livro.addEventListener('drop', (event) => {
        event.preventDefault();
        event.stopPropagation();
        livro.classList.remove('favorito-livro-devolvendo');

        const idLivro = event.dataTransfer.getData('text/plain');
        const origem = event.dataTransfer.getData('origem');

        if (origem === 'podio') {
            devolverLivro(idLivro);
        } else if (origem === 'estante' && idLivro !== livro.dataset.livro) {
            const caixa = livro.getBoundingClientRect();
            moverLivroNaEstante(
                idLivro,
                livro.dataset.livro,
                event.clientX > caixa.left + caixa.width / 2
            );
        }
    });
});

estanteFavoritos.addEventListener('dragover', (event) => {
    event.preventDefault();
    estanteFavoritos.classList.add('favoritos-estante-devolvendo');
});

estanteFavoritos.addEventListener('dragleave', (event) => {
    if (!estanteFavoritos.contains(event.relatedTarget)) {
        estanteFavoritos.classList.remove('favoritos-estante-devolvendo');
    }
});

estanteFavoritos.addEventListener('drop', (event) => {
    event.preventDefault();
    estanteFavoritos.classList.remove('favoritos-estante-devolvendo');

    const idLivro = event.dataTransfer.getData('text/plain');
    const origem = event.dataTransfer.getData('origem');

    if (origem === 'podio') {
        devolverLivro(idLivro);
    } else if (origem === 'estante') {
        const destino = destinoPelaPosicao(event, idLivro);
        moverLivroNaEstante(idLivro, destino.idLivroDestino, destino.inserirDepois);
    }
});

slotsFavoritos.forEach((slot) => {
    slot.draggable = true;

    slot.addEventListener('dragstart', (event) => {
        if (!slot.dataset.livro) {
            event.preventDefault();
            return;
        }

        event.dataTransfer.setData('text/plain', slot.dataset.livro);
        event.dataTransfer.setData('origem', 'podio');
        event.dataTransfer.effectAllowed = 'move';
    });

    slot.addEventListener('dragover', (event) => {
        event.preventDefault();
        slot.classList.add('favorito-slot-ativo');
    });

    slot.addEventListener('dragleave', () => {
        slot.classList.remove('favorito-slot-ativo');
    });

    slot.addEventListener('drop', (event) => {
        event.preventDefault();
        slot.classList.remove('favorito-slot-ativo');

        const idLivro = event.dataTransfer.getData('text/plain');

        if (obrasFavoritas[idLivro]) {
            atualizarPodio(idLivro, slot);
        }
    });

    slot.addEventListener('click', () => {
        if (!livroSelecionado) {
            return;
        }

        atualizarPodio(livroSelecionado, slot);
        selecionarLivro(null);
    });

    slot.addEventListener('dblclick', () => {
        const favoritos = lerPodioSalvo();
        favoritos[Number(slot.dataset.slot)] = null;
        salvarPodio(favoritos);
        renderizarPodio(favoritos);
    });
});

renderizarEstante(lerOrdemEstante());
renderizarPodio(lerPodioSalvo());

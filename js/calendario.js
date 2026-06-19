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

const tituloCalendario = document.querySelector('#calendario-titulo');
const gradeCalendario = document.querySelector('.calendario-grade');
const listaEventos = document.querySelector('.calendario-eventos');
const botaoMesAnterior = document.querySelector('.calendario-anterior');
const botaoMesProximo = document.querySelector('.calendario-proximo');
const botaoMesAtual = document.querySelector('.calendario-hoje');
const seletorMes = document.querySelector('.calendario-seletor-mes');
const filtrosCalendario = document.querySelector('.calendario-filtros');
const botaoLimparNotas = document.querySelector('.calendario-limpar-notas');
const notaForm = document.querySelector('.calendario-nota-form');
const notaInput = document.querySelector('#calendario-nota');
const notaBotao = document.querySelector('.calendario-nota-form button');

const anoCalendario = 2026;
const notasKey = 'tuti-calendario-notas';
let mesAtual = 5;
let dataSelecionada = null;
let filtroAtivo = 'todos';

const nomesMeses = [
    'janeiro',
    'fevereiro',
    'março',
    'abril',
    'maio',
    'junho',
    'julho',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'dezembro'
];

const coresEventos = {
    fuvest: '#3f4ea6',
    enem: '#a6534d',
    vunesp: '#7b638f',
    unicamp: '#5d79a8'
};

const eventosCalendario = [
    {
        id: 'fuvest-inscricao',
        grupo: 'fuvest',
        titulo: 'Inscrição FUVEST',
        inicio: '2026-08-17',
        fim: '2026-10-09',
        texto: '17 de agosto até 9 de outubro de 2026',
        cor: coresEventos.fuvest
    },
    {
        id: 'enem-inscricao',
        grupo: 'enem',
        titulo: 'Inscrição ENEM',
        inicio: '2026-05-25',
        fim: '2026-06-05',
        texto: '25 de maio a 5 de junho de 2026',
        cor: coresEventos.enem
    },
    {
        id: 'vunesp-inscricao',
        grupo: 'vunesp',
        titulo: 'Inscrição VUNESP',
        inicio: '2026-09-04',
        fim: '2026-10-20',
        texto: '4 de setembro a 20 de outubro de 2026',
        cor: coresEventos.vunesp
    },
    {
        id: 'unicamp-inscricao',
        grupo: 'unicamp',
        titulo: 'Inscrição UNICAMP',
        inicio: '2026-08-03',
        fim: '2026-08-31',
        texto: '3 a 31 de agosto de 2026',
        cor: coresEventos.unicamp
    },
    {
        id: 'fuvest-prova',
        grupo: 'fuvest',
        titulo: 'FUVEST 1ª fase',
        inicio: '2026-11-01',
        fim: '2026-11-01',
        texto: '1º de novembro de 2026',
        cor: coresEventos.fuvest
    },
    {
        id: 'enem-prova-dia-1',
        grupo: 'enem',
        titulo: 'ENEM 1º dia',
        inicio: '2026-11-08',
        fim: '2026-11-08',
        texto: '8 de novembro de 2026',
        cor: coresEventos.enem
    },
    {
        id: 'enem-prova-dia-2',
        grupo: 'enem',
        titulo: 'ENEM 2º dia',
        inicio: '2026-11-15',
        fim: '2026-11-15',
        texto: '15 de novembro de 2026',
        cor: coresEventos.enem
    },
    {
        id: 'unicamp-prova-primeira-fase',
        grupo: 'unicamp',
        titulo: 'UNICAMP 1ª fase',
        inicio: '2026-10-18',
        fim: '2026-10-18',
        texto: '18 de outubro de 2026',
        cor: coresEventos.unicamp
    },
    {
        id: 'vunesp-prova-primeira-fase',
        grupo: 'vunesp',
        titulo: 'VUNESP 1ª fase',
        inicio: '2026-11-22',
        fim: '2026-11-22',
        texto: '22 de novembro de 2026',
        cor: coresEventos.vunesp
    },
    {
        id: 'unicamp-segunda-fase-dia-1',
        grupo: 'unicamp',
        titulo: 'UNICAMP 2ª fase - dia 1',
        inicio: '2026-11-29',
        fim: '2026-11-29',
        texto: '29 de novembro de 2026',
        cor: coresEventos.unicamp
    },
    {
        id: 'unicamp-segunda-fase-dia-2',
        grupo: 'unicamp',
        titulo: 'UNICAMP 2ª fase - dia 2',
        inicio: '2026-11-30',
        fim: '2026-11-30',
        texto: '30 de novembro de 2026',
        cor: coresEventos.unicamp
    },
    {
        id: 'fuvest-segunda-fase-dia-1',
        grupo: 'fuvest',
        titulo: 'FUVEST 2ª fase - dia 1',
        inicio: '2026-12-06',
        fim: '2026-12-06',
        texto: '6 de dezembro de 2026',
        cor: coresEventos.fuvest
    },
    {
        id: 'fuvest-segunda-fase-dia-2',
        grupo: 'fuvest',
        titulo: 'FUVEST 2ª fase - dia 2',
        inicio: '2026-12-07',
        fim: '2026-12-07',
        texto: '7 de dezembro de 2026',
        cor: coresEventos.fuvest
    },
    {
        id: 'vunesp-segunda-fase-dia-1',
        grupo: 'vunesp',
        titulo: 'VUNESP 2ª fase - dia 1',
        inicio: '2026-12-13',
        fim: '2026-12-13',
        texto: '13 de dezembro de 2026',
        cor: coresEventos.vunesp
    },
    {
        id: 'vunesp-segunda-fase-dia-2',
        grupo: 'vunesp',
        titulo: 'VUNESP 2ª fase - dia 2',
        inicio: '2026-12-14',
        fim: '2026-12-14',
        texto: '14 de dezembro de 2026',
        cor: coresEventos.vunesp
    }
];

const filtrosDisponiveis = [
    { id: 'todos', label: 'Todos' },
    { id: 'fuvest', label: 'Fuvest' },
    { id: 'enem', label: 'Enem' },
    { id: 'vunesp', label: 'Vunesp' },
    { id: 'unicamp', label: 'Unicamp' }
];

function dataLocal(dataTexto) {
    const [ano, mes, dia] = dataTexto.split('-').map(Number);
    return new Date(ano, mes - 1, dia);
}

function chaveData(data) {
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');
    return `${data.getFullYear()}-${mes}-${dia}`;
}

function eventoNoDia(evento, data) {
    const chave = chaveData(data);
    return chave >= evento.inicio && chave <= evento.fim;
}

function eventosDoDia(data) {
    return eventosCalendario.filter((evento) => {
        return eventoNoDia(evento, data)
            && (filtroAtivo === 'todos' || evento.grupo === filtroAtivo);
    });
}

function eventosFiltrados() {
    return eventosCalendario.filter((evento) => {
        return filtroAtivo === 'todos' || evento.grupo === filtroAtivo;
    });
}

function lerNotas() {
    try {
        return JSON.parse(localStorage.getItem(notasKey)) || {};
    } catch (error) {
        return {};
    }
}

function salvarNotas(notas) {
    localStorage.setItem(notasKey, JSON.stringify(notas));
}

function notaDaData(chave) {
    return lerNotas()[chave] || '';
}

function mudarMes(proximoMes) {
    mesAtual = Math.max(0, Math.min(11, proximoMes));
    dataSelecionada = null;
    notaInput.value = '';
    notaInput.disabled = true;
    notaBotao.disabled = true;
    renderizarCalendario();
}

function atualizarDetalhe(data, eventos) {
    const dataTexto = `${data.getDate()} de ${nomesMeses[data.getMonth()]} de ${data.getFullYear()}`;
    const nota = notaDaData(chaveData(data));
    notaInput.disabled = false;
    notaBotao.disabled = false;
    notaInput.value = nota;
    renderizarPainelDia(data, eventos);
}

function criarDia(data, foraDoMes = false) {
    const botao = document.createElement('button');
    const numero = document.createElement('span');
    const eventos = eventosDoDia(data);
    const nota = notaDaData(chaveData(data));

    botao.type = 'button';
    botao.className = 'calendario-dia';
    botao.dataset.data = chaveData(data);
    numero.textContent = data.getDate();
    botao.appendChild(numero);

    if (foraDoMes) {
        botao.classList.add('calendario-dia-vazio');
        botao.disabled = true;
        return botao;
    }

    if (eventos.length) {
        botao.classList.add('calendario-dia-evento');
        botao.style.setProperty('--cor-evento', eventos[0].cor);
    }

    if (nota) {
        botao.classList.add('calendario-dia-nota');
    }

    if (dataSelecionada === chaveData(data)) {
        botao.classList.add('calendario-dia-selecionado');
    }

    eventos.slice(0, 2).forEach((evento) => {
        const marcador = document.createElement('i');
        marcador.style.backgroundColor = evento.cor;
        botao.appendChild(marcador);
    });

    botao.addEventListener('click', () => {
        dataSelecionada = chaveData(data);
        atualizarDetalhe(data, eventos);
        renderizarCalendario();
    });

    return botao;
}

function renderizarCardsEventos() {
    listaEventos.innerHTML = '';

    if (!dataSelecionada) {
        listaEventos.innerHTML = `
            <article class="calendario-evento-vazio">
                <strong>Selecione uma data</strong>
                <span>Os eventos desse dia aparecem aqui.</span>
            </article>
        `;
        return;
    }

    renderizarPainelDia(dataLocal(dataSelecionada), eventosDoDia(dataLocal(dataSelecionada)));
}

function renderizarPainelDia(data, eventos) {
    const nota = notaDaData(chaveData(data));
    const dataTexto = `${data.getDate()} de ${nomesMeses[data.getMonth()]}`;

    listaEventos.innerHTML = `
        <article class="calendario-evento-data">
            <strong>${dataTexto}</strong>
            <span>${data.getFullYear()}</span>
        </article>
        ${eventos.length ? eventos.map((evento) => `
            <article class="calendario-evento-card" style="--cor-evento: ${evento.cor}">
                <strong>${evento.titulo}</strong>
                <span>${evento.texto}</span>
            </article>
        `).join('') : `
            <article class="calendario-evento-vazio">
                <strong>Sem evento</strong>
                <span>Nenhum vestibular cadastrado para esta data.</span>
            </article>
        `}
        ${nota ? `
            <article class="calendario-evento-nota">
                <strong>Anotação</strong>
                <span>${nota}</span>
            </article>
        ` : ''}
    `;
}

function renderizarFiltros() {
    filtrosCalendario.innerHTML = '';

    filtrosDisponiveis.forEach((filtro) => {
        const botao = document.createElement('button');

        botao.type = 'button';
        botao.textContent = filtro.label;
        botao.className = 'calendario-filtro';
        botao.classList.toggle('calendario-filtro-ativo', filtro.id === filtroAtivo);
        botao.addEventListener('click', () => {
            filtroAtivo = filtro.id;
            dataSelecionada = null;
            notaInput.value = '';
            notaInput.disabled = true;
            notaBotao.disabled = true;
            renderizarCalendario();
        });

        filtrosCalendario.appendChild(botao);
    });
}

function renderizarSeletorMes() {
    if (seletorMes.children.length) {
        seletorMes.value = String(mesAtual);
        return;
    }

    nomesMeses.forEach((mes, indice) => {
        const option = document.createElement('option');

        option.value = String(indice);
        option.textContent = mes;
        seletorMes.appendChild(option);
    });

    seletorMes.value = String(mesAtual);
}

function renderizarCalendario() {
    const primeiroDia = new Date(anoCalendario, mesAtual, 1);
    const ultimoDia = new Date(anoCalendario, mesAtual + 1, 0);
    const inicioSemana = primeiroDia.getDay();

    tituloCalendario.textContent = `${nomesMeses[mesAtual]}, ${anoCalendario}`;
    gradeCalendario.innerHTML = '';
    botaoMesAnterior.disabled = mesAtual === 0;
    botaoMesProximo.disabled = mesAtual === 11;
    seletorMes.value = String(mesAtual);

    for (let i = 0; i < inicioSemana; i += 1) {
        gradeCalendario.appendChild(criarDia(new Date(anoCalendario, mesAtual, i - inicioSemana + 1), true));
    }

    for (let dia = 1; dia <= ultimoDia.getDate(); dia += 1) {
        gradeCalendario.appendChild(criarDia(new Date(anoCalendario, mesAtual, dia)));
    }

    while (gradeCalendario.children.length % 7 !== 0) {
        gradeCalendario.appendChild(criarDia(new Date(anoCalendario, mesAtual + 1, gradeCalendario.children.length), true));
    }

    renderizarCardsEventos();
    renderizarFiltros();
    renderizarSeletorMes();
}

botaoMesAnterior.addEventListener('click', () => {
    mudarMes(mesAtual - 1);
});

botaoMesProximo.addEventListener('click', () => {
    mudarMes(mesAtual + 1);
});

botaoMesAtual.addEventListener('click', () => {
    const hoje = new Date();

    if (hoje.getFullYear() === anoCalendario) {
        mesAtual = hoje.getMonth();
        dataSelecionada = chaveData(hoje);
        atualizarDetalhe(hoje, eventosDoDia(hoje));
        renderizarCalendario();
        return;
    }

    const proximoEvento = eventosFiltrados()
        .map((evento) => dataLocal(evento.inicio))
        .sort((a, b) => a - b)[0];

    if (proximoEvento) {
        mesAtual = proximoEvento.getMonth();
        dataSelecionada = chaveData(proximoEvento);
        atualizarDetalhe(proximoEvento, eventosDoDia(proximoEvento));
        renderizarCalendario();
    }
});

seletorMes.addEventListener('change', () => {
    mudarMes(Number(seletorMes.value));
});

botaoLimparNotas.addEventListener('click', () => {
    const notas = lerNotas();
    let removeuNota = false;

    Object.keys(notas).forEach((data) => {
        const dataNota = dataLocal(data);

        if (dataNota.getFullYear() === anoCalendario && dataNota.getMonth() === mesAtual) {
            delete notas[data];
            removeuNota = true;
        }
    });

    if (removeuNota) {
        salvarNotas(notas);
        notaInput.value = '';
        renderizarCalendario();
    }
});

notaForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!dataSelecionada) {
        return;
    }

    const notas = lerNotas();
    const texto = notaInput.value.trim();

    if (texto) {
        notas[dataSelecionada] = texto;
    } else {
        delete notas[dataSelecionada];
    }

    salvarNotas(notas);
    atualizarDetalhe(dataLocal(dataSelecionada), eventosDoDia(dataLocal(dataSelecionada)));
    renderizarCalendario();
});

renderizarCalendario();

const caminhoLivro = '../';

const paletasLivros = {
    'balada-de-amor-ao-vento': ['#BF4E78', '#664A8C', '#4A8C4F', '#8A8C4A', '#D99543'],
    nebulosas: ['#261E59', '#1C1740', '#2C2973', '#5FCDD9', '#F2F2F2'],
    'cancao-para-ninar': ['#BF8C4E', '#8C5C32', '#73351F', '#590F0F'],
    opusculo: ['#4E4BA6', '#8A88BF', '#5D60A6', '#A3A4BF', '#F2F2F2'],
    'caminho-de-pedras': ['#59040C', '#A60F1B', '#F2B807', '#D98218'],
    'a-visao-das-plantas': ['#F26398', '#0367A6', '#C0222C', '#1E2026'],
    'memorias-de-martha': ['#592A19', '#A6691F', '#D98218', '#F2AE2E'],
    'paixao-segundo-gh': ['#F2B199', '#8C764D', '#F2D6B3', '#40331B'],
    geografia: ['#A60D61', '#BF048D', '#D9751E', '#A62626']
};

window.paletasLivros = paletasLivros;

const livros = [
    {
        slug: 'cancao-para-ninar',
        titulo: 'Canção para ninar menino grande',
        autora: 'Conceição Evaristo',
        movimento: 'Literatura contemporânea brasileira',
        frase: 'Uma narrativa sobre masculinidade, memória e ausência como ferida coletiva.',
        capa: 'img/mockups/cancao-mockup.png',
        aberto: 'img/livro-aberto/canção.png',
        elementos: ['img/elementos-paginalivro/ampulheta-cancao.png', 'img/elementos-paginalivro/trilho-cancao.png', 'img/elementos-paginalivro/caindo-cancao.png'],
        autoraImg: 'img/autoras/conceicao.png',
        autoraModalImg: 'img/autoras-modal/conceicao.png',
        intro: 'Conceição Evaristo constrói uma narrativa em que intimidade e história social não se separam. A vida privada aparece atravessada por raça, gênero, desejo e silêncios familiares.',
        contexto: 'A obra dialoga com a literatura afro-brasileira contemporânea e com a escrevivência, conceito que transforma experiência, memória e corpo em matéria estética e política.',
        resumo: 'A narrativa acompanha relações afetivas marcadas por lacunas, expectativas e violências simbólicas. A figura masculina é observada não como centro heroico, mas como ponto de tensão entre afeto, abandono e formação social.',
        temas: [
            ['Escrevivência', 'A escrita nasce da experiência vivida e da memória coletiva.'],
            ['Masculinidade', 'O romance examina fragilidades, ausências e performances masculinas.'],
            ['Memória', 'Lembranças íntimas revelam marcas históricas e familiares.']
        ],
        tags: ['feminismo', 'memória', 'literatura negra', 'afetos', 'crítica social'],
        citacao: 'A ausência também educa: ensina o corpo a lembrar aquilo que a palavra tentou esconder.',
        conexoes: [
            ['Filosofia', 'Ética do cuidado e pensamento sobre identidade.'],
            ['Cinema', 'Dramas familiares centrados em silêncio e memória.'],
            ['História', 'Relações raciais e formação afetiva no Brasil.'],
            ['Arte', 'Retratos, arquivo familiar e corpo como testemunho.']
        ],
        autoraBio: 'Conceição Evaristo é escritora, professora e pesquisadora. Sua literatura transforma memória, experiência negra e vida coletiva em narrativa sensível e crítica.',
        obras: ['Ponciá Vicêncio', 'Becos da memória', 'Olhos d água'],
        autoraCitacao: 'A escrita também pode ser um gesto de restituição.',
        reviews: [
            ['Leitura necessária', 'A obra força uma escuta atenta para aquilo que costuma ficar à margem.'],
            ['Afeto e crítica', 'O íntimo nunca aparece desligado das estruturas sociais.'],
            ['Para vestibular', 'Vale estudar forma narrativa, memória e construção de masculinidade.']
        ]
    },
    {
        slug: 'opusculo',
        titulo: 'Opúsculo Humanitário',
        autora: 'Nísia Floresta',
        movimento: 'Prosa ensaística do século XIX',
        frase: 'Um texto de intervenção que transforma educação em projeto de cidadania.',
        capa: 'img/mockups/opusculo-mockup.png',
        aberto: 'img/livro-aberto/opusculo.png',
        elementos: ['img/elementos-paginalivro/justica-opusculo.png', 'img/elementos-paginalivro/papiro-opusculo.png', 'img/elementos-paginalivro/livro-opusculo.png'],
        autoraImg: 'img/autoras/nisia.png',
        autoraModalImg: 'img/autoras-modal/nisia.png',
        intro: 'Nísia Floresta escreve em defesa da instrução feminina em uma sociedade marcada por exclusões legais, sociais e intelectuais.',
        contexto: 'A obra se insere no debate oitocentista sobre progresso, cidadania e educação, tensionando a ordem patriarcal e a ideia de que mulheres deveriam permanecer fora da vida pública.',
        resumo: 'Mais ensaio do que narrativa, o livro argumenta que a educação das mulheres é condição para uma sociedade menos injusta. A autora mobiliza crítica social, comparação histórica e defesa da formação intelectual feminina.',
        temas: [
            ['Educação', 'A instrução é tratada como direito e ferramenta de emancipação.'],
            ['Cidadania', 'O texto amplia o debate sobre participação social das mulheres.'],
            ['Crítica patriarcal', 'A exclusão feminina aparece como problema estrutural.']
        ],
        tags: ['feminismo', 'educação', 'cidadania', 'século XIX', 'ensaio'],
        citacao: 'Educar mulheres é disputar o futuro de uma sociedade inteira.',
        conexoes: [
            ['Filosofia', 'Iluminismo, direitos e formação do sujeito.'],
            ['História', 'Brasil imperial e projetos de modernização.'],
            ['Movimentos', 'Primeiras vozes feministas no país.'],
            ['Arte', 'Panfletos, imprensa e cultura letrada oitocentista.']
        ],
        autoraBio: 'Nísia Floresta foi escritora e educadora, lembrada como pioneira do feminismo no Brasil. Defendeu educação feminina, cidadania e participação intelectual das mulheres.',
        obras: ['Direitos das mulheres', 'Conselhos à minha filha', 'Itinéraire d un voyage en Allemagne'],
        autoraCitacao: 'A educação é uma forma de presença no mundo.',
        reviews: [
            ['Texto de combate', 'A argumentação tem força política e histórica.'],
            ['Atualidade incômoda', 'Muitas questões ainda ecoam no presente.'],
            ['Para vestibular', 'Estude tese, contexto e voz argumentativa.']
        ]
    },
    {
        slug: 'memorias-de-martha',
        titulo: 'Memórias de Martha',
        autora: 'Júlia Lopes de Almeida',
        movimento: 'Realismo e prosa de formação',
        frase: 'A lembrança como espelho das expectativas sociais impostas às mulheres.',
        capa: 'img/mockups/memorias-mockup.png',
        aberto: 'img/livro-aberto/memorias.png',
        elementos: ['img/elementos-paginalivro/cartas-memoria.png', 'img/elementos-paginalivro/mulher-memoria.png', 'img/elementos-paginalivro/mae-memoria.png'],
        autoraImg: 'img/autoras/julia.png',
        autoraModalImg: 'img/autoras-modal/julia.png',
        intro: 'A obra articula memória, formação subjetiva e vida social. O passado não é apenas recordação: ele organiza a maneira como Martha entende seu lugar no mundo.',
        contexto: 'Júlia Lopes de Almeida escreve em um período de transformação urbana e de debate sobre educação, família e papéis femininos na sociedade brasileira.',
        resumo: 'Martha revisita experiências que revelam afetos, limites sociais e expectativas de gênero. A narrativa constrói uma personagem em tensão entre o íntimo e as normas que moldam sua trajetória.',
        temas: [
            ['Memória', 'As lembranças estruturam a narrativa e a identidade da protagonista.'],
            ['Condição feminina', 'A obra expõe normas sociais que restringem desejos e escolhas.'],
            ['Formação', 'A personagem se constrói no choque entre afeto e convenção.']
        ],
        tags: ['memória', 'feminismo', 'formação', 'família', 'sociedade'],
        citacao: 'Recordar é reorganizar as marcas que a sociedade deixou no corpo.',
        conexoes: [
            ['Filosofia', 'Subjetividade, lembrança e construção do eu.'],
            ['Cinema', 'Narrativas de amadurecimento feminino.'],
            ['História', 'Urbanização e vida doméstica no Brasil.'],
            ['Arte', 'Cartas, retratos e arquivos afetivos.']
        ],
        autoraBio: 'Júlia Lopes de Almeida foi romancista, cronista, dramaturga e jornalista. Uma das primeiras escritoras profissionais do Brasil, discutiu educação, sociedade e direitos das mulheres.',
        obras: ['A falência', 'A intrusa', 'Livro das noivas'],
        autoraCitacao: 'A vida social também escreve a intimidade.',
        reviews: [
            ['Delicado e crítico', 'A obra observa a formação feminina sem perder tensão social.'],
            ['Memória viva', 'As lembranças têm função estética e política.'],
            ['Para vestibular', 'Compare narradora, sociedade e condição feminina.']
        ]
    },
    {
        slug: 'geografia',
        titulo: 'Geografia',
        autora: 'Sophia de Mello Breyner Andresen',
        movimento: 'Poesia portuguesa contemporânea',
        frase: 'Paisagem, ética e claridade em uma poética do mundo sensível.',
        capa: 'img/mockups/geografia-mockup.png',
        aberto: 'img/livro-aberto/geografia.png',
        elementos: ['img/elementos-paginalivro/bussola-geografia.png', 'img/elementos-paginalivro/pilar-geografia.png', 'img/elementos-paginalivro/terra-geografia.png'],
        autoraImg: 'img/autoras/sophia.png',
        autoraModalImg: 'img/autoras-modal/sophia.png',
        intro: 'Geografia transforma espaços em pensamento. Mar, viagem, luz e paisagem não são cenário: são modos de organizar a percepção e a busca por justiça.',
        contexto: 'A poesia de Sophia dialoga com tradição clássica, modernidade portuguesa e compromisso ético. O olhar para o mundo é também uma forma de resistência.',
        resumo: 'O livro reúne poemas que exploram deslocamento, presença do mar, memória e ordem sensível. A linguagem é precisa, luminosa e marcada pela tentativa de aproximar beleza e responsabilidade.',
        temas: [
            ['Paisagem', 'O espaço externo revela uma geografia interior.'],
            ['Ética', 'A busca por clareza se aproxima de uma postura moral.'],
            ['Linguagem poética', 'A precisão das imagens sustenta a força dos poemas.']
        ],
        tags: ['poesia', 'paisagem', 'memória', 'ética', 'mar'],
        citacao: 'A paisagem não repousa: ela pensa junto com o poema.',
        conexoes: [
            ['Filosofia', 'Beleza, verdade e relação entre sujeito e mundo.'],
            ['Cinema', 'Planos abertos, mar e contemplação.'],
            ['Arte', 'Arquitetura clássica e pintura mediterrânea.'],
            ['História', 'Portugal, modernidade e compromisso público.']
        ],
        autoraBio: 'Sophia de Mello Breyner Andresen é uma das grandes poetas portuguesas do século XX. Sua poesia une mar, claridade, memória, paisagem e compromisso ético.',
        obras: ['Mar novo', 'Livro sexto', 'O nome das coisas'],
        autoraCitacao: 'A claridade pode ser uma forma de resistência.',
        reviews: [
            ['Imagem e pensamento', 'Cada paisagem carrega uma pergunta ética.'],
            ['Leitura contemplativa', 'A força está no ritmo e na precisão.'],
            ['Para vestibular', 'Analise imagens recorrentes e construção do eu lírico.']
        ]
    },
    {
        slug: 'nebulosas',
        titulo: 'Nebulosas',
        autora: 'Narcisa Amália',
        movimento: 'Poesia romântica brasileira',
        frase: 'Melancolia, natureza e subjetividade em uma constelação lírica.',
        capa: 'img/mockups/nebulosas-mockup.png',
        aberto: 'img/livro-aberto/nebulosas.png',
        elementos: ['img/elementos-paginalivro/estrelas-nebulosas.png', 'img/elementos-paginalivro/galaxia-nebulosas.png', 'img/elementos-paginalivro/brasil-nebulosas.png'],
        autoraImg: 'img/autoras/narcisa.png',
        autoraModalImg: 'img/autoras-modal/narcisia.png',
        intro: 'Nebulosas apresenta uma voz lírica intensa, atravessada por natureza, idealização, dor e imaginação romântica.',
        contexto: 'A autora escreve no século XIX, em diálogo com debates sobre abolição, educação e presença feminina na vida intelectual brasileira.',
        resumo: 'A obra reúne poemas que exploram amor, melancolia, religiosidade, paisagens e tensões entre mundo interior e realidade social. Mais do que enredo, importa observar imagens, tom e posição do eu lírico.',
        temas: [
            ['Subjetividade', 'O eu lírico organiza o mundo a partir de afetos intensos.'],
            ['Natureza', 'Imagens naturais ampliam estados emocionais.'],
            ['Voz feminina', 'A escrita afirma presença intelectual em um campo restrito.']
        ],
        tags: ['romantismo', 'poesia', 'natureza', 'melancolia', 'voz feminina'],
        citacao: 'A paisagem vira céu interior quando o poema olha para dentro.',
        conexoes: [
            ['Filosofia', 'Idealização romântica e subjetividade.'],
            ['Arte', 'Noite, estrelas e pintura de atmosfera.'],
            ['História', 'Abolição e imprensa no século XIX.'],
            ['Música', 'Lirismo sentimental e melodias de câmara.']
        ],
        autoraBio: 'Narcisa Amália foi poeta, jornalista e ativista brasileira do século XIX. Sua escrita lírica dialoga com natureza, liberdade, educação e defesa de direitos.',
        obras: ['Nebulosas', 'Textos jornalísticos', 'Poemas esparsos'],
        autoraCitacao: 'A poesia também abre espaço para existir publicamente.',
        reviews: [
            ['Atmosférico', 'Os poemas trabalham emoção com imagens de grande força.'],
            ['Mais que romantismo', 'A autora tensiona voz feminina e contexto social.'],
            ['Para vestibular', 'Foque no eu lírico, no tom e nas imagens recorrentes.']
        ]
    },
    {
        slug: 'paixao-segundo-gh',
        titulo: 'A paixão segundo G.H.',
        autora: 'Clarice Lispector',
        movimento: 'Modernismo e romance introspectivo',
        frase: 'Uma experiência-limite de identidade, linguagem e descontrole.',
        capa: 'img/mockups/paixao-mockup.png',
        aberto: 'img/livro-aberto/paixao.png',
        elementos: ['img/elementos-paginalivro/barata-gh.png', 'img/elementos-paginalivro/espelho-gh.png', 'img/elementos-paginalivro/confusao-gh.png'],
        autoraImg: 'img/autoras/clarice.png',
        autoraModalImg: 'img/autoras-modal/clarice.png',
        intro: 'Clarice Lispector conduz a protagonista por uma crise radical de percepção. O quarto de empregada torna-se espaço de confronto com classe, identidade e humanidade.',
        contexto: 'O romance aprofunda uma linhagem modernista voltada à interioridade, à ruptura narrativa e à dificuldade de transformar experiência em linguagem.',
        resumo: 'G.H., uma mulher de classe alta, entra no quarto de Janair e encontra uma barata. O episódio desencadeia uma experiência extrema em que a personagem perde certezas sobre si, sobre o mundo e sobre os limites da linguagem.',
        temas: [
            ['Existência', 'A crise desmancha identidades estáveis.'],
            ['Linguagem', 'Narrar a experiência é parte da própria experiência.'],
            ['Classe social', 'Janair ausente revela desigualdade, olhar e apagamento.']
        ],
        tags: ['existencialismo', 'linguagem', 'classe social', 'introspecção', 'crise'],
        citacao: 'Quando a linguagem falha, a experiência começa a falar por fissuras.',
        conexoes: [
            ['Filosofia', 'Existencialismo, absurdo e dissolução do sujeito.'],
            ['Cinema', 'Câmera interior, claustrofobia e tempo psicológico.'],
            ['Arte', 'Abstração, matéria e formas orgânicas.'],
            ['História', 'Classe doméstica e arquitetura social brasileira.']
        ],
        autoraBio: 'Clarice Lispector é uma das maiores escritoras brasileiras do século XX. Sua obra combina investigação interior, estranhamento e linguagem intensa para pensar identidade, desejo e existência.',
        obras: ['Perto do coração selvagem', 'Laços de família', 'A hora da estrela'],
        autoraCitacao: 'Escrever é tocar o indizível sem domesticá-lo.',
        reviews: [
            ['Vertigem literária', 'A obra pede leitura lenta e coragem interpretativa.'],
            ['Radical', 'Poucos romances transformam pensamento em forma com tanta intensidade.'],
            ['Para vestibular', 'Compare narradora, linguagem e experiência-limite.']
        ]
    },
    {
        slug: 'a-visao-das-plantas',
        titulo: 'A visão das plantas',
        autora: 'Djaimilia Pereira de Almeida',
        movimento: 'Literatura africana contemporânea',
        frase: 'Natureza, colonialidade e percepção em uma narrativa de imagens vivas.',
        capa: 'img/mockups/plantas-mockup.png',
        aberto: 'img/livro-aberto/visao.png',
        elementos: ['img/elementos-paginalivro/flor-visao.png', 'img/elementos-paginalivro/navio-visao.png', 'img/elementos-paginalivro/ramos-visao.png'],
        autoraImg: 'img/autoras/djamila.png',
        autoraModalImg: 'img/autoras-modal/djaimilia.png',
        intro: 'A obra desloca o olhar humano para pensar natureza, memória e história colonial. As plantas parecem guardar formas alternativas de perceber o mundo.',
        contexto: 'Djaimilia escreve a partir de uma literatura luso-angolana contemporânea, atenta a deslocamentos, colonialidade, língua e heranças históricas.',
        resumo: 'O texto cruza lirismo e reflexão para construir uma experiência de leitura marcada por imagens, deslocamentos e escuta do não humano. A narrativa pede atenção à atmosfera e ao modo como o olhar organiza sentido.',
        temas: [
            ['Colonialidade', 'A memória histórica aparece nas relações entre espaço e sujeito.'],
            ['Natureza', 'O vegetal sugere outro ritmo de conhecimento.'],
            ['Percepção', 'A obra questiona quem olha e como olha.']
        ],
        tags: ['colonialismo', 'natureza', 'memória', 'percepção', 'literatura africana'],
        citacao: 'Ver uma planta é aceitar um tempo que não obedece à pressa humana.',
        conexoes: [
            ['Filosofia', 'Pensamento ecológico e crítica ao antropocentrismo.'],
            ['Cinema', 'Imagens de viagem, ruína e contemplação.'],
            ['História', 'Relações entre Angola, Portugal e colonialismo.'],
            ['Arte', 'Botânica, arquivo e paisagem tropical.']
        ],
        autoraBio: 'Djaimilia Pereira de Almeida é uma escritora angolana contemporânea reconhecida pela escrita sensível e poética. Suas obras abordam identidade, deslocamento, memória e impactos do colonialismo.',
        obras: ['Esse cabelo', 'Luanda, Lisboa, Paraíso', 'Maremoto'],
        autoraCitacao: 'Olhar também é herdar uma história.',
        reviews: [
            ['Visual e reflexivo', 'A obra transforma percepção em experiência crítica.'],
            ['Leitura de atmosfera', 'As imagens sustentam boa parte da análise.'],
            ['Para vestibular', 'Relacione natureza, colonialidade e ponto de vista.']
        ]
    },
    {
        slug: 'caminho-de-pedras',
        titulo: 'Caminho de pedras',
        autora: 'Rachel de Queiroz',
        movimento: 'Modernismo brasileiro',
        frase: 'Militância, afeto e conflito social em um Brasil em transformação.',
        capa: 'img/mockups/caminho-mockup.png',
        aberto: 'img/livro-aberto/caminho.png',
        elementos: ['img/elementos-paginalivro/comuna-caminho.png', 'img/elementos-paginalivro/comunistas-caminho.png', 'img/elementos-paginalivro/quebrado-caminho.png'],
        autoraImg: 'img/autoras/rachel.png',
        autoraModalImg: 'img/autoras-modal/rachel.png',
        intro: 'Rachel de Queiroz aproxima drama íntimo e conflito coletivo. A vida afetiva das personagens aparece atravessada por desigualdade, militância e escolhas políticas.',
        contexto: 'A obra dialoga com o modernismo de 1930, marcado por crítica social, tensões ideológicas e atenção a personagens em choque com estruturas históricas.',
        resumo: 'O romance acompanha personagens que enfrentam dilemas pessoais em meio a pressões políticas e sociais. O amor, o trabalho e a militância aparecem como forças que se cruzam e se ferem.',
        temas: [
            ['Crítica social', 'A desigualdade organiza conflitos e possibilidades de ação.'],
            ['Militância', 'A política aparece como escolha, risco e desgaste.'],
            ['Afeto', 'Relações pessoais revelam tensões de classe e desejo.']
        ],
        tags: ['modernismo', 'crítica social', 'política', 'classe', 'gênero'],
        citacao: 'Toda escolha afetiva carrega o peso do mundo em que foi feita.',
        conexoes: [
            ['Filosofia', 'Engajamento, liberdade e responsabilidade coletiva.'],
            ['Cinema', 'Dramas políticos e romances de formação social.'],
            ['História', 'Brasil dos anos 1930 e disputas ideológicas.'],
            ['Arte', 'Realismo social e imagens de trabalhadores.']
        ],
        autoraBio: 'Rachel de Queiroz foi romancista, cronista, jornalista e tradutora. Sua escrita modernista trabalha tensões sociais, escolhas afetivas e a vida brasileira do século XX.',
        obras: ['O quinze', 'As três Marias', 'Memorial de Maria Moura'],
        autoraCitacao: 'A literatura também registra o atrito entre desejo e história.',
        reviews: [
            ['Socialmente vivo', 'A obra coloca afeto e política no mesmo plano de tensão.'],
            ['Boa para comparação', 'Dialoga muito bem com modernismo e crítica social.'],
            ['Para vestibular', 'Observe forma, contexto e amadurecimento das personagens.']
        ]
    },
    {
        slug: 'balada-de-amor-ao-vento',
        titulo: 'Balada de amor ao vento',
        autora: 'Paulina Chiziane',
        movimento: 'Literatura moçambicana contemporânea',
        frase: 'Amor, tradição e autonomia feminina em uma narrativa de força oral.',
        capa: 'img/mockups/balada-mockup.png',
        aberto: 'img/livro-aberto/balada.png',
        elementos: ['img/elementos-paginalivro/africa-balada.png', 'img/elementos-paginalivro/coracao-balada.png', 'img/elementos-paginalivro/notas-balada.png'],
        autoraImg: 'img/autoras/paulina.png',
        autoraModalImg: 'img/autoras-modal/paulina.png',
        intro: 'Paulina Chiziane articula oralidade, amor e crítica social para discutir o lugar das mulheres em uma comunidade regulada por tradição e poder.',
        contexto: 'A obra dialoga com a literatura moçambicana e com debates sobre colonialidade, gênero, costumes e autonomia feminina.',
        resumo: 'A narrativa acompanha conflitos afetivos e sociais em torno de casamento, desejo e normas coletivas. O amor não aparece isolado: ele é atravessado por família, comunidade, patriarcado e tradição.',
        temas: [
            ['Oralidade', 'A cadência narrativa aproxima o texto de modos coletivos de contar.'],
            ['Patriarcado', 'A obra critica estruturas que limitam a liberdade feminina.'],
            ['Tradição', 'Costumes aparecem como vínculo e como controle.']
        ],
        tags: ['feminismo', 'oralidade', 'colonialismo', 'tradição', 'autonomia'],
        citacao: 'O vento leva a canção, mas a comunidade decide quem pode ouvi-la.',
        conexoes: [
            ['Filosofia', 'Liberdade individual diante de normas coletivas.'],
            ['Cinema', 'Narrativas sobre casamento, comunidade e resistência.'],
            ['História', 'Moçambique, tradição e transformações sociais.'],
            ['Música', 'Canto, rito e memória coletiva.']
        ],
        autoraBio: 'Paulina Chiziane é uma escritora moçambicana essencial. Sua obra aproxima oralidade, crítica social, tradição e autonomia feminina em narrativas de grande força cultural.',
        obras: ['Niketche', 'Ventos do apocalipse', 'O alegre canto da perdiz'],
        autoraCitacao: 'Contar histórias é disputar o direito de existir.',
        reviews: [
            ['Intenso e musical', 'A oralidade dá ritmo e profundidade à crítica social.'],
            ['Tema forte', 'A autonomia feminina aparece como pergunta central.'],
            ['Para vestibular', 'Relacione tradição, patriarcado e forma narrativa.']
        ]
    }
];

const mapaLivros = new Map(livros.map((livro) => [livro.slug, livro]));
const parametros = new URLSearchParams(window.location.search);
const slugAtual = parametros.get('obra') || 'cancao-para-ninar';
const livroAtual = mapaLivros.get(slugAtual) || livros[0];
const raiz = document.documentElement;
const header = document.querySelector('header');

if (header) {
    header.addEventListener('mouseenter', () => {
        header.classList.add('header-expandido');
    });

    header.addEventListener('mouseleave', () => {
        header.classList.remove('header-expandido');
    });
}

function caminho(src) {
    return `${caminhoLivro}${src}`;
}

function textoLista(lista) {
    return lista.map((item) => `<span>${item}</span>`).join('');
}

function aplicarPaleta(livro) {
    const paleta = paletasLivros[livro.slug];

    raiz.style.setProperty('--obra-a', paleta[0]);
    raiz.style.setProperty('--obra-b', paleta[1] || paleta[0]);
    raiz.style.setProperty('--obra-c', paleta[2] || paleta[0]);
    raiz.style.setProperty('--obra-d', paleta[3] || paleta[0]);
    raiz.style.setProperty('--obra-e', paleta[4] || '#fff8ee');
    raiz.style.setProperty('--leitura-papel', '#fff8ee');
    raiz.style.setProperty('--leitura-texto', paleta[3] || paleta[1] || paleta[0]);
    raiz.style.setProperty('--leitura-card', paleta[1] || paleta[0]);
    raiz.style.setProperty('--leitura-card-escuro', paleta[3] || paleta[1] || paleta[0]);
    raiz.style.setProperty('--leitura-acento', paleta[2] || paleta[0]);
}

function estrelas(indice) {
    const nota = indice === 1 ? 4 : 5;
    return {
        nota,
        html: `${'&#9733;'.repeat(nota)}${'&#9734;'.repeat(5 - nota)}`
    };
}

function renderizarMenu() {
    const menu = document.querySelector('#obra-menu');

    menu.innerHTML = livros
        .map((livro) => {
            const ativo = livro.slug === livroAtual.slug ? 'obra-menu-ativo' : '';
            return `<a class="${ativo}" href="livro.html?obra=${livro.slug}">${livro.titulo}</a>`;
        })
        .join('');
}

function renderizarLivro(livro) {
    document.title = `${livro.titulo} | Tüti`;
    document.body.dataset.obra = livro.slug;

    document.querySelector('#obra-titulo').textContent = livro.titulo;
    document.querySelector('#obra-movimento').textContent = livro.movimento;
    document.querySelector('#obra-frase').textContent = livro.frase;
    document.querySelector('#obra-intro').textContent = livro.intro;
    document.querySelector('#obra-contexto').textContent = livro.contexto;
    document.querySelector('#obra-resumo').textContent = livro.resumo;
    document.querySelector('#obra-citacao').textContent = livro.citacao;
    document.querySelector('#obra-autora-tipo').textContent = livro.autora;
    document.querySelector('#obra-autora-bio').textContent = livro.autoraBio;
    document.querySelector('#obra-autora-memoria').textContent = livro.temas[0][1];
    document.querySelector('#obra-autora-citacao').textContent = livro.autoraCitacao;
    document.querySelector('#obra-critica-titulo').textContent = `${livro.autora} em ${livro.titulo}`;

    const capa = document.querySelector('#obra-capa');
    capa.src = caminho(livro.capa);
    capa.alt = `Capa de ${livro.titulo}`;

    const aberto = document.querySelector('#obra-livro-aberto');
    aberto.src = caminho(livro.aberto);
    aberto.alt = `Livro aberto de ${livro.titulo}`;

    const autoraImg = document.querySelector('#obra-autora-img');
    autoraImg.src = caminho(livro.autoraModalImg);
    autoraImg.alt = livro.autora;

    document.querySelector('#obra-elemento-um').src = caminho(livro.elementos[0]);
    document.querySelector('#obra-elemento-dois').src = caminho(livro.elementos[1]);

    const elementoTres = document.querySelector('#obra-elemento-tres');
    if (elementoTres && livro.elementos[2]) {
        elementoTres.src = caminho(livro.elementos[2]);
    }

    document.querySelector('.leitura-temas').innerHTML = livro.temas
        .map(([titulo, texto]) => `
            <article>
                <h3>${titulo}</h3>
                <p>${texto}</p>
            </article>
        `)
        .join('');

    document.querySelector('#obra-avaliacoes').innerHTML = livro.reviews
        .map(([titulo, texto], indice) => {
            const avaliacao = estrelas(indice);

            return `
                <article class="leitura-avaliacao-card">
                    <div class="leitura-estrelas" aria-label="${avaliacao.nota} de 5 estrelas">${avaliacao.html}</div>
                    <h3>${titulo}</h3>
                    <p>${texto}</p>
                </article>
            `;
        })
        .join('');

    document.querySelector('#obra-pdf').setAttribute('aria-label', `Baixar PDF de ${livro.titulo}`);
}

function criarModalAutora(livro) {
    const modal = document.createElement('section');
    const paleta = paletasLivros[livro.slug];

    modal.className = 'autora-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.style.setProperty('--cor-autora', paleta[0]);
    modal.style.setProperty('--cor-autora-secundaria', paleta[1] || paleta[0]);
    modal.style.setProperty('--cor-autora-terciaria', paleta[2] || paleta[0]);
    modal.style.setProperty('--cor-autora-acento', paleta[3] || paleta[0]);
    modal.style.setProperty('--cor-autora-clara', paleta[4] || '#F2F2F2');
    modal.innerHTML = `
        <div class="autora-modal-card" role="dialog" aria-modal="true" aria-labelledby="autora-modal-titulo">
            <div class="autora-modal-topo">
                <h2 id="autora-modal-titulo">${livro.autora}</h2>
                <button class="autora-modal-fechar" type="button" aria-label="Fechar biografia">X</button>
            </div>
            <div class="autora-modal-corpo">
                <p class="autora-modal-bio">${livro.autoraBio}</p>
                <div class="autora-modal-imagem-area">
                    <img class="autora-modal-imagem" src="${caminho(livro.autoraModalImg)}" alt="${livro.autora}">
                </div>
                <div class="autora-modal-detalhes">
                    <section class="autora-modal-temas" aria-label="Temas da autora">
                        <div>
                            <strong>TEMAS</strong>
                            <ul class="autora-modal-temas-lista">
                                ${livro.tags.slice(0, 3).map((tag) => `<li>${tag}</li>`).join('')}
                            </ul>
                        </div>
                        <img class="autora-modal-livro" src="${caminho(livro.capa)}" alt="Capa de ${livro.titulo}">
                    </section>
                    <a class="autora-modal-obra" href="#inicio">Ler obra</a>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const fechar = modal.querySelector('.autora-modal-fechar');

    function abrir() {
        modal.classList.add('autora-modal-aberto');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('autora-modal-sem-scroll');
        fechar.focus();
    }

    function fecharModal() {
        modal.classList.remove('autora-modal-aberto');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('autora-modal-sem-scroll');
    }

    document.querySelectorAll('[data-autora-open]').forEach((botao) => {
        botao.addEventListener('click', abrir);
    });

    fechar.addEventListener('click', fecharModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            fecharModal();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('autora-modal-aberto')) {
            fecharModal();
        }
    });
}

aplicarPaleta(livroAtual);
renderizarMenu();
renderizarLivro(livroAtual);
criarModalAutora(livroAtual);

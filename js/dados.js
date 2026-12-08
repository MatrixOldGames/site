/* =============================================================
   MATRIX OLD GAMES — DADOS DO SITE
   Este é o único arquivo que você precisa editar no dia a dia.
   - Campo vazio ("") = o site esconde aquele item ou mostra "em breve".
   - Estados das etapas: "ok", "andamento" ou "pendente".
   ============================================================= */
window.MOG = {
  contato: {
    email: "matrixoldgames@gmail.com",
    instagram: "MatrixOldGames",
    facebook: "https://www.facebook.com/MatrixOldGames",
    youtube: "https://www.youtube.com/@MatrixOldGames",
    discord: ""    // link de convite, ex.: "https://discord.gg/xxxx"
  },

  apoio: {
    pixChave: "matrixoldgames@gmail.com",        // sua chave Pix (e-mail, aleatória ou CNPJ/MEI)
    pixNome: "Leandro de Almeida Alonso Garcia", // nome que aparece no app do banco, para conferência
    pixCidade: "",       // cidade do recebedor para o QR Code do Pix (opcional; vazio = "BRASIL")
    itchio: "https://matrixoldgames.itch.io",          // seu perfil no itch.io, ex.: "https://matrixoldgames.itch.io"
    apoiase: "",         // ex.: "https://apoia.se/matrixoldgames"
    livepix: "",         // ex.: "https://livepix.gg/matrixoldgames"
    kofi: ""             // ex.: "https://ko-fi.com/matrixoldgames"
  },

  // apoiadores: aparecem na página "Apoiadores". "nota" é opcional (canal, grupo, apelido)
  apoiadores: [
    { nome: "Adriano Andrade dos Santos" },
    { nome: "André Oliveira da Cruz" },
    { nome: "Bruno Vieira Cristo Baltazar" },
    { nome: "Dan Carvalho" },
    { nome: "Davi Damasceno Vieira Rosa" },
    { nome: "Gilvan Nunes da Mota" },
    { nome: "Gustavo de Abreu Pinheiro" },
    { nome: "Gustavo Henrique Teixeira" },
    { nome: "João Mansano Fernandes Neto" },
    { nome: "Jorge Antonio Moreira Pereira" },
    { nome: "Marcelo Donato Moza" },
    { nome: "Marcelo Pereira da Silva" },
    { nome: "Oscar Fabiano Gerhardt Lotti" },
    { nome: "Pablo Rodrigues Machado" },
    { nome: "Romulo Gonçalves da Silva Andrade" },
    { nome: "Ricardo Ravi", nota: "Dreamcast Nostalgia" },
    { nome: "Thiago Usley Silva de Oliveira" },
    { nome: "Tiago Peres da Silva" },
    { nome: "Wellinton Martins Correia" },
    { nome: "Wesley G Holanda" },
    { nome: "William da Silva Sampaio" },
    { nome: "William de Oliveira Laurindo" },
    { nome: "William Moreno da Silva" }
  ],

  traducoes: [
    {
      id: "shenmue",
      pagina: "shenmue.html",
      titulo: "Shenmue",
      plataforma: "Dreamcast",
      ano: 1999,
      tradutor: "MatrixHK",
      capa: "assets/jogos/shenmue/shenmue-capa.jpg",
      resumo: "Tradução completa dos 3 discos para português do Brasil: menus, itens, legendas e diálogos, mantendo fontes, cores e o visual originais.",
      // jornada: seção "bastidores" da página do jogo (e números no destaque da página inicial)
      jornada: {
        titulo: "Relembrando o caminho percorrido",
        intro: "Foram semanas entre abrir o primeiro arquivo do disco e aprovar a versão final. Nesse período, Yokosuka passou a falar português.",
        numeros: [
          ["35 mil", "falas legendadas"],
          ["185 mil", "palavras"],
          ["3", "discos traduzidos de ponta a ponta"],
          ["225", "cenas e áreas do jogo"],
          ["684", "arquivos de legenda reconstruídos"],
          ["Quase 200", "personagens com voz própria"],
          ["+130", "imagens e telas redesenhadas"],
          ["2.343", "arquivos vasculhados atrás de textos escondidos"]
        ],
        nota: "",
        texto: [
          "Cada morador de Dobuita, cada colega do porto e cada conselho do Mestre Chen foi traduzido com cuidado, sem perder o jeito de falar de cada um.",
          "Também desenhamos as letras acentuadas direto na fonte original do jogo, refizemos pixel a pixel as telas do VMU, criamos uma capa para cada disco e demos legenda à profecia da Shenhua, que no original não tinha texto.",
          "Tudo isso para que você viva Shenmue como sempre mereceu: no seu idioma."
        ]
      },
      base: { regiao: "USA (NTSC-U)", versao: "v1.003", formato: "GDI ou CUE/BIN (Redump), original e sem modificações", hash: "" }, // hash: MD5 do GDI/track original esperado
      itch: "",          // página deste jogo no itch.io (com preço mínimo US$ 0), ex.: "https://matrixoldgames.itch.io/shenmue-ptbr"
      ferramenta: { nome: "Universal Dreamcast Patcher", url: "https://github.com/DerekPascarella/UniversalDreamcastPatcher" },
      guia: { nome: "guia de patches do ConsoleMods", url: "https://consolemods.org/wiki/Dreamcast:Applying_ROM_Patches" },
      compativel: "Dreamcast com GDEMU, MODE ou USB-GDROM, e emuladores como Flycast e Redream.",
      // o que já está traduzido (lista atual, por disco)
      traduzido: {
        "Disco 1": [
          "Todas as legendas das cutscenes",
          "Legenda da profecia da Shenhua na abertura (no original ela não tem texto)",
          "Todas as conversas com moradores de Yamanose, Sakuragaoka e Dobuita",
          "Menus, opções, telas de carregamento, salvar/carregar e cartão de memória",
          "Menu de \"ir rápido\" no portão de casa (\"Para onde você quer ir?\")",
          "Telas do VMU (salvando, carregando, concluído e telas da batalha) e logo com selo PT-BR",
          "Caderno do Ryo, itens, golpes, bússola, avisos e textos do jogo",
          "Acentuação completa (á, é, ç, ã, õ etc.)",
          "O jogo começa no Modo Jogo (voz + legendas) por padrão",
          "Capa própria do GDEMU"
        ],
        "Disco 2": [
          "Todas as legendas das cutscenes: armazéns do porto, Mestre Chen, porão do dojo e o Espelho da Fênix, viagem para Hong Kong, Jimmy, Chai, Goro e mais",
          "Todas as conversas com moradores, incluindo o porto (Novo e Antigo Distrito dos Armazéns)",
          "Menus, telas do VMU, caderno, itens e textos do jogo, como no Disco 1",
          "Capa própria do GDEMU"
        ],
        "Disco 3": [
          "Todas as legendas das cutscenes: emprego no porto e a empilhadeira, Goro, Mark, Mad Angels, Terry, o Long Zha, golpes ensinados pelo Mestre Chen, Gui Zhang, Tom e o velho do porto, despedidas do Tom e da Nozomi",
          "Todas as conversas com moradores, colegas da Alpha Trading, seguranças e trabalhadores do porto",
          "Menus, telas do VMU, caderno, itens e textos do jogo, como nos outros discos",
          "Capa própria do GDEMU"
        ]
      },
      observacoes: [
        "Aplique sempre sobre a imagem ORIGINAL. Aplicar sobre uma imagem já modificada pode dar erro ou travar o jogo.",
        "Não troque os discos: cada patch só funciona na imagem original do mesmo disco.",
        "Atualizando de uma versão anterior (1.0 a 1.4): aplique a 1.5 sobre a imagem original, não sobre a já traduzida. Os saves das versões anteriores continuam funcionando.",
        "Atualize os três discos para a 1.5, para manter o mesmo texto e a mesma versão nos menus do começo ao fim.",
        "Quando o jogo pedir o próximo disco, troque para a imagem traduzida desse disco e continue com o mesmo save.",
        "Saves de outras versões mantêm o modo de legenda gravado. Para trocar, vá em Opções > Diálogo e Texto e escolha Modo Jogo.",
        "Os nomes dos golpes ficaram em inglês, como no resto do jogo (ex.: Swallow Flip, Tornado Kick, Shadow Step).",
        "O Shenmue Passport (4º disco, extras online) não faz parte desta tradução.",
        "A tela \"Produced by or under license from SEGA\" é do console e fica em inglês em todas as versões oficiais."
      ],
      discos: [
        // patcher online: só a versão mais recente de cada disco (blocos gerados a partir do resumo.json do mog_gerar_patch.py)
        {
          nome: "Disco 1", versao: "1.5",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/shenmue1_v1.5/Shenmue_Disc_1_PTBR_1.5.dcp",
          espelho: "https://drive.google.com/drive/folders/1-Y__UB633BdCS-kHjTKGcJVeg59hwwpZ?usp=drive_link",
          patcher: {
            pasta: "Shenmue PT-BR - Disco 1",
            gdi: "6\n1 0 4 2352 track01.bin 0\n2 450 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n4 195298 0 2352 track04.raw 0\n5 195898 0 2352 track05.raw 0\n6 196739 4 2352 track06.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 705600, md5: "91f5df82824ebd3ad7e9cf563be0d52d", patch: "patches/shenmue/disco1-v1.5/track01.xdelta", tamanhoFinal: 705600 },
              { nome: "track02.raw", tamanho: 1733424 },
              { nome: "track03.bin", tamanho: 355079088, patch: "patches/shenmue/disco1-v1.5/track03.xdelta", tamanhoFinal: 353148096 },
              { nome: "track04.raw", tamanho: 1411200 },
              { nome: "track05.raw", tamanho: 1625232 },
              { nome: "track06.bin", tamanho: 826939680, patch: ["patches/shenmue/disco1-v1.5/track06.xdelta.parte1", "patches/shenmue/disco1-v1.5/track06.xdelta.parte2"], tamanhoFinal: 828870672 }
            ]
          }
        },
        {
          nome: "Disco 2", versao: "1.5",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/shenmue1_v1.5/Shenmue_Disc_2_PTBR_1.5.dcp",
          espelho: "https://drive.google.com/drive/folders/1-Y__UB633BdCS-kHjTKGcJVeg59hwwpZ?usp=drive_link",
          patcher: {
            pasta: "Shenmue PT-BR - Disco 2",
            gdi: "6\n1 0 4 2352 track01.bin 0\n2 450 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n4 225165 0 2352 track04.raw 0\n5 225765 0 2352 track05.raw 0\n6 226606 4 2352 track06.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 705600, md5: "347ae87c7f1cf09020ccb81025790159", patch: "patches/shenmue/disco2-v1.5/track01.xdelta", tamanhoFinal: 705600 },
              { nome: "track02.raw", tamanho: 1851024 },
              { nome: "track03.bin", tamanho: 425328624, patch: "patches/shenmue/disco2-v1.5/track03.xdelta", tamanhoFinal: 423395280 },
              { nome: "track04.raw", tamanho: 1411200 },
              { nome: "track05.raw", tamanho: 1625232 },
              { nome: "track06.bin", tamanho: 756690144, patch: ["patches/shenmue/disco2-v1.5/track06.xdelta.parte1", "patches/shenmue/disco2-v1.5/track06.xdelta.parte2"], tamanhoFinal: 758623488 }
            ]
          }
        },
        {
          nome: "Disco 3", versao: "1.5",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/shenmue1_v1.5/Shenmue_Disc_3_PTBR_1.5.dcp",
          espelho: "https://drive.google.com/drive/folders/1-Y__UB633BdCS-kHjTKGcJVeg59hwwpZ?usp=drive_link",
          patcher: {
            pasta: "Shenmue PT-BR - Disco 3",
            gdi: "6\n1 0 4 2352 track01.bin 0\n2 450 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n4 179485 0 2352 track04.raw 0\n5 180085 0 2352 track05.raw 0\n6 189669 4 2352 track06.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 705600, md5: "f37953d817c75581dd167d52423139e7", patch: "patches/shenmue/disco3-v1.5/track01.xdelta", tamanhoFinal: 705600 },
              { nome: "track02.raw", tamanho: 2483712 },
              { nome: "track03.bin", tamanho: 317886912, patch: "patches/shenmue/disco3-v1.5/track03.xdelta", tamanhoFinal: 315955920 },
              { nome: "track04.raw", tamanho: 1411200 },
              { nome: "track05.raw", tamanho: 22188768 },
              { nome: "track06.bin", tamanho: 843568320, patch: ["patches/shenmue/disco3-v1.5/track06.xdelta.parte1", "patches/shenmue/disco3-v1.5/track06.xdelta.parte2"], tamanhoFinal: 845499312 }
            ]
          }
        }
      ],
      // prints: pares antes/depois do carrossel. "mini" é a miniatura (opcional); vmu: true deixa os pixels nítidos.
      prints: [
        { antes: "assets/jogos/shenmue/shenmue-01-en.jpg", depois: "assets/jogos/shenmue/shenmue-01-pt.jpg", mini: "assets/jogos/shenmue/shenmue-01-mini.jpg", legenda: "Tela de título" },
        { antes: "assets/jogos/shenmue/shenmue-02-en.jpg", depois: "assets/jogos/shenmue/shenmue-02-pt.jpg", mini: "assets/jogos/shenmue/shenmue-02-mini.jpg", legenda: "Menu inicial" },
        { antes: "assets/jogos/shenmue/shenmue-03-en.jpg", depois: "assets/jogos/shenmue/shenmue-03-pt.jpg", mini: "assets/jogos/shenmue/shenmue-03-mini.jpg", legenda: "Aviso do cartão de memória" },
        { antes: "assets/jogos/shenmue/shenmue-04-en.jpg", depois: "assets/jogos/shenmue/shenmue-04-pt.jpg", mini: "assets/jogos/shenmue/shenmue-04-mini.jpg", legenda: "Legendas das cutscenes" },
        { antes: "assets/jogos/shenmue/shenmue-05-en.jpg", depois: "assets/jogos/shenmue/shenmue-05-pt.jpg", mini: "assets/jogos/shenmue/shenmue-05-mini.jpg", legenda: "Passagem de tempo" },
        { antes: "assets/jogos/shenmue/shenmue-06-en.jpg", depois: "assets/jogos/shenmue/shenmue-06-pt.jpg", mini: "assets/jogos/shenmue/shenmue-06-mini.jpg", legenda: "Caderno do Ryo" },
        { antes: "assets/jogos/shenmue/shenmue-07-en.jpg", depois: "assets/jogos/shenmue/shenmue-07-pt.jpg", mini: "assets/jogos/shenmue/shenmue-07-mini.jpg", legenda: "Ajuda do caderno" },
        { antes: "assets/jogos/shenmue/shenmue-08-en.jpg", depois: "assets/jogos/shenmue/shenmue-08-pt.jpg", mini: "assets/jogos/shenmue/shenmue-08-mini.jpg", legenda: "Menu de opções" },
        { antes: "assets/jogos/shenmue/shenmue-09-en.jpg", depois: "assets/jogos/shenmue/shenmue-09-pt.jpg", mini: "assets/jogos/shenmue/shenmue-09-mini.jpg", legenda: "Textos de cena" },
        { antes: "assets/jogos/shenmue/shenmue-10-en.jpg", depois: "assets/jogos/shenmue/shenmue-10-pt.jpg", mini: "assets/jogos/shenmue/shenmue-10-mini.jpg", legenda: "Conversas com moradores" },
        { antes: "assets/jogos/shenmue/shenmue-11-en.jpg", depois: "assets/jogos/shenmue/shenmue-11-pt.jpg", mini: "assets/jogos/shenmue/shenmue-11-mini.jpg", legenda: "Perguntas da investigação" },
        { antes: "assets/jogos/shenmue/shenmue-12-en.png", depois: "assets/jogos/shenmue/shenmue-12-pt.png", mini: "assets/jogos/shenmue/shenmue-12-mini.jpg", legenda: "Logo no VMU com o selo PT-BR", vmu: true },
        { antes: "assets/jogos/shenmue/shenmue-13-en.png", depois: "assets/jogos/shenmue/shenmue-13-pt.png", mini: "assets/jogos/shenmue/shenmue-13-mini.jpg", legenda: "Tela de salvamento no VMU", vmu: true }
      ],
      changelog: [
        { versao: "1.5", data: "01/11/2026", notas: [
          "Disco 2: traduzidas 571 falas que ainda apareciam em inglês, entre elas o Ryo olhando o relógio à noite (\"Olha a hora...\", hora de ir para casa ou de dormir), \"Ninguém em casa?\", \"Quase na hora de fechar\", algumas conversas com moradores e pensamentos do Ryo (procurar o Espelho, comprar a passagem, falta de dinheiro)",
          "Rodapé das telas de título e menu atualizado para \"Ver. 1.5\""
        ] },
        { versao: "1.4", data: "21/10/2026", notas: [
          "Menu de \"ir rápido\" no portão de casa (\"Para onde você quer ir?\") traduzido nos três discos (antes aparecia em inglês)",
          "Telas do VMU agora dizem \"Não remova o VMU\", o termo usado no Brasil",
          "Novo rodapé nas telas de título e menu: \"Ver. 1.4 - Tradução - MatrixHK\", com fonte mais legível, inclusive em TV de tubo"
        ] },
        { versao: "1.3", data: "18/10/2026", notas: [
          "Disco 3 traduzido: cutscenes (emprego no porto e a empilhadeira, Goro, Mark, Mad Angels, Terry, o Long Zha, golpes ensinados pelo Mestre Chen, Gui Zhang, Tom e o velho do porto, despedidas do Tom e da Nozomi…) e todas as conversas com moradores, colegas da Alpha Trading, seguranças e trabalhadores do porto",
          "Capa própria do GDEMU para o Disco 3",
          "Tela de título e opções mostram \"Versão 1.3\"",
          "Com o Disco 3, a tradução do Shenmue está completa"
        ] },
        { versao: "1.2", data: "18/10/2026", notas: [
          "Disco 2 traduzido: cutscenes (armazéns do porto, Mestre Chen, porão do dojo e o Espelho da Fênix, viagem para Hong Kong, Jimmy, Chai, Goro…) e todas as conversas com os moradores",
          "Disco 1: perguntas do Ryo agora neutras no tratamento (antes ele podia perguntar \"A senhora conhece…?\" para um senhor)",
          "Capa própria do GDEMU para cada disco",
          "Tela de título e opções mostram \"Versão 1.2\""
        ] },
        { versao: "1.1", data: "", notas: [
          "Telas do VMU traduzidas: \"Salvando / Não remova o VM\", \"Carregando\", \"Aguarde\", \"Concluído\", \"Falhou!\" e as telas da batalha",
          "Logo do Shenmue no VMU com o selo PT-BR",
          "Falas genéricas dos moradores agora são neutras em gênero (antes um homem podia dizer \"Ando cansada\")",
          "Respostas curtas fora de contexto corrigidas (a Noriko respondia \"Não, não dei.\" em vez de \"Não, não vi.\")",
          "Tela de título e opções mostram \"Versão 1.1\"",
          "Outros pequenos ajustes de texto"
        ] },
        { versao: "1.0", data: "", notas: ["Primeira versão pública do Disco 1."] }
      ]
    },
    {
      id: "shenmue2",
      pagina: "shenmue2.html",
      titulo: "Shenmue II",
      plataforma: "Dreamcast",
      ano: 2001,
      tradutor: "MatrixHK",
      capa: "assets/jogos/shenmue2/shenmue2-capa.jpg",
      resumo: "Tradução completa dos 4 discos: de Hong Kong a Kowloon e Guilin, com legendas, diálogos, menus, o Filme Resumo e o Shenmue Collection em português.",
      jornada: {
        titulo: "O caminho até aqui",
        intro: "Shenmue II nunca teve uma versão em português. Agora, cada fala do jogo pode ser lida no nosso idioma, do primeiro passo em Aberdeen até a última cena em Guilin.",
        numeros: [
          ["220 mil", "falas exibidas no jogo"],
          ["52 mil", "frases traduzidas, uma a uma"],
          ["376 mil", "palavras em português"],
          ["4", "discos traduzidos por completo"],
          ["+1.800", "arquivos do jogo modificados"],
          ["+380", "imagens recriadas: menus, telas de carregamento, placas, minigames e capas"]
        ],
        nota: "Foram semanas da primeira análise ao último disco.",
        texto: [
          "Seja nas cutscenes, nas conversas com moradores ou no menu do Shenmue Collection, nenhuma fala ficou de fora. Até o resumo em vídeo do Shenmue 1 ganhou legendas.",
          "Uma tradução de fã, feita por amor à série, para que mais gente possa viver essa história em português."
        ]
      },
      base: { regiao: "Europa (PAL)", versao: "v1.001", formato: "GDI ou CUE/BIN (Redump), original e sem modificações", hash: "" }, // hash: MD5 do GDI/track original esperado
      itch: "",
      ferramenta: { nome: "Universal Dreamcast Patcher", url: "https://github.com/DerekPascarella/UniversalDreamcastPatcher" },
      guia: { nome: "guia de patches do ConsoleMods", url: "https://consolemods.org/wiki/Dreamcast:Applying_ROM_Patches" },
      compativel: "Dreamcast com GDEMU, MODE ou USB-GDROM, e emuladores como Flycast e Redream.",
      // o que já está traduzido (lista atual, por disco)
      traduzido: {
        "Disco 1": [
          "Todas as legendas das cutscenes",
          "Todas as conversas com moradores, comerciantes e NPCs",
          "Tela de título (\"APERTE O BOTÃO START\"), menus, opções, telas de carregamento, salvar/carregar e cartão de memória",
          "Telas do VMU (salvando, carregando, concluído etc.)",
          "Nomes de lugares nas telas de carregamento e no mapa: tipo do lugar traduzido + nome próprio (ex.: Casa de Penhores Mercado Verde, Café dos Pombos)",
          "Caderno do Ryo, itens, coleção, lista de golpes, ajudas e instruções dos minigames e trabalhos, avisos e textos do jogo",
          "Acentuação completa (á, é, ç, ã, õ etc.)",
          "Capa própria do GDEMU"
        ],
        "Disco 2": [
          "Wan Chai e Aberdeen, até a partida para Kowloon: todas as legendas das cutscenes",
          "Todas as conversas com moradores, comerciantes e NPCs",
          "Menus, telas do VMU, caderno, itens e textos do jogo, como no Disco 1",
          "Capa própria do GDEMU"
        ],
        "Disco 3": [
          "Kowloon: todas as legendas das cutscenes",
          "Todas as conversas com moradores, comerciantes e NPCs",
          "Prédios e bairros de Kowloon com nomes traduzidos (ex.: Prédio Cabeça Amarela, Prédio Bela Vista, Bairro das Barracas, Bairro do Dim Sum, Rua do Dragão)",
          "Lojas com o tipo do lugar traduzido + nome próprio (ex.: Pássaros Nine Birds, Restaurante Everyone's, Casa de Chá Nihao, Café Anna)",
          "Capa própria do GDEMU"
        ],
        "Disco 4": [
          "Guilin e a Vila Bailu, até o final: todas as legendas das cutscenes",
          "Todas as conversas com a Shenhua pelo caminho e todas as falas de moradores e viajantes",
          "Filme Resumo (resumo do Shenmue 1) com legendas completas em português, aplicadas direto no vídeo",
          "Shenmue Collection: menus, títulos, botões, nomes dos minigames e lutadores e todas as descrições",
          "Crédito da tradução numa tela própria, logo antes de \"Directed & Produced By\"",
          "Capa própria do GDEMU"
        ]
      },
      observacoes: [
        "Aplique sempre sobre a imagem ORIGINAL. Aplicar sobre uma imagem já modificada pode dar erro ou travar o jogo.",
        "Não troque os discos: cada patch só funciona na imagem original do mesmo disco.",
        "Quem já tem uma versão anterior (1.0 a 1.2): aplique os patches 1.3 sobre as imagens originais, não sobre as já traduzidas. Atualize os Discos 1 a 3 também, para todos ficarem na mesma versão. Os saves das versões anteriores continuam funcionando.",
        "A versão europeia tem vários idiomas e a tradução ocupa o lugar do inglês. Se o jogo aparecer em outro idioma, ajuste o idioma do Dreamcast (ou do emulador) para English.",
        "O Shenmue II traduzido aceita o save de final de jogo do Shenmue 1, tanto da versão europeia quanto da americana, incluindo o save da tradução PT-BR do Shenmue 1. Não é preciso converter o save.",
        "Os quatro discos estão traduzidos: o jogo pode ser jogado do início ao fim em português.",
        "O vídeo da versão de Saturn (Shenmue Collection) não tem falas nem textos, só música, e ficou como no original.",
        "Os créditos finais da equipe original ficaram em inglês, como em todas as versões oficiais.",
        "Os nomes dos golpes ficaram em inglês, como no Shenmue 1 (ex.: Swallow Flip, Tornado Kick, Iron Palm).",
        "Nomes de gangues e de alguns estabelecimentos ficaram como no original (ex.: Heavens, Yellow Head, Lucky Hit, Swing).",
        "As vozes continuam em inglês; a tradução está nas legendas e textos.",
        "A tela \"Produced by or under license from SEGA\" é do console e fica em inglês em todas as versões oficiais."
      ],
      discos: [
        // patcher online: só a versão mais recente de cada disco (blocos gerados a partir do resumo.json do mog_gerar_patch.py)
        {
          nome: "Disco 1", versao: "1.3",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/shenmue2_v1.3/Shenmue2_Disc_1_PTBR_1.3.dcp",
          espelho: "https://drive.google.com/drive/folders/1cNDF2RjwknRwlbvE7M6GSZu3wusQVDIY?usp=share_link",
          patcher: {
            pasta: "Shenmue II PT-BR - Disco 1",
            gdi: "6\n1 0 4 2352 track01.bin 0\n2 480 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n4 101909 0 2352 track04.raw 0\n5 102509 0 2352 track05.raw 0\n6 103350 4 2352 track06.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 776160, md5: "2da6c577d816aead233010104c98b165", patch: "patches/shenmue2/disco1-v1.3/track01.xdelta", tamanhoFinal: 776160 },
              { nome: "track02.raw", tamanho: 13994400 },
              { nome: "track03.bin", tamanho: 133407792, patch: "patches/shenmue2/disco1-v1.3/track03.xdelta", tamanhoFinal: 133497168 },
              { nome: "track04.raw", tamanho: 1411200 },
              { nome: "track05.raw", tamanho: 1625232 },
              { nome: "track06.bin", tamanho: 1048610976, patch: ["patches/shenmue2/disco1-v1.3/track06.xdelta.parte1", "patches/shenmue2/disco1-v1.3/track06.xdelta.parte2", "patches/shenmue2/disco1-v1.3/track06.xdelta.parte3"], tamanhoFinal: 1048521600 }
            ]
          }
        },
        {
          nome: "Disco 2", versao: "1.3",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/shenmue2_v1.3/Shenmue2_Disc_2_PTBR_1.3.dcp",
          espelho: "https://drive.google.com/drive/folders/1cNDF2RjwknRwlbvE7M6GSZu3wusQVDIY?usp=share_link",
          patcher: {
            pasta: "Shenmue II PT-BR - Disco 2",
            gdi: "3\n1 0 4 2352 track01.bin 0\n2 973 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 1935696, md5: "0bdb3e13031566c10c70ca80a145803f", patch: "patches/shenmue2/disco2-v1.3/track01.xdelta", tamanhoFinal: 1935696 },
              { nome: "track02.raw", tamanho: 13994400 },
              { nome: "track03.bin", tamanho: 1185760800, patch: ["patches/shenmue2/disco2-v1.3/track03.xdelta.parte1", "patches/shenmue2/disco2-v1.3/track03.xdelta.parte2", "patches/shenmue2/disco2-v1.3/track03.xdelta.parte3"], tamanhoFinal: 1185760800 }
            ]
          }
        },
        {
          nome: "Disco 3", versao: "1.3",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/shenmue2_v1.3/Shenmue2_Disc_3_PTBR_1.3.dcp",
          espelho: "https://drive.google.com/drive/folders/1cNDF2RjwknRwlbvE7M6GSZu3wusQVDIY?usp=share_link",
          patcher: {
            pasta: "Shenmue II PT-BR - Disco 3",
            gdi: "3\n1 0 4 2352 track01.bin 0\n2 729 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 1361808, md5: "ec299e05308187aeccf5a6a17928cae1", patch: "patches/shenmue2/disco3-v1.3/track01.xdelta", tamanhoFinal: 1361808 },
              { nome: "track02.raw", tamanho: 13994400 },
              { nome: "track03.bin", tamanho: 1185760800, patch: ["patches/shenmue2/disco3-v1.3/track03.xdelta.parte1", "patches/shenmue2/disco3-v1.3/track03.xdelta.parte2", "patches/shenmue2/disco3-v1.3/track03.xdelta.parte3"], tamanhoFinal: 1185760800 }
            ]
          }
        },
        {
          nome: "Disco 4", versao: "1.3",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/shenmue2_v1.3/Shenmue2_Disc_4_PTBR_1.3.dcp",
          espelho: "https://drive.google.com/drive/folders/1cNDF2RjwknRwlbvE7M6GSZu3wusQVDIY?usp=share_link",
          patcher: {
            pasta: "Shenmue II PT-BR - Disco 4",
            gdi: "3\n1 0 4 2352 track01.bin 0\n2 11820 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 27447840, md5: "c432f0992fdfffa8cddebd3193d60c7a", patch: "patches/shenmue2/disco4-v1.3/track01.xdelta", tamanhoFinal: 27447840 },
              { nome: "track02.raw", tamanho: 13994400 },
              { nome: "track03.bin", tamanho: 1185760800, patch: ["patches/shenmue2/disco4-v1.3/track03.xdelta.parte1", "patches/shenmue2/disco4-v1.3/track03.xdelta.parte2", "patches/shenmue2/disco4-v1.3/track03.xdelta.parte3", "patches/shenmue2/disco4-v1.3/track03.xdelta.parte4", "patches/shenmue2/disco4-v1.3/track03.xdelta.parte5", "patches/shenmue2/disco4-v1.3/track03.xdelta.parte6", "patches/shenmue2/disco4-v1.3/track03.xdelta.parte7", "patches/shenmue2/disco4-v1.3/track03.xdelta.parte8", "patches/shenmue2/disco4-v1.3/track03.xdelta.parte9", "patches/shenmue2/disco4-v1.3/track03.xdelta.parte10"], tamanhoFinal: 1185760800 }
            ]
          }
        }
      ],
      prints: [
        { antes: "assets/jogos/shenmue2/shenmue2-01-en.jpg", depois: "assets/jogos/shenmue2/shenmue2-01-pt.jpg", mini: "assets/jogos/shenmue2/shenmue2-01-mini.jpg", legenda: "Tela de título" },
        { antes: "assets/jogos/shenmue2/shenmue2-02-en.jpg", depois: "assets/jogos/shenmue2/shenmue2-02-pt.jpg", mini: "assets/jogos/shenmue2/shenmue2-02-mini.jpg", legenda: "Menu inicial" },
        { antes: "assets/jogos/shenmue2/shenmue2-03-en.jpg", depois: "assets/jogos/shenmue2/shenmue2-03-pt.jpg", mini: "assets/jogos/shenmue2/shenmue2-03-mini.jpg", legenda: "Caderno do Ryo" },
        { antes: "assets/jogos/shenmue2/shenmue2-04-en.jpg", depois: "assets/jogos/shenmue2/shenmue2-04-pt.jpg", mini: "assets/jogos/shenmue2/shenmue2-04-mini.jpg", legenda: "Perguntas do Ryo" },
        { antes: "assets/jogos/shenmue2/shenmue2-05-en.jpg", depois: "assets/jogos/shenmue2/shenmue2-05-pt.jpg", mini: "assets/jogos/shenmue2/shenmue2-05-mini.jpg", legenda: "Menu rápido" },
        { antes: "assets/jogos/shenmue2/shenmue2-06-en.png", depois: "assets/jogos/shenmue2/shenmue2-06-pt.png", mini: "assets/jogos/shenmue2/shenmue2-06-mini.jpg", legenda: "Logo no VMU com o selo PT-BR", vmu: true },
        { antes: "assets/jogos/shenmue2/shenmue2-07-en.png", depois: "assets/jogos/shenmue2/shenmue2-07-pt.png", mini: "assets/jogos/shenmue2/shenmue2-07-mini.jpg", legenda: "Tela de salvamento no VMU", vmu: true }
      ],
      changelog: [
        { versao: "1.3", data: "01/11/2026", notas: [
          "Disco 4 traduzido por completo (Guilin e a Vila Bailu, até o final): todas as legendas das cutscenes, todas as conversas com a Shenhua pelo caminho e todas as falas de moradores e viajantes",
          "Filme Resumo (resumo do Shenmue 1, exclusivo do Disco 4): legendas completas em português, aplicadas direto no vídeo. O botão do menu passou a ser \"B: VOLTAR\"",
          "Shenmue Collection (exclusivo do Disco 4): menus, títulos, botões, nomes dos minigames e lutadores e todas as descrições traduzidos",
          "Créditos finais: os da equipe original continuam em inglês, como nas versões oficiais, e o crédito da tradução aparece numa tela separada, logo antes de \"Directed & Produced By\"",
          "Capa do Disco 4 para o GDEMU",
          "Número da versão atualizado nas telas de título e de opções dos quatro discos",
          "Com o Disco 4, a tradução do Shenmue II está completa"
        ] },
        { versao: "1.2", data: "31/10/2026", notas: [
          "Disco 3 traduzido por completo (Kowloon): todas as legendas das cutscenes e todas as conversas com moradores, comerciantes e NPCs",
          "Prédios e bairros de Kowloon traduzidos no mesmo padrão dos discos anteriores (ex.: Prédio Cabeça Amarela, Prédio Filho da Lua, Prédio Bela Vista, Bairro das Barracas, Bairro do Dim Sum, Rua do Dragão)",
          "Lojas com o tipo do lugar traduzido + nome próprio (ex.: Pássaros Nine Birds, Restaurante Everyone's, Casa de Chá Nihao, Café Anna)",
          "Gangues com o nome original (Heavens, Yellow Head)",
          "Número da versão atualizado nas telas de título e de opções dos três discos"
        ] },
        { versao: "1.1", data: "29/10/2026", notas: [
          "Disco 2 traduzido por completo (Wan Chai e Aberdeen, até a partida para Kowloon): todas as legendas das cutscenes e todas as conversas com moradores, comerciantes e NPCs",
          "Disco 1: corrigido o travamento na tela de mapas (lista de bairros de Wan Chai), com os nomes ajustados ao limite do jogo",
          "Nomes de lugares padronizados: tipo do lugar traduzido + nome próprio (ex.: Casa de Penhores Mercado Verde, Café Moon, Shopping Dourado, Bairro Carmain do Sul). O bar Swing ficou com o nome original",
          "Menu rápido: \"Local de Ontem\" e \"Carmain do Sul\"",
          "Lishao Tao passa a ser tratada como \"a Mestra\" depois que o Ryo descobre quem ela é",
          "Nomes dos golpes sempre em inglês (ex.: Iron Palm)",
          "Caderno do Ryo: anotações sobre artes marciais corrigidas",
          "Opções de diálogo com a Fangmei corrigidas (\"Você Consegue\", \"Esforce-se\")",
          "Telas de carregamento e placas de nomes de bairros revisadas",
          "Número da versão atualizado nas telas de título e de opções"
        ] },
        { versao: "1.0", data: "", notas: ["Primeira versão pública do Disco 1."] }
      ]
    }
    ,{
      id: "pso2",
      pagina: "pso2.html",
      titulo: "Phantasy Star Online Ver.2",
      plataforma: "Dreamcast",
      ano: 2001,
      tradutor: "MatrixHK",
      capa: "assets/jogos/pso2/pso2-capa.jpg",
      resumo: "Ragol em português: missões offline, falas da Pioneer 2, itens, Word Select e menus traduzidos, e o jogo funcionando de verdade em widescreen.",
      chamada: "",   // texto curto opcional para o card da página inicial
      base: { regiao: "USA (NTSC-U)", versao: "v1.004", formato: "GDI ou CUE/BIN (Redump), original e sem modificações", hash: "" },
      itch: "",
      ferramenta: { nome: "Universal Dreamcast Patcher", url: "https://github.com/DerekPascarella/UniversalDreamcastPatcher" },
      guia: { nome: "guia de patches do ConsoleMods", url: "https://consolemods.org/wiki/Dreamcast:Applying_ROM_Patches" },
      compativel: "Dreamcast com GDEMU, MODE ou USB-GDROM, e emuladores como Flycast e Redream.",
      jornada: {
        titulo: "O caminho até aqui",
        intro: "Em 8 dias, da primeira análise do disco ao teste final no Dreamcast, Ragol aprendeu a falar português. Cada missão, cada fala da Pioneer 2, cada aviso da Rico e cada item da sua bolsa agora estão no nosso idioma. E a aventura ainda ganhou a tela inteira: o jogo passou a funcionar de verdade em widescreen.",
        numeros: [
          ["39 mil", "palavras traduzidas"],
          ["6 mil", "textos entre falas, menus, itens e mensagens"],
          ["21", "missões offline traduzidas do início ao fim"],
          ["1.120", "frases do Word Select"],
          ["540", "itens com nome e descrição em português"],
          ["5", "cenários com todas as falas: Pioneer 2, Floresta, Caverna, Minas e Ruínas"],
          ["60", "imagens recriadas: menus, títulos, botões, telas e o vídeo de abertura"],
          ["90", "arquivos do jogo alterados"],
          ["16:9", "widescreen de ponta a ponta: efeitos, telas de título e menus"],
          ["8", "dias, da análise do disco à versão 1.0"]
        ],
        nota: "",
        texto: [
          "Feito por fã, para fãs. Boa caçada, Hunter!"
        ]
      },
      // seção "widescreen" da página: galeria 16:9 e códigos
      widescreen: {
        codigo: ["02548E84 43D20000", "020925A4 3FA66666"],
        prints: [
          { antes: "assets/jogos/pso2/pso2-ws-01-en.jpg", depois: "assets/jogos/pso2/pso2-ws-01-pt.jpg", mini: "assets/jogos/pso2/pso2-ws-01-mini.jpg", legenda: "Tela de título: a arte ocupa a tela inteira" },
          { antes: "assets/jogos/pso2/pso2-ws-02-en.jpg", depois: "assets/jogos/pso2/pso2-ws-02-pt.jpg", mini: "assets/jogos/pso2/pso2-ws-02-mini.jpg", legenda: "Menus: fundo e faixa de título de ponta a ponta" },
          { antes: "assets/jogos/pso2/pso2-ws-03-en.jpg", depois: "assets/jogos/pso2/pso2-ws-03-pt.jpg", mini: "assets/jogos/pso2/pso2-ws-03-mini.jpg", legenda: "Cenas: faixas de cinema na largura toda" }
        ]
      },
      traduzido: {
        "GD-ROM": [
          "Interface completa: menu principal (Bolsa, Personalizar, Técnicas, Chat, Opções), status do personagem, opções, mensagens do sistema, salvar/carregar e VMU",
          "Criação e seleção de personagem: telas, títulos, botões e descrições",
          "Itens: nomes genéricos e todas as descrições de armas, proteções, unidades, mags, ferramentas e itens especiais",
          "Técnicas e suas descrições",
          "Pioneer 2: falas de todos os moradores e funcionários, Diretor, Hunter's Guild, lojas, Tekker, Depósito e Centro Médico",
          "Todas as missões offline do Hunter's Guild: lista, resumos, descrições, diálogos e mensagens durante as missões",
          "Floresta, Caverna, Minas e Ruínas: mensagens da Rico, cápsulas, avisos e falas dos personagens pelo caminho",
          "Word Select (chat por frases prontas)",
          "Modo Batalha e Desafio: mensagens e resultados",
          "Telas de conexão, títulos das janelas online e o navegador do jogo (Dream Passport), com o gerenciador de arquivos do VMU e o utilitário de banda larga",
          "Telas com texto desenhado: títulos, legendas dos botões, ajuste de TV e textos dos menus",
          "Créditos finais com o crédito da tradução",
          "Logo do PSO no VMU com o selo PT-BR, acentuação completa e capa do disco para o GDEMU"
        ]
      },
      observacoes: [
        "Aplique sempre sobre a imagem ORIGINAL. Aplicar sobre uma imagem já modificada pode dar erro ou travar o jogo.",
        "A tradução ocupa o lugar do inglês: no menu de idioma do jogo, a opção que era \"English\" agora aparece como \"Português\".",
        "Funciona nos servidores privados de PSO para Dreamcast, com o mesmo número de série e a mesma chave de acesso que você já usa.",
        "Online, textos enviados pelo servidor aparecem no idioma do servidor: nomes e descrições das missões para download, avisos e menus próprios de cada servidor.",
        "No chat, as mensagens digitadas aparecem como foram escritas. O Word Select mostra as frases no idioma de quem recebe.",
        "Ficaram em inglês, como nomes próprios do jogo: classes (HUmar, FOnewearl, RAcast etc.), nomes de armas e itens especiais, técnicas (Foie, Resta, Ryuker etc.), inimigos, Section IDs, Hunter's Guild, Guild Card e Black Paper.",
        "As vozes e os efeitos sonoros não foram alterados.",
        "A tela \"Produced by or under license from SEGA\" é do console e fica em inglês em todas as versões oficiais.",
        "A Ver.1 do Phantasy Star Online terá a sua própria tradução."
      ],
      discos: [
        // patcher online: só a versão mais recente (bloco gerado a partir do resumo.json do mog_gerar_patch.py)
        {
          nome: "GD-ROM", versao: "1.0",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/pso2_v1.0/PSO_Ver2_PTBR_1.0.dcp",
          espelho: "",
          patcher: {
            pasta: "Phantasy Star Online Ver.2 PT-BR",
            gdi: "3\n1 0 4 2352 track01.bin 0\n2 6795 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 15629040, md5: "2bdcdccf7d129c2a3e9ef005b4044eca", patch: "patches/pso2/disco1-v1.0/track01.xdelta", tamanhoFinal: 15629040 },
              { nome: "track02.raw", tamanho: 1237152 },
              { nome: "track03.bin", tamanho: 1185760800, patch: ["patches/pso2/disco1-v1.0/track03.xdelta.parte1", "patches/pso2/disco1-v1.0/track03.xdelta.parte2", "patches/pso2/disco1-v1.0/track03.xdelta.parte3", "patches/pso2/disco1-v1.0/track03.xdelta.parte4", "patches/pso2/disco1-v1.0/track03.xdelta.parte5"], tamanhoFinal: 1185760800 }
            ]
          }
        }
      ],
      prints: [
        { antes: "assets/jogos/pso2/pso2-01-en.jpg", depois: "assets/jogos/pso2/pso2-01-pt.jpg", mini: "assets/jogos/pso2/pso2-01-mini.jpg", legenda: "Tela de título" },
        { antes: "assets/jogos/pso2/pso2-02-en.jpg", depois: "assets/jogos/pso2/pso2-02-pt.jpg", mini: "assets/jogos/pso2/pso2-02-mini.jpg", legenda: "Opções: Português no lugar do inglês" },
        { antes: "assets/jogos/pso2/pso2-03-en.jpg", depois: "assets/jogos/pso2/pso2-03-pt.jpg", mini: "assets/jogos/pso2/pso2-03-mini.jpg", legenda: "Diretor Tyrell" },
        { antes: "assets/jogos/pso2/pso2-04-en.jpg", depois: "assets/jogos/pso2/pso2-04-pt.jpg", mini: "assets/jogos/pso2/pso2-04-mini.jpg", legenda: "Menu principal e status" },
        { antes: "assets/jogos/pso2/pso2-05-en.jpg", depois: "assets/jogos/pso2/pso2-05-pt.jpg", mini: "assets/jogos/pso2/pso2-05-mini.jpg", legenda: "Moradores da Pioneer 2" },
        { antes: "assets/jogos/pso2/pso2-06-en.jpg", depois: "assets/jogos/pso2/pso2-06-pt.jpg", mini: "assets/jogos/pso2/pso2-06-mini.jpg", legenda: "Missões do Hunter's Guild" },
        { antes: "assets/jogos/pso2/pso2-07-en.jpg", depois: "assets/jogos/pso2/pso2-07-pt.jpg", mini: "assets/jogos/pso2/pso2-07-mini.jpg", legenda: "Mensagens na Floresta" }
      ],
      changelog: [
        { versao: "1.0", data: "05/11/2026", notas: [
          "Primeira versão: interface, itens, técnicas, Pioneer 2, as 21 missões offline, Floresta, Caverna, Minas e Ruínas, Word Select, Modo Batalha e Desafio, telas de conexão e Dream Passport",
          "Suporte a widescreen (16:9): escurecimento das conversas, faixas de cinema, tela de título, logos, fundo dos menus e faixas de título ocupam a tela inteira. Em 4:3, o jogo continua igual ao original",
          "Logo no VMU com o selo PT-BR, capa do GDEMU e crédito da tradução nos créditos finais"
        ] }
      ]
    },
    {
      id: "grandia2",
      pagina: "grandia2.html",
      titulo: "Grandia II",
      plataforma: "Dreamcast",
      ano: 2000,
      tradutor: "MatrixHK",
      capa: "assets/jogos/grandia2/grandia2-capa.jpg",
      destaque: false,   // aparece em destaque na página inicial (só um jogo por vez)
      dublado: true,     // tem dublagem em PT-BR (aparece no destaque e nos cards)
      resumo: "Traduzido e dublado: a primeira tradução da Matrix Old Games com vozes em português, agora também em versão legendada com as vozes originais. Toda a história, menus, itens e batalhas em PT-BR, e o jogo em widescreen.",
      chamada: "",   // texto curto opcional para o card da página inicial
      base: { regiao: "USA (NTSC-U)", versao: "v1.001", formato: "GDI ou CUE/BIN (Redump), original e sem modificações", hash: "" },
      itch: "",
      ferramenta: { nome: "Universal Dreamcast Patcher", url: "https://github.com/DerekPascarella/UniversalDreamcastPatcher" },
      guia: { nome: "guia de patches do ConsoleMods", url: "https://consolemods.org/wiki/Dreamcast:Applying_ROM_Patches" },
      compativel: "Dreamcast com GDEMU, MODE ou USB-GDROM, e emuladores como Flycast e Redream.",
      jornada: {
        titulo: "O caminho até aqui",
        intro: "Em 15 dias, da primeira análise do disco ao teste final no Dreamcast, Ryudo, Elena e Millenia aprenderam a falar português. E não só nas legendas: pela primeira vez numa tradução da Matrix Old Games, o jogo inteiro ganhou vozes no nosso idioma. Agora são duas versões: a dublada, com cada cena, grito de batalha e golpe especial em PT-BR, e a legendada, para quem prefere as vozes originais. As duas em widescreen.",
        numeros: [
          ["230 mil", "palavras traduzidas"],
          ["254", "cenários com todas as falas, de Carbo ao Espaço Negro"],
          ["900+", "falas dubladas, com 27 vozes diferentes"],
          ["6", "vídeos em CG dublados e, na versão legendada, com legendas em português"],
          ["85", "gritos de golpes especiais dublados"],
          ["517", "itens, golpes, magias e habilidades com nome e descrição em português"],
          ["212", "inimigos e ataques traduzidos"],
          ["30+", "imagens recriadas: título, mapa-múndi, minigames, batalha, créditos e a tela final"],
          ["7.700", "imagens revisadas, uma a uma, em busca de texto"],
          ["288", "arquivos do jogo alterados"],
          ["2", "versões: dublada (1.1D) e legendada (1.1L)"],
          ["16:9", "widescreen: logos, título, transições e telas pretas de ponta a ponta"],
          ["15", "dias, da análise do disco à primeira versão"]
        ],
        nota: "",
        texto: [
          "Feito por fã, para fãs. Boa jornada, Geohound!"
        ]
      },
      // seção "widescreen" da página: galeria 16:9 (sem código: no Flycast basta ativar a opção Widescreen)
      widescreen: {
        prints: [
          { antes: "assets/jogos/grandia2/grandia2-ws-01-en.jpg", depois: "assets/jogos/grandia2/grandia2-ws-01-pt.jpg", mini: "assets/jogos/grandia2/grandia2-ws-01-mini.jpg", legenda: "Logo da Game Arts em tela cheia" },
          { antes: "assets/jogos/grandia2/grandia2-ws-02-en.jpg", depois: "assets/jogos/grandia2/grandia2-ws-02-pt.jpg", mini: "assets/jogos/grandia2/grandia2-ws-02-mini.jpg", legenda: "Tela de título de ponta a ponta" },
          { antes: "assets/jogos/grandia2/grandia2-ws-03-en.jpg", depois: "assets/jogos/grandia2/grandia2-ws-03-pt.jpg", mini: "assets/jogos/grandia2/grandia2-ws-03-mini.jpg", legenda: "Transições cobrem a tela inteira" },
          { antes: "assets/jogos/grandia2/grandia2-ws-04-en.jpg", depois: "assets/jogos/grandia2/grandia2-ws-04-pt.jpg", mini: "assets/jogos/grandia2/grandia2-ws-04-mini.jpg", legenda: "Telas escuras sem faixas laterais" }
        ]
      },
      traduzido: {
        "GD-ROM": [
          "Todas as falas da história, NPCs, lojas, placas e nomes de lugares",
          "Tela de título, menus de campo, status, equipamentos, táticas, opções, salvar/carregar e mensagens do VMU",
          "Itens, equipamentos, golpes, magias, habilidades e suas descrições",
          "Batalha: comandos, barra de IP (ESPERA / AÇÃO), resultados, tutorial e nomes dos inimigos e dos ataques",
          "Imagens com texto: mapa-múndi, minigames (nozes e queda de braço), \"Um... ano depois\", \"Fim\", \"Carregando...\" e créditos da abertura",
          "Dublagem: todas as cenas faladas da história, falas de batalha, vitória e fuga, gritos dos golpes especiais e os vídeos em CG com fala",
          "Acentuação completa, capa do disco para o GDEMU e tela do VMU com o selo PT-BR"
        ]
      },
      observacoes: [
        "Duas versões: a 1.1D (dublada, recomendada) tem vozes e textos em português; a 1.1L (legendada) tem os textos em português e as vozes originais em inglês, com os vídeos em CG legendados. A versão aparece no canto da tela de título.",
        "Aplique sempre sobre a imagem ORIGINAL. Aplicar sobre uma imagem já modificada (inclusive com a outra versão deste patch) pode dar erro ou travar o jogo.",
        "Nomes próprios ficaram em inglês, como no original (Ryudo, Elena, Millenia, Granas, Valmar, Geohound, Granacliffs, Skyway...). Lugares, itens, golpes e magias foram traduzidos.",
        "Algumas siglas de status ficaram em inglês (HP, MP, SP, ATK, DEF, MOV...), assim como o COM da barra de IP.",
        "Na versão dublada, a canção da Elena, os rosnados de monstros, os sons sem idioma e o vídeo CG04 (só gritos) mantêm o áudio original.",
        "Os créditos finais do jogo ficam em inglês.",
        "Widescreen: no Flycast, ative a opção Widescreen do emulador. No Dreamcast, o jogo continua em 4:3 normalmente. Numa cena do começo do jogo, o céu pintado de fundo é uma imagem 4:3, e em 16:9 as laterais repetem a própria pintura.",
        "A tela \"Produced by or under license from SEGA\" é do console e fica em inglês em todas as versões oficiais.",
        "As vozes em português foram criadas para este projeto."
      ],
      discos: [
        // patcher online: só a versão mais recente. Com "variantes", o patcher deixa escolher (D = dublada, padrão; L = legendada).
        // "download" e "patcher" do próprio disco apontam para a versão padrão (dublada).
        {
          nome: "GD-ROM", versao: "1.1",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/grandia2_v1.1/GRANDIA2_PTBR_1.1D.dcp",
          espelho: "",
          patcher: {
            pasta: "Grandia II PT-BR (Dublado)",
            gdi: "5\n1 0 4 2352 track01.bin 0\n2 756 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n4 50043 0 2352 track04.raw 0\n5 50644 4 2352 track05.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 1425312, md5: "cf71233b825358b1a7f4037aee98987c", patch: "patches/grandia2/disco1-v1.1D/track01.xdelta", tamanhoFinal: 1425312 },
              { nome: "track02.raw", tamanho: 1237152 },
              { nome: "track03.bin", tamanho: 11456592, patch: "patches/grandia2/disco1-v1.1D/track03.xdelta", tamanhoFinal: 11508336 },
              { nome: "track04.raw", tamanho: 1060752 },
              { nome: "track05.bin", tamanho: 1172537856, patch: ["patches/grandia2/disco1-v1.1D/track05.xdelta.parte1", "patches/grandia2/disco1-v1.1D/track05.xdelta.parte2", "patches/grandia2/disco1-v1.1D/track05.xdelta.parte3", "patches/grandia2/disco1-v1.1D/track05.xdelta.parte4", "patches/grandia2/disco1-v1.1D/track05.xdelta.parte5", "patches/grandia2/disco1-v1.1D/track05.xdelta.parte6"], tamanhoFinal: 1172486112 }
            ]
          },
          variantes: [
            {
              id: "D", rotulo: "Dublada", descricao: "vozes e legendas em português", versao: "1.1D",
              download: "https://github.com/MatrixOldGames/traducoes/releases/download/grandia2_v1.1/GRANDIA2_PTBR_1.1D.dcp",
              patcher: {
                pasta: "Grandia II PT-BR (Dublado)",
                gdi: "5\n1 0 4 2352 track01.bin 0\n2 756 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n4 50043 0 2352 track04.raw 0\n5 50644 4 2352 track05.bin 0\n",
                faixas: [
                  { nome: "track01.bin", tamanho: 1425312, md5: "cf71233b825358b1a7f4037aee98987c", patch: "patches/grandia2/disco1-v1.1D/track01.xdelta", tamanhoFinal: 1425312 },
                  { nome: "track02.raw", tamanho: 1237152 },
                  { nome: "track03.bin", tamanho: 11456592, patch: "patches/grandia2/disco1-v1.1D/track03.xdelta", tamanhoFinal: 11508336 },
                  { nome: "track04.raw", tamanho: 1060752 },
                  { nome: "track05.bin", tamanho: 1172537856, patch: ["patches/grandia2/disco1-v1.1D/track05.xdelta.parte1", "patches/grandia2/disco1-v1.1D/track05.xdelta.parte2", "patches/grandia2/disco1-v1.1D/track05.xdelta.parte3", "patches/grandia2/disco1-v1.1D/track05.xdelta.parte4", "patches/grandia2/disco1-v1.1D/track05.xdelta.parte5", "patches/grandia2/disco1-v1.1D/track05.xdelta.parte6"], tamanhoFinal: 1172486112 }
                ]
              }
            },
            {
              id: "L", rotulo: "Legendada", descricao: "textos em português, vozes originais em inglês", versao: "1.1L",
              download: "https://github.com/MatrixOldGames/traducoes/releases/download/grandia2_v1.1/GRANDIA2_PTBR_1.1L.dcp",
              patcher: {
                pasta: "Grandia II PT-BR (Legendado)",
                gdi: "5\n1 0 4 2352 track01.bin 0\n2 756 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n4 50043 0 2352 track04.raw 0\n5 50644 4 2352 track05.bin 0\n",
                faixas: [
                  { nome: "track01.bin", tamanho: 1425312, md5: "cf71233b825358b1a7f4037aee98987c", patch: "patches/grandia2/disco1-v1.1L/track01.xdelta", tamanhoFinal: 1425312 },
                  { nome: "track02.raw", tamanho: 1237152 },
                  { nome: "track03.bin", tamanho: 11456592, patch: "patches/grandia2/disco1-v1.1L/track03.xdelta", tamanhoFinal: 11508336 },
                  { nome: "track04.raw", tamanho: 1060752 },
                  { nome: "track05.bin", tamanho: 1172537856, patch: ["patches/grandia2/disco1-v1.1L/track05.xdelta.parte1", "patches/grandia2/disco1-v1.1L/track05.xdelta.parte2", "patches/grandia2/disco1-v1.1L/track05.xdelta.parte3", "patches/grandia2/disco1-v1.1L/track05.xdelta.parte4", "patches/grandia2/disco1-v1.1L/track05.xdelta.parte5", "patches/grandia2/disco1-v1.1L/track05.xdelta.parte6", "patches/grandia2/disco1-v1.1L/track05.xdelta.parte7"], tamanhoFinal: 1172486112 }
                ]
              }
            }
          ]
        }
      ],
      prints: [
        { antes: "assets/jogos/grandia2/grandia2-01-en.jpg", depois: "assets/jogos/grandia2/grandia2-01-pt.jpg", mini: "assets/jogos/grandia2/grandia2-01-mini.jpg", legenda: "Tela de título" },
        { antes: "assets/jogos/grandia2/grandia2-02-en.jpg", depois: "assets/jogos/grandia2/grandia2-02-pt.jpg", mini: "assets/jogos/grandia2/grandia2-02-mini.jpg", legenda: "Ryudo, legendado e dublado" },
        { antes: "assets/jogos/grandia2/grandia2-03-en.jpg", depois: "assets/jogos/grandia2/grandia2-03-pt.jpg", mini: "assets/jogos/grandia2/grandia2-03-mini.jpg", legenda: "Diálogos da história" },
        { antes: "assets/jogos/grandia2/grandia2-04-en.jpg", depois: "assets/jogos/grandia2/grandia2-04-pt.jpg", mini: "assets/jogos/grandia2/grandia2-04-mini.jpg", legenda: "Itens e descrições" },
        { antes: "assets/jogos/grandia2/grandia2-05-en.jpg", depois: "assets/jogos/grandia2/grandia2-05-pt.jpg", mini: "assets/jogos/grandia2/grandia2-05-mini.jpg", legenda: "Opções" },
        { antes: "assets/jogos/grandia2/grandia2-06-en.jpg", depois: "assets/jogos/grandia2/grandia2-06-pt.jpg", mini: "assets/jogos/grandia2/grandia2-06-mini.jpg", legenda: "Status e equipamentos" },
        { antes: "assets/jogos/grandia2/grandia2-07-en.jpg", depois: "assets/jogos/grandia2/grandia2-07-pt.jpg", mini: "assets/jogos/grandia2/grandia2-07-mini.jpg", legenda: "Salvar no VMU" },
        { antes: "assets/jogos/grandia2/grandia2-08-en.jpg", depois: "assets/jogos/grandia2/grandia2-08-pt.jpg", mini: "assets/jogos/grandia2/grandia2-08-mini.jpg", legenda: "Resultado da batalha" }
      ],
      changelog: [
        { versao: "1.1D / 1.1L", data: "01/12/2026", notas: [
          "Nova versão legendada (1.1L): todo o texto em português com as vozes originais em inglês, e os 6 vídeos em CG com fala legendados em português",
          "A versão dublada passa a se chamar 1.1D. No site, o patcher deixa escolher entre as duas, com a dublada marcada por padrão",
          "Correção na dublada: a fala \"É bom ter trabalho, né?\", no começo do jogo, agora é dita pelo Ryudo (antes saía com a voz do Skye)",
          "A versão (Ver. 1.1D ou Ver. 1.1L) aparece no canto da tela de título"
        ] },
        { versao: "1.0", data: "20/11/2026", notas: [
          "Primeira versão: todas as falas da história, NPCs, lojas, placas, menus, itens, golpes, magias, habilidades e batalha em português",
          "Dublagem completa em PT-BR: cenas da história, falas e gritos de batalha e os vídeos em CG com fala, com 27 vozes",
          "Imagens com texto recriadas: título, mapa-múndi, minigames, batalha, créditos da abertura e a tela final",
          "Widescreen (16:9): logos, tela de título, transições e telas pretas preenchem a tela toda",
          "Capa do GDEMU e tela do VMU com o selo PT-BR"
        ] }
      ]
    },
    {
      id: "skies",
      pagina: "skies.html",
      titulo: "Skies of Arcadia",
      plataforma: "Dreamcast",
      ano: 2000,
      tradutor: "MatrixHK",
      capa: "assets/jogos/skies/skies-capa.jpg",
      destaque: true,    // aparece em destaque na página inicial (só um jogo por vez)
      dublado: true,     // tem dublagem em PT-BR (aparece no destaque e nos cards)
      resumo: "Traduzido e dublado nos dois discos: toda a história até o epílogo, menus, itens, magias, descobertas e batalhas em PT-BR, com vozes em português e widescreen. Também em versão legendada, com as vozes originais.",
      chamada: "",
      base: { regiao: "USA (NTSC-U)", versao: "v1.002", formato: "GDI ou CUE/BIN (Redump), original e sem modificações", hash: "" },
      itch: "",
      ferramenta: { nome: "Universal Dreamcast Patcher", url: "https://github.com/DerekPascarella/UniversalDreamcastPatcher" },
      guia: { nome: "guia de patches do ConsoleMods", url: "https://consolemods.org/wiki/Dreamcast:Applying_ROM_Patches" },
      compativel: "Dreamcast com GDEMU, MODE ou USB-GDROM (inclusive TV de tubo via SCART), e emuladores como Flycast e Redream.",
      jornada: {
        titulo: "O caminho até aqui",
        intro: "Em 18 dias, da primeira análise do disco ao último teste no Dreamcast, os céus de Arcadia aprenderam a falar português, do primeiro ataque ao navio de Alfonso até a última página do epílogo. Cada fala da história, cada item do baú, cada descoberta do diário, cada placa de navio inimigo e até os créditos finais agora estão no nosso idioma. E os piratas ganharam voz: Vyse, Aika, Fina e toda a tripulação falam português nas batalhas, nos golpes especiais e nas cenas da história, nos dois discos.",
        numeros: [
          ["175 mil", "palavras traduzidas"],
          ["15 mil", "falas da história, em 239 mapas"],
          ["2 mil", "textos de menus, itens, magias, navios e descobertas"],
          ["192", "falas dubladas em português"],
          ["34", "personagens com voz em português"],
          ["988", "sons do jogo trocados pela versão dublada"],
          ["33", "páginas ilustradas do epílogo refeitas em português"],
          ["973", "arquivos do jogo alterados nos dois discos"],
          ["16:9", "widescreen: efeitos, título e menus de ponta a ponta"],
          ["18", "dias, da análise do disco à versão 1.1"]
        ],
        nota: "Duas versões para escolher: 1.1D, dublada em português, e 1.1L, legendada com as vozes originais.",
        texto: [
          "Novidades da versão 1.1: o Disco 2 completo, traduzido e dublado, com créditos finais e epílogo. A bússola agora aponta Oeste e Leste. E, no Disco 1, nova voz do Ilchymis, o \"Não!\" do Alfonso com a voz certa e a sincronia ajustada em falas de chefes.",
          "Feito por fã, para fãs. Que os ventos de Arcadia estejam a seu favor!"
        ]
      },
      // seção "widescreen" da página: galeria 16:9 (as capturas chegam depois)
      widescreen: { prints: [] },
      traduzido: {
        "Discos 1 e 2": [
          "História completa dos dois discos: todas as falas das cenas, dos personagens, moradores, lojas, guildas e tavernas",
          "Menus: itens, magias, golpes especiais, equipamento, diário, tripulação, navio, opções, salvar/carregar e VMU",
          "Itens: nomes e descrições de armas, armaduras, acessórios, itens, itens-chave e peças de navio",
          "Magias, golpes especiais e suas descrições",
          "Descobertas: nomes, descrições e dicas",
          "Mensagens de batalha e de batalha naval, títulos do Vyse e nomes dos lugares",
          "Telas com texto desenhado: título, aviso de saúde, texto da abertura, comandos de batalha, status, \"SUBIU NÍVEL!\", \"FIM DE JOGO\", regiões do mapa-múndi, bússola (com O e L), nomes dos inimigos, plaquinhas dos navios inimigos e cartões de apresentação dos almirantes e dos navios",
          "Créditos finais e as 33 páginas ilustradas do epílogo (Disco 2)",
          "Área online do jogo (Internet Viewer)",
          "Dublagem (versão 1.1D): vozes de batalha do grupo, golpes especiais e golpe em grupo, batalhas de navio, falas das cenas da história e os chefes",
          "VMU com o selo PT-BR no ícone e na tela do controle, acentuação completa e capa dos dois discos para o GDEMU"
        ]
      },
      observacoes: [
        "Duas versões: a 1.1D (dublada, recomendada) tem vozes e textos em português; a 1.1L (legendada) tem os textos em português e as vozes originais em inglês. O número da versão aparece na tela de título.",
        "Cada disco tem o seu patch. Aplique sempre sobre a imagem ORIGINAL do disco correspondente. Aplicar sobre uma imagem já modificada (inclusive a v1.0 traduzida) pode dar erro ou travar o jogo.",
        "Use a mesma versão nos dois discos (1.1D com 1.1D, ou 1.1L com 1.1L).",
        "Correções para o console: com cabo RGB/SCART, o jogo passa a usar o sinal de TV (15 kHz), que funciona em TV de tubo. No GDEMU, foi corrigido o travamento na abertura que acontecia em algumas versões (o jogo agora lê o disco como se fosse um leitor de 8x). Agradecimento a Nah Aziz (Naziel), criador da correção original que usamos como base.",
        "Widescreen: no Flycast, ative \"Widescreen\" e \"Widescreen Game Cheats\" (ou use um código de widescreen). Em 4:3, o jogo continua igual ao original.",
        "Ficaram como no original, por serem nomes próprios do jogo: personagens, navios, Blue Rogues, Valua, Nasr, Cupil, Pinta's Quest, nomes de criaturas, magias (Pyri, Sacri, Crystali etc.) e as siglas HP, MP, SP e Lv.",
        "As anotações nas ilustrações das Descobertas estão na escrita inventada do jogo e não foram traduzidas.",
        "As vozes em português foram geradas com inteligência artificial (ElevenLabs) e ajustadas uma a uma para o tempo, o volume e o tom das originais. Músicas e efeitos sonoros continuam os originais."
      ],
      discos: [
        // Com "variantes", o patcher deixa escolher (D = dublada, padrão; L = legendada). "download" e "patcher" do disco = versão padrão.
        {
          nome: "Disco 1", versao: "1.1",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/skiesofarcadia_v1.1/Skies_of_Arcadia_Disco1_PTBR_1.1D.dcp",
          espelho: "",
          patcher: {
            pasta: "Skies of Arcadia PT-BR - Disco 1 (Dublado)",
            gdi: "3\n1 0 4 2352 track01.bin 0\n2 775 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 1470000, md5: "6ef7222110ff35b663b22388d5f3e466", patch: "patches/skies/disco1-v1.1D/track01.xdelta", tamanhoFinal: 1470000 },
              { nome: "track02.raw", tamanho: 3455088 },
              { nome: "track03.bin", tamanho: 1185760800, patch: ["patches/skies/disco1-v1.1D/track03.xdelta.parte1", "patches/skies/disco1-v1.1D/track03.xdelta.parte2", "patches/skies/disco1-v1.1D/track03.xdelta.parte3", "patches/skies/disco1-v1.1D/track03.xdelta.parte4"], tamanhoFinal: 1185760800 }
            ]
          },
          variantes: [
            {
              id: "D", rotulo: "Dublada", descricao: "vozes e legendas em português", versao: "1.1D",
              download: "https://github.com/MatrixOldGames/traducoes/releases/download/skiesofarcadia_v1.1/Skies_of_Arcadia_Disco1_PTBR_1.1D.dcp",
              patcher: {
                pasta: "Skies of Arcadia PT-BR - Disco 1 (Dublado)",
                gdi: "3\n1 0 4 2352 track01.bin 0\n2 775 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n",
                faixas: [
                  { nome: "track01.bin", tamanho: 1470000, md5: "6ef7222110ff35b663b22388d5f3e466", patch: "patches/skies/disco1-v1.1D/track01.xdelta", tamanhoFinal: 1470000 },
                  { nome: "track02.raw", tamanho: 3455088 },
                  { nome: "track03.bin", tamanho: 1185760800, patch: ["patches/skies/disco1-v1.1D/track03.xdelta.parte1", "patches/skies/disco1-v1.1D/track03.xdelta.parte2", "patches/skies/disco1-v1.1D/track03.xdelta.parte3", "patches/skies/disco1-v1.1D/track03.xdelta.parte4"], tamanhoFinal: 1185760800 }
                ]
              }
            },
            {
              id: "L", rotulo: "Legendada", descricao: "textos em português, vozes originais em inglês", versao: "1.1L",
              download: "https://github.com/MatrixOldGames/traducoes/releases/download/skiesofarcadia_v1.1/Skies_of_Arcadia_Disco1_PTBR_1.1L.dcp",
              patcher: {
                pasta: "Skies of Arcadia PT-BR - Disco 1 (Legendado)",
                gdi: "3\n1 0 4 2352 track01.bin 0\n2 775 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n",
                faixas: [
                  { nome: "track01.bin", tamanho: 1470000, md5: "6ef7222110ff35b663b22388d5f3e466", patch: "patches/skies/disco1-v1.1L/track01.xdelta", tamanhoFinal: 1470000 },
                  { nome: "track02.raw", tamanho: 3455088 },
                  { nome: "track03.bin", tamanho: 1185760800, patch: ["patches/skies/disco1-v1.1L/track03.xdelta.parte1", "patches/skies/disco1-v1.1L/track03.xdelta.parte2", "patches/skies/disco1-v1.1L/track03.xdelta.parte3"], tamanhoFinal: 1185760800 }
                ]
              }
            }
          ]
        },
        {
          nome: "Disco 2", versao: "1.1",
          etapas: { menus: "ok", dialogos: "ok", testes: "ok" },
          download: "https://github.com/MatrixOldGames/traducoes/releases/download/skiesofarcadia_v1.1/Skies_of_Arcadia_Disco2_PTBR_1.1D.dcp",
          espelho: "",
          patcher: {
            pasta: "Skies of Arcadia PT-BR - Disco 2 (Dublado)",
            gdi: "3\n1 0 4 2352 track01.bin 0\n2 775 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n",
            faixas: [
              { nome: "track01.bin", tamanho: 1470000, md5: "498908908e72be92248564ba55e606a8", patch: "patches/skies/disco2-v1.1D/track01.xdelta", tamanhoFinal: 1470000 },
              { nome: "track02.raw", tamanho: 3455088 },
              { nome: "track03.bin", tamanho: 1185760800, patch: ["patches/skies/disco2-v1.1D/track03.xdelta.parte1", "patches/skies/disco2-v1.1D/track03.xdelta.parte2", "patches/skies/disco2-v1.1D/track03.xdelta.parte3", "patches/skies/disco2-v1.1D/track03.xdelta.parte4"], tamanhoFinal: 1185760800 }
            ]
          },
          variantes: [
            {
              id: "D", rotulo: "Dublada", descricao: "vozes e legendas em português", versao: "1.1D",
              download: "https://github.com/MatrixOldGames/traducoes/releases/download/skiesofarcadia_v1.1/Skies_of_Arcadia_Disco2_PTBR_1.1D.dcp",
              patcher: {
                pasta: "Skies of Arcadia PT-BR - Disco 2 (Dublado)",
                gdi: "3\n1 0 4 2352 track01.bin 0\n2 775 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n",
                faixas: [
                  { nome: "track01.bin", tamanho: 1470000, md5: "498908908e72be92248564ba55e606a8", patch: "patches/skies/disco2-v1.1D/track01.xdelta", tamanhoFinal: 1470000 },
                  { nome: "track02.raw", tamanho: 3455088 },
                  { nome: "track03.bin", tamanho: 1185760800, patch: ["patches/skies/disco2-v1.1D/track03.xdelta.parte1", "patches/skies/disco2-v1.1D/track03.xdelta.parte2", "patches/skies/disco2-v1.1D/track03.xdelta.parte3", "patches/skies/disco2-v1.1D/track03.xdelta.parte4"], tamanhoFinal: 1185760800 }
                ]
              }
            },
            {
              id: "L", rotulo: "Legendada", descricao: "textos em português, vozes originais em inglês", versao: "1.1L",
              download: "https://github.com/MatrixOldGames/traducoes/releases/download/skiesofarcadia_v1.1/Skies_of_Arcadia_Disco2_PTBR_1.1L.dcp",
              patcher: {
                pasta: "Skies of Arcadia PT-BR - Disco 2 (Legendado)",
                gdi: "3\n1 0 4 2352 track01.bin 0\n2 775 0 2352 track02.raw 0\n3 45000 4 2352 track03.bin 0\n",
                faixas: [
                  { nome: "track01.bin", tamanho: 1470000, md5: "498908908e72be92248564ba55e606a8", patch: "patches/skies/disco2-v1.1L/track01.xdelta", tamanhoFinal: 1470000 },
                  { nome: "track02.raw", tamanho: 3455088 },
                  { nome: "track03.bin", tamanho: 1185760800, patch: ["patches/skies/disco2-v1.1L/track03.xdelta.parte1", "patches/skies/disco2-v1.1L/track03.xdelta.parte2", "patches/skies/disco2-v1.1L/track03.xdelta.parte3"], tamanhoFinal: 1185760800 }
                ]
              }
            }
          ]
        }
      ],
      prints: [],
      changelog: [
        { versao: "1.1D / 1.1L", data: "04/12/2026", notas: [
          "Disco 2 traduzido e dublado: toda a história até o final, os créditos finais e o epílogo ilustrado",
          "Bússola com Oeste e Leste: \"O\" e \"L\" no lugar de \"W\" e \"E\", nos dois discos",
          "Disco 1 (dublada): nova voz do Ilchymis, \"Não!\" do Alfonso refeito com a voz certa e sincronia corrigida em 9 falas de chefes",
          "Agora são 192 falas dubladas e 34 personagens com voz em português"
        ] },
        { versao: "1.0D / 1.0L", data: "04/12/2026", notas: [
          "Disco 1 completo: história, menus, itens, magias, golpes especiais, descobertas, batalhas, telas com texto desenhado e a área online",
          "Duas versões: 1.0D, dublada em português (166 falas, 32 personagens), e 1.0L, legendada com as vozes originais",
          "Widescreen (16:9): escurecimentos, clarões, transições, explosões, fundo do título, texto da abertura, tela de resultado, menu do acampamento e tela de salvar ocupam a tela inteira",
          "Correções para o console: sinal de TV (15 kHz) para cabo RGB/SCART e leitura a 8x para evitar o travamento na abertura em algumas versões do GDEMU",
          "VMU com o selo PT-BR e capa do Disco 1 para o GDEMU"
        ] }
      ]
    }
  ]
};

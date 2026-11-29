/* =========================================================
   Tutoriais de Redstone no Minecraft - script.js
   1) Dados   2) Layout comum   3) Renderização   4) Interações
   ========================================================= */
'use strict';

/* ---------- 1) DADOS ---------- */
const PAGES = [
  { id: 'index', file: 'index.html', label: 'Introdução' },
  { id: 'basico', file: 'basico.html', label: 'Básico' },
  { id: 'intermediario', file: 'intermediario.html', label: 'Intermediário' },
  { id: 'avancado', file: 'avancado.html', label: 'Avançado' },
  { id: 'entretenimento', file: 'entretenimento.html', label: 'Entretenimento' },
];

const INTROS = {
  basico: 'Mecanismos simples que facilitam a sobrevivência no início do jogo.',
  intermediario: 'Automação, transporte e organização para um mundo em crescimento.',
  avancado: 'Farms de alto rendimento e sistemas de grande escala. Exigem bom domínio de Redstone.',
  entretenimento: 'Redstone também é diversão: luzes, música, jogos e segredos!',
};

/* Legenda dos diagramas (vista de cima, esquemática, fora de escala) */
const LEGEND = {
  R: ['Pó de redstone', '#d21a0a'], P: ['Pistão', '#b08850'], S: ['Pistão grudento', '#6fa54a'],
  H: ['Funil', '#6b6b6b'], C: ['Baú', '#8b5a2b'], L: ['Lâmpada', '#ffd54f'], T: ['Tocha', '#ff6b5a'],
  O: ['Observador', '#8a8a8a'], W: ['Água', '#4aa3ff'], D: ['Dispensador', '#9a9a9a'], B: ['Botão/alavanca', '#e6e6e6'],
  F: ['Planta/cultivo', '#5aa02c'], N: ['Bloco musical', '#7b4a2b'], M: ['Magma', '#d9581c'],
  A: ['Areia das almas', '#5b4636'], Z: ['Trilho', '#c0a060'], K: ['Comparador', '#b0b0b0'],
  X: ['Bloco sólido', '#555'], V: ['Vidro', '#a8e6f0'], G: ['Lava/zona de dano', '#ff8c00'], E: ['Mob/aldeão', '#c77dff'],
};

const T = {};

T.basico = [
{ title: 'Farm de alimentos semiautomática', diff: 'Fácil', ed: 'Java e Bedrock',
  desc: 'Uma farm de trigo, cenoura ou batata onde a água quebra tudo de uma vez e os funis recolhem a colheita. Um aldeão fazendeiro pode ser incluído para replantar.',
  mat: [['Terra arada (enxada)', '~60'], ['Água (baldes)', '2'], ['Funis', '4'], ['Baús', '1 a 2'], ['Dispensador', '1'], ['Botão', '1'], ['Pó de redstone', '~4'], ['Sementes/cenouras/batatas', '~60']],
  steps: ['Forme um retângulo de 9×9 e crie fileiras de terra arada com um canal de 1 bloco de largura entre elas, sem água ainda.', 'Plante tudo e aguarde amadurecer (use farinha de ossos para acelerar).', 'Na borda onde a água vai escoar, coloque uma linha de funis que leve até um baú.', 'No lado oposto, instale um dispensador com balde de água, apontado para o campo, ligado a um botão com pó de redstone.', 'Quando a colheita amadurecer, aperte o botão: a água escorre, quebra as plantas e carrega os itens aos funis. Recolha o balde (ou use um segundo dispensador) para parar o fluxo.', 'Opcional: coloque um aldeão fazendeiro e um composter; ele replanta o que sobrar.'],
  how: 'A água derruba plantas (blocos não sólidos) e empurra os itens soltos. O funil atrai itens que caem sobre ele e os coloca no baú.',
  map: ['FFFFFFFFF', 'WWWWWWWWW', 'FFFFFFFFF', 'HHHHHHHHH', '..C......', 'BR.D.....'] },
{ title: 'Porta automática 2×2 com pistões', diff: 'Médio', ed: 'Java e Bedrock (teste a temporização na Bedrock)',
  desc: 'Uma porta 2×2 de pistões grudentos que abre quando você pisa na placa de pressão e fecha depois.',
  mat: [['Pistões grudentos', '4'], ['Blocos da porta', '4'], ['Placas de pressão', '2'], ['Pó de redstone', '~10'], ['Repetidores', '2']],
  steps: ['Faça um vão 2×2 na parede.', 'Cada lado da porta recebe 2 pistões grudentos voltados para dentro, com os 2 blocos de porta na frente.', 'Cave um tubo para o pó de redstone que alimenta os pistões, atrás da parede.', 'Coloque uma placa de pressão de cada lado da porta e ligue-as ao fio.', 'Use repetidores para dar atraso e garantir que os dois lados abram juntos.', 'Disfarce o fio com blocos e teste em ambos os lados.'],
  how: 'A placa liga o fio; o pistão grudento puxa os blocos para o lado e o vão se abre. Quando você sai da placa, o sinal cai e o pistão empurra os blocos de volta.',
  map: ['SXXXXS', 'RRRRRR', 'B....B', '.K..K.'] },
{ title: 'Iluminação automática', diff: 'Fácil', ed: 'Java e Bedrock',
  desc: 'Luzes que acendem ao anoitecer e apagam de dia, usando o sensor de luz solar invertido.',
  mat: [['Sensor de luz solar', '1'], ['Lâmpadas de redstone', '4 a 10'], ['Pó de redstone', '~10'], ['Quartzo/pedra', 'conforme preciso']],
  steps: ['Posicione o sensor de luz solar ao ar livre, sem teto sobre ele.', 'Clique nele com o botão direito para invertê-lo (ele passa a emitir sinal à noite).', 'Ligue o sensor com um fio de pó até as lâmpadas.', 'Distribua as lâmpadas pelo local; elas acendem e apagam sozinhas.'],
  how: 'O sensor emite um sinal proporcional à luz do sol. Invertido, ele fornece o sinal contrário, e a lâmpada acende com a escuridão.',
  map: ['..B.....', 'RRRRRRRR', 'L.L.L.L.'] },
{ title: 'Sistema de coleta com funis', diff: 'Fácil', ed: 'Java e Bedrock',
  desc: 'Armazenamento automático de itens em baús: tudo o que cair na linha de funis vai direto para um baú.',
  mat: [['Funis', '5'], ['Baús', '2'], ['Blocos sólidos (guia)', '~10']],
  steps: ['Coloque um baú e, ao lado, um funil apontando para ele (agache ao colocar).', 'Estenda uma linha de funis em direção ao baú; cada um aponta para o próximo.', 'Cerque a linha com blocos para guiar os itens.', 'Faça seus mobs/plantações caírem sobre os funis.'],
  how: 'O funil pega itens soltos acima dele e envia ao contêiner para o qual aponta, 1 item por 4 ticks (2,5 itens/s).',
  map: ['HHHHHH', '.....C'] },
{ title: 'Porta secreta simples', diff: 'Médio', ed: 'Java e Bedrock',
  desc: 'Entrada 1×2 escondida atrás de uma parede de blocos, aberta por um botão camuflado.',
  mat: [['Pistões grudentos', '2'], ['Blocos iguais à parede', '2'], ['Pó de redstone', '~6'], ['Botão', '1']],
  steps: ['Escolha a parede e cave um vão 1×2.', 'Coloque os pistões grudentos abaixo/acima do vão, voltados para os blocos da porta.', 'Passe o pó atrás da parede até um local discreto, como o fundo de uma estante.', 'Instale um botão em uma posição pouco óbvia.', 'Feche tudo com os blocos da parede.'],
  how: 'Ao apertar o botão, os pistões grudentos puxam os blocos e abrem a passagem; o pulso curto é suficiente para recolher.',
  map: ['XXPXX', 'XXXXX', 'XXSXX', 'R....', 'B....'] },
{ title: 'Elevador de bolhas', diff: 'Fácil', ed: 'Java e Bedrock',
  desc: 'Coluna de água com areia das almas no fundo, que sobe jogadores e itens; o magma faz descer.',
  mat: [['Areia das almas', '1'], ['Baldes de água', '1 a 2'], ['Placas/Placas de sinalização', '2'], ['Magma (para descer)', '1']],
  steps: ['Cave um poço 1×1 com a altura desejada.', 'No fundo, coloque areia das almas.', 'Encha o poço com água de cima para baixo.', 'Coloque uma placa/degrau no topo para sair sem se afogar.', 'Para descer, use um segundo poço com magma no fundo.'],
  how: 'A areia das almas cria uma coluna de bolhas que empurra criaturas e itens para cima. O magma cria uma coluna que puxa para baixo.',
  map: ['.W.', '.W.', '.W.', '.A.'] },
];

T.intermediario = [
{ title: 'Farm de ferro', diff: 'Difícil', ed: 'Java (a Bedrock usa design diferente)',
  desc: 'Gera golens de ferro em grande quantidade usando aldeões, e mata cada golem para coletar o ferro.',
  mat: [['Aldeões', '3 ou mais'], ['Camas', '3'], ['Bancadas/blocos de trabalho', '3'], ['Zumbi ou pistões de empurrar', '1'], ['Lava ou ferramenta de dano', '1 a 2'], ['Funis', '2'], ['Baú', '1'], ['Blocos sólidos', '~150']],
  steps: ['Construa uma plataforma ampla (ao menos 9×9) para o spawn e uma sala onde os aldeões ficam presos.', 'Dê a cada aldeão uma cama e um bloco de trabalho próprios para que sejam reconhecidos como moradores da vila.', 'Coloque um zumbi em uma cela com vidro para assustá-los (ou use um design sem zumbi).', 'Faça um canal com água levando os golens até um ponto de dano (lava) e depois a um funil.', 'Conecte o funil a um baú; o ferro cai no funil quando o golem morre.'],
  how: 'Golens de ferro surgem perto de aldeões que se sentem em perigo. O ferro cai sempre que o golem morre. Na Bedrock, a regra de spawn é diferente e o design precisa ser adaptado.',
  map: ['XXXXXXXXX', 'XEEE...GX', 'X.....WWX', 'XXXXXXHHX', '......C..'] },
{ title: 'Sistema ferroviário', diff: 'Médio', ed: 'Java e Bedrock (velocidades levemente diferentes)',
  desc: 'Linhas de transporte com trilhos energizados, detectores e ativadores.',
  mat: [['Trilhos comuns', 'conforme o trecho'], ['Trilhos energizados', '1 a cada ~38 blocos'], ['Tochas de redstone/blocos de redstone', 'por trilho'], ['Trilho detector', '2'], ['Trilho ativador', '1'], ['Carrinhos de minas', '1 a 2']],
  steps: ['Trace a rota e nivele o terreno; túneis protegem de mobs.', 'Posicione trilhos comuns e, a cada ~38 blocos, um trilho energizado alimentado por bloco de redstone ou tocha.', 'Nas estações, use um trilho energizado com botão ou alavanca para partir.', 'Coloque um detector para acionar portas ou sinais.', 'Use um trilho ativador para soltar passageiros.'],
  how: 'O trilho energizado dá impulso ao carrinho; o detector emite sinal quando passa um carrinho; o ativador afeta o que está dentro dele.',
  map: ['Z.Z.Z.Z.Z.Z', 'RR....R.....', 'B.......K...'] },
{ title: 'Armazenamento automático', diff: 'Médio', ed: 'Java e Bedrock',
  desc: 'Um classificador de um tipo de item: apenas o item escolhido segue para o baú.',
  mat: [['Funis', '5'], ['Comparador', '1'], ['Tochas de redstone', '1'], ['Baús', '2'], ['Item de filtro', '1 + itens "preenchedores"']],
  steps: ['Coloque uma linha de funis ligada ao baú de destino.', 'No funil de filtro, coloque o item a classificar no primeiro espaço e itens preenchedores nos demais (ex.: 41 do item no slot 1 e 1 em cada outro slot, conforme o design).', 'Instale um comparador lendo o funil e uma tocha para travá-lo quando o item bate.', 'Teste com itens de teste misturados.'],
  how: 'O comparador mede o preenchimento do funil. Quando o item correto preenche, o sinal passa e libera o fluxo para o baú; outros itens passam direto.',
  map: ['HHHHH', 'RKRR.', '..C..'] },
{ title: 'Farm automática de cana-de-açúcar', diff: 'Médio', ed: 'Java e Bedrock',
  desc: 'Cana que se quebra sozinha quando cresce, graças a observadores e pistões.',
  mat: [['Observadores', '8'], ['Pistões', '8'], ['Funis', '10'], ['Baús', '1'], ['Cana-de-açúcar', '8'], ['Blocos sólidos/areia', '~16'], ['Água', '2 baldes']],
  steps: ['Plante cana em areia ou terra, ao lado de água, em fileira.', 'Posicione um observador olhando para cada cana, com um pistão alinhado acima.', 'Ligue a saída do observador ao pistão com pó de redstone, de modo que o pistão bata na altura do segundo bloco da cana.', 'Abaixo, coloque funis que recolhem o drop.', 'Ligue os funis a um baú.'],
  how: 'Quando a cana cresce, o observador detecta a mudança e emite um pulso. O pistão quebra o bloco superior, deixando o inferior crescer de novo.',
  map: ['OOOOOOOO', 'FFFFFFFF', 'PPPPPPPP', 'HHHHHHHH', '.......C'] },
{ title: 'Farm de bambu', diff: 'Médio', ed: 'Java (na Bedrock o observador pode não detectar o crescimento)',
  desc: 'Bambu quebrado automaticamente na altura ideal.',
  mat: [['Bambu', '8 a 16'], ['Observadores', '4'], ['Pistões', '4'], ['Funis', '6'], ['Baú', '1'], ['Blocos sólidos', '~20']],
  steps: ['Plante o bambu em fileira sobre terra, areia ou musgo.', 'Coloque os observadores olhando para cima, na altura do bloco que deve ser cortado.', 'Posicione pistões ao lado para empurrar e quebrar a parte superior.', 'Coloque funis abaixo e um baú no final.'],
  how: 'O observador percebe o crescimento do bambu acima dele; o pistão corta o excesso. O bambu quebrado cai nos funis.',
  map: ['OOOO', 'FFFF', 'PPPP', 'HHHH', '...C'] },
{ title: 'Sistema de classificação de itens', diff: 'Difícil', ed: 'Java e Bedrock',
  desc: 'Classificador multi-itens: cada tipo de item vai para seu próprio baú.',
  mat: [['Funis', '~16'], ['Comparadores', '8'], ['Tochas', '8'], ['Baús', '8'], ['Pó de redstone', '~30'], ['Itens de filtro', '8 tipos']],
  steps: ['Faça uma entrada central (funil duplo) que alimenta uma linha de módulos.', 'Cada módulo é um classificador simples (veja o tutorial anterior) com um item de filtro.', 'Coloque um baú de overflow no final para o que não for classificado.', 'Etiquete os baús com placas.'],
  how: 'A linha de funis passa os itens por módulos. Cada filtro retém apenas o seu item e deixa o resto seguir adiante.',
  map: ['HHHHHHHH', 'KRKRKRKR', 'C.C.C.C.'] },
];

T.avancado = [
{ title: 'Farm de mobs', diff: 'Difícil', ed: 'Java e Bedrock (regras de spawn diferem)',
  desc: 'Sala escura de spawn que gera monstros, os conduz por canais de água até uma câmara de morte com coleta automática de drops e experiência.',
  mat: [['Blocos sólidos', '~800'], ['Alçapões/botões (para spawn)', '~100'], ['Funis', '~20'], ['Baús', '4 a 6'], ['Baldes de água', '6'], ['Pistões/lava', 'conforme câmara']],
  steps: ['Escolha um local longe de outras escuridões a 24 a 128 blocos do ponto AFK.', 'Construa plataformas de spawn com altura de 2 blocos, com água como canais de condução.', 'Direcione os mobs para uma queda e uma câmara onde sofrem dano.', 'Recolha os drops por funis e a experiência por uma ferramenta de morte.', 'Fique AFK na distância ideal para o spawn.'],
  how: 'Mobs surgem em locais escuros dentro do raio de spawn. A água os empurra, o dano de queda os enfraquece e o drop vai aos funis. Na Bedrock, as distâncias de spawn mudam.',
  map: ['XXXXXXXXXX', 'X..E.E..WX', 'X.WWWWWW.X', 'XXXXXGXXXX', '....HHH...', '....C.....'] },
{ title: 'Gerador de monstros otimizado (spawner)', diff: 'Difícil', ed: 'Java e Bedrock',
  desc: 'Utiliza um spawner encontrado (masmorra) para gerar mobs e processá-los com eficiência.',
  mat: [['Tochas (iluminação)', 'muitas'], ['Água', '4 baldes'], ['Funis', '6'], ['Baú', '2'], ['Lava ou ferramenta de dano', '1'], ['Blocos sólidos', '~200']],
  steps: ['Encontre um spawner (masmorra, mina abandonada) e ilumine a sala para evitar mobs extras.', 'Cerque o spawner com o espaço de spawn (3×3 + 2 de altura).', 'Faça pisos com água para levar os mobs a um buraco.', 'Abaixo, crie a câmara de queda e dano, e o funil.', 'Fique perto (a ~16 blocos) para ativar o spawner.'],
  how: 'O spawner gera mobs quando você está próximo (~16 blocos). O fluxo da água direciona todos ao mesmo ponto; os funis coletam os drops.',
  map: ['XXXXXXXXX', 'XWWEWWWXX', 'XXXXWXXXX', 'XXXXGXXXX', '....HH...', '....C.....'] },
{ title: 'Farm de ouro no Nether', diff: 'Difícil', ed: 'Java e Bedrock (taxas diferentes)',
  desc: 'Zombie piglins aparecem em portais do Nether feitos no Overworld e são mortos automaticamente.',
  mat: [['Obsidiana', '~20'], ['Blocos sólidos', '~300'], ['Funis', '8'], ['Baús', '3'], ['Água', '4 baldes'], ['Lava/dano', '1']],
  steps: ['Construa um portal do Nether no Overworld, no alto de uma torre ou em local amplo.', 'Faça um piso embaixo do portal para os zombie piglins surgirem.', 'Use canais de água para levá-los a uma queda e uma câmara de morte.', 'Colete o ouro e a experiência nos funis e baús.'],
  how: 'Portais do Nether no Overworld geram zombie piglins. Eles derrubam ouro e pepitas, e a água os leva a um ponto de dano.',
  map: ['XXXXXXXXXX', 'X.EEE.WWXX', 'XXXXXXWXXX', '....G.....', '...HHH....', '...C......'] },
{ title: 'Farm de Enderman no End', diff: 'Difícil', ed: 'Java (a Bedrock tem regras de spawn diferentes)',
  desc: 'Endermen são atraídos por plataformas altas e coletados para obter pérolas do End e XP.',
  mat: [['Blocos sólidos', '~500'], ['Água', '4 baldes'], ['Funis', '6'], ['Baús', '2'], ['Abóbora esculpida', '1'], ['Ferramenta de dano', '1']],
  steps: ['Vá para as ilhas externas do End e construa a plataforma de spawn alta.', 'Use um teto baixo (2 blocos de altura) para os endermen surgirem.', 'Faça um buraco de queda com água em volta.', 'Na base, coloque uma câmara de morte com funis.', 'Use uma abóbora esculpida na cabeça para evitar ataques ao olhar.'],
  how: 'Endermen surgem no End em blocos sólidos. A queda e a ferramenta os matam, e pérolas e XP vão para os funis e o jogador.',
  map: ['XXXXXXXX', 'X.E.E.WX', 'XXXXXXWX', '....HH..', '....C...'] },
{ title: 'Sistemas avançados de transporte', diff: 'Difícil', ed: 'Java e Bedrock',
  desc: 'Elevadores de itens, rotas de gelo e canais de água para mover itens e jogadores.',
  mat: [['Areia das almas', '8'], ['Água', '4'], ['Gelo azul', 'conforme a rota'], ['Barcos', '1'], ['Funis', '6'], ['Blocos sólidos', '~100']],
  steps: ['Monte o elevador de itens com colunas de bolhas: alterne água e blocos para fazê-las subir.', 'Use gelo azul para estradas (barco sobre gelo é o meio mais rápido).', 'Feche os trechos para evitar mobs.', 'Conecte a saída a um sistema de funis.'],
  how: 'A coluna de bolhas empurra itens para cima. O barco no gelo azul alcança grandes velocidades. O funil conecta ao armazenamento.',
  map: ['.W.W.W.', '.W.W.W.', '.A.A.A.', 'HHHHHHH'] },
{ title: 'Farm de recursos em outras dimensões', diff: 'Difícil', ed: 'Java e Bedrock',
  desc: 'Exemplos de automação: Nether (esqueletos-wither, blazes) e End (shulkers).',
  mat: [['Blocos sólidos', '~600'], ['Funis', '10'], ['Baús', '4'], ['Água/lava', 'conforme o design'], ['Poções/armaduras', 'proteção']],
  steps: ['Escolha o recurso: crânios de wither skeleton (fortaleza), bastões de blaze (spawner) ou shulkers.', 'Monte um spawn controlado com iluminação.', 'Conduza os mobs a uma câmara de dano.', 'Armazene os itens em baús.'],
  how: 'Cada dimensão tem mobs únicos. Os princípios (spawn, condução, morte, coleta) são os mesmos, mas as regras de spawn mudam.',
  map: ['XXXXXXXX', 'XE.E.E.X', 'XXXWWXXX', '...GG...', '..HHHH..'] },
{ title: 'Armazenamento em grande escala', diff: 'Difícil', ed: 'Java e Bedrock',
  desc: 'Classificação e armazenamento de milhares de itens em módulos.',
  mat: [['Funis', '~100'], ['Comparadores', '~50'], ['Baús/barris', '~100'], ['Shulker boxes', 'opcional'], ['Pó de redstone', '~200']],
  steps: ['Projete um módulo reutilizável para cada tipo de item.', 'Replique os módulos em linha ao longo de um corredor.', 'Use uma entrada única com divisor.', 'Adicione overflow e sinalização.'],
  how: 'Módulos repetidos filtram cada item por comparadores. Escalar é replicar o módulo. Evite lag ligando o menor número possível de funis ao mesmo tempo.',
  map: ['HHHHHHHHHH', 'KRKRKRKRKR', 'CCCCCCCCCC', 'CCCCCCCCCC'] },
];

T.entretenimento = [
{ title: 'Dance Floor', diff: 'Médio', ed: 'Java e Bedrock',
  desc: 'Pista com lâmpadas e blocos coloridos que alternam em ritmo, controlados por um relógio de redstone.',
  mat: [['Lâmpadas de redstone', '16'], ['Vidro colorido', '16'], ['Repetidores', '6'], ['Pó de redstone', '~40'], ['Blocos sólidos', '16']],
  steps: ['Faça o piso em xadrez com vidro colorido.', 'Embaixo de cada vidro, ponha uma lâmpada.', 'Monte um relógio de repetidores (laço) com atrasos diferentes.', 'Distribua dois ou três circuitos para alternar cores.', 'Adicione blocos musicais para o ritmo.'],
  how: 'O relógio liga e desliga os circuitos em sequência. Cada lâmpada acende a luz por baixo do vidro.',
  map: ['LVLVLVLV', 'VLVLVLVL', 'RRRRRRRR', 'KKKK....'] },
{ title: 'Painel de LED', diff: 'Difícil', ed: 'Java e Bedrock',
  desc: 'Painel com lâmpadas de redstone que exibem padrões e animações.',
  mat: [['Lâmpadas de redstone', '25'], ['Repetidores', '20'], ['Pó de redstone', '~60'], ['Pistões (opcional)', '5']],
  steps: ['Faça uma grade 5×5 de lâmpadas.', 'Ligue cada coluna a uma linha de controle com repetidores.', 'Use alavancas para cada linha (padrões manuais) ou um relógio com sequência.', 'Para animação, use pistões que movem blocos de redstone.'],
  how: 'Cada lâmpada é um pixel. Ao ligar combinações, você desenha padrões; mover blocos de redstone anima.',
  map: ['LLLLL', 'LLLLL', 'LLLLL', 'RRRRR', 'BBBBB'] },
{ title: 'Máquina de música', diff: 'Médio', ed: 'Java e Bedrock',
  desc: 'Melodias automáticas com blocos musicais, repetidores e um relógio.',
  mat: [['Blocos musicais', '8 a 16'], ['Repetidores', '8 a 16'], ['Pó de redstone', '~30'], ['Blocos de timbre', 'madeira, pedra, vidro...']],
  steps: ['Alinhe os blocos musicais em fila.', 'Coloque um repetidor entre cada par, ajustando o atraso.', 'Afine cada bloco clicando nele (cada clique sobe um semitom).', 'Troque o bloco abaixo para mudar o instrumento.', 'Use um botão para iniciar.'],
  how: 'Cada pulso toca uma nota; os repetidores definem o ritmo; o bloco debaixo muda o timbre.',
  map: ['NRNRNRNR', 'B.......'] },
{ title: 'Portas e passagens secretas', diff: 'Médio', ed: 'Java e Bedrock',
  desc: 'Passagens escondidas para construções: estantes que giram, paredes que abrem e piso falso.',
  mat: [['Pistões grudentos', '4 a 8'], ['Blocos de camuflagem', 'conforme'], ['Botões/alavancas escondidas', '2'], ['Pó de redstone', '~20']],
  steps: ['Escolha o local (estante, quadro, piso).', 'Monte pistões grudentos que movem os blocos.', 'Esconda o botão em um item de cenário.', 'Teste diversas vezes.'],
  how: 'Ao acionar o botão, os pistões grudentos recolhem os blocos do disfarce.',
  map: ['XXSXX', 'XXXXX', 'RRRRB'] },
{ title: 'Minigames', diff: 'Médio', ed: 'Java e Bedrock',
  desc: 'Jogos simples: jogo de reflexo, alvo com flechas e roleta de lâmpadas.',
  mat: [['Botões', '4'], ['Lâmpadas', '8'], ['Pistões', '2'], ['Bloco-alvo', '1'], ['Repetidores', '4']],
  steps: ['Escolha o jogo (alvo ou roleta).', 'Monte o alvo com bloco-alvo e uma lâmpada de resultado.', 'Para a roleta, use um relógio rápido e um botão que o trava.', 'Adicione uma pontuação com lâmpadas.'],
  how: 'O botão para o relógio no instante do clique; o bloco-alvo emite sinal conforme a mira.',
  map: ['LLLLLLLL', 'RRRRRRRR', 'KKKK.B..'] },
{ title: 'Decorações automatizadas', diff: 'Fácil', ed: 'Java e Bedrock',
  desc: 'Fontes de água, luzes dinâmicas e letreiros animados.',
  mat: [['Dispensadores', '2'], ['Relógio de redstone', '1'], ['Lâmpadas', '6'], ['Baldes de água', '2']],
  steps: ['Posicione o dispensador com balde de água.', 'Ligue-o a um relógio para fazer a água cair em intervalos.', 'Adicione lâmpadas conectadas ao mesmo relógio.', 'Esconda o circuito.'],
  how: 'O relógio liga e desliga o dispensador, criando um efeito de fonte pulsante.',
  map: ['..D..', '..W..', 'LLRLL'] },
{ title: 'Criações de redstoneiros', diff: 'Médio', ed: 'Depende do projeto',
  desc: 'A comunidade de Minecraft vai muito além: computadores com redstone, calculadoras, máquinas gigantes, jogos como Pong e Tetris.',
  mat: [['Tempo e paciência', '∞'], ['Pó de redstone', 'milhares'], ['Repetidores/comparadores', 'milhares']],
  steps: ['Procure vídeos de criadores de redstone no YouTube para se inspirar.', 'Estude os projetos que usam portas lógicas para construir somadores.', 'Experimente em um mundo criativo.', 'Compartilhe suas criações com a comunidade.'],
  how: 'Ao combinar portas lógicas (AND, OR, NOT), é possível construir memória e calculadoras, a base de computadores reais.',
  map: ['RKRKRKRK', 'RRRRRRRR', 'TTTTTTTT'] },
];

/* ---------- 2) LAYOUT COMUM ---------- */
function currentPageId() {
  return document.body.dataset.page || 'index';
}

function buildHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  const links = PAGES.map(p =>
    `<li><a href="${p.file}"${p.id === currentPageId() ? ' class="active" aria-current="page"' : ''}>${p.label}</a></li>`).join('');
  el.innerHTML = `<header class="site-header"><div class="header-inner">
    <a class="brand" href="index.html"><img src="assets/icons/redstone.svg" alt=""><span>Tutoriais de Redstone no Minecraft</span></a>
    <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false">☰</button>
    <nav class="nav" aria-label="Principal"><ul>${links}</ul></nav></div></header>`;
}

function buildFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.innerHTML = `<footer class="site-footer"><p>Projeto educativo, sem vínculo oficial com Mojang ou Microsoft.</p>
    <p>"Minecraft" é marca da Mojang Studios.</p></footer>
    <button id="top-btn" aria-label="Voltar ao topo">↑</button>`;
}

/* ---------- 3) RENDERIZAÇÃO ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* Gera um diagrama SVG a partir do mapa de letras */
function diagram(map) {
  const s = 26, cols = Math.max(...map.map(r => r.length)), rows = map.length;
  const used = new Set();
  let out = `<svg viewBox="0 0 ${cols * s} ${rows * s}" role="img" aria-label="Diagrama esquemático" width="${Math.min(cols * s, 320)}">`;
  map.forEach((row, y) => [...row].forEach((ch, x) => {
    if (!LEGEND[ch]) { out += `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}" fill="#2a2a2a" stroke="#1a1a1a"/>`; return; }
    used.add(ch);
    out += `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}" fill="${LEGEND[ch][1]}" stroke="#000" stroke-opacity=".5"/>` +
      `<text x="${x * s + s / 2}" y="${y * s + s / 1.5}" font-size="12" font-weight="700" text-anchor="middle" fill="#000" fill-opacity=".7">${ch}</text>`;
  }));
  out += '</svg>';
  const legend = [...used].map(c => `<span><i style="background:${LEGEND[c][1]}"></i>${c} = ${LEGEND[c][0]}</span>`).join('');
  return `<figure>${out}<div class="legend">${legend}</div><figcaption>Esquema simplificado (vista de cima, fora de escala)</figcaption></figure>`;
}

const diffClass = d => ({ 'Fácil': 'facil', 'Médio': 'medio', 'Difícil': 'dificil' }[d] || '');

function card(t, i) {
  const mats = t.mat.map(m => `<li><b>${esc(m[1])}</b> × ${esc(m[0])}</li>`).join('');
  const steps = t.steps.map(s => `<li>${esc(s)}</li>`).join('');
  return `<article class="card" id="t${i + 1}">
    <div class="card-head"><h2>${i + 1}. ${esc(t.title)}</h2>
      <div class="badges"><span class="badge ${diffClass(t.diff)}">${esc(t.diff)}</span><span class="badge">${esc(t.ed)}</span></div></div>
    <div class="card-body">${diagram(t.map)}
      <div><p class="desc">${esc(t.desc)}</p>
        <div class="collapsible"><button class="btn alt" aria-expanded="false">Materiais necessários</button><div class="content"><ul class="mat-list">${mats}</ul></div></div>
        <div class="collapsible"><button class="btn alt" aria-expanded="false">Passo a passo</button><div class="content"><ol>${steps}</ol></div></div>
        <p class="how"><strong>Como funciona:</strong> ${esc(t.how)}</p></div></div></article>`;
}

function renderTutorials() {
  const box = document.getElementById('tutorials');
  const id = currentPageId();
  if (!box || !T[id]) return;
  const intro = document.getElementById('page-intro');
  if (intro) intro.textContent = INTROS[id];
  box.innerHTML = `<div class="toolbar"><button class="btn" data-act="open">Expandir tudo</button><button class="btn alt" data-act="close">Recolher tudo</button></div>
    <div class="cards">${T[id].map(card).join('')}</div>`;
}

/* ---------- 4) INTERAÇÕES ---------- */
function setOpen(box, open) {
  box.classList.toggle('open', open);
  box.querySelector('button').setAttribute('aria-expanded', open);
}

function bindEvents() {
  document.addEventListener('click', e => {
    const toggle = e.target.closest('.menu-toggle');
    if (toggle) {
      const nav = document.querySelector('.nav');
      toggle.setAttribute('aria-expanded', nav.classList.toggle('open'));
      return;
    }
    const col = e.target.closest('.collapsible > button');
    if (col) { const b = col.parentElement; setOpen(b, !b.classList.contains('open')); return; }
    const act = e.target.closest('[data-act]');
    if (act) { document.querySelectorAll('.collapsible').forEach(b => setOpen(b, act.dataset.act === 'open')); return; }
    if (e.target.closest('#top-btn')) window.scrollTo({ top: 0, behavior: 'smooth' });
    const a = e.target.closest('a[href^="#"]');
    if (a) {
      const dest = document.querySelector(a.getAttribute('href'));
      if (dest) { e.preventDefault(); dest.scrollIntoView({ behavior: 'smooth' }); }
    }
  });
  const topBtn = document.getElementById('top-btn');
  window.addEventListener('scroll', () => topBtn && topBtn.classList.toggle('show', window.scrollY > 400), { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  buildHeader();
  buildFooter();
  renderTutorials();
  bindEvents();
});

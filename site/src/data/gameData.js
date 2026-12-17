export const classes = [
  {
    name: 'Guerreiro',
    badge: 'd10 • Combate',
    summary: 'Mestre de armas e armaduras, capaz de segurar a linha de frente e proteger seus aliados.',
    detail: 'Recebe técnicas de combate no nível 1 e pode escolher uma especialidade marcial nos níveis seguintes.',
    tags: ['Força', 'Resistência', 'Táticas'],
  },
  {
    name: 'Mago',
    badge: 'd6 • Arcano',
    summary: 'Estudioso das runas e das leis invisíveis que sustentam a realidade.',
    detail: 'Prepara magias em um grimório e pode recuperar parte de sua energia arcana após um descanso curto.',
    tags: ['Inteligência', 'Magia', 'Grimório'],
  },
  {
    name: 'Clérigo',
    badge: 'd8 • Divino',
    summary: 'Canaliza a vontade de uma divindade para curar, proteger e punir.',
    detail: 'Escolhe um domínio divino que concede magias e uma habilidade de canalização exclusiva.',
    tags: ['Sabedoria', 'Cura', 'Fé'],
  },
  {
    name: 'Ladino',
    badge: 'd8 • Perícia',
    summary: 'Especialista em sombras, disfarces e golpes precisos.',
    detail: 'Depende de posicionamento e aliados para criar oportunidades de ataque furtivo.',
    tags: ['Destreza', 'Furtividade', 'Precisão'],
  },
  {
    name: 'Bardo',
    badge: 'd8 • Inspiração',
    summary: 'Mistura música, conhecimento e magia para influenciar o curso da aventura.',
    detail: 'Sua inspiração bárdica permite que aliados somem um dado a testes importantes.',
    tags: ['Carisma', 'Suporte', 'Conhecimento'],
  },
  {
    name: 'Patrulheiro',
    badge: 'd10 • Exploração',
    summary: 'Caçador dos ermos que conhece trilhas, feras e os perigos das terras selvagens.',
    detail: 'Combina ataques à distância com rastreamento e afinidade com um tipo de terreno.',
    tags: ['Destreza', 'Sobrevivência', 'Feras'],
  },
]

export const species = [
  {
    name: 'Humanos',
    badge: 'Versáteis',
    summary: 'Ambiciosos e adaptáveis, os humanos ergueram os maiores reinos de Aethermoor.',
    detail: 'Recebem um bônus em dois atributos diferentes e uma perícia adicional.',
    tags: ['Adaptáveis', 'Reinos', 'Determinação'],
  },
  {
    name: 'Elfos do Crepúsculo',
    badge: 'Ancestrais',
    summary: 'Povo de sentidos aguçados que mantém antigos pactos com as florestas.',
    detail: 'Enxergam na penumbra, resistem a encantamentos e entram em transe em vez de dormir.',
    tags: ['Destreza', 'Arcano', 'Florestas'],
  },
  {
    name: 'Anões da Forja',
    badge: 'Resilientes',
    summary: 'Artífices e guerreiros das montanhas, orgulhosos de suas forjas e clãs.',
    detail: 'Possuem resistência a veneno e proficiência com ferramentas de artesão.',
    tags: ['Constituição', 'Forja', 'Clãs'],
  },
  {
    name: 'Halflings',
    badge: 'Sortudos',
    summary: 'Pequenos, curiosos e surpreendentemente difíceis de acertar em combate.',
    detail: 'Podem rerrolar um 1 natural em testes de atributo, ataque ou resistência.',
    tags: ['Sorte', 'Agilidade', 'Comunidade'],
  },
  {
    name: 'Draconatos',
    badge: 'Herança dracônica',
    summary: 'Descendentes de dragões que carregam escamas, orgulho e um sopro elemental.',
    detail: 'Escolhem uma ancestralidade dracônica e ganham resistência ao tipo de dano correspondente.',
    tags: ['Força', 'Dragões', 'Elementos'],
  },
  {
    name: 'Meio-orcs',
    badge: 'Incansáveis',
    summary: 'Nascidos entre dois mundos, transformam adversidade em força bruta.',
    detail: 'São difíceis de derrubar e podem permanecer de pé com 1 ponto de vida uma vez por descanso.',
    tags: ['Força', 'Resiliência', 'Fronteira'],
  },
]

export const paths = [
  {
    name: 'Sentinela do Portão',
    badge: 'Guerreiro',
    summary: 'Um defensor que transforma o próprio corpo em barreira contra as trevas.',
    detail: 'Ganha reações para interceptar ataques contra aliados próximos e reduzir o dano recebido.',
    tags: ['Proteção', 'Reação', 'Linha de frente'],
  },
  {
    name: 'Lâmina do Eclipse',
    badge: 'Ladino',
    summary: 'Assassino ritualista que troca parte de sua sombra por precisão sobrenatural.',
    detail: 'Pode marcar um alvo e converter escuridão em dano adicional por um curto período.',
    tags: ['Sombras', 'Precisão', 'Ritual'],
  },
  {
    name: 'Voz da Tempestade',
    badge: 'Bardo',
    summary: 'Suas canções chamam ventos, trovões e a coragem esquecida dos heróis.',
    detail: 'Inspirações podem causar dano trovejante ou empurrar criaturas em momentos decisivos.',
    tags: ['Som', 'Tempestade', 'Inspiração'],
  },
  {
    name: 'Guardião do Bosque Oco',
    badge: 'Patrulheiro',
    summary: 'Protetor de trilhas antigas que fala com raízes e caça aberrações.',
    detail: 'Recebe um companheiro espiritual e magias ligadas à vegetação e ao rastreamento.',
    tags: ['Natureza', 'Companheiro', 'Rastreamento'],
  },
  {
    name: 'Teurgo do Sol Partido',
    badge: 'Clérigo',
    summary: 'Portador de uma fé ferida, mas ainda capaz de incendiar as sombras.',
    detail: 'Canaliza luz radiante e pode trocar cura por dano contra mortos-vivos.',
    tags: ['Luz', 'Fé', 'Mortos-vivos'],
  },
  {
    name: 'Cartógrafo do Vazio',
    badge: 'Mago',
    summary: 'Estudioso de lugares impossíveis e das frestas entre os planos.',
    detail: 'Pode deslocar-se curtas distâncias e preparar magias de controle do espaço.',
    tags: ['Espaço', 'Arcano', 'Controle'],
  },
]

export const feats = [
  { name: 'Golpe Ponderado', badge: 'Combate', summary: 'Troca velocidade por impacto.', detail: 'Uma vez por turno, você pode sofrer -2 em acertos para causar +4 de dano.' },
  { name: 'Olhos de Corvo', badge: 'Exploração', summary: 'Nada escapa ao seu olhar atento.', detail: 'Ganha vantagem em testes de Percepção baseados em visão e ignora penalidades de penumbra.' },
  { name: 'Coração Sereno', badge: 'Social', summary: 'Sua calma é uma armadura contra o medo.', detail: 'Recebe vantagem contra efeitos de medo e pode ajudar um aliado a repetir a resistência.' },
  { name: 'Passo Fantasma', badge: 'Movimento', summary: 'Você se move como uma sombra entre obstáculos.', detail: 'Pode atravessar espaços apertados sem reduzir velocidade e deixa menos rastros.' },
  { name: 'Ferreiro de Batalha', badge: 'Artesanato', summary: 'Conserta armas mesmo sob o fogo inimigo.', detail: 'Durante um descanso curto, repara um item danificado ou cria uma arma improvisada confiável.' },
  { name: 'Favor do Destino', badge: 'Sorte', summary: 'O destino ainda tem planos para você.', detail: 'Uma vez por sessão, transforme um fracasso em sucesso parcial narrando uma coincidência favorável.' },
]

export const flaws = [
  { name: 'Código de Honra', badge: 'Social', summary: 'Você não abandona uma promessa, mesmo quando ela custa caro.', detail: 'Recuse ações desonrosas; o mestre pode conceder inspiração quando isso criar complicações.' },
  { name: 'Medo de Altura', badge: 'Psicológico', summary: 'Telhados, pontes e abismos fazem suas mãos tremerem.', detail: 'Sofre desvantagem em testes de equilíbrio ou escalada em grandes alturas.' },
  { name: 'Curiosidade Fatal', badge: 'Exploração', summary: 'Você precisa saber o que há atrás da porta proibida.', detail: 'O mestre pode atrair você para uma pista ou armadilha quando houver uma escolha arriscada.' },
  { name: 'Sede de Glória', badge: 'Combate', summary: 'A vitória importa mais do que a prudência.', detail: 'Você tende a aceitar desafios públicos e tem dificuldade de recuar de um duelo.' },
  { name: 'Laços de Sangue', badge: 'Narrativo', summary: 'Sua família sempre encontrará um jeito de pedir ajuda.', detail: 'Um parente ou rival aparece em momentos inconvenientes para criar dívidas e missões.' },
  { name: 'Marca Arcana', badge: 'Sobrenatural', summary: 'Uma runa antiga pulsa em sua pele e atrai espíritos.', detail: 'Criaturas mágicas percebem sua presença e às vezes confundem você com outra pessoa.' },
]

export const equipment = [
  { name: 'Espada Longa', badge: '15 po', summary: 'Arma marcial versátil, comum entre cavaleiros e mercenários.', detail: 'Dano 1d8 cortante; pode ser usada com duas mãos para 1d10.', tags: ['Arma', 'Marcial'] },
  { name: 'Cota de Malha', badge: '75 po', summary: 'Proteção confiável para quem espera receber golpes.', detail: 'CA 16; exige Força 13 e impõe desvantagem em Furtividade.', tags: ['Armadura', 'Pesada'] },
  { name: 'Arco Curto', badge: '25 po', summary: 'Leve, rápido e fácil de carregar em viagens longas.', detail: 'Dano 1d6 perfurante; alcance de 24/96 metros.', tags: ['Arma', 'Distância'] },
  { name: 'Escudo de Carvalho', badge: '10 po', summary: 'Madeira reforçada com aro de ferro e brasão do clã.', detail: 'Concede +2 de CA enquanto estiver empunhado.', tags: ['Escudo', 'Defesa'] },
  { name: 'Kit de Aventureiro', badge: '12 po', summary: 'Mochila, corda, tochas, rações e ferramentas essenciais.', detail: 'Cobre as necessidades básicas de exploração por até cinco dias.', tags: ['Equipamento', 'Viagem'] },
  { name: 'Ferramentas de Ladrão', badge: '25 po', summary: 'Gazuas, limas e pequenas lâminas para abrir o que deveria ficar fechado.', detail: 'Permite adicionar proficiência em testes para abrir fechaduras e desarmar armadilhas.', tags: ['Ferramenta', 'Perícia'] },
]

export const items = [
  { name: 'Lanterna do Falcão', badge: 'Incomum', summary: 'Uma lanterna de bronze cuja luz revela pegadas recentes.', detail: 'Emite luz por 6 horas e concede vantagem em rastrear criaturas que passaram pelo local.', tags: ['Maravilhoso', 'Exploração'] },
  { name: 'Anel do Juramento', badge: 'Raro', summary: 'Dois anéis ligados por um fio invisível de promessa.', detail: 'Enquanto ambos os portadores estiverem conscientes, podem trocar uma frase curta por dia.', tags: ['Acessório', 'Social'] },
  { name: 'Poção de Vigor', badge: 'Comum', summary: 'Líquido âmbar que aquece os músculos e limpa a fadiga.', detail: 'Recupera 2d4 + 2 pontos de vida e remove um nível de exaustão.', tags: ['Poção', 'Cura'] },
  { name: 'Grimório de Páginas Vazias', badge: 'Raro', summary: 'As páginas mostram a magia que você mais precisa esquecer.', detail: 'Permite preparar uma magia adicional de 1º círculo, mas exige uma resistência de Sabedoria ao amanhecer.', tags: ['Grimório', 'Arcano'] },
  { name: 'Capa dos Ermos', badge: 'Incomum', summary: 'Tecida com fibras que mudam de cor conforme o terreno.', detail: 'Concede +2 em Furtividade em ambientes naturais.', tags: ['Vestuário', 'Furtividade'] },
  { name: 'Martelo do Eco', badge: 'Muito raro', summary: 'Cada impacto reverbera como o troar de um trovão distante.', detail: 'Uma vez por dia, ao acertar, causa 2d8 de dano trovejante adicional e pode empurrar o alvo.', tags: ['Arma', 'Trovão'] },
]

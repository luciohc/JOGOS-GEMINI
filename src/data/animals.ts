import { Animal, Achievement, Stamp, LeaderboardEntry } from '../types';

export const animalsData: Animal[] = [
  // --- MAMÍFEROS ---
  {
    id: 'onca-pintada',
    name: 'Onça-Pintada',
    scientificName: 'Panthera onca',
    className: 'Mamífero',
    habitat: 'terrestre',
    habitatLabel: 'Florestas e Matas Terrestres',
    description: 'O maior felino das Américas! Tem o corpo coberto de manchas em formato de rosetas que servem como camuflagem perfect na floresta.',
    curiosity: 'Diferente de muitos felinos, a onça-pintada é uma excelente nadadora e gosta muito de água para caçar e se refrescar!',
    diet: 'Carnívora (alimenta-se de antas, jacarés, capivaras)',
    averageSize: '1,2 a 1,8 metros',
    funFactExtra: 'Tem uma das mordidas mais fortes do reino animal, capaz de perfurar até cascos de tartaruga!',
    emoji: '🐆',
    color: 'from-amber-400 to-yellow-600'
  },
  {
    id: 'boto-cor-de-rosa',
    name: 'Boto-Cor-de-Rosa',
    scientificName: 'Inia geoffrensis',
    className: 'Mamífero',
    habitat: 'aquatico',
    habitatLabel: 'Rios e Lagos de Água Doce',
    description: 'Um incrível golfinho que vive exclusivamente nos rios da Amazônia. Seu corpo flexível permite que nade facilmente entre as árvores alagadas.',
    curiosity: 'Eles nascem cinzentos e vão ficando cor-de-rosa conforme envelhecem. Os machos costumam ser muito mais rosados que as fêmeas!',
    diet: 'Piscívora (alimenta-se de peixes e caranguejos)',
    averageSize: '2,0 a 2,5 metros',
    funFactExtra: 'Ao contrário dos golfinhos do mar, o Boto consegue mover a cabeça para os lados porque suas vértebras do pescoço são soltas!',
    emoji: '🐬',
    color: 'from-pink-300 to-rose-400'
  },
  {
    id: 'mico-leao-dourado',
    name: 'Mico-Leão-Dourado',
    scientificName: 'Leontopithecus rosalia',
    className: 'Mamífero',
    habitat: 'terrestre',
    habitatLabel: 'Copa de Árvores (Floresta)',
    description: 'Um dos primatas mais ameaçados e charmosos do Brasil. Tem uma pelagem dourada que brilha como sol e uma juba parecida com a de um leão.',
    curiosity: 'O papai mico-leão é quem carrega os filhotes nas costas quase o tempo todo, entregando-os para a mamãe apenas na hora de mamar!',
    diet: 'Onívora (frutas, insetos, pequenos lagartos, ovos)',
    averageSize: '20 a 30 centímetros',
    funFactExtra: 'Eles se comunicam usando uma grande variedade de sons e assobios para alertar sobre perigos na floresta.',
    emoji: '🐒',
    color: 'from-yellow-500 to-amber-600'
  },
  {
    id: 'baleia-jubarte',
    name: 'Baleia-Jubarte',
    scientificName: 'Megaptera novaeangliae',
    className: 'Mamífero',
    habitat: 'aquatico',
    habitatLabel: 'Oceanos e Mares',
    description: 'Um gigante carismático do oceano conhecido por seus saltos acrobáticos fantásticos fora da água e nadadeiras peitorais imensas.',
    curiosity: 'Os machos cantores entoam canções subaquáticas complexas que podem durar até 20 minutos e ser ouvidas a quilômetros de distância!',
    diet: 'Planctívora (alimenta-se de krill e pequenos peixes)',
    averageSize: '12 a 16 metros (peso de até 40 toneladas!)',
    funFactExtra: 'Elas viajam milhares de quilômetros do polo sul gelado até as águas quentinhas da Bahia no Brasil para ter seus filhotes.',
    emoji: '🐋',
    color: 'from-blue-400 to-indigo-700'
  },
  {
    id: 'capivara',
    name: 'Capivara',
    scientificName: 'Hydrochoerus hydrochaeris',
    className: 'Mamífero',
    habitat: 'semi-aquatico',
    habitatLabel: 'Margens de Rios e Banhados',
    description: 'Considerada o maior roedor do planeta Terra. É extremamente dócil, preguiçosa e vive em grandes grupos familiares perto da água.',
    curiosity: 'Seus dentes incisivos nunca param de crescer! Elas precisam roer galhos e troncos constantemente para desgastar os dentes.',
    diet: 'Herbívora (grama, plantas aquáticas e casca de árvores)',
    averageSize: '1,0 a 1,3 metros',
    funFactExtra: 'Elas usam a água para se proteger de predadores e conseguem ficar submersas por até 5 minutos prendendo a respiração!',
    emoji: '🦦', // closest representation, but we label it Capivara beautifully
    color: 'from-amber-600 to-amber-900'
  },
  {
    id: 'morcego-frutifero',
    name: 'Morcego-Frutígero',
    scientificName: 'Artibeus lituratus',
    className: 'Mamífero',
    habitat: 'terrestre',
    habitatLabel: 'Cáveas, Cavernas e Árvores Gélidas',
    description: 'Embora voem como aves, eles são mamíferos legítimos! Têm o corpo coberto de pelos, dão à luz filhotes vivos e os alimentam com leite.',
    curiosity: 'Os morcegos são os únicos mamíferos do mundo que possuem asas verdadeiras e capacidade de voo ativo sustentado.',
    diet: 'Frugívora (frutas frescas e néctar de flores)',
    averageSize: '10 a 15 de envergadura comercial',
    funFactExtra: 'São superimportantes para a natureza porque espalham sementes de árvores pelas florestas enquanto voam e comem carinhosamente!',
    emoji: '🦇',
    color: 'from-slate-600 to-slate-900'
  },

  // --- ANFÍBIOS ---
  {
    id: 'sapo-cururu',
    name: 'Sapo-Cururu',
    scientificName: 'Rhinella marina',
    className: 'Anfíbio',
    habitat: 'semi-aquatico',
    habitatLabel: 'Solo Úmido e Poças d\'água',
    description: 'O sapo brasileiro mais famoso! Tem uma pele rugosa e seca e duas glândulas atrás dos olhos chamadas paratóides que produzem defesa contra predadores.',
    curiosity: 'Não têm veneno ativo: as glândulas só soltam a substância leitosa se forem pressionadas por um predador que tente mordê-los.',
    diet: 'Insetívoro (besouros, baratas, formigas, aranhas)',
    averageSize: '15 a 25 centímetros',
    funFactExtra: 'Eles são grandes campeões da ecologia! Um único sapo consome milhares de insetos transmissores de doenças por ano.',
    emoji: '🐸',
    color: 'from-green-600 to-emerald-800'
  },
  {
    id: 'perereca-verde',
    name: 'Perereca-Verde-da-Gramar',
    scientificName: 'Aplastodiscus arildae',
    className: 'Anfíbio',
    habitat: 'semi-aquatico',
    habitatLabel: 'Folhas e Galhos Próximos a Rios',
    description: 'Um anfíbio pequenino com pele lisa, verde brilhante e olhos enormes. Vivem grudados em folhas de vegetações próximas aos rios.',
    curiosity: 'Ela possui discos adesivos na ponta de cada dedo que funcionam como ventosas, permitindo que escale superfícies verticais lisas!',
    diet: 'Insetívoro (moscas, mosquitos e grilos pequenos)',
    averageSize: '3 a 5 centímetros',
    funFactExtra: 'Ao contrário dos sapos terrestres, as pererecas conseguem dar saltos incríveis correspondendo a até 40 vezes o tamanho do seu próprio corpo!',
    emoji: '🟢',
    color: 'from-emerald-300 to-green-500'
  },
  {
    id: 'ra-pimenta',
    name: 'Rã-Pimenta',
    scientificName: 'Leptodactylus labyrinthicus',
    className: 'Anfíbio',
    habitat: 'semi-aquatico',
    habitatLabel: 'Lagoas, Açudes e Brejos',
    description: 'Uma rã grande, excelente saltadora e nadadora. Sua pele é muito úmida e escorregadia, o que ajuda na respiração cutânea através da pele.',
    curiosity: 'As rãs têm patas traseiras muito longas e membranas interdigitais (como pés de pato) que as tornam nadadoras fantásticas!',
    diet: 'Carnívora (insetos, pequenos roedores, outras rãs)',
    averageSize: '10 a 20 centímetros',
    funFactExtra: 'Rãs constroem "ninhos de espuma" flutuantes na água para colocar seus ovos, protegendo-os do ressecamento e do calor intenso.',
    emoji: '🧼',
    color: 'from-teal-400 to-emerald-600'
  },
  {
    id: 'salamandra-de-fogo',
    name: 'Salamandra-de-Fogo',
    scientificName: 'Salamandra salamandra',
    className: 'Anfíbio',
    habitat: 'semi-aquatico',
    habitatLabel: 'Florestas Úmidas e Margens de Riachos',
    description: 'Um anfíbio de corpo alongado e com cauda, parecendo um lagarto, mas com pele úmida, lisa e fria sem escamas.',
    curiosity: 'Suas manchas pretas e amarelas berrantes são um aviso para predadores indicando que seu corpo contém substâncias tóxicas de gosto horrível!',
    diet: 'Insetívora e carnívora (lesmas, caracóis, vermes, insetos)',
    averageSize: '15 a 25 centímetros',
    funFactExtra: 'Podem regenerar partes do seu corpo, como pernas inteiras, cauda e tecidos se forem feridas por algum predador!',
    emoji: '🦎',
    color: 'from-yellow-400 to-slate-800'
  },
  {
    id: 'cobra-cega-cecilia',
    name: 'Cobra-Cega (Cecília)',
    scientificName: 'Siphonops annulatus',
    className: 'Anfíbio',
    habitat: 'terrestre',
    habitatLabel: 'Interior do Solo Úmido (Subterrâneo)',
    description: 'Apesar do nome "cobra", ela NÃO é réptil nem minhoca! É um anfíbio de corpo cilíndrico sem patas que vive enterrado no solo úmido.',
    curiosity: 'Como vivem no escuro subterrâneo, seus olhos são minúsculos e cobertos de pele. Elas usam tentáculos sensoriais no rosto para "sentir" o caminho.',
    diet: 'Carnívora subterrânea (minhocas, larvas, cupins)',
    averageSize: '20 a 40 centímetros',
    funFactExtra: 'Mesmo sem pernas, elas deslizam empurrando a cabeça no solo e têm respiração cutânea e pulmonar, necessitando de solo muito úmido.',
    emoji: '🪱',
    color: 'from-slate-400 to-slate-600'
  },
  {
    id: 'axolote',
    name: 'Axolote',
    scientificName: 'Ambystoma mexicanum',
    className: 'Anfíbio',
    habitat: 'aquatico',
    habitatLabel: 'Lagos de Água Doce Profundos',
    description: 'Uma salamandra única que nunca cresce da fase de girino! Ela passa a vida inteira debaixo d\'água com brânquias externas rosadas.',
    curiosity: 'Diferente dos outros anfíbios que sofrem metamorfose para viver na terra, o axolote entra em "neotenia", mantendo as barbatanas e brânquias na idade adulta!',
    diet: 'Pequenos peixes, larvas, moluscos e crustáceos',
    averageSize: '20 a 30 centímetros',
    funFactExtra: 'Suas brânquias são os "ramos" rosados e fofinhos ao redor da cabeça que parecem uma coroa de penas!',
    emoji: '👾',
    color: 'from-pink-400 to-purple-500'
  }
];

// Achievements definition
export const achievementsInit: Achievement[] = [
  {
    id: 'primeiro-passo',
    title: 'Recruta Biólogo',
    description: 'Fez sua primeira associação correta de animal ao habitat!',
    iconName: 'Compass',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    condition: 'Associar 1 animal corretamente'
  },
  {
    id: 'conhecedor-mamiferos',
    title: 'Protetor dos Mamíferos',
    description: 'Associou corretamente todos os animais mamíferos.',
    iconName: 'Lion',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    unlocked: false,
    progress: 0,
    maxProgress: 6,
    condition: 'Ordenar os 6 mamíferos'
  },
  {
    id: 'mestre-anfibios',
    title: 'Mestre dos Anfíbios',
    description: 'Encontrou o lar ideal para todos os anfíbios da expedição.',
    iconName: 'Frog',
    badgeColor: 'bg-green-100 text-green-800 border-green-300',
    unlocked: false,
    progress: 0,
    maxProgress: 6,
    condition: 'Ordenar os 6 anfíbios'
  },
  {
    id: 'desafio-tempo',
    title: 'Biologia a Jato',
    description: 'Concluiu toda a expedição restando mais de 15 minutos!',
    iconName: 'Zap',
    badgeColor: 'bg-indigo-100 text-indigo-850 border-indigo-300',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    condition: 'Terminar com tempo > 15:00'
  },
  {
    id: 'mestre-perfeito',
    title: 'Cientista Perfeito',
    description: 'Completou a Fase 1 sem cometer um único erro!',
    iconName: 'Award',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    condition: 'Zero erros na Fase 1'
  },
  {
    id: 'fase-dois-completa',
    title: 'Perito de Características',
    description: 'Concluiu a Fase 2 de triagem de características celulares e biológicas!',
    iconName: 'FileText',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
    unlocked: false,
    progress: 0,
    maxProgress: 1,
    condition: 'Completar Fase 2'
  }
];

export const stampsData: Stamp[] = [
  {
    id: 'selo-explorador',
    title: 'Explorador da Amazônia',
    description: 'Dado aos alunos que dominam a classificação de habitats terrestres da fauna brasileira.',
    iconName: 'TreePine',
    color: 'bg-emerald-550 hover:bg-emerald-600 text-white shadow-emerald-200',
    textColor: 'text-emerald-700',
    borderColor: 'border-emerald-500',
    pointsRequired: 800
  },
  {
    id: 'selo-anfibios',
    title: 'Protetor das Lagoas',
    description: 'Especialista em identificar sapos, pererecas, salamandras e as misteriosas cecílias.',
    iconName: 'Droplet',
    color: 'bg-sky-500 hover:bg-sky-600 text-white shadow-sky-200',
    textColor: 'text-sky-700',
    borderColor: 'border-sky-500',
    pointsRequired: 1600
  },
  {
    id: 'selo-mamiferos',
    title: 'Guardião dos Pelos',
    description: 'Classificou com perfeição os animais que amamentam e regulam sua própria temperatura.',
    iconName: 'Heart',
    color: 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-200',
    textColor: 'text-amber-700',
    borderColor: 'border-amber-500',
    pointsRequired: 2450
  },
  {
    id: 'selo-expedicao',
    title: 'Medalha Darwin de Prata',
    description: 'Recompensa especial por concluir a expedição de 3 fases sob o limite de 30 minutos.',
    iconName: 'Sparkles',
    color: 'bg-fuchsia-500 hover:bg-fuchsia-600 text-white shadow-fuchsia-200',
    textColor: 'text-fuchsia-700',
    borderColor: 'border-fuchsia-500',
    pointsRequired: 3000
  }
];

// High quality mock global schools and names
export const initialLeaderboard: LeaderboardEntry[] = [
  { rank: 1, name: 'Enzo Rodrigues', avatar: '🦁', school: 'Colégio Dom Bosco', score: 3400, timeSpent: '07:42' },
  { rank: 2, name: 'Gabriela Lima', avatar: '🐱', school: 'Escola Municipal Monteiro Lobato', score: 3250, timeSpent: '09:15' },
  { rank: 3, name: 'Mateus Santos', avatar: '🐼', school: 'Instituto Criar de Ensino', score: 2900, timeSpent: '12:04' },
  { rank: 4, name: 'Sofia Menezes', avatar: '🦊', school: 'Colégio Marista', score: 2600, timeSpent: '11:45' },
  { rank: 5, name: 'Lucas Vasconcelos', avatar: '🐨', school: 'Escola Parque das Flores', score: 2400, timeSpent: '14:20' },
  { rank: 6, name: 'Valentina Costa', avatar: '🐰', school: 'Colégio Adventista', score: 2150, timeSpent: '15:10' },
  { rank: 7, name: 'Pedro Henrique', avatar: '🐒', school: 'EMEF Cecília Meireles', score: 1800, timeSpent: '18:50' },
  { rank: 8, name: 'Laura Alencar', avatar: '🦄', school: 'Colégio Santa Teresa', score: 1550, timeSpent: '21:30' },
  { rank: 9, name: 'Felipe Sales', avatar: '🐯', school: 'Instituto Educar Brasil', score: 1200, timeSpent: '25:12' }
];

export interface Phase2Item {
  id: string;
  text: string;
  category: 'Mamífero' | 'Anfíbio';
  tip: string;
}

export const phase2Characteristics: Phase2Item[] = [
  { id: 'c1', text: 'Tem o corpo coberto de pelos em alguma fase da vida', category: 'Mamífero', tip: 'Ajuda a manter o corpo quentinho!' },
  { id: 'c2', text: 'Amamenta os filhotes com glândulas mamárias', category: 'Mamífero', tip: 'De onde vem o leite materno.' },
  { id: 'c3', text: 'Tem pele úmida, lisa e sem escamas ou pelos', category: 'Anfíbio', tip: 'Eles precisam dela úmida para respirar!' },
  { id: 'c4', text: 'Nascem de ovos moles colocados na água e sofrem metamorfose', category: 'Anfíbio', tip: 'Os filhotes são girinos!' },
  { id: 'c5', text: 'Temperatura do corpo constante (animais endotérmicos)', category: 'Mamífero', tip: 'Produzem calor interno, igual a nós.' },
  { id: 'c6', text: 'Respiram principalmente pela pele (respiração cutânea)', category: 'Anfíbio', tip: 'Ar entra pela pele úmida!' },
  { id: 'c7', text: 'Temperatura muda de acordo com o ambiente (ectotérmicos)', category: 'Anfíbio', tip: 'Dependem do sol ou água para regular.' },
  { id: 'c8', text: 'Respiração pulmonar em todos os adultos', category: 'Mamífero', tip: 'Usam os pulmões diretamente, mesmo que vivam na água.' }
];

export interface Phase3Match {
  id: string;
  question: string;
  animalName: string;
  animalImage: string;
  correctAnswer: 'Boto-Cor-de-Rosa' | 'Morcego-Frutígero' | 'Axolote' | 'Cobra-Cega (Cecília)';
  extraTip: string;
}

export const phase3Matches: Phase3Match[] = [
  {
    id: 'p3m1',
    question: 'Eu pulo, nado na escuridão dos lagos mexicanos, brinco com minhas anteninhas/brânquias fofas em formato de coroa e nunca saio da água, mesmo sendo um anfíbio adulto.',
    animalName: 'Axolote',
    animalImage: '👾',
    correctAnswer: 'Axolote',
    extraTip: 'É uma salamandra super famosa que amamos em jogos!'
  },
  {
    id: 'p3m2',
    question: 'Vivo debaixo da terra cavando túneis úmidos. Não tenho nenhuma perna e pareço de mentira, mas sou um anfíbio legítimo e parente dos sapos!',
    animalName: 'Cobra-Cega (Cecília)',
    animalImage: '🪱',
    correctAnswer: 'Cobra-Cega (Cecília)',
    extraTip: 'Seu nome científico é Cecília, vive no escuro subterrâneo!'
  },
  {
    id: 'p3m3',
    question: 'Consigo voar alto à noite para comer frutinhas frescas. Embora voe, meu corpo tem pelos e meus filhotes mamam meu leitinho bem fresquinho.',
    animalName: 'Morcego-Frutígero',
    animalImage: '🦇',
    correctAnswer: 'Morcego-Frutígero',
    extraTip: 'O único grupo de mamíferos que voa pra valer!'
  },
  {
    id: 'p3m4',
    question: 'Sou cor-de-rosa, nado muito nos rios da floresta Amazônica e meu esqueleto me permite virar a cabeça para todos os lados caçando peixes.',
    animalName: 'Boto-Cor-de-Rosa',
    animalImage: '🐬',
    correctAnswer: 'Boto-Cor-de-Rosa',
    extraTip: 'A famosa lenda dos rios de água doce!'
  }
];

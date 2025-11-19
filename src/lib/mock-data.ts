export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
};

export type Service = {
  id: string;
  name: string;
  categoryId: string;
  basePrice: number;
  durationMin: number;
  ratingAvg: number;
  ratingCount: number;
  photos: string[];
  dataAiHint: string;
  about: string;
  includes: string[];
  reviews: Review[];
};

export type Category = {
  id: string;
  name: string;
  icon: string;
};

export const categories: Category[] = [
  { id: "domesticos", name: "Tarefas Domésticas", icon: "🧹" },
  { id: "tecnicos", name: "Serviços Técnicos", icon: "🔧" },
  { id: "pets", name: "Cuidados com Animais", icon: "🐶" },
  { id: "bemestar", name: "Saúde & Bem-Estar", icon: "🧘" },
];

export const services: Service[] = [
  {
    id: "srv_banheiro",
    name: "Limpeza de Banheiro",
    categoryId: "domesticos",
    basePrice: 25.0,
    durationMin: 45,
    ratingAvg: 4.8,
    ratingCount: 182,
    photos: ["https://placehold.co/600x400.png"],
    dataAiHint: "clean modern bathroom",
    about: "Higienização completa de vaso, box, pia e piso, deixando seu banheiro brilhando e livre de germes.",
    includes: ["Produtos inclusos", "Secagem de piso", "Espelhos limpos"],
    reviews: [
      { id: "rev_1", author: "Ana P.", rating: 5, comment: "Excelente serviço, muito capricho!", date: "2023-10-26" },
      { id: "rev_2", author: "Carlos S.", rating: 4, comment: "Ficou bom, mas atrasou um pouco.", date: "2023-10-25" },
    ],
  },
  {
    id: "srv_quarto",
    name: "Arrumação de Quarto",
    categoryId: "domesticos",
    basePrice: 30.0,
    durationMin: 60,
    ratingAvg: 4.9,
    ratingCount: 250,
    photos: ["https://placehold.co/600x400.png"],
    dataAiHint: "tidy bedroom",
    about: "Organização completa do quarto, incluindo arrumação de cama, limpeza de poeira e organização de objetos.",
    includes: ["Arrumação da cama", "Limpeza de superfícies", "Organização geral"],
     reviews: [
      { id: "rev_3", author: "Mariana L.", rating: 5, comment: "Meu quarto nunca esteve tão organizado! Adorei.", date: "2023-11-01" },
      { id: "rev_4", author: "João F.", rating: 5, comment: "Serviço impecável e profissional atenciosa.", date: "2023-10-30" },
    ],
  },
  {
    id: "srv_faxina_pesada",
    name: "Faxina Pesada",
    categoryId: "domesticos",
    basePrice: 80.0,
    durationMin: 180,
    ratingAvg: 4.9,
    ratingCount: 315,
    photos: ["https://placehold.co/600x400.png", "https://placehold.co/600x400.png"],
    dataAiHint: "deep cleaning service",
    about: "Uma limpeza completa e detalhada para todos os cômodos. Ideal para pós-obra ou para deixar a casa brilhando.",
    includes: ["Limpeza de janelas e vidros", "Limpeza de armários (exterior)", "Higienização profunda de cozinha e banheiros"],
     reviews: [
      { id: "rev_10", author: "Juliana A.", rating: 5, comment: "Transformaram meu apartamento! Parecia novo.", date: "2023-11-10" },
      { id: "rev_11", author: "Roberto M.", rating: 5, comment: "Serviço vale cada centavo. Profissionalismo total.", date: "2023-11-09" },
    ],
  },
  {
    id: "srv_lampada",
    name: "Troca de Lâmpada",
    categoryId: "tecnicos",
    basePrice: 15.0,
    durationMin: 20,
    ratingAvg: 4.7,
    ratingCount: 77,
    photos: ["https://placehold.co/600x400.png"],
    dataAiHint: "electrician changing lightbulb",
    about: "Troca segura e rápida de lâmpadas queimadas em qualquer cômodo da sua casa.",
    includes: ["Teste de funcionamento", "Descarte da lâmpada antiga", "Instalação de lâmpada nova (não inclusa)"],
    reviews: [
      { id: "rev_5", author: "Fernanda R.", rating: 5, comment: "Rápido e eficiente. Recomendo!", date: "2023-11-02" },
      { id: "rev_t1", author: "Bruno L.", rating: 5, comment: "Serviço simples, mas bem feito.", date: "2023-11-01" },
    ],
  },
  {
    id: "srv_torneira",
    name: "Reparo de Torneira",
    categoryId: "tecnicos",
    basePrice: 40.0,
    durationMin: 50,
    ratingAvg: 4.6,
    ratingCount: 95,
    photos: ["https://placehold.co/600x400.png"],
    dataAiHint: "plumber fixing faucet",
    about: "Conserto de vazamentos e problemas em torneiras de pias de cozinha e banheiro.",
    includes: ["Verificação de vedação", "Ajuste de pressão", "Limpeza de arejador"],
    reviews: [
       { id: "rev_6", author: "Pedro M.", rating: 4, comment: "Resolveu o vazamento, mas o preço foi um pouco alto.", date: "2023-10-28" },
       { id: "rev_t2", author: "Lúcia S.", rating: 5, comment: "Profissional muito educado, resolveu o gotejamento na hora.", date: "2023-10-27" },
    ],
  },
  {
    id: "srv_montagem_moveis",
    name: "Montagem de Móveis",
    categoryId: "tecnicos",
    basePrice: 60.0,
    durationMin: 90,
    ratingAvg: 4.8,
    ratingCount: 140,
    photos: ["https://placehold.co/600x400.png", "https://placehold.co/600x400.png"],
    dataAiHint: "handyman assembling furniture",
    about: "Montagem profissional de móveis novos, como estantes, mesas, guarda-roupas e camas.",
    includes: ["Leitura do manual", "Montagem e fixação", "Limpeza da área de trabalho"],
    reviews: [
       { id: "rev_12", author: "Beatriz C.", rating: 5, comment: "Montador super cuidadoso e rápido. Meu guarda-roupa ficou perfeito.", date: "2023-11-08" },
       { id: "rev_t3", author: "Fernando J.", rating: 5, comment: "Valeu a pena. Evitei uma grande dor de cabeça.", date: "2023-11-07" },
    ],
  },
  {
    id: "srv_passeio",
    name: "Passeio com Cães",
    categoryId: "pets",
    basePrice: 20.0,
    durationMin: 30,
    ratingAvg: 5.0,
    ratingCount: 312,
    photos: ["https://placehold.co/600x400.png", "https://placehold.co/600x400.png"],
    dataAiHint: "woman walking dog park",
    about: "Passeios divertidos e seguros para o seu cão gastar energia e socializar.",
    includes: ["30 minutos de caminhada", "Água fresca", "Relatório do passeio com fotos"],
    reviews: [
       { id: "rev_7", author: "Camila V.", rating: 5, comment: "Meu cachorro voltou super feliz! A passeadora é um amor.", date: "2023-11-05" },
       { id: "rev_8", author: "Ricardo G.", rating: 5, comment: "Serviço de confiança, uso toda semana.", date: "2023-11-04" },
    ],
  },
  {
    id: "srv_pet_sitter",
    name: "Pet Sitter em Casa",
    categoryId: "pets",
    basePrice: 70.0,
    durationMin: 1440, // 24 hours
    ratingAvg: 4.9,
    ratingCount: 150,
    photos: ["https://placehold.co/600x400.png"],
    dataAiHint: "cat playing with person",
    about: "Cuidamos do seu pet no conforto da sua casa enquanto você viaja. Tranquilidade para você e bem-estar para ele.",
    includes: ["Alimentação e troca de água", "Brincadeiras e carinho", "Limpeza da área do pet", "Envio de atualizações diárias"],
    reviews: [
       { id: "rev_9", author: "Laura B.", rating: 5, comment: "Deixei meus gatos com ela e foi tudo perfeito. Recebi fotos todos os dias.", date: "2023-10-20" },
       { id: "rev_p1", author: "Sandro M.", rating: 5, comment: "Super atenciosa com meu cão idoso. Recomendo demais.", date: "2023-10-19" },
    ],
  },
  {
    id: "srv_massagem",
    name: "Massagem Relaxante",
    categoryId: "bemestar",
    basePrice: 80.0,
    durationMin: 60,
    ratingAvg: 5.0,
    ratingCount: 180,
    photos: ["https://placehold.co/600x400.png"],
    dataAiHint: "relaxing massage therapy",
    about: "Uma hora de massagem para aliviar o estresse, tensões musculares e renovar suas energias, no conforto da sua casa.",
    includes: ["Óleos aromáticos", "Maca profissional", "Música ambiente relaxante"],
    reviews: [
       { id: "rev_13", author: "Vanessa S.", rating: 5, comment: "A melhor massagem que já recebi. Profissional excelente!", date: "2023-11-11" },
    ],
  },
  {
    id: "srv_yoga",
    name: "Aula Particular de Yoga",
    categoryId: "bemestar",
    basePrice: 65.0,
    durationMin: 50,
    ratingAvg: 4.9,
    ratingCount: 95,
    photos: ["https://placehold.co/600x400.png"],
    dataAiHint: "private yoga session",
    about: "Uma aula de Yoga personalizada para suas necessidades, do iniciante ao avançado, focada em postura, respiração e bem-estar.",
    includes: ["Aula guiada", "Técnicas de respiração", "Relaxamento final (Savasana)"],
    reviews: [
      { id: "rev_14", author: "Lígia M.", rating: 5, comment: "A professora é incrível, muito atenciosa. Me senti renovada.", date: "2023-11-12" },
    ],
  },
  {
    id: "srv_financ",
    name: "Aconselhamento Financeiro",
    categoryId: "bemestar",
    basePrice: 85.0,
    durationMin: 60,
    ratingAvg: 4.9,
    ratingCount: 88,
    photos: ["https://placehold.co/600x400.png"],
    dataAiHint: "financial advisor meeting",
    about: "Organize suas finanças e planeje seu futuro com a ajuda de um especialista. Crie um orçamento, defina metas e invista com segurança.",
    includes: ["Análise de perfil financeiro", "Planejamento de orçamento", "Estratégias de investimento"],
    reviews: [
      { id: "rev_15", author: "Marcos T.", rating: 5, comment: "Abriu meus olhos para onde meu dinheiro estava indo. Essencial!", date: "2023-11-15" },
    ],
  },
  {
    id: "srv_organizer",
    name: "Personal Organizer",
    categoryId: "bemestar",
    basePrice: 75.0,
    durationMin: 120,
    ratingAvg: 5.0,
    ratingCount: 112,
    photos: ["https://placehold.co/600x400.png", "https://placehold.co/600x400.png"],
    dataAiHint: "organized closet clothes",
    about: "Transforme a bagunça em harmonia. Nossos organizadores profissionais otimizam seus espaços, do guarda-roupa à despensa.",
    includes: ["Avaliação do espaço", "Técnicas de organização", "Otimização de armazenamento"],
    reviews: [
      { id: "rev_16", author: "Clara F.", rating: 5, comment: "Meu guarda-roupa virou outro! Ganhei muito mais espaço e praticidade.", date: "2023-11-14" },
    ],
  }
];

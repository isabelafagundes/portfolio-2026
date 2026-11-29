import type { Lang } from './content'

export type Hue = 'violet' | 'rose' | 'ember'

export type Mockup =
  | { kind: 'phone'; src: string; alt: Record<Lang, string>; ratio?: number; tone?: string }
  | { kind: 'browser'; src: string; alt: Record<Lang, string>; url: string }

type Copy = {
  name: string
  tagline: string
  badge: string
  /** Ano (ou período) do projeto, mostrado no card e ao lado da tagline. */
  year: string
  /** Texto curto usado no card da home. */
  summary: string
  /** Abertura da página do projeto. */
  intro: string
  meta: { label: string; value: string }[]
  context: { title: string; paragraphs: string[] }
  role: { title: string; intro?: string; items: (string | { title: string; text: string })[] }
  features: { title: string; items: { title: string; text: string }[] }
  decisions: { title: string; items: { title: string; text: string }[] }
  outcome: { title: string; paragraphs: string[] }
}

export type Project = {
  slug: string
  hue: Hue
  /** Cor da barra de status das molduras de celular (topo das telas do app). */
  screenTone: string
  featured?: boolean
  /** Tecnologias; o card mostra só as quatro primeiras e a página mostra todas. */
  stack: string[]
  links: { site?: string; store?: string; preview?: string; github?: string[] }
  /** Vídeos do YouTube incorporados na página: `id` do vídeo e formato (horizontal ou Short). */
  videos?: { id: string; kind: 'video' | 'short' }[]
  /** Destaque no topo da página. */
  mockups: Mockup[]
  /** Telas extras, exibidas numa faixa rolável com legenda (o `alt`). */
  gallery?: Mockup[]
  copy: Record<Lang, Copy>
}

export const projects: Project[] = [
  {
    slug: 'atendimento',
    hue: 'ember',
    screenTone: '#fdfdfd',
    featured: true,
    stack: ['Flutter', 'Dart', 'SiTef', 'Android', 'NF-e · NFC-e', 'Integrações nativas'],
    links: {
      site: 'https://hipcomerp.com.br/produtos/aplicativos/atendimento',
      store: 'https://play.google.com/store/apps/details?id=br.com.hipcom.mercurio_app',
    },
    videos: [
      { id: '7q9FV8THTJo', kind: 'video' },
      { id: 'v9Aiy64jNgY', kind: 'short' },
      { id: 'CTFVcVYDLx4', kind: 'short' },
    ],
    mockups: [
      { kind: 'phone', src: '/projects/atendimento/home.webp', ratio: 720 / 1461, alt: { pt: 'Módulos do app', en: 'App modules' } },
      { kind: 'phone', src: '/projects/atendimento/categories.webp', ratio: 720 / 1461, alt: { pt: 'Cardápio por categorias', en: 'Menu by category' } },
      { kind: 'phone', src: '/projects/atendimento/close-tab.webp', ratio: 720 / 1461, alt: { pt: 'Fechamento de comanda', en: 'Closing a tab' } },
    ],
    gallery: [
      { kind: 'phone', src: '/projects/atendimento/areas.webp', ratio: 720 / 1461, alt: { pt: 'Mesas por ambiente', en: 'Tables by area' } },
      { kind: 'phone', src: '/projects/atendimento/split.webp', ratio: 720 / 1461, alt: { pt: 'Divisão da conta', en: 'Splitting the bill' } },
      { kind: 'phone', src: '/projects/atendimento/receipt.webp', ratio: 720 / 1461, tone: '#f4f6f8', alt: { pt: 'Recibo e nota fiscal', en: 'Receipt and invoice' } },
    ],
    copy: {
      pt: {
        name: 'Atendimento by Hipcom',
        tagline: 'Atendimento multiplataforma para restaurantes',
        badge: 'Profissional · HIPCOM',
        year: '2023 até hoje',
        summary:
          'Sistema para restaurantes que leva o pedido, o pagamento e a nota fiscal até a mesa do cliente.',
        intro:
          'Um sistema para restaurantes que registra o pedido na mesa, envia para a cozinha, recebe o pagamento e emite a nota fiscal no mesmo aparelho.',
        meta: [
          { label: 'Tipo', value: 'Produto comercial' },
          { label: 'Empresa', value: 'HIPCOM ERP' },
          { label: 'Minha atuação', value: 'Quase 4 anos' },
          { label: 'Plataformas', value: 'Celulares, terminais e totens' },
        ],
        context: {
          title: 'Contexto',
          paragraphs: [
            'Em muitos restaurantes, o pedido é anotado no papel, preparado na cozinha e pago no caixa. Cada ida e volta atrasa a equipe e faz o cliente esperar.',
            'O Atendimento junta essas etapas num app só, com comanda de mesa ou avulsa, no balcão, no salão ou no autoatendimento.',
          ],
        },
        role: {
          title: 'Minha atuação',
          intro:
            'Trabalho no produto há quase 4 anos, principalmente no front-end em Flutter. Também cuido de integrações nativas, serviços de back-end e dos fluxos de pagamento e nota fiscal, e acompanho implantações e o suporte em produção.',
          items: [
            { title: 'Telas para vários aparelhos', text: 'Interfaces para celulares, terminais de pagamento com tela pequena e totens de autoatendimento.' },
            { title: 'Integrações de pagamento', text: 'Integrações com o SiTef e com terminais de pagamento, incluindo a comunicação com o aparelho e o tratamento de cada resposta da transação.' },
            { title: 'Performance', text: 'Refatorei a finalização da venda e a emissão da nota no back-end e no front-end, e o tempo caiu de mais de 15s para menos de 5s.' },
            { title: 'Funcionalidades', text: 'Comandas, pedidos personalizados, acompanhamento da cozinha, pagamentos e impressão.' },
            { title: 'Implantação e suporte', text: 'Mais de 20 implantações, algumas presenciais, investigando problemas no ambiente do cliente e levando as correções para o produto.' },
          ],
        },
        features: {
          title: 'O que o sistema faz',
          items: [
            { title: 'Modalidades de atendimento', text: 'Comandas de mesa e avulsas, com mesas organizadas por ambiente, para balcão, salão ou autoatendimento.' },
            { title: 'Pedidos sob medida', text: 'Adicionais e observações em cada item, cancelamento de itens e transferência de comandas.' },
            { title: 'Produção em tempo real', text: 'O pedido vai direto para a cozinha, e dá para acompanhar o preparo em tempo real.' },
            { title: 'Pagamento na mesa', text: 'Terminais Gertec, Clover e Cielo, com taxa de serviço e divisão da conta por pessoa.' },
            { title: 'Fiscal e impressão', text: 'Emissão de NF-e e NFC-e e impressão de contas e comprovantes.' },
            { title: 'Autoatendimento', text: 'O mesmo app roda em totens e aceita pedidos por QR Code.' },
            { title: 'Cardápio visual', text: 'Fotos, categorias e busca para achar qualquer item durante o atendimento.' },
            { title: 'Gestão e análise', text: 'Gestão e gráficos do movimento no mesmo app usado no salão.' },
          ],
        },
        decisions: {
          title: 'Desafios técnicos',
          items: [
            { title: 'Vários formatos de tela', text: 'O mesmo app roda em celulares, terminais de tela pequena e totens na vertical e na horizontal.' },
            { title: 'Pagamento depende de hardware', text: 'O pagamento passa por equipamentos físicos e pelo SiTef, e o fluxo precisa continuar claro quando o aparelho falha ou demora.' },
            { title: 'A espera no fim da venda', text: 'Finalizar a venda e emitir a nota é quando o cliente está esperando. Para acelerar essa etapa, mexi no back-end e no front-end.' },
            { title: 'Implantação presencial', text: 'Nas implantações presenciais apareceram problemas que só acontecem na operação real, e eles viraram melhorias no produto.' },
          ],
        },
        outcome: {
          title: 'Impacto e aprendizados',
          paragraphs: [
            'No Atendimento aprendi a trabalhar num produto comercial em uso diário, em que uma tela lenta ou um pagamento travado atrasam o cliente na hora.',
            'O trabalho passou por integração com equipamentos, nota fiscal e problemas em produção. Hoje consigo ver como uma decisão de arquitetura aparece no tempo de espera de quem está na mesa.',
          ],
        },
      },
      en: {
        name: 'Atendimento by Hipcom',
        tagline: 'Cross-platform restaurant service',
        badge: 'Professional · HIPCOM',
        year: '2023 to now',
        summary:
          'A restaurant system that brings the order, the payment and the tax invoice to the guest’s table.',
        intro:
          'A restaurant system that takes the order at the table, sends it to the kitchen, collects the payment and issues the tax invoice on the same device.',
        meta: [
          { label: 'Type', value: 'Commercial product' },
          { label: 'Company', value: 'HIPCOM ERP' },
          { label: 'My time on it', value: 'Almost 4 years' },
          { label: 'Platforms', value: 'Phones, terminals and kiosks' },
        ],
        context: {
          title: 'Context',
          paragraphs: [
            'In many restaurants, the order is written on paper, prepared in the kitchen and paid at the cashier. Every trip back and forth slows the staff down and keeps guests waiting.',
            'Atendimento puts these steps in one app, with table or standalone tabs, at the counter, in the dining room or at a kiosk.',
          ],
        },
        role: {
          title: 'My role',
          intro:
            'I have worked on the product for almost 4 years, mostly on the Flutter front-end. I also handle native integrations, back-end services and the payment and tax invoice flows, and I follow rollouts and production support.',
          items: [
            { title: 'Screens for many devices', text: 'Interfaces for phones, small-screen payment terminals and self-service kiosks.' },
            { title: 'Payment integrations', text: 'Integrations with SiTef and payment terminals, including device communication and handling every transaction response.' },
            { title: 'Performance', text: 'I refactored checkout and invoice issuing on the back-end and front-end, and the time dropped from over 15s to under 5s.' },
            { title: 'Features', text: 'Tabs, custom orders, kitchen tracking, payments and printing.' },
            { title: 'Rollout & support', text: 'Over 20 rollouts, some on site, investigating issues in the client’s environment and turning the fixes into product changes.' },
          ],
        },
        features: {
          title: 'What the system does',
          items: [
            { title: 'Service modes', text: 'Table and standalone tabs, with tables organized by area, for counter, dining room or self-service.' },
            { title: 'Custom orders', text: 'Add-ons and notes on every item, item cancellation and tab transfers.' },
            { title: 'Real-time kitchen', text: 'Orders go straight to the kitchen, and you can follow the preparation in real time.' },
            { title: 'Pay at the table', text: 'Gertec, Clover and Cielo terminals, with service charge and per-person bill splitting.' },
            { title: 'Tax & printing', text: 'NF-e and NFC-e tax invoices and printed bills and receipts.' },
            { title: 'Self-service', text: 'The same app runs on kiosks and takes QR Code orders.' },
            { title: 'Visual menu', text: 'Photos, categories and search to find any item during service.' },
            { title: 'Management & insights', text: 'Management and activity charts in the same app used on the floor.' },
          ],
        },
        decisions: {
          title: 'Technical challenges',
          items: [
            { title: 'Many screen formats', text: 'The same app runs on phones, small-screen terminals and kiosks in portrait and landscape.' },
            { title: 'Payments depend on hardware', text: 'Payment goes through physical devices and SiTef, and the flow has to stay clear when a device fails or is slow.' },
            { title: 'The wait at checkout', text: 'Closing the sale and issuing the invoice is when the guest is waiting. To speed it up, I worked on both the back-end and the front-end.' },
            { title: 'On-site rollouts', text: 'On-site rollouts showed problems that only happen in real operations, and they became product improvements.' },
          ],
        },
        outcome: {
          title: 'Impact & learnings',
          paragraphs: [
            'Atendimento taught me to work on a commercial product in daily use, where a slow screen or a stuck payment keeps a guest waiting right away.',
            'The work covered device integration, tax invoices and production issues. I can now see how an architecture decision shows up in the wait time of someone at the table.',
          ],
        },
      },
    },
  },
  {
    slug: 'doti',
    hue: 'violet',
    screenTone: '#ece9ff',
    featured: true,
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Claude Code', 'DataStore'],
    links: {},
    mockups: [
      { kind: 'phone', src: '/projects/doti/welcome.webp', ratio: 1179 / 2556, alt: { pt: 'Boas-vindas do Doti', en: 'Doti welcome screen' } },
      { kind: 'phone', src: '/projects/doti/home.webp', ratio: 1440 / 3120, alt: { pt: 'Tela Hoje com a pílula tomada', en: 'Today screen with the pill taken' } },
      { kind: 'phone', src: '/projects/doti/pack.webp', ratio: 1440 / 3120, alt: { pt: 'Cartela com o estado de cada dia', en: 'Pack with the state of each day' } },
    ],
    gallery: [
      { kind: 'phone', src: '/projects/doti/today.webp', ratio: 1440 / 3120, alt: { pt: 'Tela Hoje na hora da pílula', en: 'Today screen at pill time' } },
      { kind: 'phone', src: '/projects/doti/missed.webp', ratio: 1179 / 2556, alt: { pt: 'Confirmação dos comprimidos esquecidos', en: 'Confirming missed pills' } },
      { kind: 'phone', src: '/projects/doti/history.webp', ratio: 1440 / 3120, alt: { pt: 'Histórico do mês', en: 'Monthly history' } },
      { kind: 'phone', src: '/projects/doti/symptoms.webp', ratio: 1440 / 3120, alt: { pt: 'Como estou hoje: sintomas', en: 'How I feel today: symptoms' } },
      { kind: 'phone', src: '/projects/doti/alarm.webp', ratio: 1179 / 2556, alt: { pt: 'Alarme em tela cheia', en: 'Full-screen alarm' } },
      { kind: 'phone', src: '/projects/doti/dark.webp', ratio: 1440 / 3120, tone: '#1e1c40', alt: { pt: 'Tema escuro "Noite lavanda"', en: '"Lavender night" dark theme' } },
    ],
    copy: {
      pt: {
        name: 'Doti',
        tagline: 'Lembrete da pílula anticoncepcional',
        badge: 'Projeto pessoal',
        year: '2026',
        summary:
          'Um lembrete calmo e privado da pílula anticoncepcional, que desenhei e construí com desenvolvimento assistido por IA.',
        intro:
          'Um app Android que avisa na hora da pílula, mostra na primeira tela se a dose de hoje já foi tomada e ajuda a conferir comprimidos esquecidos. Não pede conta, e os dados ficam no celular.',
        meta: [
          { label: 'Tipo', value: 'Projeto pessoal' },
          { label: 'Papel', value: 'Produto, UX/UI e desenvolvimento' },
          { label: 'Plataforma', value: 'Android, em português, inglês e espanhol' },
          { label: 'Método', value: 'Desenvolvimento assistido por IA' },
        ],
        context: {
          title: 'O problema',
          paragraphs: [
            'Apps de pílula costumam repetir o rosa e o floral da categoria, e registrar a dose vira mais uma tarefa. A pergunta do dia a dia é simples: já tomei hoje? Quando um comprimido fica para trás, a pessoa precisa de informação clara, sem bronca.',
            'Pensei no Doti para quem está na primeira cartela, para quem tem rotina irregular e para quem vive deixando a cartela acabar.',
          ],
        },
        role: {
          title: 'Minha atuação',
          items: [
            'Especificação, público e direção de produto.',
            'Identidade: o Doti é uma bolha da cartela, um domo translúcido sobre um anel de alumínio.',
            'UX/UI do mascote, das telas e do tema escuro, testando várias versões de cada tela, e o tom de voz nos três idiomas.',
            'Implementação assistida por IA (Claude Code), testes e preparação para a Play Store.',
          ],
        },
        features: {
          title: 'Funcionalidades',
          items: [
            { title: 'Tela Hoje', text: 'O estado do dia em um olhar, com o Doti e o botão "Tomei", que pode ser desfeito.' },
            { title: 'Cartela', text: '10 formatos: 21, 22, 24 ou 26 ativas com pausa ou pílulas inativas, e 28 ou 30 seguidas.' },
            { title: 'Lembretes', text: 'Notificação que repete a cada 15, 30 ou 60 minutos, ou alarme em tela cheia, com "Tomei" e "Soneca" direto do aviso.' },
            { title: 'Esquecimento', text: 'Você confirma quais comprimidos esqueceu e vê um resumo, sem orientação clínica, com acesso à bula do seu anticoncepcional.' },
            { title: 'Seu anticoncepcional', text: 'Cadastro opcional com nome, dosagem, fabricante e bula em PDF ou link.' },
            { title: 'Próxima cartela', text: 'Pausa, nova cartela e aviso de compra com antecedência configurável.' },
            { title: 'Sintomas e histórico', text: '"Como estou hoje" e um histórico em três visões: datas, cartelas e anotações.' },
            { title: 'Widgets e tema escuro', text: 'Widgets de tela inicial e o tema "Noite lavanda", igual ao do celular, claro ou escuro.' },
          ],
        },
        decisions: {
          title: 'Decisões de design e engenharia',
          items: [
            { title: 'A cartela como metáfora', text: 'A bolha do Doti, os alvéolos dos dias e o alumínio dos cards vêm do blister. Cheguei nisso na quarta rodada de exploração, depois de descartar cores vivas e animação demais.' },
            { title: 'Estado por forma, não só por cor', text: 'Tomada, atrasada, esquecida, pausa e futura têm formas diferentes na cartela, para quem não distingue as cores também entender o dia.' },
            { title: 'Sem culpa e sem orientação clínica', text: 'O app não recomenda conduta. No esquecimento, só um dia sem registro pode ser confirmado, e o resumo mostra os fatos e a bula.' },
            { title: 'Privado por padrão', text: 'Sem conta, sem analytics e sem permissão de internet. Registros em Room, configuração em DataStore e backup do sistema desligado.' },
            { title: 'Arquitetura testada', text: 'Com a IA, escolhi Kotlin e Jetpack Compose, com o código separado em domínio, aplicação, infraestrutura e interfaces. O Konsist confere essas regras, o Roborazzi compara as telas com imagens gravadas e os testes de ponta a ponta rodam no aparelho.' },
          ],
        },
        outcome: {
          title: 'Aprendizados',
          paragraphs: [
            'No Doti, o mais difícil foi decidir o que o app não diz: ele não dá bronca, não dá orientação médica e não manda dados para fora do celular. Antes de programar, comparei versões de cada tela lado a lado e anotei por que escolhi cada uma. Assim a IA escrevia o código rápido, e as decisões continuavam comigo.',
          ],
        },
      },
      en: {
        name: 'Doti',
        tagline: 'Birth control pill reminder',
        badge: 'Personal project',
        year: '2026',
        summary:
          'A calm, private birth control pill reminder that I designed and built with AI-assisted development.',
        intro:
          'An Android app that reminds you at pill time, shows on the first screen whether today’s dose is taken and helps you check missed pills. It needs no account, and the data stays on the phone.',
        meta: [
          { label: 'Type', value: 'Personal project' },
          { label: 'Role', value: 'Product, UX/UI and development' },
          { label: 'Platform', value: 'Android, in English, Portuguese and Spanish' },
          { label: 'Method', value: 'AI-assisted development' },
        ],
        context: {
          title: 'The problem',
          paragraphs: [
            'Pill apps tend to repeat the pink, floral look of the category, and logging a dose becomes one more chore. The daily question is simple: did I take it today? When a pill gets missed, people need clear information without a scolding.',
            'I designed Doti for people on their first pack, people with irregular routines and people who keep running out of pills.',
          ],
        },
        role: {
          title: 'My role',
          items: [
            'Specs, audience and product direction.',
            'Identity: Doti is a blister bubble, a translucent dome over an aluminum ring.',
            'UX/UI for the mascot, the screens and the dark theme, trying several versions of each screen, plus the tone of voice in three languages.',
            'AI-assisted implementation (Claude Code), testing and Play Store preparation.',
          ],
        },
        features: {
          title: 'Features',
          items: [
            { title: 'Today screen', text: 'The state of the day at a glance, with Doti and a "Taken" button you can undo.' },
            { title: 'Pack', text: '10 formats: 21, 22, 24 or 26 active pills followed by a break or inactive pills, and 28 or 30 in a row.' },
            { title: 'Reminders', text: 'A notification that repeats every 15, 30 or 60 minutes, or a full-screen alarm, with "Taken" and "Snooze" right from it.' },
            { title: 'Missed pills', text: 'You confirm which pills you missed and see a summary, with no clinical advice, plus quick access to your pill leaflet.' },
            { title: 'Your pill', text: 'Optional details with name, dosage, manufacturer and the leaflet as a PDF or link.' },
            { title: 'Next pack', text: 'Break week, new pack and a buying reminder with configurable lead time.' },
            { title: 'Symptoms & history', text: '"How I feel today" and a history in three views: dates, packs and notes.' },
            { title: 'Widgets & dark theme', text: 'Home screen widgets and the "Lavender night" theme, following the phone, light or dark.' },
          ],
        },
        decisions: {
          title: 'Design & engineering decisions',
          items: [
            { title: 'The pack as the metaphor', text: 'The Doti bubble, the pill sockets and the aluminum cards come from the blister. I got there in the fourth exploration round, after dropping bright colors and too much animation.' },
            { title: 'State by shape, not just color', text: 'Taken, late, missed, break and upcoming days have different shapes on the pack, so people who cannot tell the colors apart still read the day.' },
            { title: 'No guilt, no clinical advice', text: 'The app never recommends what to do. For missed pills, only a day with no record can be confirmed, and the summary shows the facts and the leaflet.' },
            { title: 'Private by default', text: 'No account, no analytics and no internet permission. Records in Room, settings in DataStore and system backup turned off.' },
            { title: 'Tested architecture', text: 'Working with AI, I chose Kotlin and Jetpack Compose, with the code split into domain, application, infrastructure and interface layers. Konsist checks those rules, Roborazzi compares screens against recorded images and end-to-end tests run on the device.' },
          ],
        },
        outcome: {
          title: 'Learnings',
          paragraphs: [
            "With Doti, the hardest part was deciding what the app doesn't say: it doesn't scold, it doesn't give medical advice and it doesn't send data off the phone. Before coding, I compared versions of each screen side by side and wrote down why I picked each one. That way the AI wrote the code fast, and the decisions stayed with me.",
          ],
        },
      },
    },
  },
  {
    slug: 'kynori',
    hue: 'violet',
    screenTone: '#faf6f1',
    stack: ['React', 'TypeScript', 'Capacitor', 'Claude Code', 'Codex'],
    links: {
      preview: 'https://kynori.vercel.app/#/',
      github: ['https://github.com/isabelafagundes/kynori'],
    },
    mockups: [
      { kind: 'phone', src: '/projects/kynori/welcome.webp', tone: '#f7f3ed', alt: { pt: 'Boas-vindas', en: 'Welcome' } },
      { kind: 'phone', src: '/projects/kynori/home.webp', alt: { pt: 'Próximo treino e sequência', en: 'Next workout and streak' } },
      { kind: 'phone', src: '/projects/kynori/workout.webp', alt: { pt: 'Registro de séries com timer de descanso', en: 'Set logging with rest timer' } },
    ],
    gallery: [
      { kind: 'phone', src: '/projects/kynori/muscles.webp', tone: '#aeaaa9', alt: { pt: 'Mapa de ativação muscular', en: 'Muscle activation map' } },
      { kind: 'phone', src: '/projects/kynori/history.webp', alt: { pt: 'Histórico de treinos', en: 'Workout history' } },
      { kind: 'phone', src: '/projects/kynori/stats.webp', alt: { pt: 'Estatísticas', en: 'Statistics' } },
    ],
    copy: {
      pt: {
        name: 'Kynori',
        tagline: 'Acompanhamento de treinos',
        badge: 'Projeto pessoal',
        year: '2026',
        summary:
          'App de treino que planejei, desenhei e construí com desenvolvimento assistido por IA, com fichas, registro de séries e histórico de evolução.',
        intro:
          'Um app de treino para montar fichas, registrar musculação e cardio em poucos toques e ver a evolução de cada exercício.',
        meta: [
          { label: 'Tipo', value: 'Projeto pessoal' },
          { label: 'Papel', value: 'Produto, UX/UI e desenvolvimento' },
          { label: 'Plataformas', value: 'Android, iOS e web' },
          { label: 'Método', value: 'Desenvolvimento assistido por IA' },
        ],
        context: {
          title: 'O problema',
          paragraphs: [
            'Apps de treino costumam ser planilhas cheias de campos ou apps que cobram metas o tempo todo. Nos dois casos, registrar o treino vira trabalho e a constância cai.',
            'O Kynori parte da rotina real, em que treinos mudam, cargas variam e fichas são copiadas. A ideia é registrar rápido e voltar ao treino.',
          ],
        },
        role: {
          title: 'Minha atuação',
          items: [
            'Especificação funcional e direção de produto.',
            'Naming e identidade: "Kyn-" vem de kínēsis, movimento em grego.',
            'UX/UI mobile-first, tom de voz e microinterações.',
            'Implementação assistida por IA (Claude Code e Codex), testes e evolução contínua.',
          ],
        },
        features: {
          title: 'Funcionalidades',
          items: [
            { title: 'Programas e fichas', text: 'Criar, copiar e reutilizar fichas entre programas, com um programa ativo por vez e exercícios personalizados.' },
            { title: 'Execução do treino', text: 'Registro de séries, repetições e cargas durante a sessão, com timer de descanso por exercício e notas.' },
            { title: 'Cardio opcional', text: 'Tipo, duração e observações registrados junto da sessão de musculação.' },
            { title: 'Histórico e progressão', text: 'Evolução por exercício com base nas sessões anteriores, sempre visível durante o treino.' },
            { title: 'Mapa muscular', text: 'Ativação estimada de cada músculo, de frente e de costas, para entender o que cada exercício trabalha.' },
            { title: 'Estatísticas', text: 'Resumo, exercícios e cardio: sequência, recorde, volume semanal, tempo total e carga levantada.' },
            { title: 'Constância', text: 'Meta semanal, sequência de treinos e atividade da semana, reforçadas de forma discreta.' },
            { title: 'Backup', text: 'Exportação e importação dos dados, com persistência local no dispositivo.' },
          ],
        },
        decisions: {
          title: 'Decisões de design e engenharia',
          items: [
            { title: 'Tom calmo e direto', text: 'Inspiração em apps de produtividade: hierarquia simples, ações claras e personalidade usada para orientar, não para pressionar.' },
            { title: 'Arquitetura em camadas', text: 'domain, application, infrastructure e interface separados, para evoluir a UI e trocar fontes de dados sem espalhar regra de negócio pelas telas.' },
            { title: 'Uma base, três plataformas', text: 'Com a IA, escolhi React + Capacitor para Android, iOS e web, com integrações nativas: haptics, notificações locais, safe area e compartilhamento.' },
            { title: 'Local-first', text: 'Dados salvos no dispositivo via Capacitor Preferences e Filesystem, com backups exportáveis.' },
            { title: 'Qualidade', text: 'Vitest e Testing Library para testes unitários e de comportamento, com ESLint padronizando o código.' },
          ],
        },
        outcome: {
          title: 'Aprendizados',
          paragraphs: [
            'No Kynori aprendi a conduzir um produto inteiro com IA. O que mais pesou no resultado foi escrever boas especificações e decidir o que ficava de fora.',
          ],
        },
      },
      en: {
        name: 'Kynori',
        tagline: 'Workout tracking app',
        badge: 'Personal project',
        year: '2026',
        summary:
          'A workout app I planned, designed and built with AI-assisted development, with plans, set logging and progress history.',
        intro:
          'A workout app to build plans, log strength and cardio in a few taps and see the progress of each exercise.',
        meta: [
          { label: 'Type', value: 'Personal project' },
          { label: 'Role', value: 'Product, UX/UI and development' },
          { label: 'Platforms', value: 'Android, iOS and web' },
          { label: 'Method', value: 'AI-assisted development' },
        ],
        context: {
          title: 'The problem',
          paragraphs: [
            'Workout apps tend to be spreadsheets full of fields or apps that keep pushing goals. Either way, logging a workout becomes a chore and consistency drops.',
            "Kynori starts from real routines, where workouts change, loads vary and plans get copied. The goal is to log quickly and get back to training.",
          ],
        },
        role: {
          title: 'My role',
          items: [
            'Functional specs and product direction.',
            'Naming and identity: "Kyn-" comes from kínēsis, Greek for movement.',
            'Mobile-first UX/UI, tone of voice and micro-interactions.',
            'AI-assisted implementation (Claude Code and Codex), testing and continuous evolution.',
          ],
        },
        features: {
          title: 'Features',
          items: [
            { title: 'Programs & plans', text: 'Create, copy and reuse workout plans across programs, with one active program at a time and custom exercises.' },
            { title: 'Workout logging', text: 'Log sets, reps and loads during the session, with a per-exercise rest timer and notes.' },
            { title: 'Optional cardio', text: 'Type, duration and notes logged alongside the strength session.' },
            { title: 'History & progression', text: 'Per-exercise progress based on previous sessions, always visible during the workout.' },
            { title: 'Muscle map', text: 'Estimated activation for each muscle, front and back, to understand what every exercise works.' },
            { title: 'Statistics', text: 'Summary, exercises and cardio: streak, personal best, weekly volume, total time and load lifted.' },
            { title: 'Consistency', text: 'Weekly goal, workout streak and weekly activity, reinforced subtly.' },
            { title: 'Backup', text: 'Data export and import, with local on-device persistence.' },
          ],
        },
        decisions: {
          title: 'Design & engineering decisions',
          items: [
            { title: 'Calm, direct tone', text: 'Inspired by productivity apps: simple hierarchy, clear actions and personality used to guide, not to pressure.' },
            { title: 'Layered architecture', text: 'domain, application, infrastructure and interface kept apart, so the UI can evolve and data sources can change without leaking business rules into screens.' },
            { title: 'One codebase, three platforms', text: 'Working with AI, I chose React + Capacitor for Android, iOS and web, with native integrations: haptics, local notifications, safe area and sharing.' },
            { title: 'Local-first', text: 'Data stored on device via Capacitor Preferences and Filesystem, with exportable backups.' },
            { title: 'Quality', text: 'Vitest and Testing Library for unit and behavior tests, with ESLint keeping the code consistent.' },
          ],
        },
        outcome: {
          title: 'Learnings',
          paragraphs: [
            'Kynori taught me to run a whole product with AI. What mattered most for the result was writing good specs and deciding what to leave out.',
          ],
        },
      },
    },
  },
  {
    slug: 'leituramiga',
    hue: 'rose',
    screenTone: '#ebeee6',
    stack: ['Flutter', 'Java', 'Quarkus', 'MySQL', 'Dart'],
    links: {
      preview: 'https://leituramiga.vercel.app',
      github: [
        'https://github.com/isabelafagundes/leituramiga-FLUTTER',
        'https://github.com/isabelafagundes/leituramiga-api-QUARKUS',
      ],
    },
    mockups: [
      {
        kind: 'browser',
        src: '/projects/leituramiga/desktop-home.webp',
        url: 'leituramiga.vercel.app',
        alt: { pt: 'Catálogo de livros no desktop', en: 'Book catalog on desktop' },
      },
      { kind: 'phone', src: '/projects/leituramiga/home.webp', ratio: 720 / 1356, alt: { pt: 'Catálogo no celular', en: 'Catalog on mobile' } },
    ],
    gallery: [
      { kind: 'phone', src: '/projects/leituramiga/book.webp', ratio: 720 / 1356, alt: { pt: 'Detalhes do livro', en: 'Book details' } },
      { kind: 'phone', src: '/projects/leituramiga/add-book.webp', ratio: 720 / 1356, alt: { pt: 'Cadastro de livro no celular', en: 'Adding a book on mobile' } },
      { kind: 'phone', src: '/projects/leituramiga/profile.webp', ratio: 720 / 1356, alt: { pt: 'Perfil do leitor', en: 'Reader profile' } },
      { kind: 'phone', src: '/projects/leituramiga/request-detail.webp', ratio: 720 / 1356, tone: '#454a53', alt: { pt: 'Detalhes da solicitação', en: 'Request details' } },
      { kind: 'phone', src: '/projects/leituramiga/menu.webp', ratio: 720 / 1356, tone: '#37393f', alt: { pt: 'Menu com ajuste de fonte e tema', en: 'Menu with font size and theme settings' } },
    ],
    copy: {
      pt: {
        name: 'LeiturAmiga',
        tagline: 'Compartilhamento de livros',
        badge: 'TCC · FATEC',
        year: '2024',
        summary:
          'Um dos meus primeiros projetos: uma plataforma de troca de livros que fiz sozinha, com front-end em Flutter e API em Java. TCC com nota máxima.',
        intro:
          'Um dos meus primeiros projetos, que fiz sozinha em Flutter e Quarkus. É uma plataforma para estudantes trocarem, emprestarem e doarem livros.',
        meta: [
          { label: 'Tipo', value: 'Trabalho de graduação' },
          { label: 'Instituição', value: 'FATEC Santana de Parnaíba' },
          { label: 'Resultado', value: 'Nota máxima' },
          { label: 'Status', value: 'Preview com dados fictícios' },
        ],
        context: {
          title: 'O problema',
          paragraphs: [
            'Segundo o PISA 2022, metade dos estudantes brasileiros avaliados teve baixo desempenho em leitura, e os melhores resultados se concentraram nas classes mais privilegiadas. O preço do livro é uma barreira real.',
            'O LeiturAmiga liga quem tem livros parados na estante a quem quer ler, começando pelas universidades.',
          ],
        },
        role: {
          title: 'Minha atuação',
          items: [
            'Interface em Flutter, responsiva para web e celular.',
            'API REST em Java com Quarkus.',
            'Arquitetura da solução e modelagem de dados em MySQL.',
            'Documentação e defesa do trabalho de graduação.',
          ],
        },
        features: {
          title: 'Funcionalidades',
          items: [
            { title: 'Troca, empréstimo ou doação', text: 'Cada livro indica as formas de compartilhamento aceitas, e o leitor escolhe a sua ao fazer o pedido.' },
            { title: 'Solicitações e notificações', text: 'Pedidos com data e endereço de encontro, acompanhados por quem pede e por quem recebe.' },
            { title: 'Cadastro de livros', text: 'Foto da capa, autor, descrição, estado físico, categorias e tipos de solicitação aceitos.' },
            { title: 'Busca e filtros', text: 'Por título, categoria, tipo de solicitação, estado, cidade e instituição de ensino.' },
            { title: 'Perfis de leitores', text: 'Instituição, cidade, livros disponíveis e comentários de outros leitores.' },
            { title: 'Acessibilidade', text: 'Ajuste de tamanho de fonte e alternância de tema direto na interface.' },
            { title: 'Escolha de livros e entrega', text: 'Na troca, cada lado escolhe os livros da negociação, e o pedido registra a forma de entrega, como Correios, e informações adicionais.' },
            { title: 'Calendário e histórico', text: 'Calendário para acompanhar as datas de entrega combinadas e histórico com as solicitações já finalizadas.' },
          ],
        },
        decisions: {
          title: 'Decisões técnicas',
          items: [
            { title: 'Flutter na web', text: 'Uma única base de código com layout adaptativo: menu lateral no desktop e navegação inferior no celular.' },
            { title: 'Quarkus no back-end', text: 'APIs rápidas e leves, que cabem numa infraestrutura pequena.' },
            { title: 'Dados relacionais', text: 'Usuários, livros, instituições e localização modelados em MySQL, documentados em UML.' },
          ],
        },
        outcome: {
          title: 'Resultado',
          paragraphs: [
            'O projeto foi aprovado com nota máxima. Ele não está em produção, e o link abre um preview com dados fictícios que mostra o fluxo completo. Foi a primeira vez que construí um produto inteiro sozinha.',
          ],
        },
      },
      en: {
        name: 'LeiturAmiga',
        tagline: 'Book sharing platform',
        badge: 'Thesis · FATEC',
        year: '2024',
        summary:
          'One of my first projects: a book sharing platform I built on my own, with a Flutter front-end and a Java API. Final thesis project, graded with top marks.',
        intro:
          'One of my first projects, built on my own in Flutter and Quarkus. It is a platform for students to trade, lend and donate books.',
        meta: [
          { label: 'Type', value: 'Final thesis project' },
          { label: 'Institution', value: 'FATEC Santana de Parnaíba' },
          { label: 'Result', value: 'Top marks' },
          { label: 'Status', value: 'Preview with mock data' },
        ],
        context: {
          title: 'The problem',
          paragraphs: [
            'According to PISA 2022, half of the Brazilian students assessed performed poorly in reading, and the best results were concentrated among wealthier students. The price of books is a real barrier.',
            'LeiturAmiga connects people with books sitting on their shelves to people who want to read, starting with universities.',
          ],
        },
        role: {
          title: 'My role',
          items: [
            'Flutter interface, responsive across web and mobile.',
            'REST API in Java with Quarkus.',
            'Solution architecture and MySQL data modeling.',
            'Documentation and thesis defense.',
          ],
        },
        features: {
          title: 'Features',
          items: [
            { title: 'Trade, lend or donate', text: 'Each book shows which sharing options it accepts, and readers pick one when making a request.' },
            { title: 'Requests & notifications', text: 'Requests with a meeting date and address, tracked by both the requester and the owner.' },
            { title: 'Adding books', text: 'Cover photo, author, description, physical condition, categories and accepted request types.' },
            { title: 'Search & filters', text: 'By title, category, request type, state, city and school.' },
            { title: 'Reader profiles', text: 'School, city, available books and comments from other readers.' },
            { title: 'Accessibility', text: 'Font size adjustment and theme toggle built into the interface.' },
            { title: 'Book selection & delivery', text: 'In a trade, each side picks the books involved, and the request records the delivery method, such as mail, plus any extra notes.' },
            { title: 'Calendar & history', text: 'A calendar to keep track of agreed delivery dates and a history of completed requests.' },
          ],
        },
        decisions: {
          title: 'Technical decisions',
          items: [
            { title: 'Flutter on the web', text: 'A single codebase with an adaptive layout: side menu on desktop and bottom navigation on mobile.' },
            { title: 'Quarkus back-end', text: 'Fast, light APIs that fit on small infrastructure.' },
            { title: 'Relational data', text: 'Users, books, institutions and location modeled in MySQL and documented in UML.' },
          ],
        },
        outcome: {
          title: 'Outcome',
          paragraphs: [
            'The project was approved with top marks. It is not in production, and the link opens a preview with mock data that shows the full flow. It was the first time I built a whole product on my own.',
          ],
        },
      },
    },
  },
]

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)

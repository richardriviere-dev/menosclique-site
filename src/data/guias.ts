import { TRIAL_DAYS } from "./trial";
import { plans } from "./plans";

// Guias de decisão de compra (SEO/GEO de fundo de funil, 28/11/2026).
// Respondem, de forma direta e citável, às perguntas que quem PROCURA um sistema faz ao Google e
// às IAs ("sistema para consultório", "quanto custa", "sistema grátis", "melhor sistema para
// clínica pequena"). PRINCÍPIOS:
// - Nenhum número inventado e nenhuma afirmação sobre preço/recurso de concorrente: o mercado é
//   descrito pelos MODELOS de cobrança e pelas perguntas a fazer, nunca por valores de terceiros.
// - Preço e prazo do teste vêm SEMPRE de plans.ts e trial.ts (fonte única).
// - A primeira frase de cada guia é a resposta curta (é o trecho que as IAs citam).

const [profissional, clinica, plus] = plans;
const precoBase = `R$ ${profissional.price}`;

export interface GuiaSecao {
  h2: string;
  paras?: string[];
  bullets?: string[];
}

export interface Guia {
  slug: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  h1: string;
  h1Grad: string;
  resposta: string; // resposta curta, citável
  secoes: GuiaSecao[];
  faqs: { q: string; a: string }[];
  // Artigos do blog com a MESMA intenção de busca: o canonical deles aponta para este guia
  // (fica no site, não no arquivo do artigo, para o robô do blog não desfazer ao atualizar).
  consolida?: string[];
}

export const guias: Guia[] = [
  {
    slug: "sistema-para-consultorio",
    seoTitle: "Sistema para consultório: o que precisa ter e quanto custa — MenosClique",
    description: `Sistema para consultório com agenda, prontuário eletrônico, financeiro e documentos. A partir de ${precoBase}/mês, teste grátis de ${TRIAL_DAYS} dias sem cartão.`,
    eyebrow: "Sistema para consultório",
    h1: "Sistema para consultório:",
    h1Grad: "o essencial, sem complicação.",
    resposta: `Um bom sistema para consultório junta em um só lugar a agenda, o prontuário eletrônico, o financeiro e os documentos do paciente (receita, atestado, recibo). O MenosClique faz tudo isso pelo navegador, no computador ou no celular, a partir de ${precoBase} por mês para 1 profissional, com teste grátis de ${TRIAL_DAYS} dias sem cartão de crédito.`,
    secoes: [
      {
        h2: "O que um sistema para consultório precisa ter",
        bullets: [
          "Agenda por profissional, com encaixe, recorrência, bloqueio de horários e confirmação de presença pelo WhatsApp.",
          "Prontuário eletrônico que se adapta à sua especialidade, com histórico completo do paciente.",
          "Financeiro por atendimento: o que foi cobrado, o que foi pago e o que está pendente.",
          "Documentos prontos em PDF: receituário, atestado, termo de consentimento, contrato e recibo.",
          "Acesso pelo celular, sem instalar nada, e backup automático dos dados.",
          "Usuários com permissões diferentes para recepção, financeiro e profissional.",
        ],
      },
      {
        h2: "Como o MenosClique atende o consultório",
        paras: [
          "O MenosClique foi feito para quem quer organizar o consultório sem passar dias aprendendo um sistema. A agenda, o prontuário, o financeiro e os documentos conversam entre si: o atendimento marcado na agenda vira prontuário, cobrança e recibo sem digitar duas vezes.",
          "Receitas e atestados podem ser assinados com certificado digital ICP-Brasil em nuvem e enviados ao paciente pelo WhatsApp. Todas as funcionalidades estão em todos os planos — você escolhe apenas pelo número de profissionais.",
        ],
      },
      {
        h2: "Para quem o MenosClique é indicado",
        bullets: [
          "Consultórios individuais que ainda usam papel, planilha ou agenda do celular.",
          "Clínicas pequenas e médias, com mais de um profissional ou mais de uma unidade.",
          "Profissionais de várias especialidades: medicina, odontologia, psicologia, fisioterapia, nutrição, estética e terapias.",
        ],
      },
      {
        h2: "O que o MenosClique não faz (para você decidir certo)",
        bullets: [
          "Não tem telemedicina (consulta por vídeo).",
          "Não faz faturamento de convênios em padrão TISS nem SUS.",
          "A confirmação pelo WhatsApp é por link com mensagem pronta, não por disparo automático.",
        ],
      },
    ],
    faqs: [
      { q: "Qual o melhor sistema para consultório?", a: `O melhor é o que a sua equipe usa de verdade no dia a dia. Compare agenda, prontuário, financeiro, documentos, preço e facilidade de uso — e teste antes de assinar. O MenosClique tem teste grátis de ${TRIAL_DAYS} dias, sem cartão, com todas as funcionalidades.` },
      { q: "Quanto custa um sistema para consultório?", a: `No MenosClique, a partir de ${precoBase} por mês para 1 profissional (ou R$ ${profissional.yearPerMonth} por mês no plano anual). Todas as funcionalidades estão incluídas.` },
      { q: "Preciso instalar alguma coisa?", a: "Não. O MenosClique funciona pelo navegador, no computador e no celular, e também pode ser instalado na tela inicial do celular como um aplicativo." },
      { q: "Consigo trazer meus pacientes de outro sistema ou planilha?", a: "Sim. A migração de pacientes é assistida: a equipe ajuda você a importar os dados para começar rápido." },
    ],
  },
  {
    slug: "quanto-custa-sistema-para-clinica",
    consolida: ["quanto-custa-sistema-para-clinica"],
    seoTitle: "Quanto custa um sistema para clínica? Modelos de preço e o que perguntar — MenosClique",
    description: `Entenda como os sistemas para clínicas cobram (por profissional, por módulo, implantação) e quanto custa o MenosClique: a partir de ${precoBase}/mês com tudo incluído.`,
    eyebrow: "Preço de sistema para clínica",
    h1: "Quanto custa um sistema",
    h1Grad: "para clínica?",
    resposta: `O preço de um sistema para clínica depende de como ele cobra: por profissional, por módulo, por unidade ou com taxa de implantação. No MenosClique o preço é por número de profissionais e tudo vem incluído: ${precoBase}/mês para 1 profissional, R$ ${clinica.price}/mês para 2 e R$ ${plus.price}/mês para 4, com ${TRIAL_DAYS} dias grátis sem cartão.`,
    secoes: [
      {
        h2: "Como os sistemas para clínica costumam cobrar",
        bullets: [
          "Por profissional: o valor cresce conforme o número de profissionais que atendem.",
          "Por módulo: agenda, prontuário, financeiro ou documentos são vendidos separadamente.",
          "Por unidade: cada endereço da clínica é cobrado à parte.",
          "Taxas extras: implantação, treinamento, migração de dados ou suporte.",
          "Fidelidade: contrato com prazo mínimo e multa para cancelar.",
        ],
      },
      {
        h2: "Perguntas para fazer antes de assinar",
        bullets: [
          "O preço anunciado já inclui todas as funcionalidades, ou parte delas é paga à parte?",
          "Existe taxa de implantação, treinamento ou migração?",
          "Quanto passa a custar quando entra mais um profissional?",
          "Tem fidelidade ou multa para cancelar?",
          "Posso testar com a minha rotina real antes de pagar?",
          "Consigo exportar os meus dados se um dia quiser sair?",
        ],
      },
      {
        h2: "Quanto custa o MenosClique",
        paras: [
          `Todos os planos têm todas as funcionalidades: agenda, prontuário eletrônico, financeiro e repasse, pacotes, documentos em PDF, assinatura digital ICP-Brasil, relatórios, multi-unidade e backup. No plano anual você paga 10 mensalidades e usa 12 meses. O profissional extra no plano Clínica Plus custa R$ ${plus.extra?.price}/mês.`,
          "Não há taxa de implantação, a migração de pacientes é assistida e você pode cancelar quando quiser.",
        ],
      },
    ],
    faqs: [
      { q: "Qual o preço do MenosClique?", a: `Profissional (1 profissional): R$ ${profissional.price}/mês. Clínica (2 profissionais): R$ ${clinica.price}/mês. Clínica Plus (4 profissionais): R$ ${plus.price}/mês, mais R$ ${plus.extra?.price}/mês por profissional extra. No anual, você paga 10 mensalidades por 12 meses.` },
      { q: "O MenosClique cobra taxa de implantação?", a: "Não. Você cria a conta sozinho em poucos minutos e a migração de pacientes é assistida, sem custo extra." },
      { q: "Tem fidelidade?", a: "Não no plano mensal: você pode cancelar quando quiser. O plano anual é pago antecipadamente, à vista ou parcelado no cartão." },
      { q: "Posso testar antes de pagar?", a: `Sim. São ${TRIAL_DAYS} dias grátis com todas as funcionalidades, sem cartão de crédito.` },
    ],
  },
  {
    slug: "sistema-gratis-para-consultorio",
    consolida: ["sistema-gratis-para-clinica-vale-a-pena"],
    seoTitle: "Sistema grátis para consultório: vale a pena? — MenosClique",
    description: `Sistema grátis para consultório: o que avaliar antes de usar um plano gratuito e como testar o MenosClique ${TRIAL_DAYS} dias grátis, sem cartão, com tudo liberado.`,
    eyebrow: "Sistema grátis para consultório",
    h1: "Sistema grátis para consultório:",
    h1Grad: "vale a pena?",
    resposta: `Um sistema grátis pode servir para começar, mas vale conferir o que fica de fora: limite de pacientes, funcionalidades bloqueadas, exportação dos dados e suporte. O MenosClique não tem plano gratuito permanente: tem ${TRIAL_DAYS} dias grátis com todas as funcionalidades, sem cartão, e depois custa a partir de ${precoBase} por mês.`,
    secoes: [
      {
        h2: "O que conferir em um sistema gratuito",
        bullets: [
          "Existe limite de pacientes, de agendamentos ou de profissionais?",
          "Prontuário, financeiro e documentos estão liberados ou só a agenda?",
          "Você consegue exportar seus dados se precisar trocar de sistema?",
          "Os dados de saúde dos pacientes ficam protegidos e com backup, como pede a LGPD?",
          "Quem responde quando algo dá errado?",
        ],
      },
      {
        h2: "Grátis para sempre ou teste grátis?",
        paras: [
          "Um plano grátis para sempre costuma ser a porta de entrada para um plano pago. Um teste grátis completo mostra o sistema inteiro funcionando com a sua rotina, para você decidir com segurança.",
          `No MenosClique você testa ${TRIAL_DAYS} dias com tudo liberado — agenda, prontuário, financeiro, documentos e assinatura digital — sem informar cartão. Se gostar, escolhe o plano; se não, a conta simplesmente não é cobrada.`,
        ],
      },
    ],
    faqs: [
      { q: "Existe sistema para consultório totalmente grátis?", a: "Existem planos gratuitos, geralmente com limites de uso ou de funcionalidades. Antes de colocar os dados dos pacientes, confira limites, exportação de dados, segurança e suporte." },
      { q: "O MenosClique é grátis?", a: `O MenosClique tem ${TRIAL_DAYS} dias grátis com todas as funcionalidades, sem cartão de crédito. Depois, os planos começam em ${precoBase} por mês.` },
      { q: "Preciso de cartão de crédito para testar?", a: "Não. O teste grátis não pede cartão." },
    ],
  },
  {
    slug: "melhor-sistema-para-clinica-pequena",
    seoTitle: "Melhor sistema para clínica pequena: como escolher — MenosClique",
    description: `Como escolher o melhor sistema para clínica pequena: critérios, perguntas e uma opção simples com tudo incluído a partir de ${precoBase}/mês. Teste ${TRIAL_DAYS} dias grátis.`,
    eyebrow: "Sistema para clínica pequena",
    h1: "Como escolher o melhor sistema",
    h1Grad: "para clínica pequena.",
    resposta: `Para uma clínica pequena, o melhor sistema é o que a equipe aprende rápido, junta agenda, prontuário, financeiro e documentos num só lugar e tem preço previsível. O MenosClique foi feito para isso: tudo incluído em todos os planos, a partir de ${precoBase}/mês, com teste grátis de ${TRIAL_DAYS} dias sem cartão.`,
    secoes: [
      {
        h2: "5 critérios para escolher",
        bullets: [
          "Simplicidade: a recepção consegue usar no primeiro dia, sem treinamento longo?",
          "Tudo junto: agenda, prontuário, financeiro e documentos conversam entre si?",
          "Preço previsível: quanto custa hoje e quanto vai custar quando a clínica crescer?",
          "Acesso no celular, sem instalar nada, e backup automático.",
          "Teste real antes de pagar e ajuda para trazer os pacientes do sistema antigo.",
        ],
      },
      {
        h2: "Por que o MenosClique combina com clínica pequena",
        bullets: [
          "Feito para exigir menos cliques: a equipe aprende em minutos.",
          "Todas as funcionalidades em todos os planos — escolha só pelo número de profissionais.",
          `Preço transparente: ${precoBase}/mês (1 profissional), R$ ${clinica.price}/mês (2) e R$ ${plus.price}/mês (4).`,
          "Cresce junto: multi-unidade, permissões por cargo e repasse aos profissionais.",
          "Assinatura digital ICP-Brasil em receitas e atestados, com envio pelo WhatsApp.",
        ],
      },
    ],
    faqs: [
      { q: "Qual o melhor sistema para clínica pequena?", a: `Não existe um único melhor para todas: compare simplicidade, recursos incluídos, preço e suporte, e teste antes. O MenosClique é uma opção pensada para clínicas pequenas, com tudo incluído a partir de ${precoBase}/mês e ${TRIAL_DAYS} dias grátis.` },
      { q: "Clínica pequena precisa de prontuário eletrônico?", a: "Sim, é o jeito mais seguro de guardar o histórico do paciente, com backup e controle de acesso — e economiza tempo em todo atendimento." },
      { q: "O sistema funciona para mais de uma especialidade na mesma clínica?", a: "Sim. O prontuário do MenosClique é personalizável por especialidade, então cada profissional usa o modelo da sua área." },
    ],
  },
];

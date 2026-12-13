export type Service = {
  title: string;
  description: string;
  
  icon: string;
};

export const services: Service[] = [
  {
    title: "Limpeza básica",
    description: "limpeza geral de superficies, tirar pó, aspirar, limpeza do chão,cozinha e casa de banho.",
    
    icon: "sparkles",
  },
  {
    title: "Limpeza profunda",
    description: "limpeza detalhada de chão e paredes para casas que necessitam de mais atenção e com uso frequente.",
    
    icon: "layers",
  },
  {
    title: "Limpeza pós obra",
    description: "limpeza detalhada para um novo lar, casas de aluguer ou espaço para o próximo ocupante.",
    
    icon: "hard-hat",
  },
  {
    title: "Escitórios",
    description: "limpeza confiada de escritórios, lojas, studios e outros espaços profissionais.",
    
    icon: "building",
  },
  
  
  {
    title: "Serviços extra",
    description: "forno, geleira, janelas, tapetes, cortinas e outros serviços que necessitem de atenção.",
    
    icon: "plus",
  },
];

export const testimonials = [
  {
    quote: "Boa noite.Muito obrgada pela limpeza perfeita que fazem.",
    name: "Anilza",
    role: "Residência",
  },
  {
    quote: "Profissional, cuidadoso e fácil de contactar. Voltaria a contratar os serviços da Bambela Clean.",
    name: "Halima S.",
    role: "Cliente residencial",
  },
  {
    quote: "Sem complicações nem preocupações apenas um espaço limpo e um serviço de excelência.",
    name: "Priscila",
    role: "Cliente residencial",
  },
];


export const faqs = [
  {
    question: "Posso personalizar a lista de tarefas de limpeza?",
    answer:
      "Sim. Diga-nos quais são as suas prioridades e adaptaremos o serviço às suas necessidades, dando especial atenção às áreas que considera mais importantes.",
  },
  {
    question: "A equipa traz os seus próprios produtos de limpeza?",
    answer:
      "Sim. A nossa equipa pode levar os produtos e equipamentos necessários para o serviço contratado. Informe-nos caso prefira produtos ecológicos ou hipoalergénicos.",
  },
  {
    question: "Posso contratar um serviço de limpeza pontual?",
    answer:
      "Claro! A Bambela Clean disponibiliza serviços de limpeza pontuais e agendamentos regulares, sujeitos à disponibilidade.",
  },
  {
    question: "Também fazem limpeza de escritórios e espaços comerciais?",
    answer:
      "Sim. Prestamos serviços de limpeza para escritórios, lojas, estúdios e outros espaços comerciais.",
  },
  {
    question: "Quais são as zonas abrangidas pelos vossos serviços?",
    answer:
      "A Bambela Clean presta serviços na cidade e provincia de Maputo.",
  },
  {
    question: "Qual é a política de cancelamento e reagendamento?",
    answer:
      "Para cancelar ou reagendar um serviço, deverá contactar a nossa equipa com antecedência, de acordo com a nossa política de cancelamento.",
  },
];


export const contact = {
  phone: "+258 84 698 4353",
  email: "bambelacleann@gmail.com",
  address: "Matola, Moçambique",
  instagram: "@bambelaclean",
  facebook: "#",
  whatsapp: "+258 82 398 2144",
};
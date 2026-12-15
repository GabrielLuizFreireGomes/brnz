export const projects = [
  {
    slug: 'identidade-brnz',
    title: 'BRNZ em movimento',
    service: 'Identidade visual e motion design',
    lead: 'O logotipo ganha profundidade e responde ao movimento de quem visita a página.',
    sections: [
      [
        'O desenho',
        'O b nasce de um círculo. O r e o n repetem a mesma curva. No fim da palavra, o z quebra o ritmo com uma diagonal. Cada curva e cada quina precisavam sobreviver à passagem para o 3D.',
      ],
      [
        'A passagem para o volume',
        'Seguimos o traço de cada letra com um perfil em relevo. As quatro giram em sequência e se alinham. Uma faixa de luz cruza o azul e revela as bordas do metal.',
      ],
      [
        'A marca em cada tela',
        'Na abertura, o navegador calcula os reflexos em tempo real. Mova o ponteiro ou deslize o dedo sobre a marca para mudar o ângulo. Quando o aparelho pede menos movimento, as letras já aparecem no lugar.',
      ],
    ],
    credits: 'Identidade do estúdio, animação em tempo real e desenvolvimento para a web.',
  },
  {
    slug: 'workspace',
    title: 'BRNZ Workspace',
    service: 'Produto digital e interface',
    lead: 'Quando as versões de uma peça se espalham por conversas, fica difícil saber qual delas precisa de aprovação.',
    sections: [
      [
        'O pedido',
        'A visão geral reúne o que entrou em produção e o que depende de uma resposta do cliente. As telas mostram dados de demonstração.',
      ],
      [
        'A revisão',
        'Na área de design, a peça em revisão fica junto das ações de aprovação e ajuste. No celular, o conteúdo ocupa a largura da tela para deixar os detalhes visíveis.',
      ],
      [
        'O acompanhamento',
        'A área de resultados separa o acompanhamento do site das tarefas de produção. Na página inicial, experimente revisar uma peça ou abra as telas de demonstração para conhecer o fluxo inteiro.',
      ],
    ],
    credits: 'Produto próprio da BRNZ. Interface para computador e celular.',
  },
];

export const guides = [
  {
    slug: 'identidade-visual',
    id: 'identidade',
    title: 'Identidade visual',
    lead: 'Uma marca precisa funcionar na fachada da loja, no avatar do Instagram e na primeira cena de um vídeo.',
    sections: [
      [
        'Como começa',
        'Traga o nome do negócio, o público que você atende e dois lugares onde a marca vai aparecer. Se já tiver um logo, envie a versão que usa hoje e conte o que precisa manter.',
      ],
      [
        'O que você recebe',
        'A proposta pode incluir logotipo, paleta, tipografia e manual de uso. Combinamos as aplicações prioritárias, como foto de perfil ou modelo de post, antes de fechar o escopo.',
      ],
      [
        'Como avaliar a proposta',
        'Confira se o símbolo continua reconhecível em tamanho pequeno e em uma cor só. Veja a marca sobre uma foto e sobre fundo liso. Esses testes ajudam a decidir antes de produzir as peças.',
      ],
    ],
    related: 0,
  },
  {
    slug: 'edicao-de-reels',
    id: 'video',
    title: 'Edição de Reels',
    lead: 'De uma gravação longa a uma ideia que cabe em um vídeo vertical, com cortes, ritmo e legendas.',
    sections: [
      [
        'O que enviar',
        'Mande os arquivos originais, a mensagem principal e o destino do vídeo. Se houver uma frase que precisa entrar inteira, indique em que minuto ela aparece.',
      ],
      [
        'Como montamos',
        'Selecionamos a abertura e organizamos as falas. Ajustamos o corte para a imagem acompanhar a ação e posicionamos as legendas longe dos controles do aplicativo.',
      ],
      [
        'E se eu ainda não gravei?',
        'Podemos combinar a captação à parte. Conte onde será a gravação, quantos vídeos pretende publicar e se precisa de versões para outras plataformas.',
      ],
    ],
    related: 0,
  },
  {
    slug: 'landing-pages',
    id: 'digital',
    title: 'Sites e landing pages',
    lead: 'Uma página para quem acabou de descobrir o seu negócio entender a oferta e conseguir falar com você.',
    sections: [
      [
        'Qual formato faz sentido?',
        'Uma campanha com um único serviço pode caber em uma landing page. Quando cada serviço responde a uma dúvida diferente, vale organizar um site com páginas próprias.',
      ],
      [
        'Do celular ao computador',
        'Começamos pela pergunta que trouxe a pessoa até a página. Selecionamos exemplos, explicamos a entrega e desenhamos uma rota curta até o contato, com texto legível e imagens preparadas para cada tela.',
      ],
      [
        'Como o contato chega?',
        'Podemos abrir o WhatsApp com uma mensagem preparada a partir da escolha do visitante. Se você precisa de uma automação para organizar os pedidos, inclua essa etapa no orçamento.',
      ],
    ],
    related: 1,
  },
];
export const basePath = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const paths = [
  ...projects.map((p) => 'projetos/' + p.slug + '/'),
  ...guides.map((g) => 'servicos/' + g.slug + '/'),
];

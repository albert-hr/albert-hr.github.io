/**
 * Dados dos projetos exibidos na seção "Projetos em Destaque".
 * Para atualizar links ou trocar as prévias SVG por capturas reais (.png/.webp),
 * basta editar os campos deste array sem mexer na lógica de renderização.
 */
export const projects = [
  {
    id: 'just-do-eat',
    title: 'Just do Eat',
    featured: true,
    badge: 'Destaque',
    description:
      'Plataforma web de delivery com impacto social (modelo Parcela Amiga) que conecta clientes, restaurantes e instituições. Desenvolvida na FATEC com engenharia de requisitos, modelagem UML, autenticação multiperfil e painel administrativo.',
    stack: ['JavaScript', 'Node.js', 'MySQL', 'HTML5', 'CSS3'],
    image: './assets/images/just-do-eat.png',
    imageAlt:
      'Prévia da interface do sistema Just do Eat exibindo perfis de acesso, pedido com Parcela Amiga e entidades MySQL',
    liveUrl: 'https://justdoeat-kohl.vercel.app',
    repoUrl: 'https://github.com/albert-hr/justdoeat',
  },
];

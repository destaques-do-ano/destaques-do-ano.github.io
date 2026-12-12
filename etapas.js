/* Ordem do telão na Noite de Gala (segue o roteiro). Usado pelo telão (show.html) e pelo controle no admin. */
window.ETAPAS=[
 {id:'espera',h:'18:00',t:'Chegada (tela de espera)',tipo:'slide',e:'🎩',titulo:'Noite de Gala',sub:'Destaques do Ano 2026 · Clube Excelência da Criação'},
 {id:'v_abertura',h:'18:30',t:'Vídeo de abertura',tipo:'video'},
 {id:'boasvindas',h:'18:35',t:'Boas-vindas',tipo:'slide',e:'🎤',titulo:'Bem-vindos!',sub:'Que noite especial vamos viver juntos'},
 {id:'cb',h:'18:40',t:'Classe Bíblica',tipo:'pagina',src:'revelar.html#cb',ctl:'seq'},
 {id:'v_desb',h:'18:50',t:'Vídeo dos desbravadores',tipo:'video'},
 {id:'destaques',h:'18:55',t:'Destaques do Ano (10 destaques)',tipo:'pagina',src:'index.html?palco=0&ate=9#admin',ctl:'palco'},
 {id:'v_un1',h:'19:20',t:'Vídeo da Panda',tipo:'video'},
 {id:'v_un2',h:'19:25',t:'Vídeo de unidade 2',tipo:'video'},
 {id:'conselheiros',h:'19:30',t:'Conselheiros e Capitães',tipo:'pagina',src:'index.html?palco=10&ate=11#admin',ctl:'palco'},
 {id:'v_un3',h:'20:10',t:'Vídeo de unidade 3',tipo:'video'},
 {id:'v_un4',h:'20:15',t:'Vídeo de unidade 4',tipo:'video'},
 {id:'bb',h:'20:20',t:'Bom de Bíblia',tipo:'pagina',src:'revelar.html#bb',ctl:'cartas',f1:[5,4]},
 {id:'v_un5',h:'20:35',t:'Vídeo de unidade 5',tipo:'video'},
 {id:'un',h:'20:40',t:'Melhor Unidade',tipo:'pagina',src:'revelar.html#un',ctl:'cartas',f1:[7,6,5,4]},
 {id:'leilao_abre',h:'20:50',t:'Hora do Leilão (abertura)',tipo:'slide',e:'🔨',titulo:'Hora do Leilão!',sub:'Leilão dos Macakitos · preparem seus pontos!'},
 {id:'leilao',h:'20:50',t:'Leilão dos Macakitos',tipo:'pagina',src:'leilao.html#telao',ctl:'leilao'},
 {id:'diretoria',h:'21:40',t:'Homenagem à Diretoria',tipo:'slide',e:'🏅',titulo:'Obrigado, Diretoria!',sub:'Sem vocês, nada disso aconteceria',nomes:['Jonas','Eduarda','Vinicius','Dário','Camargo','Renato','Julio','Michele','Janinne','Henrique']},
 {id:'fim',h:'21:50',t:'Encerramento',tipo:'slide',e:'🙏',titulo:'Obrigado, crianças!',sub:'Sem vocês, nós não teríamos motivo para estar aqui. Boa noite!'}
];

// roadmap-entries.mjs — what stands in the two tables of the open roadmap, in both languages.
//
// Does:      one line for each feature: its name, one sentence, the day and the status.
//            The day is the one on which it entered the game, or the one it is expected on. Without a day the table shows a dash.
// Does not:  hold a feature that is neither in a release nor asked for by the author; tell how something in the game works, describe the scenery, or say the title of its version again. How a line is written: README.md, Open Roadmap.
// Used by:   roadmap-markup.mjs.

// newest first. The day is the one of the author's clock, not the one of GitHub
export const RELEASES = [
  {
    version: '3.7.0',
    title: ['A new beach: Arpoador', 'Praia nova: Arpoador'],
    features: [
      { name: ['Arpoador', 'Arpoador'], words: ['Surfing in Rio was born here.', 'O surfe carioca nasceu aqui.'], day: '2026-12-29', status: 'inTheGame' },
      { name: ['Night surfing', 'Surfe noturno'], words: ['The floodlight is on. The night is yours.', 'O holofote tá aceso. A noite é sua.'], day: '2026-12-29', status: 'inTheGame' },
      { name: ['The wave takes you along the beach', 'A onda te leva pela praia'], words: ['Wave after wave, you get to know Arpoador.', 'De onda em onda, você conhece o Arpoador.'], day: '2026-12-29', status: 'inTheGame' },
    ],
  },
  {
    version: '3.5.0',
    title: ['Surfing fills the screen', 'O surfe enche a tela'],
    features: [
      { name: ['Closer to the wave', 'Mais perto da onda'], words: ['You can almost taste the salt.', 'Quase dá para sentir o sal.'], day: '2026-12-29', status: 'inTheGame' },
      { name: ['The giants of Nazaré', 'As gigantes de Nazaré'], words: ['Now their size is scary.', 'Agora o tamanho assusta.'], day: '2026-12-29', status: 'inTheGame' },
      { name: ['More beach on your phone', 'Mais praia no celular'], words: ['No wave yet? Enjoy the view.', 'A onda não veio? Olha a vista.'], day: '2026-12-29', status: 'inTheGame' },
    ],
  },
  {
    version: '3.1.0',
    title: ['A new beach: Itaúna', 'Praia nova: Itaúna'],
    features: [
      { name: ['Itaúna', 'Itaúna'], words: ['The Maracanã of surfing.', 'O Maracanã do surfe.'], day: '2026-12-29', status: 'inTheGame' },
      { name: ['Every beach introduces itself', 'Cada praia se apresenta'], words: ['You arrive, and you know where you are.', 'Chegou, reconheceu.'], day: '2026-12-29', status: 'inTheGame' },
      { name: ['Surfers far out', 'Surfistas no fundo'], words: ['More people are waiting for the same wave.', 'Tem mais gente esperando a mesma onda.'], day: '2026-12-29', status: 'inTheGame' },
    ],
  },
  {
    version: '3.0.0',
    title: ['Feel the wave', 'Sinta a onda'],
    features: [
      { name: ['Improved gameplay', 'Jogabilidade aprimorada'], words: ['The wave is in your fingers.', 'A onda na ponta dos dedos.'], day: '2026-12-29', status: 'inTheGame' },
      { name: ['Learn to surf', 'Aprender a surfar'], words: ['Everything, or only what you want.', 'Tudo, ou só o que você quiser.'], day: '2026-12-29', status: 'inTheGame' },
      { name: ['Two new lessons', 'Duas aulas novas'], words: ['Find the right wave, and drop in right.', 'Achar a onda certa e descer certo.'], day: '2026-12-29', status: 'inTheGame' },
    ],
  },
  {
    version: '2.13.0',
    title: ['A woman surfer', 'Uma surfista mulher'],
    features: [
      { name: ['A woman surfer', 'Uma surfista mulher'], words: ['With a face, clothes and hair of her own.', 'Com rosto, roupas e cabelos só dela.'], day: '2026-12-29', status: 'inTheGame' },
    ],
  },
  {
    version: '2.12.0',
    title: ['A face that lives', 'Um rosto que vive'],
    features: [
      { name: ['A face that lives', 'Um rosto que vive'], words: ['On the wave and in the replay.', 'Na onda e no replay.'], day: '2026-12-28', status: 'inTheGame' },
    ],
  },
  {
    version: '2.11.0',
    title: ['Ornaments with physics', 'Ornamentos com física'],
    features: [
      { name: ['Ornaments with physics', 'Ornamentos com física'], words: ['The duck ring is the first.', 'A boia de patinho é a primeira.'], day: '2026-12-28', status: 'inTheGame' },
    ],
  },
  {
    version: '2.10.0',
    title: ['He shakes the water off sooner', 'Ele se seca mais cedo'],
    features: [
      { name: ['Drying off sooner', 'Ele se seca mais cedo'], words: ['Now you get to see it.', 'Agora dá para ver.'], day: '2026-12-28', status: 'inTheGame' },
    ],
  },
  {
    version: '2.9.0',
    title: ['He shakes the water off', 'Ele se seca'],
    features: [
      { name: ['Hair that moves', 'Cabelo em movimento'], words: ['He gets the water out of his hair, each style in its own way.', 'Ele tira a água do cabelo, cada corte do seu jeito.'], day: '2026-12-28', status: 'inTheGame' },
      { name: ['Tiger shark on two more beaches', 'Tubarão-tigre em mais duas praias'], words: ['At Zé Pequeno and Pipeline.', 'Em Zé Pequeno e Pipeline.'], day: '2026-12-28', status: 'inTheGame' },
    ],
  },
  {
    version: '2.8.0',
    title: ['Wet hair', 'Cabelo molhado'],
    features: [
      { name: ['Wet hair', 'Cabelo molhado'], words: ['Each style gets wet in its own way.', 'Cada corte molha do seu jeito.'], day: '2026-12-28', status: 'inTheGame' },
    ],
  },
  {
    version: '2.6.0',
    title: ['He gets wet', 'Ele se molha'],
    features: [
      { name: ['Wet surfer', 'Surfista molhado'], words: ['Clothes, skin, hair and beard darken and shine with water.', 'Roupa, pele, cabelo e barba escurecem e brilham com a água.'], day: '2026-12-28', status: 'inTheGame' },
      { name: ['Clothes that crease', 'Roupa que dobra'], words: ['Shirt, shorts, trunks and wetsuit follow his body.', 'Camisa, bermuda, short, sunga e colante acompanham o corpo.'], day: '2026-12-28', status: 'inTheGame' },
      { name: ['Sun and moon on the water', 'Sol e lua na água'], words: ['Their path on the sea follows the light of the hour and the clouds.', 'O rastro no mar acompanha a luz da hora e as nuvens.'], day: '2026-12-28', status: 'inTheGame' },
    ],
  },
  {
    version: '2.5.0',
    title: ['There is a shark', 'Tem tubarão'],
    features: [
      { name: ['Tiger shark', 'Tubarão-tigre'], words: ['At Cacimba do Padre.', 'Na Cacimba do Padre.'], day: '2026-12-28', status: 'inTheGame' },
    ],
  },
  {
    version: '2.4.0',
    title: ['Something silly to wear', 'Algo engraçado para usar'],
    features: [
      { name: ['Ornaments', 'Ornamentos'], words: ['Duck ring, mirror shades, snorkel and straw hat.', 'Boia de patinho, óculos espelhado, snorkel e chapéu de palha.'], day: '2026-12-28', status: 'inTheGame' },
    ],
  },
  {
    version: '2.3.0',
    title: ['Ten more ways to wear it', 'Mais dez estilos'],
    features: [
      { name: ['Five kinds of hair', 'Cinco cabelos'], words: ['Mullet, dreads, mohawk, bun and bowl cut.', 'Mullet, dreads, moicano, coque e tigelinha.'], day: '2026-12-27', status: 'inTheGame' },
      { name: ['Beards and moustaches', 'Barbas e bigodes'], words: ['Three new beards and two new moustaches.', 'Três barbas e dois bigodes novos.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '2.2.0',
    title: ['Now you see your level change', 'A troca de nível aparece'],
    features: [
      { name: ['Level change on the screen', 'Troca de nível na tela'], words: ['The new level comes to the middle of the screen, with a sound made of water.', 'O nível novo vem para o meio da tela, com som de água.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '2.1.0',
    title: ['Choose your board', 'Escolha sua prancha'],
    features: [
      { name: ['Six boards', 'Seis pranchas'], words: ['Yellow nose, Brazil, sea, sunset, hand-painted and two colours.', 'Bico amarelo, Brasil, mar, pôr do sol, grafismo e duas cores.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '2.0.0',
    title: ['Now you have to read the sea', 'Agora tem que ler o mar'],
    features: [
      { name: ['Waves all over the sea', 'Onda em todo canto'], words: ['They no longer always come up at the same spot.', 'Elas não sobem mais sempre no mesmo lugar.'], day: '2026-12-27', status: 'inTheGame' },
      { name: ['Three levels', 'Três níveis'], words: ['And none is easy.', 'E nenhum é moleza.'], day: '2026-12-27', status: 'inTheGame' },
      { name: ['Faster paddling', 'Remada mais rápida'], words: ['You get there sooner.', 'Você chega mais rápido.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.15.0',
    title: ['The whole screen on a phone', 'Tela cheia no celular'],
    features: [
      { name: ['Full screen on a phone', 'Tela cheia no celular'], words: ['By the icon on an iPhone, and at once on an Android.', 'Pelo ícone no iPhone, e direto no Android.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.14.0',
    title: ['Closer to the surfer', 'Mais perto do surfista'],
    features: [
      { name: ['New camera on a phone', 'Câmera nova no celular'], words: ['The surfer is larger, and the picture goes along with him.', 'O surfista fica maior, e a imagem vai junto com ele.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.13.0',
    title: ['Paddling follows the water', 'A remada segue a água'],
    features: [
      { name: ['New paddling', 'Remada nova'], words: ['Softer, with the board half under water.', 'Mais suave, com a prancha meio dentro da água.'], day: '2026-12-27', status: 'inTheGame' },
      { name: ['New falls', 'Vacas novas'], words: ['They follow the water now.', 'Agora elas seguem a água.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.12.0',
    title: ['Clip that!', 'Clipa isso!'],
    features: [
      { name: ['Replay on the whole screen', 'Replay na tela toda'], words: ['Your wave fills the window.', 'A sua onda ocupa a janela inteira.'], day: '2026-12-27', status: 'inTheGame' },
      { name: ['Clip that!', 'Clipa isso!'], words: ['One press makes the video, to share or to save.', 'Um toque faz o vídeo, para mandar ou guardar.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.11.0',
    title: ['He has a sense of humour', 'Ele tem humor'],
    features: [
      { name: ['He does not just sit there', 'Ele não fica parado'], words: ['He makes his own fun.', 'Ele se diverte sozinho.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.10.0',
    title: ['Challenge a friend', 'Desafie um amigo'],
    features: [
      { name: ['Challenge by link', 'Desafio por link'], words: ['Your friend goes straight into the same beach, with your points to beat.', 'Seu amigo cai direto na mesma praia, com os seus pontos para bater.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.9.0',
    title: ['Share with one press', 'Compartilhe num toque'],
    features: [
      { name: ['Share with one press', 'Compartilhar num toque'], words: ['Right after the film.', 'Logo depois do filme.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.8.0',
    title: ['A clean first wave', 'Primeira onda limpa'],
    features: [
      { name: ['Clean first wave', 'Primeira onda limpa'], words: ['Only the sea, the surfer and one hint at a time.', 'Só o mar, o surfista e uma dica por vez.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.7.0',
    title: ['New ways to take a fall', 'Novos jeitos de levar a vaca'],
    features: [
      { name: ['Eight reactions to a fall', 'Oito reações à vaca'], words: ['Each temper takes it in its own way.', 'Cada gênio leva do seu jeito.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.6.0',
    title: ['The first wave to its end', 'A primeira onda até o fim'],
    features: [
      { name: ['Guided first wave', 'Primeira onda guiada'], words: ['The game goes with a new player to the end of the wave.', 'O jogo acompanha quem está começando até o fim da onda.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.5.0',
    title: ['Your wave is a video', 'Sua onda é um vídeo'],
    features: [
      { name: ['Video of your wave', 'Vídeo da sua onda'], words: ['Upright and with sound, to send to anybody.', 'Em pé e com som, para mandar para quem quiser.'], day: '2026-12-27', status: 'inTheGame' },
      { name: ['A surfer with a temper', 'Surfista com gênio'], words: ['Hot-headed, cool or clown.', 'Esquentado, tranquilo ou palhaço.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.4.0',
    title: ['Your first wave is a barrel', 'A primeira onda é um tubo'],
    features: [
      { name: ['The first wave is a barrel', 'A primeira onda é um tubo'], words: ['Press Play and you are in the water.', 'Apertou Jogar, já está na água.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.2.0',
    title: ['Regular or goofy', 'Regular ou goofy'],
    features: [
      { name: ['Regular or goofy', 'Regular ou goofy'], words: ['You choose the foot in front.', 'Você escolhe o pé da frente.'], day: '2026-12-27', status: 'inTheGame' },
      { name: ['Pigdog', 'Pigdog'], words: ['A new move in the barrel.', 'Uma manobra nova dentro do tubo.'], day: '2026-12-27', status: 'inTheGame' },
    ],
  },
  {
    version: '1.1.0',
    title: ['A new beach: Nazaré', 'Praia nova: Nazaré'],
    features: [
      { name: ['Nazaré', 'Nazaré'], words: ['Praia do Norte, Portugal, seen from the fort, behind the crowd.', 'Praia do Norte, Portugal, vista do forte, atrás da torcida.'], day: '2026-12-26', status: 'inTheGame' },
    ],
  },
  {
    version: '1.0.0',
    title: ['The first Marola', 'O primeiro Marola'],
    features: [
      { name: ['Three beaches', 'Três praias'], words: ['Zé Pequeno, Pipeline and Cacimba do Padre, each with its own clouds.', 'Zé Pequeno, Pipeline e Cacimba do Padre, cada uma com as suas nuvens.'], day: '2026-12-26', status: 'inTheGame' },
      { name: ['Waves of every size', 'Onda de todo tamanho'], words: ['From small to giant.', 'Da pequena à gigante.'], day: '2026-12-26', status: 'inTheGame' },
      { name: ['Floater and tail slide', 'Floater e rabetada'], words: ['Two moves of the first version.', 'Duas manobras da primeira versão.'], day: '2026-12-26', status: 'inTheGame' },
      { name: ['Your mark', 'Sua nota'], words: ['It falls on the screen when the wave is over.', 'Cai na tela quando a onda acaba.'], day: '2026-12-26', status: 'inTheGame' },
      { name: ['Your surfer', 'Seu surfista'], words: ['Face, hair, clothes and colours.', 'Rosto, cabelo, roupa e cores.'], day: '2026-12-26', status: 'inTheGame' },
      { name: ['Replay and gallery', 'Replay e galeria'], words: ['Watch the move again, and keep the good ones.', 'Reveja a manobra e guarde as boas.'], day: '2026-12-26', status: 'inTheGame' },
      { name: ['Sound of the sea', 'Som do mar'], words: ['The sea, the turns, the landing and the fall.', 'O mar, as curvas, o pouso e a vaca.'], day: '2026-12-26', status: 'inTheGame' },
    ],
  },
];

// what may come: the same line as above, with the status 'proposal'
export const PROPOSALS = [];

export const STATUS_WORDS = {
  inTheGame: ['In the game', 'No jogo'],
  expected: ['Expected', 'Previsto'],
  proposal: ['Proposal', 'Proposta'],
};

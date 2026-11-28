export const WHATSAPP = '5513991969276'
export const INSTAGRAM = 'https://www.instagram.com/saludireforcoescolar/'
export const waLink = (msg = 'Olá! Vim pelo site da Saludi e gostaria de saber mais sobre as aulas de reforço escolar.') =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

export const NAV = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#faq', label: 'Dúvidas' },
]

export const SERVICES = [
  { icon: '🎯', title: 'Ensino individualizado', text: 'Cada aluno tem um plano de estudo pensado para o seu ritmo, suas dificuldades e seus pontos fortes.' },
  { icon: '💻', title: '100% online', text: 'Aulas ao vivo de onde você estiver, sem deslocamento e com todo o conforto de casa.' },
  { icon: '📚', title: 'Ensino fundamental', text: 'Reforço nas matérias do ensino fundamental, alinhado ao conteúdo trabalhado na escola.' },
  { icon: '💟', title: 'Acolhimento e carinho', text: 'Um ambiente leve e seguro, onde perguntar é bem-vindo e errar faz parte de aprender.' },
]

export const STEPS = [
  { n: '1', title: 'Converse conosco', text: 'Chame no WhatsApp e conte qual é a série e a dificuldade do aluno.' },
  { n: '2', title: 'Conheça o aluno', text: 'Entendemos o momento escolar para montar o melhor caminho de estudo.' },
  { n: '3', title: 'Aulas individuais', text: 'Encontros online e personalizados, com foco no que realmente precisa de reforço.' },
  { n: '4', title: 'Confiança crescendo', text: 'Com o tempo, vêm a segurança, a autonomia e o gosto por aprender.' },
]

export const FAQ = [
  { q: 'Para quais séries são as aulas?', a: 'As aulas são voltadas ao ensino fundamental. Chame no WhatsApp para confirmar a série e as matérias do seu filho.' },
  { q: 'As aulas são em grupo?', a: 'Não. O ensino é individualizado, ou seja, a atenção é totalmente voltada para um aluno por vez.' },
  { q: 'Como são as aulas online?', a: 'São encontros ao vivo, feitos de onde o aluno estiver. Combinamos plataforma e horários direto pelo WhatsApp.' },
  { q: 'Como faço para começar?', a: 'É só clicar em qualquer botão de WhatsApp do site e enviar uma mensagem. Respondemos para combinar os próximos passos.' },
]

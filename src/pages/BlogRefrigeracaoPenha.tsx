import { Link } from 'react-router-dom';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { companyData } from '../data/siteData';

const site = 'https://www.bcrefrigeracaosc.com.br';

interface Faq { question: string; answer: string }
interface Section { id: string; heading: string; paragraphs: string[]; list?: string[] }
interface ArticleData {
  path: string; title: string; description: string; imagePath: string; imageAlt: string;
  eyebrow: string; h1: string; lead: string; intro: string; sections: Section[]; faqs: Faq[];
  related: { to: string; label: string }[]; waText: string;
}

function ArticlePage({ data }: { data: ArticleData }) {
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: data.title,
      description: data.description, image: site + data.imagePath,
      datePublished: '2026-12-09', dateModified: '2026-12-09',
      mainEntityOfPage: site + data.path, inLanguage: 'pt-BR',
      author: { '@type': 'Organization', name: 'BC Refrigeração', url: site },
      publisher: { '@type': 'Organization', name: 'BC Refrigeração', logo: { '@type': 'ImageObject', url: site + '/bc-logo.png' } },
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: site },
        { '@type': 'ListItem', position: 2, name: data.h1, item: site + data.path },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: data.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    },
  ];
  const waUrl = `https://wa.me/554733059452?text=${encodeURIComponent(data.waText)}`;
  return (
    <>
      <EnhancedSEO title={data.title} description={data.description} canonicalPath={data.path} ogImage={site + data.imagePath} ogType="article" schema={schema} />
      <header className="bg-[#051726] text-white px-4 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto space-y-4">
          <nav aria-label="Localização nesta página" className="text-sm text-cyan-200"><Link to="/" className="underline">Início</Link> / <span aria-current="page">{data.h1}</span></nav>
          <p className="font-bold uppercase tracking-wider text-cyan-200 text-sm">{data.eyebrow}</p>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">{data.h1}</h1>
          <p className="text-slate-200 text-lg">{data.lead}</p>
        </div>
      </header>
      <article className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-16 space-y-6 text-slate-700 leading-relaxed">
        <figure className="space-y-2">
          <img src={data.imagePath} width={1200} height={675} alt={data.imageAlt} className="w-full h-auto rounded-2xl" fetchPriority="high" />
          <figcaption className="text-sm">BC Refrigeração, {companyData.address}, {companyData.neighborhood}, {companyData.city} — SC. Telefone e WhatsApp {companyData.phone}.</figcaption>
        </figure>
        <p className="text-lg">{data.intro}</p>
        {data.sections.map((s) => (
          <section key={s.id} className="space-y-3" aria-labelledby={s.id}>
            <h2 id={s.id} className="text-2xl font-bold text-[#051726]">{s.heading}</h2>
            {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            {s.list && (
              <ul className="list-disc pl-6 space-y-2">
                {s.list.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        ))}
        <section className="space-y-3" aria-labelledby="perguntas-frequentes">
          <h2 id="perguntas-frequentes" className="text-2xl font-bold text-[#051726]">Perguntas frequentes</h2>
          {data.faqs.map((f) => (
            <div key={f.question} className="space-y-1">
              <h3 className="text-lg font-bold text-[#051726]">{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </section>
        <section className="space-y-3" aria-labelledby="atendimento-bc">
          <h2 id="atendimento-bc" className="text-2xl font-bold text-[#051726]">Atendimento da BC Refrigeração em Penha e região</h2>
          <p>A BC Refrigeração atende a partir da sede na {companyData.address}, no Centro de Penha — SC, CEP {companyData.zip}, com refrigeração residencial, comercial e industrial: conserto de geladeiras, lava e seca, ar-condicionado, câmara frigorífica, walk-in cooler, beer cave, chiller, container reefer, máquinas de gelo e de sorvete, chopeiras, sistema RAK e loja de peças. O horário publicado no site é de segunda a sexta, das 08:00 às 18:00, e sábado, das 08:00 às 12:00, com emergências pelo WhatsApp. Disponibilidade, condições de orçamento, peças e garantia devem ser confirmadas diretamente com a equipe para cada equipamento e local de atendimento.</p>
          <p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline text-[#0E537B]">Chamar a BC Refrigeração no WhatsApp {companyData.phone}</a>
            {' · '}
            <a href={companyData.phoneLink} className="font-bold underline text-[#0E537B]">Ligar agora</a>
            {' · '}
            <Link to="/contato" className="font-bold underline text-[#0E537B]">Página de contato e orçamentos</Link>
          </p>
          <ul className="list-disc pl-6 space-y-2">
            {data.related.map((r) => (
              <li key={r.to}><Link to={r.to} className="font-bold underline text-[#0E537B]">{r.label}</Link></li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}

const geladeira: ArticleData = {
  path: '/blog/geladeira-nao-gela-penha-sc-o-que-fazer',
  title: 'Geladeira não gela em Penha SC: o que verificar antes de chamar o técnico',
  description: 'Geladeira parou de gelar em Penha? Veja verificações seguras, sinais de defeito no compressor, termostato e vedação, e quando chamar a BC Refrigeração.',
  imagePath: '/geladeira-nao-gela-penha.svg',
  imageAlt: 'Técnico de refrigeração medindo a temperatura de uma geladeira aberta em uma cozinha, com logo, telefone e endereço da BC Refrigeração de Penha no rodapé da imagem.',
  eyebrow: 'Refrigeração residencial • Penha — SC',
  h1: 'Geladeira não gela em Penha: o que fazer',
  lead: 'Antes de trocar a geladeira ou mexer no sistema de refrigeração, vale separar o que é ajuste simples do que exige diagnóstico técnico — sem colocar os alimentos, nem você, em risco.',
  intro: 'Quando a geladeira para de gelar em Penha, o problema pode estar em coisas simples, como porta mal vedada, termostato desregulado ou excesso de gelo bloqueando a circulação do ar, mas também pode indicar defeito em compressor, placa, sensor, ventilador ou vazamento no circuito frigorífico. Este guia mostra as verificações seguras que qualquer pessoa pode fazer, os sinais que pedem um técnico de refrigeração e como preparar as informações que agilizam o atendimento da BC Refrigeração, no Centro de Penha, para residências e comércios da cidade e da região.',
  sections: [
    {
      id: 'primeiras-verificacoes',
      heading: 'Primeiras verificações seguras, sem abrir o equipamento',
      paragraphs: [
        'Comece pelo básico: confirme se há energia na tomada, se o disjuntor não desarmou e se a luz interna acende ao abrir a porta. Verifique se o controle de temperatura não foi girado por engano para o mínimo ou para a posição de desligado, algo comum depois de uma limpeza ou quando crianças mexem no painel. Observe também se a porta fecha por completo: potes encostando na prateleira, garrafas altas na porta e borracha de vedação ressecada ou suja deixam o ar frio escapar e fazem o motor trabalhar sem conseguir baixar a temperatura.',
        'Um teste simples da vedação é fechar a porta prendendo uma folha de papel e puxar devagar em vários pontos do contorno. Se a folha sai sem resistência em algum trecho, a borracha pode estar deformada ou a porta desalinhada. Limpe a borracha com pano úmido e confira se não há restos de alimento impedindo o fechamento. Evite abrir a porta repetidas vezes durante o diagnóstico: cada abertura troca o ar frio por ar quente e úmido do litoral, o que atrasa a recuperação da temperatura e pode confundir a avaliação.',
      ],
      list: [
        'Tomada, disjuntor e luz interna funcionando',
        'Termostato ou painel fora da posição mínima ou desligada',
        'Porta fechando por completo, sem potes ou garrafas travando',
        'Borracha de vedação limpa, íntegra e aderindo em todo o contorno',
        'Saídas de ar internas livres, sem alimentos encostados nas grades',
        'Parte traseira afastada da parede, com ventilação para o condensador',
      ],
    },
    {
      id: 'sinais-de-defeito',
      heading: 'Sinais que indicam defeito e pedem diagnóstico técnico',
      paragraphs: [
        'Se o motor fica ligado o tempo todo e mesmo assim a temperatura não baixa, pode haver perda de eficiência do compressor, falta de fluido refrigerante por vazamento, condensador sujo ou ventilador parado. Se, ao contrário, a geladeira fica silenciosa por longos períodos e os alimentos esquentam, as suspeitas incluem termostato, sensor de temperatura, placa eletrônica ou relé de partida. Estalos repetidos na parte traseira, sem o motor embalar, são um sintoma clássico de dificuldade de partida do compressor e não devem ser ignorados, porque as tentativas seguidas podem agravar o defeito.',
        'Gelo acumulado em excesso no fundo do freezer, água escorrendo para dentro do refrigerador ou poça embaixo do aparelho apontam para problemas de degelo ou de dreno entupido. Nos modelos frost free, o degelo é automático e depende de resistência, sensor e placa trabalhando em conjunto; quando um deles falha, o gelo bloqueia a passagem do ar frio para a parte inferior e a geladeira parece ter parado de gelar, mesmo com o freezer aparentemente frio. Nesses casos, desligar por algumas horas pode até fazer voltar a gelar temporariamente, mas o defeito retorna se a causa não for corrigida.',
        'Não tente recarregar gás, furar tubulação ou trocar peças do circuito frigorífico por conta própria. O sistema trabalha pressurizado, o fluido refrigerante exige recolhimento e manuseio adequados, e um reparo sem localizar a causa costuma sair mais caro depois. O diagnóstico correto mede temperaturas, correntes e pressões, testa componentes elétricos e só então define se vale reparar, qual peça é necessária e quais são as condições do serviço.',
      ],
    },
    {
      id: 'alimentos-e-urgencia',
      heading: 'Como proteger os alimentos enquanto decide',
      paragraphs: [
        'Enquanto avalia o problema, mantenha a porta fechada o máximo possível e transfira os itens mais perecíveis — carnes, laticínios, medicamentos que exigem refrigeração — para a geladeira de um vizinho, para uma caixa térmica com gelo ou para o freezer, se ele ainda estiver frio. Evite provar alimentos para testar se estragaram: quando há dúvida sobre o tempo fora da temperatura adequada, o mais seguro é descartar, principalmente carnes e preparações prontas. Anote há quanto tempo percebeu a falha, se houve queda de energia, barulhos diferentes ou água no chão; essas informações ajudam muito o técnico a chegar já com as hipóteses e peças mais prováveis.',
        'Em Penha, a maresia e a umidade do litoral também merecem atenção: a corrosão ataca tubulações, condensadores e contatos elétricos mais rápido do que em cidades do interior, e poeira acumulada na grade traseira reduz a troca de calor justamente nos dias mais quentes. Manter a parte traseira limpa, com o aparelho desligado da tomada, e garantir espaço para o ar circular são cuidados simples que prolongam a vida útil da geladeira no Centro, no Gravatá, no Praia Alegre, no Armação e nos demais bairros atendidos.',
      ],
    },
    {
      id: 'quando-chamar',
      heading: 'Quando chamar a BC Refrigeração em Penha e região',
      paragraphs: [
        'Chame um técnico se a geladeira não recuperar a temperatura depois das verificações básicas, se o motor fizer estalos repetidos, se houver gelo excessivo, vazamento de água, cheiro de queimado ou se o freezer gelar e a parte inferior não. A BC Refrigeração realiza conserto de geladeiras a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha, e atende também Balneário Piçarras, Navegantes, Itajaí, Barra Velha e outras cidades da região, conforme a disponibilidade confirmada no contato. Envie pelo WhatsApp (47) 3305-9452 a marca e o modelo do aparelho, o bairro ou a cidade, uma foto da etiqueta interna e a descrição do sintoma: isso agiliza a triagem e o orçamento.',
      ],
    },
  ],
  faqs: [
    { question: 'Geladeira ligada, mas não gela: qual é a causa mais comum?', answer: 'Não há uma única causa: porta mal vedada, termostato desregulado, gelo bloqueando a circulação do ar, ventilador parado, defeito de degelo, placa, sensor, compressor ou vazamento de fluido refrigerante estão entre as possibilidades. As verificações de tomada, termostato, vedação e saídas de ar resolvem os casos simples; persistindo o sintoma, é necessário diagnóstico técnico com medições.' },
    { question: 'Desligar a geladeira por algumas horas resolve?', answer: 'Em aparelhos com gelo acumulado por falha de degelo, desligar pode derreter o gelo e fazer gelar de novo por um tempo, mas o problema tende a voltar se resistência, sensor, dreno ou placa estiverem com defeito. Serve como medida emergencial para proteger alimentos, não como reparo definitivo.' },
    { question: 'Vale a pena consertar ou é melhor trocar a geladeira?', answer: 'Depende do defeito, da idade e do estado geral do aparelho. Defeitos de vedação, termostato, ventilador e degelo costumam ter reparo viável; já compressor e vazamentos extensos exigem avaliação mais cuidadosa. O técnico deve apresentar o diagnóstico e as condições do serviço para você decidir com informação, sem compromisso assumido antes da avaliação.' },
    { question: 'A BC Refrigeração atende conserto de geladeira fora de Penha?', answer: 'Sim, o atendimento parte da sede no Centro de Penha e alcança cidades da região, como Balneário Piçarras, Navegantes, Itajaí e Barra Velha, entre outras listadas no site. Confirme a disponibilidade para o seu endereço pelo telefone e WhatsApp (47) 3305-9452.' },
    { question: 'O que devo informar ao pedir atendimento?', answer: 'Marca e modelo da geladeira, bairro ou cidade, há quanto tempo ela parou de gelar, se o motor liga, se há estalos, gelo excessivo ou água no chão. Uma foto da etiqueta interna do aparelho ajuda a identificar o modelo e as peças compatíveis.' },
  ],
  related: [
    { to: '/servicos/conserto-geladeiras', label: 'Conserto de geladeiras — página do serviço' },
    { to: '/servicos/loja-de-pecas', label: 'Loja de peças para refrigeração em Penha' },
    { to: '/refrigeracao/penha/centro', label: 'Refrigeração no Centro de Penha' },
    { to: '/refrigeracao/balneario-picarras', label: 'Refrigeração em Balneário Piçarras' },
    { to: '/blog/manutencao-preventiva-camara-frigorifica-penha-sc', label: 'Manutenção preventiva de câmara frigorífica para comércios' },
  ],
  waText: 'Olá! Minha geladeira parou de gelar e li o guia no site da BC Refrigeração. Podem me ajudar com um orçamento?',
};

const camara: ArticleData = {
  path: '/blog/manutencao-preventiva-camara-frigorifica-penha-sc',
  title: 'Manutenção preventiva de câmara frigorífica em Penha SC: guia para comércios',
  description: 'Guia de manutenção preventiva de câmara frigorífica e walk-in cooler em Penha para restaurantes, mercados e pousadas: checklist, sinais de alerta e atendimento BC.',
  imagePath: '/manutencao-camara-frigorifica-penha.svg',
  imageAlt: 'Técnico inspecionando o evaporador de uma câmara frigorífica comercial com prateleiras de alimentos, com logo, telefone e endereço da BC Refrigeração de Penha no rodapé da imagem.',
  eyebrow: 'Refrigeração comercial • Penha — SC',
  h1: 'Manutenção preventiva de câmara frigorífica em Penha',
  lead: 'Para restaurantes, mercados, pousadas, peixarias e distribuidoras, a câmara fria parada significa mercadoria em risco. A prevenção organiza o que a equipe pode observar todo dia e o que deve ficar com o técnico.',
  intro: 'Quem trabalha com alimentos em Penha e região sabe que a câmara frigorífica não pode parar em plena operação: um fim de semana de alta temporada, um carregamento de pescado ou o estoque de um mercado inteiro dependem da temperatura estável. A manutenção preventiva de câmara frigorífica e walk-in cooler reduz paradas inesperadas, ajuda a identificar desgaste antes da quebra e mantém o equipamento trabalhando sem esforço desnecessário. Este guia reúne o checklist de observação diária da equipe, os itens que exigem visita técnica e os sinais de alerta que justificam chamar a BC Refrigeração, com sede no Centro de Penha, antes que o problema vire perda de mercadoria.',
  sections: [
    {
      id: 'checklist-diario',
      heading: 'Checklist diário que a própria equipe pode fazer',
      paragraphs: [
        'A prevenção começa com registro: anotar a temperatura do painel em horários definidos, sempre nos mesmos momentos do dia, cria um histórico que revela desvios lentos antes que eles virem emergência. Uma câmara que antes mantinha a temperatura com folga e passa a trabalhar no limite, mesmo sem alarme, está avisando que algo mudou — sujeira no condensador, vedação da porta comprometida, excesso de mercadoria bloqueando o fluxo de ar ou início de falha em algum componente.',
        'A organização interna também é manutenção. Mercadorias encostadas no evaporador ou empilhadas até o teto impedem a circulação do ar frio e criam pontos quentes dentro da câmara, mesmo com o painel mostrando a temperatura programada. Mantenha distância das saídas de ar, não bloqueie o retorno, feche a porta rapidamente durante a movimentação e verifique se a cortina de PVC, quando existir, está íntegra. Gelo excessivo no evaporador, água no piso, ruído novo nos ventiladores e porta que não veda são observações simples que devem ser comunicadas ao responsável e, se persistirem, ao técnico.',
      ],
      list: [
        'Registrar a temperatura do painel em horários fixos, todos os dias',
        'Conferir vedação da porta e funcionamento da cortina de PVC',
        'Manter mercadorias afastadas do evaporador e das saídas de ar',
        'Observar gelo excessivo, água no piso e ruídos novos',
        'Evitar porta aberta durante carga, descarga e inventário',
        'Comunicar qualquer desvio de temperatura ao responsável no mesmo dia',
      ],
    },
    {
      id: 'visita-tecnica',
      heading: 'O que a visita técnica preventiva deve inspecionar',
      paragraphs: [
        'Na visita técnica, o profissional avalia o conjunto: unidade condensadora, evaporador, ventiladores, sistema de degelo, drenos, quadro elétrico, sensores e controlador de temperatura. A limpeza do condensador é um dos itens mais importantes, principalmente no litoral, onde maresia, poeira e gordura de cozinha se acumulam nas aletas e obrigam o compressor a trabalhar mais quente e por mais tempo. Também são verificados sinais de vazamento, estado das tubulações e do isolamento, fixações, vibrações anormais e o comportamento do equipamento durante um ciclo completo de refrigeração e degelo.',
        'O resultado de uma boa preventiva é um relatório claro do estado da câmara: o que está normal, o que merece monitoramento e o que deve ser corrigido antes da próxima temporada. Com isso, o comércio planeja paradas programadas em dias de menor movimento, em vez de enfrentar a quebra no pior momento. A frequência ideal das visitas depende do tipo de operação, do ambiente e do histórico do equipamento, e deve ser combinada com a equipe técnica conforme a realidade de cada cliente — restaurantes e peixarias de Penha, por exemplo, têm ritmos e cargas térmicas bem diferentes de um estoque seco com câmara de resfriados.',
      ],
    },
    {
      id: 'sinais-de-alerta',
      heading: 'Sinais de alerta: quando não esperar a próxima preventiva',
      paragraphs: [
        'Alguns sintomas pedem atendimento corretivo imediato, sem esperar o calendário: temperatura subindo mesmo com o equipamento ligado, compressor desligando e religando em intervalos curtos, gelo tomando o evaporador, ventilador parado, alarme recorrente no controlador, cheiro de queimado, disjuntor desarmando ou água vazando para fora da câmara. Nesses casos, reduza a abertura da porta, transfira o que for possível para outro equipamento e acione o técnico informando a temperatura atual, a programada, há quanto tempo o desvio começou e o tipo de mercadoria armazenada.',
        'Também merece atenção a câmara que mantém a temperatura, mas com consumo e ruído crescentes. Compressor trabalhando sem pausa, condensador muito quente e degelos cada vez mais frequentes indicam esforço excessivo, que encurta a vida útil do conjunto e pode terminar em parada total. Corrigir a causa nessa fase costuma ser mais simples do que recuperar um sistema que já quebrou com a câmara cheia.',
      ],
    },
    {
      id: 'atendimento-regiao',
      heading: 'Câmara frigorífica e walk-in cooler em Penha e região',
      paragraphs: [
        'A BC Refrigeração atende câmara frigorífica, walk-in cooler, beer cave, chiller e refrigeração comercial e industrial a partir da Av. Antônio J. Tavares, 90, no Centro de Penha, alcançando comércios no Gravatá, no Praia Alegre, no Armação e nos demais bairros da cidade, além de Balneário Piçarras, Navegantes, Itajaí, Barra Velha e outras cidades da região listadas no site. Para pedir uma avaliação, envie pelo WhatsApp (47) 3305-9452 o tipo de comércio, o tamanho aproximado da câmara, a temperatura de trabalho e o sintoma observado. Disponibilidade, condições de orçamento, peças e garantia são confirmadas diretamente com a equipe para cada equipamento e local.',
      ],
    },
  ],
  faqs: [
    { question: 'Com que frequência devo fazer manutenção preventiva na câmara frigorífica?', answer: 'A frequência depende da intensidade de uso, do ambiente e do histórico do equipamento. Operações com abertura constante de porta, gordura de cozinha ou maresia intensa tendem a precisar de inspeções mais frequentes. O ideal é definir o plano com o técnico depois de avaliar a câmara e o tipo de comércio.' },
    { question: 'A equipe do comércio pode fazer parte da manutenção?', answer: 'Sim. Registro diário de temperatura, conferência da vedação da porta, organização das mercadorias sem bloquear o evaporador e comunicação rápida de ruídos, gelo excessivo ou água no piso são tarefas da equipe. Limpeza profunda do condensador, medições elétricas e do circuito frigorífico e ajustes de controlador devem ficar com o técnico.' },
    { question: 'Minha câmara mantém a temperatura, mas o compressor nunca desliga. É problema?', answer: 'Pode ser sinal de esforço excessivo: condensador sujo, vedação da porta comprometida, excesso de carga, ventilador fraco ou perda de eficiência do sistema. Vale agendar uma avaliação antes que o desgaste vire parada total, principalmente se o comportamento mudou em relação ao histórico do equipamento.' },
    { question: 'Vocês atendem walk-in cooler e beer cave além de câmara frigorífica?', answer: 'Sim. Além de câmara frigorífica, a BC Refrigeração trabalha com walk-in cooler, beer cave, chiller, máquinas de gelo e de sorvete, chopeiras e refrigeração comercial e industrial em Penha e região. Confirme o atendimento para o seu equipamento pelo WhatsApp (47) 3305-9452.' },
    { question: 'O que informar ao solicitar uma visita técnica?', answer: 'Tipo de comércio, cidade e bairro, tamanho aproximado da câmara, temperatura programada e a atual, há quanto tempo percebeu o desvio e se há alarme, gelo excessivo, ruído ou vazamento. Essas informações agilizam a triagem e ajudam o técnico a se preparar para a visita.' },
  ],
  related: [
    { to: '/servicos/camara-frigorifica', label: 'Câmara frigorífica — página do serviço' },
    { to: '/servicos/walk-in-cooler', label: 'Walk-in cooler em Penha e região' },
    { to: '/servicos/chiller', label: 'Chiller comercial e industrial' },
    { to: '/refrigeracao/itajai', label: 'Refrigeração em Itajaí' },
    { to: '/blog/geladeira-nao-gela-penha-sc-o-que-fazer', label: 'Geladeira não gela em Penha: o que verificar' },
  ],
  waText: 'Olá! Tenho uma câmara frigorífica e quero informações sobre manutenção preventiva com a BC Refrigeração.',
};

export function BlogGeladeiraNaoGelaPage() { return <ArticlePage data={geladeira} />; }
export function BlogManutencaoCamaraPage() { return <ArticlePage data={camara} />; }

const arCondicionado: ArticleData = {
  path: '/blog/conserto-instalacao-limpeza-ar-condicionado-penha-sc',
  title: 'Conserto, instalação e limpeza de ar-condicionado em Penha SC',
  description: 'Ar-condicionado não gela, pinga ou faz barulho em Penha? Guia completo de conserto, instalação, limpeza e manutenção com a BC Refrigeração no Centro de Penha.',
  imagePath: '/ar-condicionado-penha.svg',
  imageAlt: 'Técnico limpando e inspecionando um ar-condicionado split em residência no litoral de Penha, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Climatização • Penha — SC',
  h1: 'Conserto, instalação e limpeza de ar-condicionado em Penha',
  lead: 'Outras pessoas pesquisaram por conserto de ar-condicionado em Penha, instalação de split, limpeza e higienização e ar que não gela. Este guia reúne as respostas em um só lugar, sem promessas de preço ou prazo.',
  intro: 'Em Penha, o ar-condicionado trabalha em condições exigentes: calor, umidade e maresia aceleram a sujeira nos filtros e nas serpentinas e a corrosão na unidade externa. Quando o aparelho não gela como antes, pinga água dentro do ambiente, faz barulho, desarma o disjuntor ou exala cheiro de mofo, a causa pode estar em manutenção atrasada, instalação inadequada ou defeito em componentes como capacitor, placa, sensor, ventilador, compressor ou no circuito frigorífico. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, atende climatização residencial e comercial na cidade e na região. Este guia explica como diferenciar limpeza de conserto, o que observar antes de chamar o técnico e como preparar as informações para um orçamento mais preciso.',
  sections: [
    {
      id: 'nao-gela',
      heading: 'Ar-condicionado não gela: verificações seguras antes do conserto',
      paragraphs: [
        'Comece pelo que não exige abrir o equipamento: confira se o controle está no modo frio (cool), com temperatura abaixo da do ambiente, e não apenas no modo ventilador ou desumidificar. Verifique se os filtros estão visivelmente sujos, se cortinas, móveis ou caixas bloqueiam a saída e o retorno do ar e se portas e janelas ficam abertas durante o uso, o que sobrecarrega qualquer aparelho, principalmente em casas e comércios próximos da praia, no Gravatá, no Praia Alegre, no Armação e no Centro. Observe também a unidade externa: ela precisa de espaço livre ao redor para trocar calor; plantas, caixas, lonas ou grades muito fechadas prejudicam o funcionamento e podem fazer o sistema desligar por proteção.',
        'Se, mesmo assim, o ar sai apenas fresco ou em temperatura ambiente, se forma gelo na serpentina ou na tubulação, se a unidade externa não parte ou se o disjuntor desarma, pare de insistir ligando e desligando repetidas vezes. Esses sinais podem indicar falta de fluido refrigerante por vazamento, defeito elétrico, sensor ou placa com problema, ventilador parado ou compressor com dificuldade de partida. Recarregar gás sem localizar vazamento não resolve a causa, e mexer no circuito frigorífico ou na parte elétrica sem instrumentos e conhecimento coloca pessoas e o equipamento em risco. O diagnóstico correto mede temperaturas, pressões e correntes e testa os componentes antes de definir o reparo.',
      ],
      list: [
        'Modo frio selecionado e temperatura ajustada abaixo da ambiente',
        'Filtros limpos e sem bloqueio na saída e no retorno do ar',
        'Portas e janelas fechadas durante a climatização',
        'Unidade externa livre, sem caixas, lonas ou plantas encostadas',
        'Sem gelo na serpentina, sem cheiro de queimado e sem disjuntor desarmando',
      ],
    },
    {
      id: 'limpeza',
      heading: 'Limpeza e higienização: quando só limpar resolve — e quando não resolve',
      paragraphs: [
        'Filtro sujo reduz a vazão de ar, aumenta o esforço do aparelho e pode causar gotejamento, mau cheiro e até congelamento da serpentina. A limpeza periódica dos filtros pelo usuário, conforme o manual do fabricante, é o cuidado básico. Já a higienização completa, com desmontagem parcial da unidade interna, limpeza da serpentina, da turbina, da bandeja e do dreno, é trabalho técnico, indicado quando há mofo visível, cheiro persistente ao ligar, poeira acumulada além dos filtros ou queda de rendimento mesmo com filtros limpos. Em pousadas, restaurantes, lojas e clínicas de Penha e Balneário Piçarras, onde o aparelho fica ligado por muitas horas e recebe público, essa rotina merece atenção redobrada, sempre combinando frequência e condições com a equipe técnica conforme o uso real de cada ambiente.',
        'Limpeza, porém, não corrige defeito: se depois da higienização o aparelho continua sem gelar, pingando ou desligando sozinho, é sinal de que existe outra causa — dreno obstruído ou com caimento incorreto, vazamento de fluido, placa, sensor ou compressor. Por isso, ao solicitar atendimento, descreva o sintoma completo, e não apenas peça uma limpeza: informe há quanto tempo o problema começou, se houve obra, mudança de aparelho de lugar ou queda de energia, e envie fotos da etiqueta do equipamento e da instalação. Isso evita visita desnecessária e ajuda o técnico a levar ferramentas e peças prováveis.',
      ],
    },
    {
      id: 'instalacao',
      heading: 'Instalação de ar-condicionado split em Penha: o que decide o resultado',
      paragraphs: [
        'Uma instalação bem feita começa antes da furação: dimensionamento do aparelho para o tamanho e o uso do ambiente, escolha do local da unidade interna sem jogar ar direto sobre camas e mesas de trabalho, posição da unidade externa com ventilação e acesso para manutenção, ponto de dreno com caimento correto, alimentação elétrica adequada e distância entre as unidades dentro do que o fabricante permite. No litoral, suportes, parafusos e a própria carcaça sofrem com a maresia, por isso a fixação e a proteção da unidade externa merecem cuidado especial, assim como o isolamento da tubulação, que evita condensação e gotejamento em paredes e forros.',
        'Erros comuns de instalação aparecem meses depois: água pingando dentro do quarto por dreno mal posicionado, vibração e ruído por suporte inadequado, rendimento fraco por tubulação mal executada e vazamentos em conexões. Se você vai instalar um aparelho novo, mudar um split de endereço ou preparar a infraestrutura durante uma obra em Penha, Navegantes, Itajaí ou Barra Velha, peça a avaliação do local antes de comprar ou fechar o forro. A BC Refrigeração confirma disponibilidade, condições de orçamento, peças e garantia diretamente para cada equipamento e endereço, sem valores fechados por esta página.',
      ],
    },
    {
      id: 'quando-chamar-ar',
      heading: 'Quando chamar a BC Refrigeração',
      paragraphs: [
        'Chame um técnico se o ar-condicionado não gelar após as verificações básicas, se pingar água dentro do ambiente, fizer barulho novo, apresentar gelo, cheiro de queimado, erro no painel ou desligar sozinho. Para agilizar, envie pelo WhatsApp (47) 3305-9452 a marca e o modelo, a capacidade informada na etiqueta, o bairro ou a cidade, fotos das unidades interna e externa e a descrição do sintoma. O atendimento parte da sede no Centro de Penha e alcança bairros da cidade e cidades da região listadas no site, conforme disponibilidade confirmada no contato. O horário publicado é de segunda a sexta, das 08:00 às 18:00, e sábado, das 08:00 às 12:00, com emergências pelo WhatsApp.',
      ],
    },
  ],
  faqs: [
    { question: 'Ar-condicionado ligado, mas não gela: é falta de gás?', answer: 'Nem sempre. Filtro e serpentina sujos, modo de operação errado, unidade externa bloqueada, sensor, placa, capacitor, ventilador e compressor também causam esse sintoma. Quando há perda de fluido refrigerante, existe vazamento a localizar e corrigir; apenas recarregar sem encontrar a causa faz o problema voltar.' },
    { question: 'Limpeza de ar-condicionado resolve mau cheiro e gotejamento?', answer: 'Quando a causa é sujeira, mofo e dreno obstruído, a higienização completa costuma resolver. Se o gotejamento vem de caimento incorreto do dreno, isolamento falho da tubulação ou congelamento por defeito, é preciso corrigir a causa além de limpar.' },
    { question: 'Vocês instalam ar-condicionado novo e mudam aparelho de lugar?', answer: 'A BC Refrigeração atende climatização em Penha e região, incluindo avaliação para instalação e mudança de local. Envie marca, modelo, fotos do ambiente e do ponto pretendido pelo WhatsApp (47) 3305-9452 para confirmar disponibilidade e condições para o seu endereço.' },
    { question: 'A maresia de Penha danifica o ar-condicionado?', answer: 'Sim, a maresia acelera a corrosão da unidade externa, de suportes e de conexões, e a umidade favorece mofo na unidade interna. Manutenção periódica, fixação adequada e inspeção da unidade externa ajudam a prolongar a vida útil do aparelho no litoral.' },
    { question: 'O que devo informar ao pedir orçamento?', answer: 'Marca, modelo e capacidade do aparelho, bairro ou cidade, sintoma observado, há quanto tempo começou e fotos da etiqueta e da instalação. Com essas informações a equipe faz a triagem e confirma as condições do atendimento.' },
  ],
  related: [
    { to: '/servicos/ar-condicionado', label: 'Ar-condicionado — página do serviço' },
    { to: '/servicos/loja-de-pecas', label: 'Loja de peças para refrigeração e climatização' },
    { to: '/refrigeracao/penha/gravata', label: 'Refrigeração no Gravatá, em Penha' },
    { to: '/refrigeracao/balneario-picarras', label: 'Refrigeração em Balneário Piçarras' },
    { to: '/blog/geladeira-nao-gela-penha-sc-o-que-fazer', label: 'Geladeira não gela em Penha: o que verificar' },
  ],
  waText: 'Olá! Preciso de ajuda com ar-condicionado e li o guia no site da BC Refrigeração. Podem me passar um orçamento?',
};

const reefer: ArticleData = {
  path: '/blog/container-reefer-alarmou-navegantes-itajai-o-que-registrar',
  title: 'Container reefer alarmou em Navegantes e Itajaí: o que registrar antes de chamar',
  description: 'Container reefer parou ou alarmou em Navegantes, Itajaí ou Penha? Veja o que registrar do painel, setpoint e carga antes de chamar a BC Refrigeração.',
  imagePath: '/container-reefer-alarme.svg',
  imageAlt: 'Técnico verificando o painel de controle de um container reefer em pátio de contêineres, com logo, telefone e endereço da BC Refrigeração de Penha no rodapé da imagem.',
  eyebrow: 'Container reefer • Navegantes, Itajaí e Penha — SC',
  h1: 'Container reefer alarmou: o que registrar antes de chamar',
  lead: 'Quando um reefer alarma ou para de manter a temperatura, os primeiros registros do painel valem ouro: eles separam falha de equipamento, de alimentação e de setagem — e protegem a carga.',
  intro: 'A região de Navegantes e Itajaí concentra operação portuária e logística de cargas refrigeradas, e Penha está no mesmo corredor de atendimento da BC Refrigeração. Quando um container reefer apresenta alarme, desvio de temperatura ou parada do compressor, a reação mais útil não é apagar o alarme e religar repetidas vezes, mas registrar o estado do equipamento antes de qualquer intervenção. Este guia mostra o que anotar e fotografar no painel, quais verificações externas são seguras para quem opera o pátio ou o armazém e quais informações enviar para agilizar o atendimento técnico, sem inventar prazos, preços ou coberturas: disponibilidade e condições são confirmadas diretamente com a equipe para cada unidade e local.',
  sections: [
    {
      id: 'registrar-painel',
      heading: 'Registre o painel antes de apagar qualquer alarme',
      paragraphs: [
        'Fotografe a tela principal do controlador mostrando temperatura de suprimento e de retorno, setpoint programado e códigos de alarme ativos, sem limpar o histórico. Anote a data e a hora em que o desvio foi percebido, a temperatura programada para a carga e as leituras atuais, além de qualquer alarme anterior que a equipe tenha observado. Se o controlador permitir consultar o registro de eventos, fotografe também essa tela. Essas informações mostram se a temperatura subiu de forma brusca, o que sugere parada do equipamento ou falta de alimentação, ou de forma lenta, o que pode indicar perda de eficiência, gelo no evaporador, portas mal vedadas ou carga acima da capacidade de resfriamento naquele momento.',
        'Identifique a unidade com precisão: número do container, marca e modelo do equipamento de refrigeração quando visíveis na placa, tipo de carga, temperatura exigida e se o reefer está em pátio, armazém, câmara de apoio ou sobre veículo. Informe ainda se houve queda ou oscilação de energia, troca de tomada, movimentação recente da unidade ou abertura prolongada das portas para inspeção ou carregamento. Com esse conjunto, o técnico chega sabendo se deve priorizar parte elétrica, circuito frigorífico, sensores, ventiladores ou apenas a conferência da setagem.',
      ],
      list: [
        'Foto da tela principal com temperaturas, setpoint e alarmes ativos',
        'Códigos de alarme exatamente como aparecem no painel',
        'Hora em que o desvio foi percebido e leituras anteriores, se houver',
        'Número do container e identificação do equipamento reefer',
        'Tipo de carga e temperatura programada para ela',
        'Quedas de energia, troca de tomada ou movimentação recente da unidade',
      ],
    },
    {
      id: 'verificacoes-externas',
      heading: 'Verificações externas seguras para a equipe do local',
      paragraphs: [
        'Sem abrir painéis elétricos nem o compartimento do equipamento, a equipe pode confirmar o óbvio que mais causa parada: cabo conectado e íntegro, tomada energizada, disjuntor do ponto de alimentação ligado e nenhum dano visível no plugue. Verifique se as portas do container estão totalmente fechadas e vedadas, se há gelo ou sujeira impedindo o fechamento e se nada bloqueia a entrada e a saída de ar do equipamento. Observe ruídos anormais, vibração excessiva, ventiladores parados quando deveriam girar e sinais de vazamento de óleo ou água sob a unidade, sempre apenas registrando e fotografando, sem desmontar proteções.',
        'Evite procedimentos que apagam evidências ou agravam o defeito: não limpe alarmes repetidas vezes sem anotar os códigos, não altere setpoint, ventilação ou umidade por conta própria para tentar compensar o desvio e não desligue e religue a unidade em sequência rápida. Setagem errada para o tipo de carga é uma causa real de problema, mas a correção deve ser feita com a instrução de embarque ou do responsável pela carga em mãos, registrando o que estava programado antes da mudança. Se houver cheiro de queimado, faísca, cabo danificado ou disjuntor desarmando repetidamente, interrompa o uso daquele ponto de alimentação e acione os responsáveis do local e o técnico.',
      ],
    },
    {
      id: 'proteger-carga',
      heading: 'Protegendo a carga enquanto o técnico é acionado',
      paragraphs: [
        'Com o desvio confirmado, reduza aberturas de porta ao mínimo indispensável e avise imediatamente o responsável pela carga e pela operação, informando temperatura atual, programada e há quanto tempo o desvio começou. Se houver outra unidade ou câmara frigorífica disponível e a transferência for autorizada pela operação, ela deve ser planejada para manter a cadeia do frio, com registro das temperaturas na saída e na chegada. Não improvise gelo ou equipamentos domésticos dentro do container sem orientação, pois isso pode gerar umidade, contaminação e leitura enganosa dos sensores.',
        'Mantenha um registro simples e contínuo até a normalização: horários e temperaturas lidas no painel, alarmes que surgirem, intervenções feitas e quem as fez. Esse histórico ajuda o técnico no diagnóstico, ajuda a operação a decidir sobre a carga e serve de evidência do cuidado tomado. Em operações em Navegantes, Itajaí, Penha e demais cidades atendidas a partir da sede da BC Refrigeração no Centro de Penha, enviar esse registro junto com as fotos do painel pelo WhatsApp acelera a triagem.',
      ],
    },
    {
      id: 'chamar-bc-reefer',
      heading: 'Como chamar a BC Refrigeração para container reefer',
      paragraphs: [
        'Envie pelo telefone e WhatsApp (47) 3305-9452 as fotos do painel, os códigos de alarme, o número do container, o tipo de carga, a temperatura programada e a atual, a cidade e o local onde a unidade está e desde quando o desvio foi percebido. A BC Refrigeração trabalha com conserto de container reefer e refrigeração comercial e industrial a partir da Av. Antônio J. Tavares, 90, no Centro de Penha, atendendo também Navegantes, Itajaí, Balneário Piçarras, Barra Velha e outras cidades da região listadas no site. O horário publicado é de segunda a sexta, das 08:00 às 18:00, e sábado, das 08:00 às 12:00, com emergências pelo WhatsApp. Disponibilidade, condições de orçamento, peças e garantia são confirmadas diretamente com a equipe para cada equipamento e local de atendimento.',
      ],
    },
  ],
  faqs: [
    { question: 'Posso apagar o alarme do reefer e religar a unidade?', answer: 'Antes de apagar, fotografe a tela com temperaturas, setpoint e códigos de alarme e anote o horário. Apagar sem registrar destrói a informação que ajuda no diagnóstico, e religar repetidas vezes pode agravar defeitos elétricos ou do compressor. Registre primeiro e acione o responsável pela operação e o técnico.' },
    { question: 'O que devo enviar para agilizar o atendimento do container reefer?', answer: 'Fotos do painel e dos alarmes, número do container, tipo de carga, temperatura programada e atual, cidade e local da unidade, horário em que o desvio foi percebido e se houve queda de energia ou movimentação recente. Envie pelo WhatsApp (47) 3305-9452.' },
    { question: 'Temperatura subindo devagar e temperatura subindo de repente significam o mesmo?', answer: 'Não. Subida brusca costuma acompanhar parada do equipamento ou falta de alimentação. Subida lenta pode indicar perda de eficiência, gelo no evaporador, vedação das portas, excesso de carga térmica ou setagem inadequada. Por isso o histórico de leituras com horários é tão importante.' },
    { question: 'A BC Refrigeração atende reefer fora de Penha?', answer: 'Sim, o atendimento parte da sede no Centro de Penha e alcança Navegantes, Itajaí, Balneário Piçarras, Barra Velha e outras cidades da região listadas no site. Confirme a disponibilidade para o local da unidade pelo telefone e WhatsApp (47) 3305-9452.' },
    { question: 'Devo mudar o setpoint para compensar o desvio de temperatura?', answer: 'Não por conta própria. Setpoint, ventilação e umidade devem seguir a instrução da carga. Se houver suspeita de setagem errada, registre o que está programado e confirme com o responsável pela carga antes de alterar qualquer parâmetro.' },
  ],
  related: [
    { to: '/servicos/conserto-container-reefer', label: 'Conserto de container reefer — página do serviço' },
    { to: '/refrigeracao/navegantes', label: 'Refrigeração em Navegantes' },
    { to: '/refrigeracao/itajai', label: 'Refrigeração em Itajaí' },
    { to: '/blog/historia-do-transporte-refrigerado', label: 'História do transporte refrigerado' },
    { to: '/blog/manutencao-preventiva-camara-frigorifica-penha-sc', label: 'Manutenção preventiva de câmara frigorífica' },
  ],
  waText: 'Olá! Um container reefer alarmou e li o guia no site da BC Refrigeração. Vou enviar as fotos do painel para triagem.',
};

export function BlogArCondicionadoPenhaPage() { return <ArticlePage data={arCondicionado} />; }
export function BlogContainerReeferAlarmePage() { return <ArticlePage data={reefer} />; }

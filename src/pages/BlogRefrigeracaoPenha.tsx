import { Link } from 'react-router-dom';
import { EnhancedSEO } from '../components/EnhancedSEO';
import { companyData } from '../data/siteData';

const site = 'https://www.bcrefrigeracaosc.com.br';

interface Faq { question: string; answer: string }
interface Section { id: string; heading: string; paragraphs: string[]; list?: string[] }
interface ArticleData {
  path: string; title: string; description: string; imagePath: string; imageAlt: string;
  eyebrow: string; h1: string; lead: string; intro: string; sections: Section[]; faqs: Faq[];
  related: { to: string; label: string }[]; waText: string; date?: string; ogImagePath?: string;
}

function ArticlePage({ data }: { data: ArticleData }) {
  const schema = [
    {
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: data.title,
      description: data.description, image: site + (data.ogImagePath ?? '/og-bc-refrigeracao.jpg'),
      datePublished: data.date ?? '2026-12-09', dateModified: data.date ?? '2026-12-09',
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
      <EnhancedSEO title={data.title} description={data.description} canonicalPath={data.path} ogImage={site + (data.ogImagePath ?? '/og-bc-refrigeracao.jpg')} ogType="article" schema={schema} />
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

const lavaSecaNaoSeca: ArticleData = {
  path: '/blog/lava-e-seca-nao-seca-nao-centrifuga-penha-sc',
  title: 'Lava e seca não seca ou não centrifuga em Penha SC: causas e o que fazer',
  description: 'Lava e seca lava, mas não seca, não centrifuga, para no meio ou deixa a roupa encharcada em Penha? Veja causas, verificações seguras e quando chamar a BC Refrigeração.',
  imagePath: '/lava-e-seca-nao-seca-penha.svg',
  imageAlt: 'Técnico examinando uma lava e seca frontal aberta em lavanderia residencial em Penha, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Lava e seca • Penha — SC',
  h1: 'Lava e seca não seca ou não centrifuga em Penha',
  lead: 'Outras pessoas pesquisaram por lava e seca que não seca, roupa saindo encharcada, máquina que não centrifuga e conserto de lava e seca em Penha. Este guia separa ajuste de uso de defeito.',
  intro: 'A lava e seca concentra duas funções em um único tambor, por isso um sintoma aparentemente simples — a roupa sai molhada depois do ciclo completo — pode nascer na lavagem, na drenagem, na centrifugação ou na secagem propriamente dita. Em Penha, onde a umidade do litoral já dificulta secar roupa no varal em dias de chuva e maresia, a máquina parada pesa ainda mais na rotina de casas, pousadas e comércios. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, trabalha com conserto de lava e seca, incluindo atendimento a equipamentos LG e Samsung conforme as páginas do site. Este guia mostra as verificações seguras, os sinais de defeito em bomba, resistência, sensor, placa, motor e borracha da porta, e como preparar as informações para um orçamento preciso, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'roupa-encharcada',
      heading: 'Roupa encharcada: primeiro descubra em que etapa a máquina falha',
      paragraphs: [
        'Observe um ciclo com atenção e anote onde ele desvia do normal: a máquina enche e lava, mas não drena a água? Drena, mas não centrifuga ou centrifuga devagar, com a roupa ainda pesada de água? Centrifuga bem, mas a etapa de secagem termina com a roupa apenas morna e úmida? Ou ela para no meio, mostra código de erro no painel, faz barulho novo ou desarma o disjuntor? Cada resposta aponta para um conjunto diferente de causas, e essa observação, enviada junto com fotos do painel, economiza tempo de diagnóstico.',
        'Antes de concluir que é defeito, confira o uso: excesso de roupa é a causa mais comum de secagem ruim, porque a capacidade de secagem da lava e seca costuma ser menor que a de lavagem indicada na etiqueta, e o tambor cheio impede a circulação do ar quente entre as peças. Misturar tecidos muito diferentes, como jeans e toalhas com peças leves, também desequilibra a centrifugação e a secagem. Verifique ainda se o programa escolhido realmente inclui secagem, se o nível de secagem não ficou no mínimo, se a torneira de entrada está aberta e se a mangueira de drenagem não está dobrada, esmagada atrás da máquina ou instalada fora do que o manual recomenda.',
      ],
      list: [
        'Carga dentro da capacidade de secagem, não só da de lavagem',
        'Programa com secagem ativada e nível adequado ao tecido',
        'Mangueira de drenagem livre, sem dobra ou esmagamento',
        'Filtro de fiapos e tampa do filtro da bomba limpos, conforme o manual',
        'Código de erro, barulho novo ou etapa em que a máquina para anotados',
      ],
    },
    {
      id: 'nao-centrifuga',
      heading: 'Não centrifuga, treme demais ou para com água dentro',
      paragraphs: [
        'Quando a máquina não centrifuga, as suspeitas mais frequentes são drenagem incompleta, desequilíbrio da carga, defeito na bomba de drenagem, no sensor de nível, na trava da porta, no motor ou na placa eletrônica. Se restou água visível no tambor, a centrifugação pode ser bloqueada pela própria lógica de segurança do equipamento, e insistir em novos ciclos sem corrigir a drenagem não resolve. Filtro da bomba entupido com moedas, botões e fiapos é uma causa clássica — a limpeza indicada no manual, com a máquina desligada da tomada e preparo para a água que vai escorrer, pode ser feita pelo usuário com cuidado; se houver vazamento, cheiro de queimado ou código de erro persistente, interrompa o uso e chame o técnico.',
        'Trepidação excessiva, máquina andando pelo piso ou batidas fortes durante a centrifugação pedem atenção imediata: pés desnivelados, amortecedores e molas desgastados, rolamentos com folga ou carga mal distribuída estão entre as possibilidades. Continuar usando assim pode danificar o tanque, a borracha da porta e a placa. Da mesma forma, vazamento pela porta, borracha rasgada ou com mofo profundo, água embaixo da máquina e disjuntor desarmando são sinais para desligar da tomada, fechar a torneira de entrada e pedir avaliação, em vez de tentar reparos internos sem instrumentos.',
      ],
    },
    {
      id: 'nao-seca',
      heading: 'Centrifuga bem, mas não seca: resistência, sensor e circulação de ar',
      paragraphs: [
        'Se a roupa sai bem centrifugada, mas a secagem não acontece ou termina úmida, o problema pode estar no sistema de aquecimento e circulação do ar quente: resistência de secagem, termostatos e sensores de temperatura, ventilador do duto, duto obstruído por fiapos ou placa que não comanda a etapa. Fiapos acumulados no duto são especialmente importantes em máquinas que secam com frequência, como em pousadas e casas de temporada no Gravatá, no Praia Alegre, no Armação e nos demais bairros de Penha: além de prejudicar a secagem, o acúmulo sobre superfícies quentes é um risco que não deve ser ignorado.',
        'Também vale separar defeito de expectativa: tecidos grossos, carga cheia e programa curto de secagem naturalmente deixam alguma umidade, e abrir a porta no meio da etapa interrompe o processo. Se, com carga reduzida e programa completo, a roupa continuar saindo fria e úmida, ou se a máquina mostrar erro, fizer cheiro de queimado ou aquecer demais a ponto de desarmar proteções, é hora de diagnóstico técnico com medições de resistência, sensores e comandos da placa, em vez de trocar peças por tentativa.',
      ],
    },
    {
      id: 'chamar-lava-seca',
      heading: 'Quando chamar a BC Refrigeração em Penha e região',
      paragraphs: [
        'Chame um técnico se a lava e seca não drenar, não centrifugar, não secar mesmo com carga reduzida, vazar, tremer demais, mostrar código de erro recorrente ou desarmar o disjuntor. Para agilizar, envie pelo WhatsApp (47) 3305-9452 a marca e o modelo, foto da etiqueta do equipamento, o código de erro exatamente como aparece no painel, em que etapa o ciclo falha e o bairro ou a cidade. O atendimento parte da sede no Centro de Penha e alcança bairros da cidade e cidades da região listadas no site, como Balneário Piçarras, Navegantes, Itajaí e Barra Velha, conforme disponibilidade confirmada no contato. Disponibilidade, condições de orçamento, peças e garantia são confirmadas diretamente com a equipe para cada equipamento e endereço.',
      ],
    },
  ],
  faqs: [
    { question: 'Lava e seca lava, mas a roupa sai encharcada. Qual é a causa?', answer: 'Pode ser drenagem incompleta, filtro da bomba entupido, carga desequilibrada, defeito na bomba, no sensor de nível, na trava da porta, no motor ou na placa. Observar se restou água no tambor e em que etapa o ciclo para ajuda a separar as causas antes do diagnóstico técnico.' },
    { question: 'Por que a lava e seca não seca direito mesmo funcionando?', answer: 'Excesso de roupa é a causa mais comum, porque a capacidade de secagem costuma ser menor que a de lavagem. Programa sem secagem, nível mínimo, tecidos muito misturados e duto com fiapos também prejudicam. Com carga reduzida e programa completo, se continuar úmida e fria, pode haver defeito em resistência, sensor, ventilador ou placa.' },
    { question: 'Posso limpar o filtro da bomba em casa?', answer: 'A limpeza indicada no manual do fabricante, com a máquina desligada da tomada e preparo para a água que escorre, costuma ser tarefa do usuário. Se houver vazamento, código de erro persistente, cheiro de queimado ou dificuldade para abrir a tampa do filtro, pare e chame o técnico.' },
    { question: 'Vocês consertam lava e seca LG e Samsung em Penha?', answer: 'O site da BC Refrigeração tem páginas de assistência para lava e seca LG e Samsung em Penha, além do conserto de lava e seca em geral. Envie marca, modelo e sintoma pelo WhatsApp (47) 3305-9452 para confirmar o atendimento ao seu equipamento.' },
    { question: 'O que informar ao pedir orçamento de conserto?', answer: 'Marca e modelo, foto da etiqueta, código de erro do painel, etapa em que o ciclo falha, se há água no tambor, vazamento ou trepidação, e o bairro ou cidade. Com isso a equipe faz a triagem e confirma as condições do atendimento.' },
  ],
  related: [
    { to: '/conserto-lava-e-seca-penha-sc', label: 'Conserto de lava e seca em Penha — página do serviço' },
    { to: '/assistencia-lava-e-seca-lg-penha', label: 'Assistência lava e seca LG em Penha' },
    { to: '/assistencia-lava-e-seca-samsung-penha', label: 'Assistência lava e seca Samsung em Penha' },
    { to: '/blog/lava-e-seca-penha-sc-guia-completo', label: 'Guia completo de lava e seca em Penha' },
    { to: '/refrigeracao/penha/praia-alegre', label: 'Refrigeração no Praia Alegre, em Penha' },
  ],
  date: '2026-12-11',
  waText: 'Olá! Minha lava e seca não está secando/centrifugando e li o guia no site da BC Refrigeração. Podem me ajudar com um orçamento?',
};

const maquinaGelo: ArticleData = {
  path: '/blog/maquina-de-gelo-comercios-penha-sc-temporada',
  title: 'Máquina de gelo para comércios em Penha SC: preparo para a temporada',
  description: 'Bar, restaurante, pousada ou mercado em Penha: como preparar a máquina de gelo para a temporada, sinais de defeito, higiene da água e quando chamar a BC Refrigeração.',
  imagePath: '/maquina-de-gelo-comercios-penha.svg',
  imageAlt: 'Técnico inspecionando uma máquina de gelo comercial cheia de cubos em bar de praia em Penha, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Refrigeração comercial • Penha — SC',
  h1: 'Máquina de gelo para comércios em Penha na temporada',
  lead: 'Outras pessoas pesquisaram por máquina de gelo comercial, gelo para bar e restaurante e conserto de máquina de gelo em Penha. Na temporada, gelo que falta vira venda que não acontece.',
  intro: 'Em Penha e nas praias da região, a temporada muda o ritmo de bares, restaurantes, quiosques, pousadas, mercados e distribuidoras de bebidas: o consumo de gelo cresce justamente nos dias mais quentes, quando qualquer equipamento de refrigeração trabalha no limite. A máquina de gelo comercial ou industrial precisa chegar a esse período limpa, com a parte de água em ordem e produzindo no ritmo que a operação espera — e não descobrir o defeito no primeiro fim de semana cheio, no Gravatá, no Praia Alegre, no Armação ou no Centro. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, trabalha com máquinas de gelo e refrigeração comercial e industrial. Este guia mostra o preparo antes da temporada, os sinais de defeito mais comuns e o que informar ao pedir atendimento, sem inventar preços, prazos ou capacidade de produção para o seu equipamento.',
  sections: [
    {
      id: 'antes-temporada',
      heading: 'Antes da temporada: limpeza, água e teste de produção',
      paragraphs: [
        'O preparo começa pela higiene: gelo é alimento, e a máquina que ficou semanas com uso reduzido acumula limo, odores e depósitos minerais no circuito de água, no reservatório e nas superfícies que formam e armazenam os cubos. A limpeza e a sanitização devem seguir o manual do fabricante e os produtos adequados para contato com alimentos, com atenção a filtro de água, mangueiras e ao dreno, que precisa escoar livremente para não deixar água parada. Se a equipe não tem rotina definida para isso, a visita técnica antes da temporada organiza o procedimento e já inspeciona o conjunto.',
        'Depois da limpeza, teste a produção com antecedência, em dia normal de operação, e não na véspera do feriado: observe se os cubos saem formados por completo, se o ciclo de produção e desprendimento acontece sem travar, se o reservatório enche no ritmo esperado e se a máquina desliga e religa corretamente quando o depósito está cheio. Anote qualquer mudança em relação ao comportamento conhecido do equipamento — cubo fino, oco, esbranquiçado demais, produção lenta ou gelo derretendo rápido no reservatório são informações valiosas para o técnico e muito mais fáceis de resolver com o comércio ainda em ritmo baixo.',
      ],
      list: [
        'Limpeza e sanitização do circuito de água conforme o manual',
        'Filtro de água, mangueiras e dreno conferidos e livres',
        'Teste de produção com antecedência, fora do pico',
        'Cubos formados, ciclo completo sem travar e reservatório enchendo',
        'Mudanças de produção, ruído ou qualidade do cubo anotadas',
      ],
    },
    {
      id: 'sinais-defeito-gelo',
      heading: 'Sinais de defeito: produção lenta, cubo ruim, vazamento e parada',
      paragraphs: [
        'Produção que cai aos poucos costuma acompanhar sujeira e incrustação no circuito de água, filtro vencido, condensador sujo — agravado por maresia, poeira e gordura de cozinha — ou perda de eficiência do sistema frigorífico. Cubos pequenos, ocos ou que se desfazem podem indicar falta de água no ciclo, problema na distribuição de água sobre a placa formadora, válvula ou bomba com defeito, ou temperatura de trabalho inadequada. Já a máquina que para de vez, desarma o disjuntor, vaza água para fora do reservatório ou faz ruído novo nos ventiladores e no compressor pede atendimento corretivo, sem insistir em religar repetidas vezes.',
        'Também merece atenção o gelo que produz normalmente, mas derrete rápido demais no depósito: vedação da tampa ou da porta comprometida, reservatório exposto ao calor da cozinha, abertura constante em horário de pico e sensor de nível com defeito estão entre as possibilidades. Em todos esses casos, o diagnóstico correto combina inspeção do circuito de água, medições elétricas e avaliação do sistema frigorífico, em vez de trocar peças por tentativa. Enquanto aguarda o técnico, mantenha o gelo já produzido protegido, evite usar gelo de procedência duvidosa para consumo e registre há quanto tempo o sintoma começou e como a produção mudou.',
      ],
    },
    {
      id: 'operacao-temporada',
      heading: 'Durante a temporada: uso que protege o equipamento',
      paragraphs: [
        'Na operação diária, alguns cuidados simples sustentam a produção: usar a pá própria para gelo, nunca copos ou as mãos, manter a tampa ou porta do reservatório fechada entre os usos, não armazenar garrafas, alimentos ou outros itens dentro do depósito de gelo e manter o entorno da máquina livre para ventilação, sem caixas encostadas nas grades. A qualidade da água de entrada influencia diretamente a incrustação e o sabor do gelo, por isso o filtro deve ser acompanhado conforme a recomendação do fabricante e o consumo real do comércio.',
        'Se o comércio percebe que, mesmo com a máquina saudável, o gelo não acompanha a demanda dos dias de pico, o caminho é avaliar com a equipe técnica se o equipamento atual atende à operação ou se é caso de reorganizar estoque, horários de produção e apoio de câmara fria ou freezer — decisão que depende do volume real de cada bar, restaurante, pousada ou mercado, e não de promessas genéricas. A BC Refrigeração confirma disponibilidade e condições diretamente para cada equipamento e endereço, a partir da sede em Penha, atendendo também Balneário Piçarras, Navegantes, Itajaí, Barra Velha e outras cidades da região listadas no site.',
      ],
    },
    {
      id: 'chamar-maquina-gelo',
      heading: 'Quando chamar a BC Refrigeração',
      paragraphs: [
        'Chame um técnico se a máquina de gelo produzir pouco ou nada, formar cubos defeituosos, vazar, travar o ciclo, desarmar o disjuntor ou apresentar ruído e cheiro anormais — de preferência antes do pico da temporada, quando a agenda de todos os comércios da região aperta. Para agilizar, envie pelo WhatsApp (47) 3305-9452 a marca e o modelo, foto da etiqueta e do gelo produzido, o sintoma observado, há quanto tempo ele começou e o bairro ou a cidade do comércio. O horário publicado no site é de segunda a sexta, das 08:00 às 18:00, e sábado, das 08:00 às 12:00, com emergências pelo WhatsApp.',
      ],
    },
  ],
  faqs: [
    { question: 'Máquina de gelo produzindo pouco: qual é a causa mais comum?', answer: 'Sujeira e incrustação no circuito de água, filtro vencido, condensador sujo e perda de eficiência do sistema frigorífico estão entre as causas frequentes. O diagnóstico combina inspeção da parte de água, medições elétricas e avaliação do circuito frigorífico.' },
    { question: 'Preciso limpar a máquina de gelo antes da temporada?', answer: 'Sim. Gelo é alimento, e o circuito de água acumula limo, odores e depósitos minerais, principalmente após período de uso reduzido. A limpeza e a sanitização devem seguir o manual do fabricante, com atenção a filtro, mangueiras e dreno.' },
    { question: 'Cubos ocos, finos ou esbranquiçados indicam defeito?', answer: 'Podem indicar falta de água no ciclo, distribuição irregular sobre a placa formadora, válvula ou bomba com problema, incrustação ou temperatura de trabalho inadequada. Fotografar o gelo produzido ajuda muito a triagem técnica.' },
    { question: 'Vocês atendem máquina de gelo fora de Penha?', answer: 'Sim, o atendimento parte da sede no Centro de Penha e alcança Balneário Piçarras, Navegantes, Itajaí, Barra Velha e outras cidades da região listadas no site. Confirme a disponibilidade para o seu comércio pelo WhatsApp (47) 3305-9452.' },
    { question: 'O que informar ao pedir atendimento para máquina de gelo?', answer: 'Marca e modelo, foto da etiqueta e do gelo, sintoma observado, há quanto tempo começou, tipo de comércio e bairro ou cidade. Com isso a equipe faz a triagem e confirma as condições do atendimento.' },
  ],
  related: [
    { to: '/maquina-de-gelo-comercial-industrial', label: 'Máquina de gelo comercial e industrial — página do serviço' },
    { to: '/servicos/camara-frigorifica', label: 'Câmara frigorífica para comércios' },
    { to: '/chopeiras', label: 'Chopeiras em Penha e região' },
    { to: '/refrigeracao/barra-velha', label: 'Refrigeração em Barra Velha' },
    { to: '/blog/manutencao-preventiva-camara-frigorifica-penha-sc', label: 'Manutenção preventiva de câmara frigorífica' },
  ],
  date: '2026-12-11',
  waText: 'Olá! Preciso de ajuda com máquina de gelo do meu comércio e li o guia no site da BC Refrigeração. Podem me passar um orçamento?',
};

export function BlogLavaSecaNaoSecaPage() { return <ArticlePage data={lavaSecaNaoSeca} />; }
export function BlogMaquinaGeloComerciosPage() { return <ArticlePage data={maquinaGelo} />; }

const geladeiraComercial: ArticleData = {
  path: '/blog/geladeira-comercial-expositor-mercados-penha-sc',
  title: 'Geladeira comercial e expositor para mercados em Penha SC: conserto e manutenção',
  description: 'Expositor de bebidas, geladeira comercial ou balcão refrigerado perdendo temperatura em Penha? Guia de conserto, manutenção e sinais de alerta para mercados e comércios.',
  imagePath: '/geladeira-comercial-expositor-penha.svg',
  ogImagePath: '/og-geladeira-comercial-expositor-penha.jpg',
  imageAlt: 'Técnico medindo a temperatura de um expositor refrigerado de laticínios em mercado de Penha, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Refrigeração comercial • Penha — SC',
  h1: 'Geladeira comercial e expositor para mercados em Penha',
  lead: 'Outras pessoas pesquisaram por conserto de geladeira comercial, expositor de bebidas que não gela e manutenção de balcão refrigerado em Penha. Este guia reúne o que observar antes de perder mercadoria.',
  intro: 'Em mercados, mercearias, padarias, açougues, peixarias, conveniências e pousadas de Penha, a geladeira comercial e o expositor refrigerado trabalham o dia todo com porta abrindo, reposição constante e calor entrando a cada cliente. Quando o expositor de bebidas, o balcão de laticínios ou a geladeira de frios começa a perder temperatura, o prejuízo aparece rápido: produto fora da faixa adequada, cliente desistindo da compra e equipe improvisando com gelo. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, atende refrigeração comercial e industrial na cidade e na região, incluindo geladeiras, câmara frigorífica, walk-in cooler, beer cave e loja de peças. Este guia explica as verificações seguras para a equipe do comércio, os sinais de defeito que pedem diagnóstico técnico e como preparar as informações para um orçamento preciso, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'perdendo-temperatura',
      heading: 'Expositor perdendo temperatura: verificações seguras da equipe',
      paragraphs: [
        'Antes de concluir que o equipamento quebrou, confira o que a operação do dia a dia mais altera: termostato ou controlador mexido por engano, porta que não fecha por completo por causa de caixas e garrafas encostadas, borracha de vedação suja, rasgada ou descolada, cortina de ar de expositor aberto bloqueada por produtos empilhados acima da linha indicada e mercadoria encostada nas saídas e no retorno do ar frio. Em expositores abertos, comuns para bebidas e laticínios, empilhar produto além do limite quebra a cortina de ar e faz a parte da frente esquentar mesmo com o motor trabalhando normalmente.',
        'Observe também o ambiente: expositor encostado em parede sem ventilação, condensador coberto de poeira e gordura, aparelho ao lado de forno ou recebendo sol direto da vitrine no Centro, no Gravatá, no Praia Alegre ou no Armação exigem muito mais do sistema. Registre a temperatura do painel e, se houver, de um termômetro interno em horários fixos, anote desde quando o desvio começou e fotografe o painel e a etiqueta do equipamento. Não desligue e religue repetidas vezes, não gire o termostato para o máximo tentando compensar e não abra painéis elétricos nem o compartimento do motor: essas tentativas apagam sintomas importantes e podem agravar o defeito.',
      ],
      list: [
        'Controlador na temperatura programada para o tipo de produto',
        'Porta fechando por completo, com borracha limpa e íntegra',
        'Produtos sem bloquear saídas, retorno e cortina de ar do expositor',
        'Condensador livre de poeira, gordura, caixas e panos encostados',
        'Temperatura do painel registrada com horário, desde o início do desvio',
        'Foto da etiqueta do equipamento e do painel para enviar ao técnico',
      ],
    },
    {
      id: 'sinais-defeito-comercial',
      heading: 'Sinais de defeito em geladeira comercial e balcão refrigerado',
      paragraphs: [
        'Motor ligado sem pausa e temperatura subindo, gelo excessivo no evaporador, ventilador interno parado ou fazendo ruído novo, água vazando para o piso da loja, disjuntor desarmando, cheiro de queimado, compressor tentando partir com estalos repetidos e alarme recorrente no controlador são sinais para chamar o técnico sem esperar o fim do expediente. As causas possíveis incluem condensador sujo, ventiladores com defeito, sistema de degelo falhando, sensor ou placa com problema, perda de fluido refrigerante por vazamento, compressor perdendo eficiência e defeitos elétricos. Só o diagnóstico com medições de temperatura, corrente e pressão separa uma limpeza e um ajuste de uma troca de peça.',
        'Enquanto aguarda o atendimento, proteja a mercadoria: reduza a abertura das portas, transfira os itens mais perecíveis para outro equipamento refrigerado se houver, não coloque produto quente para resfriar no expositor já comprometido e avise o responsável pela loja sobre quais itens ficaram fora da temperatura adequada e por quanto tempo. Evite recarregar gás por conta própria ou contratar recarga sem localização de vazamento: se o fluido escapou, ele escapará de novo, e o comércio paga duas vezes pelo mesmo problema. O reparo correto encontra a causa, corrige, testa o ciclo completo de refrigeração e degelo e só então libera o equipamento para voltar à rotina.',
      ],
    },
    {
      id: 'manutencao-comercio',
      heading: 'Manutenção que evita a parada em plena temporada',
      paragraphs: [
        'Comércio de praia vive de temporada, e é justamente no calor, com a loja cheia e a porta abrindo sem parar, que o expositor fraco entrega o problema. A manutenção preventiva programada antes dos períodos de maior movimento inspeciona condensador, evaporador, ventiladores, drenos, vedação das portas, controlador e parte elétrica, e aponta o que deve ser corrigido com a loja em ritmo normal, não em emergência. A frequência ideal depende do tipo de operação, do ambiente e do histórico de cada equipamento, e deve ser combinada com a equipe técnica conforme a realidade do comércio — um mercado no Centro de Penha, uma conveniência em Balneário Piçarras e um restaurante em Navegantes têm cargas e ritmos bem diferentes.',
        'A equipe da loja também faz parte da manutenção: registro diário de temperatura, limpeza externa das grades conforme orientação, organização dos produtos sem bloquear o fluxo de ar, comunicação imediata de ruído novo, gelo excessivo ou água no piso. Esse histórico simples transforma uma emergência confusa em um diagnóstico rápido, porque o técnico já sabe se o desvio foi brusco ou se veio piorando ao longo de dias. Para comércios que dependem de vários equipamentos — expositor, câmara fria, walk-in cooler, beer cave, máquina de gelo e chopeira —, vale tratar a refrigeração como um conjunto, e não esperar cada aparelho quebrar separadamente.',
      ],
    },
    {
      id: 'chamar-bc-comercial',
      heading: 'Quando chamar a BC Refrigeração em Penha e região',
      paragraphs: [
        'Chame um técnico se a geladeira comercial, o expositor ou o balcão refrigerado não mantiver a temperatura após as verificações básicas, se houver gelo excessivo, vazamento de água, ruído novo, alarme recorrente ou disjuntor desarmando. Para agilizar, envie pelo WhatsApp (47) 3305-9452 o tipo de comércio, o bairro ou a cidade, fotos do equipamento, da etiqueta e do painel, a temperatura programada e a atual e desde quando o problema foi percebido. O atendimento parte da sede no Centro de Penha e alcança bairros da cidade e cidades da região listadas no site, como Balneário Piçarras, Navegantes, Itajaí e Barra Velha, conforme disponibilidade confirmada no contato. Disponibilidade, condições de orçamento, peças e garantia são confirmadas diretamente com a equipe para cada equipamento e endereço.',
      ],
    },
  ],
  faqs: [
    { question: 'Expositor de bebidas não gela como antes: é falta de gás?', answer: 'Nem sempre. Condensador sujo, produtos bloqueando a cortina de ar, vedação da porta, ventilador, degelo, sensor, placa e compressor também causam esse sintoma. Quando há perda de fluido refrigerante, existe vazamento a localizar e corrigir; recarregar sem encontrar a causa faz o problema voltar.' },
    { question: 'Posso continuar vendendo com o expositor acima da temperatura?', answer: 'Produtos perecíveis fora da faixa adequada por tempo prolongado representam risco para o cliente e para o comércio. Reduza a abertura das portas, transfira o que for possível para outro equipamento, registre temperaturas e horários e acione o técnico. Em caso de dúvida sobre a segurança de um alimento, não o comercialize.' },
    { question: 'Vocês atendem balcão refrigerado, expositor e geladeira comercial?', answer: 'Sim. Além de geladeiras, a BC Refrigeração trabalha com refrigeração comercial e industrial em Penha e região, incluindo câmara frigorífica, walk-in cooler, beer cave, chiller, máquinas de gelo e de sorvete e chopeiras. Confirme o atendimento ao seu equipamento pelo WhatsApp (47) 3305-9452.' },
    { question: 'Vale fazer manutenção preventiva antes da temporada?', answer: 'Sim. Inspecionar condensador, evaporador, ventiladores, drenos, vedações e controlador antes do período de maior movimento reduz o risco de parada com a loja cheia e permite corrigir desgastes em ritmo programado. A frequência ideal é combinada conforme o tipo de comércio e o histórico do equipamento.' },
    { question: 'O que informar ao pedir atendimento para o comércio?', answer: 'Tipo de comércio, bairro ou cidade, fotos do equipamento, da etiqueta e do painel, temperatura programada e atual, desde quando o desvio começou e se há gelo excessivo, vazamento, ruído ou alarme. Com isso a equipe faz a triagem e confirma as condições do atendimento.' },
  ],
  related: [
    { to: '/servicos/conserto-geladeiras', label: 'Conserto de geladeiras — página do serviço' },
    { to: '/servicos/walk-in-cooler', label: 'Walk-in cooler para comércios em Penha e região' },
    { to: '/servicos/camara-frigorifica', label: 'Câmara frigorífica — página do serviço' },
    { to: '/blog/manutencao-preventiva-camara-frigorifica-penha-sc', label: 'Manutenção preventiva de câmara frigorífica para comércios' },
    { to: '/refrigeracao/balneario-picarras', label: 'Refrigeração em Balneário Piçarras' },
  ],
  date: '2026-12-14',
  waText: 'Olá! Tenho uma geladeira comercial/expositor no meu comércio e li o guia no site da BC Refrigeração. Podem me ajudar com um orçamento?',
};

const chopeira: ArticleData = {
  path: '/blog/chopeira-nao-gela-bares-penha-sc-temporada',
  title: 'Chopeira não gela em Penha SC: preparo de bares e restaurantes para a temporada',
  description: 'Chopeira servindo chope quente, com espuma demais ou vazando em Penha? Guia de conserto, limpeza e preparo de bares e restaurantes para a temporada com a BC Refrigeração.',
  imagePath: '/chopeira-bares-penha-temporada.svg',
  ogImagePath: '/og-chopeira-bares-penha-temporada.jpg',
  imageAlt: 'Técnico ajustando uma chopeira profissional de balcão em bar de praia em Penha, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Chopeiras • Bares e restaurantes de Penha — SC',
  h1: 'Chopeira não gela em Penha: preparo para a temporada',
  lead: 'Outras pessoas pesquisaram por conserto de chopeira, chope quente, espuma demais e manutenção de chopeira em Penha. Este guia separa ajuste de operação de defeito do sistema frigorífico.',
  intro: 'Para bares, restaurantes, quiosques e pousadas de Penha, a chopeira é um dos equipamentos que mais aparecem no resultado da temporada: chope na temperatura certa, com espuma consistente, vende; chope quente, espumando demais ou com gosto estranho gera reclamação na mesa e desperdício no barril. Quando a chopeira não gela, congela a serpentina, vaza, faz barulho ou perde pressão, a causa pode estar na operação — barril recém-trocado e ainda quente, regulagem de pressão, torneira e linhas sem limpeza — ou em defeito do sistema de refrigeração, do termostato, do ventilador, do compressor ou de vazamento de fluido. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, atende chopeiras e refrigeração comercial na cidade e na região. Este guia mostra o que a equipe do bar pode verificar com segurança, os sinais que pedem técnico e como preparar o equipamento antes do movimento forte, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'chope-quente-espuma',
      heading: 'Chope quente ou espuma demais: verificações seguras da equipe',
      paragraphs: [
        'Comece pela operação: o barril acabou de ser trocado ou chegou quente do depósito? Barril precisa estar resfriado antes de servir bem, e trocar o barril no meio do movimento, com o novo ainda em temperatura ambiente, derruba a qualidade do chope mesmo com a chopeira perfeita. Confira se a chopeira está ligada na tomada e no disjuntor correto, se o termostato ou controlador não foi alterado, se a porta do balcão refrigerado fecha por completo e se barris, caixas e panos não estão bloqueando a ventilação do condensador. Observe se o copo está quente, recém-saído da lava-louças, o que também aumenta a espuma e passa a impressão de chope quente.',
        'Espuma excessiva, chope saindo fraco ou jato irregular também podem nascer fora da refrigeração: pressão do gás desregulada para o tipo de chope e para o comprimento da linha, torneira suja ou com vedação gasta, mangueiras e conexões com vazamento de gás e linhas sem a limpeza periódica recomendada. Registre o sintoma com precisão — quente, espumando, fraco, congelando, vazando, com gosto estranho — e desde quando ele aparece: só no primeiro chope do dia, só depois de trocar o barril, só nos horários de maior movimento ou o tempo todo. Essa descrição vale mais para o diagnóstico do que simplesmente dizer que a chopeira não gela, e deve ser enviada junto com fotos do equipamento e do painel, quando houver.',
      ],
      list: [
        'Barril resfriado antes de entrar em serviço, sem troca quente no movimento',
        'Chopeira ligada, controlador na temperatura programada e porta vedando',
        'Condensador livre de caixas, barris e panos encostados',
        'Pressão do gás conferida conforme orientação do fornecedor do chope',
        'Torneiras, linhas e conexões limpas e sem vazamento aparente',
        'Sintoma registrado: quente, espuma, fraco, congelando ou vazando',
      ],
    },
    {
      id: 'sinais-defeito-chopeira',
      heading: 'Sinais de defeito no sistema frigorífico da chopeira',
      paragraphs: [
        'Chame o técnico se a chopeira não baixar a temperatura mesmo com barril resfriado e operação correta, se formar gelo excessivo na serpentina ou nas linhas a ponto de travar o fluxo, se o compressor fizer estalos repetidos sem partir, se o ventilador parar, se houver vazamento de água constante sob o balcão, cheiro de queimado, disjuntor desarmando ou ruído novo e crescente. As causas possíveis incluem condensador sujo de gordura e poeira — muito comum em cozinha e bar de praia —, termostato ou sensor com defeito, ventilador parado, perda de fluido refrigerante por vazamento, compressor perdendo eficiência e defeitos elétricos. Como nos demais equipamentos de refrigeração comercial, recarregar gás sem localizar vazamento não resolve a causa.',
        'Enquanto aguarda o atendimento, não force o equipamento ligando e desligando em sequência, não gire o termostato para o mínimo tentando compensar e não abra painéis elétricos nem o compartimento do motor. Se houver cheiro de queimado, faísca ou disjuntor desarmando repetidamente, desligue da tomada e acione o técnico. Para não perder o barril, mantenha-o resfriado em câmara fria, geladeira comercial ou gelo, conforme a estrutura do estabelecimento, e avise a equipe de salão sobre a limitação do serviço até a normalização, em vez de servir chope fora do padrão.',
      ],
    },
    {
      id: 'preparo-temporada-chopeira',
      heading: 'Preparo da chopeira antes da temporada e dos feriados',
      paragraphs: [
        'O melhor momento de descobrir uma chopeira fraca é antes do feriado prolongado, não na sexta-feira à noite com a casa cheia. Uma revisão programada inspeciona o sistema frigorífico, a limpeza do condensador, ventiladores, termostato ou controlador, vedação das portas, drenos e parte elétrica, além de orientar a equipe sobre limpeza de linhas e torneiras conforme as recomendações do fornecedor da bebida. Bares e restaurantes no Centro, no Gravatá, no Praia Alegre, no Armação e nos demais bairros de Penha, assim como em Balneário Piçarras e Navegantes, ganham previsibilidade ao tratar chopeira, máquina de gelo, expositor de bebidas e câmara fria como um conjunto único de refrigeração do estabelecimento.',
        'A rotina da equipe também conta: registrar a temperatura do balcão, manter o condensador livre, não usar o espaço do motor como depósito, limpar respingos que atraem sujeira para as grades e comunicar ruído novo, gelo excessivo ou queda de rendimento no mesmo dia. Equipamento que piora devagar costuma avisar antes de parar; quem anota o aviso transforma uma emergência de sábado à noite em uma visita programada durante a semana. A frequência das revisões deve ser combinada com a equipe técnica conforme o volume de chope servido, o ambiente e o histórico do equipamento.',
      ],
    },
    {
      id: 'chamar-bc-chopeira',
      heading: 'Quando chamar a BC Refrigeração em Penha e região',
      paragraphs: [
        'Chame um técnico se a chopeira não gelar mesmo com barril resfriado e operação conferida, se congelar as linhas, vazar, fizer ruído novo, desarmar o disjuntor ou perder rendimento de forma progressiva. Para agilizar, envie pelo WhatsApp (47) 3305-9452 o tipo de estabelecimento, o bairro ou a cidade, fotos da chopeira e da etiqueta, o sintoma exato e desde quando ele aparece. O atendimento parte da sede no Centro de Penha e alcança bairros da cidade e cidades da região listadas no site, como Balneário Piçarras, Navegantes, Itajaí e Barra Velha, conforme disponibilidade confirmada no contato. Disponibilidade, condições de orçamento, peças e garantia são confirmadas diretamente com a equipe para cada equipamento e endereço.',
      ],
    },
  ],
  faqs: [
    { question: 'Chopeira servindo chope quente é sempre defeito?', answer: 'Não. Barril recém-trocado e ainda quente, copo quente, porta do balcão mal vedada, condensador bloqueado e controlador alterado também causam chope quente. Se, com barril resfriado e operação conferida, a temperatura não baixar, pode haver defeito no sistema frigorífico e é hora de diagnóstico técnico.' },
    { question: 'Espuma demais significa que a chopeira quebrou?', answer: 'Nem sempre. Pressão do gás desregulada, torneira suja ou com vedação gasta, linhas sem limpeza, barril quente ou agitado e copo quente aumentam a espuma. Persistindo após conferir operação e limpeza, o técnico avalia também a parte de refrigeração e as linhas do sistema.' },
    { question: 'Vocês atendem chopeira de bares e restaurantes em Penha?', answer: 'Sim. A BC Refrigeração atende chopeiras e refrigeração comercial em Penha e região, junto com máquina de gelo, expositor, câmara frigorífica, walk-in cooler e beer cave. Confirme o atendimento ao seu equipamento pelo WhatsApp (47) 3305-9452.' },
    { question: 'Vale revisar a chopeira antes da temporada?', answer: 'Sim. Revisar sistema frigorífico, condensador, ventiladores, controlador, vedações e parte elétrica antes do movimento forte reduz o risco de parada com a casa cheia e permite corrigir desgastes em visita programada. A frequência ideal depende do volume servido e do histórico do equipamento.' },
    { question: 'O que informar ao pedir atendimento para a chopeira?', answer: 'Tipo de estabelecimento, bairro ou cidade, fotos da chopeira e da etiqueta, sintoma exato — quente, espuma, fraco, congelando ou vazando —, desde quando aparece e se piora nos horários de maior movimento. Com isso a equipe faz a triagem e confirma as condições do atendimento.' },
  ],
  related: [
    { to: '/chopeiras', label: 'Chopeiras — página do serviço' },
    { to: '/servicos/beer-cave', label: 'Beer cave para bares e lojas em Penha e região' },
    { to: '/blog/maquina-de-gelo-comercios-penha-sc-temporada', label: 'Máquina de gelo para comércios em Penha na temporada' },
    { to: '/blog/geladeira-comercial-expositor-mercados-penha-sc', label: 'Geladeira comercial e expositor para mercados em Penha' },
    { to: '/refrigeracao/penha/gravata', label: 'Refrigeração no Gravatá, em Penha' },
  ],
  date: '2026-12-14',
  waText: 'Olá! A chopeira do meu estabelecimento não está gelando bem e li o guia no site da BC Refrigeração. Podem me ajudar com um orçamento?',
};

export function BlogGeladeiraComercialPage() { return <ArticlePage data={geladeiraComercial} />; }
export function BlogChopeiraBaresPage() { return <ArticlePage data={chopeira} />; }

const picarrasBarraVelha: ArticleData = {
  path: '/blog/refrigeracao-balneario-picarras-barra-velha-sc',
  title: 'Refrigeração em Balneário Piçarras e Barra Velha SC: conserto e manutenção para comércios e residências',
  description: 'Geladeira, expositor, câmara frigorífica ou ar-condicionado com defeito em Balneário Piçarras ou Barra Velha? Guia de conserto e manutenção com atendimento a partir de Penha.',
  imagePath: '/refrigeracao-picarras-barra-velha.svg',
  ogImagePath: '/og-refrigeracao-picarras-barra-velha.jpg',
  imageAlt: 'Técnico conferindo a temperatura de uma geladeira comercial em mercado de Balneário Piçarras, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Refrigeração na região • Balneário Piçarras e Barra Velha — SC',
  h1: 'Refrigeração em Balneário Piçarras e Barra Velha',
  lead: 'Outras pessoas pesquisaram por conserto de geladeira em Balneário Piçarras, manutenção de expositor em Barra Velha e técnico de refrigeração perto de Penha. Este guia reúne o que observar em cada cidade antes de chamar o atendimento.',
  intro: 'Balneário Piçarras e Barra Velha são cidades vizinhas de Penha, ligadas pela BR-101 e pela faixa de praia do litoral norte catarinense, com mercados, peixarias, restaurantes, pousadas, sorveterias e um comércio que gira forte na temporada de verão. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, atende refrigeração residencial, comercial e industrial na cidade e na região, incluindo geladeiras, expositores, câmara frigorífica, walk-in cooler, beer cave, máquinas de gelo e de sorvete, chopeiras, ar-condicionado e lava e seca. As páginas de localidades do site descrevem regiões atendidas a partir da sede, não filiais independentes. Este guia explica as verificações seguras para moradores e comércios de Balneário Piçarras e Barra Velha, os sinais que pedem diagnóstico técnico e como preparar as informações para um orçamento preciso, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'picarras-comercio-praia',
      heading: 'Balneário Piçarras: refrigeração para o comércio da orla e do Centro',
      paragraphs: [
        'Em Balneário Piçarras, o movimento se concentra na orla, no Centro e nos bairros residenciais que recebem veranistas na temporada. Mercados, conveniências, peixarias, restaurantes e pousadas trabalham com expositor de bebidas, balcão refrigerado, câmara frigorífica e máquina de gelo sob carga máxima justamente nos dias mais quentes, quando a maresia e o calor aceleram o desgaste de condensadores, ventiladores e borrachas de vedação.',
        'Antes de concluir que o equipamento quebrou, confira o básico que a própria equipe pode verificar com segurança: porta fechando por completo sem caixas encostadas, borracha de vedação limpa e sem rasgos, controlador na temperatura programada, condensador sem poeira e gordura acumuladas e nada bloqueando a saída e o retorno do ar frio. Em expositor aberto, respeite a linha limite de empilhamento: produto acima dela quebra a cortina de ar e esquenta a frente do expositor mesmo com o motor trabalhando.',
      ],
    },
    {
      id: 'barra-velha-br101',
      heading: 'Barra Velha: geladeiras e câmaras sob o ritmo da BR-101 e da temporada',
      paragraphs: [
        'Barra Velha recebe fluxo intenso de viajantes pela BR-101 e lota praias e comércios no verão. Postos, restaurantes de beira de estrada, mercados, açougues e peixarias dependem de geladeira comercial, expositor e câmara frigorífica funcionando sem pausa; uma perda de temperatura em fim de semana de movimento vira prejuízo com mercadoria e clientes em poucas horas.',
        'Sinais que pedem diagnóstico técnico e não devem ser ignorados: temperatura subindo aos poucos ao longo dos dias, gelo excessivo em um ponto só do evaporador, compressor ligando e desligando em ciclos curtos, ruído novo, vazamento de água ou de fluido, disjuntor desarmando e conta de energia subindo sem mudança na operação. Anote desde quando cada sinal aparece e se ele piora nos horários de maior calor e movimento — essa informação acelera a triagem pelo WhatsApp.',
      ],
    },
    {
      id: 'residencias-veraneio',
      heading: 'Casas de veraneio e residências: geladeira, lava e seca e ar-condicionado',
      paragraphs: [
        'Nas duas cidades, muitas casas e apartamentos ficam fechados por semanas e reabrem na temporada com geladeira, lava e seca e ar-condicionado parados há muito tempo. Ao religar, observe: geladeira que não gela após algumas horas com a porta fechada, lava e seca que não centrifuga ou não seca, ar-condicionado que ventila sem gelar ou pinga para dentro do ambiente. Poeira, vedação ressecada e dreno entupido são causas frequentes após período fechado.',
        'Evite forçar o equipamento por dias seguidos nessas condições: o compressor de uma geladeira que não alcança a temperatura trabalha sem descanso e o defeito pequeno pode virar troca de componente maior. Fotografe a etiqueta do aparelho, o sintoma e, quando houver, o código de erro no painel — e envie tudo no primeiro contato.',
      ],
    },
    {
      id: 'preparar-atendimento-regiao',
      heading: 'Como preparar o atendimento em Balneário Piçarras ou Barra Velha',
      paragraphs: [
        'Para agilizar o orçamento, envie pelo WhatsApp (47) 3305-9452 a cidade e o bairro, o tipo de equipamento, fotos da etiqueta e do defeito, o sintoma exato e desde quando ele aparece. Em comércios, informe também o horário de menor movimento para a visita e se há mercadoria perecível em risco, para a equipe priorizar a triagem. O atendimento parte da sede no Centro de Penha e alcança Balneário Piçarras, Barra Velha e as demais cidades da região listadas no site, conforme disponibilidade confirmada no contato.',
        'Disponibilidade, condições de orçamento, peças e garantia são confirmadas diretamente com a equipe para cada equipamento e endereço — esta página não publica preços nem prazos, porque o diagnóstico correto depende do modelo, do defeito encontrado e do acesso ao local.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração atende em Balneário Piçarras?', answer: 'Sim. Balneário Piçarras está entre as cidades atendidas a partir da sede em Penha, para refrigeração residencial, comercial e industrial. Confirme a disponibilidade para o seu endereço e equipamento pelo WhatsApp (47) 3305-9452.' },
    { question: 'Vocês consertam geladeira comercial e expositor em Barra Velha?', answer: 'Sim. A BC atende geladeira comercial, expositor de bebidas, balcão refrigerado e câmara frigorífica em Barra Velha e região, além de máquina de gelo, chopeira e beer cave para comércios. Envie fotos e o sintoma para a triagem inicial.' },
    { question: 'Casa de veraneio fechada por meses: o que conferir na geladeira ao religar?', answer: 'Limpe a borracha de vedação, confira se a porta fecha por completo, não encoste alimentos nas saídas de ar e aguarde algumas horas com a porta fechada. Se a temperatura não baixar, se houver ruído novo ou gelo em um ponto só, desligue e chame o técnico para não forçar o compressor.' },
    { question: 'O atendimento em Balneário Piçarras e Barra Velha tem o mesmo contato de Penha?', answer: 'Sim. O contato é único: WhatsApp (47) 3305-9452 e e-mail contato@bcrefrigeracaosc.com.br, com atendimento a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha. As páginas de localidades descrevem regiões atendidas, não filiais.' },
    { question: 'O que informar ao pedir orçamento de refrigeração na região?', answer: 'Cidade e bairro, tipo de equipamento, fotos da etiqueta e do defeito, sintoma exato, desde quando aparece e, em comércios, o melhor horário para a visita. Com isso a equipe faz a triagem e confirma as condições do atendimento.' },
  ],
  related: [
    { to: '/refrigeracao/balneario-picarras', label: 'Refrigeração em Balneário Piçarras' },
    { to: '/refrigeracao/barra-velha', label: 'Refrigeração em Barra Velha' },
    { to: '/blog/geladeira-comercial-expositor-mercados-penha-sc', label: 'Geladeira comercial e expositor para mercados em Penha' },
    { to: '/blog/refrigeracao-navegantes-itajai-sc-porto-aeroporto', label: 'Refrigeração em Navegantes e Itajaí: porto, aeroporto e comércios' },
    { to: '/servicos/camara-frigorifica', label: 'Câmara frigorífica — página do serviço' },
  ],
  date: '2026-12-16',
  waText: 'Olá! Preciso de atendimento de refrigeração em Balneário Piçarras ou Barra Velha e li o guia no site da BC Refrigeração. Podem me ajudar com um orçamento?',
};

const navegantesItajai: ArticleData = {
  path: '/blog/refrigeracao-navegantes-itajai-sc-porto-aeroporto',
  title: 'Refrigeração em Navegantes e Itajaí SC: container reefer, comércios e residências',
  description: 'Container reefer, câmara frigorífica, geladeira comercial ou ar-condicionado em Navegantes e Itajaí? Guia de atendimento para logística, comércios e residências da região.',
  imagePath: '/refrigeracao-navegantes-itajai.svg',
  ogImagePath: '/og-refrigeracao-navegantes-itajai.jpg',
  imageAlt: 'Técnico conferindo container reefer em pátio logístico na região de Navegantes e Itajaí, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Refrigeração na região • Navegantes e Itajaí — SC',
  h1: 'Refrigeração em Navegantes e Itajaí: porto, aeroporto e comércios',
  lead: 'Outras pessoas pesquisaram por container reefer em Navegantes, manutenção de câmara frigorífica em Itajaí e conserto de geladeira comercial na região do porto e do aeroporto. Este guia reúne o essencial para empresas e moradores.',
  intro: 'Navegantes e Itajaí formam um dos polos logísticos mais importantes de Santa Catarina: porto, aeroporto, terminais, transportadoras e distribuidoras movimentam cargas refrigeradas todos os dias, e o comércio das duas cidades atende moradores, trabalhadores e viajantes o ano inteiro. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, atende a região com refrigeração comercial e industrial, container reefer, câmara frigorífica, walk-in cooler, geladeiras e expositores, ar-condicionado, máquinas de gelo e lava e seca. As páginas de localidades do site descrevem regiões atendidas a partir da sede, não filiais independentes. Este guia explica o que registrar em uma ocorrência com reefer, os cuidados de comércios e distribuidoras com a cadeia do frio e as verificações seguras para residências, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'reefer-navegantes-itajai',
      heading: 'Container reefer em Navegantes e Itajaí: o que registrar na ocorrência',
      paragraphs: [
        'Quando um container reefer alarma, desvia da temperatura programada ou para de refrigerar, o tempo de registro vale tanto quanto o reparo. Anote e fotografe o código do alarme no controlador, a temperatura programada (setpoint), a temperatura interna no momento da leitura, o número do container, a carga transportada e o horário em que o desvio foi percebido. Se houver leitura de retorno e de insuflamento, registre as duas.',
        'Não apague alarmes nem altere o setpoint antes de registrar: o histórico do controlador ajuda o técnico a distinguir falha de sensor, problema de fluxo de ar, degelo interrompido ou defeito no sistema frigorífico. Mantenha as portas fechadas, confira a alimentação elétrica do pátio e informe a ocorrência pelo WhatsApp (47) 3305-9452 com os dados registrados, para a triagem considerar a urgência da carga.',
      ],
    },
    {
      id: 'camara-frigorifica-distribuidoras',
      heading: 'Câmara frigorífica e walk-in cooler para distribuidoras e comércios',
      paragraphs: [
        'Distribuidoras, atacadistas, supermercados, restaurantes e peixarias de Navegantes e Itajaí dependem de câmara frigorífica e walk-in cooler em operação contínua. Os sinais de alerta mais comuns são temperatura subindo em horários de pico de abertura de porta, gelo excessivo no evaporador, cortina de PVC danificada, borracha de porta sem vedação, condensador sujo e compressor trabalhando sem pausa.',
        'A manutenção preventiva programada — limpeza de condensador e evaporador, conferência de ventiladores, controladores, vedações e parte elétrica — reduz paradas não planejadas e ajuda a manter a cadeia do frio documentada para clientes e fiscalizações. A frequência ideal depende do volume movimentado, do ambiente e do histórico do equipamento, e é combinada com a equipe técnica.',
      ],
    },
    {
      id: 'comercio-residencias-itajai-navegantes',
      heading: 'Comércios e residências: geladeira, ar-condicionado e lava e seca',
      paragraphs: [
        'Fora da logística, as duas cidades têm comércio forte e bairros residenciais em crescimento, com demanda constante por conserto de geladeira e expositor, instalação e limpeza de ar-condicionado e reparo de lava e seca. As verificações seguras são as mesmas: vedação da porta, controlador, condensador limpo, drenos desobstruídos e nada bloqueando a circulação do ar frio.',
        'Persistindo o sintoma — não gela, gela demais em um ponto só, vaza, faz ruído novo ou desarma o disjuntor — o caminho é o diagnóstico técnico. Envie fotos da etiqueta do aparelho, do sintoma e do código de erro, quando houver, junto com o bairro e a cidade, para agilizar o orçamento.',
      ],
    },
    {
      id: 'preparar-atendimento-navegantes-itajai',
      heading: 'Como preparar o atendimento em Navegantes ou Itajaí',
      paragraphs: [
        'Empresas de logística devem enviar número do container ou identificação da câmara, setpoint, temperatura atual, código de alarme e fotos do controlador. Comércios e residências enviam tipo de equipamento, fotos da etiqueta, sintoma e desde quando ele aparece. O atendimento parte da sede no Centro de Penha e alcança Navegantes, Itajaí e as demais cidades da região listadas no site, conforme disponibilidade confirmada no contato pelo WhatsApp (47) 3305-9452.',
        'Disponibilidade, condições de orçamento, peças e garantia são confirmadas diretamente com a equipe para cada equipamento e endereço — esta página não publica preços nem prazos, porque o diagnóstico depende do modelo, do defeito e das condições do local.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração atende container reefer em Navegantes e Itajaí?', answer: 'Sim. Container reefer está entre os serviços da BC para a região de Penha, que inclui Navegantes e Itajaí. Em uma ocorrência, registre código do alarme, setpoint, temperatura interna e número do container e envie pelo WhatsApp (47) 3305-9452 para a triagem.' },
    { question: 'O que fazer quando o reefer alarma no pátio?', answer: 'Mantenha as portas fechadas, confira a alimentação elétrica, fotografe o controlador com o código do alarme e anote setpoint, temperatura interna e horário. Não apague o alarme nem mude o setpoint antes de registrar, pois o histórico orienta o diagnóstico.' },
    { question: 'Vocês fazem manutenção preventiva de câmara frigorífica em Itajaí?', answer: 'Sim. A BC atende câmara frigorífica e walk-in cooler em Itajaí e região, com manutenção corretiva e preventiva programada conforme o volume e o histórico do equipamento. Peça a avaliação pelo WhatsApp (47) 3305-9452.' },
    { question: 'O atendimento em Navegantes e Itajaí sai de Penha?', answer: 'Sim. O atendimento parte da sede na Av. Antônio J. Tavares, 90, no Centro de Penha, e as páginas de localidades descrevem regiões atendidas, não filiais independentes. Confirme a disponibilidade para o seu endereço no contato.' },
    { question: 'Quais informações agilizam o orçamento na região?', answer: 'Para reefer e câmara: identificação do equipamento, setpoint, temperatura atual e código de alarme. Para geladeira, ar-condicionado e lava e seca: fotos da etiqueta, sintoma exato e desde quando aparece, além de cidade e bairro.' },
  ],
  related: [
    { to: '/refrigeracao/navegantes', label: 'Refrigeração em Navegantes' },
    { to: '/refrigeracao/itajai', label: 'Refrigeração em Itajaí' },
    { to: '/blog/container-reefer-alarmou-navegantes-itajai-o-que-registrar', label: 'Container reefer alarmou em Navegantes e Itajaí: o que registrar' },
    { to: '/blog/refrigeracao-balneario-picarras-barra-velha-sc', label: 'Refrigeração em Balneário Piçarras e Barra Velha' },
    { to: '/servicos/conserto-container-reefer', label: 'Container reefer — página do serviço' },
  ],
  date: '2026-12-16',
  waText: 'Olá! Preciso de atendimento de refrigeração em Navegantes ou Itajaí e li o guia no site da BC Refrigeração. Podem me ajudar com um orçamento?',
};

export function BlogPicarrasBarraVelhaPage() { return <ArticlePage data={picarrasBarraVelha} />; }
export function BlogNavegantesItajaiPage() { return <ArticlePage data={navegantesItajai} />; }

const beerCaveWalkIn: ArticleData = {
  path: '/blog/beer-cave-walk-in-cooler-penha-sc-bares-mercados',
  title: 'Beer cave e walk-in cooler em Penha SC: instalação, conserto e manutenção para bares e mercados',
  description: 'Beer cave ou walk-in cooler esquentando, com gelo no evaporador ou porta sem vedar em Penha? Guia completo de instalação, conserto e manutenção para bares, mercados e conveniências.',
  imagePath: '/beer-cave-walk-in-cooler-penha.svg',
  ogImagePath: '/og-beer-cave-walk-in-cooler-penha.jpg',
  imageAlt: 'Técnico conferindo o controlador de temperatura de uma beer cave com portas de vidro cheias de bebidas em mercado de Penha, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Refrigeração comercial • Penha — SC',
  h1: 'Beer cave e walk-in cooler em Penha',
  lead: 'Outras pessoas pesquisaram por beer cave para bar, walk-in cooler para mercado e câmara de bebidas que não gela em Penha. Este guia reúne o que observar antes de chamar o atendimento e como manter a temperatura estável na temporada.',
  intro: 'A beer cave — a câmara de bebidas em que o cliente entra para escolher cervejas e refrigerantes gelados — e o walk-in cooler viraram peça central de mercados, conveniências, bares e distribuidoras de bebidas em Penha e na região. Diferente de uma geladeira comum, são ambientes refrigerados inteiros: porta de acesso, painéis isolantes, evaporador, condensador, controlador e iluminação trabalham juntos, e uma falha pequena derruba a temperatura de todo o estoque de uma vez. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, atende instalação, conserto e manutenção de beer cave, walk-in cooler e câmara frigorífica para comércios da cidade e da região. Este guia explica os sinais de alerta, as verificações seguras da equipe do comércio e o que preparar para um orçamento preciso, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'beer-cave-diferenca',
      heading: 'Beer cave e walk-in cooler: qual a diferença na prática',
      paragraphs: [
        'O walk-in cooler é a câmara fria de acesso interno usada para guardar bebidas, laticínios, hortifrúti e mercadorias em volume, normalmente atrás do salão de vendas. A beer cave usa a mesma base construtiva, mas é pensada para o cliente entrar: portas de vidro voltadas para a loja, prateleiras expositoras, iluminação que valoriza o produto e temperatura ajustada para bebidas, em geral acima da de uma câmara de congelados.',
        'Nos dois casos, o desempenho depende do conjunto: isolamento dos painéis, vedação da porta, cortina de ar ou de PVC quando existe, dimensionamento do equipamento para o volume e para o número de aberturas por dia e manutenção em dia. Uma beer cave subdimensionada para o movimento da temporada trabalha no limite o dia inteiro, gasta mais energia e mesmo assim não segura a temperatura nos horários de pico.',
      ],
    },
    {
      id: 'sinais-alerta-beer-cave',
      heading: 'Sinais de alerta: temperatura subindo, gelo e porta sem vedar',
      paragraphs: [
        'Os sinais que pedem diagnóstico técnico são parecidos nos dois equipamentos: temperatura interna subindo aos poucos ao longo dos dias, bebidas menos geladas no fundo da câmara, gelo excessivo em um ponto só do evaporador, ventilador ruidoso ou parado, compressor ligando e desligando em ciclos curtos, água acumulada no piso e conta de energia subindo sem aumento nas vendas.',
        'A porta merece atenção redobrada: em beer cave, ela abre dezenas de vezes por dia. Dobradiça cansada, fechador sem força, borracha ressecada ou trincada e soleira danificada deixam o ar frio escapar a cada abertura e forçam o equipamento sem descanso. Se a porta não encosta por completo ou precisa ser empurrada para fechar, trate como prioridade — vedação é o item que mais pesa no consumo e na temperatura desse tipo de câmara.',
      ],
    },
    {
      id: 'verificacoes-equipe',
      heading: 'Verificações seguras que a equipe do comércio pode fazer',
      paragraphs: [
        'Antes de chamar o técnico, a equipe pode verificar com segurança: porta fechando por completo em todo o contorno, borracha limpa e sem rasgos, controlador na temperatura programada, saídas e retornos de ar desobstruídos — caixas empilhadas contra o evaporador bloqueiam a circulação e criam pontos quentes — e condensador sem poeira e gordura acumuladas, em especial em lojas com fritura ou fluxo de rua.',
        'Registre a temperatura em horários diferentes do dia, anote desde quando o sintoma aparece e fotografe o controlador e qualquer código de erro. Não desligue e religue o equipamento repetidas vezes para tentar forçar a recuperação, não altere parâmetros avançados do controlador e não mexa no circuito frigorífico: essas intervenções apagam evidências do defeito e podem transformar um ajuste simples em troca de componente.',
      ],
      list: [
        'Porta fechando por completo, sem caixas ou engradados travando o fechamento',
        'Borracha de vedação limpa, íntegra e aderindo em todo o contorno',
        'Controlador na temperatura programada, sem códigos de erro no visor',
        'Evaporador e retornos de ar livres, sem mercadoria encostada',
        'Condensador limpo, sem poeira, gordura ou papelão acumulado',
        'Piso interno seco, sem água acumulada perto da porta ou do dreno',
      ],
    },
    {
      id: 'manutencao-temporada',
      heading: 'Manutenção preventiva antes da temporada em Penha',
      paragraphs: [
        'Em Penha, a temporada de verão concentra o maior movimento de bares, mercados e conveniências — e é justamente quando o calor e a umidade do litoral mais exigem da beer cave e do walk-in cooler. A revisão preventiva antes do pico inclui limpeza de condensador e evaporador, conferência de ventiladores, controlador, sensores, vedações, dobradiças, parte elétrica e dreno, além do registro das temperaturas de trabalho para comparação futura.',
        'Para pedir o orçamento, envie pelo WhatsApp (47) 3305-9452 o tipo de equipamento, medidas aproximadas da câmara, fotos do controlador, do evaporador e da porta, o sintoma exato e desde quando ele aparece, além do horário de menor movimento para a visita. Disponibilidade, condições de orçamento, peças e garantia são confirmadas diretamente com a equipe para cada equipamento e endereço — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração instala beer cave em Penha?', answer: 'A BC atende beer cave e walk-in cooler em Penha e região, incluindo instalação, conserto e manutenção para bares, mercados, conveniências e distribuidoras. Envie medidas, fotos do local e do equipamento pelo WhatsApp (47) 3305-9452 para a avaliação inicial.' },
    { question: 'Minha beer cave não está gelando as bebidas. O que verificar primeiro?', answer: 'Confira se a porta fecha por completo, se a borracha veda em todo o contorno, se o controlador está na temperatura programada e se não há caixas bloqueando o evaporador. Persistindo a temperatura alta, com gelo em um ponto só ou compressor em ciclos curtos, o caminho é o diagnóstico técnico.' },
    { question: 'Qual a diferença entre beer cave, walk-in cooler e câmara frigorífica?', answer: 'A base é a mesma: um ambiente refrigerado de acesso interno. A câmara frigorífica guarda estoque em volume; o walk-in cooler organiza produtos de giro no dia a dia; a beer cave é voltada para o cliente entrar e escolher bebidas, com portas de vidro e exposição para a loja.' },
    { question: 'De quanto em quanto tempo fazer manutenção da beer cave?', answer: 'A frequência depende do movimento da loja, do ambiente e do histórico do equipamento. Comércios de alto giro em Penha costumam revisar antes da temporada e manter verificações periódicas de vedação, condensador e temperaturas. A equipe confirma o plano ideal após avaliar o equipamento.' },
    { question: 'Vocês atendem walk-in cooler de mercado na região de Penha?', answer: 'Sim. O atendimento parte da sede na Av. Antônio J. Tavares, 90, no Centro de Penha, e alcança mercados e comércios da região listados no site, conforme disponibilidade confirmada no contato pelo WhatsApp (47) 3305-9452.' },
  ],
  related: [
    { to: '/servicos/beer-cave', label: 'Beer cave — página do serviço' },
    { to: '/servicos/walk-in-cooler', label: 'Walk-in cooler — página do serviço' },
    { to: '/servicos/camara-frigorifica', label: 'Câmara frigorífica — página do serviço' },
    { to: '/blog/manutencao-preventiva-camara-frigorifica-penha-sc', label: 'Manutenção preventiva de câmara frigorífica em Penha' },
    { to: '/blog/geladeira-comercial-expositor-mercados-penha-sc', label: 'Geladeira comercial e expositor para mercados em Penha' },
  ],
  date: '2026-12-18',
  waText: 'Olá! Tenho uma beer cave ou walk-in cooler em Penha e li o guia no site da BC Refrigeração. Podem me ajudar com um orçamento?',
};

const sistemaRak: ArticleData = {
  path: '/blog/sistema-rak-refrigeracao-industrial-penha-sc',
  title: 'Sistema RAK em Penha SC: refrigeração central para supermercados e indústrias, manutenção e sinais de falha',
  description: 'Sistema RAK (rack de compressores) com alarme, compressor parando ou consumo alto em Penha e região? Guia de operação, manutenção preventiva e sinais que pedem diagnóstico técnico.',
  imagePath: '/sistema-rak-refrigeracao-penha.svg',
  ogImagePath: '/og-sistema-rak-refrigeracao-penha.jpg',
  imageAlt: 'Técnico conferindo o painel de controle de um sistema RAK com compressores em paralelo e tubulações de cobre em casa de máquinas, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Refrigeração industrial • Penha e região — SC',
  h1: 'Sistema RAK: refrigeração central para supermercados e indústrias',
  lead: 'Outras pessoas pesquisaram por sistema RAK, rack de compressores para supermercado e refrigeração central com alarme em Penha e região. Este guia reúne como o sistema trabalha, os sinais de falha e o que registrar antes de chamar o atendimento.',
  intro: 'O sistema RAK — também chamado de rack ou central de compressores em paralelo — é o coração da refrigeração de supermercados, atacadistas, distribuidoras e indústrias de alimentos: em vez de um motor para cada balcão ou câmara, vários compressores trabalham juntos em uma casa de máquinas, alimentando ilhas, expositores, câmaras frigoríficas e walk-in coolers ao mesmo tempo. Quando bem mantido, o RAK distribui a carga, economiza energia e mantém a operação rodando mesmo durante a manutenção de um dos compressores. Quando falha, o risco é coletivo: vários pontos de venda e de estoque esquentam juntos. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, atende sistema RAK e refrigeração comercial e industrial na cidade e na região. Este guia explica a operação segura, os sinais de alerta e como preparar as informações do atendimento, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'como-funciona-rak',
      heading: 'Como o sistema RAK trabalha dentro do supermercado ou da indústria',
      paragraphs: [
        'No rack, os compressores em paralelo dividem a demanda de frio de todos os equipamentos ligados à central. O controlador eletrônico chama mais ou menos compressores conforme o horário, a temperatura externa e o movimento da loja: de madrugada, com poucas aberturas de porta, parte do conjunto descansa; no pico da tarde e da temporada, o conjunto inteiro pode ser exigido.',
        'Essa lógica é o que torna o RAK eficiente — e também o que esconde defeitos no início. Um compressor parado ou com baixo rendimento pode ser compensado pelos demais por semanas, até o dia mais quente revelar que a central perdeu reserva. Por isso o acompanhamento de pressões, temperaturas, corrente elétrica e horas trabalhadas de cada compressor faz parte da operação, e não só do conserto.',
      ],
    },
    {
      id: 'sinais-falha-rak',
      heading: 'Sinais de falha: alarme, pressão fora do padrão e consumo subindo',
      paragraphs: [
        'Sinais que pedem diagnóstico técnico em sistema RAK: alarmes recorrentes no controlador, pressão de sucção ou de descarga fora do padrão histórico, um compressor aquecendo mais que os outros ou sem partir, óleo fora do nível nos visores, vazamento de fluido refrigerante, condensador sujo ou com ventiladores parados e conta de energia subindo sem aumento de vendas ou de volume armazenado.',
        'Na loja, o sintoma aparece longe da casa de máquinas: ilha ou expositor que não segura a temperatura no horário de pico, câmara que demora a recuperar depois do recebimento de mercadoria e gelo irregular nos evaporadores. Registre quais equipamentos apresentaram o sintoma, em quais horários e o que o controlador mostrava no momento — essa ponte entre a loja e a casa de máquinas acelera muito o diagnóstico.',
      ],
    },
    {
      id: 'o-que-registrar-rak',
      heading: 'O que registrar em uma ocorrência com sistema RAK',
      paragraphs: [
        'Fotografe a tela do controlador com os alarmes ativos e o histórico, anote pressões e temperaturas exibidas, quais compressores estão ligados e o horário da leitura. Informe também quais balcões, ilhas ou câmaras estão fora da temperatura e se há mercadoria perecível em risco, para a equipe priorizar a triagem pelo WhatsApp (47) 3305-9452.',
        'Não resete alarmes repetidamente, não force a partida de compressor que desarma a proteção e não altere parâmetros do controlador sem orientação técnica. O histórico de alarmes é a principal pista para distinguir falha de sensor, problema de condensação, falta de fluido ou defeito mecânico em um dos compressores — apagar o registro atrasa o conserto e pode agravar o dano.',
      ],
      list: [
        'Foto da tela do controlador, com alarmes ativos e histórico',
        'Pressões e temperaturas exibidas, com o horário da leitura',
        'Quais compressores estão ligados, parados ou desarmando',
        'Quais balcões, ilhas ou câmaras estão fora da temperatura',
        'Nível de óleo nos visores e qualquer vazamento visível',
        'Se há mercadoria perecível em risco e o volume aproximado',
      ],
    },
    {
      id: 'manutencao-preventiva-rak',
      heading: 'Manutenção preventiva de sistema RAK na prática',
      paragraphs: [
        'A preventiva de um RAK combina casa de máquinas e loja: limpeza e conferência do condensador e dos ventiladores, aperto e inspeção elétrica, leitura de pressões, temperaturas e corrente de cada compressor, nível e estado do óleo, testes de proteções e alarmes, além da conferência de controladores, sensores e vedações nos equipamentos atendidos pela central.',
        'Para supermercados, atacadistas e distribuidoras de Penha e da região, o plano e a frequência são combinados conforme o porte da central, o volume movimentado e o histórico de falhas, com janelas de visita nos horários de menor movimento. Disponibilidade, condições de orçamento, peças e garantia são confirmadas diretamente com a equipe para cada instalação — esta página não publica preços nem prazos, porque tudo depende da configuração real do sistema.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração faz manutenção em sistema RAK em Penha e região?', answer: 'Sim. Sistema RAK está entre os serviços da BC para refrigeração comercial e industrial, com atendimento a partir da sede no Centro de Penha. Envie fotos do controlador e dos alarmes pelo WhatsApp (47) 3305-9452 para a triagem inicial.' },
    { question: 'O que significa o alarme do controlador do rack de compressores?', answer: 'O alarme indica que algum parâmetro saiu do padrão programado — pressão, temperatura, falha de compressor ou proteção elétrica, por exemplo. Fotografe a tela e o histórico antes de qualquer reset e informe a equipe: o código e o contexto orientam o diagnóstico.' },
    { question: 'Um compressor do RAK parou. A loja pode continuar vendendo?', answer: 'Em muitos casos a central continua operando com os demais compressores, mas perde reserva para os horários de pico e para os dias mais quentes. Trate como prioridade: registre o alarme, confira se algum equipamento da loja está subindo de temperatura e chame a avaliação técnica.' },
    { question: 'Por que a conta de energia do supermercado subiu junto com problemas de frio?', answer: 'Condensador sujo, compressor com baixo rendimento, falta de fluido ou vedação ruim fazem a central trabalhar mais tempo para entregar o mesmo frio. É um sinal clássico de que a preventiva ou um diagnóstico estão atrasados — vale registrar consumo e temperaturas para a avaliação.' },
    { question: 'Quais informações agilizam o orçamento do sistema RAK?', answer: 'Fotos do controlador e dos alarmes, pressões e temperaturas com horário, quantos compressores o rack tem e quais estão parados, e quais equipamentos da loja estão fora da temperatura. Com isso a equipe faz a triagem e confirma as condições do atendimento.' },
  ],
  related: [
    { to: '/sistema-rak', label: 'Sistema RAK — página do serviço' },
    { to: '/servicos/camara-frigorifica', label: 'Câmara frigorífica — página do serviço' },
    { to: '/servicos/walk-in-cooler', label: 'Walk-in cooler — página do serviço' },
    { to: '/blog/manutencao-preventiva-camara-frigorifica-penha-sc', label: 'Manutenção preventiva de câmara frigorífica em Penha' },
    { to: '/blog/beer-cave-walk-in-cooler-penha-sc-bares-mercados', label: 'Beer cave e walk-in cooler em Penha' },
  ],
  date: '2026-12-18',
  waText: 'Olá! Temos um sistema RAK em Penha ou região e li o guia no site da BC Refrigeração. Podem me ajudar com uma avaliação?',
};

export function BlogBeerCaveWalkInPage() { return <ArticlePage data={beerCaveWalkIn} />; }
export function BlogSistemaRakPage() { return <ArticlePage data={sistemaRak} />; }

const lojaPecasPenha: ArticleData = {
  path: '/blog/loja-de-pecas-refrigeracao-penha-sc',
  title: 'Loja de peças de refrigeração em Penha SC: peças para geladeira, ar-condicionado e câmara frigorífica',
  description: 'Procurando peça de refrigeração em Penha? Como identificar a peça certa pelo modelo e número de série, quando a troca resolve e quando precisa de diagnóstico técnico antes de comprar.',
  imagePath: '/loja-de-pecas-refrigeracao-penha.svg',
  ogImagePath: '/og-loja-de-pecas-refrigeracao-penha.jpg',
  imageAlt: 'Prateleiras de uma loja de peças de refrigeração com compressores, ventiladores e controladores organizados em Penha, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Loja de peças • Penha — SC',
  h1: 'Loja de peças de refrigeração em Penha',
  lead: 'Outras pessoas pesquisaram por loja de peças de refrigeração em Penha, peça para geladeira, peça para ar-condicionado e peça para câmara frigorífica. Este guia reúne como identificar a peça certa e quando a troca resolve — e quando o diagnóstico vem antes da compra.',
  intro: 'Comprar a peça errada é o prejuízo mais comum de quem tenta resolver sozinho um problema de refrigeração: o modelo parece igual, o encaixe quase serve, mas a especificação é outra e o equipamento continua falhando — às vezes com um dano novo. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, trabalha com loja de peças de refrigeração e atendimento técnico para geladeiras, ar-condicionado, câmaras frigoríficas e equipamentos comerciais da cidade e da região. Este guia explica como identificar a peça certa pelo modelo e pelo número de série, quais informações levar à loja e em que situações a troca simples resolve — e em quais o diagnóstico técnico precisa vir antes, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'pecas-mais-procuradas',
      heading: 'Peças mais procuradas: geladeira, ar-condicionado e câmara frigorífica',
      paragraphs: [
        'Para geladeiras e refrigeradores comerciais, a procura maior é por borracha de vedação da porta, termostato ou sensor de temperatura, ventilador do evaporador, resistência de degelo, timer, protetor térmico e relé de partida. São itens que desgastam com o uso e com as aberturas constantes da porta, principalmente em comércios.',
        'Para ar-condicionado, entram capacitor, controle remoto e placa receptora, sensor de temperatura, ventilador da condensadora e peças de dreno. Para câmara frigorífica, beer cave e walk-in cooler, as peças críticas são controlador eletrônico, evaporador e ventiladores, borrachas e dobradiças de porta, resistência de dreno e componentes do quadro elétrico. Em todos os casos, a peça certa depende do modelo exato do equipamento — marca sozinha não basta.',
      ],
    },
    {
      id: 'identificar-peca-certa',
      heading: 'Como identificar a peça certa: modelo, número de série e foto da etiqueta',
      paragraphs: [
        'A identificação começa pela etiqueta do equipamento: fotografe a placa com marca, modelo completo e número de série. Em geladeiras, ela costuma ficar na parede interna lateral ou atrás do equipamento; em ar-condicionado, na lateral da evaporadora e da condensadora; em câmaras e equipamentos comerciais, no quadro, no evaporador ou junto ao compressor. Anote também a tensão (110 V ou 220 V) e, quando a peça antiga existir, leve a peça ou uma foto nítida dela, com os conectores visíveis.',
        'Com modelo e série, a loja confere a especificação original: potência e rotação de ventiladores, faixa do termostato ou do sensor, capacidade do capacitor, medidas da borracha de porta e compatibilidade do controlador. Esse cuidado evita a troca por uma peça parecida que trabalha fora do padrão, força o compressor e derruba o rendimento do equipamento inteiro.',
      ],
      list: [
        'Foto da etiqueta com marca, modelo completo e número de série',
        'Tensão do equipamento: 110 V ou 220 V',
        'Foto nítida da peça antiga, com conectores e terminais visíveis',
        'Medidas quando for borracha de porta, dobradiça ou prateleira',
        'Sintoma do equipamento: o que ele faz ou deixou de fazer',
        'Foto do controlador ou do código de erro, quando houver visor',
      ],
    },
    {
      id: 'quando-troca-resolve',
      heading: 'Quando a troca da peça resolve — e quando é sintoma de outro defeito',
      paragraphs: [
        'A troca direta costuma resolver quando a peça é de desgaste e o restante do conjunto está são: borracha de porta ressecada com o compressor trabalhando normal, controle remoto ou capacitor com defeito confirmado, ventilador ruidoso com folga no eixo e resistência de degelo aberta em geladeira que acumula gelo no evaporador.',
        'Já quando a mesma peça queima repetidas vezes, o problema quase nunca está nela: relé e protetor queimando em sequência apontam compressor em fim de vida ou falha elétrica; capacitor estourando de novo pede conferência de tensão e do motor; sensor trocado sem a temperatura voltar ao normal pode indicar falta de fluido, condensador sujo ou controlador com defeito. Nesses casos, comprar outra peça igual só repete o gasto — o caminho é o diagnóstico.',
      ],
    },
    {
      id: 'diagnostico-antes-compra',
      heading: 'Diagnóstico antes da compra: como pedir ajuda à BC em Penha',
      paragraphs: [
        'Na dúvida entre trocar a peça ou chamar o técnico, envie pelo WhatsApp (47) 3305-9452 a foto da etiqueta do equipamento, a foto da peça suspeita, o sintoma exato e desde quando ele aparece. Com essas informações, a equipe orienta se é caso de peça, de visita técnica ou dos dois, e confirma disponibilidade e condições diretamente no contato — esta página não publica preços nem prazos, porque a peça e o serviço dependem do modelo real do equipamento.',
        'Quem está no Centro de Penha ou passa pela região pode usar a sede na Av. Antônio J. Tavares, 90 como referência de atendimento. Para equipamentos comerciais — câmara frigorífica, expositor, beer cave e sistema RAK — o ideal é registrar também as temperaturas de trabalho e qualquer alarme do controlador antes de desligar o equipamento, porque esse histórico orienta a escolha da peça e evita trocas por tentativa.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração vende peças de refrigeração em Penha?', answer: 'Sim. A BC trabalha com loja de peças de refrigeração a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha, para geladeiras, ar-condicionado, câmaras frigoríficas e equipamentos comerciais. Envie o modelo do equipamento pelo WhatsApp (47) 3305-9452 para conferir a peça certa.' },
    { question: 'Como saber qual é a peça certa para minha geladeira?', answer: 'Fotografe a etiqueta com marca, modelo completo e número de série, anote a tensão e, se possível, fotografe a peça antiga com os conectores visíveis. Com esses dados a loja confere a especificação original e evita a troca por uma peça apenas parecida.' },
    { question: 'Troquei a peça e o defeito voltou. O que pode ser?', answer: 'Quando a mesma peça falha de novo em pouco tempo, a causa costuma estar em outro ponto: compressor com baixo rendimento, falha elétrica, falta de fluido ou controlador com defeito, por exemplo. Nesse caso o recomendado é o diagnóstico técnico antes de comprar outra peça.' },
    { question: 'Vocês têm peças para ar-condicionado e câmara frigorífica?', answer: 'A procura por peças de ar-condicionado (capacitor, sensores, ventiladores, controles) e de câmara frigorífica (controladores, evaporadores, vedações e dobradiças) faz parte da rotina da loja. A disponibilidade é confirmada pelo WhatsApp (47) 3305-9452 a partir do modelo e do número de série do equipamento.' },
    { question: 'Preciso levar a peça antiga à loja?', answer: 'Ajuda muito. A peça antiga, ou uma foto nítida dela com medidas e conectores, acelera a identificação e reduz o risco de erro, principalmente em borrachas de porta, ventiladores, termostatos e controladores de modelos mais antigos.' },
  ],
  related: [
    { to: '/servicos/loja-de-pecas', label: 'Loja de peças — página do serviço' },
    { to: '/blog/geladeira-nao-gela-penha-sc-o-que-fazer', label: 'Geladeira não gela em Penha: o que fazer' },
    { to: '/blog/conserto-instalacao-limpeza-ar-condicionado-penha-sc', label: 'Conserto, instalação e limpeza de ar-condicionado em Penha' },
    { to: '/blog/manutencao-preventiva-camara-frigorifica-penha-sc', label: 'Manutenção preventiva de câmara frigorífica em Penha' },
    { to: '/blog/beer-cave-walk-in-cooler-penha-sc-bares-mercados', label: 'Beer cave e walk-in cooler em Penha' },
  ],
  date: '2026-12-21',
  waText: 'Olá! Procuro uma peça de refrigeração em Penha e li o guia no site da BC Refrigeração. Podem me ajudar a identificar a peça certa?',
};

const bairrosPenha: ArticleData = {
  path: '/blog/refrigeracao-bairros-penha-sc-centro-armacao-praia-alegre',
  title: 'Refrigeração nos bairros de Penha SC: Centro, Armação, Praia Alegre, Santa Lídia, Gravatá e região da orla',
  description: 'Como a refrigeração muda em cada bairro de Penha: comércio no Centro, casas de veraneio e temporada na Armação, na Praia Alegre e no Gravatá, e o efeito da maresia nos equipamentos da orla.',
  imagePath: '/refrigeracao-bairros-penha.svg',
  ogImagePath: '/og-refrigeracao-bairros-penha.jpg',
  imageAlt: 'Vista de rua de bairro litorâneo de Penha com comércios e casas, técnico de refrigeração ao lado de uma condensadora, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Bairros de Penha • Penha — SC',
  h1: 'Refrigeração nos bairros de Penha: o que muda em cada um',
  lead: 'Outras pessoas pesquisaram por refrigeração no Centro de Penha, conserto de geladeira na Armação, ar-condicionado na Praia Alegre e atendimento no Gravatá e na Santa Lídia. Este guia diferencia os bairros atendidos e o que observar em cada um.',
  intro: 'Penha tem realidades bem diferentes a poucos quilômetros de distância: o comércio movimentado no Centro, as casas de veraneio e pousadas na Armação e na Praia Alegre, os moradores fixos na Santa Lídia e no São Cristóvão e a orla extensa do Gravatá à Praia Vermelha. Cada realidade pede um cuidado próprio com geladeiras, ar-condicionado, câmaras frigoríficas e equipamentos comerciais — e a maresia do litoral cobra o mesmo preço em todos os endereços próximos do mar. A BC Refrigeração tem sede na Av. Antônio J. Tavares, 90, no Centro de Penha, e atende os bairros listados no site. Este guia diferencia os principais bairros, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'centro-santa-lidia-sao-cristovao',
      heading: 'No Centro, na Santa Lídia e no São Cristóvão: comércio e rotina de quem mora em Penha',
      paragraphs: [
        'No Centro concentra-se o comércio que não pode parar: mercados, padarias, açougues, restaurantes e lojas dependem de expositores, câmaras frigoríficas, beer caves e balcões refrigerados trabalhando todos os dias. Aqui, a prioridade é a manutenção preventiva fora do horário de pico e a resposta rápida quando um expositor ou uma câmara ameaça o estoque — o sintoma registrado cedo, com temperatura e horário, faz diferença no diagnóstico.',
        'Na Santa Lídia e no São Cristóvão, bairros de moradores fixos, a demanda típica é residencial e de pequenos comércios de bairro: geladeira que não gela, lava e seca com defeito, ar-condicionado para instalar ou limpar antes do verão. Como são equipamentos de uso contínuo o ano inteiro, o desgaste aparece de forma gradual — borracha de porta, ventilador e condensador sujo são os achados mais comuns nas visitas.',
      ],
    },
    {
      id: 'armacao-praia-alegre-gravata',
      heading: 'Na Armação, na Praia Alegre e no Gravatá: veraneio, temporada e casa fechada',
      paragraphs: [
        'Na Armação, na Praia Alegre e no Gravatá, grande parte dos imóveis é de veraneio, aluguel de temporada e pousadas. O problema clássico é o equipamento que ficou meses desligado ou fechado: geladeira com borracha deformada e cheiro interno, ar-condicionado com filtro e serpentina carregados, condensadora com ninho ou oxidação e máquina de lavar parada que volta a funcionar com vazamento. A revisão antes da temporada — limpeza, vedação, testes de partida e conferência elétrica — evita descobrir o defeito com a casa cheia.',
        'Para pousadas, bares e restaurantes da orla, a temporada concentra o ano inteiro em poucas semanas: chopeiras, máquinas de gelo, expositores e câmaras trabalham no limite. Quem revisa em novembro e dezembro, fora do pico, chega a janeiro com o equipamento conferido e com as peças de desgaste já trocadas, em vez de entrar na fila de emergência do verão.',
      ],
    },
    {
      id: 'orla-maresia-praias',
      heading: 'Na Praia Grande, na Praia do Quilombo, na Praia da Saudade, na Praia Vermelha, na Ponta da Vigia e em Nossa Senhora de Fátima: maresia e salitre',
      paragraphs: [
        'Nos endereços mais próximos do mar — Praia Grande, Praia do Quilombo, Praia da Saudade, Praia Vermelha, Ponta da Vigia e também em Nossa Senhora de Fátima — o salitre acelera a oxidação de condensadoras de ar-condicionado, gabinetes, dobradiças e partes elétricas expostas. A corrosão começa discreta, em parafusos e na serpentina, e quando aparece no desempenho o dano já avançou.',
        'Os cuidados que mais prolongam a vida útil nesses bairros são a limpeza periódica da condensadora com água, a conferência de terminais e conectores, a proteção do equipamento contra respingo direto e a inspeção anual de gabinete e serpentina. No Sertãozinho, de perfil mais afastado da orla, a maresia pesa menos, mas o calor e a poeira de estrada pedem a mesma atenção com condensador limpo e ventilação livre ao redor do equipamento.',
      ],
      list: [
        'Limpeza periódica da condensadora exposta ao salitre',
        'Conferência de terminais, conectores e partes elétricas oxidadas',
        'Borracha de porta e vedação revisadas em casas de veraneio',
        'Revisão de geladeira e ar-condicionado antes da temporada',
        'Temperaturas e alarmes registrados em comércios da orla',
        'Ventilação livre ao redor de condensadoras e câmaras',
      ],
    },
    {
      id: 'como-pedir-atendimento-bairro',
      heading: 'Como pedir atendimento no seu bairro em Penha',
      paragraphs: [
        'Para qualquer bairro de Penha, o pedido começa igual: pelo WhatsApp (47) 3305-9452, envie o bairro, o tipo de equipamento, a marca e o modelo quando houver, o sintoma e desde quando ele aparece, com foto da etiqueta ou do controlador quando possível. Em casas de temporada, avise se o imóvel está fechado e há quanto tempo o equipamento ficou parado — essa informação muda a preparação da visita.',
        'A sede da BC fica na Av. Antônio J. Tavares, 90, no Centro de Penha, e o atendimento aos bairros da cidade e às cidades da região listadas no site é confirmado diretamente no contato, conforme a agenda e o tipo de serviço. Disponibilidade, condições de orçamento, peças e garantia são confirmadas pela equipe para cada endereço — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração atende todos os bairros de Penha?', answer: 'A BC atende os bairros de Penha listados no site — Centro, Armação, Praia Alegre, Santa Lídia, Gravatá, São Cristóvão, Nossa Senhora de Fátima, Ponta da Vigia, Praia da Saudade, Praia do Quilombo, Praia Grande, Praia Vermelha e Sertãozinho — a partir da sede no Centro. A agenda para cada endereço é confirmada pelo WhatsApp (47) 3305-9452.' },
    { question: 'Casa de veraneio na Armação ou na Praia Alegre: o que revisar antes da temporada?', answer: 'Geladeira (borracha, partida e temperatura após meses parada), ar-condicionado (filtros, serpentina, dreno e condensadora), máquina de lavar e equipamentos do comércio, como expositores e máquinas de gelo. A revisão antes do pico evita descobrir o defeito com a casa ou a pousada cheia.' },
    { question: 'A maresia de Penha estraga ar-condicionado e geladeira mais rápido?', answer: 'Sim. Nos endereços próximos do mar, o salitre acelera a oxidação de condensadoras, serpentinas, gabinetes e partes elétricas. Limpeza periódica da condensadora, conferência de terminais e inspeção anual prolongam a vida útil do equipamento.' },
    { question: 'Comércio no Centro de Penha: como evitar parar na temporada?', answer: 'Com manutenção preventiva fora do horário de pico, registro de temperaturas dos expositores e câmaras e atenção a sinais precoces, como temperatura subindo aos poucos e porta sem vedar. Sintoma registrado cedo facilita o diagnóstico e reduz o risco de perda de estoque.' },
    { question: 'Como peço atendimento para o meu bairro?', answer: 'Pelo WhatsApp (47) 3305-9452, informe o bairro, o tipo de equipamento, marca e modelo quando houver, o sintoma e desde quando aparece. Em casas de temporada, avise há quanto tempo o equipamento ficou parado.' },
  ],
  related: [
    { to: '/refrigeracao/penha/centro', label: 'Refrigeração no Centro de Penha' },
    { to: '/refrigeracao/penha/armacao', label: 'Refrigeração na Armação, em Penha' },
    { to: '/refrigeracao/penha/praia-alegre', label: 'Refrigeração na Praia Alegre, em Penha' },
    { to: '/refrigeracao/penha/gravata', label: 'Refrigeração no Gravatá, em Penha' },
    { to: '/blog/refrigeracao-balneario-picarras-barra-velha-sc', label: 'Refrigeração em Balneário Piçarras e Barra Velha' },
  ],
  date: '2026-12-21',
  waText: 'Olá! Moro em um bairro de Penha e li o guia de refrigeração por bairros no site da BC Refrigeração. Podem me ajudar com um orçamento?',
};

export function BlogLojaPecasPage() { return <ArticlePage data={lojaPecasPenha} />; }
export function BlogBairrosPenhaPage() { return <ArticlePage data={bairrosPenha} />; }

const camaraTemperatura: ArticleData = {
  path: '/blog/camara-frigorifica-temperatura-subindo-penha-sc-o-que-verificar',
  title: 'Câmara frigorífica com temperatura subindo em Penha SC: o que verificar antes de chamar o técnico',
  description: 'A temperatura da câmara frigorífica subiu em Penha? O que registrar (controlador, alarmes, horários), o que conferir sem abrir o equipamento e quando vira emergência para não perder o estoque.',
  imagePath: '/camara-frigorifica-temperatura-penha.svg',
  ogImagePath: '/og-camara-frigorifica-temperatura-penha.jpg',
  imageAlt: 'Técnico conferindo o controlador de temperatura de uma câmara frigorífica comercial aberta com prateleiras abastecidas, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Câmara frigorífica • Penha — SC',
  h1: 'Câmara frigorífica com a temperatura subindo: o que verificar',
  lead: 'Outras pessoas pesquisaram por câmara frigorífica que não gela, temperatura da câmara subindo, câmara fria perdendo temperatura e alarme de temperatura alta. Este guia reúne o que registrar e conferir antes de chamar o técnico em Penha.',
  intro: 'Quando a temperatura de uma câmara frigorífica começa a subir, cada hora conta para o estoque de mercados, açougues, restaurantes, distribuidoras e peixarias de Penha e da região. Mas sair abrindo portas, mexendo no controlador ou desligando e religando o equipamento sem registro costuma apagar justamente as informações que aceleram o diagnóstico. A BC Refrigeração, com sede na Av. Antônio J. Tavares, 90, no Centro de Penha, atende câmaras frigoríficas, walk-in coolers e beer caves da cidade e da região. Este guia explica o que registrar, o que pode ser conferido com segurança por fora do equipamento e em que ponto a situação vira emergência, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'registrar-controlador-alarme',
      heading: 'Primeiro, registre: controlador, alarmes, horários e temperatura real',
      paragraphs: [
        'Fotografe o controlador eletrônico mostrando a temperatura atual e qualquer código de alarme ou mensagem. Anote o horário em que a subida foi percebida, a temperatura que a câmara deveria manter (resfriados ou congelados) e a última temperatura normal de que a equipe se lembra. Se houver termômetro independente dentro da câmara, compare os dois valores: divergência grande pode indicar sensor descalibrado, e não necessariamente falha de refrigeração.',
        'Registre também o que aconteceu nas horas anteriores: houve queda de energia, porta esquecida aberta, abastecimento grande de mercadoria quente, degelo recente ou limpeza com a câmara ligada? Esses fatos mudam completamente a hipótese do técnico — uma câmara que recebeu carga quente sobe de temperatura por horas sem ter defeito nenhum, enquanto uma subida sem causa aparente pede investigação de fluido, compressor, ventiladores ou parte elétrica.',
      ],
      list: [
        'Foto do controlador com temperatura e código de alarme, se houver',
        'Horário da percepção e temperatura esperada da câmara',
        'Temperatura de um termômetro independente, se houver',
        'Queda de energia, porta aberta ou carga quente recente',
        'Ruídos novos, gelo visível no evaporador ou ventilador parado',
        'Última manutenção e última vez em que a temperatura esteve normal',
      ],
    },
    {
      id: 'conferir-sem-abrir',
      heading: 'O que conferir sem abrir o equipamento: porta, vedação, gelo e ventilação',
      paragraphs: [
        'Confira a porta e a vedação: borracha rasgada, dobradiça empenada, cortina de PVC faltando ou porta que não fecha por completo deixam o ar frio escapar o dia inteiro e são causa frequente de temperatura subindo aos poucos. Passe a mão ao redor da porta fechada e sinta vazamento de frio; em câmaras de congelados, gelo acumulado ao redor da porta é sinal clássico de entrada de ar úmido.',
        'Olhe, sem desmontar nada, se os ventiladores do evaporador estão girando, se há bloqueio de gelo visível nas aletas e se as caixas estocadas não estão tampando a saída de ar frio. Do lado de fora, verifique se a unidade condensadora está com a área ao redor livre e sem sujeira aparente na grade. Não force degelo com água quente, não bata no gelo do evaporador e não altere os parâmetros do controlador: ajuste errado mascara o defeito e pode derrubar a temperatura do estoque inteiro.',
      ],
    },
    {
      id: 'causas-frequentes',
      heading: 'Causas frequentes de temperatura subindo em câmara frigorífica',
      paragraphs: [
        'Entre as causas técnicas mais comuns estão falta ou vazamento de fluido refrigerante, condensador sujo que não troca calor, ventilador do evaporador ou da condensadora com defeito, resistência ou ciclo de degelo falhando (o evaporador bloqueia de gelo e para de gelar), compressor com baixo rendimento, falha elétrica e sensor ou controlador com defeito. Cada uma tem um sintoma típico: gelo excessivo aponta para degelo ou vedação; subida rápida após queda de energia pede conferência elétrica e de partida; subida lenta ao longo de dias sugere condensador sujo, vazamento pequeno ou compressor cansado.',
        'Por isso o diagnóstico combina os registros do controlador com medições no local. Trocar peças por tentativa em câmara frigorífica é especialmente caro, porque enquanto se testa uma hipótese o estoque continua aquecendo. Com o histórico registrado — horários, temperaturas, alarmes e eventos — o técnico já chega com as hipóteses ordenadas e os instrumentos certos.',
      ],
    },
    {
      id: 'quando-emergencia-estoque',
      heading: 'Quando vira emergência: protegendo o estoque em Penha e na região',
      paragraphs: [
        'Se a temperatura continua subindo mesmo com porta e vedação conferidas, se o controlador está em alarme ou se a câmara é de congelados e já se aproxima da faixa de risco do produto, trate como emergência: reduza ao mínimo as aberturas de porta, não desligue o equipamento por conta própria sem orientação e chame a BC pelo WhatsApp (47) 3305-9452 enviando as fotos e anotações deste guia. A BC mantém emergências 24h via WhatsApp e a sede fica na Av. Antônio J. Tavares, 90, no Centro de Penha.',
        'Enquanto aguarda, organize o que puder ser transferido para outra câmara ou freezer do estabelecimento, começando pelos itens mais sensíveis, e mantenha o registro de temperaturas — ele vale tanto para o diagnóstico quanto para a decisão sobre o estoque. Condições de atendimento, deslocamento e orçamento são confirmados diretamente no contato para cada caso; esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'A temperatura da minha câmara frigorífica subiu. O que faço primeiro?', answer: 'Fotografe o controlador com a temperatura e o alarme, anote o horário e a temperatura esperada, confira porta, borracha de vedação e gelo visível no evaporador, e reduza as aberturas de porta. Com esses registros, chame a BC pelo WhatsApp (47) 3305-9452.' },
    { question: 'Posso mexer nos parâmetros do controlador para tentar baixar a temperatura?', answer: 'Não é recomendado. Alterar parâmetros sem diagnóstico mascara o defeito, pode forçar o compressor e ainda derrubar a temperatura do estoque. Anote os valores exibidos e passe ao técnico.' },
    { question: 'Câmara com gelo no evaporador é sinal de quê?', answer: 'Geralmente de falha no degelo (resistência, timer ou sensor), de porta vedando mal com entrada de ar úmido ou de ventilador com problema. O gelo bloqueia a passagem do ar e a temperatura sobe mesmo com o compressor trabalhando.' },
    { question: 'A câmara subiu de temperatura depois de um abastecimento grande. É defeito?', answer: 'Nem sempre. Carga quente em grande volume eleva a temperatura por horas até o sistema recuperar. Se em algumas horas a temperatura não voltar a cair, ou se subir de novo sem nova carga, é hora de chamar o técnico.' },
    { question: 'A BC atende emergência de câmara frigorífica em Penha?', answer: 'A BC mantém emergências 24h via WhatsApp (47) 3305-9452 e atende câmaras frigoríficas, walk-in coolers e beer caves de Penha e da região a partir da sede na Av. Antônio J. Tavares, 90, no Centro. Envie as fotos do controlador e os horários registrados para agilizar o atendimento.' },
  ],
  related: [
    { to: '/servicos/camara-frigorifica', label: 'Câmara frigorífica — página do serviço' },
    { to: '/blog/manutencao-preventiva-camara-frigorifica-penha-sc', label: 'Manutenção preventiva de câmara frigorífica em Penha' },
    { to: '/blog/geladeira-comercial-expositor-mercados-penha-sc', label: 'Geladeira comercial e expositor para mercados em Penha' },
    { to: '/blog/beer-cave-walk-in-cooler-penha-sc-bares-mercados', label: 'Beer cave e walk-in cooler em Penha' },
    { to: '/blog/loja-de-pecas-refrigeracao-penha-sc', label: 'Loja de peças de refrigeração em Penha' },
  ],
  date: '2026-12-23',
  waText: 'Olá! A temperatura da minha câmara frigorífica está subindo e li o guia no site da BC Refrigeração. Podem me ajudar?',
};

const bcItapema: ArticleData = {
  path: '/blog/refrigeracao-balneario-camboriu-itapema-sc',
  title: 'Refrigeração em Balneário Camboriú e Itapema SC: hotéis, condomínios, restaurantes e comércios da orla',
  description: 'Como a refrigeração muda em Balneário Camboriú e Itapema: ar-condicionado de hotéis e condomínios altos, câmaras e expositores de restaurantes e mercados da orla, maresia e revisão antes da temporada.',
  imagePath: '/refrigeracao-balneario-camboriu-itapema.svg',
  ogImagePath: '/og-refrigeracao-balneario-camboriu-itapema.jpg',
  imageAlt: 'Técnico fazendo manutenção em condensadora de ar-condicionado em hotel de frente para o mar no litoral catarinense, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Balneário Camboriú e Itapema • Litoral — SC',
  h1: 'Refrigeração em Balneário Camboriú e Itapema: o que muda na orla',
  lead: 'Outras pessoas pesquisaram por refrigeração em Balneário Camboriú, conserto de ar-condicionado em Itapema, câmara frigorífica para restaurante na orla e manutenção para hotéis e condomínios. Este guia diferencia as duas cidades e o que observar em cada uma.',
  intro: 'Balneário Camboriú e Itapema estão entre as cidades atendidas pela BC Refrigeração a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha — e têm um perfil bem diferente do de Penha: prédios altos e condomínios de temporada em Balneário Camboriú, hotéis e pousadas nas duas cidades, restaurantes, mercados e comércios de orla que trabalham no limite no verão. A maresia é intensa, a ocupação explode na temporada e um ar-condicionado ou uma câmara parando em janeiro custa muito mais caro do que a revisão de novembro. Este guia diferencia as demandas das duas cidades, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'balneario-camboriu-predios-hoteis',
      heading: 'Em Balneário Camboriú: condomínios altos, hotéis e ar-condicionado em escala',
      paragraphs: [
        'Em Balneário Camboriú, a demanda característica é a de escala vertical: condomínios residenciais altos com dezenas de condensadoras, hotéis e flats com ar-condicionado em todos os quartos e áreas comuns climatizadas o ano inteiro. Aqui, o trabalho é de manutenção programada — limpeza e higienização de splits, conferência de drenos para não pingar em fachadas e sacadas, troca programada de capacitores e sensores e PMOC para ambientes de uso coletivo, conforme a exigência aplicável a cada estabelecimento.',
        'O erro mais comum em prédio alto é tratar cada aparelho como caso isolado quando vários apresentam o mesmo sintoma: drenos entupidos em sequência, condensadoras sofrendo com o mesmo acúmulo de salitre ou quedas de tensão do condomínio queimando placas. Um olhar de conjunto, com histórico por torre e por andar, resolve a causa em vez de repetir visitas aparelho por aparelho.',
      ],
    },
    {
      id: 'itapema-pousadas-temporada',
      heading: 'Em Itapema: pousadas, casas de temporada e comércio que acorda no verão',
      paragraphs: [
        'Em Itapema, o perfil mistura moradores fixos, pousadas, casas e apartamentos de temporada e um comércio de bairro que ganha outro ritmo no verão, incluindo a Meia Praia e o Centro. O problema clássico é o imóvel que ficou fechado por meses: ar-condicionado com filtro e serpentina carregados e cheiro ao ligar, geladeira com borracha deformada, condensadora oxidada ou com ninho e máquina de lavar parada voltando a funcionar com vazamento.',
        'Para pousadas e locadores de temporada, a revisão completa antes do verão — ar-condicionado, geladeiras, freezers e máquinas de lavar de cada unidade — evita a avaliação negativa do hóspede que chegou e encontrou o quarto sem gelar. Quem deixa para janeiro disputa a agenda de emergência com a cidade inteira.',
      ],
      list: [
        'Limpeza e higienização de ar-condicionado antes da temporada',
        'Conferência de drenos em sacadas e fachadas de prédios altos',
        'Revisão de geladeiras e freezers de imóveis fechados por meses',
        'Limpeza de condensadoras expostas ao salitre da orla',
        'Câmaras e expositores de restaurantes e mercados conferidos antes do pico',
        'Histórico de manutenção por unidade em condomínios e hotéis',
      ],
    },
    {
      id: 'restaurantes-mercados-orla',
      heading: 'Restaurantes, mercados e comércios da orla: câmaras, expositores e máquinas de gelo',
      paragraphs: [
        'Nas duas cidades, restaurantes, peixarias, mercados e lojas de conveniência da orla dependem de câmaras frigoríficas, expositores, beer caves, máquinas de gelo e chopeiras trabalhando sem folga na temporada. O planejamento que funciona é o de revisar no fim da primavera: vedação de portas, limpeza de condensadores, conferência de controladores e temperaturas registradas em horário de pico, com as peças de desgaste identificadas antes que falhem.',
        'Máquina de gelo merece atenção própria: é o equipamento que mais sofre com água, calor e uso contínuo no verão, e a produção que cai aos poucos costuma ser percebida só quando a demanda dobra. Limpeza higiênica, conferência do ciclo e do nível de produção fazem parte da mesma revisão dos demais equipamentos frios do estabelecimento.',
      ],
    },
    {
      id: 'como-pedir-atendimento-bc-itapema',
      heading: 'Como pedir atendimento em Balneário Camboriú e Itapema',
      paragraphs: [
        'Para condomínios, hotéis, pousadas e comércios, o pedido começa pelo WhatsApp (47) 3305-9452: informe a cidade, o tipo de estabelecimento, quantos equipamentos são e o sintoma ou o objetivo (revisão de temporada, PMOC, conserto pontual). Para residências e imóveis de temporada, envie o tipo de equipamento, marca e modelo quando houver, o sintoma e há quanto tempo o imóvel ou o aparelho ficou parado.',
        'Balneário Camboriú e Itapema fazem parte das cidades atendidas listadas no site da BC, e a agenda para cada endereço é confirmada diretamente no contato, conforme o tipo de serviço e o deslocamento a partir de Penha. Disponibilidade, condições de orçamento e garantia são confirmadas pela equipe para cada caso — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração atende Balneário Camboriú e Itapema?', answer: 'Sim. Balneário Camboriú e Itapema estão entre as cidades atendidas listadas no site da BC, a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha. A agenda para cada endereço é confirmada pelo WhatsApp (47) 3305-9452.' },
    { question: 'Condomínio em Balneário Camboriú: vale fazer manutenção programada de ar-condicionado?', answer: 'Vale. Com dezenas de aparelhos, a manutenção programada com histórico por unidade resolve causas repetidas (drenos, salitre nas condensadoras, placas) em vez de repetir consertos isolados, e mantém os ambientes dentro das exigências aplicáveis, como o PMOC quando cabível.' },
    { question: 'Imóvel de temporada em Itapema fechado por meses: o que revisar?', answer: 'Ar-condicionado (filtros, serpentina, dreno e condensadora), geladeira (borracha, partida e temperatura), freezer e máquina de lavar. A revisão antes da temporada evita descobrir o defeito com o hóspede ou a família já no imóvel.' },
    { question: 'A maresia de Balneário Camboriú e Itapema prejudica os equipamentos?', answer: 'Sim. O salitre da orla acelera a oxidação de condensadoras, serpentinas, gabinetes e partes elétricas. Limpeza periódica da condensadora, conferência de terminais e inspeção programada prolongam a vida útil, principalmente em prédios de frente para o mar.' },
    { question: 'Restaurante na orla: quando revisar câmara, expositor e máquina de gelo?', answer: 'No fim da primavera, antes do pico: vedação de portas, condensadores limpos, controladores conferidos e produção da máquina de gelo medida. Na temporada, esses equipamentos trabalham no limite e a agenda de emergência fica disputada.' },
  ],
  related: [
    { to: '/refrigeracao/balneario-camboriu', label: 'Refrigeração em Balneário Camboriú' },
    { to: '/refrigeracao/itapema', label: 'Refrigeração em Itapema' },
    { to: '/refrigeracao/porto-belo', label: 'Refrigeração em Porto Belo' },
    { to: '/refrigeracao/bombinhas', label: 'Refrigeração em Bombinhas' },
    { to: '/blog/refrigeracao-navegantes-itajai-sc-porto-aeroporto', label: 'Refrigeração em Navegantes e Itajaí: porto e aeroporto' },
  ],
  date: '2026-12-23',
  waText: 'Olá! Estou em Balneário Camboriú/Itapema e li o guia de refrigeração no site da BC Refrigeração. Podem me ajudar com um orçamento?',
};

export function BlogCamaraTemperaturaPage() { return <ArticlePage data={camaraTemperatura} />; }
export function BlogBcItapemaPage() { return <ArticlePage data={bcItapema} />; }

const portoBeloBombinhas: ArticleData = {
  path: '/blog/refrigeracao-porto-belo-bombinhas-sc',
  title: 'Refrigeração em Porto Belo e Bombinhas SC: pousadas, restaurantes e casas de veraneio',
  description: 'Como a refrigeração muda em Porto Belo e Bombinhas: pousadas e casas de veraneio, restaurantes e mercados de praia, maresia, imóveis fechados por meses e revisão antes da temporada.',
  imagePath: '/refrigeracao-porto-belo-bombinhas.svg',
  ogImagePath: '/og-refrigeracao-porto-belo-bombinhas.jpg',
  imageAlt: 'Técnico fazendo manutenção em expositor refrigerado de restaurante de praia no litoral catarinense, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Porto Belo e Bombinhas • Litoral — SC',
  h1: 'Refrigeração em Porto Belo e Bombinhas: veraneio, pousadas e orla',
  lead: 'Outras pessoas pesquisaram por refrigeração em Porto Belo, conserto de geladeira em Bombinhas, ar-condicionado para pousada e revisão de equipamentos antes da temporada. Este guia diferencia as duas cidades e o que observar em cada uma.',
  intro: 'Porto Belo e Bombinhas estão entre as cidades atendidas pela BC Refrigeração a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha. São cidades de veraneio intenso: pousadas, casas e apartamentos de temporada, restaurantes, peixarias e mercados de praia que trabalham no limite no verão e ficam meses com movimento baixo no resto do ano. Esse ciclo de abre e fecha é o que mais desgasta geladeiras, freezers, ar-condicionados, expositores e máquinas de gelo — e é o tema deste guia, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'porto-belo-pousadas-marinas',
      heading: 'Em Porto Belo: pousadas, marinas e comércio da orla',
      paragraphs: [
        'Em Porto Belo, a demanda característica mistura pousadas, restaurantes e peixarias da orla, mercados de bairro e imóveis de veraneio. Câmaras frigoríficas e expositores de pescado e bebidas trabalham dobrado na temporada, e a proximidade do mar acelera a oxidação de condensadoras, gabinetes e partes elétricas. A revisão que funciona aqui é a do fim da primavera: limpeza de condensadores, conferência de vedações e controladores e medição de temperaturas em horário de pico.',
        'Para pousadas, o ponto crítico é a soma de pequenos equipamentos: geladeiras e frigobares de cada quarto, freezer da cozinha, máquina de gelo e ar-condicionado de todas as unidades. Um histórico por unidade, com data e serviço de cada revisão, evita descobrir o defeito justamente com o hóspede no quarto.',
      ],
    },
    {
      id: 'bombinhas-imoveis-fechados',
      heading: 'Em Bombinhas: imóveis fechados por meses e a volta na temporada',
      paragraphs: [
        'Em Bombinhas, o problema clássico é o imóvel que ficou fechado por meses: ar-condicionado com filtro e serpentina carregados e cheiro ao ligar, geladeira com borracha deformada ou ressecada, condensadora com ninho ou oxidação e máquina de lavar parada voltando a funcionar com vazamento. Ligar tudo na véspera da chegada da família ou dos locatários é o roteiro mais comum de emergência de dezembro e janeiro.',
        'A revisão preventiva resolve esse roteiro: testar cada equipamento com antecedência, limpar filtros e serpentinas, conferir drenos, borrachas e partidas e registrar temperaturas. O que aparecer de desgaste aparece com tempo de corrigir, fora da disputa de agenda da temporada.',
      ],
      list: [
        'Revisão de geladeiras e freezers de imóveis fechados por meses',
        'Limpeza e higienização de ar-condicionado antes da temporada',
        'Conferência de condensadoras expostas ao salitre da orla',
        'Câmaras e expositores de restaurantes e mercados conferidos antes do pico',
        'Máquinas de gelo com limpeza e produção medidas antes do verão',
        'Histórico de manutenção por unidade em pousadas e condomínios',
      ],
    },
    {
      id: 'maresia-temporada',
      heading: 'Maresia e temporada: por que o litoral desgasta mais',
      paragraphs: [
        'O salitre da orla acelera a oxidação de serpentinas, condensadoras, terminais elétricos e gabinetes. Somado a isso, na temporada os equipamentos trabalham mais horas, com portas abertas mais vezes e ambientes mais quentes — a combinação que transforma um desgaste pequeno em parada total. Limpeza periódica da condensadora, conferência de terminais e inspeção programada são o que separa a manutenção barata do conserto de emergência em janeiro.',
        'Máquina de gelo merece atenção própria nas duas cidades: sofre com água, calor e uso contínuo, e a produção que cai aos poucos só é percebida quando a demanda dobra. Limpeza higiênica, conferência do ciclo e do nível de produção entram na mesma revisão dos demais equipamentos frios.',
      ],
    },
    {
      id: 'como-pedir-atendimento-porto-belo-bombinhas',
      heading: 'Como pedir atendimento em Porto Belo e Bombinhas',
      paragraphs: [
        'O pedido começa pelo WhatsApp (47) 3305-9452: informe a cidade, se é pousada, comércio ou residência de veraneio, quantos equipamentos são e o sintoma ou o objetivo (revisão de temporada ou conserto pontual). Para imóveis fechados, diga há quanto tempo estão parados e quais equipamentos precisam voltar a funcionar.',
        'Porto Belo e Bombinhas fazem parte das cidades atendidas listadas no site da BC, e a agenda para cada endereço é confirmada diretamente no contato, conforme o tipo de serviço e o deslocamento a partir de Penha. Disponibilidade, condições de orçamento e garantia são confirmadas pela equipe para cada caso — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração atende Porto Belo e Bombinhas?', answer: 'Sim. Porto Belo e Bombinhas estão entre as cidades atendidas listadas no site da BC, a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha. A agenda para cada endereço é confirmada pelo WhatsApp (47) 3305-9452.' },
    { question: 'Casa de veraneio em Bombinhas fechada por meses: o que revisar?', answer: 'Ar-condicionado (filtros, serpentina, dreno e condensadora), geladeira (borracha, partida e temperatura), freezer e máquina de lavar. A revisão antes da temporada evita descobrir o defeito com a família ou os locatários já no imóvel.' },
    { question: 'Pousada em Porto Belo: vale revisão programada?', answer: 'Vale. Com muitos equipamentos pequenos por unidade, a revisão programada com histórico por quarto resolve desgastes antes da temporada e evita avaliação negativa de hóspede por geladeira ou ar-condicionado com defeito.' },
    { question: 'A maresia prejudica os equipamentos em Porto Belo e Bombinhas?', answer: 'Sim. O salitre acelera a oxidação de condensadoras, serpentinas, gabinetes e partes elétricas. Limpeza periódica e inspeção programada prolongam a vida útil, principalmente em imóveis de frente para o mar.' },
    { question: 'Quando revisar câmara, expositor e máquina de gelo de restaurante de praia?', answer: 'No fim da primavera, antes do pico: vedação de portas, condensadores limpos, controladores conferidos e produção da máquina de gelo medida. Na temporada esses equipamentos trabalham no limite.' },
  ],
  related: [
    { to: '/refrigeracao/porto-belo', label: 'Refrigeração em Porto Belo' },
    { to: '/refrigeracao/bombinhas', label: 'Refrigeração em Bombinhas' },
    { to: '/blog/refrigeracao-balneario-camboriu-itapema-sc', label: 'Refrigeração em Balneário Camboriú e Itapema' },
    { to: '/blog/maquina-de-gelo-comercios-penha-sc-temporada', label: 'Máquina de gelo para comércios na temporada' },
    { to: '/blog/camara-frigorifica-temperatura-subindo-penha-sc-o-que-verificar', label: 'Câmara frigorífica com temperatura subindo: o que verificar' },
  ],
  date: '2026-12-25',
  waText: 'Olá! Estou em Porto Belo/Bombinhas e li o guia de refrigeração no site da BC Refrigeração. Podem me ajudar?',
};

const valeItajai: ArticleData = {
  path: '/blog/refrigeracao-vale-do-itajai-brusque-gaspar-blumenau-sc',
  title: 'Refrigeração no Vale do Itajaí SC: Brusque, Gaspar e Blumenau — comércio, indústria e distribuição',
  description: 'Como a refrigeração muda no Vale do Itajaí: câmaras e expositores do comércio de Brusque, distribuidoras em Gaspar e Blumenau, manutenção programada e o que registrar antes de chamar o técnico.',
  imagePath: '/refrigeracao-vale-do-itajai.svg',
  ogImagePath: '/og-refrigeracao-vale-do-itajai.jpg',
  imageAlt: 'Técnico conferindo o painel de controle de uma câmara frigorífica industrial em centro de distribuição, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Vale do Itajaí • Brusque, Gaspar e Blumenau — SC',
  h1: 'Refrigeração no Vale do Itajaí: Brusque, Gaspar e Blumenau',
  lead: 'Outras pessoas pesquisaram por refrigeração em Brusque, câmara frigorífica em Blumenau, manutenção de expositor em Gaspar e conserto comercial no Vale do Itajaí. Este guia diferencia as três cidades e o perfil de cada demanda.',
  intro: 'Brusque, Gaspar e Blumenau estão entre as cidades atendidas pela BC Refrigeração a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha — com um perfil bem diferente do litoral: comércio forte e turismo de compras em Brusque, distribuidoras e logística ao longo da BR-470 em Gaspar e Blumenau, restaurantes, mercados, hotéis e indústrias nas três cidades. Aqui o frio é ferramenta de trabalho o ano inteiro, não só na temporada, e a parada de uma câmara ou de um expositor aparece direto no faturamento. Este guia diferencia as demandas de cada cidade, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'brusque-comercio-compras',
      heading: 'Em Brusque: comércio, turismo de compras e expositores no limite',
      paragraphs: [
        'Em Brusque, o comércio de vestuário e o turismo de compras movimentam restaurantes, lanchonetes, mercados e lojas de conveniência que dependem de expositores, câmaras frigoríficas, máquinas de gelo e ar-condicionado de salões grandes. O sintoma típico é o expositor que não mantém a temperatura nos dias de maior movimento: porta aberta o tempo todo, condensador sujo e carga de mercadoria acima do ritmo normal.',
        'A resposta que funciona é manutenção programada fora dos picos de compras: limpeza de condensadores, conferência de vedações, controladores e ventiladores, com temperaturas registradas em horário de movimento real — não de loja vazia.',
      ],
    },
    {
      id: 'gaspar-blumenau-distribuicao',
      heading: 'Em Gaspar e Blumenau: distribuidoras, câmaras e frio contínuo',
      paragraphs: [
        'Em Gaspar e em Blumenau, a demanda característica é a de distribuição: câmaras frigoríficas e walk-in coolers de distribuidoras de alimentos e bebidas, centros de distribuição ao longo da BR-470 e cozinhas industriais e restaurantes que não param. Nesse perfil, a câmara trabalha 24 horas e qualquer subida de temperatura vira risco de estoque — o registro de controlador, alarmes e horários, como no guia de câmara com temperatura subindo, é o que acelera o diagnóstico.',
        'Hotéis, cervejarias, restaurantes e eventos em Blumenau somam beer caves, chopeiras e máquinas de gelo à lista, com picos em festas e fins de semana. Revisar vedações, degelos e controladores antes dos períodos de evento é o que evita a emergência no dia de maior movimento.',
      ],
      list: [
        'Câmaras frigoríficas e walk-in coolers de distribuidoras com registro de temperaturas',
        'Expositores e freezers de mercados e restaurantes conferidos em horário de pico',
        'Beer caves e chopeiras de bares e cervejarias revisadas antes de eventos',
        'Ar-condicionado de salões comerciais e ambientes de uso coletivo com PMOC quando aplicável',
        'Manutenção programada com histórico por equipamento e por unidade',
        'Atendimento emergencial de câmara com fotos do controlador e horários anotados',
      ],
    },
    {
      id: 'diferenca-vale-litoral',
      heading: 'Vale x litoral: o que muda no desgaste dos equipamentos',
      paragraphs: [
        'Diferente da orla, no Vale do Itajaí a maresia pesa menos e o uso contínuo pesa mais: câmaras e expositores que nunca desligam acumulam horas de compressor, degelos e aberturas de porta o ano inteiro. O desgaste aparece em ventiladores, resistências de degelo, borrachas de vedação e condensadores sujos por poeira de galpão e de rua — menos oxidação salina, mais fadiga de uso.',
        'Por isso, no Vale, o calendário de manutenção preventiva manda mais do que a estação do ano: intervalos regulares por equipamento, com limpeza, medições e troca programada de itens de desgaste, custam menos do que a parada não planejada de uma distribuidora ou de um restaurante em dia de evento.',
      ],
    },
    {
      id: 'como-pedir-atendimento-vale',
      heading: 'Como pedir atendimento no Vale do Itajaí',
      paragraphs: [
        'O pedido começa pelo WhatsApp (47) 3305-9452: informe a cidade (Brusque, Gaspar ou Blumenau), o tipo de estabelecimento, o equipamento e o sintoma ou o objetivo (manutenção programada ou conserto pontual). Para câmaras, envie a foto do controlador com a temperatura e os horários registrados.',
        'Brusque, Gaspar e Blumenau fazem parte das cidades atendidas listadas no site da BC, e a agenda para cada endereço é confirmada diretamente no contato, conforme o tipo de serviço e o deslocamento a partir de Penha. Disponibilidade, condições de orçamento e garantia são confirmadas pela equipe para cada caso — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração atende Brusque, Gaspar e Blumenau?', answer: 'Sim. As três cidades estão entre as atendidas listadas no site da BC, a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha. A agenda para cada endereço é confirmada pelo WhatsApp (47) 3305-9452.' },
    { question: 'Distribuidora em Gaspar ou Blumenau: como evitar parada da câmara?', answer: 'Com manutenção programada e registro contínuo de temperaturas: limpeza de condensadores, conferência de degelo, vedações e controladores em intervalos regulares, e troca programada dos itens de desgaste antes que falhem.' },
    { question: 'Expositor de mercado em Brusque não mantém a temperatura no movimento. É defeito?', answer: 'Pode ser sobrecarga de uso (portas abertas, carga quente, condensador sujo) ou defeito começando. Registrar a temperatura em horário de pico e conferir vedação e condensador são os primeiros passos antes do diagnóstico técnico.' },
    { question: 'No Vale do Itajaí o desgaste é diferente do litoral?', answer: 'Sim. No Vale pesa mais o uso contínuo o ano inteiro (horas de compressor, degelos, aberturas de porta) e menos a oxidação da maresia. Por isso o calendário preventivo por equipamento é ainda mais importante.' },
    { question: 'A BC faz manutenção programada para comércios do Vale?', answer: 'A BC atende câmaras, expositores, beer caves, chopeiras, máquinas de gelo e ar-condicionado comercial de Brusque, Gaspar e Blumenau. O plano e a periodicidade são definidos no contato pelo WhatsApp (47) 3305-9452, conforme os equipamentos de cada estabelecimento.' },
  ],
  related: [
    { to: '/refrigeracao/brusque', label: 'Refrigeração em Brusque' },
    { to: '/refrigeracao/gaspar', label: 'Refrigeração em Gaspar' },
    { to: '/refrigeracao/blumenau', label: 'Refrigeração em Blumenau' },
    { to: '/blog/camara-frigorifica-temperatura-subindo-penha-sc-o-que-verificar', label: 'Câmara frigorífica com temperatura subindo: o que verificar' },
    { to: '/blog/sistema-rak-refrigeracao-industrial-penha-sc', label: 'Sistema RAK: refrigeração para supermercados e indústrias' },
  ],
  date: '2026-12-25',
  waText: 'Olá! Estou no Vale do Itajaí (Brusque/Gaspar/Blumenau) e li o guia de refrigeração no site da BC Refrigeração. Podem me ajudar?',
};

export function BlogPortoBeloBombinhasPage() { return <ArticlePage data={portoBeloBombinhas} />; }
export function BlogValeItajaiPage() { return <ArticlePage data={valeItajai} />; }

const arPingando: ArticleData = {
  path: '/blog/ar-condicionado-pingando-vazando-agua-penha-sc',
  title: 'Ar-condicionado pingando ou vazando água em Penha SC: causas, o que fazer e quando chamar o técnico',
  description: 'Ar-condicionado pingando, vazando água, com cheiro ou não gelando no calor de Penha: causas frequentes, o que conferir sem abrir o aparelho, riscos de insistir e quando chamar a assistência.',
  imagePath: '/ar-condicionado-pingando-penha.svg',
  ogImagePath: '/og-ar-condicionado-pingando-penha.jpg',
  imageAlt: 'Técnico conferindo o dreno de um ar-condicionado split em apartamento no litoral de Penha, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Ar-condicionado • Penha — SC',
  h1: 'Ar-condicionado pingando ou vazando água em Penha: o que fazer',
  lead: 'Outras pessoas pesquisaram por ar-condicionado pingando, ar-condicionado vazando água, ar-condicionado com cheiro e ar-condicionado que não gela no calor. Este guia reúne as causas mais frequentes e o que registrar antes de chamar o técnico em Penha e região.',
  intro: 'A BC Refrigeração atende ar-condicionado a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha — instalação, conserto, limpeza e higienização. No verão, o sintoma que mais aparece é o split pingando dentro do ambiente: quase sempre é água de condensação que não está saindo pelo dreno. Este guia explica as causas prováveis, o que dá para conferir com segurança e os sinais de que é hora de desligar e chamar a assistência, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'por-que-pinga',
      heading: 'Por que o ar-condicionado pinga ou vaza água',
      paragraphs: [
        'Todo split produz água ao resfriar o ar: a umidade condensa na serpentina e escorre para a bandeja, de onde sai pelo dreno. Quando essa água aparece na parede, no piso ou pingando da evaporadora, as causas frequentes são dreno entupido por limo e sujeira, bandeja suja, mangueira do dreno dobrada ou com caída errada, filtros muito sujos reduzindo a troca de calor e, nos dias de calor extremo no litoral, condensação acima do normal pelo uso contínuo.',
        'Pingar pelo lado de fora, na condensadora, é diferente: ali o gotejamento pode ser normal conforme o modo e o modelo. O sinal de problema é água dentro do ambiente, mancha na parede, cheiro forte ao ligar ou o aparelho desligando sozinho.',
      ],
      list: [
        'Dreno entupido por limo, poeira e sujeira acumulada',
        'Bandeja de condensado suja ou trincada',
        'Mangueira do dreno dobrada, esmagada ou sem caída',
        'Filtros de ar muito sujos e serpentina congelando',
        'Instalação com dreno sem o desnível correto',
        'Uso contínuo em dias de calor e umidade altos na orla',
      ],
    },
    {
      id: 'o-que-conferir',
      heading: 'O que conferir antes de chamar, sem abrir o aparelho',
      paragraphs: [
        'Desligue o aparelho se a água estiver escorrendo perto de tomada ou parte elétrica. Depois, confira o que é externo e seguro: limpe os filtros de ar removíveis com água e deixe secar à sombra, veja se a saída do dreno do lado de fora está livre e desobstruída, observe se o pingamento acontece só em dias de uso intenso ou em qualquer uso e anote há quanto tempo foi a última limpeza completa.',
        'Não abra a evaporadora, não mexa em placa eletrônica e não use produtos químicos por conta própria: além do risco elétrico, desmontagem sem técnica costuma quebrar travas e piorar o vazamento. Foto do local do pingamento e do modelo do aparelho, enviados no primeiro contato, aceleram o diagnóstico.',
      ],
    },
    {
      id: 'cheiro-e-nao-gela',
      heading: 'Cheiro ao ligar e ar que não gela: sintomas que andam juntos',
      paragraphs: [
        'Cheiro de mofo ao ligar indica sujeira e umidade acumuladas em filtros, serpentina e bandeja — a mesma sujeira que entope o dreno. Já o ar que ventila mas não gela pode envolver filtros sujos, serpentina congelada, condensadora obstruída pela maresia ou falta de gás por vazamento, e cada causa pede um procedimento diferente.',
        'Limpeza e higienização completas resolvem a parte de sujeira, dreno e cheiro. Sintoma de não gelar com limpeza em dia, gelo na tubulação ou desligamentos repetidos pede diagnóstico técnico antes de qualquer recarga — completar gás sem achar o vazamento só adia o problema.',
      ],
    },
    {
      id: 'como-pedir-atendimento-ar',
      heading: 'Como pedir atendimento em Penha e região',
      paragraphs: [
        'O pedido começa pelo WhatsApp (47) 3305-9452: informe o bairro em Penha ou a cidade, a marca e a capacidade do aparelho se souber, o sintoma (pingando, vazando, cheiro, não gela) e há quanto tempo foi a última limpeza. Foto do pingamento e do modelo ajuda a equipe a separar limpeza de conserto.',
        'Penha e as cidades da região fazem parte da área atendida listada no site da BC, e a agenda para cada endereço é confirmada diretamente no contato, conforme o tipo de serviço. Disponibilidade, condições de orçamento e garantia são confirmadas pela equipe para cada caso — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'Ar-condicionado pingando dentro de casa é normal?', answer: 'Não. Água dentro do ambiente indica dreno entupido, bandeja suja, mangueira dobrada ou instalação do dreno sem caída. Desligue se a água estiver perto de parte elétrica e chame a assistência pelo WhatsApp (47) 3305-9452.' },
    { question: 'Limpar o filtro resolve o vazamento de água do split?', answer: 'Ajuda quando o filtro muito sujo faz parte do problema, mas dreno entupido e bandeja suja pedem limpeza completa do aparelho. Se o pingamento continuar depois dos filtros limpos, é caso de assistência técnica.' },
    { question: 'Ar-condicionado com cheiro de mofo precisa de higienização?', answer: 'Na prática, sim: o cheiro vem de sujeira e umidade em filtros, serpentina e bandeja. A higienização completa trata essas partes e também previne o entupimento do dreno que causa o vazamento.' },
    { question: 'A BC instala, limpa e conserta ar-condicionado no Centro e na Armação, em Penha?', answer: 'Sim. A BC atende instalação, conserto, limpeza e higienização de ar-condicionado em Penha a partir da sede na Av. Antônio J. Tavares, 90, no Centro, incluindo a Armação e os demais bairros listados no site. A agenda é confirmada pelo WhatsApp (47) 3305-9452.' },
    { question: 'Ar que não gela no calor é sempre falta de gás?', answer: 'Não. Filtros sujos, serpentina congelada, condensadora suja ou obstruída e uso acima da capacidade também derrubam o rendimento. Falta de gás por vazamento é uma das causas e pede diagnóstico antes de recarga.' },
  ],
  related: [
    { to: '/servicos/ar-condicionado', label: 'Ar-condicionado: instalação, conserto e limpeza' },
    { to: '/blog/conserto-instalacao-limpeza-ar-condicionado-penha-sc', label: 'Conserto, instalação e limpeza de ar-condicionado em Penha' },
    { to: '/blog/refrigeracao-bairros-penha-sc-centro-armacao-praia-alegre', label: 'Refrigeração nos bairros de Penha' },
    { to: '/blog/refrigeracao-balneario-picarras-barra-velha-sc', label: 'Refrigeração em Balneário Piçarras e Barra Velha' },
  ],
  date: '2026-12-28',
  waText: 'Olá! Meu ar-condicionado está pingando/vazando em Penha e li o guia no site da BC Refrigeração. Podem me ajudar?',
};

const joinvilleJaragua: ArticleData = {
  path: '/blog/refrigeracao-joinville-jaragua-do-sul-sc',
  title: 'Refrigeração em Joinville e Jaraguá do Sul SC: indústria, comércio e distribuição',
  description: 'Como a refrigeração muda em Joinville e Jaraguá do Sul: câmaras e expositores da indústria e do comércio, distribuidoras, manutenção programada e o que registrar antes de chamar o técnico.',
  imagePath: '/refrigeracao-joinville-jaragua.svg',
  ogImagePath: '/og-refrigeracao-joinville-jaragua.jpg',
  imageAlt: 'Técnico conferindo o painel de uma câmara frigorífica em centro de distribuição no norte catarinense, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Norte de SC • Joinville e Jaraguá do Sul',
  h1: 'Refrigeração em Joinville e Jaraguá do Sul: indústria e distribuição',
  lead: 'Outras pessoas pesquisaram por refrigeração em Joinville, câmara frigorífica em Jaraguá do Sul, manutenção de expositor comercial e conserto industrial no norte de Santa Catarina. Este guia diferencia as duas cidades e o perfil de cada demanda.',
  intro: 'Joinville e Jaraguá do Sul estão entre as cidades atendidas pela BC Refrigeração a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha — com perfil industrial forte: fábricas, distribuidoras, mercados, restaurantes e redes de comércio que dependem de câmaras frigoríficas, expositores, walk-in coolers e ar-condicionado de grandes ambientes o ano inteiro. Este guia diferencia as demandas das duas cidades, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'joinville-industria-comercio',
      heading: 'Em Joinville: indústria, distribuidoras e comércio grande',
      paragraphs: [
        'Em Joinville, a maior cidade do estado, a demanda característica mistura indústrias, centros de distribuição, supermercados e restaurantes de grande movimento. Câmaras que trabalham 24 horas, expositores abertos o dia todo e sistemas centrais de climatização pedem manutenção programada com registro de temperaturas e histórico por equipamento — a parada não planejada aparece direto no estoque e no atendimento.',
        'O sintoma típico é a subida lenta de temperatura percebida no controlador ou no alarme. Registrar horários, temperatura mostrada e fotos do painel, como no guia de câmara com temperatura subindo, encurta o diagnóstico quando o técnico chega.',
      ],
    },
    {
      id: 'jaragua-comercio-industria',
      heading: 'Em Jaraguá do Sul: indústria, mercados e restaurantes',
      paragraphs: [
        'Em Jaraguá do Sul, indústria e comércio dividem a demanda: câmaras e expositores de mercados e açougues, cozinhas de restaurantes, máquinas de gelo e beer caves de bares, além do ar-condicionado de escritórios, lojas e ambientes industriais. O desgaste dominante é o de uso contínuo: horas de compressor, degelos, ventiladores e borrachas de vedação trabalhando sem pausa.',
        'A resposta é calendário preventivo por equipamento: limpeza de condensadores, conferência de degelo, vedações e controladores em intervalos regulares, com troca programada dos itens de desgaste antes da falha.',
      ],
      list: [
        'Câmaras frigoríficas e walk-in coolers de distribuidoras com registro de temperaturas',
        'Expositores e freezers de mercados conferidos em horário de pico',
        'Sistemas RAK e refrigeração central de supermercados com histórico por equipamento',
        'Ar-condicionado de lojas, escritórios e ambientes industriais com manutenção programada',
        'Máquinas de gelo e beer caves revisadas antes de períodos de maior movimento',
        'Atendimento de câmara em emergência com fotos do controlador e horários anotados',
      ],
    },
    {
      id: 'norte-diferenca-litoral',
      heading: 'Norte industrial x litoral: o que muda no desgaste',
      paragraphs: [
        'Diferente das cidades de veraneio da orla, em Joinville e em Jaraguá do Sul não há ciclo de abre e fecha da temporada: o equipamento trabalha o ano inteiro e a maresia pesa menos do que a fadiga de uso. Poeira de galpão, calor de ambientes industriais e aberturas constantes de porta sujam condensadores e derrubam o rendimento aos poucos, até a parada.',
        'Por isso, no norte, quem manda é o plano de manutenção: intervalos regulares, medições registradas e revisão antes dos períodos de pico de produção e de vendas custam menos do que a emergência com estoque em risco.',
      ],
    },
    {
      id: 'como-pedir-atendimento-norte',
      heading: 'Como pedir atendimento em Joinville e Jaraguá do Sul',
      paragraphs: [
        'O pedido começa pelo WhatsApp (47) 3305-9452: informe a cidade, o tipo de estabelecimento, o equipamento e o sintoma ou o objetivo (manutenção programada ou conserto pontual). Para câmaras, envie a foto do controlador com a temperatura e os horários registrados.',
        'Joinville e Jaraguá do Sul fazem parte das cidades atendidas listadas no site da BC, e a agenda para cada endereço é confirmada diretamente no contato, conforme o tipo de serviço e o deslocamento a partir de Penha. Disponibilidade, condições de orçamento e garantia são confirmadas pela equipe para cada caso — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração atende Joinville e Jaraguá do Sul?', answer: 'Sim. As duas cidades estão entre as atendidas listadas no site da BC, a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha. A agenda para cada endereço é confirmada pelo WhatsApp (47) 3305-9452.' },
    { question: 'Distribuidora em Joinville: como evitar a parada da câmara?', answer: 'Com manutenção programada e registro contínuo de temperaturas: limpeza de condensadores, conferência de degelo, vedações e controladores em intervalos regulares e troca programada dos itens de desgaste.' },
    { question: 'Em Jaraguá do Sul o desgaste é diferente do litoral?', answer: 'Sim. No norte industrial pesa mais o uso contínuo o ano inteiro e menos a maresia e o ciclo de temporada. Por isso o calendário preventivo por equipamento é ainda mais importante.' },
    { question: 'Expositor de mercado em Joinville perde temperatura no movimento. O que registrar?', answer: 'A temperatura em horário de pico, os horários de abertura intensa de portas e fotos do controlador. Conferir vedação, condensador e carga de mercadoria são os primeiros passos do diagnóstico.' },
    { question: 'A BC faz manutenção programada para indústrias e comércios do norte de SC?', answer: 'A BC atende câmaras, expositores, walk-in coolers, sistemas RAK, máquinas de gelo e ar-condicionado comercial e industrial de Joinville e Jaraguá do Sul. O plano e a periodicidade são definidos no contato pelo WhatsApp (47) 3305-9452.' },
  ],
  related: [
    { to: '/refrigeracao/joinville', label: 'Refrigeração em Joinville' },
    { to: '/refrigeracao/jaragua-do-sul', label: 'Refrigeração em Jaraguá do Sul' },
    { to: '/blog/refrigeracao-vale-do-itajai-brusque-gaspar-blumenau-sc', label: 'Refrigeração no Vale do Itajaí' },
    { to: '/blog/camara-frigorifica-temperatura-subindo-penha-sc-o-que-verificar', label: 'Câmara frigorífica com temperatura subindo: o que verificar' },
    { to: '/blog/sistema-rak-refrigeracao-industrial-penha-sc', label: 'Sistema RAK: refrigeração para supermercados e indústrias' },
  ],
  date: '2026-12-28',
  waText: 'Olá! Estou em Joinville/Jaraguá do Sul e li o guia de refrigeração no site da BC Refrigeração. Podem me ajudar?',
};

export function BlogArPingandoPage() { return <ArticlePage data={arPingando} />; }
export function BlogJoinvilleJaraguaPage() { return <ArticlePage data={joinvilleJaragua} />; }

const maquinaSorvete: ArticleData = {
  path: '/blog/maquina-de-sorvete-sorveterias-penha-sc-temporada',
  title: 'Máquina de sorvete para sorveterias em Penha SC: conserto, manutenção e preparo para a temporada',
  description: 'Máquina de sorvete mole ou dura em Penha: sorvete saindo mole, máquina que não congela, barulho e vazamento — causas frequentes, o que registrar, higienização e quando chamar a assistência antes da temporada.',
  imagePath: '/maquina-de-sorvete-sorveterias-penha.svg',
  ogImagePath: '/og-maquina-de-sorvete-sorveterias-penha.jpg',
  imageAlt: 'Técnico fazendo manutenção em máquina de sorvete comercial dentro de uma sorveteria beira-mar em Penha, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Máquina de sorvete • Penha — SC',
  h1: 'Máquina de sorvete em Penha: conserto e preparo para a temporada',
  lead: 'Outras pessoas pesquisaram por conserto de máquina de sorvete, máquina de sorvete que não congela, sorvete saindo mole e manutenção de máquina de sorvete para sorveterias. Este guia reúne os sintomas mais frequentes e o que registrar antes de chamar o técnico em Penha e região.',
  intro: 'A BC Refrigeração atende máquinas de sorvete comerciais e industriais a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha — o serviço está listado no site, na página de máquina de sorvete comercial e industrial. Na temporada, a sorveteria não pode parar no meio do movimento: este guia explica as causas prováveis de cada sintoma, o que dá para conferir com segurança e por que a revisão antes do verão evita a emergência, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'sintomas-maquina-sorvete',
      heading: 'Sintomas mais comuns: sorvete mole, não congela, barulho e vazamento',
      paragraphs: [
        'Sorvete saindo mole ou perdendo o ponto ao longo do dia costuma indicar condensador sujo, ventilação do ambiente insuficiente, mistura fora da proporção indicada pelo fabricante ou desgaste do sistema de refrigeração. Máquina que demora cada vez mais para atingir o ponto entre uma produção e outra segue a mesma lógica: o frio rende menos do que o movimento pede.',
        'Barulho diferente do habitual, vibração, vazamento de mistura pelas vedações e desligamentos repetidos são sinais de desgaste mecânico ou elétrico. Continuar produzindo com esses sintomas costuma transformar um reparo pontual em parada completa — justamente no período de maior venda.',
      ],
      list: [
        'Sorvete saindo mole ou perdendo consistência no meio do movimento',
        'Máquina que não congela ou demora muito entre produções',
        'Condensador sujo e ambiente quente sem ventilação adequada',
        'Vazamento de mistura por vedações e anéis desgastados',
        'Barulho, vibração ou desligamentos repetidos',
        'Mistura fora da proporção ou calda vencida afetando o ponto',
      ],
    },
    {
      id: 'o-que-registrar-sorvete',
      heading: 'O que registrar antes de chamar, sem desmontar a máquina',
      paragraphs: [
        'Anote a marca e o modelo da máquina, o sintoma exato (mole, não congela, barulho, vazamento), há quanto tempo ele aparece e se piora nos horários de pico. Confira o que é externo e seguro: limpeza do condensador aparente, espaço livre para ventilação ao redor do equipamento e a proporção da mistura conforme o fabricante.',
        'Não abra o circuito de refrigeração nem mexa em placa eletrônica por conta própria. Foto do painel, do modelo e do ponto do vazamento, enviados no primeiro contato pelo WhatsApp, ajudam a equipe a separar higienização e ajuste de um conserto com peça.',
      ],
    },
    {
      id: 'higienizacao-revisao-temporada',
      heading: 'Higienização e revisão antes da temporada em Penha',
      paragraphs: [
        'Máquina de sorvete trabalha com alimento: a higienização completa das partes que tocam a mistura faz parte da manutenção, não é opcional. Vedações, anéis e peças de desgaste têm vida útil e a troca programada na revisão evita o vazamento no meio do movimento.',
        'Em Penha e nas cidades da orla, a revisão faz mais sentido antes da alta temporada: condensador limpo, ventiladores conferidos, ponto de congelamento testado com a mistura real da casa e vedações trocadas preventivamente. Sorveteria que revisa em período calmo não disputa agenda de emergência em janeiro.',
      ],
    },
    {
      id: 'como-pedir-atendimento-sorvete',
      heading: 'Como pedir atendimento em Penha e região',
      paragraphs: [
        'O pedido começa pelo WhatsApp (47) 3305-9452: informe o bairro em Penha ou a cidade, a marca e o modelo da máquina, o sintoma e se é revisão programada ou parada no movimento. Foto do painel e do modelo acelera o diagnóstico.',
        'Penha e as cidades da região fazem parte da área atendida listada no site da BC, e a agenda para cada endereço é confirmada diretamente no contato, conforme o tipo de serviço. Disponibilidade, condições de orçamento e garantia são confirmadas pela equipe para cada caso — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'Por que o sorvete sai mole da máquina mesmo com a mistura certa?', answer: 'As causas frequentes são condensador sujo, ventilação insuficiente do ambiente, desgaste do sistema de refrigeração ou ponto de congelamento desregulado. Se o sintoma piora no pico de movimento, vale registrar horários e chamar a assistência pelo WhatsApp (47) 3305-9452.' },
    { question: 'A BC conserta máquina de sorvete de sorveterias no Centro e na Armação, em Penha?', answer: 'Sim. A BC atende máquinas de sorvete comerciais e industriais em Penha a partir da sede na Av. Antônio J. Tavares, 90, no Centro, incluindo a Armação e os demais bairros listados no site. A agenda é confirmada pelo WhatsApp (47) 3305-9452.' },
    { question: 'De quanto em quanto tempo a máquina de sorvete precisa de higienização e revisão?', answer: 'A higienização das partes que tocam a mistura segue a rotina de uso da sorveteria e as orientações do fabricante. A revisão completa — condensador, ventiladores, vedações e ponto de congelamento — rende mais antes da alta temporada, em período de movimento menor.' },
    { question: 'Vazamento de mistura é só trocar a vedação?', answer: 'Muitas vezes o vazamento vem de vedações e anéis desgastados, cuja troca programada faz parte da revisão. Mas vazamento acompanhado de barulho, vibração ou perda de frio pede diagnóstico completo antes de trocar qualquer peça.' },
    { question: 'Máquina de sorvete parada no meio da temporada tem atendimento de emergência?', answer: 'A BC atende emergências de refrigeração via WhatsApp, conforme a agenda e o tipo de serviço. Envie modelo, sintoma e foto do painel pelo WhatsApp (47) 3305-9452 para a equipe avaliar o caso.' },
  ],
  related: [
    { to: '/maquina-de-sorvete-comercial-industrial', label: 'Máquina de sorvete comercial e industrial: conserto e manutenção' },
    { to: '/blog/maquina-de-gelo-comercios-penha-sc-temporada', label: 'Máquina de gelo para comércios em Penha na temporada' },
    { to: '/blog/chopeira-nao-gela-bares-penha-sc-temporada', label: 'Chopeira que não gela: bares e restaurantes na temporada' },
    { to: '/blog/refrigeracao-bairros-penha-sc-centro-armacao-praia-alegre', label: 'Refrigeração nos bairros de Penha' },
  ],
  date: '2026-12-30',
  waText: 'Olá! Tenho uma sorveteria em Penha e li o guia de máquina de sorvete no site da BC Refrigeração. Podem me ajudar?',
};

const grandeFloripa: ArticleData = {
  path: '/blog/refrigeracao-florianopolis-sao-jose-palhoca-sc',
  title: 'Refrigeração em Florianópolis, São José e Palhoça SC: comércio, distribuição e condomínios',
  description: 'Como a refrigeração muda na Grande Florianópolis: câmaras e expositores de mercados e distribuidoras em São José e Palhoça, hotéis e condomínios em Florianópolis, manutenção programada e o que registrar antes de chamar o técnico.',
  imagePath: '/refrigeracao-grande-florianopolis.svg',
  ogImagePath: '/og-refrigeracao-grande-florianopolis.jpg',
  imageAlt: 'Técnico conferindo o painel de uma câmara frigorífica em centro de distribuição na Grande Florianópolis, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Grande Florianópolis • Florianópolis, São José e Palhoça',
  h1: 'Refrigeração em Florianópolis, São José e Palhoça: comércio e distribuição',
  lead: 'Outras pessoas pesquisaram por refrigeração em Florianópolis, câmara frigorífica em São José, manutenção de expositor comercial na Palhoça e conserto de refrigeração comercial na Grande Florianópolis. Este guia diferencia as três cidades e o perfil de cada demanda.',
  intro: 'Florianópolis, São José e Palhoça estão entre as cidades atendidas pela BC Refrigeração a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha — a Grande Florianópolis concentra mercados, distribuidoras, hotéis, condomínios e restaurantes que dependem de câmaras frigoríficas, expositores, walk-in coolers, máquinas de gelo e ar-condicionado comercial o ano inteiro, com pico forte na temporada de verão. Este guia diferencia as demandas das três cidades, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'sao-jose-palhoca-distribuicao',
      heading: 'Em São José e na Palhoça: distribuidoras, mercados e logística',
      paragraphs: [
        'São José e Palhoça concentram centros de distribuição, atacados, mercados e indústrias ao longo dos eixos rodoviários da Grande Florianópolis. Câmaras que trabalham 24 horas, expositores abertos o dia todo e docas com abertura constante de portas pedem manutenção programada com registro de temperaturas e histórico por equipamento — a parada não planejada aparece direto no estoque.',
        'O sintoma típico é a subida lenta de temperatura percebida no controlador ou no alarme. Registrar horários, temperatura mostrada e fotos do painel, como no guia de câmara com temperatura subindo, encurta o diagnóstico quando o técnico chega.',
      ],
      list: [
        'Câmaras frigoríficas e walk-in coolers de distribuidoras com registro de temperaturas',
        'Expositores e freezers de mercados e atacados conferidos em horário de pico',
        'Sistemas RAK e refrigeração central de supermercados com histórico por equipamento',
        'Máquinas de gelo e beer caves de bares e restaurantes revisadas antes da temporada',
        'Ar-condicionado de lojas, escritórios e galpões com manutenção programada',
        'Atendimento de câmara em emergência com fotos do controlador e horários anotados',
      ],
    },
    {
      id: 'florianopolis-hoteis-condominios',
      heading: 'Em Florianópolis: hotéis, condomínios e restaurantes da ilha e do continente',
      paragraphs: [
        'Em Florianópolis, a demanda característica mistura hotéis e pousadas, condomínios residenciais e comerciais, restaurantes e mercados de bairro — na ilha e na parte continental. Na temporada, ocupação cheia e calor elevam o uso de câmaras, expositores, máquinas de gelo e ar-condicionado ao limite, e a maresia acelera a corrosão de condensadoras e componentes externos.',
        'A resposta é revisar antes do pico: limpeza de condensadores, conferência de vedações, degelo e controladores, e teste de rendimento dos equipamentos que sustentam a operação de verão. Condomínios e hotéis que programam a revisão fora da alta evitam a emergência com hóspede na casa.',
      ],
    },
    {
      id: 'grande-floripa-diferenca',
      heading: 'Grande Florianópolis x litoral norte: o que muda no desgaste',
      paragraphs: [
        'Comparada às cidades de veraneio atendidas a partir de Penha, a Grande Florianópolis tem operação grande o ano inteiro: o desgaste dominante é o de uso contínuo — horas de compressor, degelos, ventiladores e borrachas trabalhando sem pausa — somado à maresia nas áreas próximas ao mar. Poeira de galpão e calor de ambientes industriais sujam condensadores e derrubam o rendimento aos poucos, até a parada.',
        'Por isso, quem manda é o plano de manutenção: intervalos regulares, medições registradas e revisão antes dos períodos de pico de vendas e de turismo custam menos do que a emergência com estoque ou hospedagem em risco.',
      ],
    },
    {
      id: 'como-pedir-atendimento-floripa',
      heading: 'Como pedir atendimento em Florianópolis, São José e Palhoça',
      paragraphs: [
        'O pedido começa pelo WhatsApp (47) 3305-9452: informe a cidade, o tipo de estabelecimento, o equipamento e o sintoma ou o objetivo (manutenção programada ou conserto pontual). Para câmaras, envie a foto do controlador com a temperatura e os horários registrados.',
        'Florianópolis, São José e Palhoça fazem parte das cidades atendidas listadas no site da BC, e a agenda para cada endereço é confirmada diretamente no contato, conforme o tipo de serviço e o deslocamento a partir de Penha. Disponibilidade, condições de orçamento e garantia são confirmadas pela equipe para cada caso — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'A BC Refrigeração atende Florianópolis, São José e Palhoça?', answer: 'Sim. As três cidades estão entre as atendidas listadas no site da BC, a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha. A agenda para cada endereço é confirmada pelo WhatsApp (47) 3305-9452.' },
    { question: 'Distribuidora em São José: como evitar a parada da câmara frigorífica?', answer: 'Com manutenção programada e registro contínuo de temperaturas: limpeza de condensadores, conferência de degelo, vedações e controladores em intervalos regulares e troca programada dos itens de desgaste.' },
    { question: 'Hotel em Florianópolis deve revisar a refrigeração antes da temporada?', answer: 'Sim. Ocupação cheia e calor levam câmaras, expositores, máquinas de gelo e ar-condicionado ao limite no verão. Revisar condensadores, vedações e controladores antes do pico evita emergência com hóspede na casa.' },
    { question: 'Expositor de mercado na Palhoça perde temperatura no movimento. O que registrar?', answer: 'A temperatura em horário de pico, os horários de abertura intensa de portas e fotos do controlador. Conferir vedação, condensador e carga de mercadoria são os primeiros passos do diagnóstico.' },
    { question: 'A BC faz manutenção programada para comércios da Grande Florianópolis?', answer: 'A BC atende câmaras, expositores, walk-in coolers, sistemas RAK, máquinas de gelo e ar-condicionado comercial de Florianópolis, São José e Palhoça. O plano e a periodicidade são definidos no contato pelo WhatsApp (47) 3305-9452.' },
  ],
  related: [
    { to: '/refrigeracao/florianopolis', label: 'Refrigeração em Florianópolis' },
    { to: '/refrigeracao/sao-jose', label: 'Refrigeração em São José' },
    { to: '/refrigeracao/palhoca', label: 'Refrigeração em Palhoça' },
    { to: '/blog/refrigeracao-joinville-jaragua-do-sul-sc', label: 'Refrigeração em Joinville e Jaraguá do Sul' },
    { to: '/blog/camara-frigorifica-temperatura-subindo-penha-sc-o-que-verificar', label: 'Câmara frigorífica com temperatura subindo: o que verificar' },
  ],
  date: '2026-12-30',
  waText: 'Olá! Estou na Grande Florianópolis e li o guia de refrigeração no site da BC Refrigeração. Podem me ajudar?',
};

export function BlogMaquinaSorvetePage() { return <ArticlePage data={maquinaSorvete} />; }
export function BlogGrandeFloripaPage() { return <ArticlePage data={grandeFloripa} />; }

const chiller: ArticleData = {
  path: '/blog/chiller-industrias-clinicas-penha-sc-manutencao',
  title: 'Chiller em Penha SC: manutenção e conserto para indústrias, clínicas e processos',
  description: 'Chiller que não mantém a temperatura, alarme de fluxo, bomba e condensador: causas frequentes, o que registrar no painel, manutenção programada para indústrias e clínicas em Penha e região e quando chamar a assistência.',
  imagePath: '/chiller-industrias-clinicas-penha.svg',
  ogImagePath: '/og-chiller-industrias-clinicas-penha.jpg',
  imageAlt: 'Técnico conferindo manômetros e painel de um chiller industrial em planta industrial, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Chiller • Penha — SC',
  h1: 'Chiller em Penha: manutenção para indústrias e clínicas',
  lead: 'Outras pessoas pesquisaram por manutenção de chiller, chiller que não gela, conserto de chiller industrial e chiller para clínica e laboratório. Este guia reúne os sintomas mais frequentes, o que registrar no painel e por que a manutenção programada evita a parada do processo em Penha e região.',
  intro: 'A BC Refrigeração atende chillers a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha — o serviço está listado no site, na página de chiller. Indústrias, clínicas, laboratórios e processos que dependem de água gelada não podem esperar o equipamento parar: este guia explica as causas prováveis de cada sintoma, o que dá para conferir com segurança e como pedir atendimento, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'sintomas-chiller',
      heading: 'Sintomas mais comuns: não mantém temperatura, alarme e desligamento',
      paragraphs: [
        'Chiller que demora para atingir o setpoint ou perde temperatura ao longo do turno costuma indicar condensador sujo, baixo fluxo de água, bomba com desgaste, ventiladores com rendimento reduzido ou carga térmica maior do que a prevista. Alarmes repetidos de pressão, fluxo ou temperatura são o equipamento pedindo diagnóstico — insistir no reset transforma o aviso em parada completa.',
        'Desligamentos em horários de pico, ruído diferente nas bombas e aumento do consumo de energia completam o quadro típico. Registrar a sequência dos alarmes, com horário e código mostrado no painel, é a informação que mais encurta o diagnóstico.',
      ],
      list: [
        'Água gelada que não atinge ou não mantém o setpoint',
        'Alarmes de fluxo, pressão ou temperatura com reset repetido',
        'Bomba circuladora com ruído, vibração ou vazamento',
        'Condensador sujo e ventiladores com rendimento reduzido',
        'Desligamentos nos horários de maior carga térmica',
        'Consumo de energia subindo sem aumento da produção',
      ],
    },
    {
      id: 'o-que-registrar-chiller',
      heading: 'O que registrar antes de chamar, sem abrir o equipamento',
      paragraphs: [
        'Anote marca e modelo do chiller, o código e a descrição de cada alarme, os horários em que aparecem, a temperatura de saída da água gelada e se o sintoma piora com o calor do dia ou com a produção em ritmo cheio. Foto do painel e da placa de identificação, enviadas no primeiro contato pelo WhatsApp, ajudam a equipe a separar limpeza e ajuste de um conserto com peça.',
        'Não abra o circuito de refrigeração, não force o funcionamento com alarme ativo e não altere parâmetros do controlador sem orientação. Em clínicas e laboratórios, registre também o que o processo afetado exige de temperatura, para a equipe priorizar o atendimento com a informação certa.',
      ],
    },
    {
      id: 'manutencao-programada-chiller',
      heading: 'Manutenção programada: o que a revisão de chiller confere',
      paragraphs: [
        'A revisão programada confere limpeza do condensador, ventiladores, bomba e circuito de água, conexões elétricas, pressões de trabalho e o registro das temperaturas em carga real. Itens de desgaste identificados cedo entram na agenda da empresa, em janela combinada, em vez de virarem emergência no meio do turno.',
        'Em Penha e nas cidades da região, indústrias e clínicas que mantêm histórico por equipamento — alarmes, medições e trocas já feitas — decidem melhor quando reparar e quando planejar a troca, e reduzem a parada não programada que trava produção, exame ou atendimento.',
      ],
    },
    {
      id: 'como-pedir-atendimento-chiller',
      heading: 'Como pedir atendimento em Penha e região',
      paragraphs: [
        'O pedido começa pelo WhatsApp (47) 3305-9452: informe a cidade, o tipo de instalação (indústria, clínica, laboratório ou processo), marca e modelo do chiller, o alarme ou sintoma e se é manutenção programada ou parada em andamento. Foto do painel e da placa do equipamento acelera o diagnóstico.',
        'Penha e as cidades da região fazem parte da área atendida listada no site da BC, e a agenda para cada endereço é confirmada diretamente no contato, conforme o tipo de serviço. Disponibilidade, condições de orçamento e garantia são confirmadas pela equipe para cada caso — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'Por que o chiller não mantém a temperatura da água gelada?', answer: 'As causas frequentes são condensador sujo, baixo fluxo de água, bomba com desgaste, ventiladores com rendimento reduzido ou carga térmica acima da prevista. Registrar setpoint, temperatura real e horários ajuda o diagnóstico pelo WhatsApp (47) 3305-9452.' },
    { question: 'A BC faz manutenção de chiller para indústrias e clínicas no Centro de Penha?', answer: 'Sim. A BC atende chillers em Penha a partir da sede na Av. Antônio J. Tavares, 90, no Centro, e nas cidades da região listadas no site. A agenda é confirmada pelo WhatsApp (47) 3305-9452.' },
    { question: 'Alarme de fluxo no chiller: posso continuar resetando?', answer: 'Não é o recomendado. Alarme repetido indica causa ativa — fluxo baixo, bomba, sensor ou circuito de água — e insistir no reset pode transformar o aviso em parada completa. Anote o código do alarme e os horários e chame a assistência.' },
    { question: 'De quanto em quanto tempo o chiller precisa de revisão?', answer: 'A periodicidade depende do regime de uso e do ambiente, conforme o fabricante. Quem trabalha em turno contínuo ou em ambiente com poeira e calor rende mais com intervalos regulares de limpeza de condensador, conferência de bomba, ventiladores e registro de temperaturas.' },
    { question: 'Chiller parado travando a produção tem atendimento de emergência?', answer: 'A BC atende emergências de refrigeração via WhatsApp, conforme a agenda e o tipo de serviço. Envie modelo, alarme e foto do painel pelo WhatsApp (47) 3305-9452 para a equipe avaliar o caso.' },
  ],
  related: [
    { to: '/servicos/chiller', label: 'Chiller: conserto e manutenção' },
    { to: '/blog/sistema-rak-refrigeracao-industrial-penha-sc', label: 'Sistema RAK: refrigeração central para supermercados e indústrias' },
    { to: '/blog/camara-frigorifica-temperatura-subindo-penha-sc-o-que-verificar', label: 'Câmara frigorífica com temperatura subindo: o que verificar' },
    { to: '/blog/refrigeracao-navegantes-itajai-sc-porto-aeroporto', label: 'Refrigeração em Navegantes e Itajaí' },
  ],
  date: '2027-01-01',
  waText: 'Olá! Tenho um chiller em Penha e li o guia de manutenção de chiller no site da BC Refrigeração. Podem me ajudar?',
};

const freezerComercial: ArticleData = {
  path: '/blog/freezer-congelador-comercial-nao-congela-penha-sc',
  title: 'Freezer e congelador comercial que não congela em Penha SC: causas e o que fazer',
  description: 'Freezer comercial que não congela, forma gelo demais, esquenta por fora ou desliga sozinho: causas frequentes em mercados, restaurantes e sorveterias de Penha, o que registrar e quando chamar a assistência antes de perder o estoque.',
  imagePath: '/freezer-comercial-nao-congela-penha.svg',
  ogImagePath: '/og-freezer-comercial-nao-congela-penha.jpg',
  imageAlt: 'Técnico conferindo com termômetro um freezer comercial de porta de vidro cheio de congelados em mercado, com logo, telefone e endereço da BC Refrigeração no rodapé da imagem.',
  eyebrow: 'Freezer comercial • Penha — SC',
  h1: 'Freezer comercial que não congela em Penha: causas e o que fazer',
  lead: 'Outras pessoas pesquisaram por freezer comercial que não congela, congelador de mercado perdendo temperatura, freezer formando gelo demais e conserto de freezer para restaurante e sorveteria. Este guia reúne as causas mais frequentes e o que registrar antes de chamar o técnico em Penha e região.',
  intro: 'A BC Refrigeração atende freezers e congeladores comerciais a partir da sede na Av. Antônio J. Tavares, 90, no Centro de Penha — o atendimento a geladeiras e equipamentos comerciais está listado no site. Quando o freezer perde temperatura, o risco é o estoque inteiro do mercado, do restaurante ou da sorveteria: este guia explica o que conferir com segurança, o que anotar e quando a chamada vira emergência, sem promessas de preço ou prazo nesta página.',
  sections: [
    {
      id: 'sintomas-freezer',
      heading: 'Sintomas mais comuns: não congela, gelo demais e temperatura sobindo',
      paragraphs: [
        'Freezer que mantém os produtos moles, demora para recuperar a temperatura depois da abertura das portas ou forma uma camada grossa de gelo no evaporador costuma sofrer com vedação de porta desgastada, condensador sujo, degelo falhando ou ventilador interno com problema. Na temporada, com abre e fecha constante e ambiente quente, qualquer um desses itens derruba o rendimento.',
        'Aquecimento excessivo nas laterais, compressor que não desliga, desligamentos repetidos e poça de água sob o equipamento são sinais de que o sistema trabalha forçado. Continuar vendendo com o produto fora da temperatura indicada coloca o estoque — e o cliente do comércio — em risco.',
      ],
      list: [
        'Produtos moles ou freezer que não atinge a temperatura de conservação',
        'Camada grossa de gelo no evaporador ou nas paredes internas',
        'Vedação de porta ressecada, rasgada ou que não fecha por completo',
        'Condensador sujo e grade de ventilação bloqueada por caixas',
        'Compressor ligado sem pausa ou desligando em seguida',
        'Água sob o equipamento ou dreno de degelo entupido',
      ],
    },
    {
      id: 'o-que-conferir-freezer',
      heading: 'O que conferir e registrar antes de chamar, sem desmontar',
      paragraphs: [
        'Confira o que é externo e seguro: porta fechando por completo, vedação íntegra, espaço livre para ventilação ao redor e nada bloqueando a saída de ar interna com excesso de mercadoria. Meça a temperatura com termômetro simples dentro do freezer e anote o valor e o horário — no pico de movimento e fora dele.',
        'Anote marca, modelo, sintoma exato e desde quando ele aparece. Não force o degelo com objeto pontiagudo, não abra o circuito de refrigeração e, se houver risco para o estoque, transfira os produtos mais sensíveis para outro equipamento frio enquanto aguarda o atendimento.',
      ],
    },
    {
      id: 'mercados-restaurantes-sorveterias',
      heading: 'Mercados, restaurantes e sorveterias em Penha: o uso muda o desgaste',
      paragraphs: [
        'No Centro, na Armação e nos demais bairros de Penha, o freezer de mercado e de mercearia abre dezenas de vezes por dia na temporada, o de restaurante trabalha junto do calor da cozinha e o de sorveteria sustenta produto que denuncia qualquer variação de temperatura na textura. Cada perfil pede atenção a um ponto: vedação e degelo no mercado, condensador e ventilação no restaurante, estabilidade de temperatura na sorveteria.',
        'A revisão antes do pico de movimento — limpeza de condensador, teste de degelo, conferência de vedação e medição registrada de temperatura — é o que separa a manutenção programada da emergência com o freezer cheio em janeiro.',
      ],
    },
    {
      id: 'como-pedir-atendimento-freezer',
      heading: 'Como pedir atendimento em Penha e região',
      paragraphs: [
        'O pedido começa pelo WhatsApp (47) 3305-9452: informe o bairro em Penha ou a cidade, o tipo de comércio, marca e modelo do freezer, a temperatura medida e o sintoma. Foto da placa do equipamento e da vedação da porta acelera o diagnóstico.',
        'Penha e as cidades da região fazem parte da área atendida listada no site da BC, e a agenda para cada endereço é confirmada diretamente no contato, conforme o tipo de serviço. Disponibilidade, condições de orçamento e garantia são confirmadas pela equipe para cada caso — esta página não publica preços nem prazos.',
      ],
    },
  ],
  faqs: [
    { question: 'Por que o freezer comercial não congela mesmo com o motor ligado?', answer: 'As causas frequentes são vedação de porta desgastada, condensador sujo, degelo falhando, ventilador interno com problema ou excesso de mercadoria bloqueando a circulação de ar. Medir e anotar a temperatura interna ajuda o diagnóstico pelo WhatsApp (47) 3305-9452.' },
    { question: 'A BC conserta freezer de mercado e restaurante no Centro e na Armação, em Penha?', answer: 'Sim. A BC atende freezers e congeladores comerciais em Penha a partir da sede na Av. Antônio J. Tavares, 90, no Centro, incluindo a Armação e os demais bairros listados no site. A agenda é confirmada pelo WhatsApp (47) 3305-9452.' },
    { question: 'Freezer formando gelo demais é normal?', answer: 'Uma camada fina pode aparecer com o uso, mas gelo grosso no evaporador ou nas paredes indica degelo falhando ou entrada constante de ar úmido por vedação ruim. O gelo isola a troca de frio e faz o compressor trabalhar sem pausa.' },
    { question: 'Posso continuar vendendo com o freezer acima da temperatura?', answer: 'Produto congelado fora da temperatura indicada pelo fabricante perde qualidade e pode ficar impróprio para venda. Transfira os itens mais sensíveis para outro equipamento frio e chame a assistência com a temperatura medida e os horários anotados.' },
    { question: 'Freezer parado com estoque dentro tem atendimento de emergência?', answer: 'A BC atende emergências de refrigeração via WhatsApp, conforme a agenda e o tipo de serviço. Envie modelo, sintoma e a temperatura medida pelo WhatsApp (47) 3305-9452 para a equipe avaliar o caso.' },
  ],
  related: [
    { to: '/servicos/conserto-geladeiras', label: 'Conserto de geladeiras e equipamentos de refrigeração' },
    { to: '/blog/geladeira-comercial-expositor-mercados-penha-sc', label: 'Geladeira comercial e expositor para mercados em Penha' },
    { to: '/blog/camara-frigorifica-temperatura-subindo-penha-sc-o-que-verificar', label: 'Câmara frigorífica com temperatura subindo: o que verificar' },
    { to: '/blog/refrigeracao-bairros-penha-sc-centro-armacao-praia-alegre', label: 'Refrigeração nos bairros de Penha' },
  ],
  date: '2027-01-01',
  waText: 'Olá! Meu freezer comercial não está congelando em Penha e li o guia no site da BC Refrigeração. Podem me ajudar?',
};

export function BlogChillerPage() { return <ArticlePage data={chiller} />; }
export function BlogFreezerComercialPage() { return <ArticlePage data={freezerComercial} />; }

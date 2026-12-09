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

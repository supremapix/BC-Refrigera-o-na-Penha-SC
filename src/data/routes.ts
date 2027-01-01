// routes.ts - Dynamic Route Mappings for BC Refrigeração
import { bairrosPenha, cidadesAtendidas, servicesData } from './siteData';

export interface RouteConfig {
  path: string;
  name: string;
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly';
}

export const staticRoutes: RouteConfig[] = [
  { path: '/', name: 'Início', priority: 1.0, changefreq: 'daily' },
  { path: '/contato', name: 'Contato e Orçamentos', priority: 0.9, changefreq: 'monthly' }
];

export const serviceRoutes: RouteConfig[] = servicesData.map(service => ({
  path: `/servicos/${service.slug}`,
  name: service.title,
  priority: 0.9,
  changefreq: 'weekly'
}));

export const bairroRoutes: RouteConfig[] = bairrosPenha.map(bairro => ({
  path: `/refrigeracao/penha/${bairro.slug}`,
  name: `Refrigeração no Bairro ${bairro.name}`,
  priority: 0.7,
  changefreq: 'weekly'
}));

export const cidadeRoutes: RouteConfig[] = cidadesAtendidas.map(cidade => ({
  path: `/refrigeracao/${cidade.slug}`,
  name: `Refrigeração em ${cidade.name}`,
  priority: 0.8,
  changefreq: 'weekly'
}));

export const allRoutesConfigs: RouteConfig[] = [
  ...staticRoutes,
  { path: '/blog/historia-do-transporte-refrigerado', name: 'História do transporte refrigerado', priority: 0.7, changefreq: 'monthly' },
  { path: '/blog/geladeira-nao-gela-penha-sc-o-que-fazer', name: 'Geladeira não gela em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/manutencao-preventiva-camara-frigorifica-penha-sc', name: 'Manutenção preventiva de câmara frigorífica', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/conserto-instalacao-limpeza-ar-condicionado-penha-sc', name: 'Conserto, instalação e limpeza de ar-condicionado em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/container-reefer-alarmou-navegantes-itajai-o-que-registrar', name: 'Container reefer alarmou em Navegantes e Itajaí', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/lava-e-seca-nao-seca-nao-centrifuga-penha-sc', name: 'Lava e seca não seca ou não centrifuga em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/maquina-de-gelo-comercios-penha-sc-temporada', name: 'Máquina de gelo para comércios em Penha na temporada', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/geladeira-comercial-expositor-mercados-penha-sc', name: 'Geladeira comercial e expositor para mercados em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/chopeira-nao-gela-bares-penha-sc-temporada', name: 'Chopeira não gela em Penha: preparo para a temporada', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/refrigeracao-balneario-picarras-barra-velha-sc', name: 'Refrigeração em Balneário Piçarras e Barra Velha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/refrigeracao-navegantes-itajai-sc-porto-aeroporto', name: 'Refrigeração em Navegantes e Itajaí: porto e aeroporto', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/beer-cave-walk-in-cooler-penha-sc-bares-mercados', name: 'Beer cave e walk-in cooler em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/sistema-rak-refrigeracao-industrial-penha-sc', name: 'Sistema RAK: refrigeração industrial em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/loja-de-pecas-refrigeracao-penha-sc', name: 'Loja de peças de refrigeração em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/refrigeracao-bairros-penha-sc-centro-armacao-praia-alegre', name: 'Refrigeração nos bairros de Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/camara-frigorifica-temperatura-subindo-penha-sc-o-que-verificar', name: 'Câmara frigorífica com temperatura subindo em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/refrigeracao-balneario-camboriu-itapema-sc', name: 'Refrigeração em Balneário Camboriú e Itapema', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/refrigeracao-porto-belo-bombinhas-sc', name: 'Refrigeração em Porto Belo e Bombinhas', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/refrigeracao-vale-do-itajai-brusque-gaspar-blumenau-sc', name: 'Refrigeração no Vale do Itajaí: Brusque, Gaspar e Blumenau', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/ar-condicionado-pingando-vazando-agua-penha-sc', name: 'Ar-condicionado pingando ou vazando água em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/refrigeracao-joinville-jaragua-do-sul-sc', name: 'Refrigeração em Joinville e Jaraguá do Sul', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/maquina-de-sorvete-sorveterias-penha-sc-temporada', name: 'Máquina de sorvete para sorveterias em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/refrigeracao-florianopolis-sao-jose-palhoca-sc', name: 'Refrigeração em Florianópolis, São José e Palhoça', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/chiller-industrias-clinicas-penha-sc-manutencao', name: 'Chiller para indústrias e clínicas em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/freezer-congelador-comercial-nao-congela-penha-sc', name: 'Freezer comercial que não congela em Penha', priority: 0.8, changefreq: 'monthly' },
  { path: '/conserto-lava-e-seca-penha-sc', name: 'Conserto de lava e seca', priority: 0.8, changefreq: 'monthly' },
  { path: '/assistencia-lava-e-seca-lg-penha', name: 'Lava e seca LG', priority: 0.8, changefreq: 'monthly' },
  { path: '/assistencia-lava-e-seca-samsung-penha', name: 'Lava e seca Samsung', priority: 0.8, changefreq: 'monthly' },
  { path: '/blog/lava-e-seca-penha-sc-guia-completo', name: 'Guia lava e seca', priority: 0.8, changefreq: 'monthly' },
  { path: '/maquina-de-gelo-comercial-industrial', name: 'Máquina de gelo', priority: 0.8, changefreq: 'monthly' },
  { path: '/maquina-de-sorvete-comercial-industrial', name: 'Máquina de sorvete', priority: 0.8, changefreq: 'monthly' },
  { path: '/chopeiras', name: 'Chopeiras', priority: 0.8, changefreq: 'monthly' },
  { path: '/sistema-rak', name: 'Sistema RAK', priority: 0.8, changefreq: 'monthly' },
  ...serviceRoutes,
  ...bairroRoutes,
  ...cidadeRoutes
];

export const allRoutePaths: string[] = allRoutesConfigs.map(r => r.path);

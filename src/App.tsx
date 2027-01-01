/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ServicePage } from './pages/ServicePage';
import { LocationPage } from './pages/LocationPage';
import { ContatoPage } from './pages/ContatoPage';
import { NotFound } from './pages/NotFound';
import { ConsertoLavaESecaPage } from './pages/ConsertoLavaESecaPage';
import { LavaESecaLGPage } from './pages/LavaESecaLGPage';
import { LavaESecaSamsungPage } from './pages/LavaESecaSamsungPage';
import { BlogLavaESecaPage } from './pages/BlogLavaESecaPage';
import { MaquinaGeloPage } from './pages/MaquinaGeloPage';
import { MaquinaSorvetePage } from './pages/MaquinaSorvetePage';
import { ChopeirasPage } from './pages/ChopeirasPage';
import { SistemaRakPage } from './pages/SistemaRakPage';
import { HistoriaTransporteRefrigerado } from './pages/HistoriaTransporteRefrigerado';
import { BlogGeladeiraNaoGelaPage, BlogManutencaoCamaraPage, BlogArCondicionadoPenhaPage, BlogContainerReeferAlarmePage, BlogLavaSecaNaoSecaPage, BlogMaquinaGeloComerciosPage, BlogGeladeiraComercialPage, BlogChopeiraBaresPage, BlogPicarrasBarraVelhaPage, BlogNavegantesItajaiPage, BlogBeerCaveWalkInPage, BlogSistemaRakPage, BlogLojaPecasPage, BlogBairrosPenhaPage, BlogCamaraTemperaturaPage, BlogBcItapemaPage, BlogPortoBeloBombinhasPage, BlogValeItajaiPage, BlogArPingandoPage, BlogJoinvilleJaraguaPage, BlogMaquinaSorvetePage, BlogGrandeFloripaPage, BlogChillerPage, BlogFreezerComercialPage } from './pages/BlogRefrigeracaoPenha';
import { FloatingUtilities } from './components/FloatingUtilities';

// Simple helper to scroll to top on every navigation transition
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export function AppContent() {
  return (
    <>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-[#22C7E5] selection:text-[#051726]">
          {/* Main header block */}
          <Header />
          
          {/* Main viewport */}
          <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
          <main id="conteudo" tabIndex={-1} className="flex-grow">
            <Routes>
              {/* Home Page Route */}
              <Route path="/" element={<Home />} />
              
              {/* Contato Page Route */}
              <Route path="/contato" element={<ContatoPage />} />

              {/* Lava e Seca SEO & Landing Pages */}
              <Route path="/conserto-lava-e-seca-penha-sc" element={<ConsertoLavaESecaPage />} />
              <Route path="/assistencia-lava-e-seca-lg-penha" element={<LavaESecaLGPage />} />
              <Route path="/assistencia-lava-e-seca-samsung-penha" element={<LavaESecaSamsungPage />} />
              <Route path="/blog/lava-e-seca-penha-sc-guia-completo" element={<BlogLavaESecaPage />} />
              
              <Route path="/blog/historia-do-transporte-refrigerado" element={<HistoriaTransporteRefrigerado />} />
              <Route path="/blog/geladeira-nao-gela-penha-sc-o-que-fazer" element={<BlogGeladeiraNaoGelaPage />} />
              <Route path="/blog/manutencao-preventiva-camara-frigorifica-penha-sc" element={<BlogManutencaoCamaraPage />} />
              <Route path="/blog/conserto-instalacao-limpeza-ar-condicionado-penha-sc" element={<BlogArCondicionadoPenhaPage />} />
              <Route path="/blog/container-reefer-alarmou-navegantes-itajai-o-que-registrar" element={<BlogContainerReeferAlarmePage />} />
              <Route path="/blog/lava-e-seca-nao-seca-nao-centrifuga-penha-sc" element={<BlogLavaSecaNaoSecaPage />} />
              <Route path="/blog/maquina-de-gelo-comercios-penha-sc-temporada" element={<BlogMaquinaGeloComerciosPage />} />
              <Route path="/blog/geladeira-comercial-expositor-mercados-penha-sc" element={<BlogGeladeiraComercialPage />} />
              <Route path="/blog/chopeira-nao-gela-bares-penha-sc-temporada" element={<BlogChopeiraBaresPage />} />
              <Route path="/blog/refrigeracao-balneario-picarras-barra-velha-sc" element={<BlogPicarrasBarraVelhaPage />} />
              <Route path="/blog/refrigeracao-navegantes-itajai-sc-porto-aeroporto" element={<BlogNavegantesItajaiPage />} />
              <Route path="/blog/beer-cave-walk-in-cooler-penha-sc-bares-mercados" element={<BlogBeerCaveWalkInPage />} />
              <Route path="/blog/sistema-rak-refrigeracao-industrial-penha-sc" element={<BlogSistemaRakPage />} />
              <Route path="/blog/loja-de-pecas-refrigeracao-penha-sc" element={<BlogLojaPecasPage />} />
              <Route path="/blog/refrigeracao-bairros-penha-sc-centro-armacao-praia-alegre" element={<BlogBairrosPenhaPage />} />
              <Route path="/blog/camara-frigorifica-temperatura-subindo-penha-sc-o-que-verificar" element={<BlogCamaraTemperaturaPage />} />
              <Route path="/blog/refrigeracao-balneario-camboriu-itapema-sc" element={<BlogBcItapemaPage />} />
              <Route path="/blog/refrigeracao-porto-belo-bombinhas-sc" element={<BlogPortoBeloBombinhasPage />} />
              <Route path="/blog/refrigeracao-vale-do-itajai-brusque-gaspar-blumenau-sc" element={<BlogValeItajaiPage />} />
              <Route path="/blog/ar-condicionado-pingando-vazando-agua-penha-sc" element={<BlogArPingandoPage />} />
              <Route path="/blog/refrigeracao-joinville-jaragua-do-sul-sc" element={<BlogJoinvilleJaraguaPage />} />
              <Route path="/blog/maquina-de-sorvete-sorveterias-penha-sc-temporada" element={<BlogMaquinaSorvetePage />} />
              <Route path="/blog/refrigeracao-florianopolis-sao-jose-palhoca-sc" element={<BlogGrandeFloripaPage />} />
              <Route path="/blog/chiller-industrias-clinicas-penha-sc-manutencao" element={<BlogChillerPage />} />
              <Route path="/blog/freezer-congelador-comercial-nao-congela-penha-sc" element={<BlogFreezerComercialPage />} />
              {/* Refrigeração Comercial e Industrial Routes */}
              <Route path="/maquina-de-gelo-comercial-industrial" element={<MaquinaGeloPage />} />
              <Route path="/maquina-de-gelo-comercial-industrial/" element={<MaquinaGeloPage />} />
              <Route path="/maquina-de-sorvete-comercial-industrial" element={<MaquinaSorvetePage />} />
              <Route path="/maquina-de-sorvete-comercial-industrial/" element={<MaquinaSorvetePage />} />
              <Route path="/chopeiras" element={<ChopeirasPage />} />
              <Route path="/chopeiras/" element={<ChopeirasPage />} />
              <Route path="/sistema-rak" element={<SistemaRakPage />} />
              <Route path="/sistema-rak/" element={<SistemaRakPage />} />
              
              {/* Core 9 Service Pages Route */}
              <Route path="/servicos/:serviceSlug" element={<ServicePage />} />
              
              {/* Neighborhood Local SEO Pages Route */}
              <Route path="/refrigeracao/penha/:bairro" element={<LocationPage />} />
              
              {/* Surrounding Cities Local SEO Pages Route */}
              <Route path="/refrigeracao/:cidade" element={<LocationPage />} />
              
              {/* Catch-all 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          
          {/* Corporate Footer */}
          <Footer />
          
          {/* Back to top & Share Utilities */}
          <FloatingUtilities />
        </div>
    </>
  );
}

export default function App() { return <HelmetProvider><BrowserRouter><AppContent /></BrowserRouter></HelmetProvider>; }

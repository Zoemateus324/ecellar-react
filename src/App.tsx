import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import { Projetos } from "@/pages/Projetos";
import SobreNos from "@/pages/SobreNos";
import Servicos from "@/pages/Servicos";
import Contato from "@/pages/Contato";

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projetos" element={<Projetos />} />
            <Route path="/sobre-nos" element={<SobreNos />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </Layout>
      </Router>
    </HelmetProvider>
  );
}

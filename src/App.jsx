import { Routes, Route } from 'react-router-dom';
import './App.css';
import ClubeLista from './pages/ClubeLista';
import NovoClube from './components/NovoClube';
import DetalhesClube from './pages/DetalhesClube';
import SessoesClube from './pages/SessoesClube';

function App() {
  return (
    <Routes>
      <Route index element={<ClubeLista />} />
      <Route path="/adicionar" element={<NovoClube />} />
      <Route path="/clube/:id" element={<DetalhesClube />}>
        <Route path="sessoes" element={<SessoesClube />} />
      </Route>
    </Routes>
  );
}

export default App;

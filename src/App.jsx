import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import ClubeLista from './pages/ClubeLista';
import NovoClube from './components/NovoClube';
import DetalhesClube from './pages/DetalhesClube';

function App() {
  const [clubes, setClubes] = useState([]);

  useEffect(() => {
    fetch('/clubes.json')
      .then((res) => res.json())
      .then((data) => setClubes(data));
  }, []);

  function adicionarClube(novoClube) {
    setClubes((prev) => [...prev, novoClube]);
  }

  function excluirClube(id) {
    setClubes((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <Routes>
      <Route index element={<ClubeLista clubes={clubes} excluirClube={excluirClube} />} />
      <Route path="/adicionar" element={<NovoClube onAdicionar={adicionarClube} />} />
      <Route path="/clube/:id" element={<DetalhesClube clubes={clubes} />} />
    </Routes>
  );
}

export default App;

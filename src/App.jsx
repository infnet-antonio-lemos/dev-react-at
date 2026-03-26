import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import ClubeLista from './pages/ClubeLista';
import NovoClube from './components/NovoClube';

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
    // implementado na Tarefa 8
  }

  return (
    <Routes>
      <Route index element={<ClubeLista clubes={clubes} excluirClube={excluirClube} />} />
      <Route path="/adicionar" element={<NovoClube onAdicionar={adicionarClube} />} />
    </Routes>
  );
}

export default App;

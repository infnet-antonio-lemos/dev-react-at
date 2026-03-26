import { useState } from 'react';
import { Link } from 'react-router-dom';

function NovoClube({ onAdicionar }) {
  const [nome, setNome] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!nome.trim()) return;
    onAdicionar({ id: `clb-${Date.now()}`, nome: nome.trim() });
    setNome('');
  }

  return (
    <div>
      <h2>Adicionar Novo Clube</h2>
      <Link to="/">← Voltar para lista</Link>
      <form onSubmit={handleSubmit}>
        <label htmlFor="nome">Nome do Clube:</label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite o nome do clube"
        />
        <button type="submit">Adicionar</button>
      </form>
    </div>
  );
}

export default NovoClube;

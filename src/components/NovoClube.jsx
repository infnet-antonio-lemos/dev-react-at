import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const navStyle = ({ isActive }) =>
  isActive ? { fontWeight: 'bold', textDecoration: 'underline' } : {};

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
      <nav>
        <NavLink to="/" end style={navStyle}>Lista</NavLink>
        {' | '}
        <NavLink to="/adicionar" style={navStyle}>Adicionar Novo Clube</NavLink>
      </nav>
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

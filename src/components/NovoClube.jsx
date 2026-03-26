import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useClubes } from '../context/ClubesContext';

const navStyle = ({ isActive }) =>
  isActive ? { fontWeight: 'bold', textDecoration: 'underline' } : {};

function NovoClube() {
  const { adicionarClube } = useClubes();
  const [nome, setNome] = useState('');
  const [touched, setTouched] = useState(false);

  const isValid = nome.trim().length >= 3;
  const showError = touched && !isValid;

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    adicionarClube({ id: `clb-${Date.now()}`, nome: nome.trim() });
    setNome('');
    setTouched(false);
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
          onBlur={() => setTouched(true)}
          placeholder="Digite o nome do clube"
        />
        {showError && (
          <span className="error">O nome deve ter pelo menos 3 caracteres.</span>
        )}
        <button type="submit" disabled={!isValid}>Adicionar</button>
      </form>
    </div>
  );
}

export default NovoClube;

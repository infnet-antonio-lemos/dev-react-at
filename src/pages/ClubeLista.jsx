import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import ConfirmModal from '../components/ConfirmModal';
import { useClubes } from '../context/ClubesContext';

const navStyle = ({ isActive }) =>
  isActive ? { fontWeight: 'bold', textDecoration: 'underline' } : {};

function ClubeLista() {
  const { clubes, excluirClube } = useClubes();
  const [confirmId, setConfirmId] = useState(null);

  const handleExcluir = (id) => () => setConfirmId(id);

  function handleConfirm() {
    excluirClube(confirmId);
    setConfirmId(null);
  }

  return (
    <div>
      <h1>Clubes de Leitura</h1>
      <nav>
        <NavLink to="/" end style={navStyle}>Lista</NavLink>
        {' | '}
        <NavLink to="/adicionar" style={navStyle}>Adicionar Novo Clube</NavLink>
      </nav>
      <ul>
        {clubes.map((clube) => (
          <li key={clube.id}>
            <NavLink to={`/clube/${clube.id}`} style={navStyle}>{clube.nome}</NavLink>
            <button onClick={handleExcluir(clube.id)}>Excluir</button>
          </li>
        ))}
      </ul>
      <ConfirmModal
        isOpen={confirmId !== null}
        mensagem="Tem certeza que deseja excluir este clube?"
        onConfirm={handleConfirm}
        onCancel={() => setConfirmId(null)}
      />
    </div>
  );
}

export default ClubeLista;

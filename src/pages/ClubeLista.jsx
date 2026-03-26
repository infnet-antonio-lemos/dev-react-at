import { NavLink } from 'react-router-dom';

const navStyle = ({ isActive }) =>
  isActive ? { fontWeight: 'bold', textDecoration: 'underline' } : {};

function ClubeLista({ clubes, excluirClube }) {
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
            <button onClick={() => excluirClube(clube.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ClubeLista;

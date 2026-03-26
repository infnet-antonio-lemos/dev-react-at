import { Link } from 'react-router-dom';

function ClubeLista({ clubes, excluirClube }) {
  return (
    <div>
      <h1>Clubes de Leitura</h1>
      <Link to="/adicionar">Adicionar Novo Clube</Link>
      <ul>
        {clubes.map((clube) => (
          <li key={clube.id}>
            {clube.nome}
            <button onClick={() => excluirClube(clube.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ClubeLista;

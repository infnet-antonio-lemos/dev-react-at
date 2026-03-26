import { useState, useEffect } from 'react';
import NovoClube from '../components/NovoClube';

function ClubeLista() {
  const [clubes, setClubes] = useState([]);

  useEffect(() => {
    fetch('/clubes.json')
      .then((res) => res.json())
      .then((data) => setClubes(data));
  }, []);

  function adicionarClube(novoClube) {
    setClubes((prev) => [...prev, novoClube]);
  }

  return (
    <div>
      <h1>Clubes de Leitura</h1>
      <NovoClube onAdicionar={adicionarClube} />
      <ul>
        {clubes.map((clube) => (
          <li key={clube.id}>{clube.nome}</li>
        ))}
      </ul>
    </div>
  );
}

export default ClubeLista;

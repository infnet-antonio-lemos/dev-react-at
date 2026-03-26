import { useState } from 'react';

function NovoClube() {
  const [nome, setNome] = useState('');

  return (
    <div>
      <h2>Adicionar Novo Clube</h2>
      <form>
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

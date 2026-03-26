function ClubeLista({ clubes }) {
  return (
    <div>
      <h1>Clubes de Leitura</h1>
      <ul>
        {clubes.map((clube) => (
          <li key={clube.id}>{clube.nome}</li>
        ))}
      </ul>
    </div>
  );
}

export default ClubeLista;

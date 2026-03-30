import { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';

const navStyle = ({ isActive }) =>
  isActive ? { fontWeight: 'bold', textDecoration: 'underline' } : {};

function SessoesClube() {
  const { id } = useParams();
  const [clube, setClube] = useState(null);

  useEffect(() => {
    const arquivos = { 'clb-001': 'clube01', 'clb-002': 'clube02' };
    const arquivo = arquivos[id];
    if (!arquivo) { setClube(null); return; }
    fetch(`/${arquivo}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setClube(data))
      .catch(() => setClube(null));
  }, [id]);

  if (!clube) {
    return (
      <div>
        <p>Sessões não disponíveis para este clube.</p>
        <NavLink to={`/clube/${id}`} style={navStyle}>← Voltar para detalhes</NavLink>
      </div>
    );
  }

  return (
    <div>
      <h3>Sessões de Leitura — {clube.nome}</h3>
      <NavLink to={`/clube/${id}`} style={navStyle}>← Voltar para detalhes</NavLink>
      {clube.sessoes && clube.sessoes.length > 0 ? (
        <ul>
          {clube.sessoes.map((sessao) => (
            <li key={sessao.id}>
              <strong>{new Date(sessao.data).toLocaleDateString('pt-BR')}</strong>
              {' — '}{sessao.livroDiscutido}
              <br />
              Participantes: {sessao.participantes}
              <br />
              Tópicos: {sessao.topicosAbordados?.join(', ')}
              <br />
              <em>{sessao.ata}</em>
            </li>
          ))}
        </ul>
      ) : (
        <p>Nenhuma sessão registrada.</p>
      )}
    </div>
  );
}

export default SessoesClube;

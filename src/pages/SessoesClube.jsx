import { useParams, NavLink } from 'react-router-dom';
import clube01 from '../../arquivos_auxiliares/clube01.json';
import clube02 from '../../arquivos_auxiliares/clube02.json';

const detalhados = [clube01, clube02];

const navStyle = ({ isActive }) =>
  isActive ? { fontWeight: 'bold', textDecoration: 'underline' } : {};

function SessoesClube() {
  const { id } = useParams();
  const clube = detalhados.find((c) => c.id === id);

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

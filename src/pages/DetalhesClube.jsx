import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { useParams, NavLink, Outlet } from 'react-router-dom';
import { useClubes } from '../context/ClubesContext';

const navStyle = ({ isActive }) =>
  isActive ? { fontWeight: 'bold', textDecoration: 'underline' } : {};

function DetalhesClube() {
  const { id } = useParams();
  const { clubes } = useClubes();
  const [expandido, setExpandido] = useState(false);
  const [alturaDescricao, setAlturaDescricao] = useState(0);
  const [detalhado, setDetalhado] = useState(null);
  const descricaoRef = useRef(null);

  useEffect(() => {
    const arquivos = { 'clb-001': 'clube01', 'clb-002': 'clube02' };
    const arquivo = arquivos[id];
    if (!arquivo) { setDetalhado(null); return; }
    fetch(`/${arquivo}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setDetalhado(data))
      .catch(() => setDetalhado(null));
  }, [id]);

  useLayoutEffect(() => {
    if (descricaoRef.current) {
      setAlturaDescricao(descricaoRef.current.scrollHeight);
    }
  }, [id]);

  const basico = clubes.find((c) => c.id === id);
  const clube = detalhado || basico;

  if (!clube) {
    return (
      <div>
        <p>Clube não encontrado.</p>
        <NavLink to="/" style={navStyle}>← Voltar para lista</NavLink>
      </div>
    );
  }

  return (
    <div>
      <nav>
        <NavLink to="/" end style={navStyle}>Lista</NavLink>
        {' | '}
        <NavLink to="/adicionar" style={navStyle}>Adicionar Novo Clube</NavLink>
      </nav>
      <h2>{clube.nome}</h2>
      {clube.descricao && (
        <div>
          <div
            ref={descricaoRef}
            style={{
              overflow: 'hidden',
              maxHeight: expandido ? alturaDescricao : 48,
              transition: 'max-height 0.3s ease',
            }}
          >
            <p>{clube.descricao}</p>
          </div>
          <button onClick={() => setExpandido((v) => !v)}>
            {expandido ? 'Mostrar menos ▲' : 'Mostrar mais ▼'}
          </button>
        </div>
      )}
      <ul>
        <li><strong>Categoria:</strong> {clube.categoria}</li>
        <li><strong>Status:</strong> {clube.status}</li>
        <li><strong>Coordenador:</strong> {clube.coordenador}</li>
        <li><strong>Membros Ativos:</strong> {clube.membrosAtivos}</li>
        <li><strong>Local:</strong> {clube.local}</li>
        <li><strong>Horário:</strong> {clube.horario}</li>
        <li><strong>Dias de Encontro:</strong> {clube.diasEncontro?.join(', ')}</li>
        {clube.livroAtual?.titulo && (
          <li>
            <strong>Livro Atual:</strong> {clube.livroAtual.titulo}
            {clube.livroAtual.autor && ` — ${clube.livroAtual.autor}`}
          </li>
        )}
        {clube.dataCriacao && (
          <li><strong>Data de Criação:</strong> {new Date(clube.dataCriacao).toLocaleDateString('pt-BR')}</li>
        )}
      </ul>
      <NavLink to={`/clube/${clube.id}/sessoes`} style={navStyle}>Ver Sessões</NavLink>
      <Outlet />
    </div>
  );
}

export default DetalhesClube;

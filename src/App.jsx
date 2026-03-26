import { useReducer, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import ClubeLista from './pages/ClubeLista';
import NovoClube from './components/NovoClube';
import DetalhesClube from './pages/DetalhesClube';
import SessoesClube from './pages/SessoesClube';

function clubesReducer(state, action) {
  switch (action.type) {
    case 'SET_CLUBES':
      return { ...state, clubes: action.payload };
    case 'ADD_CLUBE':
      return { ...state, clubes: [...state.clubes, action.payload] };
    case 'DELETE_CLUBE':
      return { ...state, clubes: state.clubes.filter((c) => c.id !== action.payload) };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(clubesReducer, { clubes: [] });
  const { clubes } = state;

  useEffect(() => {
    fetch('/clubes.json')
      .then((res) => res.json())
      .then((data) => dispatch({ type: 'SET_CLUBES', payload: data }));
  }, []);

  function adicionarClube(novoClube) {
    dispatch({ type: 'ADD_CLUBE', payload: novoClube });
  }

  function excluirClube(id) {
    dispatch({ type: 'DELETE_CLUBE', payload: id });
  }

  return (
    <Routes>
      <Route index element={<ClubeLista clubes={clubes} excluirClube={excluirClube} />} />
      <Route path="/adicionar" element={<NovoClube onAdicionar={adicionarClube} />} />
      <Route path="/clube/:id" element={<DetalhesClube clubes={clubes} />}>
        <Route path="sessoes" element={<SessoesClube />} />
      </Route>
    </Routes>
  );
}

export default App;

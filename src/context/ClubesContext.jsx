import { createContext, useContext, useReducer, useEffect } from 'react';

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

const ClubesContext = createContext(null);

export function ClubesProvider({ children }) {
  const [state, dispatch] = useReducer(clubesReducer, { clubes: [] });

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
    <ClubesContext.Provider value={{ clubes: state.clubes, adicionarClube, excluirClube }}>
      {children}
    </ClubesContext.Provider>
  );
}

export function useClubes() {
  return useContext(ClubesContext);
}

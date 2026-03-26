# Plan: Sistema de Gerenciamento de Clubes de Leitura

## TL;DR
Build a multi-page React SPA for managing community library reading clubs. 16 features delivered as 16 incremental commits, starting from a blank Vite+React scaffold and building up to a globally managed state with Context + useReducer, routing, validation, nested routes, and modal confirmation.

---

## Decisions
- **CSS**: CSS puro (App.css + component-level styles)
- **Structure**: `src/pages/` for routed pages, `src/components/` for shared components
- **Context (Task 16)**: Fully replaces all local/lifted state — single source of truth
- **clubes.json**: Copied to `public/clubes.json` to support `fetch()` as required by task wording; arquivos_auxiliares/ remains for reference
- **React Router**: `react-router-dom` v7 (SPA mode with `<BrowserRouter>`)
- **Detailed club data** (Tasks 10/13): `clube01.json` and `clube02.json` imported directly for detail/sessions pages (only two clubs have session data)
- **New club IDs**: generated with `clb-${Date.now()}`

---

## Phases

### Phase A: Core Component (Commits 1–4)
State lives inside `ClubeLista`. `NovoClube` is rendered inline (before routing separates them).

**Commit 1 — Task 1: Estrutura básica de ClubeLista**
- Create `src/pages/ClubeLista.jsx`: functional component returning `<h1>Clubes de Leitura</h1>` and empty `<ul>`
- Update `src/App.jsx` to render `<ClubeLista />`

**Commit 2 — Task 2: Estado e fetch dos dados**
- Copy `arquivos_auxiliares/clubes.json` → `public/clubes.json`
- Add `useState([])` + `useEffect(() => fetch('/clubes.json')...setClubes(data))` to `ClubeLista`
- Map `clubes` array → `<li key={c.id}>{c.nome}</li>` inside `<ul>`

**Commit 3 — Task 3: Componente NovoClube**
- Create `src/components/NovoClube.jsx`
- Form with `<input>` for nome; local `useState('')` controls the field

**Commit 4 — Task 4: Integração formulário ↔ lista**
- Add `adicionarClube(novoClube)` to `ClubeLista` updating state with `[...prev, novoClube]`
- Render `<NovoClube onAdicionar={adicionarClube} />` inside `ClubeLista`
- `NovoClube.onSubmit`: call `props.onAdicionar({ id: \`clb-${Date.now()}\`, nome })` and reset field

---

### Phase B: Routing & Navigation (Commits 5–6)
State is lifted to `App.jsx` so both route pages can share it.

**Commit 5 — Task 5: React Router 7**
- `npm install react-router-dom@7`
- Wrap app in `<BrowserRouter>` in `src/main.jsx`
- Lift `clubes` state and `adicionarClube` to `App.jsx`
- `App.jsx` uses `<Routes>`: `<Route index element={<ClubeLista clubes={clubes} />}>` and `<Route path="/adicionar" element={<NovoClube onAdicionar={adicionarClube} />}>`
- Remove `NovoClube` from `ClubeLista` (now a sibling route)

**Commit 6 — Task 6: Links de navegação**
- `ClubeLista`: import `Link`, add `<Link to="/adicionar">Adicionar Novo Clube</Link>`
- `NovoClube`: import `Link`, add `<Link to="/">← Voltar para lista</Link>`

---

### Phase C: Delete Functionality (Commits 7–8)

**Commit 7 — Task 7: Botão Excluir**
- `ClubeLista`: add `<button onClick={() => excluirClube(clube.id)}>Excluir</button>` inside each `<li>`
- `excluirClube` prop comes from `App.jsx` (declared but logic added in next commit)

**Commit 8 — Task 8: Implementar filtro de exclusão**
- In `App.jsx`, `excluirClube = (id) => setClubes(prev => prev.filter(c => c.id !== id))`
- Pass as prop to `ClubeLista`; updating state triggers automatic re-render

---

### Phase D: UX & Navigation Enhancements (Commits 9–10)

**Commit 9 — Task 9: NavLink com estilo ativo**
- Replace `Link` with `NavLink` in both components
- Apply active style: `style={({ isActive }) => isActive ? { fontWeight: 'bold', textDecoration: 'underline' } : {}}`

**Commit 10 — Task 10: Detalhes do clube com rota dinâmica**
- Create `src/pages/DetalhesClube.jsx`: uses `useParams` to get `id`, finds club from `clubes` prop (passed via route in `App.jsx`)
- Import `clube01.json` and `clube02.json` for extended detail fields (`descricao`, `dataCriacao`, `livroAtual.autor`, etc.)
- Add route `<Route path="/clube/:id" element={<DetalhesClube clubes={clubes} />}>` in `App.jsx`
- In `ClubeLista`, wrap club name in `<Link to={\`/clube/${clube.id}\`}>`

---

### Phase E: Form & State Improvements (Commits 11–12)

**Commit 11 — Task 11: Validação em tempo real**
- `NovoClube`: compute `isValid = nome.trim().length >= 3`
- Show `<span className="error">` message when field is touched and invalid
- `<button type="submit" disabled={!isValid}>Adicionar</button>`

**Commit 12 — Task 12: useReducer para gerenciar clubes**
- Replace `useState` in `App.jsx` with `useReducer(clubesReducer, { clubes: [], loading: false })`
- Reducer actions: `SET_CLUBES`, `ADD_CLUBE`, `DELETE_CLUBE`
- `useEffect` dispatches `SET_CLUBES` after fetch
- Pass `dispatch`-wrapped functions down as props (same interface as before)

---

### Phase F: Nested Routes & Layout (Commits 13–14)

**Commit 13 — Task 13: Rota aninhada para sessões**
- Create `src/pages/SessoesClube.jsx`: uses `useParams`, imports `clube01.json`/`clube02.json`, finds matching club, lists `sessoes`
- Nest route inside `/clube/:id`: `<Route path="sessoes" element={<SessoesClube />}>`
- `DetalhesClube` renders `<Outlet />` and a `<Link to="sessoes">Ver Sessões</Link>`

**Commit 14 — Task 14: useLayoutEffect para colapso de descrição**
- Add expand/collapse toggle in `DetalhesClube` for the `descricao` field
- `useLayoutEffect` measures content div height via `ref.current.scrollHeight` before paint
- Set CSS `max-height` dynamically to animate without layout flash

---

### Phase G: Interactivity & Global State (Commits 15–16)

**Commit 15 — Task 15: Exclusão com modal de confirmação**
- Create `src/components/ConfirmModal.jsx`: props `{ isOpen, mensagem, onConfirm, onCancel }`
- `ClubeLista`: event handler as arrow function `handleExcluir = (id) => () => setConfirmId(id)`
- Render `<ConfirmModal>` when `confirmId !== null`; on confirm → dispatch DELETE, on cancel → setConfirmId(null)

**Commit 16 — Task 16: Context API com useReducer global**
- Create `src/context/ClubesContext.jsx`: `ClubesProvider` holds `useReducer(clubesReducer, { clubes: [] })`; exports `useClubes()` custom hook
- Wrap app in `<ClubesProvider>` in `main.jsx`
- Remove all props drilling for `clubes`, `adicionarClube`, `excluirClube` from `App.jsx` and all route elements
- All pages/components call `useClubes()` directly to get state and dispatch
- Reducer actions: `SET_CLUBES`, `ADD_CLUBE`, `DELETE_CLUBE` (same as Task 12, moved to context)

---

## Relevant Files
- `src/App.jsx` — routing config, state host (Tasks 5–15), gutted in Task 16
- `src/main.jsx` — add BrowserRouter (T5), add ClubesProvider (T16)
- `public/clubes.json` — created in T2 (copy from arquivos_auxiliares/)
- `src/pages/ClubeLista.jsx` — main list page; first file created
- `src/components/NovoClube.jsx` — add club form
- `src/pages/DetalhesClube.jsx` — T10; uses `useParams` + imports clube01/02.json
- `src/pages/SessoesClube.jsx` — T13; nested under DetalhesClube
- `src/components/ConfirmModal.jsx` — T15
- `src/context/ClubesContext.jsx` — T16

---

## Verification
1. After each commit, run `npm run dev` and manually test the new feature in the browser
2. T2: Network tab shows fetch to `/clubes.json` returning 15 clubs
3. T4: Adding a club in the form appends it to the list
4. T5: Navigating to `/adicionar` renders NovoClube; back to `/` renders ClubeLista
5. T7–T8: Clicking Excluir removes the club from the rendered list
6. T9: Active nav link shows bold/underlined style
7. T10: Click a club → `/clube/clb-001` shows detail page with all fields
8. T11: Typing < 3 chars shows error and disables submit
9. T12: State management works identically but uses reducer actions
10. T13: `/clube/clb-001/sessoes` lists sessions; only clb-001/clb-002 have real data
11. T14: Toggle description expand/collapse shows no layout flash
12. T15: Click Excluir triggers modal; Cancel = no change; Confirm = club removed
13. T16: All components access state via `useClubes()` hook; no props drilling
14. Run `npm run build` at end — no errors

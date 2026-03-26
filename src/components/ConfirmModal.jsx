function ConfirmModal({ isOpen, mensagem, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        background: '#fff', padding: '2rem', borderRadius: '8px',
        minWidth: '280px', textAlign: 'center',
      }}>
        <p>{mensagem}</p>
        <button onClick={onConfirm} style={{ marginRight: '1rem' }}>Confirmar</button>
        <button onClick={onCancel}>Cancelar</button>
      </div>
    </div>
  );
}

export default ConfirmModal;

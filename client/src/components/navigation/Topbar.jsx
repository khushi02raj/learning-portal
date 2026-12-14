function Topbar({ user, onLogout }) {
  return (
    <header className="topbar">
      <div>
        <p className="muted">Signed in as</p>
        <strong>{user?.name}</strong>
      </div>
      <button type="button" className="ghost-button" onClick={onLogout}>
        Logout
      </button>
    </header>
  );
}

export default Topbar;

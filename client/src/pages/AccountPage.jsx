import { useAuth } from "../context/AuthContext.jsx";

const AccountPage = () => {
  const { user, logout } = useAuth();

  return (
    <main className="account-page">
      <header className="account-header">
        <div className="brand-row"><span className="brand-mark">N</span><span>Northstar CRM</span></div>
        <button className="quiet-button" onClick={logout}>Sign out <span aria-hidden="true">↗</span></button>
      </header>
      <section className="account-card">
        <p className="eyebrow">ACCOUNT</p>
        <h1>You’re signed in, {user.name.split(" ")[0]}.</h1>
        <p className="description">Your account details are ready. CRM workspace modules will be added in a later phase.</p>
        <div className="user-details">
          <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
          <div><strong>{user.name}</strong><span>{user.email}</span></div>
          <span className="role-pill">{user.role}</span>
        </div>
      </section>
    </main>
  );
};

export default AccountPage;

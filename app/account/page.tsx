export default function AccountPage() {
  return (
    <main style={{ padding: '20px', textAlign: 'center', paddingTop: '100px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '20px' }}>My Account</h1>
      <div style={{ maxWidth: '400px', margin: '0 auto', background: 'white', padding: '30px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>👤</div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>Please log in to view your past orders, saved shipping addresses, and wishlists.</p>
        <button className="btn-primary" style={{ marginBottom: '15px' }}>Log In</button>
        <button className="btn-primary" style={{ background: 'white', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>Create Account</button>
      </div>
    </main>
  );
}

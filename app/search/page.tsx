export default function SearchPage() {
  return (
    <main style={{ padding: '20px', textAlign: 'center', paddingTop: '100px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '20px' }}>Search</h1>
      <input 
        type="text" 
        placeholder="Search for products..." 
        style={{ 
          width: '100%', 
          maxWidth: '400px', 
          padding: '15px', 
          fontSize: '1rem', 
          border: '1px solid var(--border-color)', 
          borderRadius: '25px',
          outline: 'none'
        }} 
      />
      <p style={{ marginTop: '20px', color: 'var(--text-secondary)' }}>Search functionality coming soon...</p>
    </main>
  );
}

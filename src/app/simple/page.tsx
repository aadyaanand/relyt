export default function SimplePage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(120deg, #FAFAFA, #F7F3FF)',
      padding: '2rem',
      color: '#1A1A1A'
    }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Simple Test Page</h1>
      <p style={{ marginBottom: '2rem' }}>This page uses inline styles to test basic rendering.</p>
      
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '24px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
        marginBottom: '2rem'
      }}>
        <h2 style={{ color: '#1A1A1A', marginBottom: '1rem' }}>White Card</h2>
        <p style={{ color: '#666' }}>This should be clearly visible on a white background.</p>
      </div>
      
      <div style={{
        background: 'linear-gradient(135deg, #AEB8FF, #FFB6A3)',
        padding: '2rem',
        borderRadius: '24px',
        color: 'white',
        marginBottom: '2rem'
      }}>
        <h2 style={{ marginBottom: '1rem' }}>Gradient Card</h2>
        <p>This should be visible with a gradient background.</p>
      </div>
      
      <button style={{
        background: 'linear-gradient(135deg, #AEB8FF, #FFB6A3)',
        color: 'white',
        border: 'none',
        padding: '1rem 2rem',
        borderRadius: '14px',
        fontSize: '1rem',
        cursor: 'pointer'
      }}>
        Test Button
      </button>
    </div>
  )
}

export default function MinimalPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#000000',
      padding: '2rem',
      color: '#FFFFFF'
    }}>
      <h1 style={{ color: '#FFFFFF' }}>Minimal Test Page</h1>
      <p style={{ color: '#8E8E93' }}>This is a very basic test page with no complex components.</p>
      <p style={{ color: '#8E8E93' }}>If you can see this, the basic Next.js setup is working.</p>
      
      <div style={{
        background: 'transparent',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        padding: '1rem',
        marginTop: '1rem',
        borderRadius: '8px',
        color: '#FFFFFF'
      }}>
        <h2 style={{ color: '#FFFFFF' }}>Test Card</h2>
        <p style={{ color: '#8E8E93' }}>This is a simple test card.</p>
      </div>
    </div>
  )
}

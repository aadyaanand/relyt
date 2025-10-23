export default function MinimalPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'white',
      padding: '2rem',
      color: 'black'
    }}>
      <h1>Minimal Test Page</h1>
      <p>This is a very basic test page with no complex components.</p>
      <p>If you can see this, the basic Next.js setup is working.</p>
      
      <div style={{
        background: '#f0f0f0',
        padding: '1rem',
        marginTop: '1rem',
        borderRadius: '8px'
      }}>
        <h2>Test Card</h2>
        <p>This is a simple test card.</p>
      </div>
    </div>
  )
}

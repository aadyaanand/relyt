export default function SimplePage() {
  return (
    <div className="min-h-screen bg-black p-8 text-white">
      <h1 className="text-4xl mb-4 text-white">Simple Test Page</h1>
      <p className="mb-8 text-gray-300">This page uses dark mode styling to test basic rendering.</p>
      
      <div className="bg-transparent p-8 rounded-2xl mb-8 border border-white/20">
        <h2 className="text-white mb-4">Dark Card</h2>
        <p className="text-gray-300">This should be clearly visible on a dark background.</p>
      </div>
      
      <div className="bg-transparent p-8 rounded-2xl text-white mb-8 border border-white/20">
        <h2 className="mb-4">Gradient Card</h2>
        <p>This should be visible with a gradient background.</p>
      </div>
      
      <button className="bg-transparent border border-white/20 text-white px-8 py-4 rounded-xl text-lg cursor-pointer hover:bg-white/10 transition-all">
        Test Button
      </button>
    </div>
  )
}

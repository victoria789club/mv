// src/pages/MobileDashboard.jsx
export default function MobileDashboard() {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4">
        <h1 className="text-xl font-bold mb-4">🎰 MVPS Casino Dashboard</h1>
  
        {/* Countdown */}
        <div className="bg-black rounded-lg p-4 w-full text-center mb-4">
          <p className="text-sm text-gray-400">Next Draw</p>
          <h2 className="text-3xl font-mono">00:12:45</h2>
        </div>
  
        {/* Winner Slide */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-4 w-full mb-4">
          <p className="text-sm">Latest Winner</p>
          <h3 className="text-xl font-semibold">User #A1023</h3>
        </div>
  
        {/* Casino Link Button */}
        <a
          href="https://your-casino-link.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded w-full text-center"
        >
          🎲 Enter Casino
        </a>
      </div>
    );
  }
  
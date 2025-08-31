import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border-4 border-indigo-200 p-8 max-w-md w-full">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-indigo-300 pb-4">
            Counter App
          </h1>
          
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl border-4 border-indigo-300 p-6 mb-8">
            <div className="text-6xl font-bold text-white mb-2">
              {count}
            </div>
            <div className="text-indigo-100 text-sm font-medium">
              Current Count
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4">
              <button
                onClick={decrement}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-xl border-2 border-red-400 shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                - Decrease
              </button>
              <button
                onClick={increment}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-xl border-2 border-green-400 shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                + Increase
              </button>
            </div>
            
            <button
              onClick={reset}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-xl border-2 border-gray-400 shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              🔄 Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
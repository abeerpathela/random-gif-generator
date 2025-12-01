import './App.css'
import RandomGifGenerate from './components/RandomGifGenerate'
import TagGifGenerate from './components/TagGifGenerate'

function App() {

  return (
    <div className="flex flex-col  items-center background h-full w-screen">

      <h1 className="bg-white rounded-lg w-[97%] flex justify-center items-center text-3xl font-bold py-2 mt-8">RANDOM GIFS</h1>

      <div className="w-full flex items-center justify-center">
          <RandomGifGenerate/>
      </div>

      <div className="w-full flex items-center justify-center">
          <TagGifGenerate/>
      </div>

    </div>
  )
}

export default App

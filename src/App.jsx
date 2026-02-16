import { useState } from 'react'
import Navbar from './Components/Navbar'
import Newsboard from './Components/NewsBoard'


function App() {
  const [category, setCategory] = useState("business");

  return (
    <>
      <Navbar setCategory = {setCategory}/> 
      <Newsboard category = {category} />
      
    </>
  )
}

export default App

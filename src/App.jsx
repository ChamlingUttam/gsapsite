import React from 'react'
import Navbar from './components/Navbar'
import {ScrollTrigger,SplitText} from 'gsap/all'
import gsap from 'gsap'
import Hero from './components/Hero'
import Cocktails from './components/Cocktails'
import Menu from './components/Menu'

gsap.registerPlugin(ScrollTrigger,SplitText)



const App = () => {
  return (
    <div >
      <Navbar/>
      <Hero/>
      <Cocktails/>
      <Menu/>
    </div>
  )
}

export default App

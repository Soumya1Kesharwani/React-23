import {Routes,Route} from 'react-router'
import {useState} from 'react'
import ThemeContext from'./context/ThemeContext'
import Home from './components/Home'
import About from './components/About'
import NotFound from './components/NotFound'
import './App.css'

const App=()=>{
  const [isDarkTheme,setIsDarkTheme]=useState(false)
  const toggleTheme=()=>{
    setIsDarkTheme(prevState=>!prevState)
  }


  return(
    <ThemeContext.Provider value={{isDarkTheme,toggleTheme}}>
      <div className={isDarkTheme?"dark":"light"}>
        <Routes>
          <Route path="/"  element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </div>
    </ThemeContext.Provider>
  )
}
export default App
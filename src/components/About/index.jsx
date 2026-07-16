import Navbar from '../Navbar'
import './index.css'
import { useContext } from 'react'
import ThemeContext from '../../context/ThemeContext'

const About=()=>{
    const {isDarkTheme}=useContext(ThemeContext)

    return(
        <div className={`about-a--container ${isDarkTheme? 'dark':'light'}`}>
            <Navbar/> 
            <div className='about-page-container'>
                <div className='about-container'>
                    <img className='about-image' src={
                        isDarkTheme?'https://assets.ccbp.in/frontend/react-js/about-dark-img.png':'https://assets.ccbp.in/frontend/react-js/about-light-img.png'
                    } alt="about"/>
                    <h1 className={`about-heading`}>About</h1>
                </div>
            </div>
        </div>
    )
}

export default About
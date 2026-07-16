import {Link} from 'react-router'
import { useContext } from 'react'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

const Navbar=()=>{
    const {isDarkTheme,toggleTheme}=useContext(ThemeContext)
    return(
        <div className={`navbar`}>
            <div className='navbar-content'>
                <img className='website-logo' src={
                    isDarkTheme?'https://assets.ccbp.in/frontend/react-js/website-logo-dark-theme-img.png'
                    :'https://assets.ccbp.in/frontend/react-js/website-logo-light-theme-img.png'}
                    alt="website-logo"/>
                    <ul className='nav-menu'>
                        <li className='nav-menu-item'>
                            <Link to="/" className={`nav-link ${isDarkTheme?'dark':'light'}`}>Home</Link>
                        </li>
                        <li className='nav-menu-item'>
                            <Link to="/about" className={`nav-link ${isDarkTheme?"dark":"light"}`}>
                            About 
                            </Link>
                        </li>
                    </ul>
                    <button className='theme-button' type="button" onClick={toggleTheme}>
                        <img className='theme-image' src={isDarkTheme?'https://assets.ccbp.in/frontend/react-js/light-theme-img.png':'https://assets.ccbp.in/frontend/react-js/dark-theme-img.png'}
                        alt="theme"/>
                    </button>
            </div>
        </div>
    )
}

export default Navbar 
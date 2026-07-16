import Navbar from "../Navbar";
import './index.css'
import { useContext } from "react";
import ThemeContext from "../../context/ThemeContext";

const Home=()=>{
    const {isDarkTheme}=useContext(ThemeContext)
    return(
        <div className={`home-app-container ${isDarkTheme?"dark":"light"}`}>
            <Navbar/>
            <div className="home-responsive-container">
                <div className="gome-container">
                    <img className="home-image" src={isDarkTheme?"https://assets.ccbp.in/frontend/react-js/home-dark-img.png":'https://assets.ccbp.in/frontend/react-js/home-light-img.png'}
                    alt="home"/>
                    <h1 className={`home-heading`}>Home</h1>
                </div>
            </div>
            </div> 
    )
}

export default Home 
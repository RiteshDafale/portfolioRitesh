import React from 'react'
import './LeftNav.css';
import about from './NavIcon/About.jpg';
import project from './NavIcon/project.png';
import contact from './NavIcon/contact.png';
import home from './NavIcon/home.jpg'

function LeftNav() {
    return (
        <div className='left'>
            <div className="menuContect d-flex justify-content-center align-items-center">
                <div className="home d-flex justify-content-center align-items-center">
                    <img src={home} alt="some issye"></img>
                </div>
                {/* <i className="fa-solid fa-house homeIcon"></i> */}
            </div>

            <div className="about d-flex justify-content-center align-items-center">
                <img src={about} alt="some issye"></img>
            </div>
            <div className="project d-flex justify-content-center align-items-center">
                <img src={project} alt="some issye"></img>
            </div>
            <div className="contact d-flex justify-content-center align-items-center">
                <img src={contact} alt="some issye"></img>
            </div>
        </div>
    )
}

export default LeftNav

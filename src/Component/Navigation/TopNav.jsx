import React from 'react'
import '../Navigation/TopNav.css';
import icon from './icon/icon.png'

function TopNav() {
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-dark border border-light p-2 ">
                <div className="container-fluid">
                    {/* <a className="navbar-brand text-light" href="#">Ritesh Dafale</a> */}
                    <img src={icon} className='icon' alt="Ritesh Dafale"></img>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse ms-2" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="liHover nav-link active text-light" aria-current="page" href="#">Home</a>
                            </li>
                            <li className="nav-item ">
                                <a className="nav-link text-light liHover " href="#">About me</a>
                            </li>             
                            <li className="nav-item">
                                <a className="text-light nav-link liHover"  role='button' >Projects</a>
                            </li>
                            <li className="nav-item">
                                <a className="text-light nav-link liHover " role='button' >Contact</a>
                            </li>
                            <li className="nav-item">
                                <a className="text-light nav-link liHover " role='button' >Resume</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default TopNav

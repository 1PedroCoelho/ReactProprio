import { SiActualbudget } from "react-icons/si";
import './Navbar.css'
import React from 'react'

const Navbar = () => {
    return (
        <div className='body'>
            <div className='icon'>
                <h1>
                    <SiActualbudget id='icone' />
                    My Page
                </h1>
                <h2>Informações</h2>
            </div>
        </div>
    )
}

export default Navbar
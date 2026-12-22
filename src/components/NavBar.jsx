import React from 'react'

import { NavLink } from 'react-router-dom'

const NavBar = ({ cash, gold, silver }) => {

    let cashCountAssets = cash.reduce((acc, count) => {
        return acc + Number(count.id)
    }, 0)


    let goldCountAssets = gold.reduce((acc, count) => {
        return acc + Number(count.id)
    }, 0)


    let silverCountAssets = silver.reduce((acc, count) => {
        return acc + Number(count.id)
    }, 0)

    let total = cashCountAssets + silverCountAssets + goldCountAssets


    return (
        <>

            <div className='navbar'>
                <NavLink to="/cash" className='brand'>
                    <span className='brand-mark' aria-hidden='true'>☾</span>
                    <span>Zakat<span>Calculator</span></span>

                </NavLink>

                <div className='nav-links'>
                    <NavLink to="/" className='navBtn'><button>Total</button></NavLink>
                    <NavLink to="/cash" className='navBtn'><button>Cash</button></NavLink>
                    <NavLink to="/gold" className='navBtn'><button>Gold</button></NavLink>
                    <NavLink to="/silver" className='navBtn'><button>Silver</button></NavLink>
                </div>
            </div>
            <center>
                <span className='text-2xl'>Total Assets: {total}</span>
            </center>



        </>
    )
}

export default NavBar
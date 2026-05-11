"use client"
import React from 'react'
import { useContext } from 'react'
import { offCanvasContext } from '@/Context/canvas'
function Navbar() {
    const {setOpenCanvas }=useContext(offCanvasContext)
    return (
        <div className="bg-green-400 py-5 flex justify-end px-12">
            <img onClick={() => {
                setOpenCanvas(true)
            }} className="w-14 h-14" src="https://images.icon-icons.com/1077/PNG/512/shoppingcart_77968.png" />
        </div>
    )
}

export default Navbar
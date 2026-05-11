"use client"
import { createContext, useState } from "react";
const offCanvasContext = createContext()
function OffCanvasProvider({ children }) {
    const [isOpenCanvas, setOpenCanvas] = useState(false)
    return (
        <offCanvasContext.Provider value={{ isOpenCanvas, setOpenCanvas }}>
            {children}
        </offCanvasContext.Provider>
    )
} 

export {offCanvasContext, OffCanvasProvider}
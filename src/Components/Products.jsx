"use client"
import React from 'react'
import { useContext } from 'react'
import { CartContext } from '@/Context/cart'


function Products() {
    const products = [
        {
            id: 1,
            name: "Panadol Extra",
            price: 150,
            stock: 10,
            img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTIwxSmCfGAYS5zWcUe4Q-E9FfYZA5wVa57w&s'
        }, {
            id: 2,
            name: "Acemed 100mg Tablet 1x10's",
            price: 50,
            stock: 15,
            img: 'https://sehatkahani.syncviz.co/storage/image/products/pImage1711090700Acemed-100mg.png'
        },
        {
            id: 3,
            name: "Abocal Effervescent Tablets 10's",
            price: 250,
            stock: 2,
            img: 'https://sehatkahani.syncviz.co/storage/image/products/pImage1707805550abocal.jpeg'
        },
        {
            id: 4,
            name: "Accu-Chek Guide Test Strips",
            price: 300,
            stock: 1,
            img: 'https://www.dvago.pk/_next/image?url=https%3A%2F%2Fdvago-assets.s3.ap-southeast-1.amazonaws.com%2FProductsImages%2F23560.webp&w=767&q=50'
        }
    ]
    const { dispatch } = useContext(CartContext)
    const addToCart = (data) => {
        dispatch({
            type: "addProduct",
            data: data
        })

    }


    return (
        <div className='grid grid-cols-3'>
            {
                products.map((v,i) => {
                    return (
                        <div class=" block max-w-sm border border-gray-200 rounded-2xl shadow-xs">
                            <a className='text-center' href="#">
                                <img class="mx-auto h-32 w-32" src={v.img} alt="" />
                            </a>
                            <div class="p-6 text-center">
                                <span class="inline-flex items-center bg-brand-softer border border-brand-subtle text-fg-brand-strong text-xs font-medium px-1.5 py-0.5 rounded-sm">
                                    <svg class="w-3 h-3 me-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.122 17.645a7.185 7.185 0 0 1-2.656 2.495 7.06 7.06 0 0 1-3.52.853 6.617 6.617 0 0 1-3.306-.718 6.73 6.73 0 0 1-2.54-2.266c-2.672-4.57.287-8.846.887-9.668A4.448 4.448 0 0 0 8.07 6.31 4.49 4.49 0 0 0 7.997 4c1.284.965 6.43 3.258 5.525 10.631 1.496-1.136 2.7-3.046 2.846-6.216 1.43 1.061 3.985 5.462 1.754 9.23Z" /></svg>
                                    Trending
                                </span>
                                <a href="#">
                                    <h5 class="mt-3 mb-6 text-2xl font-semibold tracking-tight text-heading">{v.name}</h5>
                                    <h6 className='mt-2 mb-3 text-md tracking-tight'>Price Rs {v.price} </h6>
                                </a>
                                <a onClick={()=>addToCart(v)} href="#" class="inline-flex items-center text-white bg-blue-600 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-xl text-sm px-4 py-2.5 focus:outline-none">
                                    Add to Cart
                                    <svg class="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 12H5m14 0-4 4m4-4-4-4" /></svg>
                                </a>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Products
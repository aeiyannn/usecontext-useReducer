"use client"
import React from 'react'
import { useContext } from 'react'
import { offCanvasContext } from '@/Context/canvas'
import { CartContext } from '@/Context/cart'

function Cart() {
   const { isOpenCanvas, setOpenCanvas } = useContext(offCanvasContext)
   const { state, dispatch } = useContext(CartContext)
   console.log(state)
   //  function setDrawerOpen(){
   //      setIsOpen(true)
   //  }

   function setDrawerClose() {
      setOpenCanvas(false)
   }
   function getSubTotal() {
      const price = state.reduce((acc, num) => {
         return acc + num.price
      }, 0)
      console.log("test")
      return price
   }
   function deleteData(data) {
      dispatch({
         type: "deleteProduct",
         data: data
      })
   }

   function deleteAllProduct(){
      dispatch({
         type:"deleteAllProduct"
      })
   }
   return (
      <div>
         {/* <div class="text-center">
   <button onClick={setDrawerOpen} class="inline-flex items-center justify-center text-white bg-blue-600 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" type="button" data-drawer-target="drawer-right-example" data-drawer-show="drawer-right-example" data-drawer-placement="right" aria-controls="drawer-right-example">
   Show right drawer
   </button>
</div> */}
         <div id="drawer-right-example" class={` ${isOpenCanvas ? 'fixed' : 'hidden'} bg-white top-0 shadow-xl right-[370px] z-40 h-screen p-4 overflow-y-auto transition-transform translate-x-full  w-96`}>
            <div class="flex h-full flex-col overflow-y-auto bg-white ">
               <div class="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                  <div class="flex items-start justify-between">
                     <h2 id="drawer-title" class="text-lg font-medium text-gray-900">Shopping cart</h2>
                     <div class="ml-3 flex h-7 items-center">
                        <button onClick={setDrawerClose} type="button" command="close" commandfor="drawer" class="relative -m-2 p-2 text-gray-400 hover:text-gray-500">
                           <span class="absolute -inset-0.5"></span>
                           <span class="sr-only">Close panel</span>
                           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="size-6">
                              <path d="M6 18 18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
                           </svg>
                        </button>
                     </div>
                  </div>

                  <div class="mt-8">
                     <div class="flow-root">
                        <ul role="list" class="-my-6 divide-y divide-gray-200">

                           {state.map((v, i) => {
                              return (
                                 <li class="flex py-6">
                                    <div class="size-24 shrink-0 overflow-hidden rounded-md border border-gray-200">
                                       <img src={v.imgUrl} alt="Salmon orange fabric pouch with match zipper, gray zipper pull, and adjustable hip belt." class="size-full object-cover" />
                                    </div>

                                    <div class="ml-4 flex flex-1 flex-col">
                                       <div>
                                          <div class="flex justify-between text-base font-medium text-gray-900">
                                             <h3>
                                                <a href="#">{v.name}</a>
                                             </h3>
                                             <p class="ml-4">{v.price}</p>
                                          </div>
                                          <p class="mt-1 text-sm text-gray-500">Salmon</p>
                                       </div>
                                       <div class="flex flex-1 items-end justify-between text-sm">
                                          <p class="text-gray-500">Qty 1</p>

                                          <div class="flex">
                                             <button onClick={() => deleteData(v)} type="button" class="font-medium text-indigo-600 hover:text-indigo-500">Remove</button>
                                          </div>
                                       </div>
                                    </div>
                                 </li>
                              )
                           })}

                        </ul>
                     </div>
                  </div>
               </div>

               <div class="border-t border-gray-200 px-4 py-6 sm:px-6">
                  <div class="flex justify-between text-base font-medium text-gray-900">
                     <p>Subtotal</p>
                     <p>{getSubTotal()}</p>
                  </div>
                  <p class="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                  <div class="mt-6">
                     <a href="#" class="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-xs hover:bg-indigo-700">Checkout</a>
                  </div>
                  <div class="mt-6 flex justify-center text-center text-sm text-gray-500">
                     <p>
                        <button onClick={deleteAllProduct} type="button" command="close" commandfor="drawer" class="font-medium text-indigo-600 hover:text-indigo-500">
                           Clear Cart
                           <span aria-hidden="true"> &rarr;</span>
                        </button>
                     </p>
                  </div>
               </div>
            </div>
         </div>

      </div>
   )
}

export default Cart
import { useState } from "react"
import type { MenuItems, OrderItem } from "../types"


export default function useOrder(){
   const [order, setOrder] = useState<OrderItem[]>([])
   const [tip, setTip] = useState(0)
   //funcion intermedia
   function addItem(item:MenuItems){
    //comprobar si hay algo en order
    const itemExists = order.find(ord=> ord.id ===item.id)
   // retorna undefined si no existe
    if(itemExists){
       //si existe ajustmos la cantidad
       const updatedOrder = order.map(ord=>ord.id === item.id? {...ord, quantity:ord.quantity +1}  :ord )
       setOrder(updatedOrder)

    }else{

        //agregando la cantidad
         const newItem = {...item, quantity:1}
         //setiamos el state
         setOrder([...order, newItem])
    }
   }

   //eliminar orden
   function deleteOrder(id:MenuItems['id']){
    const updatedOrder = order.filter(ord=> ord.id !== id)
     setOrder(updatedOrder)
   }

   function cleanOrder(){
    setOrder([])
    setTip(0)
   }




    return {
      addItem,
      order,
      tip,
      setTip,
      cleanOrder,
      deleteOrder
    }
}
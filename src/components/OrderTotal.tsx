import { useMemo } from "react"
import type { OrderItem } from "../types"
import { formatCurrency } from "../helpers"


type OrderTotalProps={
    order:OrderItem[];
    tip:number;
    cleanOrder: () => void
}
export default function OrderTotal({order, tip, cleanOrder}:OrderTotalProps) {
  
    const subTotal = useMemo(()=> order.reduce((acc, ord)=> acc + (ord.price * ord.quantity), 0), [order] )
    const tipAmount = useMemo(()=>subTotal * tip ,[tip, order])
    const totalAmount = useMemo(()=>subTotal + tipAmount, [tip, order])
    
        
    

  return (
    <div className="space-y-3">
        <h2 className="font-black text-2xl">Totales y Propinas:</h2>
        <p>Subtotal a pagar:
            <span className="font-bold">{' '} {formatCurrency(subTotal)}</span>
        </p>

         <p>Propina:
            <span className="font-bold">{' '}{formatCurrency(tipAmount)}</span>
        </p>

         <p>Total a pagar:
            <span className="font-bold">{' '}{formatCurrency(totalAmount)}</span>
        </p>



        <button className="inline-block w-full font-black p-3 rounded bg-amber-400 hover:bg-amber-500 cursor-pointer" onClick={cleanOrder} disabled={totalAmount===0}>Guardar Orden</button>
    </div>
  )
}

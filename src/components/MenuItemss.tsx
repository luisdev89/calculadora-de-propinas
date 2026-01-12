import { formatCurrency } from "../helpers";
import type { MenuItems} from "../types"

type MenuItemsProps={
    item: MenuItems
    addItem:(item:MenuItems)=>void;
   
}
//se crea un boton para agg un evento
export default function MenuItemss({item, addItem}:MenuItemsProps) {
   
  return (
    <>
      <button className="border-2 w-full rounded border-sky-600 cursor-pointer font-black hover:bg-sky-400 hover:scale-105 hover:text-white transition-all duration-400" onClick={()=>addItem(item)}>
        <h1 className="font-normal">{item.name}</h1>
        <p className="font-black">{formatCurrency(item.price)}</p>
      </button>
    </>
  )
}

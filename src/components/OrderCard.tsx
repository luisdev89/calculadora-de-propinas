import { formatCurrency } from "../helpers";
import type { MenuItems, OrderItem } from "../types";


type OrderCardProps = {
  ord: OrderItem;
  deleteOrder: (id: MenuItems["id"]) => void;
};
export default function OrderCard({ ord, deleteOrder }: OrderCardProps) {
  return (
    <>
      <div className=" bg-sky-400 p-3 border-2 rounded">
      <div className=" flex justify-between items-center">
        <div>
          <p className="text-lg">{ord.name}</p>
          <p className="font-black">Precio: {formatCurrency(ord.price)}</p>
          <p>Cantidad: {ord.quantity}</p>
          <p className="font-black border-b">
            Subtotal: {formatCurrency(ord.price * ord.quantity)}
          </p>
        </div>
        <button
          className="bg-red-500 hover:bg-red-400 transition-all duration-200 rounded-full size-8 cursor-pointer text-white font-black"
          onClick={() => deleteOrder(ord.id)}
        >
          X
        </button>
      </div>
      

      </div>
    </>
  );
}

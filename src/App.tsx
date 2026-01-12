import MenuItems from "./components/MenuItemss";
import OrderCard from "./components/OrderCard";
import OrderTotal from "./components/OrderTotal";
import TipPercentageForm from "./components/TipPercentageForm";

import { menuItems } from "./data/db";
import useOrder from "./hooks/useOrder";

function App() {
  const { addItem, order, deleteOrder, tip, setTip, cleanOrder } = useOrder();
  return (
    <>
      <header className="py-5 bg-sky-600">
        <h1 className="text-center text-white font-extrabold text-4xl">
          Calculadora de Propinas y Consumo TS
        </h1>
      </header>

      <main className="max-w-6xl mx-auto mt-20 grid md:grid-cols-2">
        <div className="space-y-3 p-3">
          <h2 className="text-3xl font-black">Menu</h2>
          {menuItems.map((item) => (
            <MenuItems key={item.id} item={item} addItem={addItem} />
          ))}
        </div>

        <div className="p-3 space-y-2 border">
          {order.length ? (
            <p className="text-3xl font-black">Ordenes</p>
          ) : (
            <p className="text-3xl font-black">No hay Ordenes</p>
          )}

          {order.map((ord) => (
            <div key={ord.id}>
            <>
              <OrderCard key={ord.id} deleteOrder={deleteOrder} ord={ord} />

             
            </>

            </div>

          ))}
          {order.length > 0 && <TipPercentageForm setTip={setTip} />}
          {order.length > 0 && (
            <>
              <OrderTotal order={order} tip={tip} cleanOrder={cleanOrder} />
            </>
          )}
        </div>
      </main>
    </>
  );
}

export default App;

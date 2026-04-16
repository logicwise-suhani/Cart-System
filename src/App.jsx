import './App.css'
import Cart from './cart/Cart'
import ProductList from './components/ProductList'

function App() {

  return (
    <>
      <div className='cart'>
        <ProductList />
        <Cart />
      </div>

    </>
  )
}

export default App

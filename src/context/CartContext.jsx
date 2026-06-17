import { useDispatch, useSelector } from 'react-redux'
import {
  addToCart as addToCartAction,
  removeFromCart as removeFromCartAction,
  updateQuantity as updateQuantityAction,
  clearCart as clearCartAction
} from '../store/slices/cartSlice'

export const useCart = () => {
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)
  const totalPrice = useSelector(state => state.cart.total)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return {
    cartItems,
    totalItems,
    totalPrice,
    addToCart: (product, image) => dispatch(addToCartAction({ ...product, image })),
    removeFromCart: id => dispatch(removeFromCartAction(id)),
    updateQuantity: (id, delta) => dispatch(updateQuantityAction({ id, delta })),
    clearCart: () => dispatch(clearCartAction())
  }
}

export const CartProvider = ({ children }) => children

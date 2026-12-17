import { createContext, useEffect, useRef, useState } from 'react';
import { ICarCart, ICart, ICartContext } from './@types';
import { IDefaultProviderProps } from '../UserContext/@types';
import { api } from '../../services/api';

export const CartContext = createContext<ICartContext>({} as ICartContext);

export const CartProvider = ({ children }: IDefaultProviderProps) => {
  const localStorageCard = localStorage.getItem('@CARDS');
  const [searchValue, setSearchValue] = useState('');
  const [search, setSearch] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [cart, setCart] = useState<ICart[]>([]);
  const [cartFeedback, setCartFeedback] = useState('');
  const cartFeedbackTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [carCart, setCarCart] = useState<ICarCart[]>(
    localStorageCard ? JSON.parse(localStorageCard) : []
  );

  const searchCartList = cart.filter((card) =>
    search === ''
      ? true
      : card.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = carCart.reduce(
    (accumulator, product) => accumulator + product.price,
    0
  );

  const showCartFeedback = (message: string) => {
    setCartFeedback(message);

    if (cartFeedbackTimeout.current) {
      clearTimeout(cartFeedbackTimeout.current);
    }

    cartFeedbackTimeout.current = setTimeout(() => {
      setCartFeedback('');
      cartFeedbackTimeout.current = null;
    }, 1800);
  };

  useEffect(
    () => () => {
      if (cartFeedbackTimeout.current) {
        clearTimeout(cartFeedbackTimeout.current);
      }
    },
    []
  );

  useEffect(() => {
    const cartLoad = async () => {
      const token = localStorage.getItem('@TOKEN');
      if (token) {
        try {
          const response = await api.get<ICart[]>(`products`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          setCart(response.data);
        } catch (error) {
          localStorage.removeItem('@TOKEN');
        }
      }
    };
    cartLoad();
  }, []);

  useEffect(() => {
    localStorage.setItem('@CARDS', JSON.stringify(carCart));
  }, [carCart]);

  const addCart = (card: ICarCart) => {
    setCarCart((currentCart) => [...currentCart, card]);
    showCartFeedback('Produto adicionado ao carrinho com sucesso!');
  };

  const removeCart = (cardId: number) => {
    setCarCart((currentCart) => {
      const productIndex = currentCart.findIndex((card) => card.id === cardId);

      if (productIndex === -1) {
        return currentCart;
      }

      return [
        ...currentCart.slice(0, productIndex),
        ...currentCart.slice(productIndex + 1),
      ];
    });
  };

  const removeAllFoods = () => {
    setCarCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        openModal,
        setOpenModal,
        cartFeedback,
        cart,
        setCart,
        carCart,
        setCarCart,
        addCart,
        removeCart,
        setSearchValue,
        searchValue,
        setSearch,
        search,
        searchCartList,
        total,
        removeAllFoods,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

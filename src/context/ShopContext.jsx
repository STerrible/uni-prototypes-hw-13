import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import { products } from '../data/products';

export const FAVOURITES_STORAGE_KEY = 'fiber-shop:favourites';
export const CART_STORAGE_KEY = 'fiber-shop:cart';

const productMap = new Map(products.map((product) => [product.id, product]));
const ShopContext = createContext(null);

function readStorage(key) {
  if (typeof window === 'undefined') {
    return {};
  }

  try {
    const value = window.localStorage.getItem(key);
    const parsed = value ? JSON.parse(value) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function createInitialState() {
  return {
    favourites: readStorage(FAVOURITES_STORAGE_KEY),
    cart: readStorage(CART_STORAGE_KEY),
  };
}

function removeById(collection, productId) {
  const next = { ...collection };
  delete next[productId];
  return next;
}

function shopReducer(state, action) {
  switch (action.type) {
    case 'favourites/add': {
      const current = state.favourites[action.productId];
      return {
        ...state,
        favourites: {
          ...state.favourites,
          [action.productId]: {
            quantity: (current?.quantity ?? 0) + 1,
            addedAt: current?.addedAt ?? action.addedAt,
          },
        },
      };
    }
    case 'favourites/remove':
      return {
        ...state,
        favourites: removeById(state.favourites, action.productId),
      };
    case 'cart/add': {
      const current = state.cart[action.productId];
      return {
        ...state,
        cart: {
          ...state.cart,
          [action.productId]: {
            quantity: (current?.quantity ?? 0) + 1,
          },
        },
      };
    }
    case 'cart/decrease': {
      const current = state.cart[action.productId];
      if (!current || current.quantity <= 1) {
        return {
          ...state,
          cart: removeById(state.cart, action.productId),
        };
      }

      return {
        ...state,
        cart: {
          ...state.cart,
          [action.productId]: {
            quantity: current.quantity - 1,
          },
        },
      };
    }
    case 'cart/remove':
      return {
        ...state,
        cart: removeById(state.cart, action.productId),
      };
    default:
      return state;
  }
}

function hydrateItems(collection, quantityKey, extraMapper = () => ({})) {
  return Object.entries(collection)
    .map(([productId, value]) => {
      const product = productMap.get(productId);

      if (!product) {
        return null;
      }

      return {
        ...product,
        [quantityKey]: value.quantity,
        ...extraMapper(value),
      };
    })
    .filter(Boolean);
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, undefined, createInitialState);

  useEffect(() => {
    window.localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(state.favourites));
  }, [state.favourites]);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  }, [state.cart]);

  const addFavourite = useCallback((productId) => {
    dispatch({
      type: 'favourites/add',
      productId,
      addedAt: new Date().toISOString(),
    });
  }, []);

  const removeFavourite = useCallback((productId) => {
    dispatch({ type: 'favourites/remove', productId });
  }, []);

  const addToCart = useCallback((productId) => {
    dispatch({ type: 'cart/add', productId });
  }, []);

  const decreaseCartItem = useCallback((productId) => {
    dispatch({ type: 'cart/decrease', productId });
  }, []);

  const removeCartItem = useCallback((productId) => {
    dispatch({ type: 'cart/remove', productId });
  }, []);

  const favouriteItems = useMemo(
    () =>
      hydrateItems(state.favourites, 'favouriteQuantity', (value) => ({
        addedAt: value.addedAt,
      })),
    [state.favourites]
  );

  const cartItems = useMemo(() => hydrateItems(state.cart, 'cartQuantity'), [state.cart]);

  const favouritesCount = useMemo(
    () => favouriteItems.reduce((total, item) => total + item.favouriteQuantity, 0),
    [favouriteItems]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.cartQuantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.cartQuantity * item.price, 0),
    [cartItems]
  );

  const value = useMemo(
    () => ({
      products,
      favouritesById: state.favourites,
      cartById: state.cart,
      favouriteItems,
      favouritesCount,
      cartItems,
      cartCount,
      cartTotal,
      addFavourite,
      removeFavourite,
      addToCart,
      decreaseCartItem,
      removeCartItem,
    }),
    [
      addFavourite,
      addToCart,
      cartCount,
      cartItems,
      cartTotal,
      decreaseCartItem,
      favouriteItems,
      favouritesCount,
      removeCartItem,
      removeFavourite,
      state.cart,
      state.favourites,
    ]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const value = useContext(ShopContext);

  if (!value) {
    throw new Error('useShop must be used inside ShopProvider');
  }

  return value;
}

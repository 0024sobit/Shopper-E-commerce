import React, { createContext, useState , useEffect} from "react";
import all_product from '../Components/Assets/all_product'

export const ShopContext = createContext(null)  ;   

  const getDefaultCart = () => {
        let cart = {}
        for(let i = 0; i < all_product.length+1; i++){      
            cart[i] = 0;
        }
        return cart;
    }

const ShopContextProvider = (props) => {  
const loadCartFromStorage = () => {
        const storedCart = localStorage.getItem("cartItems");
        if (storedCart) {
            try {
                return JSON.parse(storedCart);
            } catch (e) {
                console.error("Failed to parse cart from localStorage", e);
                return getDefaultCart();
            }
        }
        return getDefaultCart();
    };

    const [cartItems, setCartItems] = useState(loadCartFromStorage());
    
     useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);
    
    const addToCart = (itemId) => {
        setCartItems((prev)=> ({...prev, [itemId]:prev[itemId]+1}))
        console.log(cartItems);
    }
  
    const removeFromCart = (itemId) => {
        setCartItems((prev)=> ({...prev, [itemId]:prev[itemId]-1}))
    }

    const getTotalCartAmount = () => {
        let totalAmount =0
        for(const item in cartItems){  
            if(cartItems[item]> 0){
                let itemInfo = all_product.find((product)=> product.id=== Number(item))
                totalAmount += itemInfo.new_price * cartItems[item]
            }
        }
         return totalAmount
    }

    const getTotalCartItems = () => {
        let totalItem = 0;
        for(const item in cartItems){
            if(cartItems[item]>0){
                totalItem += cartItems[item]
            }
        }
        return totalItem
    }



    const contextValue = { getTotalCartItems, getTotalCartAmount, all_product, cartItems, addToCart, removeFromCart};

    return (
        <ShopContext.Provider value={contextValue}>     
            {props.children}
        </ShopContext.Provider>

    )
}

export default ShopContextProvider;      
import { createContext, useEffect, useState, } from "react";
import {products} from '../assets/assets'
import {toast} from 'react-toastify'
import { useNavigate } from "react-router-dom";



export const ShopContext=createContext();


const ShopContextProvider=(props)=>{

    const currency='$';
    const delivery_fee=10;
     
     const [search,setSearch] = useState('')
     const [showSearch,setShowSearch] = useState(false);

     const [cartItems, setCartItems] = useState({})
     const navigate = useNavigate()
    


    //  add to cart function
     const addToCart=(itemId,size)=>{

        if(!size){
           toast.error('select product size')
           return
        }
      let cartData=structuredClone(cartItems)


      //if cartdata have any property(product) available with itemsId
      if(cartData[itemId]){
        if(cartData[itemId][size]){
           cartData[itemId][size]+=1
        }
        else{
            cartData[itemId][size]=1
        }
      }
      else{
        cartData[itemId]={}
        cartData[itemId][size]=1
      }
      setCartItems(cartData)
     }


     //get counting of cart products fxn

     const getCartCount=()=>{
        let totalCount=0
        for(const items in cartItems){
            for(const item in cartItems[items]){
                try {
                    if(cartItems[items][item]>0){
                        totalCount+=cartItems[items][item]
                    }
                    
                } catch (error) {
                    
                }
            }
        }
        return totalCount
     }



 


     //getcart Amount

     const getCartAmount = () => {
        let totalAmount = 0;
        for (const items in cartItems) {
            let itemInfo = products.find((product) => product._id === items);
            for (const item in cartItems[items]) {
                try {
                    if (cartItems[items][item] > 0) {
                        totalAmount += itemInfo.price * cartItems[items][item];
                    }
                } catch (error) {

                }
            }
        }
        return totalAmount;
    }



        //for updating and deleting fxn
     const updateQuantity=(itemId,size,quantity)=>{
let cartData=structuredClone(cartItems)
cartData[itemId][size]=quantity
setCartItems(cartData)
     }
     
     // for getting cart products for cart fxn
     useEffect(()=>{
//console.log(cartItems)
     },[cartItems])


    const value={
        products,currency,delivery_fee,search,setSearch,showSearch, setShowSearch,cartItems,setCartItems,addToCart,getCartCount,updateQuantity,getCartAmount,navigate
    }
    return(
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider
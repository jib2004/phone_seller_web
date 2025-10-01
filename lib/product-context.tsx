"use client"

import type React from "react"
import { createContext, useContext, useReducer, type ReactNode } from "react"
import { phones as initialPhones, type Phone } from "./dummy-data"

interface ProductState {
  products: Phone[]
  isLoading: boolean
}

type ProductAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "ADD_PRODUCT"; payload: Phone }
  | { type: "UPDATE_PRODUCT"; payload: Phone }
  | { type: "DELETE_PRODUCT"; payload: string }
  | { type: "SET_PRODUCTS"; payload: Phone[] }

const ProductContext = createContext<{
  state: ProductState
  dispatch: React.Dispatch<ProductAction>
  addProduct: (product: Omit<Phone, "id">) => void
  updateProduct: (product: Phone) => void
  deleteProduct: (id: string) => void
  getProduct: (id: string) => Phone | undefined
} | null>(null)

function productReducer(state: ProductState, action: ProductAction): ProductState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }

    case "ADD_PRODUCT":
      return {
        ...state,
        products: [...state.products, action.payload],
      }

    case "UPDATE_PRODUCT":
      return {
        ...state,
        products: state.products.map((product) => (product.id === action.payload.id ? action.payload : product)),
      }

    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((product) => product.id !== action.payload),
      }

    case "SET_PRODUCTS":
      return {
        ...state,
        products: action.payload,
      }

    default:
      return state
  }
}

export function ProductProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(productReducer, {
    products: initialPhones,
    isLoading: false,
  })

  const addProduct = (productData: Omit<Phone, "id">) => {
    const newProduct: Phone = {
      ...productData,
      id: `phone-${Date.now()}`,
    }
    dispatch({ type: "ADD_PRODUCT", payload: newProduct })
  }

  const updateProduct = (product: Phone) => {
    dispatch({ type: "UPDATE_PRODUCT", payload: product })
  }

  const deleteProduct = (id: string) => {
    dispatch({ type: "DELETE_PRODUCT", payload: id })
  }

  const getProduct = (id: string) => {
    return state.products.find((product) => product.id === id)
  }

  return (
    <ProductContext.Provider
      value={{
        state,
        dispatch,
        addProduct,
        updateProduct,
        deleteProduct,
        getProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  )
}

export function useProducts() {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider")
  }
  return context
}

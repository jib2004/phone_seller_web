"use client"

import type React from "react"
import { createContext, useContext, useReducer, type ReactNode } from "react"
import { dummyOrders, type Order } from "./admin-data"

interface OrderState {
  orders: Order[]
  isLoading: boolean
}

type OrderAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "UPDATE_ORDER_STATUS"; payload: { id: string; status: Order["status"] } }
  | { type: "ADD_ORDER"; payload: Order }
  | { type: "SET_ORDERS"; payload: Order[] }

const OrderContext = createContext<{
  state: OrderState
  dispatch: React.Dispatch<OrderAction>
  updateOrderStatus: (id: string, status: Order["status"]) => void
  addOrder: (order: Order) => void
  getOrder: (id: string) => Order | undefined
  getOrdersByStatus: (status: Order["status"]) => Order[]
} | null>(null)

function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }

    case "UPDATE_ORDER_STATUS":
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload.id
            ? { ...order, status: action.payload.status, updatedAt: new Date().toISOString().split("T")[0] }
            : order,
        ),
      }

    case "ADD_ORDER":
      return {
        ...state,
        orders: [action.payload, ...state.orders],
      }

    case "SET_ORDERS":
      return {
        ...state,
        orders: action.payload,
      }

    default:
      return state
  }
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(orderReducer, {
    orders: dummyOrders,
    isLoading: false,
  })

  const updateOrderStatus = (id: string, status: Order["status"]) => {
    dispatch({ type: "UPDATE_ORDER_STATUS", payload: { id, status } })
  }

  const addOrder = (order: Order) => {
    dispatch({ type: "ADD_ORDER", payload: order })
  }

  const getOrder = (id: string) => {
    return state.orders.find((order) => order.id === id)
  }

  const getOrdersByStatus = (status: Order["status"]) => {
    return state.orders.filter((order) => order.status === status)
  }

  return (
    <OrderContext.Provider
      value={{
        state,
        dispatch,
        updateOrderStatus,
        addOrder,
        getOrder,
        getOrdersByStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrderContext)
  if (!context) {
    throw new Error("useOrders must be used within an OrderProvider")
  }
  return context
}

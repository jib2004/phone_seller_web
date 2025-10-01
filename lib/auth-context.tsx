"use client"

import type React from "react"

import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: string
  role: "user" | "admin"
}

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

type AuthAction =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS"; payload: User }
  | { type: "LOGIN_ERROR" }
  | { type: "LOGOUT" }
  | { type: "SIGNUP_SUCCESS"; payload: User }
  | { type: "UPDATE_PROFILE"; payload: Partial<User> }

const AuthContext = createContext<{
  state: AuthState
  dispatch: React.Dispatch<AuthAction>
  login: (email: string, password: string) => Promise<boolean>
  signup: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<User>) => void
} | null>(null)

// Dummy users for authentication
const dummyUsers: Array<User & { password: string }> = [
  {
    id: "1",
    email: "john@example.com",
    password: "password123",
    name: "John Doe",
    avatar: "/placeholder.svg?height=40&width=40",
    createdAt: "2024-01-15",
    role: "user",
  },
  {
    id: "2",
    email: "jane@example.com",
    password: "password123",
    name: "Jane Smith",
    createdAt: "2024-02-20",
    role: "user",
  },
  {
    id: "admin",
    email: "admin@phonestore.com",
    password: "admin123",
    name: "Admin User",
    avatar: "/placeholder.svg?height=40&width=40",
    createdAt: "2024-01-01",
    role: "admin",
  },
]

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN_START":
      return { ...state, isLoading: true }

    case "LOGIN_SUCCESS":
    case "SIGNUP_SUCCESS":
      return {
        user: action.payload,
        isLoading: false,
        isAuthenticated: true,
      }

    case "LOGIN_ERROR":
      return {
        user: null,
        isLoading: false,
        isAuthenticated: false,
      }

    case "LOGOUT":
      return {
        user: null,
        isLoading: false,
        isAuthenticated: false,
      }

    case "UPDATE_PROFILE":
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      }

    default:
      return state
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isLoading: false,
    isAuthenticated: false,
  })

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("phonestore_user")
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser)
        dispatch({ type: "LOGIN_SUCCESS", payload: user })
      } catch (error) {
        localStorage.removeItem("phonestore_user")
      }
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: "LOGIN_START" })

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = dummyUsers.find((u) => u.email === email && u.password === password)

    if (user) {
      const { password: _, ...userWithoutPassword } = user
      dispatch({ type: "LOGIN_SUCCESS", payload: userWithoutPassword })
      localStorage.setItem("phonestore_user", JSON.stringify(userWithoutPassword))
      return true
    } else {
      dispatch({ type: "LOGIN_ERROR" })
      return false
    }
  }

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    dispatch({ type: "LOGIN_START" })

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check if user already exists
    const existingUser = dummyUsers.find((u) => u.email === email)
    if (existingUser) {
      dispatch({ type: "LOGIN_ERROR" })
      return false
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      createdAt: new Date().toISOString().split("T")[0],
      role: "user",
    }

    // Add to dummy users (in real app, this would be an API call)
    dummyUsers.push({ ...newUser, password })

    dispatch({ type: "SIGNUP_SUCCESS", payload: newUser })
    localStorage.setItem("phonestore_user", JSON.stringify(newUser))
    return true
  }

  const logout = () => {
    dispatch({ type: "LOGOUT" })
    localStorage.removeItem("phonestore_user")
  }

  const updateProfile = (data: Partial<User>) => {
    dispatch({ type: "UPDATE_PROFILE", payload: data })
    if (state.user) {
      const updatedUser = { ...state.user, ...data }
      localStorage.setItem("phonestore_user", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider value={{ state, dispatch, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export function useAdmin() {
  const { state } = useAuth()
  return {
    isAdmin: state.user?.role === "admin",
    user: state.user,
    isAuthenticated: state.isAuthenticated,
  }
}

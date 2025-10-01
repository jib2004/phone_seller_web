export interface Phone {
  id: string
  name: string
  brand: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  description: string
  specs: {
    display: string
    processor: string
    memory: string
    storage: string
    camera: string
    battery: string
    os: string
  }
  colors: string[]
  inStock: boolean
  rating: number
  reviews: number
}

export const phones: Phone[] = [
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    brand: "Apple",
    price: 999,
    originalPrice: 1099,
    image: "/iphone-15-pro-in-titanium-finish.jpg",
    images: ["/iphone-15-pro-front-view-titanium.jpg", "/iphone-15-pro-back-view-titanium.jpg", "/iphone-15-pro-side-view-titanium.jpg"],
    description: "The most advanced iPhone yet with titanium design, A17 Pro chip, and pro camera system.",
    specs: {
      display: "6.1-inch Super Retina XDR",
      processor: "A17 Pro chip",
      memory: "8GB RAM",
      storage: "128GB",
      camera: "48MP Main + 12MP Ultra Wide + 12MP Telephoto",
      battery: "Up to 23 hours video playback",
      os: "iOS 17",
    },
    colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
    inStock: true,
    rating: 4.8,
    reviews: 1247,
  },
  {
    id: "samsung-galaxy-s24",
    name: "Galaxy S24 Ultra",
    brand: "Samsung",
    price: 1199,
    image: "/samsung-galaxy-s24-ultra-in-titanium-gray.jpg",
    images: ["/samsung-galaxy-s24-ultra-front-view.jpg", "/samsung-galaxy-s24-ultra-back-view-with-s-pen.jpg", "/samsung-galaxy-s24-ultra-side.png"],
    description: "Ultimate productivity powerhouse with S Pen, 200MP camera, and AI features.",
    specs: {
      display: "6.8-inch Dynamic AMOLED 2X",
      processor: "Snapdragon 8 Gen 3",
      memory: "12GB RAM",
      storage: "256GB",
      camera: "200MP Main + 50MP Periscope + 12MP Ultra Wide + 10MP Telephoto",
      battery: "5000mAh with 45W fast charging",
      os: "Android 14 with One UI 6.1",
    },
    colors: ["Titanium Gray", "Titanium Black", "Titanium Violet", "Titanium Yellow"],
    inStock: true,
    rating: 4.7,
    reviews: 892,
  },
  {
    id: "google-pixel-8-pro",
    name: "Pixel 8 Pro",
    brand: "Google",
    price: 899,
    originalPrice: 999,
    image: "/google-pixel-8-pro-in-obsidian-black.jpg",
    images: ["/google-pixel-8-pro-front-view.jpg", "/google-pixel-8-pro-back-camera-bar.jpg", "/google-pixel-8-pro-side-view.jpg"],
    description: "AI-powered photography and pure Android experience with Google's latest innovations.",
    specs: {
      display: "6.7-inch LTPO OLED",
      processor: "Google Tensor G3",
      memory: "12GB RAM",
      storage: "128GB",
      camera: "50MP Main + 48MP Ultra Wide + 48MP Telephoto",
      battery: "5050mAh with 30W fast charging",
      os: "Android 14",
    },
    colors: ["Obsidian", "Porcelain", "Bay"],
    inStock: true,
    rating: 4.6,
    reviews: 634,
  },
  {
    id: "oneplus-12",
    name: "OnePlus 12",
    brand: "OnePlus",
    price: 799,
    image: "/oneplus-12-in-silky-black.jpg",
    images: ["/oneplus-12-front-view.jpg", "/oneplus-12-back-view-with-hasselblad-camera.jpg", "/oneplus-12-side-view.jpg"],
    description: "Flagship performance with Hasselblad camera system and ultra-fast charging.",
    specs: {
      display: "6.82-inch LTPO AMOLED",
      processor: "Snapdragon 8 Gen 3",
      memory: "12GB RAM",
      storage: "256GB",
      camera: "50MP Main + 64MP Periscope + 48MP Ultra Wide",
      battery: "5400mAh with 100W SuperVOOC",
      os: "OxygenOS 14 based on Android 14",
    },
    colors: ["Silky Black", "Flowy Emerald", "Pale Green"],
    inStock: true,
    rating: 4.5,
    reviews: 423,
  },
  {
    id: "xiaomi-14-ultra",
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    price: 1099,
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    description: "Photography flagship with Leica optics and premium build quality.",
    specs: {
      display: "6.73-inch LTPO AMOLED",
      processor: "Snapdragon 8 Gen 3",
      memory: "16GB RAM",
      storage: "512GB",
      camera: "50MP Main + 50MP Ultra Wide + 50MP Periscope + 50MP Telephoto",
      battery: "5300mAh with 90W fast charging",
      os: "HyperOS based on Android 14",
    },
    colors: ["Black", "White"],
    inStock: false,
    rating: 4.4,
    reviews: 287,
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    brand: "Apple",
    price: 799,
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    description: "The essential iPhone with Dynamic Island, advanced camera system, and USB-C.",
    specs: {
      display: "6.1-inch Super Retina XDR",
      processor: "A16 Bionic chip",
      memory: "6GB RAM",
      storage: "128GB",
      camera: "48MP Main + 12MP Ultra Wide",
      battery: "Up to 20 hours video playback",
      os: "iOS 17",
    },
    colors: ["Pink", "Yellow", "Green", "Blue", "Black"],
    inStock: true,
    rating: 4.7,
    reviews: 2156,
  },
]

export const brands = ["Apple", "Samsung", "Google", "OnePlus", "Xiaomi"]
export const priceRanges = [
  { label: "Under $500", min: 0, max: 500 },
  { label: "$500 - $800", min: 500, max: 800 },
  { label: "$800 - $1000", min: 800, max: 1000 },
  { label: "Over $1000", min: 1000, max: Number.POSITIVE_INFINITY },
]

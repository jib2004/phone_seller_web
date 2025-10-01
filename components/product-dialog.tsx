"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useProducts } from "@/lib/product-context"
import { brands } from "@/lib/dummy-data"
import type { Phone } from "@/lib/dummy-data"
import axios from "axios"
import { Product } from "@/types/index.types"

interface ProductDialogProps {
  isOpen: boolean
  onClose: () => void
  product?: Product | null
}

export function ProductDialog({ isOpen, onClose, product }: ProductDialogProps) {
  const adminId = localStorage.getItem("admin_id") || "null";

  const { addProduct, updateProduct } = useProducts()
  const [formData, setFormData] = useState({
      name: "",
  brand: "",
  price: "",               // will convert to number on submit
  originalPrice: "",       // will convert to number on submit
  imageUrl: "",            // ✅ matches model
  description: "",
  display: "",
  processor: "",
  memory: "",
  storage: "",
  camera: "",
  battery: "",
  operatingSystem: "",     // ✅ was `os`
  colors: "",              // comma-separated, split before saving
  instock: true,           // ✅ was `inStock` 
  })

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        brand: product.brand,
        price: product.price?.toString() || "", // nullable
        originalPrice: product.originalPrice.toString(),
        imageUrl: product.imageUrl, // ✅ corrected from image
        description: product.description,
        display: product.display || "",
        processor: product.processor || "",
        memory: product.memory,
        storage: product.storage,
        camera: product.camera || "",
        battery: product.battery,
        operatingSystem: product.operatingSystem || "", // ✅ corrected from os
        colors: product.color.join(", "), // ✅ corrected from colors
        instock: product.instock, // ✅ corrected from inStock
      })
    } else {
      setFormData({
        name: "",
        brand: "",
        price: "",
        originalPrice: "",
        imageUrl: "",
        description: "",
        display: "",
        processor: "",
        memory: "",
        storage: "",
        camera: "",
        battery: "",
        operatingSystem: "",
        colors: "",
        instock: true,
      })
    }
  }, [product])

  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault()

    // const phoneData = {
    //   name: formData.name,
    //   brand: formData.brand,
    //   price: Number.parseFloat(formData.price),
    //   originalPrice: formData.originalPrice ? Number.parseFloat(formData.originalPrice) : undefined,
    //   image: formData.imageUrl || "/placeholder.svg?height=400&width=400",
    //   // images: [formData.image || "/placeholder.svg?height=600&width=600"],
    //   description: formData.description,
    //   specs: {
    //     display: formData.display,
    //     processor: formData.processor,
    //     memory: formData.memory,
    //     storage: formData.storage,
    //     camera: formData.camera,
    //     battery: formData.battery,
    //     os: formData.operatingSystem,
    //   },
    //   colors: formData.colors.split(",").map((color) => color.trim()),
    //   inStock: formData.instock,
    //   // rating: Number.parseFloat(formData.rating),
    //   // reviews: Number.parseInt(formData.reviews),
    // }

    try {
       if (product) {
      console.log('edit')
    } else {
      
      await axios.post(`/api/products/${adminId}`,{
          name: formData.name,
          brand: formData.brand,
          price: parseFloat(formData.price) || null, // since it's nullable
          originalPrice: parseFloat(formData.originalPrice),
          imageUrl: formData.imageUrl, // ✅ corrected from "image"
          description: formData.description,
          display: formData.display || null,
          processor: formData.processor || null,
          memory: formData.memory,
          storage: formData.storage,
          camera: formData.camera || null,
          battery: formData.battery,
          operatingSystem: formData.operatingSystem || null,
          color: formData.colors.split(","), // convert CSV string → string[]
          instock: formData.instock ?? true, // default true
          
      })

    }
    } catch (error) {
      console.log(error)
    }

   

    onClose()
  }
  console.log(formData)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Product" : "Add New Product"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="brand">Brand</Label>
              <Select value={formData.brand} onValueChange={(value) => setFormData({ ...formData, brand: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select brand" />
                </SelectTrigger>
                <SelectContent>
                  {brands.map((brand) => (
                    <SelectItem key={brand} value={brand}>
                      {brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="originalPrice">Original Price ($)</Label>
              <Input
                id="originalPrice"
                type="number"
                step="0.01"
                value={formData.originalPrice}
                onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="image">Image URL</Label>
            <Input
              id="image"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              placeholder="/placeholder.svg?height=400&width=400"
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="display">Display</Label>
              <Input
                id="display"
                value={formData.display}
                onChange={(e) => setFormData({ ...formData, display: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="processor">Processor</Label>
              <Input
                id="processor"
                value={formData.processor}
                onChange={(e) => setFormData({ ...formData, processor: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="memory">Memory</Label>
              <Input
                id="memory"
                value={formData.memory}
                onChange={(e) => setFormData({ ...formData, memory: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="storage">Storage</Label>
              <Input
                id="storage"
                value={formData.storage}
                onChange={(e) => setFormData({ ...formData, storage: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="camera">Camera</Label>
            <Input
              id="camera"
              value={formData.camera}
              onChange={(e) => setFormData({ ...formData, camera: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="battery">Battery</Label>
              <Input
                id="battery"
                value={formData.battery}
                onChange={(e) => setFormData({ ...formData, battery: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="os">Operating System</Label>
              <Input
                id="os"
                value={formData.operatingSystem}
                onChange={(e) => setFormData({ ...formData, operatingSystem: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="colors">Colors (comma-separated)</Label>
            <Input
              id="colors"
              value={formData.colors}
              onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
              placeholder="Black, White, Blue"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            
            <div className="flex items-center space-x-2 pt-6">
              <Switch
                id="inStock"
                checked={formData.instock}
                onCheckedChange={(checked) => setFormData({ ...formData, instock: checked })}
              />
              <Label htmlFor="inStock">In Stock</Label>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{product ? "Update Product" : "Add Product"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

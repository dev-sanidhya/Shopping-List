"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Edit3, Plus, ShoppingCart, Receipt, Package } from "lucide-react"
import { cn } from "@/lib/utils"

interface GroceryItem {
  id: string
  name: string
  quantity: number
  price: number
  category?: string
  purchased: boolean
}

export function GroceryDashboard() {
  const [items, setItems] = useState<GroceryItem[]>([
    { id: "1", name: "Organic Bananas", quantity: 6, price: 2.99, category: "Fruits", purchased: false },
    { id: "2", name: "Whole Milk", quantity: 1, price: 3.49, category: "Dairy", purchased: false },
    { id: "3", name: "Sourdough Bread", quantity: 1, price: 4.99, category: "Bakery", purchased: true },
  ])

  const [newItem, setNewItem] = useState({ name: "", quantity: 1, price: 0 })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingItem, setEditingItem] = useState({ name: "", quantity: 1, price: 0 })

  const addItem = () => {
    if (newItem.name.trim()) {
      const item: GroceryItem = {
        id: Date.now().toString(),
        name: newItem.name.trim(),
        quantity: newItem.quantity,
        price: newItem.price,
        purchased: false,
      }
      setItems([...items, item])
      setNewItem({ name: "", quantity: 1, price: 0 })
    }
  }

  const deleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const startEdit = (item: GroceryItem) => {
    setEditingId(item.id)
    setEditingItem({ name: item.name, quantity: item.quantity, price: item.price })
  }

  const saveEdit = () => {
    if (editingId && editingItem.name.trim()) {
      setItems(
        items.map((item) =>
          item.id === editingId
            ? { ...item, name: editingItem.name.trim(), quantity: editingItem.quantity, price: editingItem.price }
            : item,
        ),
      )
      setEditingId(null)
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditingItem({ name: "", quantity: 1, price: 0 })
  }

  const togglePurchased = (id: string) => {
    setItems(items.map((item) => (item.id === id ? { ...item, purchased: !item.purchased } : item)))
  }

  const totalCost = items.reduce((sum, item) => sum + item.quantity * item.price, 0)
  const unpurchasedCost = items
    .filter((item) => !item.purchased)
    .reduce((sum, item) => sum + item.quantity * item.price, 0)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const unpurchasedItems = items.filter((item) => !item.purchased).reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <ShoppingCart className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-balance">Grocery Shopping List</h1>
        </div>
        <p className="text-muted-foreground text-lg">{"Organize your shopping and track your budget"}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Package className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{totalItems}</p>
                <p className="text-sm text-muted-foreground">Total Items</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <ShoppingCart className="h-8 w-8 text-accent" />
              <div>
                <p className="text-2xl font-bold">{unpurchasedItems}</p>
                <p className="text-sm text-muted-foreground">Items to Buy</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Receipt className="h-8 w-8 text-secondary" />
              <div>
                <p className="text-2xl font-bold">${unpurchasedCost.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Remaining Cost</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add New Item */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Item
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <Input
                placeholder="Item name (e.g., Organic Apples)"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                onKeyPress={(e) => e.key === "Enter" && addItem()}
              />
            </div>
            <div>
              <Input
                type="number"
                placeholder="Qty"
                min="1"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: Number.parseInt(e.target.value) || 1 })}
              />
            </div>
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Price ($)"
                step="0.01"
                min="0"
                value={newItem.price}
                onChange={(e) => setNewItem({ ...newItem, price: Number.parseFloat(e.target.value) || 0 })}
              />
              <Button onClick={addItem} className="shrink-0">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Items List */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Shopping Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {items.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No items in your list yet. Add some groceries above!</p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-lg border transition-all",
                    item.purchased ? "bg-muted/50 opacity-75" : "bg-card hover:shadow-md",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={item.purchased}
                    onChange={() => togglePurchased(item.id)}
                    className="h-5 w-5 rounded border-2 border-primary text-primary focus:ring-primary"
                  />

                  {editingId === item.id ? (
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
                      <Input
                        value={editingItem.name}
                        onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                        onKeyPress={(e) => e.key === "Enter" && saveEdit()}
                      />
                      <Input
                        type="number"
                        min="1"
                        value={editingItem.quantity}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, quantity: Number.parseInt(e.target.value) || 1 })
                        }
                      />
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        value={editingItem.price}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, price: Number.parseFloat(e.target.value) || 0 })
                        }
                      />
                    </div>
                  ) : (
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className={cn("font-medium", item.purchased && "line-through text-muted-foreground")}>
                          {item.name}
                        </h3>
                        {item.category && (
                          <Badge variant="secondary" className="text-xs">
                            {item.category}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Qty: {item.quantity}</span>
                        <span>${item.price.toFixed(2)} each</span>
                        <span className="font-medium text-foreground">
                          Total: ${(item.quantity * item.price).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    {editingId === item.id ? (
                      <>
                        <Button size="sm" onClick={saveEdit}>
                          Save
                        </Button>
                        <Button size="sm" variant="outline" onClick={cancelEdit}>
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button size="sm" variant="outline" onClick={() => startEdit(item)}>
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => deleteItem(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Total Cost Summary */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Shopping Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-3xl font-bold text-primary">${unpurchasedCost.toFixed(2)}</p>
                <p className="text-muted-foreground">Remaining to Purchase</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-secondary">${totalCost.toFixed(2)}</p>
                <p className="text-muted-foreground">Total List Value</p>
              </div>
            </div>
            {items.length > 0 && (
              <div className="mt-4 text-sm text-muted-foreground">
                <p>
                  {items.filter((item) => item.purchased).length} of {items.length} items purchased
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

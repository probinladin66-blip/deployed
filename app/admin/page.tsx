"use client"

import { useState, useEffect } from "react"
import { Plus, Pencil, Trash2, Eye, EyeOff, Mail } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartProvider } from "@/lib/cart-context"
import { createClient } from "@/lib/supabase/client"
import type { Ram } from "@/lib/types"

export default function AdminPage() {
  const [rams, setRams] = useState<Ram[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingRam, setEditingRam] = useState<Ram | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const supabase = createClient()

  async function fetchRams() {
    setIsLoading(true)
    const { data, error } = await supabase
      .from("rams")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching rams:", error)
    } else {
      setRams(data || [])
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchRams()
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const imageFile = formData.get("image") as File

    let imageUrl = editingRam?.image_url || null

    // Upload image if provided
    if (imageFile && imageFile.size > 0) {
      const uploadFormData = new FormData()
      uploadFormData.append("file", imageFile)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: uploadFormData,
      })

      if (response.ok) {
        const { url } = await response.json()
        imageUrl = url
      }
    }

    const ramData = {
      name: formData.get("name") as string,
      breed: formData.get("breed") as string,
      age_months: parseInt(formData.get("age_months") as string),
      weight_kg: parseFloat(formData.get("weight_kg") as string),
      price: parseFloat(formData.get("price") as string),
      description: formData.get("description") as string || null,
      health_status: formData.get("health_status") as string || "Healthy",
      is_available: true,
      image_url: imageUrl,
    }

    if (editingRam) {
      const { error } = await supabase
        .from("rams")
        .update(ramData)
        .eq("id", editingRam.id)

      if (error) {
        console.error("Error updating ram:", error)
      }
    } else {
      const { error } = await supabase
        .from("rams")
        .insert(ramData)

      if (error) {
        console.error("Error creating ram:", error)
      }
    }

    setIsSubmitting(false)
    setIsDialogOpen(false)
    setEditingRam(null)
    fetchRams()
  }

  async function toggleAvailability(ram: Ram) {
    const { error } = await supabase
      .from("rams")
      .update({ is_available: !ram.is_available })
      .eq("id", ram.id)

    if (error) {
      console.error("Error toggling availability:", error)
    } else {
      fetchRams()
    }
  }

  async function deleteRam(id: string) {
    if (!confirm("Are you sure you want to delete this ram?")) return

    const { error } = await supabase
      .from("rams")
      .delete()
      .eq("id", id)

    if (error) {
      console.error("Error deleting ram:", error)
    } else {
      fetchRams()
    }
  }

  function openEditDialog(ram: Ram) {
    setEditingRam(ram)
    setIsDialogOpen(true)
  }

  function openCreateDialog() {
    setEditingRam(null)
    setIsDialogOpen(true)
  }

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="py-8 bg-secondary">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="font-serif text-3xl font-bold text-foreground">
                    Admin Dashboard
                  </h1>
                  <p className="text-muted-foreground">
                    Manage your ram listings
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href="/admin/messages">
                    <Button variant="outline" className="gap-2">
                      <Mail className="h-4 w-4" />
                      Messages
                    </Button>
                  </Link>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button onClick={openCreateDialog} className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Ram
                      </Button>
                    </DialogTrigger>
                  <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>
                        {editingRam ? "Edit Ram" : "Add New Ram"}
                      </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Name *</label>
                        <Input
                          name="name"
                          required
                          defaultValue={editingRam?.name || ""}
                          placeholder="e.g., Sultan"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Breed *</label>
                        <Input
                          name="breed"
                          required
                          defaultValue={editingRam?.breed || ""}
                          placeholder="e.g., Balami, Yankasa, Uda"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Age (months) *</label>
                          <Input
                            name="age_months"
                            type="number"
                            required
                            min="1"
                            defaultValue={editingRam?.age_months || ""}
                            placeholder="12"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Weight (kg) *</label>
                          <Input
                            name="weight_kg"
                            type="number"
                            step="0.1"
                            required
                            min="1"
                            defaultValue={editingRam?.weight_kg || ""}
                            placeholder="45.5"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Price (₦) *</label>
                        <Input
                          name="price"
                          type="number"
                          required
                          min="0"
                          defaultValue={editingRam?.price || ""}
                          placeholder="150000"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Health Status</label>
                        <Input
                          name="health_status"
                          defaultValue={editingRam?.health_status || "Healthy"}
                          placeholder="Healthy"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Description</label>
                        <Textarea
                          name="description"
                          rows={3}
                          defaultValue={editingRam?.description || ""}
                          placeholder="Add details about this ram..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Image {editingRam?.image_url ? "(Leave empty to keep current)" : ""}
                        </label>
                        {editingRam?.image_url && (
                          <img
                            src={editingRam.image_url}
                            alt="Current"
                            className="h-20 w-20 object-cover rounded mb-2"
                          />
                        )}
                        <Input
                          name="image"
                          type="file"
                          accept="image/*"
                        />
                      </div>
                      <div className="flex gap-2 pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          className="flex-1"
                          onClick={() => setIsDialogOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button type="submit" className="flex-1" disabled={isSubmitting}>
                          {isSubmitting ? "Saving..." : (editingRam ? "Update Ram" : "Add Ram")}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
                </div>
              </div>
            </div>
          </section>

          <section className="py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {isLoading ? (
                <div className="text-center py-12 text-muted-foreground">Loading...</div>
              ) : rams.length === 0 ? (
                <div className="text-center py-12 bg-muted rounded-lg">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    No Rams Yet
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Start by adding your first ram listing.
                  </p>
                  <Button onClick={openCreateDialog} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Your First Ram
                  </Button>
                </div>
              ) : (
                <div className="border border-border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Image</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Breed</TableHead>
                        <TableHead>Age/Weight</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {rams.map((ram) => (
                        <TableRow key={ram.id}>
                          <TableCell>
                            {ram.image_url ? (
                              <img
                                src={ram.image_url}
                                alt={ram.name}
                                className="h-12 w-12 rounded object-cover"
                              />
                            ) : (
                              <div className="h-12 w-12 rounded bg-muted flex items-center justify-center text-xs text-muted-foreground">
                                No img
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="font-medium">{ram.name}</TableCell>
                          <TableCell>{ram.breed}</TableCell>
                          <TableCell>
                            {ram.age_months}mo / {ram.weight_kg}kg
                          </TableCell>
                          <TableCell>₦{ram.price.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge variant={ram.is_available ? "default" : "secondary"}>
                              {ram.is_available ? "Available" : "Hidden"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => toggleAvailability(ram)}
                                title={ram.is_available ? "Hide listing" : "Show listing"}
                              >
                                {ram.is_available ? (
                                  <EyeOff className="h-4 w-4" />
                                ) : (
                                  <Eye className="h-4 w-4" />
                                )}
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => openEditDialog(ram)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => deleteRam(ram.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </CartProvider>
  )
}

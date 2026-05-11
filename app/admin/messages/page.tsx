"use client"

import { useState, useEffect } from "react"
import { Mail, MailOpen, Trash2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartProvider } from "@/lib/cart-context"
import { createClient } from "@/lib/supabase/client"
import type { ContactMessage } from "@/lib/types"

export default function MessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)
  const supabase = createClient()

  async function fetchMessages() {
    setIsLoading(true)
    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching messages:", error)
    } else {
      setMessages(data || [])
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchMessages()
  }, [])

  async function markAsRead(id: string) {
    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: true })
      .eq("id", id)

    if (!error) {
      fetchMessages()
    }
  }

  async function deleteMessage(id: string) {
    if (!confirm("Are you sure you want to delete this message?")) return

    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id)

    if (!error) {
      setSelectedMessage(null)
      fetchMessages()
    }
  }

  function selectMessage(message: ContactMessage) {
    setSelectedMessage(message)
    if (!message.is_read) {
      markAsRead(message.id)
    }
  }

  const unreadCount = messages.filter((m) => !m.is_read).length

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="py-8 bg-secondary">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-4 mb-4">
                <Link href="/admin">
                  <Button variant="ghost" size="icon">
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </Link>
                <div>
                  <h1 className="font-serif text-3xl font-bold text-foreground">
                    Messages
                  </h1>
                  <p className="text-muted-foreground">
                    {unreadCount > 0 ? `${unreadCount} unread message${unreadCount > 1 ? "s" : ""}` : "All messages read"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {isLoading ? (
                <div className="text-center py-12 text-muted-foreground">Loading...</div>
              ) : messages.length === 0 ? (
                <div className="text-center py-12 bg-muted rounded-lg">
                  <Mail className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    No Messages Yet
                  </h3>
                  <p className="text-muted-foreground">
                    When customers contact you, their messages will appear here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Message List */}
                  <div className="lg:col-span-1 border border-border rounded-lg overflow-hidden">
                    <div className="divide-y divide-border">
                      {messages.map((message) => (
                        <button
                          key={message.id}
                          onClick={() => selectMessage(message)}
                          className={`w-full text-left p-4 hover:bg-muted transition-colors ${
                            selectedMessage?.id === message.id ? "bg-muted" : ""
                          } ${!message.is_read ? "bg-primary/5" : ""}`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-1">
                              {message.is_read ? (
                                <MailOpen className="h-4 w-4 text-muted-foreground" />
                              ) : (
                                <Mail className="h-4 w-4 text-primary" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className={`font-medium truncate ${!message.is_read ? "text-foreground" : "text-muted-foreground"}`}>
                                  {message.name}
                                </span>
                                {!message.is_read && (
                                  <Badge variant="default" className="text-xs">New</Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground truncate">
                                {message.message}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {new Date(message.created_at).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message Detail */}
                  <div className="lg:col-span-2 border border-border rounded-lg p-6">
                    {selectedMessage ? (
                      <div>
                        <div className="flex items-start justify-between mb-6">
                          <div>
                            <h2 className="font-serif text-xl font-semibold text-foreground">
                              {selectedMessage.name}
                            </h2>
                            <p className="text-sm text-muted-foreground">
                              {selectedMessage.email}
                            </p>
                            {selectedMessage.phone && (
                              <p className="text-sm text-muted-foreground">
                                {selectedMessage.phone}
                              </p>
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteMessage(selectedMessage.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="text-sm text-muted-foreground mb-4">
                          {new Date(selectedMessage.created_at).toLocaleString()}
                        </div>
                        <div className="prose prose-sm max-w-none">
                          <p className="text-foreground whitespace-pre-wrap">
                            {selectedMessage.message}
                          </p>
                        </div>
                        <div className="mt-6 pt-6 border-t border-border">
                          <div className="flex gap-2">
                            <Button asChild variant="outline">
                              <a href={`mailto:${selectedMessage.email}`}>
                                Reply via Email
                              </a>
                            </Button>
                            {selectedMessage.phone && (
                              <Button asChild variant="outline">
                                <a href={`https://wa.me/${selectedMessage.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                                  WhatsApp
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12 text-muted-foreground">
                        Select a message to view details
                      </div>
                    )}
                  </div>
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

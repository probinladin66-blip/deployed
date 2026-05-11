import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RamCard } from "@/components/ram-card"
import { CartProvider } from "@/lib/cart-context"
import { createClient } from "@/lib/supabase/server"

export const revalidate = 60

export const metadata = {
  title: "Browse Rams | The Hoof and Horn Collective",
  description: "Browse our selection of premium organically fattened Eid rams. Quality livestock for your celebration.",
}

async function getRams() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("rams")
    .select("*")
    .eq("is_available", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching rams:", error)
    return []
  }
  return data || []
}

export default async function RamsPage() {
  const rams = await getRams()

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="py-12 bg-secondary">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
                Browse Our Rams
              </h1>
              <p className="text-muted-foreground">
                Select from our collection of premium, organically fattened Eid rams
              </p>
            </div>
          </section>

          <section className="py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              {rams.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {rams.map((ram) => (
                    <RamCard key={ram.id} ram={ram} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-muted rounded-lg">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    No Rams Available
                  </h3>
                  <p className="text-muted-foreground">
                    We&apos;re currently restocking. Please check back soon or contact us for updates.
                  </p>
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

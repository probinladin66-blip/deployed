import Link from "next/link"
import { ArrowRight, Shield, Heart, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RamCard } from "@/components/ram-card"
import { CartProvider } from "@/lib/cart-context"
import { createClient } from "@/lib/supabase/server"

export const revalidate = 60

async function getFeaturedRams() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from("rams")
    .select("*")
    .eq("is_available", true)
    .order("created_at", { ascending: false })
    .limit(4)

  if (error) {
    console.error("Error fetching rams:", error)
    return []
  }
  return data || []
}

export default async function HomePage() {
  const featuredRams = await getFeaturedRams()

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative bg-primary overflow-hidden">
            <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
              <div className="max-w-2xl">
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
                  Premium Eid Rams for Your Celebration
                </h1>
                <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed">
                  Organically fattened, healthy rams from The Hoof and Horn Collective. 
                  Quality livestock raised with care by a student veterinarian.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/rams">
                    <Button size="lg" variant="secondary" className="gap-2">
                      Browse Rams
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-16 bg-secondary">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center text-center p-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Leaf className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    Organically Fattened
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Our rams are raised on natural feed without harmful chemicals or additives.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Shield className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    Veterinary Supervised
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Every ram is checked and certified healthy by our student veterinarian owner.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-6">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Heart className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    Ethically Raised
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    We believe in humane treatment and proper care for all our animals.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Rams Section */}
          <section className="py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-foreground">
                    Featured Rams
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Browse our selection of premium Eid rams
                  </p>
                </div>
                <Link href="/rams">
                  <Button variant="outline" className="hidden sm:flex gap-2">
                    View All
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              {featuredRams.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {featuredRams.map((ram) => (
                    <RamCard key={ram.id} ram={ram} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-muted rounded-lg">
                  <p className="text-muted-foreground">
                    No rams available at the moment. Check back soon!
                  </p>
                </div>
              )}

              <div className="mt-8 text-center sm:hidden">
                <Link href="/rams">
                  <Button variant="outline" className="gap-2">
                    View All Rams
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section className="py-16 bg-muted">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                    About The Hoof and Horn Collective
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Founded by Jibrin Ibrahim Khaleel, a passionate student veterinarian, 
                    The Hoof and Horn Collective is dedicated to providing premium quality 
                    rams for Eid celebrations.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Every ram in our care is organically fattened, regularly health-checked, 
                    and raised with the utmost care. We believe that healthy, happy animals 
                    make for better quality livestock.
                  </p>
                  <Link href="/about">
                    <Button variant="outline" className="gap-2">
                      Learn More
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <div className="bg-card rounded-lg p-8 border border-border">
                  <blockquote className="text-lg italic text-foreground mb-4">
                    &quot;As a veterinary student, I understand the importance of animal health 
                    and welfare. Every ram I sell is one I would be proud to present 
                    for my own family&apos;s Eid celebration.&quot;
                  </blockquote>
                  <p className="font-semibold text-foreground">Jibrin Ibrahim Khaleel</p>
                  <p className="text-sm text-muted-foreground">Founder & Student Veterinarian</p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 bg-accent">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="font-serif text-3xl font-bold text-accent-foreground mb-4">
                Ready to Find Your Perfect Ram?
              </h2>
              <p className="text-accent-foreground/80 mb-8 max-w-2xl mx-auto">
                Browse our selection of premium Eid rams or contact us directly for 
                personalized recommendations.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/rams">
                  <Button size="lg" variant="secondary" className="gap-2">
                    Browse Rams
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="bg-transparent border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </CartProvider>
  )
}

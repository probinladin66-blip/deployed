import Link from "next/link"
import { ArrowRight, GraduationCap, Heart, Shield, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartProvider } from "@/lib/cart-context"

export const metadata = {
  title: "About Us | The Hoof and Horn Collective",
  description: "Learn about Jibrin Ibrahim Khaleel and The Hoof and Horn Collective. Premium Eid rams raised with veterinary expertise.",
}

export default function AboutPage() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="py-16 bg-secondary">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                About The Hoof and Horn Collective
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Where veterinary expertise meets passion for quality livestock
              </p>
            </div>
          </section>

          {/* Story Section */}
          <section className="py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                    <GraduationCap className="h-5 w-5" />
                    <span className="text-sm font-medium">Student Veterinarian</span>
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                    Meet Jibrin Ibrahim Khaleel
                  </h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      As a student veterinarian, I&apos;ve always been passionate about animal 
                      health and welfare. The Hoof and Horn Collective was born from my 
                      desire to provide families with the highest quality rams for their 
                      Eid celebrations.
                    </p>
                    <p>
                      My veterinary training gives me unique insight into what makes a 
                      healthy, quality ram. Every animal in my care receives regular 
                      health checks, proper nutrition, and humane treatment.
                    </p>
                    <p>
                      I believe that when you purchase a ram from us, you&apos;re not just 
                      buying livestock - you&apos;re getting peace of mind knowing that 
                      your animal has been raised with care and expertise.
                    </p>
                  </div>
                </div>
                <div className="bg-muted rounded-lg aspect-square flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="h-24 w-24 rounded-full bg-primary mx-auto mb-4 flex items-center justify-center">
                      <span className="font-serif text-4xl font-bold text-primary-foreground">JK</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">Jibrin Ibrahim Khaleel</h3>
                    <p className="text-muted-foreground">Founder & Student Veterinarian</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="py-16 bg-muted">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                  Our Values
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  What sets The Hoof and Horn Collective apart
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="bg-card rounded-lg p-6 border border-border">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Leaf className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    Organic Feeding
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Our rams are fattened on natural, organic feed without harmful additives or chemicals.
                  </p>
                </div>
                <div className="bg-card rounded-lg p-6 border border-border">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    Health Certified
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Every ram is thoroughly health-checked and certified before sale.
                  </p>
                </div>
                <div className="bg-card rounded-lg p-6 border border-border">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    Humane Care
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    We treat all our animals with compassion and respect throughout their lives.
                  </p>
                </div>
                <div className="bg-card rounded-lg p-6 border border-border">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    Expert Knowledge
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Backed by veterinary education and a deep understanding of animal health.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 bg-primary">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="font-serif text-3xl font-bold text-primary-foreground mb-4">
                Ready to Browse Our Rams?
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Find the perfect ram for your Eid celebration from our quality collection.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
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
          </section>
        </main>

        <Footer />
      </div>
    </CartProvider>
  )
}

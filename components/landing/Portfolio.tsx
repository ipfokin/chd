"use client"

import Image from "next/image"
import { useState } from "react"

const portfolioItems = [
  { id: 1, image: "/images/before-after-1.jpg", alt: "Before after armchair cleaning" },
  { id: 2, image: "/images/before-after-2.jpg", alt: "Before after carpet cleaning" },
  { id: 3, image: "/images/before-after-3.jpg", alt: "Before after car seat cleaning" },
  { id: 4, image: "/images/before-after-4.jpg", alt: "Before after sofa cleaning" }
]

export function Portfolio() {
  const [activeTab, setActiveTab] = useState<"before" | "after">("before")
  
  return (
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-4">
          Примеры работ
        </h2>
        
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab("before")}
            className={`px-4 py-2 rounded transition-colors ${
              activeTab === "before" 
                ? "bg-lime text-foreground" 
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            До и после
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {portfolioItems.map((item) => (
            <div key={item.id} className="relative aspect-square rounded-lg overflow-hidden group">
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.alt}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

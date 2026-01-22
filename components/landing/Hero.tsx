import Image from "next/image"

export function Hero() {
  return (
    <section className="relative min-h-[400px] md:min-h-[500px] flex items-center">
      <Image
        src="/images/hero-cleaning.jpg"
        alt="Cleaning supplies"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-12">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white uppercase leading-tight max-w-xl">
          Выездная химчистка
          <br />
          <span className="text-lime">в Москве и</span>
          <br />
          <span className="text-lime">Московской области</span>
        </h1>
        
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <p className="text-white text-lg">от частного специалиста</p>
          <div className="bg-lime px-4 py-2 rounded">
            <span className="text-foreground font-bold text-xl">от 200 ₽</span>
          </div>
        </div>
      </div>
    </section>
  )
}

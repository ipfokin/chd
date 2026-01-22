const stats = [
  { number: "400", suffix: "+", label: "Диванов и кресел" },
  { number: "260", suffix: "+", label: "Ковров" },
  { number: "360", suffix: "+", label: "Автомобилей" }
]

export function Statistics() {
  return (
    <section className="py-12 px-4 md:px-8 bg-lime">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl md:text-2xl font-bold text-center text-foreground uppercase mb-8">
          Я уже профессионально очистил
        </h2>
        
        <div className="grid grid-cols-3 gap-4 md:gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-6xl font-bold text-foreground">
                {stat.number}
                <span className="text-3xl md:text-5xl">{stat.suffix}</span>
              </div>
              <div className="text-sm md:text-base text-foreground/80 uppercase mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

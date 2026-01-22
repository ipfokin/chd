import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Shield, Zap, Settings, Clock, CreditCard } from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Гарантия качества работы",
    description: "Возвращаем чистоту и свежесть. Быстро, безопасно. Опыт работы более 15 лет."
  },
  {
    icon: Settings,
    title: "Практичный подход к работе",
    description: "Все работы производятся с применением безопасной химии и профессионального оборудования KARCHER и DELVIR."
  },
  {
    icon: Clock,
    title: "Гибкий график",
    description: "Выезд специалиста в удобное для вас время. Выезд по Москве бесплатно. Выезд по Подмосковью - по договорённости."
  },
  {
    icon: CreditCard,
    title: "Любые способы оплаты",
    description: "Оплата возможна как наличными, так и на карту. Действуют антикризисные цены."
  }
]

export function WhyChooseMe() {
  return (
    <section className="py-16 px-4 md:px-8 bg-muted">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Benefits */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
              Почему обращаются ко мне?
            </h2>
            
            <div className="space-y-6">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-12 h-12 bg-lime rounded-full flex items-center justify-center shrink-0">
                    <benefit.icon className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Column - Promo Card */}
          <div className="bg-lime rounded-xl p-6 lg:p-8">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">
              Вы цените чистоту и порядок в вещах?
            </h3>
            <p className="text-foreground font-medium mb-4">
              Мой опыт наведения чистоты более 6 лет.
            </p>
            <p className="text-sm text-foreground/80 mb-4">
              Воспользуйтесь услугами по химчистке мягкой мебели у вас дома. Диванов, кресел стульев, а так же ковров и ковровых покрытий. Быстро и аккуратно избавлю от грязи, пыли, засаленности и неприятных запахов.
            </p>
            <p className="text-sm text-foreground/80 mb-4">
              В своей работе я использую исключительно профессиональное оборудование и гипоаллергенные, эффективные моющие средства, безопасные для здоровья человека и домашних животных.
            </p>
            <p className="text-sm text-foreground/80 mb-6">
              Химчистка салона автомобиля позволит избавиться от пятен различного, нежелательного калача и возвратить быстро свежесть сиденьям вашего авто.
            </p>
            
            <div className="relative h-48 rounded-lg overflow-hidden mb-6">
              <Image
                src="/images/cleaner-woman.jpg"
                alt="Professional cleaner"
                fill
                className="object-cover"
              />
            </div>
            
            <Button className="bg-foreground text-white hover:bg-foreground/90 w-full">
              Связаться сейчас
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

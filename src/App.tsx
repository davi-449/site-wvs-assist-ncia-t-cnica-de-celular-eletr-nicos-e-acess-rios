import { motion } from "framer-motion"
import { 
  Smartphone, 
  Cpu, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  Star, 
  ChevronRight,
  Wrench,
  Battery,
  MonitorSmartphone,
  Headphones
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function App() {
  const WHATSAPP_LINK = "https://wa.me/5511972106653"

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tighter">WVS <span className="text-blue-500 text-sm font-medium">ASSISTÊNCIA</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#inicio" className="hover:text-white transition-colors">Início</a>
            <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
            <a href="#sobre" className="hover:text-white transition-colors">Sobre</a>
            <a href="#contato" className="hover:text-white transition-colors">Contato</a>
          </div>
          <Button variant="outline" className="border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800" asChild>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">Orçamento</a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative pt-32 pb-20 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2560" 
            alt="Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/20 via-zinc-950/60 to-zinc-950" />
          <div className="absolute inset-0 hero-glow opacity-50" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeIn}>
              <Badge variant="outline" className="mb-6 border-blue-500/30 text-blue-400 bg-blue-500/10 px-4 py-1">
                Especialistas em Ribeirão Pires
              </Badge>
            </motion.div>
            
            <motion.h1 
              variants={fadeIn}
              className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]"
            >
              Precisão e Engenharia no Reparo do seu <span className="text-blue-500">Dispositivo.</span>
            </motion.h1>
            
            <motion.p 
              variants={fadeIn}
              className="text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed max-w-2xl"
            >
              WVS Assistência Técnica. Especialistas em smartphones, eletrônicos e acessórios com padrão de qualidade premium e garantia de satisfação.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 items-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-full h-14 text-base font-semibold w-full sm:w-auto shadow-lg shadow-blue-600/20" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
                  Solicitar Orçamento Expresso
                  <ChevronRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-blue-500 text-blue-500" />
                  ))}
                </div>
                <span className="text-sm font-medium">5.0 (586 Avaliações no Google)</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-zinc-950 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Cpu className="w-8 h-8 text-blue-500" />}
              title="Diagnóstico Avançado"
              description="Utilizamos tecnologia de ponta para identificar o problema real do seu aparelho com precisão cirúrgica."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-blue-500" />}
              title="Peças Premium"
              description="Trabalhamos apenas com componentes de alta qualidade para garantir a durabilidade e performance original."
            />
            <FeatureCard 
              icon={<Clock className="w-8 h-8 text-blue-500" />}
              title="Agilidade no Reparo"
              description="Entendemos que você não pode parar. Oferecemos prazos otimizados sem comprometer a qualidade técnica."
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2560" alt="" className="w-full h-full object-cover" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-4">Serviços Especializados</h2>
            <p className="text-zinc-400">Soluções completas para toda a sua vida digital.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              icon={<Smartphone />}
              title="Troca de Telas"
              list={["Display Original", "Vidro Premium", "Calibração de Touch"]}
            />
            <ServiceCard 
              icon={<Battery />}
              title="Baterias"
              list={["Saúde da Bateria", "Células Premium", "Garantia Estendida"]}
            />
            <ServiceCard 
              icon={<MonitorSmartphone />}
              title="Reparo de Placas"
              list={["Micro Soldagem", "Recuperação de FaceID", "Reparo de Carga"]}
            />
            <ServiceCard 
              icon={<Headphones />}
              title="Acessórios"
              list={["Carregadores Turbo", "Cases Premium", "Películas de Vidro"]}
            />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section id="sobre" className="py-24 bg-zinc-900/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2560" 
                alt="WVS Assistência" 
                className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="flex-1">
              <Badge className="mb-4 bg-blue-600">Nossa Essência</Badge>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6">A assistência de confiança para quem não pode parar.</h2>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                Localizada no coração de Ribeirão Pires, a WVS Assistência Técnica nasceu com o propósito de elevar o padrão de manutenção de eletrônicos. Não fazemos apenas consertos; aplicamos engenharia e cuidado em cada dispositivo que passa por nossas mãos.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Mais de 500 clientes satisfeitos",
                  "Técnicos certificados e experientes",
                  "Ambiente profissional e seguro",
                  "Transparência total no orçamento"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="rounded-full px-8 bg-zinc-50 text-zinc-950 hover:bg-zinc-200" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">Conhecer Unidade</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="py-20 bg-zinc-950 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Wrench className="w-6 h-6 text-blue-500" />
                <span className="font-bold text-xl tracking-tighter uppercase">WVS Assistência</span>
              </div>
              <p className="text-zinc-500 max-w-sm mb-8">
                Sua referência em assistência técnica premium em Ribeirão Pires. Excelência, rapidez e peças de alta qualidade para seus dispositivos.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-blue-500 transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.607.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.063 1.365-.333 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.063-2.633-.333-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.607-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.332.06-2.242.271-3.04.581-1.026.399-1.9.932-2.77 1.802-.87.87-1.403 1.744-1.802 2.77-.31.798-.521 1.708-.581 3.04-.058 1.281-.072 1.689-.072 4.948s.014 3.667.072 4.947c.06 1.332.271 2.242.581 3.04.399 1.026.932 1.9 1.802 2.77.87.87 1.744 1.403 2.77 1.802.798.31 1.708.521 3.04.581 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.332-.06 2.242-.271 3.04-.581 1.026-.399 1.9-.932 2.77-1.802.87-.87 1.403-1.744 1.802-2.77.31-.798.521-1.708.581-3.04.058-1.281.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.06-1.332-.271-2.242-.581-3.04-.399-1.026-.932-1.9-1.802-2.77-.87-.87-1.744-1.403-2.77-1.802-.798-.31-1.708-.521-3.04-.581-1.28-.058-1.689-.072-4.948-.072zM12 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-6">Localização</h4>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                  <span>Av. Francisco Monteiro, 1854 - Vila Caicara, Ribeirão Pires - SP</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                  <span>(11) 97210-6653</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-6">Links Úteis</h4>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li><a href="#servicos" className="hover:text-blue-500 transition-colors">Nossos Serviços</a></li>
                <li><a href="#sobre" className="hover:text-blue-500 transition-colors">Sobre a WVS</a></li>
                <li><a href={WHATSAPP_LINK} className="hover:text-blue-500 transition-colors">Falar com Técnico</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-center text-zinc-600 text-sm">
            © {new Date().getFullYear()} WVS Assistência Técnica. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[100] bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.143c1.589.943 3.147 1.44 4.783 1.44 5.433 0 9.854-4.419 9.856-9.853.002-2.634-1.025-5.111-2.892-6.98-1.866-1.868-4.342-2.894-6.977-2.895-5.432 0-9.854 4.419-9.856 9.852 0 1.912.518 3.778 1.5 5.39l-1.011 3.693 3.78-1.001zM16.92 14.701c-.285-.143-1.688-.833-1.948-.928-.261-.095-.45-.143-.639.143-.19.286-.735.928-.9 1.12-.166.19-.332.214-.618.071-.285-.143-1.206-.445-2.296-1.417-.848-.756-1.42-1.689-1.586-1.975-.166-.286-.018-.441.125-.581.129-.126.285-.333.427-.5.143-.167.19-.286.285-.476.095-.19.047-.357-.024-.5-.071-.143-.639-1.539-.876-2.11-.23-.559-.464-.482-.639-.491-.166-.008-.356-.01-.546-.01-.19 0-.5.071-.76.357-.261.286-.998.976-.998 2.381s1.021 2.762 1.164 2.952c.143.19 2.011 3.071 4.871 4.308.681.295 1.212.471 1.625.602.684.218 1.307.187 1.8.114.549-.081 1.688-.69 1.925-1.357.237-.667.237-1.238.166-1.357-.07-.12-.26-.191-.546-.333z"/>
        </svg>
      </a>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-zinc-900/50 border-white/5 hover:border-blue-500/30 transition-all duration-300 group">
        <CardContent className="pt-8 pb-8">
          <div className="mb-6 p-3 rounded-2xl bg-zinc-800/50 w-fit group-hover:scale-110 transition-transform">
            {icon}
          </div>
          <h3 className="text-xl font-bold mb-3 tracking-tight">{title}</h3>
          <p className="text-zinc-500 leading-relaxed">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function ServiceCard({ icon, title, list }: { icon: React.ReactElement, title: string, list: string[] }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="bg-zinc-900 border-white/5 overflow-hidden group">
        <div className="h-2 w-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
        <CardContent className="pt-8">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
            {React.cloneElement(icon, { className: "w-6 h-6" })}
          </div>
          <h3 className="text-xl font-bold mb-4">{title}</h3>
          <ul className="space-y-2">
            {list.map((item, i) => (
              <li key={i} className="text-sm text-zinc-500 flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-zinc-700" />
                {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  )
}

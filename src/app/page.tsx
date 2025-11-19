import Link from "next/link";
import {
  Home as HomeIcon,
  Wrench,
  Dog,
  ArrowRight,
  Sparkles,
  HeartHandshake,
  LifeBuoy,
  Target,
  Eye,
  Heart,
  Star,
  Check,
  HeartPulse
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { categories, services } from "@/lib/mock-data";
import { AiBundleSuggester } from "@/components/ai-bundle-suggester";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ServiceCard } from "@/components/service-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Logo } from "@/components/logo";

const iconMap: { [key: string]: React.ElementType } = {
  domesticos: HomeIcon,
  tecnicos: Wrench,
  pets: Dog,
  bemestar: HeartPulse,
};

const plans = [
  {
    icon: HomeIcon,
    title: "Plano Doméstico",
    description: "Ideal para o dia a dia, com descontos em serviços para o lar.",
    price: "29,90",
    perks: [
        "10% de desconto em serviços domésticos",
        "Agendamento prioritário",
        "Suporte via chat"
    ]
  },
  {
    icon: HeartHandshake,
    title: "Plano Família",
    description:
      "Benefícios estendidos para toda a família, incluindo bem-estar.",
    price: "59,90",
    perks: [
        "Todos os benefícios do Plano Doméstico",
        "15% de desconto em todas as categorias",
        "Psicólogo online (4 sessões/mês)",
        "Consultoria financeira"
    ]
  },
  {
    icon: Sparkles,
    title: "Plano Completo",
    description: "A solução definitiva com máxima prioridade e suporte total.",
    price: "99,90",
    perks: [
        "Todos os benefícios do Plano Família",
        "20% de desconto em todas as categorias",
        "Suporte previdenciário",
        "Prioridade máxima no agendamento"
    ]
  },
];

const faqs = [
    {
        q: "Como funcionam os serviços?",
        a: "Você escolhe o serviço que precisa, seleciona um profissional, agenda o melhor dia e horário, e realiza o pagamento com segurança pela plataforma. Acompanhe tudo em tempo real na sua área de pedidos."
    },
    {
        q: "Os profissionais são de confiança?",
        a: "Sim. Todos os prestadores passam por um rigoroso processo de verificação de documentos, antecedentes e referências para garantir a sua segurança e a qualidade do serviço."
    },
    {
        q: "O que acontece se eu não gostar do serviço?",
        a: "Nossa prioridade é a sua satisfação. Se o serviço não atender às suas expectativas, entre em contato com nosso suporte. Oferecemos uma garantia de qualidade e mediaremos a solução com o prestador."
    },
    {
        q: "Como funciona o pagamento?",
        a: "O pagamento é feito de forma 100% segura através da plataforma, via cartão de crédito ou Pix. O valor só é liberado para o profissional após a confirmação de que o serviço foi concluído."
    }
];

const testimonials = [
  {
    name: "Ana Silva",
    avatar: "AS",
    image: "/assets/mulher1.jpeg",
    dataAiHint: "woman portrait happy",
    title: "Mãe de dois filhos",
    quote:
      "Contratar a limpeza semanal pelo ViverBemMelhor foi a melhor decisão que tomei para minha rotina. A casa está sempre impecável e finalmente ganhei mais tempo livre para mim e para minha família. Recomendo de olhos fechados!",
  },
  {
    name: "João Pereira",
    avatar: "JP",
    image: "/assets/homem1.jpeg",
    dataAiHint: "man smiling",
    title: "Dono de casa",
    quote:
      "Precisei de um reparo elétrico de emergência e fiquei impressionado com a agilidade. O eletricista chegou em menos de uma hora e resolveu tudo com profissionalismo. Serviço rápido, seguro e com preço justo. Virei cliente fiel.",
  },
  {
    name: "Mariana Costa",
    avatar: "MC",
    image: "/assets/mulher2.jpeg",
    dataAiHint: "woman happy",
    title: "Dona de Pet",
    quote:
      "A passeadora de cães é um anjo! Meu cachorro volta super feliz e cansado todos os dias. O cuidado e o carinho que ela tem com ele são visíveis. Recebo fotos e relatórios de cada passeio, o que me deixa muito tranquila no trabalho.",
  },
    {
    name: "Carlos Andrade",
    avatar: "CA",
    image: "/assets/homem2.png",
    dataAiHint: "man professional",
    title: "Trabalha em casa",
    quote:
      "Usei o serviço de montagem de móveis e foi impecável. O montador foi pontual, organizado e deixou tudo perfeito, sem nenhuma sujeira. Economizei um tempo precioso e evitei a dor de cabeça de montar sozinho.",
  },
];

const essence = [
    {
        icon: Target,
        title: "Nossa Missão",
        description: "Facilitar o dia a dia das pessoas, conectando-as a prestadores de serviço de confiança, para que possam viver com mais qualidade, tempo e bem-estar."
    },
    {
        icon: Eye,
        title: "Nossa Visão",
        description: "Ser a principal plataforma de serviços do Brasil, reconhecida pela excelência, segurança e por gerar impacto positivo na vida de clientes e prestadores."
    },
     {
        icon: Heart,
        title: "Nossos Valores",
        description: "Confiança, Qualidade, Empatia, Inovação e Paixão por servir. Estes são os pilares que guiam cada uma de nossas ações e decisões."
    }
]

export default function HomePage() {
  const highlightedServices = services
    .sort((a, b) => b.ratingAvg - a.ratingAvg)
    .slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  Tudo para sua casa, família e bem-estar
                </h1>
                <p className="max-w-[600px] text-foreground/80 md:text-xl">
                  Agende serviços e viva com mais tempo livre. Cuidar da casa,
                  da família e de você nunca foi tão fácil.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/services">
                    Explorar Serviços
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-center p-8 sm:p-12 lg:p-16">
              <Card className="w-full max-w-md bg-card shadow-2xl relative overflow-hidden">
                <CardContent className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                  <Logo />
                  <p className="text-lg text-muted-foreground">
                    Cuidar da casa, da família e de você nunca foi tão fácil.
                  </p>
                </CardContent>
                <div className="absolute bottom-0 left-0 w-full h-4 bg-primary" />
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Nossas Categorias
              </h2>
              <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Encontre o serviço perfeito para cada uma das suas necessidades.
              </p>
            </div>
          </div>
          <div className="py-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {categories.map((category) => {
                  const Icon = iconMap[category.id] || HomeIcon;
                  return (
                    <CarouselItem
                      key={category.id}
                      className="md:basis-1/2 lg:basis-1/3"
                    >
                      <div className="p-1">
                        <Link
                          href={`/services?category=${category.id}`}
                          className="block group"
                        >
                          <Card className="h-full transform transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xl">
                            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                              <div className="rounded-full bg-primary/20 p-3">
                                <Icon className="h-6 w-6 text-primary" />
                              </div>
                              <CardTitle>{category.name}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="text-sm text-muted-foreground">
                                Explore nossos serviços de{" "}
                                {category.name.toLowerCase()}.
                              </p>
                            </CardContent>
                          </Card>
                        </Link>
                      </div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 transform" />
              <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 transform" />
            </Carousel>
          </div>
        </div>
      </section>
      
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
               <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">
                Destaques
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Serviços Populares
              </h2>
              <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Veja o que outros clientes estão amando e agende os serviços mais bem avaliados.
              </p>
            </div>
          </div>
           <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {highlightedServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Planos e Benefícios
              </h2>
              <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Assine um de nossos planos e tenha acesso a descontos exclusivos, prioridade e muito mais.
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                 <Card key={plan.title} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                       <div className="rounded-full bg-primary/20 p-3">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                      <CardTitle>{plan.title}</CardTitle>
                    </div>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-4">
                    <p className="text-3xl font-bold">R${plan.price}<span className="text-sm font-normal text-muted-foreground">/mês</span></p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        {plan.perks.map((perk, i) => (
                            <li key={i} className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-accent"/>
                                <span>{perk}</span>
                            </li>
                        ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Assinar Agora</Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
        <AiBundleSuggester />
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              O que nossos clientes dizem
            </h2>
            <p className="max-w-3xl mx-auto text-foreground/80 md:text-xl/relaxed">
              A satisfação de quem confia na gente é o nosso maior orgulho.
            </p>
          </div>
          <Carousel
            opts={{ align: "start", loop: true }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-4">
                    <Card className="h-full flex flex-col">
                      <CardContent className="pt-6 flex-1">
                        <div className="flex items-center mb-4">
                          <Avatar>
                            <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint} />
                            <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                          </Avatar>
                          <div className="ml-4">
                            <p className="font-bold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                        <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                      </CardContent>
                      <CardFooter>
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                          ))}
                        </div>
                      </CardFooter>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2" />
          </Carousel>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
         <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Nossa Essência</h2>
                <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed">
                  Os princípios que nos guiam na jornada de facilitar a sua vida.
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
              {essence.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex flex-col items-center text-center p-4">
                    <div className="rounded-full bg-primary/20 p-4 mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold font-headline mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                )
              })}
            </div>
         </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto">
           <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
               <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">
                <LifeBuoy className="inline-block mr-2 h-4 w-4"/>
                FAQ
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Perguntas Frequentes
              </h2>
              <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Tire suas dúvidas sobre nossos serviços e plataforma.
              </p>
            </div>
          </div>
          <div className="py-12">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index + 1}`}>
                  <AccordionTrigger className="font-semibold text-lg text-left hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base">
                   {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Users, Goal, Handshake } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Victor Miranda",
    role: "CEO & Fundador",
    image: "/assets/cachorro1.jpg",
    dataAiHint: "man portrait professional",
    bio: "Apaixonado por tecnologia e em como ela pode simplificar a vida das pessoas. Fundou a ViverBemMelhor com a missão de devolver o tempo para o que realmente importa.",
  },
  {
    name: "Pedro Henrique",
    role: "Chefe de Operações",
    image: "/assets/cachorro2.jpg",
    dataAiHint: "woman portrait professional",
    bio: "Com vasta experiência em logística e gestão de pessoas, Pedro garante que a operação funcione perfeitamente, conectando clientes e prestadores com eficiência.",
  },
  {
    name: "Victor Alexandre",
    role: "Diretor de Tecnologia",
    image: "/assets/cachorro3.jpg",
    dataAiHint: "man portrait smiling",
    bio: "O cérebro por trás da nossa plataforma. Victor Alexandre lidera a equipe de desenvolvimento para criar uma experiência de usuário simples, segura e inovadora.",
  },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 md:px-6">
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Sobre a ViverBemMelhor</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Nascemos de uma ideia simples: e se você pudesse ter mais tempo para viver os melhores momentos da vida, enquanto profissionais de confiança cuidam das suas tarefas?
        </p>
      </section>

      <section className="mb-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <img 
              src="/assets/img1.png"
              data-ai-hint="team working together modern office"
              alt="Equipe ViverBemMelhor"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold font-headline">Nossa História</h2>
            <p className="text-muted-foreground">
              A ViverBemMelhor começou em uma pequena sala, com um grande sonho de transformar a forma como as pessoas gerenciam suas vidas domésticas e bem-estar. Percebemos que, na correria do dia a dia, muitas vezes falta tempo para cuidar da casa, da família e, principalmente, de si mesmo.
            </p>
            <p className="text-muted-foreground">
              Por isso, criamos uma plataforma que conecta você aos melhores prestadores de serviço da sua região, de forma rápida, segura e com a garantia de qualidade que você merece. Hoje, somos orgulhosos de ter ajudado milhares de pessoas a viverem melhor, com mais praticidade e tranquilidade.
            </p>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8 text-center mb-16">
        <Card>
          <CardHeader>
            <Goal className="mx-auto h-12 w-12 text-primary mb-4" />
            <CardTitle className="font-headline">Nossa Missão</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Facilitar o dia a dia das pessoas, conectando-as a prestadores de serviço de confiança, para que possam viver com mais qualidade, tempo e bem-estar.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Users className="mx-auto h-12 w-12 text-primary mb-4" />
            <CardTitle className="font-headline">Nossa Visão</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Ser a principal plataforma de serviços do Brasil, reconhecida pela excelência, segurança e por gerar impacto positivo na vida de clientes e prestadores.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Handshake className="mx-auto h-12 w-12 text-primary mb-4" />
            <CardTitle className="font-headline">Nossos Valores</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Confiança, Qualidade, Empatia, Inovação e Paixão por servir. Estes são os pilares que guiam cada uma de nossas ações.
          </CardContent>
        </Card>
      </section>

      <section className="text-center">
        <h2 className="text-3xl font-bold font-headline mb-8">Conheça Nossa Equipe</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.name} className="text-center">
              <CardContent className="pt-6">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src={member.image} data-ai-hint={member.dataAiHint} />
                  <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <h3 className="text-lg font-bold">{member.name}</h3>
                <p className="text-primary font-medium">{member.role}</p>
                <p className="text-sm text-muted-foreground mt-2">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

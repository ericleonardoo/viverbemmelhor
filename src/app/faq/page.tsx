import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CreditCard, ShieldCheck, Calendar, Users } from "lucide-react";

const faqSections = {
  geral: {
    title: "Perguntas Gerais",
    icon: Users,
    questions: [
      {
        q: "Como a ViverBemMelhor funciona?",
        a: "É simples! Você escolhe o serviço que precisa em nossa plataforma, seleciona um profissional com base em avaliações e disponibilidade, agenda o melhor dia e horário, e realiza o pagamento com total segurança. Você pode acompanhar todo o processo na sua área de pedidos."
      },
      {
        q: "Os profissionais são de confiança?",
        a: "Sim, a segurança é nossa prioridade máxima. Todos os prestadores de serviço passam por um rigoroso processo de verificação que inclui checagem de documentos, antecedentes criminais e referências profissionais. Apenas os mais qualificados são aprovados em nossa plataforma."
      },
      {
        q: "Em quais cidades vocês atuam?",
        a: "Atualmente, estamos expandindo nossas operações. Para conferir a lista completa de cidades atendidas, por favor, insira seu CEP na página inicial ou na página de busca de serviços."
      }
    ]
  },
  pagamento: {
    title: "Pagamento e Cobrança",
    icon: CreditCard,
    questions: [
      {
        q: "Como funciona o pagamento?",
        a: "O pagamento é feito de forma 100% online e segura através da nossa plataforma. Aceitamos os principais cartões de crédito e Pix. O valor total é cobrado no momento da confirmação do agendamento, mas só é liberado para o profissional após a confirmação de que o serviço foi concluído com sucesso."
      },
      {
        q: "Posso cancelar um serviço? Terei reembolso?",
        a: "Sim, você pode cancelar um serviço. Nossa política de cancelamento permite o reembolso integral se o cancelamento for feito com até 24 horas de antecedência do horário agendado. Para cancelamentos com menos de 24 horas, pode haver uma taxa. Consulte nossos Termos de Serviço para mais detalhes."
      },
      {
        q: "Os preços exibidos são finais?",
        a: "Os preços exibidos na plataforma são os valores base para cada serviço. Dependendo da sua necessidade específica (ex: uma área muito maior que o padrão), o profissional pode entrar em contato para ajustar o valor, sempre com sua aprovação prévia. Não há taxas escondidas."
      }
    ]
  },
   agendamento: {
    title: "Agendamento e Serviços",
    icon: Calendar,
    questions: [
      {
        q: "Como posso reagendar um serviço?",
        a: "Você pode solicitar o reagendamento diretamente na página 'Meus Pedidos' no seu painel de usuário. A solicitação será enviada ao profissional, que irá confirmar a nova data e horário conforme a disponibilidade dele."
      },
      {
        q: "O que está incluído no serviço?",
        a: "Cada página de serviço possui uma seção chamada 'O que está incluído', detalhando todos os itens que fazem parte do escopo padrão. Leia atentamente para saber o que esperar. Qualquer necessidade extra deve ser combinada previamente com o prestador."
      },
    ]
  },
  seguranca: {
    title: "Segurança e Garantia",
    icon: ShieldCheck,
    questions: [
      {
        q: "O que acontece se eu não gostar do serviço?",
        a: "Sua satisfação é nossa prioridade. Oferecemos uma 'Garantia de Qualidade'. Se o serviço não atender às suas expectativas, entre em contato com nosso suporte ao cliente em até 24 horas após a conclusão. Iremos mediar a situação com o prestador para encontrar a melhor solução, que pode incluir um retoque no serviço ou um reembolso parcial."
      },
      {
        q: "A ViverBemMelhor oferece algum tipo de seguro?",
        a: "Sim, para sua tranquilidade, todos os serviços agendados através da nossa plataforma são cobertos por um seguro contra danos acidentais. Se algo for danificado durante a prestação do serviço, entre em contato conosco imediatamente para acionarmos a cobertura."
      },
    ]
  },
}


export default function FaqPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Perguntas Frequentes</h1>
        <p className="text-lg text-muted-foreground mt-4">
          Encontre aqui as respostas para as suas dúvidas. Se não encontrar o que procura, entre em contato conosco.
        </p>
      </div>

      <div className="space-y-10">
        {Object.values(faqSections).map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.title}>
              <div className="flex items-center gap-4 mb-6">
                <Icon className="h-8 w-8 text-primary" />
                <h2 className="text-2xl font-bold font-headline">{section.title}</h2>
              </div>
              <Accordion type="single" collapsible className="w-full space-y-2">
                {section.questions.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="bg-muted/50 rounded-lg px-4">
                    <AccordionTrigger className="text-left font-semibold text-base hover:no-underline">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )
        })}
      </div>
    </div>
  );
}

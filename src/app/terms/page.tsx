export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:px-6">
      <div className="prose prose-lg max-w-none">
        <h1 className="text-4xl font-bold font-headline mb-8">Termos de Serviço</h1>

        <p className="text-muted-foreground">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

        <h2>1. Visão Geral</h2>
        <p>
          Bem-vindo à ViverBemMelhor. Estes Termos de Serviço ("Termos") governam seu uso de nosso site e serviços. Ao acessar ou usar a plataforma, você concorda em cumprir estes Termos. A ViverBemMelhor atua como uma plataforma de marketplace para conectar Clientes que buscam serviços com Prestadores de Serviços qualificados.
        </p>

        <h2>2. Contas de Usuário</h2>
        <p>
          Para acessar a maioria dos recursos, você deve se registrar e criar uma conta. Você concorda em fornecer informações precisas, atuais и completas durante o processo de registro. Você é responsável por proteger sua senha e por todas as atividades que ocorram em sua conta.
        </p>

        <h2>3. Agendamento e Pagamento</h2>
        <p>
          Os pagamentos pelos serviços são processados através da nossa plataforma no momento do agendamento. O valor só é repassado ao Prestador após a confirmação da conclusão do serviço. Os preços são definidos pelos Prestadores, mas a ViverBemMelhor pode cobrar uma taxa de serviço pela intermediação.
        </p>

        <h2>4. Cancelamento e Reembolso</h2>
        <p>
          Nossa política de cancelamento permite o reembolso total para cancelamentos feitos com mais de 24 horas de antecedência. Cancelamentos feitos com menos de 24 horas de antecedência podem estar sujeitos a uma taxa. Reembolsos por insatisfação com o serviço são avaliados caso a caso, conforme nossa Garantia de Qualidade.
        </p>

        <h2>5. Conduta do Usuário</h2>
        <p>
          Você concorda em não usar a plataforma para qualquer finalidade ilegal ou proibida por estes Termos. É proibido assediar, ameaçar ou fraudar outros usuários, ou coletar informações pessoais sem consentimento. Prestadores e Clientes devem manter uma comunicação respeitosa e profissional.
        </p>

        <h2>6. Limitação de Responsabilidade</h2>
        <p>
          A ViverBemMelhor atua como intermediária e não é responsável pela execução direta dos serviços. Embora façamos uma rigorosa verificação dos prestadores, não podemos garantir a qualidade, segurança ou legalidade dos serviços prestados. Nossa responsabilidade limita-se ao valor pago pelo serviço através da plataforma.
        </p>

        <h2>7. Alterações nos Termos</h2>
        <p>
          Reservamo-nos o direito de modificar estes Termos a qualquer momento. Se fizermos alterações, publicaremos os Termos revisados no site e atualizaremos a data da "Última atualização". Seu uso continuado da plataforma após a publicação das alterações constituirá sua aceitação dos novos Termos.
        </p>
      </div>
    </div>
  );
}

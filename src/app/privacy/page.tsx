export default function PrivacyPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:px-6">
      <div className="prose prose-lg max-w-none">
        <h1 className="text-4xl font-bold font-headline mb-8">Política de Privacidade</h1>
        <p className="text-muted-foreground">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

        <h2>1. Coleta de Informações</h2>
        <p>
          Coletamos informações que você nos fornece diretamente, como nome, e-mail, telefone e endereço, quando você cria uma conta, agenda um serviço ou entra em contato conosco. Também coletamos informações automaticamente, como seu endereço IP, tipo de navegador e informações sobre seu uso de nossa plataforma através de cookies e tecnologias semelhantes.
        </p>

        <h2>2. Uso das Informações</h2>
        <p>
          Utilizamos as informações coletadas para:
        </p>
        <ul>
          <li>Fornecer, operar e manter nossos serviços;</li>
          <li>Processar transações e enviar informações relacionadas, como confirmações e faturas;</li>
          <li>Melhorar e personalizar sua experiência na plataforma;</li>
          <li>Comunicar com você sobre produtos, serviços, ofertas e eventos;</li>
          <li>Garantir a segurança da plataforma, prevenindo fraudes e atividades não autorizadas.</li>
        </ul>

        <h2>3. Compartilhamento de Informações</h2>
        <p>
          Podemos compartilhar suas informações nas seguintes situações:
        </p>
        <ul>
          <li>Com Prestadores de Serviço para permitir que eles realizem os serviços que você solicitou. Apenas as informações necessárias, como seu nome, endereço e detalhes do serviço, são compartilhadas.</li>
          <li>Com fornecedores, consultores e outros prestadores de serviços que precisam de acesso a tais informações para realizar trabalhos em nosso nome.</li>
          <li>Em resposta a uma solicitação de informações se acreditarmos que a divulgação está de acordo com qualquer lei, regulamento ou processo legal aplicável.</li>
          <li>Se acreditarmos que suas ações são inconsistentes com nossos acordos ou políticas de usuário, ou para proteger os direitos, propriedade e segurança da ViverBemMelhor ou de outros.</li>
        </ul>
        <p>
          Não vendemos suas informações pessoais a terceiros.
        </p>

        <h2>4. Segurança dos Dados</h2>
        <p>
          Empregamos medidas de segurança técnicas e organizacionais para proteger suas informações contra acesso não autorizado, perda, alteração ou destruição. No entanto, nenhum sistema de segurança é impenetrável e não podemos garantir a segurança absoluta de suas informações.
        </p>

        <h2>5. Seus Direitos</h2>
        <p>
          Você tem o direito de acessar, corrigir ou excluir suas informações pessoais. Você pode gerenciar as informações da sua conta fazendo login no seu perfil. Se desejar excluir sua conta, entre em contato conosco.
        </p>
      </div>
    </div>
  );
}

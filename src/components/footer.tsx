import Link from "next/link";
import { Logo } from "./logo";

const footerLinks = [
  { href: "/about", label: "Sobre Nós" },
  { href: "/contact", label: "Contato" },
  { href: "/faq", label: "FAQ" },
  { href: "/terms", label: "Termos de Serviço" },
  { href: "/privacy", label: "Política de Privacidade" },
];

export const Footer = () => {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-start gap-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Cuidar da casa, da família e de você nunca foi tão fácil.
            </p>
          </div>
          <div className="grid grid-cols-2 md:col-span-3 gap-8">
            <div>
              <h4 className="font-semibold mb-3">Navegação</h4>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
               <h4 className="font-semibold mb-3">Serviços</h4>
               <ul className="space-y-2">
                  <li>
                    <Link href="/services?category=domesticos" className="text-sm text-muted-foreground hover:text-primary transition-colors">Tarefas Domésticas</Link>
                  </li>
                  <li>
                    <Link href="/services?category=tecnicos" className="text-sm text-muted-foreground hover:text-primary transition-colors">Serviços Técnicos</Link>
                  </li>
                   <li>
                    <Link href="/services?category=pets" className="text-sm text-muted-foreground hover:text-primary transition-colors">Cuidados com Animais</Link>
                  </li>
                  <li>
                    <Link href="/services?category=bemestar" className="text-sm text-muted-foreground hover:text-primary transition-colors">Saúde & Bem-Estar</Link>
                  </li>
               </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} ViverBemMelhor. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

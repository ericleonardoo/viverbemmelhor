"use client";

import { useState } from "react";
import { Sparkles, LoaderCircle, CheckCircle } from "lucide-react";
import {
  suggestServiceBundle,
  type SuggestServiceBundleOutput,
} from "@/ai/flows/ai-service-bundling";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export const AiBundleSuggester = () => {
  const [needs, setNeeds] = useState("");
  const [suggestion, setSuggestion] =
    useState<SuggestServiceBundleOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!needs.trim()) {
      toast({
        title: "Campo vazio",
        description: "Por favor, descreva suas necessidades.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setSuggestion(null);

    try {
      const result = await suggestServiceBundle({ needs });
      setSuggestion(result);
    } catch (error) {
      console.error("Error suggesting bundle:", error);
      toast({
        title: "Erro na Sugestão",
        description:
          "Não foi possível gerar uma sugestão. Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container px-4 md:px-6">
      <div className="mx-auto max-w-3xl">
        <Card>
          <CardHeader className="text-center">
            <Sparkles className="mx-auto h-10 w-10 text-primary" />
            <CardTitle className="font-headline text-2xl md:text-3xl">
              Assistente de Rotina
            </CardTitle>
            <CardDescription className="text-base">
              Não sabe por onde começar? Descreva o que você precisa e nossa IA
              montará um pacote de serviços ideal!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Textarea
                placeholder="Ex: Preciso de uma limpeza geral no apartamento, focar no banheiro e também passear com meu cachorro..."
                value={needs}
                onChange={(e) => setNeeds(e.target.value)}
                rows={4}
                disabled={loading}
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    Criando pacote...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Sugerir Pacote de Serviços
                  </>
                )}
              </Button>
            </form>
          </CardContent>
          {suggestion && (
            <CardFooter>
              <Card className="w-full bg-primary/10 border-primary/50">
                <CardHeader>
                  <CardTitle>{suggestion.bundleName}</CardTitle>
                  <CardDescription>{suggestion.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <h4 className="font-semibold mb-2">Serviços Inclusos:</h4>
                  <ul className="space-y-2">
                    {suggestion.services.map((service, index) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-2 text-accent" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <div className="text-lg font-bold text-accent">
                    Desconto especial de {suggestion.discount}% no pacote!
                  </div>
                </CardFooter>
              </Card>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
};

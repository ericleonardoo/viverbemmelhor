import Link from "next/link";
import { Star } from "lucide-react";
import type { Service } from "@/lib/mock-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <Link href={`/services/${service.id}`} className="block group">
      <Card className="h-full overflow-hidden transition-all group-hover:shadow-xl group-hover:-translate-y-1 duration-300">
        <div className="aspect-video overflow-hidden">
          <img
            src={service.photos[0] || "/assets/img1.png"}
            alt={service.name}
            data-ai-hint={service.dataAiHint}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <CardHeader>
          <CardTitle className="truncate">{service.name}</CardTitle>
          <CardDescription>Duração: {service.durationMin} min</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.round(service.ratingAvg)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-muted-foreground/50"
                  }`}
                />
              ))}
            </div>
            <span className="ml-2 text-sm text-muted-foreground">
              ({service.ratingCount} avaliações)
            </span>
          </div>
        </CardContent>
        <CardFooter>
          <Badge variant="secondary" className="text-lg">
            A partir de R$ {service.basePrice.toFixed(2).replace(".", ",")}
          </Badge>
        </CardFooter>
      </Card>
    </Link>
  );
};

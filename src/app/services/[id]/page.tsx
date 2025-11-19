"use client";

import { useState } from "react";
import { services } from "@/lib/mock-data";
import type { Review } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { Star, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/star-rating";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export default function ServiceDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const service = services.find((s) => s.id === params.id);

  if (!service) {
    notFound();
  }

  const [reviews, setReviews] = useState<Review[]>(service.reviews);
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReviewRating > 0 && newReviewText.trim() !== "") {
      setIsSubmitting(true);
      setTimeout(() => {
        const newReview: Review = {
          id: `rev_${Date.now()}`,
          author: "Você",
          rating: newReviewRating,
          comment: newReviewText,
          date: new Date().toISOString().split("T")[0],
        };
        setReviews([newReview, ...reviews]);
        setNewReviewText("");
        setNewReviewRating(0);
        setIsSubmitting(false);
      }, 500);
    }
  };

  const averageRating =
    reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div>
           <Carousel className="w-full">
            <CarouselContent>
              {service.photos.map((photo, index) => (
                <CarouselItem key={index}>
                  <img
                    src={photo}
                    data-ai-hint={service.dataAiHint}
                    alt={`${service.name} - Imagem ${index + 1}`}
                    className="w-full h-auto aspect-video rounded-lg object-cover shadow-lg"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
          </Carousel>
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold font-headline">
            {service.name}
          </h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
              <span className="font-semibold">{averageRating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">
                ({reviews.length} avaliações)
              </span>
            </div>
            <Separator orientation="vertical" className="h-5" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Duração: {service.durationMin} min</span>
            </div>
          </div>
          <p className="mt-4 text-lg text-muted-foreground">{service.about}</p>
          <div className="mt-6 flex items-end justify-between">
            <Badge variant="secondary" className="text-2xl font-bold px-4 py-2">
              R$ {service.basePrice.toFixed(2).replace(".", ",")}
            </Badge>
             <Button size="lg">Agendar Agora</Button>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Detalhes do Serviço</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {service.includes.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6 font-headline">Avaliações</h2>
        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Deixe sua avaliação</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <StarRating
                  rating={newReviewRating}
                  onRatingChange={setNewReviewRating}
                />
                <Textarea
                  placeholder="Conte como foi sua experiência..."
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  rows={4}
                  required
                />
                <Button type="submit" disabled={isSubmitting || newReviewRating === 0 || !newReviewText.trim()}>
                  {isSubmitting ? "Enviando..." : "Enviar Avaliação"}
                </Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-6">
            {reviews.map((review) => (
              <Card key={review.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{review.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(review.date).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                  <div className="flex items-center gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

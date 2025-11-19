"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { services, categories } from "@/lib/mock-data";
import type { Service } from "@/lib/mock-data";
import { ServiceCard } from "@/components/service-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export default function ServicesPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");

  const [sortOrder, setSortOrder] = useState("rating-desc");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [priceRange, setPriceRange] = useState([0, 100]);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const filteredAndSortedServices = useMemo(() => {
    let filtered = services.filter((service) => {
      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.includes(service.categoryId);
      const priceMatch =
        service.basePrice >= priceRange[0] &&
        service.basePrice <= priceRange[1];
      return categoryMatch && priceMatch;
    });

    return filtered.sort((a, b) => {
      switch (sortOrder) {
        case "price-asc":
          return a.basePrice - b.basePrice;
        case "price-desc":
          return b.basePrice - a.basePrice;
        case "rating-desc":
          return b.ratingAvg - a.ratingAvg;
        default:
          return 0;
      }
    });
  }, [selectedCategories, priceRange, sortOrder]);

  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline">Nossos Serviços</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Encontre o serviço ideal para você. Filtre por categoria, preço e
          ordene como preferir.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        <aside className="lg:col-span-1">
          <div className="sticky top-20 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3 font-headline">
                Ordenar por
              </h3>
              <Select value={sortOrder} onValueChange={setSortOrder}>
                <SelectTrigger>
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating-desc">Melhor Avaliados</SelectItem>
                  <SelectItem value="price-asc">Preço: Menor para Maior</SelectItem>
                  <SelectItem value="price-desc">Preço: Maior para Menor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 font-headline">
                Categorias
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={category.id}
                      checked={selectedCategories.includes(category.id)}
                      onCheckedChange={() => handleCategoryChange(category.id)}
                    />
                    <Label htmlFor={category.id}>{category.name}</Label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 font-headline">
                Faixa de Preço
              </h3>
              <Slider
                min={0}
                max={100}
                step={5}
                value={priceRange}
                onValueChange={(value) => setPriceRange(value)}
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>R$ {priceRange[0]}</span>
                <span>R$ {priceRange[1]}</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="lg:col-span-3">
          {filteredAndSortedServices.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredAndSortedServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center bg-card p-8 rounded-lg">
              <h3 className="text-2xl font-bold">Nenhum serviço encontrado</h3>
              <p className="text-muted-foreground mt-2">
                Tente ajustar seus filtros para encontrar o que procura.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { generateWhatsAppLink } from "@/lib/utils";
import foodsData from "@/data/foods.json";
import { Food } from "@/types";

const CATEGORIES = ["All", "Traditional", "Fast Food", "Sweets", "Drinks"];

export default function HomePage() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState("All");

  const filteredFoods = foodsData.filter((food: Food) => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           food.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || food.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col gap-12 px-4 py-8 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0F0F0F] px-6 py-16 text-center text-white sm:py-24">
        <div className="relative z-10 mx-auto max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Authentic Algerian <span className="text-[#FF4D2D]">Homemade</span> Food
          </h1>
          <p className="mt-6 text-lg text-gray-400 sm:text-xl">
            Discover and order premium homemade meals from the best home cooks in your city.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <div className="relative w-full max-w-md sm:w-auto">
              <Input
                placeholder="Search food or city..."
                className="h-14 pl-4 pr-12 text-black"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Star size={20} />
              </div>
            </div>
          </div>
        </div>
        {/* Decorative background element */}
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#FF4D2D]/20 blur-3xl" />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#FF4D2D]/10 blur-3xl" />
      </section>

      {/* Categories Section */}
      <section>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Explore Categories</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  activeCategory === cat
                    ? "bg-[#FF4D2D] text-white shadow-md scale-105"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food: Food) => (
              <div
                key={food.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={food.image}
                    alt={food.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-110"
                  />
                  <div className="absolute top-3 right-3">
                    {food.isFeatured && (
                      <span className="rounded-full bg-[#FF4D2D] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{food.name}</h3>
                    <span className="font-bold text-[#FF4D2D]">{food.price}</span>
                  </div>

                  <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                    <MapPin size={12} />
                    {food.city}
                  </div>

                  <div className="mt-1 flex items-center gap-1 text-xs text-gray-600 font-medium">
                    By {food.sellerName}
                  </div>

                  <div className="mt-6 flex gap-2">
                    <Link
                      href={`/food/${food.id}`}
                      className="flex-1"
                    >
                      <Button variant="outline" size="sm" className="w-full">
                        View Details
                      </Button>
                    </Link>
                    <a
                      href={generateWhatsAppLink(food.whatsapp, food.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="whatsapp" size="sm" className="w-full gap-2">
                        <MessageCircle size={16} />
                        Order
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-gray-500">No food found matching your search.</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => { setSearchTerm(""); setActiveCategory("All"); }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

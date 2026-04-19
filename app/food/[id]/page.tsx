import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, MapPin, Clock, Star, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { generateWhatsAppLink } from "@/lib/utils";
import foodsData from "@/data/foods.json";
import { Food } from "@/types";

export async function generateMetadata({ params }: { params: { id: string } }) {
  const food = foodsData.find((f: Food) => f.id === params.id);
  if (!food) return { title: "Food Not Found" };

  return {
    title: `${food.name} | DzMarket Algeria`,
    description: food.description,
  };
}

export default function FoodDetailPage({ params }: { params: { id: string } }) {
  const food = foodsData.find((f: Food) => f.id === params.id);

  if (!food) {
    notFound();
  }

  return (
    <<divdiv className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#FF4D2D] transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Marketplace
      </Link>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
        {/* Image Section */}
        <div className="relative aspect-square overflow-hidden rounded-3xl shadow-2xl">
          <Image
            src={food.image}
            alt={food.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Details Section */}
        <div className="flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">{food.name}</h1>
            <div className="text-2xl font-bold text-[#FF4D2D]">{food.price}</div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
              <MapPin size={12} />
              {food.city}
            </div>
            <div className="flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
              <Clock size={12} />
              Homemade
            </div>
            <div className="flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
              <Star size={12} fill="currentColor" />
              Premium Quality
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Description</h3>
            <p className="text-lg leading-relaxed text-gray-600">
              {food.description}
            </p>
          </div>

          <div className="mt-4 flex items-center gap-4 rounded-2xl border border-gray-100 p-4 bg-gray-50">
            <div className="h-12 w-12 rounded-full bg-[#FF4D2D] flex items-center justify-center text-white font-bold">
              {food.sellerName[0]}
            </div>
            <div>
              <div className="text-sm text-gray-500">Prepared by</div>
              <div className="font-bold text-gray-900">
                <Link href={`/seller/${food.sellerId}`} className="hover:text-[#FF4D2D] transition-colors">
                  {food.sellerName}
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <a
              href={generateWhatsAppLink(food.whatsapp, food.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button variant="whatsapp" size="lg" className="w-full gap-2 py-6 text-lg">
                <MessageCircle size={24} />
                Order via WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

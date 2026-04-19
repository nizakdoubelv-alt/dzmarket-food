import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, MapPin, Store, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { generateWhatsAppLink } from "@/lib/utils";
import foodsData from "@/data/foods.json";
import { Food } from "@/types";

export async function generateMetadata({ params }: { params: { id: string } }) {
  const sellerFoods = foodsData.filter((f: Food) => f.sellerId === params.id);
  if (sellerFoods.length === 0) return { title: "Seller Not Found" };

  const seller = sellerFoods[0];
  return {
    title: `${seller.sellerName} | DzMarket Algeria`,
    description: `Browse homemade food from ${seller.sellerName} in ${seller.city}`,
  };
}

export default function SellerPage({ params }: { params: { id: string } }) {
  const sellerFoods = foodsData.filter((f: Food) => f.sellerId === params.id);

  if (sellerFoods.length === 0) {
    notFound();
  }

  const sellerInfo = {
    name: sellerFoods[0].sellerName,
    city: sellerFoods[0].city,
    whatsapp: sellerFoods[0].whatsapp,
  };

  return (
    <<divdiv className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#FF4D2D] transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Marketplace
      </Link>

      <div className="mb-12 flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left sm:items-end">
        <div className="h-24 w-24 rounded-full bg-[#FF4D2D] flex items-center justify-center text-white text-3xl font-bold shadow-xl">
          {sellerInfo.name[0]}
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">{sellerInfo.name}</h1>
          <div className="mt-2 flex items-center justify-center gap-1 text-gray-500 sm:justify-start">
            <MapPin size={16} />
            {sellerInfo.city}, Algeria
          </div>
        </div>
        <a
          href={`https://wa.me/${sellerInfo.whatsapp}?text=Hi ${sellerInfo.name}, I saw your profile on DzMarket and I'd like to order some of your homemade food!`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="whatsapp" size="lg" className="gap-2">
            <MessageCircle size={20} />
            Contact Seller
          </Button>
        </a>
      </div>

      <div className="mb-8 flex items-center gap-2">
        <Store size={20} className="text-[#FF4D2D]" />
        <h2 className="text-xl font-bold text-gray-900">Available Dishes</h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sellerFoods.map((food: Food) => (
          <div
            key={food.id}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:shadow-xl"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={food.image}
                alt={food.name}
                fill
                className="object-cover transition-transform group-hover:scale-110"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{food.name}</h3>
                <span className="font-bold text-[#FF4D2D]">{food.price}</span>
              </div>
              <div className="mt-6 flex gap-2">
                <Link href={`/food/${food.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    Details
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
        ))}
      </div>
    </div>
  );
}

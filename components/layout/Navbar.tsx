import Link from "next/link";
import { ShoppingBag, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-[#0F0F0F]">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF4D2D] text-white">
            <ShoppingBag size={20} />
          </div>
          <span>DzMarket<span className="text-[#FF4D2D]">.</span></span>
        </Link>

        <div className="flex items-center gap-3">
          <Link href="/submit">
            <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
              <PlusCircle size={16} />
              Sell Your Food
            </Button>
          </Link>
          <Link href="/submit" className="sm:hidden">
             <Button variant="primary" size="sm" className="p-2">
                <PlusCircle size={20} />
             </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

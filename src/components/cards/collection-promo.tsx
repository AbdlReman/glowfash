"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import floralA from "@/images/decoration/floral-a.png";
import floralB from "@/images/decoration/floral-b.png";

type CollectionPromoProps = {
  className?: string;
};

export default function CollectionPromo({ className }: CollectionPromoProps) {
  return (
    <div className={cn("bg-white shadow-[0_3px_40px_0] shadow-black/8", className)}>
      <div className="row g-0">
        <div className="column-12 md:column-6">
          <div className="p-6 md:p-8 xl:p-12">
            <div className="font-cursive text-primary-light text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-[1.17] font-normal mb-1.5">
              Simple & Elegant
            </div>
            <h3 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-[1.17] font-bold text-darker uppercase mb-4">
              LUXURY COLLECTION
            </h3>
            <p className="text-body text-base lg:text-lg leading-relaxed mb-3 md:mb-6 lg:mb-8">
              Discover gold-tone jewelry with a lasting finish, made for everyday wear and special occasions.
            </p>
            <Button variant="outline-dark" size="lg" nativeButton={false} render={<Link href="/about" />}>
              Read More
            </Button>
          </div>
        </div>
        <div className="column-12 md:column-6">
          <div className="bg-primary-lighter w-full h-full px-6 py-12 md:p-8 xl:p-12 flex justify-center items-center relative">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <Image src={floralA} alt="" className="absolute top-0 left-0" />
              <Image src={floralB} alt="" className="absolute bottom-0 right-0" />
            </div>
            <div className="text-center relative">
              <h3 className="text-3xl md:text-4xl lg:text-5xl 2xl:text-[4rem] font-bold text-darker leading-[1.2] mb-2">
                UP TO <span className="text-primary font-sans-serif">60%</span> OFF
              </h3>
              <p className="text-lg md:text-xl lg:text-2xl xl:text-3xl font-normal text-darker/80 mb-4 md:mb-7 xl:mb-10">
                Discount All Store
              </p>
              <Button variant="default" size="lg" nativeButton={false} render={<Link href="/shop" />}>
                Shop Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

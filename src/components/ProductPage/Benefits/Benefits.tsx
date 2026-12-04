
import {
  Trophy,
  ShieldCheck,
  PackageCheck,
  Headset,
} from "lucide-react";

const benefits = [
  {
    icon: Trophy,
    title: "High Quality",
    description: "crafted from top materials",
  },
  {
    icon: ShieldCheck,
    title: "Warranty Protection",
    description: "Over 2 years",
  },
  {
    icon: PackageCheck,
    title: "Free Shipping",
    description: "Order over 150 $",
  },
  {
    icon: Headset,
    title: "24 / 7 Support",
    description: "Dedicated support",
  },
];

export default function Benefits() {
  return (
    <section className="w-full bg-[#FAF3EA] px-5 py-12 md:px-10 lg:px-12">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              className="flex items-center justify-center gap-3 lg:justify-start"
            >
              <Icon
                size={38}
                strokeWidth={1.8}
                className="shrink-0 text-[#242424]"
              />

              <div>
                <h3 className="whitespace-nowrap text-base font-semibold text-[#242424]">
                  {benefit.title}
                </h3>

                <p className="mt-1 whitespace-nowrap text-xs text-[#898989]">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

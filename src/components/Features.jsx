import React from "react";
import {
  Truck,
  ShieldCheck,
  Headphones,
  RefreshCcw,
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Truck,
      text: "Free Shipping",
      subtext: "Free shipping on all orders",
    },
    {
      icon: ShieldCheck,
      text: "Secure Payment",
      subtext: "100% secure payment",
    },
    {
      icon: Headphones,
      text: "24/7 Support",
      subtext: "We are here to help",
    },
    {
      icon: RefreshCcw,
      text: "Easy Returns",
      subtext: "30 days return policy",
    },
  ];

  return (
    <div className="bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-4 justify-center sm:justify-start text-center sm:text-left"
            >
              <feature.icon className="h-10 w-10 text-red-500 flex-shrink-0" />

              <div>
                <p className="text-base font-semibold text-gray-900">
                  {feature.text}
                </p>

                <p className="text-sm text-gray-500">
                  {feature.subtext}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Features;
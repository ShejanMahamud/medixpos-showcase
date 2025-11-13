import { Logos } from "./ui/logos";

const demoData = {
  heading: "বাংলাদেশের বিশ্বস্ত ফার্মেসিগুলো ব্যবহার করছে",
  logos: [
    {
      id: "logo-1",
      description: "লাজিজ ফার্মেসি - ঢাকা",
      image: "/pharmacy-logos/laziz.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-2",
      description: "মেডিকেয়ার ফার্মেসি - চট্টগ্রাম",
      image: "/pharmacy-logos/medicare.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-3",
      description: "ফ্যামিলি ফার্মেসি - সিলেট",
      image: "/pharmacy-logos/family.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-4",
      description: "স্বাস্থ্য ফার্মেসি - খুলনা",
      image: "/pharmacy-logos/shastho.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-5",
      description: "জনতা ফার্মেসি - রাজশাহী",
      image: "/pharmacy-logos/jonota.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-6",
      description: "পপুলার ফার্মেসি - বরিশাল",
      image: "/pharmacy-logos/popular.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-7",
      description: "নিউ ফার্মেসি - রংপুর",
      image: "/pharmacy-logos/new.svg",
      className: "h-12 w-auto",
    },
    {
      id: "logo-8",
      description: "সিটি ফার্মেসি - গাজীপুর",
      image: "/pharmacy-logos/city.svg",
      className: "h-12 w-auto",
    },
  ],
};

function Clients() {
  return <Logos {...demoData} />;
}

export { Clients };

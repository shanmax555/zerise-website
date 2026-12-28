import { Storefront } from "@/components/Storefront";
import { DEMO_PRODUCTS } from "@/data/demoProducts";

export default function HomePage() {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919188631390";

  return (
    <Storefront products={DEMO_PRODUCTS} whatsappNumber={whatsappNumber} />
  );
}

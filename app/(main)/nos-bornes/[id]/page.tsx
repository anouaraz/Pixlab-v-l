import ProductPageContent3 from "@/components/PhotoBoothRange/ProductPageContent/page3"
import { photoBooths } from "@/constant/photoBooths"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = photoBooths.find((booth) => booth.id === id)

  if (!product) {
    return <div>Produit non trouvé</div>
  }

  // return <ProductPageContent product={product} />
  // return <ProductPageContent2 product={product} />
  return <ProductPageContent3 product={product} />
}

export async function generateStaticParams() {
  return photoBooths.map((booth) => ({
    id: booth.id,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = photoBooths.find((booth) => booth.id === id)
  return {
    title: product?.name || "Borne Photo",
    description: product?.description || "Réservez votre expérience de borne photo",
    openGraph: {
      title: product?.name || "Borne Photo",
      description: product?.description || "Réservez votre expérience de borne photo",
    },
  }
}



import PhotoboothsVentesPageContent from "@/components/Ventes/PhotoboothsVentes/PhotoboothsVentesPageContent"
import { products } from "@/constant/products"

interface Product {
  id: string
  title: string
  image: string
  content: {
    price: string
    overview: string
    dimensions: string
    softwareFeatures: string
    additionalFeatures: string
  }
  galleryImages?: string[]
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = products.find((p) => p.id === id) as Product | undefined

  if (!product) {
    return <div className="text-center text-white py-20">Produit non trouvé</div>
  }

  return <PhotoboothsVentesPageContent product={product} />
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = products.find((p) => p.id === id)
  return {
    title: product?.title || "Produit",
    description: product?.content.overview || "Description du produit",
    openGraph: {
      title: product?.title || "Produit",
      description: product?.content.overview || "Description du produit",
    },
  }
}


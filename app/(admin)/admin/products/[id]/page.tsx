import { notFound } from "next/navigation";
import { ProductForm } from "@/src/components/admin/ProductForm";
import { getProductById } from "@/src/data/products";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductForm initialData={product} isEdit />;
}

import { redirect } from 'next/navigation'

const ProductRedirectPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params

  redirect(`/store/product/${id}`)
}

export default ProductRedirectPage

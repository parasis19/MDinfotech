export function formatWhatsAppUrl({
  phone,
  productName,
  price,
}: {
  phone: string
  productName: string
  price: string
}) {
  const base = `https://wa.me/${phone}`
  const text = `Hi I’m interested in ${productName} priced at ${price}. Please share more details.`
  const params = new URLSearchParams({ text })
  return `${base}?${params.toString()}`
}

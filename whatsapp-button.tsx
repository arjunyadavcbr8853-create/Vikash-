import { STORE } from '@/lib/products'

export function WhatsAppButton() {
  const href = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(
    'Hello KYRO Kirana Store, I would like to place a grocery order.',
  )}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KYRO Kirana Store on WhatsApp"
      className="group fixed bottom-5 right-4 z-50 flex items-center gap-2 rounded-full border border-primary/40 bg-primary py-3 pl-3 pr-3 text-primary-foreground shadow-lg shadow-black/40 transition-transform duration-300 hover:scale-105 sm:pr-4"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-6"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.174-.297-.019-.458.13-.606.134-.133.347-.347.52-.52.174-.174.232-.298.347-.497.116-.198.058-.371-.058-.52-.115-.148-.673-1.611-.921-2.203-.243-.583-.487-.5-.669-.51h-.57c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z" />
        <path d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652a11.98 11.98 0 0 0 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.411m-8.47 18.297h-.005a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.98 1.005-3.648-.24-.374a9.86 9.86 0 0 1-1.51-5.26c0-5.445 4.455-9.885 9.934-9.885 2.654 0 5.145 1.035 7.021 2.91a9.82 9.82 0 0 1 2.909 6.99c-.003 5.446-4.458 9.885-9.98 9.885" />
      </svg>
      <span className="text-sm font-semibold">Order on WhatsApp</span>
    </a>
  )
}

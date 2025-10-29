import { MessageCircle } from "lucide-react"

export default function WhatsAppButton() {
  const whatsappNumber = "1234567890" // Replace with your WhatsApp number
  const whatsappMessage = "Hi! I would like to know more about your products."

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-accent text-accent-foreground p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 z-40"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  )
}

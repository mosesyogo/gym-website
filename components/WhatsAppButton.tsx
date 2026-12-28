import { FaWhatsapp } from "react-icons/fa";

const phoneNumber = "254745124662";
const message = "Hello Fit Physique, I'd like to know more about your membership plans.";
const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

const WhatsAppButton = () => {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 w-12 h-12 md:w-14 md:h-14 rounded-full bg-green-500 hover:bg-green-600 hover:scale-110 text-white flex items-center justify-center shadow-lg transition-all duration-300"
    >
      <FaWhatsapp className="text-2xl md:text-3xl" />
    </a>
  );
};

export default WhatsAppButton;
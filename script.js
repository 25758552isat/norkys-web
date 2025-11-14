document.addEventListener('DOMContentLoaded', () => {
    const telefono = '51986422519'; // Código de país (51) + Número

    // 1. FUNCIÓN PRINCIPAL: Redirigir a WhatsApp con un mensaje predefinido
    const ctaButtonWhatsapp = document.getElementById('cta-pedido-whatsapp');
    
    if (ctaButtonWhatsapp) {
        ctaButtonWhatsapp.addEventListener('click', (event) => {
            event.preventDefault(); // Detiene la navegación por defecto del enlace '#'
            
            // Mensaje que aparecerá en el chat de WhatsApp
            const mensaje = encodeURIComponent("¡Hola Norky's V.E.S.! Quiero hacer un pedido. ¿Me indican el menú y los precios por favor?");
            
            // Crea el enlace de WhatsApp (usando la API web para compatibilidad)
            const whatsappURL = `https://wa.me/${telefono}?text=${mensaje}`;
            
            // Abre el enlace en una nueva pestaña
            window.open(whatsappURL, '_blank');
        });

        // Simple animación/resalte para el CTA de pedido
        ctaButtonWhatsapp.style.boxShadow = '0 0 10px rgba(255, 215, 0, 0.8)';
    }

    // 2. Función para impulsar la concurrencia/visitas (promoción de redes)
    // Se muestra una confirmación después de 5 segundos.
    setTimeout(() => {
        const confirmFollow = confirm("¡Hola! ¿Ya nos sigues en redes sociales? Promociones y sorteos exclusivos te esperan. Haz clic en 'Aceptar' para ver la sección de redes y no perderte nada.");
        if (confirmFollow) {
            const redesSection = document.getElementById('redes');
            if(redesSection) {
                redesSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, 5000); 

});

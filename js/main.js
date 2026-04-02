document.addEventListener('DOMContentLoaded', () => {

    // Conf para el número del propietario -> Vasco

    const OWNER_NUMBER = '51905561385';

    const buttons = document.querySelectorAll('.btn-obtener');
    buttons.forEach((btn) => {
        const card = btn.closest('.card');
        const fromData = btn.getAttribute('data-product');
        const fromTitle = card ? card.querySelector('h3')?.textContent?.trim() : '';
        const product = (fromData || fromTitle || '').trim();

        const baseUrl = `https://wa.me/${OWNER_NUMBER}`;
        const message = product
            ? `Hola, me interesa el producto: "${product}". ¿Está disponible?`
            : 'Hola, me interesa un producto. ¿Podrías ayudarme?';

        const href = `${baseUrl}?text=${encodeURIComponent(message)}`;
        btn.setAttribute('href', href);
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');
    });
});

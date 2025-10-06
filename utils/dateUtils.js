export function formatoFecha(isoDateString) {
    if (!isoDateString) return 'N/A';

    const date = new Date(isoDateString);

    if (isNaN(date.getTime())) return 'Fecha inválida';

    const options = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    };

    return date.toLocaleDateString('es-AR', options);
}
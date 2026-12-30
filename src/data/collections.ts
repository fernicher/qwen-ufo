/**
 * Colecciones temáticas del catálogo. Se usan como filtros (`?tema=`) y para
 * mostrar el nombre editorial de la colección activa.
 */
export const collections = [
  { id: 'pentagono', title: 'Desclasificados por el Pentágono', subtitle: 'Videos y casos confirmados', route: '/catalogo?tema=pentagono' },
  { id: 'encuentros', title: 'Encuentros Cercanos', subtitle: 'Películas que definieron nuestra imaginación', route: '/catalogo?tema=encuentros' },
  { id: 'documentales', title: 'Documentales de Investigación', subtitle: 'Periodistas y científicos', route: '/catalogo?tipo=documental' },
  { id: 'abducciones', title: 'Abducciones', subtitle: 'Relatos de contacto forzado', route: '/catalogo?tema=abducciones' },
  { id: 'area51', title: 'Gobierno y Encubrimiento', subtitle: 'Área 51 y secretos', route: '/catalogo?tema=area51' },
  { id: 'latam', title: 'Fenómeno en Latinoamérica', subtitle: 'De Varginha a México', route: '/mapa' },
];

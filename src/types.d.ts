// Fichiers importés en base64 (voir le plugin dans astro.config.mjs)
declare module '*?base64' {
  const data: string;
  export default data;
}

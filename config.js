// La configuración del proyecto de Firebase se lee sola desde Firebase Hosting (no hay que copiar la apiKey).
// Por eso la app funciona en la dirección .web.app del proyecto (la-liga-pae.web.app), no en GitHub Pages.
export const firebaseConfig = await fetch('/__/firebase/init.json').then(r => r.json());

// Tu correo (administración: es quien da y quita acceso a otros profes).
export const ADMIN_EMAIL = "miquel.angel.ferragut@pm.csfa.es";

// Solo pueden entrar cuentas de este dominio.
export const DOMINIO = "pm.csfa.es";

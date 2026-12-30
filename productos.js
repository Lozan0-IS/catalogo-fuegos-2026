// Catálogo de productos. Para cambiar un precio, edita el número de "precio".
// Para quitar un producto, borra su bloque. Si un producto tiene "variantes", cada una lleva su propio precio. Fotos en la carpeta img/.
window.PRODUCTOS = [
 {
  "id": "triangulito",
  "nombre": "Triangulito",
  "cat": "pequenos",
  "foto": "img/p01.webp",
  "variantes": [
   {
    "id": "triangulito-50",
    "contenido": "Paquete de 50 unidades",
    "etiqueta": "50 u.",
    "precio": 650
   },
   {
    "id": "triangulito-40",
    "contenido": "Paquete de 40 unidades",
    "etiqueta": "40 u.",
    "precio": 600
   }
  ],
  "agotado": true
 },
 {
  "id": "bolita",
  "nombre": "Bolita Fútbol",
  "cat": "pequenos",
  "foto": "img/p03.webp",
  "variantes": [
   {
    "id": "bolita-50",
    "contenido": "Paquete de 50 unidades",
    "etiqueta": "50 u.",
    "precio": 650
   },
   {
    "id": "bolita-40",
    "contenido": "Paquete de 40 unidades",
    "etiqueta": "40 u.",
    "precio": 600
   }
  ],
  "agotado": true
 },
 {
  "id": "misil-25",
  "nombre": "Mini pila / Misil 25 tiros",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 350,
  "foto": "img/p02.webp",
  "agotado": true
 },
 {
  "id": "huevo-dragon",
  "nombre": "Huevo de Dragón",
  "cat": "pequenos",
  "contenido": "Caja",
  "precio": 1800,
  "foto": "img/p08.webp",
  "agotado": true
 },
 {
  "id": "varilla-pito",
  "nombre": "Varilla Pito",
  "cat": "pequenos",
  "contenido": "144 unidades",
  "precio": 1600,
  "foto": "img/p05.webp",
  "agotado": true
 },
 {
  "id": "volcan",
  "nombre": "Fontana Volcán",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 750,
  "foto": "img/p04.webp",
  "agotado": true
 },
 {
  "id": "avecita",
  "nombre": "Avecita pequeña",
  "cat": "pequenos",
  "contenido": "12 unidades",
  "precio": 200,
  "foto": "img/p13.webp",
  "agotado": true
 },
 {
  "id": "aviones",
  "nombre": "Aviones Bumble Bees",
  "cat": "pequenos",
  "contenido": "12 unidades",
  "precio": 200,
  "foto": "img/p07.webp",
  "agotado": true
 },
 {
  "id": "color-flower",
  "nombre": "Color Flower",
  "cat": "pequenos",
  "contenido": "20 unidades",
  "precio": 650,
  "foto": "img/p18.webp",
  "agotado": true
 },
 {
  "id": "happy-boom",
  "nombre": "Happy Boom",
  "cat": "pequenos",
  "contenido": "6 unidades",
  "precio": 350,
  "foto": "img/p21.webp",
  "agotado": true
 },
 {
  "id": "buzz-bang",
  "nombre": "Buzz Bang amarillo",
  "cat": "pequenos",
  "contenido": "3 unidades",
  "precio": 650,
  "foto": "img/p16.webp",
  "agotado": true
 },
 {
  "id": "carrito-loco",
  "nombre": "Carritos Locos",
  "cat": "pequenos",
  "contenido": "2 unidades",
  "precio": 1000,
  "foto": "img/p10.webp",
  "agotado": true
 },
 {
  "id": "perrito",
  "nombre": "Perrito Travieso",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 400,
  "foto": "img/p19.webp",
  "agotado": true
 },
 {
  "id": "fosforito",
  "nombre": "Fosforito Rojo",
  "cat": "pequenos",
  "contenido": "600 unidades",
  "precio": 1000,
  "foto": "img/p27.webp",
  "agotado": true
 },
 {
  "id": "pata-gallina",
  "nombre": "Pata de Gallina",
  "cat": "pequenos",
  "contenido": "100 unidades",
  "precio": 800,
  "foto": "img/p15.webp",
  "agotado": true
 },
 {
  "id": "misil-100",
  "nombre": "Misil 100 tiros",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 1300,
  "foto": "img/p11.webp",
  "agotado": true
 },
 {
  "id": "tanque",
  "nombre": "Tanque de Guerra",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 400,
  "foto": "img/p09.webp",
  "agotado": true
 },
 {
  "id": "magic-ball",
  "nombre": "Magic Ball (vela romana grande)",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 2900,
  "foto": "img/p12.webp",
  "agotado": true
 },
 {
  "id": "cebollita-grande",
  "nombre": "Cebollita grande",
  "cat": "pequenos",
  "contenido": "200 unidades",
  "precio": 800,
  "foto": "img/p17.webp",
  "agotado": true
 },
 {
  "id": "cebollita-pop",
  "nombre": "Cebollita Pop Pop",
  "cat": "pequenos",
  "contenido": "50 unidades",
  "precio": 250,
  "foto": "img/p20.webp",
  "agotado": true
 },
 {
  "id": "space-x",
  "nombre": "Varilla Space X",
  "cat": "pequenos",
  "contenido": "21 unidades",
  "precio": 11000,
  "foto": "img/p14.webp",
  "agotado": true
 },
 {
  "id": "trompo",
  "nombre": "Trompos",
  "cat": "pequenos",
  "contenido": "72 unidades",
  "precio": 2000,
  "foto": "img/p06.webp",
  "agotado": true
 },
 {
  "id": "thunder-daddy",
  "nombre": "Súper Thunder Daddy",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 650,
  "foto": null,
  "agotado": true
 },
 {
  "id": "metralleta-500",
  "nombre": "Metralleta 500 tiros",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 2200,
  "foto": null,
  "agotado": true
 },
 {
  "id": "metralleta-16",
  "nombre": "Metralleta 16 tiros",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 2000,
  "foto": null,
  "agotado": true
 },
 {
  "id": "pirata",
  "nombre": "Pirata",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 250,
  "foto": null,
  "agotado": true
 },
 {
  "id": "mariposa",
  "nombre": "Mariposa grande",
  "cat": "pequenos",
  "contenido": "1 unidad",
  "precio": 800,
  "foto": null,
  "agotado": true
 },
 {
  "id": "c8-grande",
  "nombre": "Caja 8 tiros Grande",
  "cat": "cajas-chicas",
  "contenido": "8 tiros",
  "precio": 1600,
  "foto": "img/p66.webp",
  "agotado": true
 },
 {
  "id": "c16-overlord",
  "nombre": "Caja 16 tiros Overlord",
  "cat": "cajas-chicas",
  "contenido": "16 tiros",
  "precio": 1600,
  "foto": "img/p44.webp",
  "agotado": true
 },
 {
  "id": "c16-jade",
  "nombre": "Caja 16 tiros Jade",
  "cat": "cajas-chicas",
  "contenido": "16 tiros",
  "precio": 1600,
  "foto": "img/p58.webp",
  "agotado": true
 },
 {
  "id": "c16-diamonds",
  "nombre": "Caja 16 tiros Dazzling Diamonds",
  "cat": "cajas-chicas",
  "contenido": "16 tiros",
  "precio": 2600,
  "foto": "img/p81.webp"
 },
 {
  "id": "c16-destino",
  "nombre": "Caja 16 tiros Destino Final",
  "cat": "cajas-chicas",
  "contenido": "16 tiros",
  "precio": 3100,
  "foto": "img/p63.webp"
 },
 {
  "id": "c16-ruby",
  "nombre": "Caja 16 tiros Ruby",
  "cat": "cajas-chicas",
  "contenido": "16 tiros",
  "precio": 3100,
  "foto": "img/p76.webp"
 },
 {
  "id": "c16-cake",
  "nombre": "Caja 16 tiros Cake (alta)",
  "cat": "cajas-chicas",
  "contenido": "16 tiros",
  "precio": 3500,
  "foto": "img/p62.webp"
 },
 {
  "id": "c19-sniper",
  "nombre": "Caja 19 tiros Sniper",
  "cat": "cajas-chicas",
  "contenido": "19 tiros",
  "precio": 2400,
  "foto": "img/p24.webp",
  "agotado": true
 },
 {
  "id": "c19-american",
  "nombre": "Caja 19 tiros American Patriot",
  "cat": "cajas-chicas",
  "contenido": "19 tiros",
  "precio": 3900,
  "foto": "img/p42.webp"
 },
 {
  "id": "c19-homeland",
  "nombre": "Caja 19 tiros Homeland",
  "cat": "cajas-chicas",
  "contenido": "19 tiros",
  "precio": 3900,
  "foto": "img/p71.webp"
 },
 {
  "id": "c19-display",
  "nombre": "Caja 19 tiros Cakes Display (alta)",
  "cat": "cajas-chicas",
  "contenido": "19 tiros",
  "precio": 4700,
  "foto": "img/p26.webp"
 },
 {
  "id": "c25-happy",
  "nombre": "Caja 25 tiros Happy",
  "cat": "cajas-medianas",
  "contenido": "25 tiros",
  "precio": 3900,
  "foto": "img/p52.webp"
 },
 {
  "id": "c25-cake",
  "nombre": "Caja 25 tiros Cake",
  "cat": "cajas-medianas",
  "contenido": "25 tiros",
  "precio": 4700,
  "foto": "img/p80.webp"
 },
 {
  "id": "c25-thunder",
  "nombre": "Caja 25 tiros Thunder Storm",
  "cat": "cajas-medianas",
  "contenido": "25 tiros",
  "precio": 5100,
  "foto": "img/p31.webp"
 },
 {
  "id": "c25-house",
  "nombre": "Caja 25 tiros House Party",
  "cat": "cajas-medianas",
  "contenido": "25 tiros",
  "precio": 5100,
  "foto": "img/p51.webp"
 },
 {
  "id": "c25-enchanted",
  "nombre": "Caja 25 tiros Enchanted Willow (cruzada)",
  "cat": "cajas-medianas",
  "contenido": "25 tiros",
  "precio": 6600,
  "foto": "img/p64.webp"
 },
 {
  "id": "c25-serenade",
  "nombre": "Caja 25 tiros Serenade (alta)",
  "cat": "cajas-medianas",
  "contenido": "25 tiros",
  "precio": 7300,
  "foto": "img/p35.webp",
  "agotado": true
 },
 {
  "id": "c25-gods",
  "nombre": "Caja 25 tiros Gods Thunder (alta)",
  "cat": "cajas-medianas",
  "contenido": "25 tiros",
  "precio": 7300,
  "foto": "img/p30.webp"
 },
 {
  "id": "c25-starburst",
  "nombre": "Caja 25 tiros Starburst (alta)",
  "cat": "cajas-medianas",
  "contenido": "25 tiros",
  "precio": 7300,
  "foto": "img/p37.webp"
 },
 {
  "id": "c25-dream",
  "nombre": "Caja 25 tiros Dream of Warrior (cruzada)",
  "cat": "cajas-medianas",
  "contenido": "25 tiros",
  "precio": 8000,
  "foto": "img/p23.webp"
 },
 {
  "id": "c25-dragon",
  "nombre": "Caja 25 tiros Dragón gigante",
  "cat": "cajas-grandes",
  "contenido": "25 tiros",
  "precio": 20500,
  "foto": "img/p39.webp"
 },
 {
  "id": "c36-fiesta",
  "nombre": "Caja 36 tiros Fiesta",
  "cat": "cajas-medianas",
  "contenido": "36 tiros",
  "precio": 5100,
  "foto": "img/p45.webp"
 },
 {
  "id": "c36-vegas",
  "nombre": "Caja 36 tiros Las Vegas",
  "cat": "cajas-medianas",
  "contenido": "36 tiros",
  "precio": 6600,
  "foto": "img/p56.webp"
 },
 {
  "id": "c36-superparty",
  "nombre": "Caja 36 tiros Súper Party",
  "cat": "cajas-medianas",
  "contenido": "36 tiros",
  "precio": 6600,
  "foto": "img/p57.webp"
 },
 {
  "id": "c36-god",
  "nombre": "Caja 36 tiros God Shows (alta)",
  "cat": "cajas-medianas",
  "contenido": "36 tiros",
  "precio": 8700,
  "foto": "img/p33.webp"
 },
 {
  "id": "c36-cake",
  "nombre": "Caja 36 tiros Cake (alta)",
  "cat": "cajas-medianas",
  "contenido": "36 tiros",
  "precio": 9500,
  "foto": "img/p34.webp"
 },
 {
  "id": "c36-dragon",
  "nombre": "Caja 36 tiros Dragon's Final Show (gigante)",
  "cat": "cajas-grandes",
  "contenido": "36 tiros",
  "precio": 27000,
  "foto": "img/p48.webp"
 },
 {
  "id": "c37-dream",
  "nombre": "Caja 37 tiros Dream Land (gigante)",
  "cat": "cajas-medianas",
  "contenido": "37 tiros",
  "precio": 11000,
  "foto": "img/p60.webp"
 },
 {
  "id": "c37-amazing",
  "nombre": "Caja 37 tiros Amazing Show (gigante)",
  "cat": "cajas-medianas",
  "contenido": "37 tiros",
  "precio": 12500,
  "foto": "img/p49.webp"
 },
 {
  "id": "c48-wizard",
  "nombre": "Caja 48 tiros Wizardkill",
  "cat": "cajas-medianas",
  "contenido": "48 tiros",
  "precio": 13500,
  "foto": "img/p70.webp",
  "agotado": true
 },
 {
  "id": "c49-galaxy",
  "nombre": "Caja 49 tiros Galaxy",
  "cat": "cajas-medianas",
  "contenido": "49 tiros",
  "precio": 6600,
  "foto": "img/p36.webp"
 },
 {
  "id": "c49-celebracion",
  "nombre": "Caja 49 tiros Wedding Celebration",
  "cat": "cajas-medianas",
  "contenido": "49 tiros",
  "precio": 11000,
  "foto": "img/p46.webp"
 },
 {
  "id": "c49-dragonfear",
  "nombre": "Caja 49 tiros Dragon Fear",
  "cat": "cajas-medianas",
  "contenido": "49 tiros",
  "precio": 13500,
  "foto": "img/p40.webp"
 },
 {
  "id": "c49-ambush",
  "nombre": "Caja 49 tiros Ambush Squad",
  "cat": "cajas-grandes",
  "contenido": "49 tiros",
  "precio": 14500,
  "foto": "img/p53.webp"
 },
 {
  "id": "c60-after",
  "nombre": "Caja 60 tiros After Party (cruzada)",
  "cat": "cajas-grandes",
  "contenido": "60 tiros",
  "precio": 15000,
  "foto": "img/p32.webp",
  "agotado": true
 },
 {
  "id": "c70-supercakes",
  "nombre": "Caja 70 tiros Super Cakes (gigante)",
  "cat": "cajas-grandes",
  "contenido": "70 tiros",
  "precio": 18000,
  "foto": "img/p28.webp"
 },
 {
  "id": "c100-bigred",
  "nombre": "Caja 100 tiros Big Red One",
  "cat": "cajas-grandes",
  "contenido": "100 tiros",
  "precio": 13500,
  "foto": "img/p67.webp"
 },
 {
  "id": "c100-sky",
  "nombre": "Caja 100 tiros Sky Bloom",
  "cat": "cajas-grandes",
  "contenido": "100 tiros",
  "precio": 14500,
  "foto": "img/p25.webp"
 },
 {
  "id": "c100-ghost",
  "nombre": "Caja 100 tiros The Ghost (grande)",
  "cat": "cajas-grandes",
  "contenido": "100 tiros",
  "precio": 23000,
  "foto": "img/p43.webp"
 },
 {
  "id": "c100-ultimate",
  "nombre": "Caja 100 tiros Ultimate Party (gigante)",
  "cat": "cajas-grandes",
  "contenido": "100 tiros",
  "precio": 23000,
  "foto": "img/p69.webp"
 },
 {
  "id": "c100-wedding",
  "nombre": "Caja 100 tiros Wedding Effects (gigante)",
  "cat": "cajas-grandes",
  "contenido": "100 tiros",
  "precio": 24500,
  "foto": "img/p54.webp"
 },
 {
  "id": "c100-wonderful",
  "nombre": "Caja 100 tiros Wonderful (gigante)",
  "cat": "cajas-grandes",
  "contenido": "100 tiros",
  "precio": 24500,
  "foto": "img/p65.webp"
 },
 {
  "id": "c120-bignight",
  "nombre": "Caja 120 tiros Big Night (alta)",
  "cat": "cajas-grandes",
  "contenido": "120 tiros",
  "precio": 27000,
  "foto": "img/p41.webp"
 },
 {
  "id": "c138-london",
  "nombre": "Caja 138 tiros London (cruzada, alta)",
  "cat": "cajas-grandes",
  "contenido": "138 tiros",
  "precio": 30500,
  "foto": "img/p78.webp"
 },
 {
  "id": "c150-nightwolf",
  "nombre": "Caja 150 tiros Night Wolf (alta)",
  "cat": "show",
  "contenido": "150 tiros",
  "precio": 31500,
  "foto": "img/p55.webp"
 },
 {
  "id": "c168",
  "nombre": "Caja 168 tiros",
  "cat": "show",
  "contenido": "168 tiros",
  "precio": 23000,
  "foto": "img/p61.webp"
 },
 {
  "id": "c200-cake",
  "nombre": "Caja 200 tiros Cake (cruzada)",
  "cat": "show",
  "contenido": "200 tiros",
  "precio": 37500,
  "foto": "img/p47.webp"
 },
 {
  "id": "c200-titan",
  "nombre": "Caja 200 tiros Titán (combinada)",
  "cat": "show",
  "contenido": "200 tiros",
  "precio": 39500,
  "foto": "img/p79.webp"
 },
 {
  "id": "c228-mega",
  "nombre": "Caja 228 tiros Mega Show (cruzada)",
  "cat": "show",
  "contenido": "228 tiros",
  "precio": 42000,
  "foto": "img/p38.webp",
  "agotado": true
 },
 {
  "id": "c300-crazy",
  "nombre": "Caja 300 tiros Crazy Shows",
  "cat": "show",
  "contenido": "300 tiros",
  "precio": 43000,
  "foto": "img/p74.webp",
  "agotado": true
 },
 {
  "id": "c500-killer",
  "nombre": "Caja 500 tiros Killer Shows",
  "cat": "show",
  "contenido": "500 tiros",
  "precio": 58500,
  "foto": "img/p50.webp"
 }
];

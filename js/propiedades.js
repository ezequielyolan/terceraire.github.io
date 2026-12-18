// CS -> Casa
// LT -> Lote / Terreno
// CB -> Cabaña
// DP -> Departamento
// HT -> Hectárea
// CM -> Campo
// CH -> Complejo Habitacional
// LC -> Local

// Ej: CS-001 | Casa en Balcones de Balcarce, Cortaderas
// CH-001 | PROPIEDAD C/ 8 UNIDADES, Juana Koslay
// Etc, etc.

const listaPropiedades = [
{
    id: "CS-001",
    titulo: "Casa en Balcones de Balcarce",
    tipo: "casa",
    operacion: "venta",
    zona: "Cortaderas",
    moneda: "USD",
    valorNum: 45000,
    precioTexto: "USD 45.000",
    ambientes: "3 Ambientes",
    dormitorios: 2,
    banos: 1,
    superficie: "3.627 m²",
    superficieCubierta: "60 m²",
    cochera: "Sí",
    antiguedad: "Excelente estado",
    extras: ["cochera", "parrilla", "patio", "mascotas"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3608.400579679773!2d-65.01786799999999!3d-32.548322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDMyJzU0LjAiUyA2NcKwMDEnMDQuMyJX!5e1!3m2!1sen!2sar!4v1794095466841!5m2!1sen!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/CS/CS-001/cs00101.jpg",
      "props/CS/CS-001/cs00102.jpg",
      "props/CS/CS-001/cs00103.jpg",
      "props/CS/CS-001/cs00104.jpg",
      "props/CS/CS-001/cs00105.jpg",
      "props/CS/CS-001/cs00106.jpg"
    ],
    descripcion: `VENTA | CASA BALCONES DE BALCARCE - CORTADERAS, SAN LUIS
⁣
🌳 𝗠𝗮́𝘀 𝗱𝗲 𝟯.𝟲𝟬𝟬 𝗺² 𝗱𝗲 𝗲𝘀𝗽𝗮𝗰𝗶𝗼 𝘃𝗲𝗿𝗱𝗲 𝘆 𝘂𝗻𝗮 𝗰𝗮𝘀𝗮 𝗹𝗶𝘀𝘁𝗮 𝗽𝗮𝗿𝗮 𝗱𝗶𝘀𝗳𝗿𝘂𝘁𝗮𝗿.⁣
⁣
En Balcones de Balcarce, Cortaderas, te presentamos esta propiedad que combina amplitud, naturaleza y comodidad en un mismo lugar.⁣
⁣
Se encuentra sobre un amplio lote esquina de 3.627 m², totalmente parquizado y con abundante arboleda autóctona, que ofrece un entorno verde, agradable y con amplios espacios de sombra.⁣
⁣
🏡 La propiedad cuenta con una vivienda prefabricada de 60 m² que se entrega equipada y amoblada, y dispone de:⁣
⁣
☑️Cocina comedor equipada.⁣
☑️Dos dormitorios amoblados.⁣
☑️Baño completo.⁣
☑️Galería de 3 x 9 metros con toldos enrollables.⁣
☑️Pequeño altillo para guardado.⁣
⁣
Además, dispone de salamandra, termotanque, cámara séptica, Wi-Fi, DirecTV y asador.⁣
⁣
El terreno está completamente alambrado, cuenta con tranquera de acceso y la propiedad está lista para habitar.
`
  },
{
    id: "LT-001",
    titulo: "Lotes en Villa Larca (500 m²) precio contado o financiado.",
    tipo: "lote",
    destacada: true,
    operacion: "venta",
    zona: "Villa Larca",
    moneda: "USD",
    valorNum: 15000,
    precioTexto: "USD 15.000",
    ambientes: "Lote / Terreno",
    superficie: "500 m²",
    extras: ["patio"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3605.7305050413893!2d-64.97903338851951!3d-32.614687473622915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d2566c84077fe9%3A0xcd6378a03bf6b93b!2s92PF%2B4CF%2C%20Villa%20Larca%2C%20San%20Luis!5e1!3m2!1sen!2sar!4v1794103209718!5m2!1sen!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/LT/LT-001/lt00101.jpg",
      "props/LT/LT-001/lt00102.jpg",
      "props/LT/LT-001/lt00103.jpg",
      "props/LT/LT-001/lt00104.jpg",
      "props/LT/LT-001/lt00105.jpg"

    ],
    descripcion: `🌄 𝗟𝗢𝗧𝗘𝗦 𝗘𝗡 𝗩𝗘𝗡𝗧𝗔 | 𝗩𝗜𝗟𝗟𝗔 𝗟𝗔𝗥𝗖𝗔  𝗦𝗔𝗡 𝗟𝗨𝗜𝗦⁣
⁣
Una oportunidad para construir o invertir en un entorno privilegiado, con hermosas vistas a las Sierras de los Comechingones.⁣
⁣
📍 Ubicados en Villa Larca, a solo 500 metros de la Ruta Provincial N.º 1.⁣
⁣
Características:⁣
⁣
Lotes de 500 m² y 900 m².⁣
Servicios de agua y luz.⁣
Excelente vista a las sierras.⁣
Documentación al día.⁣
Listos para escriturar.⁣
⁣
También disponibles con financiación: anticipo y cuotas.⁣
⁣
Un lugar para proyectar tu próxima inversión o hacer realidad tu propio espacio en las sierras.⁣
⁣
Consultanos para conocer más detalles y coordinar una visita.⁣`
  },
{
    id: "CH-001",
    titulo: "Complejo de 8 Departamentos en Juana Koslay",
    tipo: "complejo",
    destacada: true,
    operacion: "venta",
    zona: "Juana Koslay",
    moneda: "USD",
    valorNum: 250000,
    precioTexto: "USD 250.000",
    ambientes: "8 Unidades",
    superficie: "866,64 m²",
    superficieCubierta: "866,64 m²",
    extras: ["patio"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d868.8344755578202!2d-66.2397650714887!3d-33.25799899833477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzPCsDE1JzI4LjgiUyA2NsKwMTQnMjAuOCJX!5e1!3m2!1sen!2sar!4v1794148244333!5m2!1sen!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/CH/CH-001/ch00101.jpeg",
      "props/CH/CH-001/ch00102.jpeg",
      "props/CH/CH-001/ch00103.jpeg",
      "props/CH/CH-001/ch00104.jpeg",
      "props/CH/CH-001/ch00105.jpeg",
      "props/CH/CH-001/ch00106.jpeg"
    ],
    descripcion: `🏡 𝗨𝗻𝗮 𝗽𝗿𝗼𝗽𝗶𝗲𝗱𝗮𝗱 𝗰𝗼𝗻 𝗺𝘂́𝗹𝘁𝗶𝗽𝗹𝗲𝘀 𝗽𝗼𝘀𝗶𝗯𝗶𝗹𝗶𝗱𝗮𝗱𝗲𝘀 𝗲𝗻 𝗝𝘂𝗮𝗻𝗮 𝗞𝗼𝘀𝗹𝗮𝘆 - 𝗦𝗮𝗻 𝗟𝘂𝗶𝘀⁣
⁣
Ubicada en una zona estratégica de Juana Koslay, este inmueble reúne una superficie de 866,64 m² y ocho unidades distribuidas dentro del predio; una alternativa interesante para quienes buscan una propiedad con espacios independientes.⁣
⁣
Características principales:⁣
8 departamentos, en su mayoría de 2 ambientes.⁣
Depósito tipo obrador.⁣
Predio de 866,64 m².⁣
A solo 50 metros del acceso asfaltado.⁣
Papeles al día. Escrituración inmediata.⁣
⁣
Su ubicación permite una conexión ágil con San Luis capital, Potrero de los Funes, el dique Cruz de Piedra y otros puntos de interés de la zona.⁣
⁣
Una excelente oportunidad para conocer y evaluar de acuerdo con tus planes y objetivos de inversión.⁣ ⁣
⁣
📩 ¿Querés más información o coordinar una visita? Escribinos y te contamos los detalles.⁣`
  },
{
    id: "CS-002",
    titulo: "A ESTRENAR | Casa en Cortaderas - CON FINANCIACIÓN⁣⁣",
    tipo: "casa",
    destacada: true,
    operacion: "venta",
    zona: "Cortaderas",
    moneda: "USD",
    valorNum: 56000,
    precioTexto: "USD 56.000",
    ambientes: "3 Ambientes",
    dormitorios: 2,
    banos: 1,
    superficie: "330 m²",
    superficieCubierta: "65 m²",
    extras: ["patio"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d736.8427688294827!2d-64.99645562745324!3d-32.50388524328851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDMwJzE0LjciUyA2NMKwNTknNDUuOSJX!5e1!3m2!1ses!2sar!4v1794150034727!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/CS/CS-002/cs00201.jpeg",
      "props/CS/CS-002/cs00202.jpeg",
      "props/CS/CS-002/cs00203.jpeg",
      "props/CS/CS-002/cs00204.jpeg",
      "props/CS/CS-002/cs00205.jpeg",
      "props/CS/CS-002/cs00206.jpeg"
    ],
    descripcion: `VENTA | CASA A ESTRENAR EN CORTADERAS, SAN LUIS
⁣
✨ ¿Qué ofrece esta propiedad?⁣⁣
• 65 m² cubiertos sobre un terreno de 330 m².⁣⁣
• 2 habitaciones y baño.⁣⁣
• Cocina-comedor equipada con bajo mesada, mesada y bacha.⁣⁣
• Termotanque.⁣⁣
• Sector exterior para lavadero.⁣⁣
• Terreno llano y patio arbolado.⁣⁣
• Servicios de agua y luz. Impuestos al día. Listos para escriturar.⁣⁣
⁣⁣
📍 A solo 3 cuadras de la plaza principal de Cortaderas y a 15 minutos de la Villa de Merlo.⁣⁣
⁣⁣
💰 Opción con financiación disponible: USD 30.000 de anticipo y 30 cuotas de USD 1.000.⁣⁣
⁣⁣
Si estás buscando tu lugar en las sierras o pensás en una propiedad para comenzar una nueva etapa, quizás valga la pena conocerla.`
  },
{
    id: "CS-003",
    titulo: "Casa en Cortaderas con anticipo y cuotas",
    tipo: "casa",
    operacion: "venta",
    zona: "Cortaderas",
    moneda: "USD",
    valorNum: 60000,
    precioTexto: "USD 60.000",
    ambientes: "3 Ambientes",
    dormitorios: 2,
    banos: 1,
    superficie: "409 m²",
    superficieCubierta: "68,10 m²",
    extras: ["patio"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1042.0699893753094!2d-64.99498334278849!3d-32.50242232738384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDMwJzA4LjkiUyA2NMKwNTknNDEuMiJX!5e1!3m2!1ses!2sar!4v1794150675218!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/CS/CS-003/cs00301.jpg",
      "props/CS/CS-003/cs00302.jpg",
      "props/CS/CS-003/cs00303.jpg",
      "props/CS/CS-003/cs00304.jpg",
      "props/CS/CS-003/cs00305.jpg",
      "props/CS/CS-003/cs00306.jpg"
    ],
    descripcion: `VENTA | CASA EN CORTADERAS, SAN LUIS - FINANCIACIÓN EN DÓLARES
⁣
🏡 ¿Buscás tu casa propia? Podés tenerla con cuotas fijas en dólares en Cortaderas, San Luis.⁣
⁣
Esta vivienda cuenta con espacios funcionales, un patio parquizado con vista a las sierras y una propuesta de financiación ideal para evaluar tu compra.⁣
⁣
✓ ¿Qué tiene para ofrecerte?⁣
• 72 m² totales: 68,10 m² cubiertos y 3,90 m² semicubiertos.⁣
• Terreno de 409 m², parquizado y delimitado con alambrado romboidal y puerta tranquera.⁣
• 2 habitaciones.⁣
• Baño instalado con vanitory.⁣
• Cocina-comedor con bajo mesada.⁣
• Termotanque de 65 litros.⁣
• Lavadero exterior techado.⁣
• Gabinete para dos tubos grandes de gas y conexión prevista para un futuro servicio.⁣
⁣
Además, cuenta con servicios de agua, luz e impuestos al día. Escrituración inmediata.⁣
⁣
✓ ¿Cómo podés comprarla?⁣
💰 Precio contado: USD 60.000 (Se escuchan ofertas de contado).⁣
Opción de financiación: Anticipo de USD 30.000 + 30 cuotas de USD 1.000.`
  },
{
    id: "LT-002",
    titulo: "Lotes en Cortaderas con Anticipo y Cuotas",
    tipo: "lote",
    operacion: "venta",
    zona: "Cortaderas",
    moneda: "USD",
    valorNum: 14000,
    precioTexto: "USD 14.000",
    ambientes: "Lote / Terreno",
    superficie: "500 m²",
    extras: ["patio"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3474.5472311004523!2d-65.001239!3d-32.499184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDI5JzU3LjEiUyA2NcKwMDAnMDQuNSJX!5e1!3m2!1ses!2sar!4v1794154835592!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/LT/LT-002/lt00201.jpg",
      "props/LT/LT-002/lt00202.jpg",
      "props/LT/LT-002/lt00203.jpg"
    ],
    descripcion: `Estos lotes de 500 m² pueden ser una buena alternativa para empezar a darle forma a tu proyecto, en una ubicación que combina vistas panorámicas a las Sierras de los Comechingones y cercanía al centro del pueblo.⁣
⁣
📌Ubicación y características:⁣
 ✓Lotes de 500 m².⁣
✓Servicios de agua y luz funcionando.
✓A 500 metros de la calle asfaltada de ingreso al pueblo.⁣
✓A 1.000 metros de la plaza principal.⁣
✓Vista panorámica a las Sierras de los Comechingones.⁣
✓Listos para escriturar⁣
⁣
¿Preferís financiar la compra? Tenemos opciones con anticipo y cuotas. ⁣
⁣
📩 Escribinos para conocer más detalles y evaluar cuál de los lotes se adapta mejor a tu proyecto.⁣⁣`
  },
{
    id: "CS-004",
    titulo: "Casa EN VENTA AMOBLADA en Cortaderas⁣",
    tipo: "casa",
    operacion: "venta",
    zona: "Cortaderas",
    moneda: "USD",
    valorNum: 38000,
    precioTexto: "USD 38.000",
    ambientes: "2 Ambientes",
    dormitorios: 1,
    banos: 1,
    superficie: "1.090 m²",
    superficieCubierta: "41 m²",
    extras: ["patio", "parrilla", "cochera"],
    mapaHtml: '',
    imagenes: [
      "props/CS/CS-004/cs00401.jpg",
      "props/CS/CS-004/cs00402.jpg",
      "props/CS/CS-004/cs00403.jpg",
      "props/CS/CS-004/cs00404.jpg",
      "props/CS/CS-004/cs00405.jpg"
    ],
    descripcion: `Una propiedad para quienes buscan tranquilidad, espacio y la comodidad de contar con una casa amoblada.⁣
⁣
Ubicada a 14 cuadras de la Ruta 1, a la altura del km 17 y cerca del acceso al pueblo. Cuenta con una superficie cubierta de 41 m² sobre un amplio lote esquina de 1.090 m².⁣
⁣
La vivienda dispone de:⁣
⁣
✓1 dormitorio.⁣
✓Cocina-comedor.⁣
✓Baño.⁣
✓Galería y cochera.⁣
⁣
El terreno se encuentra alambrado con cinco hilos y desmalezado. Cuenta con servicios de agua y luz.⁣
⁣
Documentación en regla: escritura e impuestos al día.⁣
⁣
Una oportunidad para disfrutar de Cortaderas y su entorno natural.⁣
⁣
📩 Consultanos para recibir más información o coordinar una visita.⁣`
  },
{
    id: "DP-001",
    titulo: "Monoambiente en Carpintería.⁣",
    tipo: "departamento",
    destacada: true,
    operacion: "alquiler",
    zona: "Carpintería",
    moneda: "ARS",
    valorNum: 325000,
    precioTexto: "ARS 325.000",
    ambientes: "1 Ambientes",
    dormitorios: 1,
    banos: 1,
    superficie: " ",
    superficieCubierta: "25 m²",
    extras: [""],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d877.1892567660198!2d-65.01143540166844!3d-32.4082611496484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDI0JzI5LjciUyA2NcKwMDAnMzguOSJX!5e1!3m2!1ses!2sar!4v1794417273043!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/DP/DP-001/dp00101.jpg",
      "props/DP/DP-001/dp00102.jpg",
      "props/DP/DP-001/dp00103.jpg",
      "props/DP/DP-001/dp00104.jpg",
      "props/DP/DP-001/dp00105.jpg"
    ],
    descripcion: `Si buscás un espacio propio, funcional y cerca de todo, esta puede ser una buena opción.⁣
⁣
📌Monoambientes en planta alta, ubicados a pocos metros de la plaza principal de Carpintería.⁣
⁣
Características:⁣
✓25 m² ⁣
✓En planta alta.⁣
✓Ideales para una persona sola.⁣
✓Excelente ubicación, a pasos del centro.⁣
⁣
Requisitos de ingreso:⁣
⁣
* 1 mes de alquiler por adelantado.⁣
* 1 mes de depósito.⁣
* 1 mes de contrato.
⁣
📲 Consultanos para conocer más detalles y coordinar una visita.⁣⁣`
  },
{
    id: "LC-001",
    visible: false, // Oculto temporalmente mientras se repara
    titulo: "Locales en ALQUILER en Carpintería⁣",
    tipo: "local",
    destacada: true,
    operacion: "alquiler",
    zona: "Carpintería",
    moneda: "ARS",
    valorNum: 280000,
    precioTexto: "ARS 280.000",
    ambientes: "1 Ambientes",
    dormitorios: 0,
    banos: 1,
    superficie: "",
    superficieCubierta: "25 m²",
    extras: ["patio"],
    mapaHtml: '',
    imagenes: [
      "props/LC/LC-001/lc00101.jpeg",
      "props/LC/LC-001/lc00102.jpg",
      "props/LC/LC-001/lc00103.jpg",
      "props/LC/LC-001/lc00104.jpg",
      "props/LC/LC-001/lc00105.jpg"
    ],
    descripcion: `Una oportunidad para desarrollar tu actividad o encontrar un espacio propio en una ubicación práctica y cercana al centro de Carpintería.⁣
⁣
📌Ubicados a solo 3 cuadras de la plaza principal, en dirección a las sierras, estos locales ofrecen distintas posibilidades de uso:⁣
⁣
✓25 m² cubiertos.⁣
✓Pequeño patio privado.⁣
✓Aptos para local comercial, oficina o vivienda tipo monoambiente.⁣
⁣
Requisitos de ingreso:⁣
⁣
* 1 mes de depósito.⁣
* 1 mes de honorarios/contrato.⁣
* 1 mes de alquiler por adelantado.⁣
⁣
📲 Consultanos para conocer más detalles y coordinar una visita.⁣⁣`
  },
{
    id: "CS-005",
    titulo: "Casa EN VENTA EN CORTADERAS c/ piscina⁣",
    tipo: "casa",
    operacion: "venta",
    zona: "Cortaderas",
    moneda: "USD",
    valorNum: 79000,
    precioTexto: "USD 79.000",
    ambientes: "4 Ambientes",
    dormitorios: 2,
    banos: 1,
    superficie: "1.440 m²",
    superficieCubierta: "99 m²",
    extras: ["patio", "parrilla", "cochera", "mascotas", "pileta"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3505.75475901872!2d-65.00237299999999!3d-32.485406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDI5JzA3LjUiUyA2NcKwMDAnMDguNSJX!5e1!3m2!1ses!2sar!4v1794425125971!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/CS/CS-005/cs00501.jpg",
      "props/CS/CS-005/cs00502.jpg",
      "props/CS/CS-005/cs00503.jpg",
      "props/CS/CS-005/cs00504.jpg",
      "props/CS/CS-005/cs00505.jpg"
    ],
    descripcion: `En Cortaderas, a pocos metros de la Ruta Provincial N.º 1, te presentamos esta propiedad que combina amplitud, comodidad y espacios pensados para disfrutar.⁣
⁣
Ubicada sobre un lote de 1.440 m², cuenta con una vivienda de 99 m² cubiertos y 33 m² semicubiertos, distribuidos en:⁣
⁣
✓Dos habitaciones.⁣
✓Amplio baño con ventiluz de doble abertura.⁣
✓Living.⁣
✓Cocina comedor con amplias ventanas.⁣
✓Un ambiente adicional, ideal para utilizar como taller, espacio de trabajo o dormitorio.⁣
⁣
🏡Además, cuenta con un departamento adosado a la vivienda, con acceso independiente, compuesto por un ambiente y baño propio. Una alternativa que amplía las posibilidades de uso de la propiedad.⁣
⁣
🌿 𝗣𝗮𝗿𝗮 𝗱𝗶𝘀𝗳𝗿𝘂𝘁𝗮𝗿 𝗮𝗹 𝗮𝗶𝗿𝗲 𝗹𝗶𝗯𝗿𝗲:⁣
⁣
✓Piscina de 8 x 3,50 metros con iluminación.⁣
✓Galería y cochera.⁣
✓Parrilla con mesa y banco de cemento.⁣
⁣
📍 Ubicación: Cortaderas, a 250 metros de Ruta Provincial N.º 1, km 16/17.⁣
⁣
Una propiedad con espacios versátiles, ambientes independientes y todo lo necesario para disfrutar del entorno serrano.⁣
⁣
🙌Contactanos para recibir más información o coordinar una visita.⁣⁣`
  },
{
    id: "LT-003",
    titulo: "LOTE ESQUINA en Carpintería. Ubicación céntrica + plano aprobado. CON FINANCIACIÓN",
    tipo: "lote",
    operacion: "venta",
    zona: "Carpintería",
    moneda: "USD",
    valorNum: 23000,
    precioTexto: "USD 23.000",
    ambientes: "Lote / Terreno",
    superficie: "400 m²",
    extras: ["patio"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3508.744242597531!2d-65.006925!3d-32.40859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDI0JzMwLjkiUyA2NcKwMDAnMjQuOSJX!5e1!3m2!1ses!2sar!4v1794691671774!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/LT/LT-003/lt00301.jpg",
      "props/LT/LT-003/lt00302.jpg",
      "props/LT/LT-003/lt00303.jpg",
      "props/LT/LT-003/lt00304.jpg",
    ],
    descripcion: `Una excelente oportunidad para quienes buscan construir en una zona céntrica, con buenos accesos y cerca de los principales puntos de Carpintería - San Luis.
⁣
📍 Ubicación: lote esquina de 400 m², a:⁣
⁣
* 1 cuadra de Pedro Ponce (asfalto).⁣
* 3 cuadras de la avenida principal.⁣
* 5 cuadras de la plaza.⁣
⁣
Características del terreno:⁣
⁣
✓16 m de frente al Este x 28 m de frente al Sur.⁣
✓Plano aprobado para construir una vivienda de 55 m² cubiertos y 15 m² semicubiertos.⁣
✓Pilar de luz instalado (sin conexión).⁣
✓Terreno desmalezado, semialambrado y arbolado.⁣
⁣
👌Además, cuenta con el servicio de Rentas abonado por todo el año 2026.⁣
⁣
Posibilidad de financiación con una entrega del 50%.⁣
⁣
🤝Contactanos para recibir más información o coordinar una visita.⁣⁣⁣`
  },
{
    id: "CS-006",
    estado: "alquilada",
    titulo: "ALQUILER | CASA EN CORTADERAS - SAN LUIS",
    tipo: "casa",
    operacion: "alquiler",
    zona: "Cortaderas",
    moneda: "ARS",
    valorNum: 450000,
    precioTexto: "ARS 450.000",
    ambientes: "3 Ambientes",
    dormitorios: 2,
    banos: 1,
    superficie: "330 m²",
    superficieCubierta: "65 m²",
    extras: ["patio", "mascotas"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3505.0293617565053!2d-64.99625999999999!3d-32.504021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDMwJzE0LjUiUyA2NMKwNTknNDYuNSJX!5e1!3m2!1ses!2sar!4v1794694004355!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/CS/CS-006/cs00601.jpg",
      "props/CS/CS-006/cs00602.jpg",
      "props/CS/CS-006/cs00603.jpg",
      "props/CS/CS-006/cs00604.jpg",
      "props/CS/CS-006/cs00605.jpg",
      "props/CS/CS-006/cs00606.jpg",
      "props/CS/CS-006/cs00607.jpg"
    ],
    descripcion: `Vivienda de 65 m2 en terreno de 330 m2⁣
⁣
Cuenta con:⁣
✓2 habitaciones⁣
✓cocina comedor⁣
✓baño ⁣
✓patio⁣
⁣
📌Ubicada en Cortaderas centro. A pocas cuadras de la plaza principal. ⁣
⁣
📄Contrato a 1 año con aumento cuatrimestral por IPC.⁣
▫️Precio inicial: $500.000⁣
⁣
Requisitos para ingresar: ⁣
✓mes de anticipo⁣
✓mes de depósito ⁣
✓mes de contrato inmobiliario.⁣
⁣
✉️Escribinos para agendar una visita.⁣⁣`
  },
{
    id: "CB-001",
    titulo: "CABAÑAS EN ALQUILER TURÍSTICO. CORTADERAS - SAN LUIS",
    tipo: "cabaña",
    operacion: "alquiler",
    zona: "Cortaderas",
    moneda: "ARS",
    ambientes: "",
    superficie: "",
    superficieCubierta: "",
    valorNum: null,
    precioTexto: "A consultar",
    extras: ["patio", "mascotas", "pileta", "parrilla", "cochera"],
    mapaHtml: '',
    imagenes: [
      "props/CB/CB-001/cb00101.jpg",
      "props/CB/CB-001/cb00102.jpg",
      "props/CB/CB-001/cb00103.jpg",
      "props/CB/CB-001/cb00104.jpg",
      "props/CB/CB-001/cb00105.jpg"
    ],
    descripcion: `En Cortaderas, del lado de las sierras, encontrás estas cabañas rodeadas de naturaleza, en un predio de más de una hectárea atravesado por el arroyo Benítez.⁣
⁣
Un entorno ideal para disfrutar en pareja, en familia o con amigos.⁣
⁣
🏡 Cabañas totalmente equipadas para 2, 4 y 7 personas.⁣
⁣
- Servicios y comodidades:⁣
✔️ Cochera cubierta.⁣
✔️ Asador exclusivo.⁣
✔️ Piscina.⁣
✔️ TV satelital y WiFi.⁣
✔️ Senderos internos para recorrer el predio y acceder al arroyo.⁣
✔️ Bajada al arroyo Benítez.⁣
⁣
🌄 Disfrutá de las vistas a las sierras, el contacto con la naturaleza y la tranquilidad de un entorno único.⁣
⁣
Tu próxima escapada puede empezar acá.⁣
⁣
📲 Consultanos por disponibilidad y tarifas.⁣⁣`
  },
{
    id: "CS-007",
    titulo: "Casa con amplio terreno en Carpintería",
    tipo: "casa",
    operacion: "venta",
    zona: "Carpintería",
    moneda: "USD",
    valorNum: 60000,
    precioTexto: "USD 60.000",
    ambientes: "3 Ambientes",
    dormitorios: 2,
    banos: 1,
    superficie: "1.998,86 m²",
    superficieCubierta: "84 m²",
    extras: ["patio", "mascotas", "cochera"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3508.7090211403056!2d-65.04649692435297!3d-32.40949597381932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDI0JzM0LjIiUyA2NcKwMDInMzguMSJX!5e1!3m2!1ses!2sar!4v1795897008665!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/CS/CS-007/cs00701.jpg",
      "props/CS/CS-007/cs00702.jpg",
      "props/CS/CS-007/cs00703.jpg",
      "props/CS/CS-007/cs00704.jpg",
      "props/CS/CS-007/cs00705.jpg",
      "props/CS/CS-007/cs00706.jpg",
      "props/CS/CS-007/cs00707.jpg"
    ],
    descripcion: `Una propiedad que combina comodidad, funcionalidad y espacio para disfrutar del entorno.⁣
⁣
📍 Ubicada en Carpintería - San Luis⁣
⁣
Características de la propiedad:⁣
⁣
✓2 habitaciones.⁣
✓Cocina.⁣
✓Living-comedor con cielo raso de Durlock.⁣
✓Baño.⁣
✓Mesadas de granito Negro Brasil en cocina y baño, con bajo mesada.⁣
✓Cuarto de herramientas o depósito de aproximadamente 12 m².⁣
✓Cochera techada de aproximadamente 20 m².⁣
✓Deck en el ingreso.⁣
⁣
Superficies:⁣
⁣
•Terreno: 1.998,86 m².⁣
•Superficie cubierta: 84 m² (más cochera).⁣
⁣
La vivienda está construida en block vibrado y el terreno cuenta con cerramiento perimetral de tejido romboidal.⁣

Se vende sin muebles.⁣
⁣
📲 ¿Querés conocer más sobre esta propiedad o coordinar una visita? Contactanos.⁣⁣⁣`
  },
{
    id: "LT-004",
    titulo: "LOTE en Carpintería. CON FINANCIACIÓN",
    tipo: "lote",
    operacion: "venta",
    zona: "Carpintería",
    moneda: "USD",
    valorNum: 23000,
    precioTexto: "USD 23.000",
    ambientes: "Lote / Terreno",
    superficie: "1.000 m²",
    extras: ["patio"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1754.5055520618325!2d-65.01099112367923!3d-32.40172499767673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDI0JzA2LjIiUyA2NcKwMDAnMzYuOCJX!5e1!3m2!1ses!2sar!4v1795897544233!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/LT/LT-004/lt00401.jpg",
      "props/LT/LT-004/lt00402.jpg",
      "props/LT/LT-004/lt00403.jpg",
    ],
    descripcion: `Un terreno de 1.000 m² en una ubicación estratégica, con vistas hacia las sierras y espacio para proyectar tu próximo hogar o inversión.⁣
⁣
📍 Ubicación: Carpintería, a solo 2 cuadras de Ruta 1 y 6 cuadras de la rotonda de ingreso al centro.⁣
⁣
Características del terreno:⁣
⁣
✓Superficie total: 1.000 m² (16,29 x 60,42 m).⁣
✓Terreno desmalezado y con arboleda.⁣
✓Frente orientado al este, con vistas hacia las sierras.⁣
✓Lateral norte alambrado, con vecinos permanentes en el sector.⁣
✓Servicios de luz y agua disponibles en la puerta para solicitar su conexión.⁣
⁣
¡Opción de financiación!⁣
Entrega del 50% y saldo a convenir.⁣⁣⁣⁣`
  },
{
    id: "LT-005",
    titulo: "LOTE en Carpintería arriba.",
    tipo: "lote",
    operacion: "venta",
    zona: "Carpintería",
    moneda: "USD",
    valorNum: 37000,
    precioTexto: "USD 37.000",
    ambientes: "Lote / Terreno",
    superficie: "1.600 m²",
    extras: ["patio"],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3508.3973067728093!2d-64.99294992435233!3d-32.4175129738157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDI1JzAzLjEiUyA2NMKwNTknMjUuNCJX!5e1!3m2!1ses!2sar!4v1795898141987!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/LT/LT-005/lt00501.jpg",
      "props/LT/LT-005/lt00502.jpg",
      "props/LT/LT-005/lt00503.jpg",
    ],
    descripcion: `Un amplio terreno en una ubicación privilegiada, ideal para quienes buscan espacio, tranquilidad y un entorno natural para proyectar.⁣
⁣
📍 Ubicación: Carpintería Arriba, sobre Av. Mandarinos, calle asfaltada que conduce hacia las sierras.⁣
⁣
Características del terreno:⁣
⁣
>Superficie total: 1.600 m² (20 x 80 m).⁣
>Terreno desmalezado.⁣
>Alambrado perimetral.⁣
>Cuenta con tranquera de acceso.⁣
⁣
Opciones de compra:⁣
⁣
>Se escuchan propuestas de contado.⁣
>Financiación con una entrega del 50%.⁣
⁣
📲 Para más información o coordinar una visita, contactanos.⁣⁣`
  },
{
    id: "LT-006",
    titulo: "LOTE EN VENTA | BALCARCE – CORTADERAS⁣",
    tipo: "lote",
    operacion: "venta",
    zona: "Cortaderas",
    moneda: "USD",
    valorNum: 8500,
    precioTexto: "USD 8.500",
    ambientes: "Lote / Terreno",
    superficie: "1.007 m²",
    extras: ["patio"],
    mapaHtml: '',
    imagenes: [
      "props/LT/LT-006/lt00601.jpg",
      "props/LT/LT-006/lt00602.jpg",
      "props/LT/LT-006/lt00603.jpg",
    ],
    descripcion: `Un terreno de esquina, en un entorno tranquilo y con vistas a las sierras. Una buena oportunidad para quienes buscan un espacio donde construir o invertir en una zona rodeada de naturaleza.⁣
⁣
📍 Ubicación: Loteo Tierra Soñada, Balcarce, Cortaderas. A 5 km de Ruta 1 y del ingreso al Dique Piscu Yaco.⁣
⁣
Características del lote:⁣
⁣
✓Superficie total: 1.007 m².⁣
✓Lote en esquina, con 27 m de frente al este y 28,50 m al norte.⁣
✓Terreno desmalezado.⁣
✓Postes colocados para continuar con el alambrado.⁣
✓Servicios de agua y luz disponibles.⁣
✓Entorno tranquilo, con vecinos y vistas a las sierras.⁣
⁣
📲 Para más información o coordinar una visita, contactanos.⁣⁣⁣`
  },
{
    id: "DP-002",
    estado: "alquilada",
    titulo: "ALQUILER en Carpintería a una cuadra de la plaza⁣",
    tipo: "departamento",
    operacion: "alquiler",
    zona: "Carpintería",
    moneda: "ARS",
    valorNum: 380000,
    precioTexto: "ARS 380.000",
    ambientes: "2 Ambientes",
    dormitorios: 2,
    banos: 1,
    superficie: "",
    superficieCubierta: "",
    extras: [""],
    mapaHtml: '<iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d877.188150266744!2d-65.0103280714909!3d-32.4083749983569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzLCsDI0JzMwLjIiUyA2NcKwMDAnMzQuOSJX!5e1!3m2!1ses-419!2sar!4v1797206794556!5m2!1ses-419!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
    imagenes: [
      "props/DP/DP-002/dp00202.jpg",
      "props/DP/DP-002/dp00201.jpg",
      "props/DP/DP-002/dp00203.jpg",
      "props/DP/DP-002/dp00204.jpg",
      "props/DP/DP-002/dp00205.jpg",
      "props/DP/DP-002/dp00206.jpg",
      "props/DP/DP-002/dp00207.jpg"
    ],
    descripcion: `Si buscás amplitud, calidez y ubicación estratégica en el centro de Carpintería, este departamento en planta alta es una gran opción.⁣
⁣
Cuenta con:⁣
⁣
✓Cocina-comedor integrada y 1 baño⁣
⁣✓1 dormitorio en planta baja⁣
⁣✓1 segundo dormitorio en entrepiso con salida a balcón a la calle⁣

📌 Ingreso: 
* 1 mes de depósito 
* 1 mes de alquiler 
* 1 mes de contrato inmobiliario⁣
⁣
✉️Escribinos para recibir más info y coordinar una visita.⁣⁣⁣`
  },
];
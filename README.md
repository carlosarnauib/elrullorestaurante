# El Rullo · Web del restaurante

Sitio web del bar restaurante **El Rullo** (Jérica, Castellón), especializado en arroces con producto de proximidad.

🌐 **Web:** https://elrullo.vercel.app

## Qué incluye

- **Inicio:** portada con galería de platos y formulario de reserva.
- **Carta:** todos los platos por secciones, con índice para saltar entre ellas.
- **Reservas:** formulario con envío por correo.
- **Modo claro y oscuro**, que se recuerda durante la sesión.
- **Diseño adaptable** a móvil, tablet y escritorio, con menú lateral.
- **Pie de página** con mapa, horario, contacto y redes.

## Tecnologías

HTML5, CSS3 y JavaScript. Tipografías de Google Fonts: Fraunces (títulos) y Work Sans (texto).

## Estructura

```
├── index.html      # Página de inicio y reservas
├── carta.html      # Carta del restaurante
├── estilos.css     # Estilos generales
├── carta.css       # Estilos específicos de la carta
├── form.js         # Envío del formulario de reserva
├── tema.js         # Cambio de modo claro/oscuro
├── menu.js         # Menú lateral
└── imagenes/       # Fotos y logotipo
```
## Vídeo demostrativo del funcionamiento de la web: 
https://drive.google.com/file/d/1642uNDH49iFs70OyLtUFxq5rb-BtwA1E/view?usp=drive_link

## Tabla de planificación
| Requisitos | Descripción del Requisito | Datos del Proyecto |
| :--- | :--- | :--- |
| **Temática** | Define de manera clara la temática sobre la que desarrollarás tu web. | Página web de un negocio, concretamente de un restaurante. |
| **Objetivo** | Establece los objetivos funcionales que esperas alcanzar con tu aplicación interactiva. | Permitir al usuario conocer acerca del restaurante y gestionar reservas. |
| **Target** | Público objetivo (edad, sector profesional, intereses, etc.). | A todo el público, pero preferiblemente personas adultas. |
| **Alcance** | Determina el alcance conceptual del proyecto (local, nacional o mundial). | Local y nacional. |
| **Nombre del sitio** | Define un título comercial y atractivo para tu aplicación. | Restaurante “El Rullo”. |
| **Logo del sitio** | Elige o diseña un logotipo que represente la identidad visual de tu web. | imagenes/elrullo_logo.png |
| **Paleta de colores** | Define tu paleta de colores. Se recomienda usar la herramienta https://www.materialpalette.com/. | Primario: Negro carbón #121212<br>Secundario: Crema Lino #efece4 |
| **Nombre y URL API externa** | Endpoint o servicio API público que consumirá la aplicación. Añadir el nombre y la url endpoint que usaréis en vuestro código. | OpenStreetMap:<br>https://nominatim.openstreetmap.org/search<br>Google fonts:<br>https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Work+Sans:wght@400;500;600&display=swap<br>Web3forms:<br>https://api.web3forms.com/submit |
| **Tipografía principal** | Elegir la tipografía para los títulos y encabezados (fuente y tamaños sugeridos). | Fraunces: H1 y H2 (Varios tamaños tanto para H1 como H2) |
| **Tipografía secundaria** | Elegir la tipografía para los textos de párrafo y cuerpo de contenido. Su tamaño mínimo recomendado debe ser de 16px (1rem). | Work sans: 16px. |
| **Repositorio GitHub** | Enlace URL del repositorio público en GitHub. | https://github.com/carlosarnauib/elrullorestaurante |
| **Despliegue Vercel** | Enlace URL público de la aplicación operativa en Vercel. (tarea 5) | https://elrullo.vercel.app |

## Declaración transparente de IA

Para desarrollar el siguiente proyecto me he ayudado tanto de Claude como de Google Gemini.

Principalmente las he utilizado para momentos de atasco en los que no conseguía solucionar algo y para que me explicara como se podría solucionar algo en concreto, siempre pidiéndole que desarrollase las respuestas y el porqué de esa solución.

Partes en las que he utilizado Claude o Gemini:
-	Modo claro o modo oscuro, anteriormente ya he desarrollado alguna página web pero nunca lo había implementado.
-	Menú desplegable, tras varios intentos de redactar yo el código ayudándome de la página W3schools, acabé usando la IA como apoyo y corrección.
-	Inserción del mapa interactivo que hay en el pie de página.
-	Apoyo y corrección en la adaptación para dispositivos móviles.
-	Funcionamiento del formulario.
-	Corrección y recomendaciones en algunos apartados del código HTML y CSS.
-	 Generación de los términos y condiciones.

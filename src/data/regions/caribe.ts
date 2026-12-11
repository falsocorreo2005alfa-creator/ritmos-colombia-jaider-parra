import type { Region } from '../../domain/types'

/**
 * Contenido de la Región Caribe.
 * Fuente: documento «Ritmos de Identidad - Guía metodológica para percusión».
 * Para editar un texto basta con cambiarlo aquí; los componentes no se tocan.
 */
export const caribe: Region = {
  id: "caribe",
  name: "Región Caribe",
  accent: "#D9B855",
  image: "/images/regiones/caribe.webp",
  map: "/images/mapas/mapa-caribe.webp",
  summary: [
    "La Región Caribe, situada al norte de Colombia, es uno de los territorios musicalmente más ricos del país. En ella convergen ritmos, bailes y géneros folclóricos de larga tradición, fruto del encuentro de herencias indígenas, africanas y europeas. Esa diversidad se refleja en sus ritmos y formatos instrumentales como el del Chandé, ligado a la Danza del Garabato en el Carnaval, el cual se basa en la percusión y el canto responsorial, con tambor alegre, tambora, llamador y maracones, a los que se suman instrumentos melódicos como la flauta de millo o las gaitas. Por su parte, las bandas pelayeras o sabaneras interpretan fandangos y porros con una base de bombo, redoblante y platillos, combinada con vientos como clarinetes, trompetas, trombones y bombardinos.",
    "Estas expresiones se transmiten sobre todo por vía oral, de generación en generación, mediante la memoria colectiva y la práctica comunitaria. Gracias al trabajo de destacados compositores e intérpretes, la música caribeña ha cruzado fronteras y goza de reconocimiento internacional, respaldado por varias declaratorias como Patrimonio Cultural Inmaterial."
  ],
  rhythms: [
    {
      id: "fandango",
      name: "Fandango",
      sections: [
        {
          title: "¿Qué es el fandango?",
          blocks: [
            {
              kind: "text",
              text: "El fandango es una fiesta, un ritmo y una danza tradicional del Caribe colombiano, con especial arraigo en el valle del Sinú y las sabanas de Córdoba y Sucre. Es la fiesta popular más importante de los pueblos de la región. Hoy se interpreta con bandas de viento (bandas pelayeras)."
            },
            {
              kind: "term",
              label: "Origen e historia",
              text: "se remonta al periodo colonial (siglos XVI al XVIII) y nace de la fusión de las culturas indígena, española y africana. Su nombre reúne tres significados, fiesta, ritmo y danza, que se funden en la llamada \"Gran Rueda del Trópico\". Con el tiempo pasó de los conjuntos de gaitas y tambores a las bandas de viento, entre el siglo XIX y comienzos del XX. En San Pelayo, la primera banda se fundó hacia 1905. Hoy refuerza la identidad colectiva local, regional y nacional, y junto con el porro y la puya forma las \"danzas sinuanas\"."
            }
          ]
        },
        {
          title: "Características principales",
          blocks: [
            {
              kind: "term",
              label: "Compás",
              text: "Seis octavos (6/8)."
            },
            {
              kind: "term",
              label: "Carácter",
              text: "Alegre, dinámico y festivo. Es “el dueño de la fiesta”, e inicia las fiestas, las carreras de caballos y los desfiles de danzas y comparsas."
            },
            {
              kind: "term",
              label: "Danza",
              text: "Se baila en rueda, en sentido contrario a las manecillas del reloj, con los músicos en el centro. Las bailadoras llevan manojos de velas encendidas y es un ritual de galanteo: el hombre corteja y la mujer acepta el juego con coquetería."
            },
            {
              kind: "term",
              label: "Rasgos musicales",
              text: "ritmo dinámico y variado, de carácter polí temático, que facilita la fluidez de los movimientos de los danzantes."
            }
          ]
        },
        {
          title: "Formato e instrumentos",
          blocks: [
            {
              kind: "subtitle",
              text: "Instrumentos de la banda pelayera"
            },
            {
              kind: "subtitle",
              text: "Vientos (melodía y armonía)"
            },
            {
              kind: "text",
              text: "Clarinetes - Trompetas - Trombones - Bombardino - Tuba."
            },
            {
              kind: "subtitle",
              text: "Percusión"
            },
            {
              kind: "text",
              text: "Redoblante - Bombo pelayero - Platos chocados."
            }
          ]
        }
      ],
      videos: [
        {
          title: "Fandango: video explicativo",
          url: "https://youtu.be/fpH7EPSJb1U"
        }
      ],
      scores: [
        {
          title: "Partitura de percusión: Fandango",
          image: {
            src: "/images/partituras/fandango.webp",
            alt: "Partitura de percusión del Fandango"
          }
        }
      ]
    },
    {
      id: "chande",
      name: "Chandé",
      sections: [
        {
          title: "¿Qué es el chandé?",
          blocks: [
            {
              kind: "text",
              text: "El chandé es una festividad, un ritmo y una danza tradicional del Caribe colombiano, arraigada en la cuenca del río Magdalena y la Depresión Momposina. Es uno de los aires fundamentales del género Tambora, de carácter alegre, itinerante y callejero, propio de parrandas y fiestas patronales. Se interpreta tradicionalmente con cantos responsoriales y percusión; en el ámbito urbano, además, sostiene el ritmo de la Danza del Garabato en el Carnaval de Barranquilla."
            },
            {
              kind: "term",
              label: "Origen e historia",
              text: "El chandé es un aire festivo, un ritmo y una danza tradicional que surge de la fusión triétnica entre tradiciones africanas (cimarronas), pueblos indígenas y lírica española, en los ecosistemas anfibios del Caribe colombiano. Refuerza la identidad, la memoria y los valores de las comunidades de la cuenca del río Magdalena y la Depresión Momposina, y es, junto con la tambora-tambora, el berroche y la guacherna, uno de los cuatro aires fundamentales del género Tambora y los bailes cantaos ribereños. En el ámbito rural se expresa en la rueda de Tambora o bailes cantaos, y en el urbano sustenta el ritmo de la Danza del Garabato. Pasó de ser una festividad campesina e itinerante, acompañada de percusión o pitos folclóricos (flauta de millo y gaitas), que recorría las casas en parrandas patronales y navideñas, a un formato orquestal urbano. Ese salto se consolidó en 1954 con \"Te olvidé\", musicalizada en aire de chandé por Antonio María Peñaloza, que se volvió un himno del Carnaval de Barranquilla."
            }
          ]
        },
        {
          title: "Características principales",
          blocks: [
            {
              kind: "term",
              label: "Compás",
              text: "Suele representarse en compases binarios de 4/4 o ¢."
            },
            {
              kind: "term",
              label: "Carácter",
              text: "Es alegre, dinámico, festivo e itinerante, de tempo acelerado y gran expresividad. Acompaña el desplazamiento callejero del grupo en parrandas, fiestas patronales y desfiles de carnaval."
            },
            {
              kind: "term",
              label: "Danza",
              text: "En el ámbito rural se baila en rueda comunitaria, como un ritual de cortejo con desplazamientos ágiles y sin contacto corporal entre la pareja. En el urbano, sustenta el ritmo de la Danza del Garabato, que escenifica la lucha simbólica entre la vida y la muerte."
            },
            {
              kind: "term",
              label: "Rasgos musicales",
              text: "Su estructura es responsorial: el cantador lanza pregones y el coro responde acompañado de las palmas. Su trama polirrítmica combina el paliteo de la tambora sobre la madera, el contratiempo del llamador y la improvisación con golpes secos y apagados del tambor alegre."
            }
          ]
        },
        {
          title: "Formato e instrumentos",
          blocks: [
            {
              kind: "subtitle",
              text: "Voces (Estructura responsorial)"
            },
            {
              kind: "term",
              label: "Cantadora",
              text: "Pregona los versos tradicionales o improvisados en cuartetas u octosílabos."
            },
            {
              kind: "term",
              label: "Coro comunitario",
              text: "Responde al pregón con un estribillo o frase fija y sostiene el pulso marcando el aplauso colectivo."
            },
            {
              kind: "subtitle",
              text: "Percusión (Base rítmica tradicional)"
            },
            {
              kind: "term",
              label: "Tambora",
              text: "Ejecuta el registro grave en el parche y el constante paliteo sobre la madera del vaso."
            },
            {
              kind: "term",
              label: "Tambor alegre (o hembra)",
              text: "Lidera el ensamble e improvisa repiques y contestaciones a la voz solista."
            },
            {
              kind: "term",
              label: "Tambor llamador (o macho)",
              text: "Sostiene ininterrumpidamente el pulso a contratiempo."
            },
            {
              kind: "term",
              label: "Idiófonos",
              text: "Guache (de guadua o metal), maracones y palmas comunitarias."
            },
            {
              kind: "subtitle",
              text: "Vientos (Melodía folclórica u orquestal)"
            },
            {
              kind: "term",
              label: "Conjuntos folclóricos",
              text: "Flauta de millo y Gaitas."
            },
            {
              kind: "term",
              label: "Orquesta urbana (Carnaval)",
              text: "Secciones de metales con trompetas, trombones y saxofones."
            }
          ]
        }
      ],
      videos: [
        {
          title: "Chandé: video explicativo",
          url: "https://youtu.be/j_dK3BKvS8g"
        }
      ],
      scores: [
        {
          title: "Partitura de percusión: Chandé",
          image: {
            src: "/images/partituras/chande.webp",
            alt: "Partitura de percusión del Chandé"
          }
        }
      ]
    }
  ]
}

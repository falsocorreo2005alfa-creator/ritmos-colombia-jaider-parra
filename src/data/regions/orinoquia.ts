import type { Region } from '../../domain/types'

/**
 * Contenido de la Región Orinoquía.
 * Fuente: documento «Ritmos de Identidad - Guía metodológica para percusión».
 * Para editar un texto basta con cambiarlo aquí; los componentes no se tocan.
 */
export const orinoquia: Region = {
  id: "orinoquia",
  name: "Región Orinoquía",
  accent: "#F21B07",
  image: "/images/regiones/orinoquia.webp",
  map: "/images/mapas/mapa-orinoquia.webp",
  summary: [
    "La Región de la Orinoquia, ubicada al oriente de Colombia y compartida culturalmente con Venezuela, es un territorio de extensas sabanas donde la música está profundamente ligada a la vida del llano, el trabajo de ganadería y las faenas de ordeño y arreo. Su principal expresión es la música llanera, cuyos ritmos como el joropo, el pasaje, la guayanesa, el seis por derecho y el galerón combinan herencias indígenas, africanas y españolas. El formato tradicional se basa en el arpa llanera, el cuatro y las maracas, a los que a veces se suma el bajo, y se acompaña de un canto que incluye el contrapunteo, la copla y el galerón, en los que los intérpretes improvisan versos con gran destreza.",
    "Estas manifestaciones se transmiten sobre todo de manera oral, de generación en generación, mediante la práctica comunitaria, las parrandas y los encuentros de copleros y cantadores. Gracias al trabajo de destacados arpistas, cantantes y compositores, la música llanera ha alcanzado reconocimiento nacional e internacional, y es protagonista de eventos como el Festival Internacional del Joropo y el Torneo Internacional del Joropo en Villavicencio."
  ],
  rhythms: [
    {
      id: "joropo-llanero",
      name: "Joropo llanero",
      sections: [
        {
          title: "¿Qué es el Joropo llanero?",
          blocks: [
            {
              kind: "text",
              text: "El joropo es un baile y género musical típico de Venezuela que, con el tiempo, se expandió a las naciones vecinas, entre ellas los llanos colombianos. Reúne tres sentidos: una música específica, un tipo de baile y una fiesta o celebración. Sus orígenes se rastrean hacia mediados del siglo XVIII y están relacionados con el fandango, combinando elementos indígenas, afroamericanos, europeos y criollos. Desde 2014 forma parte del Patrimonio Cultural de la Nación venezolana."
            },
            {
              kind: "text",
              text: "El joropo llanero es la variante más difundida y la más asociada a la música tradicional venezolana. Se divide en dos grandes formas: el pasaje y los golpes."
            }
          ]
        },
        {
          title: "Joropo en 3/4 (Pasaje)",
          blocks: [
            {
              kind: "term",
              label: "Compás y velocidad",
              text: "se escribe en 3/4 (\"tres\") y es relativamente lento (160–200 ppm)."
            },
            {
              kind: "term",
              label: "Estructura",
              text: "no tiene un ciclo armónico específico; suele tener dos secciones melódicas con forma AABB."
            },
            {
              kind: "term",
              label: "Letra",
              text: "es poética y noble, habla del sentimiento, el amor y la naturaleza. Cada pasaje lleva un título, y es la representación del más puro sentimiento llanero."
            },
            {
              kind: "term",
              label: "Acentos",
              text: "el bajo del arpa marca el 1 y el 5 de cada compás; el acento de las maracas va en la 3ra y 6ta corchea."
            },
            {
              kind: "term",
              label: "Ejemplos conocidos",
              text: "\"Romance en la Lejanía\", \"Guayabo Negro\", \"Pescador del Río Apure\", \"Caballo Viejo\", \"Fiesta en Elorza\" y \"Cajón de Arauca Apureño\"."
            },
            {
              kind: "term",
              label: "Golpes en 3/4",
              text: "algunos golpes llaneros también se tocan en 3/4, como el Corrío, el Galerón, el Carnaval, la Catira, la Quirpa y la Periquera."
            }
          ]
        },
        {
          title: "Joropo en 6/8 (Golpes)",
          blocks: [
            {
              kind: "term",
              label: "Compás y velocidad",
              text: "se escribe en 6/8 (\"seis\") y es muy rápido (180–230 ppm)."
            },
            {
              kind: "term",
              label: "Estructura",
              text: "se basa en un ciclo armónico específico que se repite muchas veces, con gran importancia de la improvisación. Algunos ciclos son de solo cuatro compases y otros son tan largos como los pasajes."
            },
            {
              kind: "term",
              label: "Acentos",
              text: "el bajo lleva los acentos en el 3 y el 5 de cada compás; el acento de las maracas va en la 1ra y 4ta corchea."
            },
            {
              kind: "term",
              label: "Canto",
              text: "es improvisado por los copleros, que producen versos ingeniosos. También existe el contrapunto, donde dos o más cantantes se enfrentan improvisando versos."
            },
            {
              kind: "term",
              label: "Golpes en 6/8",
              text: "el Pajarillo, llamado \"el Rey del Joropo\", junto con el Seis por Derecho, el Seis Numerao y el Seis Perreao."
            },
            {
              kind: "term",
              label: "Nombre de la pieza",
              text: "cada golpe se nombra por su tipo y a menudo no tiene título de canción. A veces se juntan varios golpes en un popurrí llamado entreverao."
            }
          ]
        },
        {
          title: "Características principales",
          blocks: [
            {
              kind: "term",
              label: "Compases",
              text: "3/4 y 6/8, con la polirritmia 3 contra 2 como rasgo típico de la música venezolana."
            },
            {
              kind: "term",
              label: "Modo y armonía",
              text: "los golpes usan ciclos armónicos fijos, generalmente con la secuencia tónica (T), subdominante (S) y dominante con séptima (D7). Pueden ser en modo mayor o menor, mientras que el pasaje tiene estructura armónica libre."
            },
            {
              kind: "term",
              label: "Danza",
              text: "incluye las figuras del valsiao (parejas abrazadas que giran en espiral), el escobillao (los bailarines avanzan y retroceden cortos tramos de frente) y el zapatiao (figura masculina en la que se hace sonar el zapateo)."
            },
            {
              kind: "term",
              label: "Región",
              text: "Llanos colombianos y venezolanos."
            },
            {
              kind: "term",
              label: "Golpes llaneros más conocidos",
              text: "Pajarillo, Seis por Derecho, Quirpa, Periquera, Zumba que Zumba, Carnaval, Perro de Agua, Diamante y Chipola."
            }
          ]
        },
        {
          title: "Formato y estructura",
          blocks: [
            {
              kind: "subtitle",
              text: "Formato instrumental (conjunto criollo o llanero)"
            },
            {
              kind: "term",
              label: "Arpa llanera",
              text: "lleva la melodía y el bajo."
            },
            {
              kind: "term",
              label: "Cuatro",
              text: "instrumento de cuatro cuerdas que lleva la armonía y el ritmo. El golpe fuerte de las maracas coincide con el frenado del cuatro."
            },
            {
              kind: "term",
              label: "Maracas (capachos llaneros)",
              text: "llevan la base rítmica. Suelen ser de palo cruzado, con el escobillado como recurso característico."
            },
            {
              kind: "term",
              label: "Voz (buche)",
              text: "el cantor o cantante."
            },
            {
              kind: "term",
              label: "Bandola llanera",
              text: "instrumento de cuatro cuerdas. Acompaña llevando el ritmo de los bordones y puede sustituir la melodía del arpa."
            },
            {
              kind: "term",
              label: "Bajo",
              text: "en la versión moderna se suma el contrabajo o bajo eléctrico."
            }
          ]
        },
        {
          title: "Estructura",
          blocks: [],
          figure: {
            src: "/images/partituras/joropo-estructura.webp",
            alt: "Tabla comparativa de las estructuras rítmicas del joropo llanero: pasaje en 3/4 y golpe en 6/8"
          }
        }
      ],
      videos: [
        {
          title: "Joropo llanero: video explicativo",
          url: "https://youtu.be/ckW82aCs2TY"
        }
      ],
      scores: [
        {
          title: "Partitura de percusión: Joropo llanero",
          image: {
            src: "/images/partituras/joropo.webp",
            alt: "Partitura de percusión del Joropo llanero"
          }
        }
      ]
    }
  ]
}

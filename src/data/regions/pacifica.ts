import type { Region } from '../../domain/types'

/**
 * Contenido de la Región Pacífico.
 * Fuente: documento «Ritmos de Identidad - Guía metodológica para percusión».
 * Para editar un texto basta con cambiarlo aquí; los componentes no se tocan.
 */
export const pacifica: Region = {
  id: "pacifica",
  name: "Región Pacífico",
  accent: "#307B8C",
  image: "/images/regiones/pacifica.webp",
  map: "/images/mapas/mapa-pacifica.webp",
  summary: [
    "La región Pacífico, al occidente de Colombia, es un extenso territorio donde la música nace entre el rumor de las olas y la herencia ancestral de comunidades que han fusionado raíces africanas e indígenas. Nos centraremos en su zona norte, el departamento del Chocó, uno de los ejes de mayor vitalidad sonora del litoral, cuyas identidades rítmicas y festivas acompañan las ceremonias y la vida comunitaria. Su agrupación autóctona por excelencia es la chirimía, un conjunto de vientos y percusión que da vida a ritmos como el Abozao, el Aguabajo, el Porro chocoano y la Contradanza. En ella, la melodía está a cargo de la flauta de carrizo, el clarín, el clarinete y el bombardino, sobre una base rítmica de bombo, redoblante (requinta) y platillos que aportan acentuación y brillo percutivo."
  ],
  rhythms: [
    {
      id: "abozao",
      name: "Abozao",
      sections: [
        {
          title: "¿Qué es el Abozao?",
          blocks: [
            {
              kind: "text",
              text: "El Abozao es un aire musical, ritmo y danza tradicional del Pacífico norte colombiano (Chocó y Urabá). Es uno de los géneros autóctonos más representativos de la región, junto con el Aguabajo, el Tamborito y el Bunde. Tiene un carácter alegre, festivo y profano, y se toca en pasacalles, fiestas patronales (como las de San Pacho en Quibdó) y reuniones sociales. Simboliza la identidad afrodescendiente de la región y refuerza la vida comunitaria."
            },
            {
              kind: "term",
              label: "Origen e historia",
              text: "Nació de la mezcla de tradiciones africanas, europeas e indígenas en las cuencas de los ríos Atrato, San Juan y Baudó. Evolucionó desde conjuntos rurales de flauta de carrizo y tambores hasta el formato urbano de la chirimía, donde el clarinete sustituyó a la flauta de carrizo, el redoblante al bongó y los platillos a las maracas."
            }
          ]
        },
        {
          title: "Características principales",
          blocks: [
            {
              kind: "text",
              text: "Se escribe en compas de 6/8 con un ritmo continuo y un énfasis en el segundo pulso o tiempo fuerte. El redoblante o requinta improvisa constantemente. Como danza, es un baile de cortejo cuyos gestos expresan la relación de las parejas con el entorno natural."
            }
          ]
        },
        {
          title: "Formato instrumental",
          blocks: [
            {
              kind: "term",
              label: "Percusión",
              text: "tambora chocoana (bombo de doble parche), redoblante (requinta) y platillos de choque."
            },
            {
              kind: "term",
              label: "Vientos",
              text: "clarinete, que lleva la melodía, y bombardino, que acompaña y hace de voz secundaria."
            },
            {
              kind: "term",
              label: "Voces",
              text: "Puede ser sólo instrumental o cantado, con un solista que propone los versos y un coro que responde con un estribillo."
            }
          ]
        }
      ],
      videos: [
        {
          title: "Abozao: video explicativo",
          url: "https://youtu.be/WLTQvtd-rik"
        }
      ],
      scores: [
        {
          title: "Partitura de percusión: Abozao",
          image: {
            src: "/images/partituras/abozao.webp",
            alt: "Partitura de percusión del Abozao"
          }
        }
      ]
    },
    {
      id: "aguabajo",
      name: "Aguabajo",
      sections: [
        {
          title: "¿Qué es el Aguabajo?",
          blocks: [
            {
              kind: "text",
              text: "El Aguabajo es un aire musical, ritmo y canto tradicional del Pacífico norte colombiano, principalmente de las cuencas de los ríos Atrato, Baudó y del Urabá. Es uno de los géneros autóctonos de la región, junto con el Abozao, el Porro chocoano y el Tamborito, y conserva profundas raíces de la herencia africana. Refuerza la vida comunitaria, la memoria y la relación de las comunidades afrodescendientes con el territorio fluvial."
            },
            {
              kind: "term",
              label: "Origen e historia",
              text: "Nació como canto de boga, interpretado por los viajeros mientras navegaban en canoa \"agua abajo\" por los ríos del Chocó. Surge de la mezcla de tradiciones africanas e indígenas adaptadas al trabajo de la navegación, y se apoya en el cinquillo bantú, una célula rítmica de origen africano. Con el tiempo pasó de ser un canto libre de trabajo, con versos octosílabos, a integrarse en conjuntos rurales de flautas y percusión, hasta consolidarse en el repertorio festivo de la chirimía."
            }
          ]
        },
        {
          title: "Características musicales",
          blocks: [
            {
              kind: "text",
              text: "Se escribe en compases binarios (2/4, 4/4). Es un aire cadencioso, melódico y responsorial, cuyo ritmo está ligado al compás del remo y al flujo del agua. La tambora marca los acentos en los tiempos 1, 4 y 8, y la percusión mantiene un contratiempo constante. Sus textos se organizan en coplas o cuartetas de versos octosilábicos. Más que una danza elaborada, se expresa en cantos de boga, rondas y juegos comunitarios."
            }
          ]
        },
        {
          title: "Formato instrumental",
          blocks: [
            {
              kind: "term",
              label: "Voces",
              text: "un solista (bogador o cantador) pregona las coplas y un coro responde con un estribillo."
            },
            {
              kind: "term",
              label: "Percusión",
              text: "tambora chocoana, redoblante y platillos de choque en la chirimía urbana; guazá, maracas y clave en los conjuntos rurales."
            },
            {
              kind: "term",
              label: "Vientos",
              text: "clarinete, que lleva la melodía imitando el canto, y bombardino, que acompaña; en los conjuntos de río, flautas artesanales de carrizo, millo o PVC."
            },
            {
              kind: "term",
              label: "Obra representativa",
              text: "\"Parió la luna\"."
            }
          ]
        }
      ],
      videos: [
        {
          title: "Aguabajo: video explicativo",
          url: "https://youtu.be/tqqVyqcxDAY"
        }
      ],
      scores: [
        {
          title: "Partitura de percusión: Aguabajo",
          image: {
            src: "/images/partituras/aguabajo.webp",
            alt: "Partitura de percusión del Aguabajo"
          }
        }
      ]
    }
  ]
}

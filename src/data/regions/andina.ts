import type { Region } from '../../domain/types'

/**
 * Contenido de la Región Andina.
 * Fuente: documento «Ritmos de Identidad - Guía metodológica para percusión».
 * Para editar un texto basta con cambiarlo aquí; los componentes no se tocan.
 */
export const andina: Region = {
  id: "andina",
  name: "Región Andina",
  accent: "#BF907E",
  image: "/images/regiones/andina.webp",
  map: "/images/mapas/mapa-andina.webp",
  summary: [
    "La Región Andina, ubicada en el centro del país y atravesada por las tres cordilleras, es el corazón musical de Colombia. En ella confluyen tradiciones campesinas, indígenas y españolas que dieron origen a géneros como el bambuco, el pasillo, la guabina, el torbellino y la danza. Esta riqueza se refleja en sus formatos instrumentales, como el trío típico, conformado por tiple, guitarra y bandola, al que se suman la carranga, con tiple, guitarra, requinto y guacharaca, y las estudiantinas, que integran cuerdas pulsadas y percusión menor. Por su parte, las bandas de música campesina y municipal interpretan pasillos, bambucos y danzas con vientos de metal y madera, y percusión tradicional.",
    "Estas expresiones se transmiten principalmente por vía oral y a través de la práctica familiar, las fiestas populares y los festivales, que mantienen viva la memoria colectiva. Gracias al trabajo de compositores e intérpretes, la música andina colombiana ha trascendido las fronteras del país, y su valor cultural ha sido reconocido mediante declaratorias como Patrimonio Cultural Inmaterial, entre ellas la de la música de la región andina y festividades como el Festival Folclórico y Reinado Nacional del Bambuco, y el Festival Mono Nuñez."
  ],
  rhythms: [
    {
      id: "bambuco",
      name: "Bambuco",
      sections: [
        {
          title: "¿Qué es el Bambuco?",
          blocks: [
            {
              kind: "text",
              text: "El bambuco es un género musical andino colombiano que se divide en dos vertientes: el tradicional, que surge en un ambiente campesino, se transmite por tradición oral y posee mayor antigüedad; y el académico, que se desarrolla a partir de la segunda mitad del siglo XIX."
            },
            {
              kind: "term",
              label: "Origen e historia",
              text: "El bambuco llegó a Bogotá hacia la década de 1830, llevado probablemente por la continua migración de colectividades del sur del país, y fue en la capital donde inició su complejo proceso de desarrollo y evolución. En una sociedad marcada por la rivalidad política y de clases, las élites lo rechazaron al comienzo por su origen rural, y esta diferencia se reflejó también en los instrumentos: el piano como símbolo de clase y poder económico, frente a las cuerdas pulsadas (tiple, bandola y guitarra) y la percusión, asociadas a los sectores populares. Con el tiempo, el género trascendió estas divisiones y para 1860 ya era percibido como \"música nacional\", símbolo unificador de la identidad colombiana. Su aceptación impulsó un importante desarrollo técnico, estético y metodológico, influenciado por la práctica musical europea y liderado por figuras como Pedro Morales Pino."
            }
          ]
        },
        {
          title: "Características musicales",
          blocks: [
            {
              kind: "term",
              label: "Estructura formal",
              text: "Se estableció una estructura básica, tanto en obras vocales como instrumentales, con un número limitado de frases (por lo general de 8 compases cada una) y giros armónicos y melódicos definidos."
            },
            {
              kind: "term",
              label: "Organología",
              text: "Se determinaron las características y capacidades interpretativas del tiple, la bandola y la guitarra, instrumentos que conformaron el trío andino colombiano y cimentaron las bases de los patrones rítmicos. Esto elevó el nivel técnico de los ejecutantes y permitió que el conjunto funcionara como una unidad integrada y no como instrumentos aislados."
            },
            {
              kind: "term",
              label: "Bambuco tradicional",
              text: "Su armonía es simple, basada en los grados I, V y IV, con pequeñas variaciones, manteniendo el mismo ámbito tonal y sin modulaciones. Se aprecia en bambucos como \"La guaneña\" o \"El miranchurito\"."
            },
            {
              kind: "term",
              label: "Bambuco académico",
              text: "Se caracteriza por una mayor elaboración musical, está escrito en partitura y depende del grado de formación del compositor. Aunque comparte los mismos cimientos tonales, se enriquece con más cambios armónicos, inversiones y alteraciones accidentales."
            }
          ]
        },
        {
          title: "Formato instrumental",
          blocks: [
            {
              kind: "term",
              label: "Cuerdas",
              text: "El bambuco instrumental se fundamenta en el formato de trío andino, compuesto por bandola, tiple y guitarra, instrumentos que sirvieron de base para el desarrollo de los patrones rítmicos del acompañamiento percusivo."
            },
            {
              kind: "term",
              label: "Percusión tradicional",
              text: "tambora, maracas, chucho o alfandoque y cucharas."
            },
            {
              kind: "term",
              label: "Homologación para banda",
              text: "bombo, maracas, platillos, redoblante y batería (multipercusión)."
            }
          ]
        }
      ],
      videos: [
        {
          title: "Bambuco: video explicativo",
          url: "https://youtu.be/NvWCTCFH9yY"
        }
      ],
      scores: [
        {
          title: "Partitura de percusión: Bambuco",
          image: {
            src: "/images/partituras/bambuco.webp",
            alt: "Partitura de percusión del Bambuco"
          }
        }
      ]
    },
    {
      id: "pasillo",
      name: "Pasillo",
      sections: [
        {
          title: "¿Qué es el Pasillo?",
          blocks: [
            {
              kind: "text",
              text: "El pasillo es un género musical y de baile que surgió en las primeras décadas del siglo XIX, durante la época independentista, en los Andes neogranadinos y grancolombianos. Nació como una adaptación del vals austriaco, con un cambio rítmico que lo volvió más acelerado y vertiginoso en su coreografía."
            },
            {
              kind: "term",
              label: "Origen e historia",
              text: "El pasillo es la adaptación latinoamericana del vals europeo, que probablemente llegó a Colombia por la frontera oriental con Venezuela y cuya melodía, armonía y ritmo revelan aires de origen mediterráneo. En Colombia y Ecuador recibió el nombre de pasillo, diminutivo de \"paso\", por tratarse de un baile de pasos menudos, mientras que en Venezuela conservó el nombre de vals. En la búsqueda de una identidad propia, se le llamó \"el vals de la tierra\"."
            }
          ]
        },
        {
          title: "Características principales",
          blocks: [
            {
              kind: "term",
              label: "Compás",
              text: "En (3/4), con 16 compases en aire reposado (el vals extranjero tiene 32 en movimiento vivo)."
            },
            {
              kind: "term",
              label: "Dos tipos",
              text: "el fiestero (rápido, instrumental, de bandas en fiestas y retretas) y el lento (vocal o instrumental, de serenatas y cantos de enamorados)."
            },
            {
              kind: "term",
              label: "Rasgos musicales",
              text: "melodías claras, ritmos sincopados y acompañamiento fijo."
            },
            {
              kind: "term",
              label: "Estructura",
              text: "forma ternaria con trío (AA BB CC), organizada por Pedro Morales Pino."
            }
          ]
        },
        {
          title: "Formato e instrumentos",
          blocks: [
            {
              kind: "text",
              text: "Bandas de instrumentos de viento (la más característica del pasillo fiestero, interpretado por las bandas de pueblo, acompañadas de percusión)."
            },
            {
              kind: "term",
              label: "Trío andino",
              text: "guitarra, tiple y bandola."
            },
            {
              kind: "term",
              label: "Estudiantinas",
              text: "Ensamble de cuerdas típicas más percusión (tambora, chucho, cucharas, maracas y sus instrumentos de Homologación: Bombo - platillos - redoblante - maracas - batería)."
            }
          ]
        }
      ],
      videos: [
        {
          title: "Pasillo: video explicativo",
          url: "https://youtu.be/F_Hysc-S4fk"
        }
      ],
      scores: [
        {
          title: "Partitura de percusión: Pasillo",
          image: {
            src: "/images/partituras/pasillo.webp",
            alt: "Partitura de percusión del Pasillo"
          }
        }
      ]
    }
  ]
}

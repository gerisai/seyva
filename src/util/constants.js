export const baseAssetsUrl = 'https://media.seyva.mx'
export const headerLinks = [
  { text: 'Inicio', href: '/' },
  { text: 'Experiencias', href: '/experiences' },
  { text: 'Conócenos', href: '/knowus' },
  { text: 'Programas', href: '/programs' }
]
export const socialMedia = [
  {
    name: 'YouTube',
    icon: '/icons/SEYVA_ICONS_YT.svg',
    link: 'https://www.youtube.com/@fseyva_mx',
    size: 50
  },
  {
    name: 'Facebook',
    icon: '/icons/SEYVA_ICONS_FB.svg',
    link: 'https://www.facebook.com/fseyva.mx',
    size: 36
  },
  {
    name: 'Instagram',
    icon: '/icons/SEYVA_ICONS_IG.svg',
    link: 'https://www.instagram.com/fseyva_mx',
    size: 36
  },
  {
    name: 'X',
    icon: '/icons/SEYVA_ICONS_X.svg',
    link: 'https://x.com/fseyva_mx',
    size: 36
  },
  {
    name: 'Threads',
    icon: '/icons/SEYVA_ICONS_THREADS.svg',
    link: 'https://www.threads.com/@fseyva_mx?igshid=NTc4MTIwNjQ2YQ==',
    size: 36
  },
  {
    name: 'TikTok',
    icon: '/icons/SEYVA_ICONS_TT.svg',
    link: 'https://www.tiktok.com/@fseyva_mx?iis_from_webapp1&sender_device=pc',
    size: 36
  }
]
export const imageSlides = [
  {
    image: `${baseAssetsUrl}/amamos-la-vida.png`,
    title: "Amamos la vida",
    description: "En la fundación SEYVA tenemos como objetivo contribuir al bienestar integral de personas y comunidades en situación de vulnerabilidad",
    buttonText: "Súmate",
    link: "/join"
  },
  {
    image: `${baseAssetsUrl}/nuestra-historia.png`,
    title: "Nuestra historia",
    description: "La fundación comenzó con un grupo de personas que, al ver la necesidad en sus propias comunidades, decidieron no quedarse de brazos cruzados.",
    buttonText: "Conoce más",
    link: "/knowus"
  },
  {
    image: `${baseAssetsUrl}/casos-de-exito.png`,
    title: "Casos de éxito",
    description: "Detrás de cada apoyo hay un rostro, una familia, una vida que cambió.",
    buttonText: "Descubre",
    link: "/experiences"
  }
];
export const headerWords = [
  { text: 'Salud', color: 'green'},
  { text: 'Educación', color: 'orange'},
  { text: 'Vivienda', color: 'purple'},
  { text: 'Alimentación', color: 'pink'}
]
export const jumboSlides = [
  {
    name: 'alivio-al-alma',
    image: `${baseAssetsUrl}/caso-salud.png`,
    icon: '/white_health.svg',
    title: 'Alivio al Alma',
    description: (
    <div>
      <p className="md:text-xl leading-relaxed">Cirugía para la remoción de lipomas / abscesos en región pectoral y dorsal</p>
    </div>),
    buttonText: 'Conoce más',
    cardClasses: 'bg-green',
    buttonClasses: 'bg-green md:text-3xl xs:text-xl'
  },
  {
    name: 'aprender-para-crecer',
    image: `${baseAssetsUrl}/caso-educacion.png`,
    icon: '/white_education.svg',
    title: 'Aprender para crecer',
    description: (
    <div>
      <p className="md:text-xl leading-relaxed">Equipamiento escolar para la Escuela Primaria Rural “Lázaro Cárdenas”en la comunidad de Tlajocotla, Municipio de Teloloapan, Gro.
      </p> 
    </div>),
    buttonText: 'Conoce más',
    cardClasses: 'bg-orange',
    buttonClasses: 'bg-orange md:text-3xl xs:text-xl'
  },
  {
    name: 'un-hogar-para-sonar',
    image: `${baseAssetsUrl}/caso-vivienda.png`,
    icon: '/white_house.svg',
    title: 'Un Hogar para soñar',
    description: (
    <div>
      <p className="md:text-xl leading-relaxed">Remodelación de la Casa del Estudiante Guerrerense en la CDMX</p> 
    </div>),
    buttonText: 'Conoce más',
    cardClasses: 'bg-purple',
    buttonClasses: 'bg-purple md:text-3xl xs:text-xl'
  },
  {
    name: 'nutrir-para-avanzar',
    image: `${baseAssetsUrl}/caso-alimentacion.png`,
    icon: '/white_feed.svg',
    title: 'Nutrir para avanzar',
    description: (
    <div>
      <p className="md:text-xl leading-relaxed">Acuerdo solidario para otorgar alimentos a estudiantes guerrerenses en la CDMX</p> 
    </div>),
    buttonText: 'Conoce más',
    cardClasses: 'bg-pink',
    buttonClasses: 'bg-pink md:text-3xl xs:text-xl'
  },
  {
    name: 'acopio',
    image: `${baseAssetsUrl}/acopio.png`,
    icon: '/logo_white.svg',
    title: 'Centro de acopio',
    description: (
    <div>
      <p className="lg:text-3xl md:text-2xl sm:text-xl font-semibold mb-1">Taxco, Guerrero</p>
      <p className="md:text-xl leading-relaxed">Estamos organizando un pequeño acopio para recaudar fondos y seguir transformando vidas</p> 
    </div>),
    buttonText: 'Súmate',
    cardClasses: 'bg-blue',
    buttonClasses: 'bg-blue border-3 primary-button transition-colors duration-900 ease-in-out md:text-3xl xs:text-xl px-10 py-4'
  }
]
export const contactFormFields = [
  {
    label: 'Nombre completo',
    placeholder: 'Escribe tu nombre',
    type: 'text',
    required: true,
  },
  {
    label: 'Correo electrónico',
    placeholder: 'correo@ejemplo.com',
    type: 'email',
    required: true
  },
  {
    label: 'Teléfono',
    placeholder: '(xxx) xxx-xxxx',
    type: 'tel'
  },
  {
    label: 'Localidad o municipio',
    placeholder: 'Nombre de tu localidad',
    type: 'text',
    required: true
  },
  {
    label: 'Tipo de apoyo que solicita o en el que desea colaborar',
    default: '',
    required: true,
    placeholder: 'Selecciona una opción',
    type: 'select',
    options: [
      { value: 'vida-sana', label: 'Vida Sana'},
      { value: 'puertas-abiertas', label: 'Puertas Abiertas'},
      { value: 'techo-firme', label: 'Techo firme'},
      { value: 'mesa-llena', label: 'Mesa llena'}
    ]
  },
  {
    label: 'Breve descripción de su sitación o motivación',
    placeholder: 'Historia...',
    type: 'textarea'
  }
]
export const highlightedNotes = [
  {
    image: `${baseAssetsUrl}/reunion-anual.png`, 
    title: '¡Primera reunión anual de nuestra fundación!',
    date: '29 de Octubre, 2025',
    lineClasses: 'bg-blue', 
    buttonText: 'Leer más',
  },
  {
    image: `${baseAssetsUrl}/concurso-dibujo.png`, 
    title: 'Participa en el concurso de dibujo 2025',
    date: '29 de Octubre, 2025',
    lineClasses: 'bg-orange', 
    buttonText: 'Leer más',
  },
  {
    image: `${baseAssetsUrl}/entrega-de-viveres.png`, 
    title: 'Entrega de víveres a mas de 20 familias en Guerrero',
    date: '29 de Octubre, 2025',
    lineClasses: 'bg-pink', 
    buttonText: 'Leer más',
  },
  {
    image: `${baseAssetsUrl}/programa-mi-hogar.png`, 
    title: 'Programa: Mi hogar, seguro es primero',
    date: '29 de Octubre, 2025',
    lineClasses: 'bg-purple', 
    buttonText: 'Leer más', 
  }
]
export const donationFormFields = [
  {
    label: 'Nombre completo',
    placeholder: '',
    type: 'text',
    required: false,
  },
  {
    label: 'Correo electrónico',
    placeholder: '',
    type: 'text',
    required: false,
  },
  {
    label: 'RFC',
    placeholder: '',
    type: 'text',
    required: false,
  },
  {
    label: 'Código Postal',
    placeholder: '',
    type: 'number',
    required: false,
  },
  {
    label: 'Regimen Fiscal',
    placeholder: '',
    type: 'text',
    required: false,
  }
]
export const predefinedDonationAmounts = ['$20','$50','$100','$500','Otra cantidad']
export const horizontalCards = [
  {
    image: `${baseAssetsUrl}/vida-sana.png`,
    title: 'Salud',
    description: 'Todas y todos merecemos la oportunidad de los servicios básicos para llevar una calidad de vida digna.',
    colorClass: 'text-green',
    reverseLayout: false,
  },
  {
    image: `${baseAssetsUrl}/concurso-dibujo.png`,
    title: 'Educación',
    description: 'El talento que tienen los niños y jóvenes de nuestro país es herencia de un pueblo brillante y con creatividad.',
    colorClass: 'text-orange',
    reverseLayout: true,
  },
  {
    image: `${baseAssetsUrl}/techo-firme.png`,
    title: 'Vivienda',
    description: 'Un techo en donde alimentarse, estudiar y como espacio de recreación.',
    colorClass: 'text-purple',
    reverseLayout: false,
  },
  {
    image: `${baseAssetsUrl}/mesa-llena.png`,
    title: 'Alimentación',
    description: 'Un trozo de pan puede alimentar a un futuro artista sin saberlo.',
    colorClass: 'text-pink',
    reverseLayout: true,
  }
]
export const programs = [
  {
    image: `${baseAssetsUrl}/vida-sana.png`, 
    title: 'Programa "Vida Sana"',
    description: "Objetivo: Brindar atención médica integral y gratuita a personas con enfermedades crónicas en comunidades vulnerables.",
    lineClasses: 'bg-green', 
    buttonText: 'Leer más',
    route: '/programs/health',
    buttonClasses: 'bg-green'
  },
  {
    image: `${baseAssetsUrl}/puertas-abiertas.png`, 
    title: 'Programa "Puertas Abiertas"',
    description: "Garantizar el acceso a la educación secundaria y superior para jóvenes en situación de pobreza.",
    lineClasses: 'bg-orange', 
    buttonText: 'Leer más',
    route: '/programs/education',
    buttonClasses: 'bg-orange'
  },
  {
    image: `${baseAssetsUrl}/techo-firme.png`, 
    title: 'Programa "Techo Firme"',
    description: "Mejorar las condiciones de vivienda de familias en zonas marginadas.",
    lineClasses: 'bg-purple', 
    buttonText: 'Leer más',
    route: '/programs/house',
    buttonClasses: 'bg-purple'
  },
  {
    image: `${baseAssetsUrl}/mesa-llena.png`, 
    title: 'Programa "Mesa Llena"',
    description: "Combatir la desnutrición infantil y la inseguridad alimentaria en comunidades rurales.",
    lineClasses: 'bg-pink', 
    buttonText: 'Leer más',
    route: '/programs/feed',
    buttonClasses: 'bg-pink'
  }
]
export const stories = [
  {
    name: 'alivio-al-alma',
    image: `${baseAssetsUrl}/caso-salud.png`,
    header: "Alivio al Alma",
    date: "Ciudad de México a 25 de marzo de 2025.",
    caseTitle: "Historia del Caso",
    caseDescription: `Un ingeniero civil egresado del Instituto Politécnico Nacional acudió a Fundación Seyva, A.C. en busca de apoyo, después de que le fueran detectados tres abscesos en la región pectoral izquierda y dos más en la parte dorsal de la espalda.

    Con el paso del tiempo, estas lesiones comenzaron a incrementar su tamaño, provocándole molestias físicas, limitación en su movilidad, problemas para descansar y preocupación constante por las complicaciones que pudieran presentarse.

    A pesar de contar con diagnóstico médico, el paciente no tenía los recursos necesarios para costear la cirugía y el tratamiento integral que requería.`,
    supportDetails: (
    <>
      <div className="mb-4">
        <p className="text-green font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl mb-2">Solicitud</p>
        <div className="text-black font-normal sm:text-xl text-left">
          <p>
            El beneficiario solicitó apoyo económico para realizarse la cirugía de extracción de lipomas/abscesos, incluyendo:
          </p>
          <ul className="list-disc list-inside">
            <li>Valoración médica especializada</li>
            <li>Material quirúrgico</li>
            <li>Procedimiento de remoción</li>
            <li>Acompañamiento postoperatorio</li>
          </ul>
          <br/>
          <p>
            Fundación Seyva analizó el caso, verificó la necesidad médica y autorizó la intervención como parte de su compromiso con la salud y el bienestar de las personas.
          </p>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-green font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl mb-2">Forma de apoyo</p>
        <div className="text-left text-black font-normal sm:text-xl">
          <p>
            Fundación Seyva cubrió el monto total del procedimiento quirúrgico, asegurando que el paciente recibiera atención oportuna, digna y profesional.
          </p>
          <br/>
          Este apoyo incluyó: 
          <ul className="list-disc list-inside">
            <li>Gestión y canalización médica</li>
            <li>Financiamiento del procedimiento</li>
            <li>Seguimiento y acompañamiento durante la recuperación</li>
          </ul>
        </div>
      </div>
      <div className="md:px-10">
        <p className="text-green font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl md:mb-8 lg:mt-16 md:mt-12 sm:mt-8 xs:mt-6">Testimonio del beneficiario</p>
        <p className="text-left italic text-black md:text-xl xs:text-xs">
          &quot;Durante varios años viví con tres lipomas o abscesos en el pectoral izquierdo y otros dos en la parte dorsal de mi espalda. Además del dolor y las molestias constantes, lo más difícil era la preocupación: cada día me preguntaba si mi condición empeoraría o si algún día podría recibir la atención médica que necesitaba.
          <br/><br/>
          Gracias a la ayuda de Fundación Seyva, A.C., por fin tuve la oportunidad de ser valorado, atendido y sometido al procedimiento quirúrgico necesario para retirar estas lesiones. El apoyo incluyó desde los estudios médicos, los materiales quirúrgicos y el acompañamiento durante todo el proceso.
          <br/><br/>
          Hoy puedo decir que mi salud ha mejorado notablemente. Ya no vivo con dolor, puedo moverme con libertad, descansar mejor y retomar mis actividades con tranquilidad. Pero lo más valioso es la esperanza que recuperé.
          <br/><br/>
          Agradezco profundamente a Fundación Seyva, A.C. por su generosidad, compromiso y calidad humana. No solo me ayudaron a sanar físicamente, sino que me devolvieron la confianza y la seguridad para seguir adelante.
          <br/><br/>
          Estoy seguro de que el trabajo de esta Fundación cambia vidas. Yo soy testimonio de ello.&quot;
        </p>
      </div>
    </>
    ),
    buttonText: 'Conoce todo el caso',
    themeColorClass: 'bg-green',
    cardClasses: 'bg-white',
    buttonClasses: 'bg-green',
    textClass: 'text-green'
  },
  {
    name: 'aprender-para-crecer',
    image: `${baseAssetsUrl}/caso-educacion.png`,
    header: "Aprender para crecer",
    date: "Ciudad de México a 25 de marzo de 2025.",
    caseTitle: "Historia del Caso",
    caseDescription: `La Escuela Primaria Rural “Lázaro Cárdenas”, ubicada en la comunidad de Tlajocotla, Municipio de Teloloapan en Guerrero, enfrentaba desde hace varios años una profunda carencia de mobiliario y equipo educativo. Sus aulas operaban con butacas deterioradas o insuficientes, herramientas tecnológicas obsoletas y recursos limitados para la enseñanza diaria.
    
    Esta situación afectaba directamente el aprendizaje de niñas y niños que, pese a su esfuerzo y entusiasmo, no contaban con las condiciones básicas para recibir una educación de calidad. Las y los docentes también manifestaban dificultades para realizar actividades formativas, proyectos académicos y dinámicas de trabajo colaborativo por falta de equipo esencial.

    Ante estas necesidades, la institución se acercó a Fundación Seyva, A.C., buscando apoyo para mejorar el entorno escolar y brindar a su comunidad estudiantil un espacio digno, seguro y funcional.
    `,
    supportDetails: (
    <>
      <div className="mb-4">
        <p className="text-orange font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl mb-2">Solicitud</p>
        <div className="text-left text-black font-normal sm:text-xl">
          <p>
          La escuela solicitó apoyo para fortalecer su infraestructura educativa mediante:
          </p>
          <ul className="list-disc list-inside">
            <li>120 butacas nuevas para estudiantes</li>
            <li>2 impresoras </li>
            <li>1 proyector</li>
            <li>2 laptops</li>
            <li>1 pantalla para proyección</li>
          </ul>
          <br/>
          <p>
          Estos insumos permitirían renovar sus salones, facilitar el trabajo docente y fomentar el uso de herramientas tecnológicas que abran nuevas oportunidades de aprendizaje.
          <br/><br/>
          Fundación Seyva analizó el caso, verificó las condiciones de la institución y autorizó la entrega completa del equipamiento como parte de su compromiso con la educación en comunidades vulnerables.
          </p>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-orange font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl mb-2">Forma de apoyo</p>
        <p className="text-left text-black font-normal sm:text-xl">
        Fundación Seyva realizó la donación del equipo completo solicitado, asegurando que la escuela pudiera ofrecer un entorno más adecuado para el aprendizaje.
        <br/><br/>
        El apoyo incluyó:
        <ul className="list-disc list-inside">
            <li>Adquisición de mobiliario y equipo</li>
            <li>Traslado y entrega directa en la institución</li>
            <li>Supervisión de instalación y funcionalidad del material</li>
            <li>Acompañamiento con el personal docente para su aprovechamiento</li>
        </ul>
        <br/>
        Esta acción permitió mejorar significativamente las condiciones académicas, beneficiando tanto a estudiantes como a docentes.
        </p>
      </div>
      <div className="md:px-10">
        <p className="text-orange font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl md:mb-8 lg:mt-16 md:mt-12 sm:mt-8 xs:mt-6">Testimonio</p>
        <p className="text-left italic text-black font-normal md:text-xl xs:text-xs">
          &quot;Para nuestra escuela, esta donación representa un cambio profundo. Durante años trabajamos con recursos muy limitados y muchas veces improvisados. 
          <br/><br/>
          Hoy, gracias a Fundación Seyva, nuestros salones cuentan con butacas nuevas, herramientas tecnológicas y equipo que nos permitirá enseñar y aprender en mejores condiciones.
          <br/><br/>
          Nuestras niñas y niños están felices; ahora tienen un espacio más digno, más seguro y más motivador. Las laptops, el proyector y la pantalla abrirán la puerta a nuevas formas de enseñar, investigar y soñar más grande.
          <br/><br/>
          En nombre de toda la comunidad de Tlajocotla, agradecemos profundamente esta ayuda. Fundación Seyva no solo nos entregó equipo; nos entregó esperanza y oportunidades para construir un mejor futuro para nuestra niñez.&quot;
        </p>
      </div>
    </>
    ),
    buttonText: 'Conoce todo el caso',
    themeColorClass: 'bg-orange',
    cardClasses: 'bg-white',
    buttonClasses: 'bg-orange',
    textClass: 'text-orange'
  },
  {
    name: 'un-hogar-para-sonar',
    image: `${baseAssetsUrl}/caso-vivienda.png`,
    header: "Un Hogar para soñar",
    date: "Ciudad de México a 25 de marzo de 2025.",
    caseTitle:"Historia del Caso",
    caseDescription: `La Casa del Estudiante Guerrerense en la CDMX, ha sido por décadas un espacio fundamental para que jóvenes de escasos recursos provenientes del Estado de Guerrero puedan continuar sus estudios de nivel medio superior, superior o posgrado.

    Actualmente, 27 estudiantes entre mujeres y hombres habitan esta casa, la cual presentaba un deterioro considerable: habitaciones desgastadas, baños en mal estado, mobiliario insuficiente, y espacios comunes limitados tanto para estudiar como para convivir. Además, la cocina y el comedor se encontraban en condiciones que dificultaban la adecuada preparación y consumo de alimentos.

    A pesar del esfuerzo y la unión de los propios jóvenes por mantener el lugar en condiciones adecuadas, las necesidades superaban sus posibilidades. Conscientes de que la vivienda digna es un factor determinante para que los estudiantes continúen y concluyan con éxito su formación profesional, decidieron buscar apoyo para transformar este espacio en un verdadero hogar estudiantil.

    Ante esta situación, se acercaron a Fundación Seyva, A.C., solicitando apoyo para la remodelación integral del inmueble y así garantizar un entorno seguro, digno y adecuado para el desarrollo de la juventud guerrerense.`,
    supportDetails: (
    <>
      <div className="mb-10">
        <p className="text-purple font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl mb-2">Solicitud</p>
        <div className="text-left text-black font-normal sm:text-xl">
          <p>
          Los estudiantes solicitaron apoyo para la remodelación y mejora integral de la Casa del Estudiante Guerrerense, incluyendo:
          </p>
          <ul className="list-disc list-inside">
              <li>Renovación de habitaciones</li>
              <li>Mejora de sanitarios y áreas de higiene</li>
              <li>Modernización completa de la cocina y el comedor</li>
              <li>Equipamiento con estufa, refrigerador y electrodomésticos esenciales</li>
              <li>Optimización de espacios comunes para estudio, convivencia y alimentación</li>
              <li>Adecuaciones para incrementar la capacidad de alojamiento</li>
          </ul>
          <br/>
          <p>
            El objetivo principal era brindar un espacio seguro y funcional para los actuales 27 residentes y, con la remodelación, ampliar la capacidad para recibir hasta 50 jóvenes guerrerenses que buscan continuar con sus estudios en la CDMX.
            <br/><br/>
            Fundación Seyva analizó cuidadosamente las necesidades del inmueble, la importancia social del proyecto y el impacto educativo en la comunidad beneficiada, autorizando la intervención como parte de su compromiso con el desarrollo integral de la juventud.
          </p>
        </div>
      </div>
      <div className="mb-10">
        <p className="text-purple font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl mb-2">Forma de apoyo</p>
        <div className="text-left text-black font-normal sm:text-xl">
          <p>
          Fundación Seyva inició un proyecto integral de remodelación, orientado a transformar la Casa del Estudiante Guerrerense en un lugar digno y funcional.
          </p>
          <br/><br/>
          El apoyo incluye:
          <ul className="list-disc list-inside">
            <li>Mano de obra especializada</li>
            <li>Renovación de infraestructura básica</li>
            <li>Rehabilitación de habitaciones y mobiliario</li>
            <li>Adecuación de espacios académicos (área de estudio)</li>
            <li>Mejora de cocina, sanitarios y áreas comunes</li>
            <li>Optimización para ampliar la capacidad de alojamiento a 50 residentes</li>
          </ul>
          <br/>
          <p>
            Esta acción permitirá ofrecer un hogar seguro y adecuado para que más jóvenes guerrerenses desarrollen su potencial académico sin preocuparse por su vivienda.
          </p>
        </div>
      </div>
      <div className="md:px-10">
        <p className="text-purple font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl md:mb-8 lg:mt-16 md:mt-12 sm:mt-8 xs:mt-6">Testimonio</p>
        <p className="text-left italic text-black font-normal md:text-xl xs:text-xs">
          &quot;Para nosotros, esta remodelación significa mucho más que la mejora de un edificio. La Casa del Estudiante Guerrerense en la CDMX es nuestro refugio, nuestro segundo hogar y el lugar que nos permite continuar nuestros estudios lejos de nuestras familias.
          <br/><br/>
          Durante años vivimos con limitaciones: habitaciones deterioradas, pocos espacios para estudiar y áreas comunes insuficientes. Hoy, gracias a Fundación Seyva, vemos un futuro distinto. Los trabajos de remodelación no solo están mejorando el lugar; están transformando nuestras oportunidades.
          <br/><br/>
          Con esta intervención podremos recibir a más jóvenes guerrerenses que sueñan con estudiar en la CDMX y que, como nosotros, necesitan un lugar digno para vivir y crecer.
          <br/><br/>
          En nombre de todos los moradores, agradecemos profundamente este gesto. Fundación Seyva está cambiando vidas, está cambiando destinos. Y nosotros somos testigos de ello&quot;
        </p>
      </div>
      </>
    ),
    buttonText: 'Conoce todo el caso',
    themeColorClass: 'bg-purple',
    cardClasses: 'bg-white',
    buttonClasses: 'bg-purple',
    textClass: 'text-purple'
  },
  {
    name: 'nutrir-para-avanzar',
    image: `${baseAssetsUrl}/caso-alimentacion.png`,
    header: "Nutrir para avanzar",
    date: "Ciudad de México a 25 de marzo de 2025.",
    caseTitle: "Historia del Caso",
    caseDescription: `La Casa del Estudiante Guerrerense en la Ciudad de México alberga actualmente a 27 jóvenes entre mujeres y hombres provenientes de distintas regiones del estado, quienes cursan estudios de nivel medio superior, superior o posgrado en instituciones públicas de la CDMX.

    Muchos de ellos provienen de familias con recursos limitados y enfrentan la dificultad de cubrir sus necesidades básicas, especialmente la alimentación diaria. El ritmo académico, los gastos escolares y los traslados constantes hacen indispensable contar con comidas suficientes, nutritivas y accesibles para mantener su salud y su rendimiento escolar en óptimas condiciones.

    Ante esta situación, los propios estudiantes solicitaron apoyo a Fundación Seyva, A.C., expresando su preocupación por no contar siempre con los medios para adquirir alimentos adecuados.

    Al conocer esta necesidad urgente, Fundación Seyva tomó la iniciativa de buscar aliados solidarios que quisieran sumarse a la causa. Fue así como la Fundación se acercó al propietario de una rosticería y un restaurante de mariscos ubicados en la CDMX, quien mostró gran disposición para colaborar en apoyo a los jóvenes guerrerenses.`,
    supportDetails: (
    <>
      <div className="mb-4">
        <p className="text-pink font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl mb-2">Solicitud</p>
        <div className="text-left text-black font-normal sm:text-xl">
          <p>
          La comunidad estudiantil solicitó apoyo para garantizar acceso a alimentos de calidad, a través de un esquema que permitiera:
          </p>
          <ul className="list-disc list-inside">
            <li>Entrega de comidas calientes provenientes de la rosticería</li>
            <li>Provisión de platillos nutritivos del restaurante de mariscos</li>
            <li>Atención a estudiantes que, por falta de recursos, no pudieran cubrir sus alimentos diarios</li>
            <li>Apoyo directo para quienes enfrentan situaciones económicas críticas</li>
            <li>Un sistema seguro, respetuoso y organizado para la solicitud y entrega de alimentos</li>
          </ul>
          <br/>
          <p>
          Fundación Seyva evaluó la viabilidad del apoyo y el impacto que tendría en la continuidad académica de los jóvenes, determinando que este proyecto fortalecería de manera significativa su bienestar y rendimiento escolar.
          </p>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-pink font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl mb-2">Forma de apoyo</p>
        <div className="text-left text-black font-normal sm:text-xl">
          <p>
          Fundación Seyva estableció un acuerdo solidario con el propietario de la rosticería y del restaurante de mariscos, mediante el cual se garantiza que los estudiantes de la Casa del Estudiante Guerrerense en la CDMX puedan recibir alimentos cuando lo necesiten. El apoyo incluye:
          </p>
          <ul className="list-disc list-inside">
            <li>Coordinación para la entrega de alimentos preparados</li>
            <li>Disponibilidad diaria o periódica según las necesidades de los jóvenes</li>
            <li>Platillos nutritivos provenientes de ambos establecimientos</li>
            <li>Organización interna para que los estudiantes soliciten sus comidas de manera digna y respetuosa</li>
            <li>Supervisión de Fundación Seyva para asegurar el buen funcionamiento del acuerdo</li>
          </ul>
          <br/>
          <p>
          Este esfuerzo conjunto permite que más jóvenes guerrerenses cuenten con alimentación adecuada, un elemento esencial para su salud, su concentración y su éxito académico.
          </p>
        </div>
      </div>
      <div className="md:px-10">
        <p className="text-pink font-semibold lg:text-4xl md:text-3xl sm:text-2xl xs:text-xl md:mb-8 lg:mt-16 md:mt-12 sm:mt-8 xs:mt-6">Testimonio</p>
        <p className="text-left italic text-black font-normal md:text-xl xs:text-xs">
          &quot;Para quienes vivimos en la Casa del Estudiante Guerrerense en la CDMX, estudiar lejos de casa implica aprender a enfrentar muchas dificultades, y una de las más grandes es garantizar nuestra alimentación diaria.En ocasiones, los recursos no alcanzan y eso afecta nuestro bienestar y nuestro rendimiento escolar.
          <br/><br/>
          Gracias al apoyo gestionado por Fundación, ahora tenemos acceso a comidas calientes y nutritivas cuando más lo necesitamos. Este gesto nos da tranquilidad, salud y la energía necesaria para seguir adelante.
          <br/><br/>
          Este acuerdo alimentario no solo nos ayuda a cubrir una necesidad básica; nos recuerda que no estamos solos. Agradecemos profundamente esta ayuda que llena nuestro plato, pero también nuestra esperanza. Fundación Seyva está transformando nuestra vida estudiantil y nos impulsa a seguir luchando por nuestros sueños&quot;
        </p>
      </div>
    </>
    ),
    buttonText: 'Conoce todo el caso',
    themeColorClass: 'bg-pink',
    cardClasses: 'bg-white',
    buttonClasses: 'bg-pink',
    textClass: 'text-pink'
  }
]
export const educationItems = [
    "Becas para Niñas en Secundaria Rural",
    "Apoyo Escolar para Niños con Discapacidad Intelectual",
    "Clases de Regularización en Matemáticas",
    "Talleres de Alfabetización para Adultos Mayores",
    "Equipamiento Tecnológico para Estudiantes de Preparatoria",
    "Becas Universitarias para Jóvenes Indígenas",
    "Cirugías Reconstructivas por Labio y Paladar Hendido",
    "Cursos de Robótica para Escuelas Públicas",
    "Capacitación Docente en Educación Inclusiva",
    "Apoyo Psicoeducativo para Estudiantes con Trastornos de Aprendizaje",
    "Material Escolar para Zonas Marginadas",
    "Becas para Niñas en Secundaria Rural",
    "Apoyo Escolar para Niños con Discapacidad Intelectual",
    "Clases de Regularización en Matemáticas",
    "Talleres de Alfabetización para Adultos Mayores",
    "Equipamiento Tecnológico para Estudiantes de Preparatoria",
    "Becas Universitarias para Jóvenes Indígenas",
    "Cirugías Reconstructivas por Labio y Paladar Hendido",
    "Cursos de Robótica para Escuelas Públicas",
    "Capacitación Docente en Educación Inclusiva",
    "Apoyo Psicoeducativo para Estudiantes con Trastornos de Aprendizaje",
];
export const healthItems = [
    "Quimioterapia para Cáncer de Mama",
    "Tratamiento Integral para Diabetes Tipo 2",
    "Cirugía de Cataratas para Adultos Mayores",
    "Apoyo Psicológico para Víctimas de Violencia",
    "Rehabilitación Post-Accidente Cerebrovascular",
    "Tratamiento Antirretroviral para VIH",
    "Cirugías Reconstructivas por Labio y Paladar Hendido",
    "Terapias Respiratorias para Niños con Asma Crónica",
    "Apoyo en Salud Mental para Jóvenes con Depresión",
    "Cobertura de Hemodiálisis para Pacientes Renales Crónicos",
    "Control Prenatal y Parto Humanizado para Mujeres en Zonas Rurales",
    "Cirugía de Cataratas para Adultos Mayores",
    "Apoyo Psicológico para Víctimas de Violencia",
    "Rehabilitación Post-Accidente Cerebrovascular",
    "Tratamiento Antirretroviral para VIH",
    "Cirugías Reconstructivas por Labio y Paladar Hendido",
    "Terapias Respiratorias para Niños con Asma Crónica",
    "Apoyo en Salud Mental para Jóvenes con Depresión",
    "Cobertura de Hemodiálisis para Pacientes Renales Crónicos",
    "Control Prenatal y Parto Humanizado para Mujeres en Zonas Rurales"    
];
export const foodItems = [
    "Desayunos Escolares Nutritivos",
    "Canastas Básicas para Familias en Inseguridad Alimentaria",
    "Comedores Comunitarios en Zonas Marginadas",
    "Suplementos Nutricionales para Niños con Desnutrición",
    "Alimentos Fortificados para Mujeres Embarazadas",
    "Entrega de Paquetes Alimentarios para Adultos Mayores",
    "Talleres de Educación Alimentaria y Nutricional",
    "Huertos Urbanos en Escuelas y Colonias Populares",
    "Apoyo Alimentario para Personas en Situación de Calle",
    "Comidas Calientes para Pacientes Hospitalizados sin Recursos",
    "Distribución de Leche y Cereales en Comunidades Indígenas",
    "Desayunos Escolares Nutritivos",
    "Canastas Básicas para Familias en Inseguridad Alimentaria",
    "Comedores Comunitarios en Zonas Marginadas",
    "Suplementos Nutricionales para Niños con Desnutrición",
    "Alimentos Fortificados para Mujeres Embarazadas",
    "Entrega de Paquetes Alimentarios para Adultos Mayores",
    "Talleres de Educación Alimentaria y Nutricional",
    "Huertos Urbanos en Escuelas y Colonias Populares",
    "Apoyo Alimentario para Personas en Situación de Calle",
    "Comidas Calientes para Pacientes Hospitalizados sin Recursos",
];
export const housingItems = [
    "Construcción de Vivienda para Familias en Extrema Pobreza",
    "Mejoramiento de Techos y Pisos de Tierra",
    "Rehabilitación de Viviendas Afectadas por Desastres Naturales",
    "Acceso a Materiales de Construcción Subsidiados",
    "Instalación de Baños y Sistemas Sanitarios Dignos",
    "Regularización Legal de la Tenencia de Vivienda",
    "Electrificación para Viviendas en Comunidades Rurales",
    "Acceso a Agua Potable en Zonas Marginadas",
    "Adaptación de Viviendas para Personas con Discapacidad",
    "Apoyo en Renta Temporal para Desplazados",
    "Asesoría Técnica para Autoconstrucción Segura",
    "Construcción de Vivienda para Familias en Extrema Pobreza",
    "Mejoramiento de Techos y Pisos de Tierra",
    "Rehabilitación de Viviendas Afectadas por Desastres Naturales",
    "Acceso a Materiales de Construcción Subsidiados",
    "Instalación de Baños y Sistemas Sanitarios Dignos",
    "Regularización Legal de la Tenencia de Vivienda",
    "Electrificación para Viviendas en Comunidades Rurales",
    "Acceso a Agua Potable en Zonas Marginadas",
    "Adaptación de Viviendas para Personas con Discapacidad",
    "Apoyo en Renta Temporal para Desplazados",
];
export const publicFileCards = [
  {
    title:'Educación',
    icon:"/white_health.svg",
    items: educationItems,
    color:'orange',
  },
  {
    title: 'Salud',
    icon: '/white_health.svg',
    items: healthItems,
    color: 'green',
  },
  {
    title:'Alimentación',
    icon:"/white_health.svg",
    items:foodItems,
    color:'pink',
  },
  {
    title: 'Vivienda',
    icon: "/white_health.svg",
    items: housingItems,
    color: 'purple',
  }
]
export const quotes = {
  nelsonMandela: {
    quote:(
        <>
        La superación de la pobreza no es un<br />
        gesto de caridad, es un acto de justicia.
        </>
    ),
    author:"Nelson Mandela"
  }
};
export const programsDossier = {
  health: {
    title: "Salud para vivir con dignidad",
    subtitle: "Cuidamos lo más valioso: la vida.",
    headerImage: `${baseAssetsUrl}/vida-sana.jpg`,
    name: "Sembrando bienestar",
    objective: `Fortalecer la salud integral de las comunidades en situación de vulnerabilidad mediante la prestación de servicios de atención médica primaria, el apoyo para cirugías menores, la entrega de insumos y equipos de salud, así como la realización de campañas de detección oportuna de enfermedades y acciones de educación en prevención y autocuidado, contribuyendo a una atención integral que eleve la calidad de vida y el bienestar de quienes más lo necesitan.`,
    color: "green",
    logo: "/SEYVA_LOGO_S.png",
    activities: [
      {
        name: "Atención médica básica",
        description: "Consultas, análisis, diagnósticos, etc. Cirugías: Urgentes, necesarias para una vida digna.",
        logo: "/icons/salud/stethoscope.svg"
      },
      {
        name: "Insumos médicos",
        description: "Especializados, escasos, de difícil acceso, tratamientos prescritos necesarios para una vida digna, etc.",
        logo: "/icons/salud/medication.svg"
      },
      {
        name: "Bienes",
        description: "Prótesis, Oxígeno, sillas de ruedas, etc.",
        logo: "/icons/salud/wheel_chair.svg"
      },
      {
        name: "Laboratorio Social",
        description: "Pláticas de salud, nutrición, salud mental, educación sexual, planificación familiar, brigadas multidisciplinarias, etc.",
        logo: "/icons/salud/lab.svg"
      }
    ]
  },
  education: {
    title: "Eduación que transforma vidas",
    subtitle: "Creemos en el poder del conocimiento.",
    headerImage: `${baseAssetsUrl}/puertas-abiertas.jpg`,
    name: "Educar para Crecer",
    objective: `Impulsar el acceso, permanencia y éxito escolar de niñas, niños, adolescentes y jóvenes en situación de vulnerabilidad, mediante apoyos integrales que incluyan bienes, insumos, becas, hospedaje, capacitación, tutorías y actividades extracurriculares, con la convicción de que la educación es una herramienta esencial de transformación social que abre oportunidades, fortalece sueños y construye un futuro más justo y equitativo.`,
    color: "orange",
    logo: "/SEYVA_LOGO_E.png",
    activities: [
      {
        name: "Apoyos adicionales",
        description: "Transporte, alimentación escolar, etc",
        logo: "/icons/educacion/book.svg"
      },
      {
        name: "Donaciones",
        description: "Bienes muebles, inmuebles, equipo de cómputo, útiles escolares, etc.",
        logo: "/icons/educacion/pencil.svg"
      },
      {
        name: "Becas",
        description: "Inscripciones, colegiaturas, etc.",
        logo: "/icons/educacion/mortarboard.svg"
      },
      {
        name: "Laboratorio Social",
        description: "Tutorías, talleres, círculos de lectura, refuerzo académico y capacitación comunitaria.",
        logo: "/icons/educacion/school_lab.svg"
      }
    ]
  },
  house: {
    title: "Vivienda que brinda esperanza",
    subtitle: "Un hogar digno es el inicio de una nueva historia.",
    headerImage: `${baseAssetsUrl}/techo-firme.jpg`,
    name: "Sueños que se Habitan",
    objective: `Promover el acceso a una vivienda segura, saludable y adecuada para personas y comunidades en situación de vulnerabilidad, mediante la construcción, rehabilitación y mejora de espacios habitacionales, así como la gestión de apoyos de hospedaje, materiales y asesoría técnica especializada, que fortalezcan la calidad de vida, garanticen una vida digna y favorezcan el arraigo comunitario. En el caso de estudiantes, impulsar el acceso a espacios de vivienda y hospedaje que faciliten su permanencia y desarrollo escolar.`,
    color: "purple",
    logo: "/SEYVA_LOGO_V.png",
    activities: [
      {
        name: "Remodelación",
        description: "Reparación de servicios básicos, daños estructurales, ampliación, etc.",
        logo: "/icons/vivienda/painter.svg"
      },
      {
        name: "Apoyos de alojamiento",
        description: "Estancia temporal, residencia, hospedaje, etc.",
        logo: "/icons/vivienda/house.svg"
      },
      {
        name: "Donaciones",
        description: "Materiales, muebles, inmuebles, insumos, etc.",
        logo: "/icons/vivienda/doors.svg"
      },
      {
        name: "Laboratorio Social",
        description: "Talleres comunitarios, asesorías técnicas y proyectos emergentes de mejora habitacional.",
        logo: "/icons/vivienda/hammer.svg"
      }
    ]
  },
  feed: {
    title: "Alimentación que nutre futuro",
    subtitle: "Nutrir es sembrar esperanza.",
    headerImage: `${baseAssetsUrl}/mesa-llena.jpg`,
    name: "Nutriendo Esperanza",
    objective: `Trabajar para que ningún estudiante ni familia tenga que enfrentar hambre. A través de la entrega solidaria de alimentos, la creación de comedores comunitarios y el apoyo de comercios locales que se suman a nuestra causa, llevamos nutrición y energía a quienes más lo necesitan. Con estas acciones no solo reducimos el hambre y prevenimos la desnutrición, también sembramos hábitos saludables, fortalecemos sueños y abrimos caminos hacia un futuro más digno y lleno de oportunidades.”`,
    color: "pink",
    logo: "/SEYVA_LOGO_A.png",
    activities: [
      {
        name: "Apoyos Básicos",
        description: "Despensas familiares, raciones individuales, vales de alimentos, etc.",
        logo: "/icons/alimentacion/family.svg"
      },
      {
        name: "Programas nutricionales",
        description: "Para niños, estudiantes, embarazadas y adultos mayores en situación de vulnerabilidad.",
        logo: "/icons/alimentacion/nutrition.svg"
      },
      {
        name: "Comedores comunitarios solidarios",
        description: "Para niños, estudiantes, embarazadas y adultos mayores en situación de vulnerabilidad.",
        logo: "/icons/alimentacion/group.svg"
      },
      {
        name: "Laboratorio Social",
        description: "Huertos escolares, proyectos productivos sustentables, jornadas alimentarias en comunidades vulnerables, etc.",
        logo: "/icons/alimentacion/hands.svg"
      }
    ]
  }
}

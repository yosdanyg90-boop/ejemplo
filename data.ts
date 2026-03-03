import { CareerCategory, UniversityGroup, GuideSection } from './types';

export const UCLV_DATA = {
  title: "Universidad Central \"Marta Abreu\" de Las Villas",
  image: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Universidad_Central_Marta_Abreu_de_Las_Villas.jpg",
  history: "Fundada el 30 de noviembre de 1952, la UCLV constituye actualmente el Centro de Educación Superior más importante de la región central de Cuba; ostenta la condición de Excelencia, otorgada por la Junta de Acreditación Nacional en 2016, y la Orden Carlos J. Finlay, por sus excepcionales aportes al progreso científico. La componen tres sedes o campus: la Sede Central, sitio fundacional; la Sede Pedagógica «Félix Varela» y la Sede «Manuel Fajardo».",
  structure: "La UCLV está integrada por doce Facultades en las que se estudian 55 carreras, de las cuales 31 han sido evaluadas de Excelencia. Su matrícula actual asciende a 9500 estudiantes en todos los tipos de curso, que incluyen el Curso Diurno, Curso por Encuentros y el Curso a Distancia. La variedad de su oferta académica de pregrado la posiciona como la universidad más multidisciplinaria del país, pues forma profesionales de las ciencias técnicas, agropecuarias, pedagógicas, económicas, sociales, humanísticas, exactas y de la cultura física. Asimismo, ofrece 23 programas doctorales, 49 programas académicos de Maestría y 5 especialidades.",
  mission: "Formar profesionales competentes en las ciencias técnicas, agropecuarias, pedagógicas, económicas, sociales, humanísticas, exactas y de la cultura física, mediante la educación de pregrado, la superación continua y el posgrado, basada en el desarrollo de las ciencias, la tecnología y la innovación, con calidad, integralidad y patriotismo, en función de satisfacer la demanda de la región central y el país en general, para lo cual dispone de instalaciones adecuadas y un capital humano de elevado nivel científico, humanista y con tradición de excelencia en su trabajo."
};

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: 'intro',
    title: 'La etapa de selección',
    icon: 'user',
    content: [
      "La elección de la profesión constituye una decisión personal muy importante para el futuro de los jóvenes. Es fundamental contar con un acompañamiento y realizar una correcta orientación vocacional y profesional.",
      "Una inadecuada elección profesional provocaría desmotivación hacia los estudios, rezago académico, deserción universitaria y, en consecuencia, el posible fracaso académico, cuyos resultados tienen gran impacto en lo social, económico y personal.",
      "La orientación profesional ayuda a tomar decisiones correctas y oportunas sobre el futuro académico y profesional, alineando lo que atrae al estudiante con lo que puede llevar a cabo con éxito."
    ]
  },
  {
    id: 'vias-ingreso',
    title: 'Vías de Ingreso',
    icon: 'graduation-cap',
    content: [
      "El acceso a la Universidad en Cuba se ha diversificado. Todo estudiante que egresa del nivel Preuniversitario tiene garantizada su continuidad de estudios en el nivel terciario si así lo desea.",
      {
        type: 'point',
        title: 'Preuniversitario (Grado 12)',
        text: 'Pueden realizar o no los exámenes de ingreso y solicitar carreras del plan de plazas en tres otorgamientos: aprobados, desaprobados y no presentados.',
        icon: 'book'
      },
      {
        type: 'point',
        title: 'Concurso',
        text: 'Para cualquier persona hasta 28 años, incluyendo graduados de cursos anteriores, técnico medio o FOC. Tiene un plan de plazas independiente.',
        icon: 'trophy'
      },
      {
        type: 'point',
        title: 'Orden 18 y SMVF',
        text: 'Estímulo para jóvenes que cumplen el Servicio Militar Activo o Voluntario Femenino, permitiéndoles optar por plazas ofertadas para esta vía.',
        icon: 'star'
      },
      {
        type: 'point',
        title: 'Curso por Encuentros (CPE)',
        text: 'Clases una vez por semana o cada 15 días. No requiere exámenes de ingreso; se ordena por el índice académico de la enseñanza precedente.',
        icon: 'calendar'
      },
      {
        type: 'point',
        title: 'Educación a Distancia (EaD)',
        text: 'Basado en el autoaprendizaje. No requiere exámenes de ingreso y se ordena por índice académico.',
        icon: 'globe'
      }
    ]
  },
  {
    id: 'como-elegir',
    title: '¿Cómo elegir la carrera?',
    icon: 'target',
    content: [
      "La elección es un proceso complejo y multifactorial. Se recomienda:",
      "• Tener información sobre las características y contenido de las carreras que más te interesan.",
      "• Valorar con objetividad tus capacidades, habilidades específicas y motivaciones reales.",
      "• No es una acción unilateral; el estudiante elige, pero también es 'elegido' por sus resultados y capacidades.",
      "• Considerar que la vocación remite al sentimiento de realización personal al experimentar un interés intelectual y personal genuino hacia la profesión."
    ]
  },
  {
    id: 'boleta',
    title: 'Llenado de la Boleta',
    icon: 'clipboard',
    content: [
      "El sistema permite seleccionar hasta diez (10) opciones. Se recomienda:",
      "1. Las primeras opciones deben ser las de mayor interés personal ('qué me gusta más').",
      "2. Definirlas considerando el promedio de calificaciones (50%) y los resultados de exámenes de ingreso (50%).",
      "3. No rellenar la boleta con carreras que NO interesan solo por completar las 10 opciones. Una vez otorgada, es difícil cambiar.",
      "4. Una diferencia de hasta 10 puntos en el escalafón histórico no es significativa, ya que los resultados del examen pueden reducir la brecha."
    ]
  },
  {
    id: 'ciclo-corto',
    title: 'Educación de Ciclo Corto',
    icon: 'clock',
    content: [
      "Formación profesional de perfil terminal (2 a 3 años) que responde a necesidades de producción y servicios.",
      "Se distingue por su enfoque teórico-práctico. La calificación supera a la de un técnico medio pero es inferior a la de un graduado universitario.",
      "Requisito: Ser graduado de nivel medio superior. Se puede solicitar dentro de las 10 opciones de la boleta.",
      "Prioridad de otorgamiento: Aprobados en exámenes de ingreso, luego desaprobados, no presentados y otros graduados."
    ]
  },
  {
    id: 'examenes',
    title: 'Exámenes de Ingreso',
    icon: 'edit',
    content: [
      "Existen dos convocatorias: Ordinaria (generalmente en mayo) y Extraordinaria (para casos excepcionales muy justificados).",
      "Reclamaciones: Si estás inconforme con la nota, puedes solicitar revisión en un plazo de 24 horas. El fallo del tribunal es inapelable.",
      "Derecho a ver el examen: Solo si previamente reclamaste revisión y tu nota supera los 40 puntos."
    ]
  },
  {
    id: 'alternativas',
    title: 'Otras Alternativas',
    icon: 'help-circle',
    content: [
      "Si no alcanzas ninguna opción y mantienes el interés por estudiar:",
      "• Puedes presentarte de nuevo el año siguiente por la vía de Concurso, Curso por Encuentros o Educación a Distancia.",
      "• Los varones pueden acogerse a la Orden 18 tras el Servicio Militar Activo.",
      "• Las jóvenes pueden optar por el Servicio Militar Voluntario Femenino para obtener o cambiar una carrera."
    ]
  }
];

export const CAREER_CATEGORIES: CareerCategory[] = [
  {
    id: 'agropecuarias',
    title: 'Ciencias Agropecuarias',
    icon: 'leaf',
    type: 'uclv',
    careers: [
      { id: 'agro-1', name: 'Agronomía', description: 'La dirección de la producción agropecuaria que tiene como objetivo la obtención de alimentos y materias primas tanto de origen vegetal como animal, constituye una de las principales tareas que llevarás a cabo como profesional. Estarás capacitado para ejercer la dirección integral del proceso de producción, logrando el máximo rendimiento por unidad de área, la mayor calidad y el menor costo en las condiciones específicas de cada lugar. La ciencia agropecuaria se apoya en las ciencias exactas, biológicas y técnicas, así como en la economía, la planificación, la cibernética y otras.' },
      { id: 'agro-2', name: 'Biología', description: 'Realizará estudios no sólo de los seres vivos, sino también de los fundamentos químicos, químico-físicos y físicos de los mecanismos y procesos biológicos. El estudio de los seres vivos, plantas y animales, tanto en su medio natural como en condiciones controladas de laboratorio, son actividades propias de esta profesión.' },
      { id: 'agro-3', name: 'Ingeniería Agrícola', description: 'Como profesional de la Ingeniería Agrícola serás capaz de actuar en los procesos tecnológicos mecanizados de la agricultura, en los que diriges, bajo criterios técnico-económicos, las máquinas, los equipos e instalaciones mecánicas de la producción agropecuaria. Al emplear en dicha producción la maquinaria agropecuaria necesaria, debes conservar su capacidad de trabajo, contra el desgaste por la explotación y el envejecimiento de las piezas. Actuarás sobre la maquinaria agropecuaria, los talleres de reparación y mantenimiento y en las instalaciones mecánicas agropecuarias, al planificar, organizar, dirigir, controlar y evaluar, la explotación y las reparaciones del parque de maquinarias, así como de las instalaciones mecánicas.' },
      { id: 'agro-4', name: 'Medicina Veterinaria', description: 'Garantizar la salud animal y el proceso productivo son actividades para las cuales se encuentra preparado un médico veterinario, con el objetivo de lograr alimentos de alta calidad biológica y sanitaria con la máxima economía. Otro aspecto de interés para esta profesión es la prevención de las enfermedades, por lo que debe mantenerse un control estricto en nuestras fronteras oficiales, puertos y aeropuertos, impidiendo la entrada de enfermedades que no se padecen en nuestro territorio nacional.' },
      { id: 'agro-5', name: 'Educación Agropecuaria', description: 'Garantiza la formación de profesores para trabajar las distintas especialidades técnicas de los centros de la Educación Técnica y Profesional en el sector agropecuario.' },
    ]
  },
  {
    id: 'economicas',
    title: 'Ciencias Económicas',
    icon: 'chart',
    type: 'uclv',
    careers: [
      { id: 'econ-1', name: 'Contabilidad y Finanzas', description: 'Como profesional de esta rama, serás capaz de dar respuesta idónea y oportuna a todos los niveles de información económica y financiera, para tomar decisiones, cumplir obligaciones, ejercer control sobre los bienes, derechos y patrimonios de las empresas. Además, contarás con conocimientos amplios de las técnicas contables, el cálculo de los costos, la implantación de los sistemas de contabilidad y costos, las auditorias y los análisis económicos y financieros.' },
      { id: 'econ-2', name: 'Economía', description: 'Profesional capaz de proyectar hacia el futuro los costos de producción, así como organizar y controlar los procesos técnicos y sus costos desde la posición de búsqueda de máxima eficiencia económica, con amplia visión de la economía nacional e internacional. Podrás valorar la importancia que tienen en la actualidad los aspectos que inciden en la eficiencia y en el proceso de perfeccionamiento empresarial, y su repercusión para la economía del país.' },
      { id: 'econ-3', name: 'Turismo', description: 'Su objeto de trabajo está constituido en lo fundamental por los procesos de desarrollo, gestión y comercialización de los productos turísticos (atractivos, viajes, entidades y territorios) que se llevan a cabo en el sector de turismo y en el sistema de interrelaciones que ellos generan. Adquirirás una cultura general y conocimientos para la apreciación artística, dominio adecuado del patrimonio de la nación, así como de la geografía turística nacional. Todo ello unido a la sensibilidad sobre el tema medioambiental y conocimientos adecuados para ser un buen interlocutor con los especialistas del ramo.' },
      { id: 'econ-4', name: 'Educación en Economía', description: 'Garantiza la formación de profesores para trabajar las distintas especialidades técnicas de los centros de la Educación Técnica y Profesional en el área económica.' },
    ]
  },
  {
    id: 'sociales',
    title: 'Ciencias Sociales',
    icon: 'book',
    type: 'uclv',
    careers: [
      { id: 'soc-1', name: 'Derecho', description: 'El sistema jurídico de nuestro país constituye un todo armónico, democrático, estrechamente vinculado con las masas, capaz de servir a los fines de la justicia socialista y a la elevación de la conciencia jurídica de nuestra ciudadanía. Tan nobles fines demandan de ti, como jurista, un alto nivel técnico-profesional y una cabal conciencia política, revolucionaria, de clase. Su actividad como profesional del derecho socialista es servir cada vez más eficientemente a los intereses de nuestra sociedad.' },
      { id: 'soc-2', name: 'Filosofía', description: 'Este profesional debe poseer una amplia cultura filosófica y científico-social, que le permita insertarse creadoramente en la lucha de las ideas que caracterizan al mundo contemporáneo desde posiciones revolucionarias. Su labor fundamental está dirigida a la interpretación de los procesos de producción y reproducción de la vida social y el sistema de interrelaciones que ellos generan.' },
      { id: 'soc-3', name: 'Psicología', description: 'Como psicólogo estudiarás al ser humano como individualidad y como parte del colectivo, actuando de manera directa en la transformación de la vida. En esta labor establecerás una colaboración dinámica con distintos especialistas: médicos, economistas, sociólogos, maestros y otros. Esto requiere que posea un alto nivel técnico, creatividad en el trabajo y capacidad para llevar a cabo una labor educativa específica.' },
      { id: 'soc-4', name: 'Sociología', description: 'El sociólogo tiene como objeto de estudio «la sociedad» en su complejidad y heterogeneidad. El sociólogo está capacitado para diagnosticar, evaluar, pronosticar y contribuir to la solución de problemas sociales, así como participar en la toma de decisiones y en el diseño de alternativas de cambios sociales a diferentes escalas y esferas de lo social.' },
      { id: 'soc-5', name: 'Gestión Sociocultural para el Desarrollo', description: 'Esta carrera integra una serie de conocimientos relacionados con la Historia del Arte, la Sociología y las Ciencias Sociales. El objeto de trabajo de este profesional se vincula con el trabajo sociocultural comunitario, asesorías, promoción, animación, gestión cultural y turística. Las acciones de intervención sociocultural son capaces de convertir cualquier centro laboral, barrio, comunidad o cooperativa en un espacio de socialización de la cultura.' },
      { id: 'soc-6', name: 'Trabajo Social', description: 'El Licenciado en Trabajo Social es un profesional capacitado para intervenir en problemáticas sociales, promoviendo el bienestar de individuos, grupos y comunidades. Su labor se enfoca en la prevención, asistencia y rehabilitación social, trabajando en estrecha colaboración con instituciones y organizaciones para fomentar la justicia social y el desarrollo humano.' },
    ]
  },
  {
    id: 'construcciones',
    title: 'Construcciones',
    icon: 'building',
    type: 'uclv',
    careers: [
      { id: 'const-1', name: 'Arquitectura', description: 'Como profesional de esta rama será el principal encargado de la creación de un entorno confortable en ambientes exteriores e interiores. El arquitecto es un profesional de perfil amplio. Figuran entre sus principales desempeños: trabajar a pie de obra como constructor, como proyectista de obras de arquitectura, en el mantenimiento y rehabilitación de edificios, así como inversionista de obras de arquitectura.' },
      { id: 'const-2', name: 'Ingeniería Civil', description: 'El ingeniero civil es el profesional universitario cuyo objetivo fundamental de trabajo es la producción de construcciones. Esta producción comprende el planeamiento, la proyección, el diseño, la construcción, el mantenimiento, la reparación, la investigación y la dirección de la ejecución de las obras estructurales: edificios, puentes, complejos industriales, obras viales, carreteras y vías férreas.' },
      { id: 'const-3', name: 'Ingeniería Hidráulica', description: 'Como futuro profesional de esta rama, tendrá como objetivo fundamental la explotación racional de los recursos hidráulicos. Tendrá a su cargo la conservación sistemática y la construcción de nuevos sistemas de acueductos alcantarillado, el aprovechamiento racional de los recursos hidráulicos, los sistemas de control de inundaciones, los sistemas de tratamiento de residuales y la distribución racional de agua.' },
      { id: 'const-4', name: 'Educación Construcción', description: 'Garantiza la formación de profesores para trabajar las distintas especialidades técnicas de los centros de la Educación Técnica y Profesional en el área de la construcción.' },
    ]
  },
  {
    id: 'cultura_fisica',
    title: 'Cultura Física y el Deporte',
    icon: 'run',
    type: 'uclv',
    careers: [
      { id: 'cf-1', name: 'Cultura Física', description: 'Durante la carrera estudiará disciplinas relacionadas con la teoría y metodología de la actividad física y la dirección de la cultura física, la didáctica del deporte y de la educación física, la cultura física terapéutica y profiláctica y la recreación física. El graduado está preparado para vincularte a la cultura física terapéutica, las áreas deportivas escolares y sociales y a la recreación física.' },
    ]
  },
  {
    id: 'pedagogicas',
    title: 'Ciencias pedagógicas',
    icon: 'board',
    type: 'uclv',
    careers: [
      { id: 'ped-1', name: 'Educación Preescolar', description: 'Prepara a los futuros docentes para trabajar como educadores de círculos infantiles, promotores del programa Educa a tu Hijo o maestros del grado Preescolar de las escuelas primarias.' },
      { id: 'ped-2', name: 'Educación Primaria', description: 'Prepara a los maestros en escuelas primarias, formándolos para impartir las materias básicas y contribuir a la formación integral de los niños en esta etapa fundamental.' },
      { id: 'ped-3', name: 'Educación Especial', description: 'Prepara a los futuros docentes como maestros en escuelas especiales, atendiendo necesidades educativas específicas y promoviendo la inclusión y el desarrollo máximo de las potencialidades de cada estudiante.' },
      { id: 'ped-4', name: 'Marxismo–Leninismo e Historia', description: 'Prepara a los futuros docentes para el trabajo en escuelas secundarias básicas y centros de nivel medio superior en la enseñanza de la historia y las ciencias sociopolíticas.' },
      { id: 'ped-5', name: 'Educación en Lengua Extranjera', description: 'Forma profesores capaces de enseñar idiomas en diversos niveles educativos, desarrollando habilidades comunicativas y culturales en los estudiantes.' },
      { id: 'ped-7', name: 'Español–Literatura', description: 'Prepara a los futuros docentes para el trabajo en escuelas secundarias básicas y centros de nivel medio superior, fomentando la lectura, escritura y comunicación.' },
      { id: 'ped-8', name: 'Matemática', description: 'Prepara a los futuros docentes para el trabajo en escuelas secundarias básicas y centros de nivel medio superior, enseñando matemática y desarrollando el pensamiento lógico.' },
      { id: 'ped-9', name: 'Física', description: 'Prepara a los futuros docentes para el trabajo en escuelas secundarias básicas y centros de nivel medio superior, vinculando la teoría con la práctica experimental.' },
      { id: 'ped-10', name: 'Biología', description: 'Prepara a los futuros docentes para el trabajo en escuelas secundarias básicas y centros de nivel medio superior en el campo de las ciencias biológicas.' },
      { id: 'ped-11', name: 'Geografía', description: 'Prepara a los futuros docentes para el trabajo en escuelas secundarias básicas y centros de nivel medio superior en la enseñanza de la geografía.' },
      { id: 'ped-12', name: 'Química', description: 'Prepara a los futuros docentes para el trabajo en escuelas secundarias básicas y centros de nivel medio superior mediante la teoría y la experimentación.' },
      { id: 'ped-13', name: 'Educación Laboral', description: 'Prepara a los futuros docentes para el trabajo en escuelas secundarias básicas, desarrollando habilidades técnicas y prácticas en estudiantes.' },
      { id: 'ped-14', name: 'Informática', description: 'Prepara a los futuros docentes para el trabajo en escuelas secundarias básicas y centros de nivel medio superior en la enseñanza de la computación.' },
      { id: 'ped-22', name: 'Logopedia', description: 'Al concluir la carrera los egresados están preparados para ejercer su profesión como maestros logopedas en círculos infantiles, escuelas primarias y especiales y centros de diagnóstico.' },
      { id: 'ped-23', name: 'Pedagogía–Psicología', description: 'Ofrece una amplia preparación para trabajar como profesores de las escuelas pedagógicas, psicopedagogos en centros de diagnóstico y orientación, así como en diversos niveles escolares.' },
      { id: 'ped-24', name: 'Educación Artística', description: 'Prepara a los futuros docentes para el trabajo en escuelas secundarias básicas y centros de nivel medio superior en la apreciación y expresión artística.' },
    ]
  },
  {
    id: 'humanidades',
    title: 'Humanidades',
    icon: 'pen',
    type: 'uclv',
    careers: [
      { id: 'hum-1', name: 'Comunicación Social', description: 'El comunicador social está dotado de una formación integral en que lo técnico, político, económico y cultural le permiten perfeccionar los procesos de comunicación en las diferentes organizaciones de masas y políticas, empresas, e instituciones.' },
      { id: 'hum-2', name: 'Lengua Inglesa (con segunda Lengua Extranjera)', description: 'Esta carrera forma profesionales con un alto dominio de la lengua inglesa y una segunda lengua extranjera. Desarrolla habilidades de traducción, interpretación y análisis lingüístico.' },
      { id: 'hum-3', name: 'Letras', description: 'Como profesional de las letras deberá poseer vastos conocimientos en el campo de la cultura con especial énfasis en la literatura y la lingüística. Será un promotor cultural que indaga en su lengua y en la literatura nacional e internacional.' },
      { id: 'hum-4', name: 'Periodismo', description: 'El periodismo abarca un campo particular de la comunicación que incluye el proceso de producción, difusión e intercambio de información. Exige una rigurosa preparación política, ideológica, cultural y técnica.' },
    ]
  },
  {
    id: 'electrica',
    title: 'Ingeniería Eléctrica',
    icon: 'zap',
    type: 'uclv',
    careers: [
      { id: 'elec-1', name: 'Ingeniería Eléctrica', description: 'Los medios electrotécnicos empleados en la generación, transmisión, distribución y utilización de la energía eléctrica son parte fundamental de tu objeto de trabajo. Realizarás actividades de proyección, explotación y reparación de sistemas electro-energéticos.' },
      { id: 'elec-2', name: 'Ingeniería en Automática', description: 'El ingeniero en Automática tiene como labor principal la explotación de los sistemas de instrumentación y control. Se enfoca en la automatización de procesos industriales mediante el uso de tecnologías avanzadas.' },
      { id: 'elec-3', name: 'Ingeniería en Telecomunicaciones y Electrónica', description: 'Los sistemas de telecomunicación que permiten la transmisión de la información, utilizando las técnicas más apropiadas, serán su objeto de trabajo fundamental. La electrónica es vital para el desarrollo de redes de comunicación modernas.' },
    ]
  },
  {
    id: 'mecanica',
    title: 'Ingeniería Mecánica e Industrial',
    icon: 'gear',
    type: 'uclv',
    careers: [
      { id: 'mech-1', name: 'Ingeniería Industrial', description: 'Se dedica al diseño y operación de sistemas productivos y de servicios. Se encarga de la organización de la producción, logística, y la optimización de recursos para garantizar eficiencia y calidad.' },
      { id: 'mech-2', name: 'Ingeniería Mecánica', description: 'Las máquinas, equipos e instalaciones industriales serán la base del trabajo fundamental, así como su construcción, proyección y explotación. Te vincularás a procesos de producción de piezas y transformación de energía.' },
      { id: 'mech-3', name: 'Educación Mecánica', description: 'Garantiza la formación de profesores para trabajar las distintas especialidades técnicas de los centros de la Educación Técnica y Profesional en el área de mecánica.' },
    ]
  },
  {
    id: 'quimica_farmacia',
    title: 'Química-Farmacia',
    icon: 'flask',
    type: 'uclv',
    careers: [
      { id: 'chem-1', name: 'Ciencias Farmacéuticas', description: 'Encargado de abordar científicamente todo lo relacionado con los medicamentos, desde su concepción y producción hasta su uso clínico. Trabaja conjuntamente con el cuerpo médico.' },
      { id: 'chem-2', name: 'Química', description: 'Estudia las sustancias y sus transformaciones a nivel molecular. El químico desarrolla funciones de investigación aplicada, síntesis de compuestos y control químico de procesos.' },
      { id: 'chem-3', name: 'Ingeniería Química', description: 'Tiene como propósito la producción de productos químicos y bioquímicos con calidad y eficiencia. Se enfoca en el diseño y operación de procesos industriales.' },
    ]
  },
  {
    id: 'matematica_fisica',
    title: 'Matemática Física y Computación',
    icon: 'cpu',
    type: 'uclv',
    careers: [
      { id: 'math-1', name: 'Ciencias de la Información', description: 'Se ocupa de la gestión de la información, sus fuentes, flujos y procesos. Utiliza técnicas modernas de planificación y organización de fondos documentarios.' },
      { id: 'math-2', name: 'Física', description: 'Estudia los fenómenos naturales desde la escala del micro mundo hasta el universo. Participa en áreas de vanguardia como la ciencia de materiales, microelectrónica y aplicaciones del láser.' },
      { id: 'math-3', name: 'Ingeniería en Informática', description: 'Se enfoca en la automatización de sistemas de información en organismos y empresas. Se ocupa de la captación, transmisión, almacenamiento y tratamiento de datos.' },
      { id: 'math-4', name: 'Ciencias de la Computación', description: 'Su tarea fundamental es desarrollar al máximo las capacidades de la computadora como sistema de procesamiento de información. Interviene en el diseño de algoritmos y software.' },
      { id: 'math-5', name: 'Matemática', description: 'Profesional altamente capacitado en la creación de modelos matemáticos para fenómenos científicos, técnicos y económicos. Utiliza el cálculo numérico y la lógica.' },
    ]
  },
  {
    id: 'arte_other',
    title: 'Carreras de Arte',
    icon: 'palette',
    type: 'other',
    careers: [
      { id: 'art-1', name: 'Arte Teatral', description: 'Forma actores, directores y dramaturgos para la creación escénica profesional.' },
      { id: 'art-2', name: 'Artes Plásticas', description: 'Desarrolla artistas visuales en pintura, escultura, grabado y restauración.' },
      { id: 'art-3', name: 'Arte Danzario', description: 'Forma bailarines, coreógrafos y profesores de danza con alto nivel técnico y artístico.' },
      { id: 'art-4', name: 'Música', description: 'Prepara instrumentistas, cantantes, directores y compositores con excelencia interpretativa.' },
      { id: 'art-5', name: 'Medios de Com. Audiovisual', description: 'Forma realizadores de cine, radio y TV en dirección, fotografía, sonido y edición.' },
      { id: 'art-6', name: 'Historia del Arte', description: 'Investiga, promueve y preserva el patrimonio artístico en museos, galerías e instituciones culturales.' },
    ]
  },
  {
    id: 'medicas_other',
    title: 'Ciencias Médicas',
    icon: 'health',
    type: 'other',
    careers: [
      { id: 'med-1', name: 'Medicina', description: 'Previene, diagnostica y trata enfermedades con un enfoque clínico, social y humanista integral.' },
      { id: 'med-2', name: 'Estomatología', description: 'Cuida la salud bucal, previniendo y tratando enfermedades mediante procedimientos clínicos.' },
      { id: 'med-3', name: 'Enfermería', description: 'Brinda cuidados integrales de salud a personas, familias y comunidades en todos los niveles.' },
      { id: 'med-4', name: 'Imagenología y Radiofísica', description: 'Obtiene imágenes médicas (Rayos X, TAC) y aplica tratamientos seguros con radiaciones.' },
      { id: 'med-5', name: 'Nutrición', description: 'Evalúa estados nutricionales y diseña dietas para promover la salud y tratar enfermedades.' },
      { id: 'med-6', name: 'Rehabilitación en Salud', description: 'Aplica terapias físicas para recuperar capacidades funcionales en pacientes con discapacidad.' },
      { id: 'med-7', name: 'Logofonoaudiología', description: 'Trata trastornos del habla, lenguaje, voz y audición para mejorar la comunicación humana.' },
      { id: 'med-8', name: 'Higiene y Epidemiología', description: 'Vigila y controla enfermedades y riesgos ambientales para proteger la salud de la población.' },
      { id: 'med-9', name: 'Optometría y Óptica', description: 'Diagnostica defectos visuales y prescribe correcciones ópticas para el cuidado de la visión.' },
      { id: 'med-10', name: 'Bioanálisis Clínico', description: 'Realiza análisis de laboratorio de muestras biológicas para el diagnóstico médico.' },
      { id: 'med-11', name: 'Sistemas de Inf. en Salud', description: 'Gestiona estadísticas, registros médicos y tecnologías de información en el sistema de salud.' },
    ]
  },
  {
    id: 'tecnicas_other',
    title: 'Ciencias Técnicas (Otras)',
    icon: 'gear',
    type: 'other',
    careers: [
      { id: 'tech-1', name: 'Ingeniería Metalúrgica', description: 'Obtiene y procesa metales y aleaciones a partir de minerales para su uso industrial.' },
      { id: 'tech-2', name: 'Ingeniería de Minas', description: 'Planifica la extracción de recursos minerales mediante minería superficial o subterránea.' },
      { id: 'tech-3', name: 'Ingeniería Geológica', description: 'Evalúa el subsuelo para la construcción y la búsqueda de recursos minerales e hídricos.' },
      { id: 'tech-4', name: 'Ingeniería en Ciencias Informáticas (UCI)', description: 'Produce software y gestiona proyectos TIC con enfoque en innovación y ciberseguridad.' },
    ]
  },
  {
    id: 'naturales_other',
    title: 'Ciencias Naturales (Otras)',
    icon: 'atom',
    type: 'other',
    careers: [
      { id: 'nat-1', name: 'Microbiología', description: 'Estudia microorganismos y su aplicación en salud, industria alimentaria y saneamiento ambiental.' },
      { id: 'nat-2', name: 'Bioquímica', description: 'Analiza la vida a nivel molecular, clave para el diagnóstico clínico, fármacos y la biotecnología moderna.' },
    ]
  },
  {
    id: 'diseno_other',
    title: 'Diseño',
    icon: 'pen',
    type: 'other',
    careers: [
      { id: 'des-1', name: 'Diseño', description: 'Crea objetos (Industrial) y mensajes visuales (Comunicación) innovadores, funcionales y estéticos.' },
    ]
  },
];

export const UNIVERSITIES: UniversityGroup[] = [
  {
    ministry: 'Adscritas al MES',
    universities: [
      'Universidad de Pinar del Río Hermanos Saíz Montes de Oca',
      'Universidad de la Isla de la Juventud Jesús Montané Oropesa',
      'Universidad de Artemisa',
      'Universidad Agraria de La Habana Fructuoso Rodríguez Pérez',
      'Universidad de La Habana',
      'Universidad Tecnológica de La Habana José Antonio Echeverría (Cujae)',
      'Universidad de las Ciencias Informáticas',
      'Universidad de Ciencias Pedagógicas Enrique José Varona',
      'Universidad de Ciencias de la Cultura Física y el Deporte Manuel Fajardo',
      'Universidad de Matanzas',
      'Universidad de Cienfuegos Carlos Rafael Rodríguez',
      'Universidad Central Marta Abreu de Las Villas',
      'Universidad de Sancti Spíritus José Martí Pérez',
      'Universidad de Ciego de Ávila Máximo Gómez Báez',
      'Universidad de Camagüey Ignacio Agramonte Loynaz',
      'Universidad de Las Tunas',
      'Universidad de Holguín',
      'Universidad de Moa Dr. Antonio Núñez Jiménez',
      'Universidad de Granma',
      'Universidad de Oriente',
      'Universidad de Guantánamo',
      'Escuela Superior de Cuadros del Estado y del Gobierno'
    ]
  },
  {
    ministry: 'Adscritas al MINSAP',
    universities: [
      'Universidad de Ciencias Médicas de Pinar del Río',
      'Facultad de Ciencias Médicas de Artemisa',
      'Escuela Latinoamericana de Medicina',
      'Universidad de Ciencias Médicas de La Habana',
      'Facultad de Ciencias Médicas de Mayabeque',
      'Universidad de Ciencias Médicas de Matanzas',
      'Universidad de Ciencias Médicas de Cienfuegos',
      'Universidad de Ciencias Médicas de Villa Clara',
      'Universidad de Ciencias Médicas de Sancti Spíritus',
      'Universidad de Ciencias Médicas de Ciego de Ávila',
      'Universidad de Ciencias Médicas de Camagüey',
      'Universidad de Ciencias Médicas de Las Tunas',
      'Universidad de Ciencias Médicas de Holguín',
      'Universidad de Ciencias Médicas de Granma',
      'Universidad de Ciencias Médicas de Santiago de Cuba',
      'Universidad de Ciencias Médicas de Guantánamo'
    ]
  },
  {
    ministry: 'Adscrita al MINCULT',
    universities: [
      'Universidad de las Artes'
    ]
  },
  {
    ministry: 'Adscrita al Comité Central del PCC',
    universities: [
      'Escuela Superior del PCC Ñico López'
    ]
  },
  {
    ministry: 'Adscrita al MINREX',
    universities: [
      'Instituto Superior de Relaciones Internacionales Raúl Roa García'
    ]
  },
  {
    ministry: 'Adscritas al MINFAR',
    universities: [
      'Instituto Técnico Militar José Martí',
      'Escuela Interarmas de las Fuerzas Armadas Revolucionarias General Antonio Maceo',
      'Escuela Interarmas General José Maceo',
      'Escuela Militar Superior Comandante Arídes Estévez Sánchez',
      'Universidad de Ciencias Médicas de las Fuerzas Armadas Revolucionarias',
      'Academia de las Fuerzas Armadas Revolucionarias General Máximo Gómez',
      'Academia Naval Granma',
      'Colegio de Defensa Nacional'
    ]
  },
  {
    ministry: 'Adscrita al MININT',
    universities: [
      'Universidad del Ministerio del Interior Eliseo Reyes Rodríguez, Capitán San Luis'
    ]
  }
];
// Plan UNAD: solo cursos obligatorios según el Plan de Estudios Individual PEI 1.1.
 // Calificaciones deliberadamente omitidas: se añadirán después mediante formularios editables en la web.
window.ACADEMIC_DATA = {
  unad: {
    institution: "Universidad Nacional Abierta y a Distancia (UNAD)",
    program: "Licenciatura en Lenguas Extranjeras con Énfasis en Inglés",
    snies: "107200",
    qualifiedRegistration: "Resolución 018456",
    totalCredits: 160,
    periods: [
      { number: 1, courses: [
        { name: "Ética y ciudadanía", code: "40002", credits: 3, component: "Básico" },
        { name: "Competencias Comunicativas", code: "40003", credits: 3, component: "Básico" },
        { name: "Introducción a la Licenciatura en Lenguas Extranjeras con Énfasis en Inglés", code: "503438688", credits: 3, component: "Específico" },
        { name: "Elementary English", code: "503438689", credits: 3, component: "Específico" },
        { name: "Cátedra Unadista", code: "80017", credits: 3, component: "Básico" }
      ]},
      { number: 2, courses: [
        { name: "Herramientas Digitales para la Gestión del Conocimiento", code: "200610", credits: 3, component: "Básico" },
        { name: "Pensamiento Lógico y Matemático", code: "200611", credits: 3, component: "Básico" },
        { name: "Matemáticas para la Resolución de Problemas", code: "517031", credits: 3, component: "Específico" },
        { name: "English I", code: "518002", credits: 3, component: "Específico" },
        { name: "Epistemología e Historia de la Pedagogía", code: "520027", credits: 4, component: "Específico" }
      ]},
      { number: 3, courses: [
        { name: "Fundamentos y Generalidades de Investigación", code: "150001", credits: 3, component: "Básico", prerequisites: ["700004"] },
        { name: "Introduction to Linguistics", code: "503438691", credits: 3, component: "Específico", prerequisites: ["520027", "518002"] },
        { name: "Teorías del Aprendizaje", code: "517022", credits: 3, component: "Específico", prerequisites: ["520027"] },
        { name: "Lengua Materna", code: "518003", credits: 2, component: "Específico" },
        { name: "English II", code: "518007", credits: 3, component: "Específico", prerequisites: ["518002"] },
        { name: "Foreign Language Acquisition and Learning", code: "518015", credits: 2, component: "Específico", prerequisites: ["518002"] }
      ]},
      { number: 4, courses: [
        { name: "Didáctica", code: "517020", credits: 3, component: "Específico", prerequisites: ["517022"] },
        { name: "English III", code: "518008", credits: 3, component: "Específico", prerequisites: ["518007"] },
        { name: "English Phonetics", code: "518014", credits: 2, component: "Específico", prerequisites: ["503438691", "518007"] },
        { name: "Ética de la Profesión Docente", code: "520025", credits: 3, component: "Específico", prerequisites: ["517022"] },
        { name: "Evaluación", code: "520026", credits: 3, component: "Específico", prerequisites: ["517022"] }
      ]},
      { number: 5, courses: [
        { name: "Administración y Gestión Educativa", code: "500001", credits: 3, component: "Específico", prerequisites: ["520025"] },
        { name: "Didactics of English", code: "503438690", credits: 3, component: "Específico", prerequisites: ["518014", "518008"] },
        { name: "Enfoques Curriculares", code: "517021", credits: 3, component: "Específico", prerequisites: ["520026"] },
        { name: "Methodology in Foreign Language Teaching", code: "518005", credits: 3, component: "Específico", prerequisites: ["517020", "518008"] },
        { name: "English IV", code: "518009", credits: 3, component: "Específico", prerequisites: ["518008"] }
      ]},
      { number: 6, courses: [
        { name: "Materials Design in EFL", code: "503438692", credits: 3, component: "Específico", prerequisites: ["503438690", "518009"] },
        { name: "Educación para la Transformación Social", code: "517027", credits: 3, component: "Específico", prerequisites: ["517021"] },
        { name: "Teaching English to Children, Adolescents and Adults", code: "518004", credits: 3, component: "Específico", prerequisites: ["518005"] },
        { name: "English V", code: "518010", credits: 3, component: "Específico", prerequisites: ["518009"] }
      ]},
      { number: 7, courses: [
        { name: "Intercultural Competence in ELT", code: "503438693", credits: 3, component: "Específico", prerequisites: ["503438692", "518009"] },
        { name: "Escenarios Educativos Inclusivos", code: "517028", credits: 3, component: "Específico", prerequisites: ["517027"] },
        { name: "Technology in Foreign Language Teaching", code: "518006", credits: 3, component: "Específico", prerequisites: ["518004"] },
        { name: "English VI", code: "518011", credits: 3, component: "Específico", prerequisites: ["518010"] },
        { name: "Testing and Evaluation in ELT", code: "518023", credits: 3, component: "Específico", prerequisites: ["518004", "503438692"] }
      ]},
      { number: 8, courses: [
        { name: "Investigación Educativa y Pedagógica", code: "517023", credits: 3, component: "Específico", prerequisites: ["517028"] },
        { name: "English VII: English Conversation", code: "518012", credits: 3, component: "Específico", prerequisites: ["518011"] },
        { name: "Integral Pedagogical Practice", code: "518018", credits: 3, component: "Específico", prerequisites: ["518006"] },
        { name: "Teacher Development", code: "518021", credits: 3, component: "Específico", prerequisites: ["518023"] }
      ]},
      { number: 9, courses: [
        { name: "English VIII: Academic Writing", code: "503438694", credits: 3, component: "Específico", prerequisites: ["518012"] },
        { name: "Research Pedagogical Practice", code: "518019", credits: 3, component: "Específico", prerequisites: ["518018"] },
        { name: "Educational Research", code: "518024", credits: 3, component: "Específico", prerequisites: ["517023"] }
      ]},
      { number: 10, courses: [
        { name: "Research Project", code: "503438695", credits: 3, component: "Específico", prerequisites: ["518024"] },
        { name: "Prácticas educativas mediadas por TIC", code: "517018", credits: 3, component: "Específico", prerequisites: ["518024"] },
        { name: "Pedagogical Practice in Online Environments", code: "518020", credits: 3, component: "Específico", prerequisites: ["518019"] }
      ]}
    ],
    graduationRequirements: [
      { name: "Prestación del Servicio Social Unadista", code: "700004", credits: 2, component: "Requisito de grado", prerequisites: [] },
      { name: "Opción de grado", credits: null, component: "Opción de grado" }
    ]
  }
};
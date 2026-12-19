// Catálogo académico UNAD transcrito del PEI 1.1 compartido por la estudiante
// y organizado según el nivel sugerido. No contiene calificaciones ni avance personal.
// Los cursos optativos concretos se omiten; se conservan los cupos/requisitos electivos.
window.ACADEMIC_DATA = {
  unad: {
    institution: "Universidad Nacional Abierta y a Distancia (UNAD)",
    program: "Licenciatura en Lenguas Extranjeras con Énfasis en Inglés",
    snies: "107200",
    qualifiedRegistration: "Resolución 018456",
    totalCredits: 160,
    components: [
      { code: "BA", name: "Básico", requiredCredits: 18 },
      { code: "ES", name: "Específico", requiredCredits: 115 },
      { code: "EDES", name: "Electivo Disciplinar Específico", requiredCredits: 12 },
      { code: "EFC", name: "Electivo Formación Complementaria", requiredCredits: 3 },
      { code: "IBC", name: "Electivo Interdisciplinar Básico Común", requiredCredits: 6 },
      { code: "EDCU", name: "Electivo Disciplinar Común", requiredCredits: 6 }
    ],
    periods: [
      { number: 1, referenceCredits: 15, courses: [
        { name: "Ética y ciudadanía", code: "40002", credits: 3, component: "BA", mandatory: true },
        { name: "Competencias Comunicativas", code: "40003", credits: 3, component: "BA", mandatory: true },
        { name: "Introducción a la Licenciatura en Lenguas Extranjeras con Énfasis en Inglés", code: "503438688", credits: 3, component: "ES", mandatory: true },
        { name: "Elementary English", code: "503438689", credits: 3, component: "ES", mandatory: true },
        { name: "Cátedra Unadista", code: "80017", credits: 3, component: "BA", mandatory: true }
      ], electiveSlots: [] },
      { number: 2, referenceCredits: 16, courses: [
        { name: "Herramientas Digitales para la Gestión del Conocimiento", code: "200610", credits: 3, component: "BA", mandatory: true },
        { name: "Pensamiento Lógico y Matemático", code: "200611", credits: 3, component: "BA", mandatory: true },
        { name: "Matemáticas para la Resolución de Problemas", code: "517031", credits: 3, component: "ES", mandatory: true },
        { name: "English I", code: "518002", credits: 3, component: "ES", mandatory: true },
        { name: "Epistemología e Historia de la Pedagogía", code: "520027", credits: 4, component: "ES", mandatory: true },
        { name: "Prestación del Servicio Social Unadista", code: "700004", credits: 2, component: "RG", mandatory: true }
      ], electiveSlots: [] },
      { number: 3, referenceCredits: 16, courses: [
        { name: "Fundamentos y Generalidades de Investigación", code: "150001", credits: 3, component: "BA", mandatory: true, prerequisites: ["700004"] },
        { name: "Introduction to Linguistics", code: "503438691", credits: 3, component: "ES", mandatory: true, prerequisites: ["520027", "518002"] },
        { name: "Teorías del Aprendizaje", code: "517022", credits: 3, component: "ES", mandatory: true, prerequisites: ["520027"] },
        { name: "Lengua Materna", code: "518003", credits: 2, component: "ES", mandatory: true },
        { name: "English II", code: "518007", credits: 3, component: "ES", mandatory: true, prerequisites: ["518002"] },
        { name: "Foreign Language Acquisition and Learning", code: "518015", credits: 2, component: "ES", mandatory: true, prerequisites: ["518002"] }
      ], electiveSlots: [] },
      { number: 4, referenceCredits: 16, courses: [
        { name: "Didáctica", code: "517020", credits: 3, component: "ES", mandatory: true, prerequisites: ["517022"] },
        { name: "English III", code: "518008", credits: 3, component: "ES", mandatory: true, prerequisites: ["518007"] },
        { name: "English Phonetics", code: "518014", credits: 2, component: "ES", mandatory: true, prerequisites: ["503438691", "518007"] },
        { name: "Ética de la Profesión Docente", code: "520025", credits: 3, component: "ES", mandatory: true, prerequisites: ["517022"] },
        { name: "Evaluación", code: "520026", credits: 3, component: "ES", mandatory: true, prerequisites: ["517022"] }
      ], electiveSlots: [{ component: "EFC", credits: 2 }] },
      { number: 5, referenceCredits: 18, courses: [
        { name: "Administración y Gestión Educativa", code: "500001", credits: 3, component: "ES", mandatory: true, prerequisites: ["520025"] },
        { name: "Didactics of English", code: "503438690", credits: 3, component: "ES", mandatory: true, prerequisites: ["518014", "518008"] },
        { name: "Enfoques Curriculares", code: "517021", credits: 3, component: "ES", mandatory: true, prerequisites: ["520026"] },
        { name: "Methodology in Foreign Language Teaching", code: "518005", credits: 3, component: "ES", mandatory: true, prerequisites: ["517020", "518008"] },
        { name: "English IV", code: "518009", credits: 3, component: "ES", mandatory: true, prerequisites: ["518008"] }
      ], electiveSlots: [{ component: "IBC", credits: 3 }] },
      { number: 6, referenceCredits: 17, courses: [
        { name: "Materials Design in EFL", code: "503438692", credits: 3, component: "ES", mandatory: true, prerequisites: ["503438690", "518009"] },
        { name: "Educación para la Transformación Social", code: "517027", credits: 3, component: "ES", mandatory: true, prerequisites: ["517021"] },
        { name: "Teaching English to Children, Adolescents and Adults", code: "518004", credits: 3, component: "ES", mandatory: true, prerequisites: ["518005"] },
        { name: "English V", code: "518010", credits: 3, component: "ES", mandatory: true, prerequisites: ["518009"] }
      ], electiveSlots: [{ component: "EDES", credits: 2 }, { component: "IBC", credits: 3 }] },
      { number: 7, referenceCredits: 17, courses: [
        { name: "Intercultural Competence in ELT", code: "503438693", credits: 3, component: "ES", mandatory: true, prerequisites: ["503438692", "518009"] },
        { name: "Escenarios Educativos Inclusivos", code: "517028", credits: 3, component: "ES", mandatory: true, prerequisites: ["517027"] },
        { name: "Technology in Foreign Language Teaching", code: "518006", credits: 3, component: "ES", mandatory: true, prerequisites: ["518004"] },
        { name: "English VI", code: "518011", credits: 3, component: "ES", mandatory: true, prerequisites: ["518010"] },
        { name: "Testing and Evaluation in ELT", code: "518023", credits: 3, component: "ES", mandatory: true, prerequisites: ["518004", "503438692"] }
      ], electiveSlots: [{ component: "EDES", credits: 2 }] },
      { number: 8, referenceCredits: 17, courses: [
        { name: "Investigación Educativa y Pedagógica", code: "517023", credits: 3, component: "ES", mandatory: true, prerequisites: ["517028"] },
        { name: "English VII: English Conversation", code: "518012", credits: 3, component: "ES", mandatory: true, prerequisites: ["518011"] },
        { name: "Integral Pedagogical Practice", code: "518018", credits: 3, component: "ES", mandatory: true, prerequisites: ["518006"] },
        { name: "Teacher Development", code: "518021", credits: 3, component: "ES", mandatory: true, prerequisites: ["518023"] }
      ], electiveSlots: [{ component: "EDES", credits: 2 }, { component: "EDCU", credits: 3 }] },
      { number: 9, referenceCredits: 16, courses: [
        { name: "English VIII: Academic Writing", code: "503438694", credits: 3, component: "ES", mandatory: true, prerequisites: ["518012"] },
        { name: "Research Pedagogical Practice", code: "518019", credits: 3, component: "ES", mandatory: true, prerequisites: ["518018"] },
        { name: "Educational Research", code: "518024", credits: 3, component: "ES", mandatory: true, prerequisites: ["517023"] }
      ], electiveSlots: [{ component: "EDES", credits: 3 }, { component: "EFC", credits: 1 }, { component: "EDCU", credits: 3 }] },
      { number: 10, referenceCredits: 12, courses: [
        { name: "Research Project", code: "503438695", credits: 3, component: "ES", mandatory: true, prerequisites: ["518024"] },
        { name: "Prácticas educativas mediadas por TIC", code: "517018", credits: 3, component: "ES", mandatory: true, prerequisites: ["518024"] },
        { name: "Pedagogical Practice in Online Environments", code: "518020", credits: 3, component: "ES", mandatory: true, prerequisites: ["518019"] }
      ], electiveSlots: [{ component: "EDES", credits: 3 }] }
    ],
    notes: [
      "Los cursos concretos de oferta electiva no se precargan: se muestran únicamente los cupos requeridos por componente.",
      "Los periodos son niveles sugeridos del PEI; en la versión editable una asignatura podrá trasladarse a otro periodo.",
      "El total de créditos por periodo de la malla gráfica y la suma de cursos obligatorios del PEI presentan diferencias en algunos niveles; se conserva el crédito individual del PEI y el total de referencia de la malla para revisión."
    ]
  }
};
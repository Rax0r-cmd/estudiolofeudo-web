export interface PracticeArea {
  id: string;
  num: string;
  label: string;
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  selectValue: string;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'sucesiones-usucapion',
    num: '01',
    label: 'Sucesiones y Usucapión',
    code: 'ESPECIALIDAD PRINCIPAL — Sucesiones · Posesión · Escrituración',
    title: 'Tramitación sucesoria y juicios de usucapión.',
    description:
      'Dedicación especial a sucesiones ab intestato y testamentarias, declaratoria de herederos, partición e inscripción de bienes, y juicios de usucapión (prescripción adquisitiva) para obtener la escritura y defender la posesión de inmuebles.',
    deliverables: [
      'Sucesiones, declaratoria de herederos e inscripción registral de bienes',
      'Juicios de usucapión (prescripción adquisitiva) y defensa posesoria',
      'Particiones hereditarias, cesión de derechos y escrituración',
    ],
    selectValue: 'Sucesiones y Usucapión',
  },
  {
    id: 'civil-comercial',
    num: '02',
    label: 'Derecho Civil y Comercial',
    code: 'ÁREA 02 — Contratos · Obligaciones · Daños',
    title: 'Asesoramiento civil y comercial, contratos y reclamos patrimoniales.',
    description:
      'Patrocinio y asesoramiento en contratación civil y comercial, incumplimientos contractuales, desalojos, cobros y reclamos por daños y perjuicios.',
    deliverables: [
      'Redacción y revisión de contratos civiles, locaciones y boletos',
      'Reclamos por daños y perjuicios y responsabilidad civil',
      'Mediaciones prejudiciales y patrocinio en el fuero civil y comercial',
    ],
    selectValue: 'Derecho Civil y Comercial',
  },
  {
    id: 'laboral-art',
    num: '03',
    label: 'Derecho Laboral y ART',
    code: 'ÁREA 03 — Despidos · Accidentes · Comisiones Médicas',
    title: 'Defensa en conflictos laborales y reclamos ante ART.',
    description:
      'Patrocinio en despidos, trabajo no registrado, diferencias salariales, accidentes de trabajo, enfermedades profesionales y trámites ante Comisiones Médicas y la justicia laboral.',
    deliverables: [
      'Redacción y seguimiento de telegramas laborales',
      'Reclamos por accidentes de trabajo y enfermedades ante ART',
      'Audiencias ante Comisiones Médicas, Ministerio de Trabajo y juicios laborales',
    ],
    selectValue: 'Derecho Laboral y ART',
  },
  {
    id: 'familia',
    num: '04',
    label: 'Derecho de Familia',
    code: 'ÁREA 04 — Divorcios · Alimentos · Cuidado personal',
    title: 'Resolución clara y reservada en asuntos familiares y patrimoniales.',
    description:
      'Tramitación de divorcios unilaterales o de común acuerdo, convenios reguladores, cuota alimentaria, régimen de comunicación y liquidación de bienes.',
    deliverables: [
      'Divorcios y convenios reguladores ante juzgados de familia',
      'Fijación y actualización de cuota alimentaria y cuidado personal',
      'Liquidación de bienes gananciales y acuerdos familiares',
    ],
    selectValue: 'Derecho de Familia',
  },
];

export const CRITERION_PILLARS = [
  {
    title: 'Análisis integral del caso',
    copy: 'Evaluación detallada de la prueba, la jurisprudencia vigente y los riesgos patrimoniales antes de iniciar cualquier planteo judicial o acuerdo extrajudicial.',
  },
  {
    title: 'Contratos y escritos con rigor técnico',
    copy: 'Redacción clara y precisa en contratos, cartas documento y presentaciones judiciales. Priorizamos soluciones concretas para resguardar los intereses del cliente.',
  },
  {
    title: 'Patrocinio directo y seguimiento continuo',
    copy: 'Trato personal en cada etapa del expediente ante juzgados, mediaciones y cámaras, con comunicación clara sobre plazos, instancias y alternativas de resolución.',
  },
];

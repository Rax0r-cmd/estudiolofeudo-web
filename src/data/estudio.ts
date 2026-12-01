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
    id: 'civil-sucesiones',
    num: '01',
    label: 'Derecho Civil y Sucesiones',
    code: 'ÁREA 01 — Sucesiones · Contratos · Daños y perjuicios',
    title: 'Trámites sucesorios, contratación civil y defensa patrimonial.',
    description:
      'Patrocinio integral en sucesiones ab intestato y testamentarias, declaratoria de herederos, partición de bienes, redacción de contratos civiles, desalojo, escrituración y reclamos por daños y perjuicios.',
    deliverables: [
      'Sucesiones, declaratoria de herederos e inscripción de bienes',
      'Redacción y revisión de boletos de compraventa, locaciones y garantías',
      'Reclamos civiles, responsabilidad contractual y mediaciones prejudiciales',
    ],
    selectValue: 'Derecho Civil y Sucesiones',
  },
  {
    id: 'comercial-sociedades',
    num: '02',
    label: 'Derecho Comercial y Sociedades',
    code: 'ÁREA 02 — PyMEs · Sociedades · Cobro ejecutivo',
    title: 'Asesoramiento empresario, conflictos societarios y ejecuciones.',
    description:
      'Acompañamiento jurídico a empresas familiares, comercios y PyMEs en la redacción de contratos comerciales, constitución y reforma de sociedades, conflictos entre socios y recupero de créditos.',
    deliverables: [
      'Constitución de sociedades, actas, estatutos y acuerdos entre socios',
      'Juicios ejecutivos, cobro de facturas, cheques y pagarés',
      'Asesoramiento preventivo en contratación comercial y proveedores',
    ],
    selectValue: 'Derecho Comercial y Sociedades',
  },
  {
    id: 'laboral',
    num: '03',
    label: 'Derecho Laboral',
    code: 'ÁREA 03 — Despidos · SECLO · Juicios laborales',
    title: 'Defensa en conflictos laborales y asesoramiento a empleadores.',
    description:
      'Representación en despidos, diferencias salariales, accidentes de trabajo, intercambio telegráfico, audiencias obligatorias ante el SECLO y litigios ante el fuero laboral.',
    deliverables: [
      'Redacción y contestación de telegramas y cartas documento',
      'Negociación y homologación de acuerdos en SECLO y Ministerio de Trabajo',
      'Patrocinio en demandas laborales y asesoramiento preventivo a empresas',
    ],
    selectValue: 'Derecho Laboral',
  },
  {
    id: 'familia',
    num: '04',
    label: 'Derecho de Familia',
    code: 'ÁREA 04 — Divorcios · Alimentos · División de bienes',
    title: 'Resolución clara y reservada en asuntos familiares y patrimoniales.',
    description:
      'Tramitación de divorcios unilaterales o de común acuerdo, convenios reguladores, liquidación de la comunidad de bienes, cuota alimentaria y régimen de comunicación.',
    deliverables: [
      'Divorcios express y convenios reguladores ante juzgados de familia',
      'Determinación y actualización de cuota alimentaria y cuidado personal',
      'Liquidación de bienes gananciales y pactos de convivencia',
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

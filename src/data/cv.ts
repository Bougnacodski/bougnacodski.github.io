// Contenu du CV.
// Dates au format « AAAA-MM » ; `end` absent = poste actuel.
// Les durées (« 3 ans 3 mois ») sont calculées automatiquement à chaque déploiement.
// Logos : dépose le fichier dans public/logos/ sous le nom indiqué par `logo`
// (ex. public/logos/chanel.svg ; formats acceptés : svg, png, webp, jpg).
// Sans fichier, une pastille avec l'initiale de l'entreprise s'affiche à la place.
export interface Experience {
  role: string;
  company: string;
  logo?: string;
  contract: string;
  location?: string;
  start: string;
  end?: string;
  summary: string;
  highlights: string[];
}

export const CV = {
  headline: 'Data & AI Engineering Manager',

  about: [
    'Data & AI Engineering Manager with 12 years building data platforms and shipping data and AI products.',
    "I own the architecture, governance and delivery of data and AI use cases for Chanel's Client and Digital domains, leading a team of data, analytics and ML engineers.",
    'My focus is turning data into products the business can trust: clear business definitions, governed self-service analytics, and prioritization driven by measurable value.',
    'Background in applied mathematics and research, which still shapes how I frame problems: what a metric actually measures, and what a model can and cannot tell us.',
    'Interested in product leadership for data and AI, and in how organizations decide what is worth building.',
  ],

  topSkills: ['Management', 'Product leadership'],

  experience: [
    {
      role: 'Data & AI Engineering Manager',
      company: 'Chanel',
      logo: 'chanel',
      contract: 'Full-time',
      start: '2023-09',
      summary: 'Accountable for the architecture, governance and delivery of data and AI use cases for the Client and Digital domains.',
      highlights: [
        'Lead three squads (business intelligence (BI), ad hoc analytics, machine learning (ML) and generative AI products) and a team of 9 data and ML engineers, with a quarterly roadmap built with business stakeholders.',
        'Enable the self-service analytics program on Power BI and Microsoft Fabric across the Client Data Platform Europe.',
        'Lead AI coding assistant enablement across squads.',
      ],
    },
    {
      role: 'Data & AI Solution Architect',
      company: 'Groupe Clarins',
      logo: 'clarins',
      contract: 'Freelance',
      location: 'Remote',
      start: '2021-04',
      end: '2023-08',
      summary: "Data architect and tech lead of Clarins' data platform, serving business dashboards and data science from a single foundation.",
      highlights: [
        'Led the "Renew Lovelace" data lake overhaul to bring BI, data engineering and data science onto one platform, aligning technical leadership, management and data teams.',
        'Built the "ML Factory" to prototype and industrialize models: private Azure Kubernetes Service (AKS) and Databricks deployed as infrastructure as code (IaC) in a hub-and-spoke network.',
        'Defined Snowflake governance (roles and access policy) and acted as technical referent for data engineering, Snowflake and Azure in the architecture community.',
      ],
    },
    {
      role: 'Lead Data Engineer',
      company: 'Believe',
      logo: 'believe',
      contract: 'Freelance',
      location: 'Remote',
      start: '2019-11',
      end: '2021-06',
      summary: "Lead data engineer for Believe's artist analytics, in a multi-cloud environment (AWS and Azure).",
      highlights: [
        'Designed and delivered a scoring model to detect and support emerging music artists.',
        'Integrated new streaming stores and optimized the ingestion pipelines feeding Backstage, the listening-statistics tool offered to artists, including a migration to Databricks.',
        'Modeled the Backstage datamart and ran a proof of concept (PoC) for a new data platform on Snowflake.',
      ],
    },
    {
      role: 'Data Engineer',
      company: 'Micropole',
      logo: 'micropole',
      contract: 'Full-time',
      location: 'Levallois-Perret, France',
      start: '2017-09',
      end: '2019-11',
      summary: 'Data engineer in a consulting firm, delivering data platforms and customer analytics for large accounts in retail, telecom and banking.',
      highlights: [
        'Lapeyre: designed and built a single customer view and marketing datamarts (Cloudera, Spark, Kafka), surfaced in MicroStrategy.',
        'Orange: reconstructed omnichannel customer journeys for a 360° customer view (Hortonworks, MongoDB, Google Cloud Platform).',
        "Société Générale: structured the finance data lake and integrated new sources across the group's business lines, alongside the set-up of an Azure environment.",
      ],
    },
    {
      role: 'Data Engineer',
      company: 'Infotel',
      logo: 'infotel',
      contract: 'Full-time',
      location: 'Paris area, France',
      start: '2015-12',
      end: '2017-08',
      summary: 'Big data engineer in a service center dedicated to the European Patent Office (EPO).',
      highlights: [
        'Designed and built an extract, transform, load (ETL) pipeline loading non-patent literature into MongoDB: data model, query and index optimization, and an API.',
        'Maintained and extended the bibliographic data loading platform (MongoDB, Spark, Scala), including a technical audit of the database.',
        'Developed a full-stack application (Java 8, Angular) to cite items from an online product database, integrated into the existing architecture.',
      ],
    },
    {
      role: 'Data Scientist',
      company: 'Orange',
      logo: 'orange',
      contract: 'Full-time',
      location: 'Issy-les-Moulineaux, France',
      start: '2014-11',
      end: '2015-11',
      summary: 'Research engineer at Orange Labs, modeling the reliability of telecom networks and cloud architectures.',
      highlights: [
        'Conducted a state of the art on reliability and availability modeling for telecom networks and cloud architectures.',
        'Built probabilistic models of the reliability of heterogeneous storage and of average file loss in cloud structures, with the associated Python computation code.',
        'Published two papers at international conferences and presented at an international summer school.',
      ],
    },
  ] as Experience[],
};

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

export interface Education {
  degree: string;
  school: string;
  logo?: string;
  start: string;
  end: string;
  location?: string;
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  date: string; // AAAA-MM
  url?: string;
  // Un élément par paragraphe.
  abstract: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  logo?: string;
  date: string; // AAAA-MM
  url?: string;
  description?: string;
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

  education: [
    {
      degree: "Master's degree (research), Applied Mathematics",
      school: 'Université Blaise Pascal',
      logo: 'ubp',
      start: '2013-09',
      end: '2014-09',
      location: 'Clermont-Ferrand, France',
    },
    {
      degree: 'Engineering degree, Mathematical Engineering and Modelling',
      school: 'Polytech Clermont-Ferrand',
      logo: 'polytech',
      start: '2011-09',
      end: '2014-09',
      location: 'Clermont-Ferrand, France',
    },
  ] as Education[],

  publications: [
    {
      title: 'On data unavailability and file loss in coded data storage systems for the Cloud',
      authors: 'C. Tanguy, M. Besson, R. Krishnaswamy, A. Grall',
      venue: 'Proceedings of the 25th European Safety and Reliability Conference (ESREL 2015), Zürich, Switzerland, pp. 1–6',
      date: '2015-09',
      url: 'https://utt.hal.science/hal-02625971v1',
      abstract: [
        "An ever-increasing number of the Cloud's file backup services are now available for corporate and private users. Providers of such solutions advertise availability, safety, security, lifetime duration and of course reliability. In order to increase data availability, specific redundancy procedures are implemented in erasure coded systems, where each set of K blocks is first encoded in n blocks (n > K), called codeword. User data can be rebuilt as long as less than d = n − K + 1 blocks are lost. These n data fragments are then stored on different disks — a large data center may have thousands of disks — using placement policy that typically includes a random procedure characterized by a few parameters.",
        'In this work, we focus on storage issues only. We address the influence of the codeword placement in an heterogeneous system of hard drives on the availability of a given file, and on the total number of files lost per year, which are important for both users and data center designers.',
        'We first show that this problem is a new generalization of the well-known k-out-of-n configuration, and provide general expressions of the aforementioned parameters, which reduce to very simple formulas for particular cases. When the disks are not identical — allowing some uncertainty about their unavailability — we provide the expected value and the variance of the exact formulas that allow fast and accurate approximations of the results; these approximations have been confirmed by numerical simulations.',
      ],
    },
    {
      title: 'On the average file unavailability for specific storage disk arrangements in Cloud systems',
      authors: 'M. Besson, C. Tanguy, A. Grall',
      venue: 'Journal of Polish Safety and Reliability Association',
      date: '2015-06',
      url: 'https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-1cfe5ddf-e026-4d2e-90e6-1a5c5141168b/c/JPSRA_1_2015_Besson.pdf',
      abstract: [
        "Cloud computing is a growing field since data storage is becoming ever more decentralized. Providers of Cloud solutions want to insure the safety and availability of their customers' data. In order to increase these performance indices, several storage policies have been implemented: replication, erasure codes, etc. A few of them rely on randomized procedures.",
        'In this paper, we focus on the influence of a specific storage policy on the availability of a given file. Taking only disk failures into account, we provide a general formula for the average file unavailability, which is a generalization of the well-known k-out-of-n problem, to which it reduces when disks are identical. We then calculate it for several configurations when disks have different reliabilities, and show that the disk arrangement has a major impact on the result. We also provide an approximation which could be helpful for more complex arrangements.',
      ],
    },
  ] as Publication[],

  // Du plus récent au plus ancien.
  certifications: [
    {
      name: 'Future of AI',
      issuer: 'BlueDot Impact',
      logo: 'bluedot',
      date: '2026-12',
      url: 'https://bluedot.org/certification?id=recYtzsNTYdsZzWVK',
      description: 'Current AI systems, possible routes towards AGI, and their effects on society.',
    },
  ] as Certification[],
};

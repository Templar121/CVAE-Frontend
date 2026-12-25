export const config = {
  project: {
    title: 'Conditional Variational Auto-Encoder',
    subtitle: 'for Exoplanetary Radiance Spectral Modelling',
    badge: 'Final Year B.Tech Thesis Project',
    year: '2022-2026',
    description: 'Using a Conditional Variational Autoencoder to generate synthetic transmission spectra based on physical parameters of exoplanets and their host stars',
  },

  institution: {
    name: 'MAKAUT',
    department: 'Artificial Intelligence & Machine Learning',
    shortDepartment: 'AIML',
    program: 'Bachelor of Technology',
    shortProgram: 'B.Tech',
  },

  team: {
    students: [
      {
        id: 1,
        name: 'Subhayan Mukherjee',
        rollNo: '10830622027',
        department: 'Artificial Intelligence & Machine Learning',
        email: 'subhayanmukherjee78@gmail.com',
        linkedin: 'https://www.linkedin.com/in/subhayan-mukherjee-0906b0274/',
        github: 'https://github.com/Templar121',
        image: '/images/subhayan.png',
      },
      {
        id: 2,
        name: 'Soumyodip Banerjee',
        rollNo: '10830622032',
        department: 'Artificial Intelligence & Machine Learning',
        email: 'student2@university.edu',
        linkedin: 'https://linkedin.com/in/student2',
        github: 'https://github.com/student2',
        image:'',
      },
      {
        id: 3,
        name: 'Anupam Roy',
        rollNo: '10830622064',
        department: 'Artificial Intelligence & Machine Learning',
        email: 'student3@university.edu',
        linkedin: 'https://www.linkedin.com/in/anupam-roy-78723a377/',
        github: 'https://github.com/Roy-Knight-Ai',
        image: '/images/anupam.jpeg',
      },
      {
        id: 4,
        name: 'Siddhartha Ghosh',
        rollNo: '10830622037',
        department: 'Artificial Intelligence & Machine Learning',
        email: 'student4@university.edu',
        linkedin: 'https://linkedin.com/in/student4',
        github: 'https://github.com/student4',
        image: '',
      },
    ],

    supervisor: {
      name: 'Dr. Khushbu Chandrakar',
      designation: 'Assistant Professor',
      department: 'Department of Computer Science & Engineering',
      university: 'Asansol Engineering College',
      bio: 'Research interests include machine learning, astrophysics, computational methods, and data-driven approaches to scientific discovery.',
      email: 'supervisor@university.edu',
      linkedin: 'https://linkedin.com/in/supervisor',
      image: '', 
    },
  },

  research: {
    thesisPdfUrl: '/thesis.pdf',
    abstract: `We introduce a Conditional Variational Autoencoder (CVAE) surrogate for exoplanet spectral modeling, trained on a wide grid of synthetic spectra spanning key planetary regimes. By tuning latent dimensionality and network hyperparameters, we jointly minimize reconstruction and Kullback–Leibler divergence losses to ensure accurate reconstructions and a well-regularized latent space. Quantitative metrics and visual inspections confirm that our CVAE yields tighter error distributions and faith-fully preserves critical molecular absorption features across variations in planetary mass, radius, equilibrium temperature, stellar effective temperature, and host-star radius. Compared to an unconditional VAE, the CVAE produces more precise, physically plausible spectra whose slopes and intensities respond appropriately to underlying physical parameters, making it well suited for data augmentation and forward modeling.`,

    publicationVenues: [
      'Published in IEEE Xplore',
      '2025 OITS International Conference on Information Technology (OCIT)',
      'IEEE',
      'December 2025',
    ],

    methodology: {
      architecture: 'The system employs a Conditional Variational Autoencoder, a generative model that learns a probabilistic mapping between physical parameters and spectral outputs. The encoder maps input conditions and spectra to a latent distribution, while the decoder reconstructs spectra from latent samples conditioned on physical parameters.',
      training: 'The model is trained using unsupervised learning without explicit habitability labels. This allows the latent space to capture intrinsic spectral features and their relationships to physical parameters, rather than being biased toward predefined classification categories.',
      sampling: 'The system supports both deterministic and stochastic sampling. Deterministic sampling uses the mean of the latent distribution for consistent reproduction, while stochastic sampling draws from the distribution to explore variability and uncertainty in spectral predictions.',
    },

    conditioningParameters: [
      { icon: '🪐', label: 'Planetary Mass' },
      { icon: '🌡️', label: 'Planetary Temperature' },
      { icon: '⭐', label: 'Stellar Temperature' },
      { icon: '☀️', label: 'Stellar Radius' },
      { icon: '🔍', label: 'Planetary Radius' },
    ],

    datasetDescription: 'The training data consists of synthetic transmission spectra generated from atmospheric models with diverse planetary and stellar parameters. The dataset spans a range of planetary masses, temperatures, and host star characteristics to enable broad generalization capability.',
    dataSource: 'Spectra derived from radiative transfer calculations and empirical atmospheric models, covering wavelength ranges relevant to current and future space-based observatories.',
  },

  acknowledgments: 'This project was completed as part of the Final Year B.Tech curriculum. We extend our gratitude to our supervisor for guidance and support, to the department for providing necessary resources, and to the faculty members who contributed through valuable feedback throughout the development of this work.',
};

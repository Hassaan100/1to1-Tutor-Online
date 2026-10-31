import { SubjectCurriculumSeed } from "./curriculumSeedData";

// ============================================================================
// USA BIOLOGY (Grades 9–12)
// ============================================================================
export const usaBiologyData: SubjectCurriculumSeed = {
  countryCode: "us",
  countryName: "United States",
  subjectSlug: "biology",
  subjectName: "Biology",
  systemLabel: "Grade",
  description: "U.S. High School Biology Curriculum Framework across Grades 9–12, informed by NGSS, cell biology, genetics, physiology, and ecology.",
  levels: [
    {
      levelNumber: "9",
      levelLabel: "Grade 9",
      levelSlug: "grade-9",
      shortCode: "9",
      description: "Class 9: Foundations of Biology and Living Systems.",
      categories: [
        {
          categoryName: "A. Biology, Science, and the Nature of Life",
          topics: [
            { code: "A.1", name: "Biology and its branches; characteristics of life including organization, energy use, homeostasis, growth, response, reproduction, and evolution" },
            { code: "A.2", name: "Levels of organization from molecules and cells to organisms, populations, communities, ecosystems, and biosphere" },
            { code: "A.3", name: "Scientific questions, hypotheses, variables, controls, experimental design, reproducibility, observation, inference, and evidence" },
            { code: "A.4", name: "Models and limits of scientific explanations; laboratory safety, microscopes, measurement, graphing, and communication" },
          ],
        },
        {
          categoryName: "B. Chemistry of Life",
          topics: [
            { code: "B.1", name: "Atoms, elements, compounds, ions, and bonds in biological systems" },
            { code: "B.2", name: "Water polarity, cohesion, adhesion, temperature moderation, and solvent properties" },
            { code: "B.3", name: "Acids, bases, pH, and biological buffers" },
            { code: "B.4", name: "Carbon chemistry and macromolecules: carbohydrates, lipids, proteins, and nucleic acids" },
            { code: "B.5", name: "Monomers, polymers, dehydration synthesis, hydrolysis, and structure–function relationships" },
          ],
        },
        {
          categoryName: "C. Cell Structure and Function",
          topics: [
            { code: "C.1", name: "Cell theory and evidence; prokaryotic and eukaryotic cells" },
            { code: "C.2", name: "Organelles: membrane, nucleus, ribosomes, mitochondria, chloroplasts, ER, Golgi, lysosomes, vacuoles, and cytoskeleton" },
            { code: "C.3", name: "Plant, animal, fungal, and bacterial cell comparisons" },
            { code: "C.4", name: "Cell size and surface-area-to-volume ratio; exchange constraints" },
            { code: "C.5", name: "Cell specialization and relationships between structure and function" },
          ],
        },
        {
          categoryName: "D. Membranes, Transport, and Homeostasis",
          topics: [
            { code: "D.1", name: "Phospholipid bilayer and membrane proteins" },
            { code: "D.2", name: "Diffusion, osmosis, facilitated diffusion, active transport, pumps, and vesicles" },
            { code: "D.3", name: "Concentration gradients, equilibrium, and tonicity" },
            { code: "D.4", name: "Cell responses to hypotonic, hypertonic, and isotonic environments" },
            { code: "D.5", name: "Homeostasis and feedback mechanisms" },
          ],
        },
        {
          categoryName: "E. Energy and Cellular Processes",
          topics: [
            { code: "E.1", name: "Energy transformations and ATP as an energy-transfer molecule" },
            { code: "E.2", name: "Enzymes, activation energy, active sites, and factors affecting activity" },
            { code: "E.3", name: "Photosynthesis: inputs, outputs, chloroplasts, and energy storage" },
            { code: "E.4", name: "Cellular respiration: glycolysis, aerobic pathways, fermentation, and ATP production" },
            { code: "E.5", name: "Comparing photosynthesis and respiration; matter cycling and energy flow" },
          ],
        },
        {
          categoryName: "F. Cell Growth and Division",
          topics: [
            { code: "F.1", name: "Cell cycle and regulation; mitosis and cytokinesis" },
            { code: "F.2", name: "Meiosis and formation of haploid cells; comparison with mitosis" },
            { code: "F.3", name: "Growth, repair, and asexual reproduction" },
            { code: "F.4", name: "Cell differentiation and multicellular organization" },
            { code: "F.5", name: "Uncontrolled division and cancer as disruption of cell-cycle regulation" },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Grade 10",
      levelSlug: "grade-10",
      shortCode: "10",
      description: "Class 10: Genetics, Evolution, and Organismal Biology.",
      categories: [
        {
          categoryName: "A. Mendelian Genetics",
          topics: [
            { code: "A.1", name: "Genes, alleles, genotype, phenotype, and homologous chromosomes" },
            { code: "A.2", name: "Segregation and independent assortment; dominant and recessive inheritance" },
            { code: "A.3", name: "Punnett squares and probability in monohybrid and dihybrid crosses" },
            { code: "A.4", name: "Incomplete dominance, codominance, multiple alleles, and sex-linked traits" },
            { code: "A.5", name: "Pedigrees; limits of simple Mendelian models and environmental influences" },
          ],
        },
        {
          categoryName: "B. Molecular Genetics and Gene Expression",
          topics: [
            { code: "B.1", name: "DNA structure, nucleotides, base pairing, and replication" },
            { code: "B.2", name: "RNA types and roles; transcription, translation, genetic code, and protein synthesis" },
            { code: "B.3", name: "Mutations and possible effects on proteins and traits" },
            { code: "B.4", name: "Gene regulation and cell-specific expression" },
            { code: "B.5", name: "Connections among DNA, proteins, traits, and biological function" },
          ],
        },
        {
          categoryName: "C. Biotechnology and Genomics",
          topics: [
            { code: "C.1", name: "Selective breeding and artificial selection" },
            { code: "C.2", name: "DNA profiling, PCR, sequencing, and genetic testing (conceptual overview)" },
            { code: "C.3", name: "Genetic engineering and gene editing: uses, limitations, and uncertainties" },
            { code: "C.4", name: "Applications in medicine, agriculture, conservation, and forensics" },
            { code: "C.5", name: "Ethical, social, and environmental considerations; interpreting genetic datasets" },
          ],
        },
        {
          categoryName: "D. Evolution and Natural Selection",
          topics: [
            { code: "D.1", name: "Historical development and evidence for evolutionary theory" },
            { code: "D.2", name: "Heritable variation and sources of genetic diversity" },
            { code: "D.3", name: "Natural selection, differential reproductive success, adaptation, and fitness" },
            { code: "D.4", name: "Evidence from fossils, anatomy, embryology, biogeography, and molecular biology" },
            { code: "D.5", name: "Genetic drift, gene flow, mutation, and nonrandom mating; Speciation and common ancestry" },
          ],
        },
        {
          categoryName: "E. Classification, Phylogeny & Microbiology",
          topics: [
            { code: "E.1", name: "Taxonomy, binomial nomenclature, cladograms, and phylogenetic trees" },
            { code: "E.2", name: "Bacteria, archaea, protists, fungi, and viruses: structure, roles, and pathogen response" },
            { code: "E.3", name: "Innate and adaptive immunity; antibodies, vaccination, and antibiotic resistance" },
          ],
        },
        {
          categoryName: "F. Plant Structure and Function",
          topics: [
            { code: "F.1", name: "Plant tissues, roots, stems, leaves, and reproductive structures" },
            { code: "F.2", name: "Transport of water, minerals, sugars; transpiration, stomata, and gas exchange" },
            { code: "F.3", name: "Plant hormones, tropisms, pollination, fertilization, and seed formation" },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Grade 11",
      levelSlug: "grade-11",
      shortCode: "11",
      description: "Class 11: Human Biology, Physiology, and Ecology.",
      categories: [
        {
          categoryName: "A. Homeostasis and Human Organization",
          topics: [
            { code: "A.1", name: "Cells, tissues, organs, and organ systems; anatomical terminology" },
            { code: "A.2", name: "Negative and positive feedback; maintaining internal conditions" },
            { code: "A.3", name: "Interactions among body systems and structure–function relationships" },
          ],
        },
        {
          categoryName: "B. Nervous and Endocrine Systems",
          topics: [
            { code: "B.1", name: "Neurons, synapses, nerve impulses, and central/peripheral nervous systems" },
            { code: "B.2", name: "Sensory reception, processing, and responses" },
            { code: "B.3", name: "Hormones, endocrine glands, target cells, and feedback regulation" },
            { code: "B.4", name: "Blood glucose, growth, stress responses, and nervous–endocrine coordination" },
          ],
        },
        {
          categoryName: "C. Circulatory, Respiratory, and Excretory Systems",
          topics: [
            { code: "C.1", name: "Heart, blood vessels, circulation, and blood components" },
            { code: "C.2", name: "Transport of gases, nutrients, and wastes" },
            { code: "C.3", name: "Gas exchange in lungs and tissues; ventilation" },
            { code: "C.4", name: "Kidneys and nephron function, filtration, and water balance" },
            { code: "C.5", name: "Regulation of pH, fluids, and homeostasis" },
          ],
        },
        {
          categoryName: "D. Digestive, Muscular, and Skeletal Systems",
          topics: [
            { code: "D.1", name: "Mechanical and chemical digestion; enzymes, absorption, and accessory organs" },
            { code: "D.2", name: "Muscle types, contraction, and movement" },
            { code: "D.3", name: "Bone structure, joints, and skeletal functions" },
            { code: "D.4", name: "Coordination of movement, energy needs, nutrition, and metabolism" },
            { code: "D.5", name: "Evaluate health information using scientific evidence" },
          ],
        },
        {
          categoryName: "E. Immune, Reproductive, and Developmental Biology",
          topics: [
            { code: "E.1", name: "Barriers, innate defenses, adaptive immunity, vaccines, and immune memory" },
            { code: "E.2", name: "Reproductive structures, gamete formation, fertilization, and embryonic development" },
            { code: "E.3", name: "Hormonal regulation and life-stage changes" },
            { code: "E.4", name: "Human development and health topics taught in accordance with school policy and applicable standards" },
          ],
        },
        {
          categoryName: "F. Ecology: Individuals to Ecosystems",
          topics: [
            { code: "F.1", name: "Ecological niches and organism interactions" },
            { code: "F.2", name: "Population growth, limiting factors, and carrying capacity" },
            { code: "F.3", name: "Competition, predation, mutualism, parasitism, and herbivory" },
            { code: "F.4", name: "Food webs, trophic levels, energy pyramids, and ecosystem productivity" },
            { code: "F.5", name: "Water, carbon, nitrogen, and phosphorus cycles; disturbance and stability" },
          ],
        },
        {
          categoryName: "G. Biodiversity and Conservation",
          topics: [
            { code: "G.1", name: "Genetic, species, and ecosystem diversity; ecosystem services" },
            { code: "G.2", name: "Habitat loss, invasive species, pollution, overharvesting, and climate pressures" },
            { code: "G.3", name: "Conservation, restoration, protected areas, and evaluating interventions" },
            { code: "G.4", name: "Local and global examples of human–environment interactions" },
          ],
        },
        {
          categoryName: "H. Suggested Investigations and Evidence",
          topics: [
            { code: "H.1", name: "Analyze approved heart-rate or respiration data; model feedback and system interactions" },
            { code: "H.2", name: "Construct food webs and trace matter and energy" },
            { code: "H.3", name: "Analyze population or biodiversity datasets; propose an evidence-based conservation action" },
            { code: "H.4", name: "Evidence: case studies, system models, lab reports, data interpretation, and oral explanations" },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Grade 12",
      levelSlug: "grade-12",
      shortCode: "12",
      description: "Class 12: Advanced Biology, Research, and Applications.",
      categories: [
        {
          categoryName: "A. Advanced Cell and Molecular Biology",
          topics: [
            { code: "A.1", name: "Membrane transport, cell signaling, receptors, and signal transduction" },
            { code: "A.2", name: "Cell-cycle checkpoints, apoptosis, and cancer biology" },
            { code: "A.3", name: "Gene regulation, epigenetics, and cell differentiation" },
            { code: "A.4", name: "Molecular mechanisms linking genotype and phenotype" },
            { code: "A.5", name: "Experimental methods and interpretation of molecular datasets" },
          ],
        },
        {
          categoryName: "B. Advanced Genetics and Evolutionary Biology",
          topics: [
            { code: "B.1", name: "Linkage, recombination, and gene mapping (advanced pathway)" },
            { code: "B.2", name: "Hardy–Weinberg principle and population genetics" },
            { code: "B.3", name: "Quantitative traits and gene–environment interactions" },
            { code: "B.4", name: "Molecular evolution, phylogenomic evidence, and common ancestry" },
            { code: "B.5", name: "Mechanisms and patterns of speciation; evolution of behavior and adaptation" },
          ],
        },
        {
          categoryName: "C. Advanced Physiology and Systems Biology",
          topics: [
            { code: "C.1", name: "Integrated regulation across organ systems" },
            { code: "C.2", name: "Immune signaling and host–pathogen interactions" },
            { code: "C.3", name: "Neural and hormonal control of complex responses" },
            { code: "C.4", name: "Energy balance, metabolism, and physiological adaptation" },
            { code: "C.5", name: "Systems models, feedback loops, and interpretation of physiological datasets" },
          ],
        },
        {
          categoryName: "D. Advanced Ecology and Global Change",
          topics: [
            { code: "D.1", name: "Ecosystem dynamics, resilience, succession, and ecological networks" },
            { code: "D.2", name: "Community structure, species interactions, and landscape connectivity" },
            { code: "D.3", name: "Climate change effects on organisms and ecosystems" },
            { code: "D.4", name: "Conservation biology, restoration ecology, and sustainability" },
            { code: "D.5", name: "Use models and datasets to evaluate environmental scenarios" },
          ],
        },
        {
          categoryName: "E. Biotechnology, Bioethics, and Society",
          topics: [
            { code: "E.1", name: "Genomic technologies and applications in medicine, agriculture, and conservation" },
            { code: "E.2", name: "Biomanufacturing, pharmaceuticals, and environmental biotechnology" },
            { code: "E.3", name: "Benefits, risks, uncertainties, and responsible innovation" },
            { code: "E.4", name: "Privacy, consent, access, and equity questions in genetic technologies" },
            { code: "E.5", name: "Evidence-based ethical reasoning and distinction between scientific findings and value-based policy choices" },
          ],
        },
        {
          categoryName: "F. Scientific Research and Capstone",
          topics: [
            { code: "F.1", name: "Develop a focused, testable biological question and review credible scientific sources" },
            { code: "F.2", name: "Design a safe investigation, field study, simulation, or secondary-data analysis" },
            { code: "F.3", name: "Define variables, sampling, controls, and limitations; collect and visualize data" },
            { code: "F.4", name: "Interpret results, uncertainty, alternative explanations, and possible bias" },
            { code: "F.5", name: "Communicate findings through a paper, poster, presentation, or community proposal" },
          ],
        },
        {
          categoryName: "G. Suggested Investigations and Evidence",
          topics: [
            { code: "G.1", name: "Analyze molecular or population-genetics data; model signaling or feedback" },
            { code: "G.2", name: "Conduct a safe field biodiversity survey or analyze existing datasets" },
            { code: "G.3", name: "Evaluate a biotechnology case study using evidence and ethical frameworks" },
            { code: "G.4", name: "Evidence: advanced data analysis, lab/field reports, research portfolio, peer review, and capstone oral defense" },
          ],
        },
      ],
    },
  ],
};

// ============================================================================
// USA CHEMISTRY (Grades 9–12)
// ============================================================================
export const usaChemistryData: SubjectCurriculumSeed = {
  countryCode: "us",
  countryName: "United States",
  subjectSlug: "chemistry",
  subjectName: "Chemistry",
  systemLabel: "Grade",
  description: "U.S. High School Chemistry Curriculum Framework across Grades 9–12, covering atomic theory, stoichiometry, kinetics, equilibrium, thermodynamics, and organic chemistry.",
  levels: [
    {
      levelNumber: "9",
      levelLabel: "Grade 9",
      levelSlug: "grade-9",
      shortCode: "9",
      description: "Class 9: Foundations of Chemistry and Matter.",
      categories: [
        {
          categoryName: "A. Introduction to Chemistry and Scientific Investigation",
          topics: [
            { code: "A.1", name: "Chemistry as the study of matter, properties, transformations, and energy interactions" },
            { code: "A.2", name: "Laboratory safety: hazard symbols, PPE, chemical handling, waste disposal, and emergency procedures" },
            { code: "A.3", name: "Measurement, SI units, significant figures, precision, accuracy, and uncertainty" },
            { code: "A.4", name: "Data tables, graphs, proportional reasoning, and evidence-based conclusions" },
          ],
        },
        {
          categoryName: "B. Matter and Its Classification",
          topics: [
            { code: "B.1", name: "Elements, compounds, and mixtures; pure substances versus mixtures" },
            { code: "B.2", name: "Homogeneous and heterogeneous mixtures; solutions, colloids, and suspensions" },
            { code: "B.3", name: "Physical properties: density, melting point, boiling point, solubility, and conductivity" },
            { code: "B.4", name: "Physical versus chemical changes; separation techniques (filtration, distillation, chromatography)" },
            { code: "B.5", name: "Particle models of solids, liquids, gases, and phase changes" },
          ],
        },
        {
          categoryName: "C. Atomic Structure & Periodic Element Families",
          topics: [
            { code: "C.1", name: "Protons, neutrons, electrons, nucleus, atomic number, mass number, and isotopes" },
            { code: "C.2", name: "Ions, cations, anions, and average atomic mass calculations" },
            { code: "C.3", name: "Periodic Table organization: periods, groups, metals, nonmetals, and metalloids" },
            { code: "C.4", name: "Alkali metals, alkaline earths, transition metals, halogens, noble gases, and valence electrons" },
          ],
        },
        {
          categoryName: "D. Chemical Bonding & Reactions: First Models",
          topics: [
            { code: "D.1", name: "Ionic and covalent bonding; electron transfer and sharing; Lewis dot representations" },
            { code: "D.2", name: "Chemical formulas, nomenclature of simple compounds, and structure-property links" },
            { code: "D.3", name: "Balancing equations and conservation of mass" },
            { code: "D.4", name: "Synthesis, decomposition, single replacement, double replacement, and combustion reactions" },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Grade 10",
      levelSlug: "grade-10",
      shortCode: "10",
      description: "Class 10: Core Chemistry: Quantities, Reactions, and Energy.",
      categories: [
        {
          categoryName: "A. Atomic Theory and Electron Structure",
          topics: [
            { code: "A.1", name: "Electromagnetic radiation, photons, wavelength–frequency–energy relationships" },
            { code: "A.2", name: "Bohr model, line spectra, electron configurations, and orbital notation" },
            { code: "A.3", name: "Periodic trends: effective nuclear charge, atomic radius, ionization energy, electronegativity" },
          ],
        },
        {
          categoryName: "B. Chemical Bonding, VSEPR, and Intermolecular Forces",
          topics: [
            { code: "B.1", name: "Ionic, covalent, metallic bonding, lattice structures, and Lewis octet exceptions" },
            { code: "B.2", name: "VSEPR theory, molecular geometry, bond polarity, and molecular dipole moments" },
            { code: "B.3", name: "Intermolecular forces: London dispersion, dipole–dipole, and hydrogen bonding" },
          ],
        },
        {
          categoryName: "C. Nomenclature, The Mole, and Stoichiometry",
          topics: [
            { code: "C.1", name: "Naming ionic compounds, polyatomic ions, acids, and binary molecular compounds" },
            { code: "C.2", name: "Molar mass, percent composition, empirical formulas, and hydrate calculations" },
            { code: "C.3", name: "Mole conversions, balanced mole ratios, and mass-to-mass stoichiometry" },
            { code: "C.4", name: "Limiting reactants, excess reactants, theoretical yield, and percent yield" },
          ],
        },
        {
          categoryName: "D. Aqueous Reactions and Thermochemistry",
          topics: [
            { code: "D.1", name: "Precipitation, solubility rules, complete ionic and net ionic equations" },
            { code: "D.2", name: "Acid–base neutralization, oxidation–reduction, and oxidation numbers" },
            { code: "D.3", name: "System, surroundings, endothermic and exothermic processes, and calorimetry" },
            { code: "D.4", name: "Enthalpy, thermochemical equations, and heating/cooling phase change curves" },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Grade 11",
      levelSlug: "grade-11",
      shortCode: "11",
      description: "Class 11: Chemical Systems, Rates, and Equilibrium.",
      categories: [
        {
          categoryName: "A. Gases and Kinetic Molecular Theory",
          topics: [
            { code: "A.1", name: "Kinetic molecular theory, Boyle's, Charles's, Gay-Lussac's, and Avogadro's laws" },
            { code: "A.2", name: "Ideal gas law (PV = nRT), Dalton's partial pressures, and gas stoichiometry" },
            { code: "A.3", name: "Real gases, deviations from ideal behavior, and van der Waals parameters" },
          ],
        },
        {
          categoryName: "B. Solutions and Colligative Properties",
          topics: [
            { code: "B.1", name: "Solution formation, electrolytes, molarity, dilution, and stock solutions" },
            { code: "B.2", name: "Solubility curves, saturation, and colligative properties (boiling elevation, freezing depression)" },
            { code: "B.3", name: "Solution stoichiometry, volumetric analysis, and titrations" },
          ],
        },
        {
          categoryName: "C. Reaction Kinetics and Chemical Equilibrium",
          topics: [
            { code: "C.1", name: "Collision theory, activation energy, and reaction rate factors" },
            { code: "C.2", name: "Rate laws, reaction order from initial rates, and reaction mechanisms" },
            { code: "C.3", name: "Dynamic equilibrium, equilibrium constant K, and reaction quotient Q" },
            { code: "C.4", name: "Le Châtelier's principle: concentration, pressure, volume, and temperature shifts" },
          ],
        },
        {
          categoryName: "D. Acids, Bases, and Thermodynamics",
          topics: [
            { code: "D.1", name: "Arrhenius and Brønsted–Lowry models, pH, pOH, Ka, Kb, and buffer systems" },
            { code: "D.2", name: "Acid-base titration curves, indicators, and ocean acidification" },
            { code: "D.3", name: "Entropy, Gibbs free energy (ΔG = ΔH - TΔS), and thermodynamic spontaneity" },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Grade 12",
      levelSlug: "grade-12",
      shortCode: "12",
      description: "Class 12: Advanced Chemistry, Electrochemistry, and Organic Applications.",
      categories: [
        {
          categoryName: "A. Advanced Equilibrium and Electrochemistry",
          topics: [
            { code: "A.1", name: "Solubility equilibria (Ksp), common-ion effect, and complex-ion formation" },
            { code: "A.2", name: "Galvanic and electrolytic cells, standard reduction potentials, and cell potential E°" },
            { code: "A.3", name: "Nernst equation, Faraday's laws of electrolysis, batteries, fuel cells, and corrosion" },
          ],
        },
        {
          categoryName: "B. Organic Chemistry and Biochemistry",
          topics: [
            { code: "B.1", name: "Carbon hybridization, hydrocarbons, functional groups, and IUPAC nomenclature" },
            { code: "B.2", name: "Structural isomerism, stereoisomerism, polymers, and synthetic materials" },
            { code: "B.3", name: "Biomolecules: amino acids, proteins, carbohydrates, lipids, nucleic acids, and enzymes" },
          ],
        },
        {
          categoryName: "C. Nuclear and Environmental Chemistry",
          topics: [
            { code: "C.1", name: "Radioactive decay modes (alpha, beta, gamma), nuclear equations, and half-life calculations" },
            { code: "C.2", name: "Fission, fusion, nuclear energy, and radiation safety" },
            { code: "C.3", name: "Green chemistry principles, atom economy, water treatment, and sustainable industrial design" },
          ],
        },
        {
          categoryName: "D. Chemical Research and Capstone Inquiry",
          topics: [
            { code: "D.1", name: "Formulate testable chemical questions and design safe experimental methodologies" },
            { code: "D.2", name: "Quantitative error analysis, spectroscopic verification, and data synthesis" },
            { code: "D.3", name: "Technical scientific communication, research portfolio, and capstone presentation" },
          ],
        },
      ],
    },
  ],
};

// ============================================================================
// USA GENERAL SCIENCE (Grades 1–12)
// ============================================================================
export const usaGeneralScienceData: SubjectCurriculumSeed = {
  countryCode: "us",
  countryName: "United States",
  subjectSlug: "general-science",
  subjectName: "General Science",
  systemLabel: "Grade",
  description: "U.S. General Science Curriculum Framework across Grades 1–12, integrating NGSS scientific practices, physical science, life science, and Earth/space science.",
  levels: [
    {
      levelNumber: "1",
      levelLabel: "Grade 1",
      levelSlug: "grade-1",
      shortCode: "1",
      description: "Noticing, describing, sorting, and asking questions about familiar natural phenomena.",
      categories: [
        {
          categoryName: "A. Scientific Practices & Engineering",
          topics: [
            { code: "A.1", name: "Ask questions about the natural world; make observations using the five senses safely." },
            { code: "A.2", name: "Use drawings, words, numbers, and simple models to record observations." },
            { code: "A.3", name: "Compare objects and describe patterns; plan and carry out simple fair tests with guidance." },
            { code: "A.4", name: "Identify a problem and sketch or build a simple solution; improve it after testing." },
          ],
        },
        {
          categoryName: "B. Physical Science: Matter, Motion & Light",
          topics: [
            { code: "B.1", name: "Describe and sort materials by observable properties such as color, shape, texture, flexibility, and hardness." },
            { code: "B.2", name: "Explore how pushing and pulling can change an object's motion or shape." },
            { code: "B.3", name: "Observe how light helps people see and how shadows form when light is blocked." },
            { code: "B.4", name: "Investigate sound as something produced by vibrating objects; compare loud and soft sounds." },
          ],
        },
        {
          categoryName: "C. Life Science: Plants, Animals & Needs",
          topics: [
            { code: "C.1", name: "Identify major parts of plants and describe how roots, stems, leaves, and flowers help them live." },
            { code: "C.2", name: "Compare basic needs of plants and animals, including water, air, food or nutrients, and space." },
            { code: "C.3", name: "Observe how animals use body parts to meet needs and respond to their surroundings." },
            { code: "C.4", name: "Describe simple life cycles and how young organisms resemble their parents." },
          ],
        },
        {
          categoryName: "D. Earth & Space Science",
          topics: [
            { code: "D.1", name: "Observe daily and seasonal patterns in sunlight, temperature, and weather." },
            { code: "D.2", name: "Describe how the Sun provides light and warmth; observe the Moon and stars in the sky." },
            { code: "D.3", name: "Identify landforms and bodies of water in the local environment." },
            { code: "D.4", name: "Recognize ways people can care for soil, water, plants, and animals." },
          ],
        },
      ],
    },
    {
      levelNumber: "2",
      levelLabel: "Grade 2",
      levelSlug: "grade-2",
      shortCode: "2",
      description: "Using observations and simple data to explain patterns in materials, organisms, and weather.",
      categories: [
        {
          categoryName: "A. Scientific Practices & Engineering",
          topics: [
            { code: "A.1", name: "Plan investigations around questions; make predictions and collect simple data." },
            { code: "A.2", name: "Use tables, picture graphs, and labeled diagrams to communicate findings." },
            { code: "A.3", name: "Compare evidence from observations and identify similarities and differences." },
            { code: "A.4", name: "Define a simple design problem, test possible solutions, and describe improvements." },
          ],
        },
        {
          categoryName: "B. Physical Science: Matter & Energy",
          topics: [
            { code: "B.1", name: "Classify materials by properties and explain how properties influence uses." },
            { code: "B.2", name: "Explore how heating or cooling can change materials; distinguish reversible and less reversible changes through examples." },
            { code: "B.3", name: "Investigate how objects move on different surfaces and how pushes and pulls affect speed or direction." },
            { code: "B.4", name: "Describe how light travels from a source and how sound can be made and changed." },
          ],
        },
        {
          categoryName: "C. Life Science: Ecosystems & Organisms",
          topics: [
            { code: "C.1", name: "Describe how plants depend on sunlight and water and how animals depend on plants or other animals for food." },
            { code: "C.2", name: "Identify habitats and explain how habitat features meet organisms' needs." },
            { code: "C.3", name: "Compare life cycles of plants and animals, including growth and change over time." },
            { code: "C.4", name: "Observe how organisms interact with living and nonliving parts of an environment." },
          ],
        },
        {
          categoryName: "D. Earth & Space Science",
          topics: [
            { code: "D.1", name: "Record and compare weather conditions; recognize that weather can change from day to day." },
            { code: "D.2", name: "Describe how wind and water can shape land and move soil or sand." },
            { code: "D.3", name: "Identify natural resources and discuss ways to reduce waste and conserve them." },
            { code: "D.4", name: "Use observations of the Sun and Moon to recognize repeating patterns." },
          ],
        },
      ],
    },
    {
      levelNumber: "3",
      levelLabel: "Grade 3",
      levelSlug: "grade-3",
      shortCode: "3",
      description: "Developing testable questions and using evidence to explain forces, traits, and Earth processes.",
      categories: [
        {
          categoryName: "A. Scientific Practices & Engineering",
          topics: [
            { code: "A.1", name: "Ask testable questions; identify variables that can be changed or observed." },
            { code: "A.2", name: "Conduct investigations, measure with appropriate tools, and repeat observations for reliability." },
            { code: "A.3", name: "Analyze data using tables, bar graphs, and written explanations." },
            { code: "A.4", name: "Use evidence to support claims and compare competing design solutions." },
          ],
        },
        {
          categoryName: "B. Physical Science: Forces, Motion & Matter",
          topics: [
            { code: "B.1", name: "Explain balanced and unbalanced forces through changes in motion." },
            { code: "B.2", name: "Investigate how magnets attract or repel and act at a distance." },
            { code: "B.3", name: "Describe matter using measurable properties such as mass, volume, and temperature." },
            { code: "B.4", name: "Explore how heat and light interact with materials and how sound travels through matter." },
          ],
        },
        {
          categoryName: "C. Life Science: Traits & Ecosystems",
          topics: [
            { code: "C.1", name: "Describe how organisms have inherited traits and how environments can influence traits." },
            { code: "C.2", name: "Explain how fossils provide evidence about organisms that lived long ago." },
            { code: "C.3", name: "Construct simple food chains showing producers, consumers, and the flow of energy." },
            { code: "C.4", name: "Analyze how changes in a habitat can affect organisms and populations." },
          ],
        },
        {
          categoryName: "D. Earth & Space Science",
          topics: [
            { code: "D.1", name: "Describe patterns in the movement of the Sun, Moon, and stars." },
            { code: "D.2", name: "Compare climates and weather patterns across regions using data." },
            { code: "D.3", name: "Explain how landforms change through weathering, erosion, and deposition." },
            { code: "D.4", name: "Identify natural hazards and discuss ways communities reduce their impacts." },
          ],
        },
      ],
    },
    {
      levelNumber: "4",
      levelLabel: "Grade 4",
      levelSlug: "grade-4",
      shortCode: "4",
      description: "Connecting structures, energy, ecosystems, and Earth's changing surface through models and investigations.",
      categories: [
        {
          categoryName: "A. Scientific Practices & Engineering",
          topics: [
            { code: "A.1", name: "Develop questions, plan investigations, and identify fair-test procedures." },
            { code: "A.2", name: "Collect, organize, and interpret data using measurement, charts, and graphs." },
            { code: "A.3", name: "Construct explanations supported by observations and scientific information." },
            { code: "A.4", name: "Define criteria and constraints, test designs, and use results to refine solutions." },
          ],
        },
        {
          categoryName: "B. Physical Science: Energy & Waves",
          topics: [
            { code: "B.1", name: "Describe energy as present in motion, sound, light, heat, and electrical systems." },
            { code: "B.2", name: "Investigate how energy transfers between objects and how temperature changes." },
            { code: "B.3", name: "Model how waves carry information and how light reflects from surfaces." },
            { code: "B.4", name: "Explore electrical circuits and the role of conductors and insulators; follow electrical safety rules." },
          ],
        },
        {
          categoryName: "C. Life Science: Structures & Functions",
          topics: [
            { code: "C.1", name: "Explain how internal and external structures help plants and animals survive, grow, and reproduce." },
            { code: "C.2", name: "Describe how sensory information is received and processed into responses." },
            { code: "C.3", name: "Compare food webs and explain how matter cycles and energy flows through ecosystems." },
            { code: "C.4", name: "Use evidence to explain how environmental changes affect organisms." },
          ],
        },
        {
          categoryName: "D. Earth & Space Science",
          topics: [
            { code: "D.1", name: "Explain patterns of weather and climate using observations and data." },
            { code: "D.2", name: "Describe the processes that shape Earth's surface, including erosion and deposition." },
            { code: "D.3", name: "Compare renewable and nonrenewable resources and evaluate conservation practices." },
            { code: "D.4", name: "Use maps and models to describe Earth's features and natural processes." },
          ],
        },
      ],
    },
    {
      levelNumber: "5",
      levelLabel: "Grade 5",
      levelSlug: "grade-5",
      shortCode: "5",
      description: "Explaining matter, energy, ecosystems, and space systems with increasingly systematic evidence.",
      categories: [
        {
          categoryName: "A. Scientific Practices & Engineering",
          topics: [
            { code: "A.1", name: "Plan controlled investigations, identify variables, and use repeated trials." },
            { code: "A.2", name: "Measure and graph data; identify patterns and relationships." },
            { code: "A.3", name: "Develop models and explanations and revise them when evidence changes." },
            { code: "A.4", name: "Evaluate solutions using criteria, constraints, and evidence." },
          ],
        },
        {
          categoryName: "B. Physical Science: Matter & Energy",
          topics: [
            { code: "B.1", name: "Describe matter as made of particles too small to see and relate particle motion to states of matter." },
            { code: "B.2", name: "Distinguish mixtures from solutions and investigate methods of separating materials." },
            { code: "B.3", name: "Explain that matter is conserved during ordinary physical changes and many chemical changes." },
            { code: "B.4", name: "Model energy transfer through light, sound, heat, and electrical systems." },
          ],
        },
        {
          categoryName: "C. Life Science: Matter & Ecosystems",
          topics: [
            { code: "C.1", name: "Explain that plants use light, water, and air to produce materials needed for growth." },
            { code: "C.2", name: "Trace matter and energy through food webs and ecosystem interactions." },
            { code: "C.3", name: "Describe how organisms' adaptations support survival in particular environments." },
            { code: "C.4", name: "Analyze how human activities can affect ecosystems and propose stewardship actions." },
          ],
        },
        {
          categoryName: "D. Earth & Space Science",
          topics: [
            { code: "D.1", name: "Describe Earth's place in the solar system and compare the Sun, planets, and other objects." },
            { code: "D.2", name: "Explain day and night and seasonal patterns using Earth's rotation and revolution." },
            { code: "D.3", name: "Use data to describe how water moves through the water cycle." },
            { code: "D.4", name: "Investigate how natural processes and human activity affect Earth's systems." },
          ],
        },
      ],
    },
    {
      levelNumber: "6",
      levelLabel: "Grade 6",
      levelSlug: "grade-6",
      shortCode: "6",
      description: "Building foundational models of cells, matter, forces, Earth systems, and scientific investigation.",
      categories: [
        {
          categoryName: "A. Scientific Inquiry & Engineering",
          topics: [
            { code: "A.1", name: "Design investigations with clear questions, variables, controls, and repeatable procedures." },
            { code: "A.2", name: "Use metric measurements, scientific tools, data tables, and graphs." },
            { code: "A.3", name: "Distinguish observation, inference, evidence, and explanation." },
            { code: "A.4", name: "Apply the engineering design cycle: define, brainstorm, prototype, test, and improve." },
          ],
        },
        {
          categoryName: "B. Physical Science",
          topics: [
            { code: "B.1", name: "Classify matter by properties; distinguish elements, compounds, and mixtures at an introductory level." },
            { code: "B.2", name: "Model atoms and molecules and explain physical versus chemical changes." },
            { code: "B.3", name: "Describe forces, motion, speed, and interactions using diagrams and simple calculations." },
            { code: "B.4", name: "Explore forms of energy, energy transfer, and conservation in everyday systems." },
          ],
        },
        {
          categoryName: "C. Life Science",
          topics: [
            { code: "C.1", name: "Describe cells as the basic unit of life; compare plant and animal cells and their structures." },
            { code: "C.2", name: "Explain levels of organization from cells to organisms and body systems." },
            { code: "C.3", name: "Investigate photosynthesis, cellular respiration, and the role of energy in living systems." },
            { code: "C.4", name: "Compare ecosystems, populations, communities, and the effects of environmental change." },
          ],
        },
        {
          categoryName: "D. Earth & Space Science",
          topics: [
            { code: "D.1", name: "Model Earth's layers, plate tectonics, earthquakes, and volcanoes." },
            { code: "D.2", name: "Explain the rock cycle and processes of weathering, erosion, and deposition." },
            { code: "D.3", name: "Analyze weather data, air masses, fronts, and factors that influence climate." },
            { code: "D.4", name: "Describe the Sun-Earth-Moon system, seasons, lunar phases, and eclipses." },
          ],
        },
      ],
    },
    {
      levelNumber: "7",
      levelLabel: "Grade 7",
      levelSlug: "grade-7",
      shortCode: "7",
      description: "Explaining interactions and mechanisms across physical, biological, and Earth systems.",
      categories: [
        {
          categoryName: "A. Scientific Inquiry & Engineering",
          topics: [
            { code: "A.1", name: "Use evidence-based reasoning to evaluate claims and scientific models." },
            { code: "A.2", name: "Plan investigations with multiple trials and consider sources of error." },
            { code: "A.3", name: "Interpret graphs, patterns, and relationships; communicate conclusions clearly." },
            { code: "A.4", name: "Assess design solutions for performance, safety, cost, and environmental impact." },
          ],
        },
        {
          categoryName: "B. Physical Science",
          topics: [
            { code: "B.1", name: "Use particle models to explain states of matter, density, and changes of state." },
            { code: "B.2", name: "Investigate chemical reactions, conservation of mass, and evidence of new substances." },
            { code: "B.3", name: "Describe forces, Newtonian motion concepts, and interactions in systems." },
            { code: "B.4", name: "Compare kinetic, potential, thermal, electrical, and chemical energy and their transformations." },
          ],
        },
        {
          categoryName: "C. Life Science",
          topics: [
            { code: "C.1", name: "Explain cell processes, including transport, photosynthesis, and respiration." },
            { code: "C.2", name: "Describe how body systems work together to maintain homeostasis." },
            { code: "C.3", name: "Model inheritance, variation, reproduction, and how traits are passed on." },
            { code: "C.4", name: "Analyze ecosystem stability, resource availability, and relationships among organisms." },
          ],
        },
        {
          categoryName: "D. Earth & Space Science",
          topics: [
            { code: "D.1", name: "Explain plate tectonics as a unifying theory for many geological features and events." },
            { code: "D.2", name: "Investigate the causes and effects of weather, climate, and severe storms." },
            { code: "D.3", name: "Describe Earth's history using fossils, rock layers, and geologic time." },
            { code: "D.4", name: "Compare objects in the solar system and explain gravity's role in their motion." },
          ],
        },
      ],
    },
    {
      levelNumber: "8",
      levelLabel: "Grade 8",
      levelSlug: "grade-8",
      shortCode: "8",
      description: "Integrating evidence, mathematical models, and systems thinking to explain complex phenomena.",
      categories: [
        {
          categoryName: "A. Scientific Inquiry & Engineering",
          topics: [
            { code: "A.1", name: "Develop and revise scientific models using multiple sources of evidence." },
            { code: "A.2", name: "Design investigations, analyze uncertainty, and distinguish correlation from causation." },
            { code: "A.3", name: "Use mathematical representations to describe scientific relationships." },
            { code: "A.4", name: "Present arguments from evidence and critique the reasoning of others." },
          ],
        },
        {
          categoryName: "B. Physical Science",
          topics: [
            { code: "B.1", name: "Use atomic models to explain elements, compounds, the periodic table, and chemical bonding at an introductory level." },
            { code: "B.2", name: "Balance simple chemical equations and apply conservation of matter." },
            { code: "B.3", name: "Apply force and motion concepts, including speed, acceleration, and Newton's laws." },
            { code: "B.4", name: "Explain energy conservation, waves, electromagnetic radiation, and interactions of light and matter." },
          ],
        },
        {
          categoryName: "C. Life Science",
          topics: [
            { code: "C.1", name: "Explain DNA, genes, chromosomes, and the relationship between genotype and phenotype." },
            { code: "C.2", name: "Use evidence to describe natural selection, adaptation, and evolution over time." },
            { code: "C.3", name: "Analyze ecosystem dynamics, biodiversity, and human impacts." },
            { code: "C.4", name: "Explain how body systems, feedback, and homeostasis support organism function." },
          ],
        },
        {
          categoryName: "D. Earth & Space Science",
          topics: [
            { code: "D.1", name: "Explain the evidence for Earth's age and the processes that shape its surface." },
            { code: "D.2", name: "Model climate systems, the carbon cycle, and interactions among Earth's spheres." },
            { code: "D.3", name: "Describe the scale and structure of the universe and evidence about its origin." },
            { code: "D.4", name: "Evaluate natural hazards, resource use, and strategies for sustainability." },
          ],
        },
      ],
    },
    {
      levelNumber: "9",
      levelLabel: "Grade 9",
      levelSlug: "grade-9",
      shortCode: "9",
      description: "Applying integrated science concepts through laboratory practice and real-world systems.",
      categories: [
        {
          categoryName: "A. Scientific Practices & Engineering",
          topics: [
            { code: "A.1", name: "Apply scientific method and engineering design to authentic problems." },
            { code: "A.2", name: "Use laboratory equipment, metric units, significant figures, and safe procedures." },
            { code: "A.3", name: "Analyze data quantitatively, evaluate uncertainty, and communicate findings in lab reports." },
            { code: "A.4", name: "Distinguish scientific explanations from unsupported claims and evaluate sources." },
          ],
        },
        {
          categoryName: "B. Integrated Physical Science",
          topics: [
            { code: "B.1", name: "Atomic structure, isotopes, elements, compounds, and periodic trends." },
            { code: "B.2", name: "Chemical bonding, reactions, conservation of mass, and introductory stoichiometry." },
            { code: "B.3", name: "Motion, forces, Newton's laws, momentum, and energy transformations." },
            { code: "B.4", name: "Waves, sound, light, electricity, magnetism, and practical applications." },
          ],
        },
        {
          categoryName: "C. Biological & Environmental Systems",
          topics: [
            { code: "C.1", name: "Cell structure, membrane transport, enzymes, and cellular energy." },
            { code: "C.2", name: "Photosynthesis, respiration, genetics, and introductory molecular biology." },
            { code: "C.3", name: "Ecology, population dynamics, biodiversity, and ecosystem services." },
            { code: "C.4", name: "Human impacts, environmental quality, and evidence-based sustainability solutions." },
          ],
        },
        {
          categoryName: "D. Earth & Space Systems",
          topics: [
            { code: "D.1", name: "Earth's structure, plate tectonics, geologic processes, and natural hazards." },
            { code: "D.2", name: "Atmosphere, weather systems, climate patterns, and climate change evidence." },
            { code: "D.3", name: "Solar system formation, gravity, stars, galaxies, and cosmology basics." },
            { code: "D.4", name: "Interactions among geosphere, hydrosphere, atmosphere, and biosphere." },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Grade 10",
      levelSlug: "grade-10",
      shortCode: "10",
      description: "Strengthening quantitative reasoning and connecting chemistry, biology, Earth science, and environmental topics.",
      categories: [
        {
          categoryName: "A. Scientific Practices & Engineering",
          topics: [
            { code: "A.1", name: "Design controlled experiments and select appropriate methods of measurement and analysis." },
            { code: "A.2", name: "Use mathematical and computational tools to model scientific systems." },
            { code: "A.3", name: "Evaluate scientific arguments, limitations, and competing explanations." },
            { code: "A.4", name: "Produce formal investigations with claims, evidence, reasoning, and citations." },
          ],
        },
        {
          categoryName: "B. Chemistry Foundations",
          topics: [
            { code: "B.1", name: "Atomic theory, electron arrangement, periodicity, and chemical properties." },
            { code: "B.2", name: "Ionic and covalent bonding, molecular structure, and intermolecular forces." },
            { code: "B.3", name: "Chemical equations, reaction types, mole concept, and stoichiometric calculations." },
            { code: "B.4", name: "Solutions, acids and bases, reaction rates, and energy changes in reactions." },
          ],
        },
        {
          categoryName: "C. Biology & Human Systems",
          topics: [
            { code: "C.1", name: "Cell cycle, mitosis, meiosis, inheritance patterns, and genetic variation." },
            { code: "C.2", name: "DNA, RNA, protein synthesis, biotechnology, and ethical considerations." },
            { code: "C.3", name: "Structure and function of major human body systems and homeostasis." },
            { code: "C.4", name: "Evolution, natural selection, classification, and ecosystem interactions." },
          ],
        },
        {
          categoryName: "D. Earth, Environmental & Space Science",
          topics: [
            { code: "D.1", name: "Geologic time, Earth's changing surface, and evidence from rocks and fossils." },
            { code: "D.2", name: "Weather, climate, ocean circulation, and global environmental patterns." },
            { code: "D.3", name: "Natural resources, energy choices, pollution, and conservation strategies." },
            { code: "D.4", name: "Astronomy: stars, stellar life cycles, galaxies, and the scale of the universe." },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Grade 11",
      levelSlug: "grade-11",
      shortCode: "11",
      description: "Engaging with advanced models, experimental design, and deeper disciplinary connections.",
      categories: [
        {
          categoryName: "A. Scientific Practices & Engineering",
          topics: [
            { code: "A.1", name: "Plan and conduct advanced investigations with appropriate controls and statistical reasoning." },
            { code: "A.2", name: "Use spreadsheets, simulations, and mathematical models to analyze complex data." },
            { code: "A.3", name: "Read scientific literature and evaluate methods, evidence, and limitations." },
            { code: "A.4", name: "Communicate research through technical reports, presentations, and evidence-based debate." },
          ],
        },
        {
          categoryName: "B. Advanced Physical Science",
          topics: [
            { code: "B.1", name: "Mechanics: vectors, kinematics, dynamics, circular motion, and gravitation." },
            { code: "B.2", name: "Work, power, momentum, energy conservation, and rotational motion." },
            { code: "B.3", name: "Thermodynamics, waves, optics, electricity, and magnetism." },
            { code: "B.4", name: "Chemical equilibrium, thermochemistry, kinetics, electrochemistry, and quantitative problem solving." },
          ],
        },
        {
          categoryName: "C. Advanced Life Science",
          topics: [
            { code: "C.1", name: "Molecular genetics, gene regulation, inheritance, and population genetics." },
            { code: "C.2", name: "Cell signaling, metabolism, development, and physiological regulation." },
            { code: "C.3", name: "Evolutionary mechanisms, phylogeny, and evidence for common ancestry." },
            { code: "C.4", name: "Community ecology, biogeochemical cycles, conservation biology, and environmental change." },
          ],
        },
        {
          categoryName: "D. Earth & Environmental Science",
          topics: [
            { code: "D.1", name: "Earth system interactions, geochemical cycles, and climate feedbacks." },
            { code: "D.2", name: "Geologic structures, tectonic processes, natural hazards, and risk reduction." },
            { code: "D.3", name: "Energy resources, environmental policy concepts, and sustainability assessment." },
            { code: "D.4", name: "Astronomical observations, stellar evolution, and planetary science." },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Grade 12",
      levelSlug: "grade-12",
      shortCode: "12",
      description: "Applying advanced or elective science learning through research, design, and authentic applications.",
      categories: [
        {
          categoryName: "A. Scientific Practices & Engineering",
          topics: [
            { code: "A.1", name: "Complete an independent or team-based inquiry project from question development to communication." },
            { code: "A.2", name: "Apply advanced data analysis, uncertainty evaluation, and reproducibility practices." },
            { code: "A.3", name: "Assess scientific and technological solutions for ethics, equity, safety, and environmental consequences." },
            { code: "A.4", name: "Prepare research posters, technical writing, and presentations for authentic audiences." },
          ],
        },
        {
          categoryName: "B. Advanced & Applied Physical Science",
          topics: [
            { code: "B.1", name: "Choose a pathway such as AP/advanced physics, chemistry, engineering, or applied physical science." },
            { code: "B.2", name: "Apply advanced mechanics, fields, circuits, waves, quantum concepts, or thermodynamics as appropriate to course pathway." },
            { code: "B.3", name: "Use advanced chemical models, equilibrium, kinetics, electrochemistry, and laboratory techniques where applicable." },
            { code: "B.4", name: "Connect scientific principles to materials, energy systems, technology, and real-world design challenges." },
          ],
        },
        {
          categoryName: "C. Advanced & Applied Life Science",
          topics: [
            { code: "C.1", name: "Choose a pathway such as AP/advanced biology, anatomy and physiology, biotechnology, or environmental science." },
            { code: "C.2", name: "Investigate molecular biology, genetics, evolution, and systems biology at course-appropriate depth." },
            { code: "C.3", name: "Analyze human physiology, disease processes, public health, or ecological conservation within the chosen course." },
            { code: "C.4", name: "Evaluate biotechnology and environmental case studies using scientific evidence and ethical reasoning." },
          ],
        },
        {
          categoryName: "D. Earth, Space & Environmental Applications",
          topics: [
            { code: "D.1", name: "Analyze climate data, Earth system models, and strategies for mitigation and adaptation." },
            { code: "D.2", name: "Investigate resource management, biodiversity conservation, and environmental impact." },
            { code: "D.3", name: "Explore astronomy, planetary habitability, space exploration, or geoscience applications." },
            { code: "D.4", name: "Complete a capstone, field study, lab investigation, or community-based science project." },
          ],
        },
      ],
    },
  ],
};

// ============================================================================
// USA MATHEMATICS (Grades 1–12)
// ============================================================================
export const usaMathematicsData: SubjectCurriculumSeed = {
  countryCode: "us",
  countryName: "United States",
  subjectSlug: "mathematics",
  subjectName: "Mathematics",
  systemLabel: "Grade",
  description: "U.S. K–12 Mathematics Scope & Topics Framework across Grades 1–12, covering Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
  levels: [
    {
      levelNumber: "1",
      levelLabel: "Grade 1",
      levelSlug: "grade-1",
      shortCode: "1",
      description: "Foundational mathematics for Grade 1: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Count, read, write, and compare numbers to 120" },
            { code: "A.2", name: "Understand tens and ones; compose and decompose two-digit numbers" },
            { code: "A.3", name: "Add and subtract within 20 using objects, drawings, and strategies" },
            { code: "A.4", name: "Add and subtract within 100 using place-value understanding" },
            { code: "A.5", name: "Understand equality and the meaning of the equal sign" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Represent addition and subtraction word problems with equations" },
            { code: "B.2", name: "Find unknown numbers in addition and subtraction equations" },
            { code: "B.3", name: "Recognize, describe, and extend repeating patterns" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Identify and describe defining attributes of 2-D and 3-D shapes" },
            { code: "C.2", name: "Build and draw shapes; compose 2-D shapes" },
            { code: "C.3", name: "Partition circles and rectangles into halves and fourths" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Order objects by length; compare lengths indirectly" },
            { code: "D.2", name: "Measure lengths using nonstandard units and iterate units" },
            { code: "D.3", name: "Tell and write time to the hour and half-hour" },
            { code: "D.4", name: "Organize, represent, and interpret data with up to three categories" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Ask simple questions about a class or collection; sort and count responses" },
            { code: "E.2", name: "Use words such as more, fewer, equal, possible, and unlikely" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Explore number puzzles, visual patterns, and multiple solution strategies" },
            { code: "F.2", name: "Explain mathematical thinking with words, drawings, and concrete models" },
          ],
        },
      ],
    },
    {
      levelNumber: "2",
      levelLabel: "Grade 2",
      levelSlug: "grade-2",
      shortCode: "2",
      description: "Foundational mathematics for Grade 2: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Read, write, compare, and represent numbers to 1,000" },
            { code: "A.2", name: "Understand hundreds, tens, and ones; skip-count by 2s, 5s, 10s, and 100s" },
            { code: "A.3", name: "Fluently add and subtract within 20; add and subtract within 1,000 using strategies" },
            { code: "A.4", name: "Understand odd and even numbers and arrays" },
            { code: "A.5", name: "Build foundations for equal groups, multiplication, and division" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Solve one- and two-step word problems involving addition and subtraction" },
            { code: "B.2", name: "Use symbols for unknowns; explain why equations are true or false" },
            { code: "B.3", name: "Generate and analyze number patterns" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Recognize, draw, and describe triangles, quadrilaterals, pentagons, hexagons, and cubes" },
            { code: "C.2", name: "Partition rectangles into rows and columns; relate arrays to equal groups" },
            { code: "C.3", name: "Partition circles and rectangles into halves, thirds, and fourths" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Estimate and measure length in customary and metric units" },
            { code: "D.2", name: "Measure with rulers and compare measurements" },
            { code: "D.3", name: "Tell time to the nearest five minutes; solve time-interval problems" },
            { code: "D.4", name: "Solve money problems with coins and bills" },
            { code: "D.5", name: "Create and interpret picture graphs, bar graphs, and line plots" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Collect and organize categorical and numerical data" },
            { code: "E.2", name: "Compare data sets and describe differences using context" },
            { code: "E.3", name: "Describe everyday events as more likely, less likely, or equally likely" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Use arrays and repeated addition to investigate multiplication" },
            { code: "F.2", name: "Explore measurement, money, and patterns in real-life situations" },
          ],
        },
      ],
    },
    {
      levelNumber: "3",
      levelLabel: "Grade 3",
      levelSlug: "grade-3",
      shortCode: "3",
      description: "Intermediate mathematics for Grade 3: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Develop multiplication and division concepts; recall products and quotients within 100" },
            { code: "A.2", name: "Understand factors, multiples, and the relationship between multiplication and division" },
            { code: "A.3", name: "Multiply one-digit numbers by multiples of ten" },
            { code: "A.4", name: "Understand fractions as numbers; unit fractions and fraction equivalence" },
            { code: "A.5", name: "Compare fractions with like numerators or denominators" },
            { code: "A.6", name: "Round whole numbers and use place value to add and subtract" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Solve two-step word problems using the four operations" },
            { code: "B.2", name: "Represent unknowns with symbols; assess reasonableness" },
            { code: "B.3", name: "Identify arithmetic patterns and explain them using properties" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Understand area as an attribute and measure it with square units" },
            { code: "C.2", name: "Relate area to multiplication and addition; solve area and perimeter problems" },
            { code: "C.3", name: "Recognize, classify, and partition shapes; understand attributes of quadrilaterals" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Tell time to the nearest minute and solve elapsed-time problems" },
            { code: "D.2", name: "Measure and estimate liquid volume and mass" },
            { code: "D.3", name: "Represent and interpret data in scaled graphs and line plots, including fractions" },
            { code: "D.4", name: "Solve problems involving measurement and scaled graphs" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Interpret data displays and answer questions using the data" },
            { code: "E.2", name: "Recognize that data can vary; compare categories and quantities" },
            { code: "E.3", name: "Explore simple chance experiments and record outcomes" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Explore distributive property and area models for multiplication" },
            { code: "F.2", name: "Use mathematical modeling in money, measurement, and multistep contexts" },
          ],
        },
      ],
    },
    {
      levelNumber: "4",
      levelLabel: "Grade 4",
      levelSlug: "grade-4",
      shortCode: "4",
      description: "Intermediate mathematics for Grade 4: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Use place value to read, write, compare, and round multi-digit numbers" },
            { code: "A.2", name: "Fluently add and subtract multi-digit whole numbers" },
            { code: "A.3", name: "Multiply up to four-digit numbers by one-digit numbers and two-digit numbers by two-digit numbers" },
            { code: "A.4", name: "Divide up to four-digit dividends by one-digit divisors" },
            { code: "A.5", name: "Understand factors, multiples, prime and composite numbers" },
            { code: "A.6", name: "Build fraction equivalence; compare fractions; add and subtract fractions with like denominators" },
            { code: "A.7", name: "Multiply fractions by whole numbers; understand decimal notation to hundredths" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Interpret and evaluate numerical expressions using parentheses and grouping" },
            { code: "B.2", name: "Generate and analyze patterns; identify relationships between corresponding terms" },
            { code: "B.3", name: "Solve multistep word problems and represent them with equations" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Draw and identify points, lines, line segments, rays, angles, and perpendicular/parallel lines" },
            { code: "C.2", name: "Measure and classify angles; use angle addition" },
            { code: "C.3", name: "Classify 2-D figures by parallel/perpendicular sides and angle properties" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Convert measurements within one system" },
            { code: "D.2", name: "Solve problems involving time, distance, mass, volume, and money" },
            { code: "D.3", name: "Apply area and perimeter formulas to rectangles" },
            { code: "D.4", name: "Represent and interpret data using line plots with fractional units" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Analyze data distributions informally; compare categories and measurements" },
            { code: "E.2", name: "Use evidence from data to support conclusions" },
            { code: "E.3", name: "Conduct simple chance experiments and compare observed outcomes" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Explore multiplicative comparison and scale reasoning" },
            { code: "F.2", name: "Use visual models to connect fractions, decimals, and operations" },
          ],
        },
      ],
    },
    {
      levelNumber: "5",
      levelLabel: "Grade 5",
      levelSlug: "grade-5",
      shortCode: "5",
      description: "Upper elementary mathematics for Grade 5: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Understand the place-value system and powers of ten" },
            { code: "A.2", name: "Perform operations with multi-digit whole numbers and decimals to hundredths" },
            { code: "A.3", name: "Use standard algorithms and estimation to check reasonableness" },
            { code: "A.4", name: "Understand and compute with fractions, including unlike denominators" },
            { code: "A.5", name: "Multiply fractions and mixed numbers; divide unit fractions by whole numbers and vice versa" },
            { code: "A.6", name: "Interpret and evaluate numerical expressions" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Write and interpret numerical expressions; use brackets and parentheses" },
            { code: "B.2", name: "Generate two numerical patterns and relate corresponding terms" },
            { code: "B.3", name: "Represent real-world problems with equations and inequalities" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Understand the coordinate plane and graph points in the first quadrant" },
            { code: "C.2", name: "Classify 2-D figures in a hierarchy based on properties" },
            { code: "C.3", name: "Understand volume as an attribute and measure it by counting unit cubes" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Convert customary and metric measurements within a system" },
            { code: "D.2", name: "Solve multistep problems involving measurement conversions" },
            { code: "D.3", name: "Find volume of right rectangular prisms using unit cubes and formulas" },
            { code: "D.4", name: "Represent and interpret data, including fractional measurement data" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Interpret line plots and other data displays; compare data sets" },
            { code: "E.2", name: "Use numerical reasoning to describe and explain data" },
            { code: "E.3", name: "Explore probability through experiments and simulations" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Connect volume, multiplication, and addition" },
            { code: "F.2", name: "Use coordinate grids and data to model practical situations" },
          ],
        },
      ],
    },
    {
      levelNumber: "6",
      levelLabel: "Grade 6",
      levelSlug: "grade-6",
      shortCode: "6",
      description: "Middle school mathematics for Grade 6: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Divide multi-digit numbers and compute with multi-digit decimals" },
            { code: "A.2", name: "Find greatest common factors and least common multiples" },
            { code: "A.3", name: "Understand ratios, rates, and unit rates" },
            { code: "A.4", name: "Use fraction division to solve real-world problems" },
            { code: "A.5", name: "Understand integers, opposites, absolute value, and rational-number ordering" },
            { code: "A.6", name: "Use positive and negative numbers in context" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Write, read, and evaluate expressions with variables" },
            { code: "B.2", name: "Apply properties of operations to generate equivalent expressions" },
            { code: "B.3", name: "Solve one-variable equations and inequalities" },
            { code: "B.4", name: "Represent dependent and independent variables" },
            { code: "B.5", name: "Recognize and describe relationships between variables" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Find area of triangles, quadrilaterals, and polygons" },
            { code: "C.2", name: "Find surface area and volume of prisms" },
            { code: "C.3", name: "Draw polygons in the coordinate plane and solve coordinate problems" },
            { code: "C.4", name: "Reason about nets and three-dimensional figures" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Convert units in multistep problems" },
            { code: "D.2", name: "Use ratios and rates to solve measurement problems" },
            { code: "D.3", name: "Display numerical data with dot plots, histograms, and box plots" },
            { code: "D.4", name: "Summarize distributions using center and variability" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Recognize statistical questions and variability" },
            { code: "E.2", name: "Describe data distributions by shape, center, and spread" },
            { code: "E.3", name: "Use measures of center and variability to compare data sets" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Explore introductory percent problems and proportional reasoning" },
            { code: "F.2", name: "Use spreadsheets or coding tools to represent patterns and data" },
          ],
        },
      ],
    },
    {
      levelNumber: "7",
      levelLabel: "Grade 7",
      levelSlug: "grade-7",
      shortCode: "7",
      description: "Middle school mathematics for Grade 7: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Compute with rational numbers, including fractions and decimals" },
            { code: "A.2", name: "Solve problems involving unit rates and proportional relationships" },
            { code: "A.3", name: "Apply percent to tax, tip, discount, markup, percent change, and interest" },
            { code: "A.4", name: "Understand rational-number operations and properties" },
            { code: "A.5", name: "Use scale factors and unit conversions" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Solve multi-step equations and inequalities" },
            { code: "B.2", name: "Simplify expressions using distributive property and combining like terms" },
            { code: "B.3", name: "Represent proportional relationships with equations, tables, and graphs" },
            { code: "B.4", name: "Identify slope/unit rate and initial value in context" },
            { code: "B.5", name: "Analyze and solve problems involving two-step relationships" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Solve problems involving scale drawings and geometric figures" },
            { code: "C.2", name: "Use angle relationships to solve unknown-angle problems" },
            { code: "C.3", name: "Understand circles: circumference and area" },
            { code: "C.4", name: "Solve problems involving area, surface area, and volume" },
            { code: "C.5", name: "Explore translations, rotations, reflections, and scale drawings" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Convert units and solve multistep measurement problems" },
            { code: "D.2", name: "Analyze and compare data distributions using measures of center and variability" },
            { code: "D.3", name: "Use random sampling to draw informal inferences about populations" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Understand probability as a number from 0 to 1" },
            { code: "E.2", name: "Develop probability models and compare theoretical and experimental results" },
            { code: "E.3", name: "Find probabilities of compound events using organized lists, tables, and tree diagrams" },
            { code: "E.4", name: "Investigate random samples and make population inferences" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Explore informal linear modeling and introductory systems" },
            { code: "F.2", name: "Use proportional reasoning in science, finance, and design contexts" },
          ],
        },
      ],
    },
    {
      levelNumber: "8",
      levelLabel: "Grade 8",
      levelSlug: "grade-8",
      shortCode: "8",
      description: "Middle school mathematics for Grade 8: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Understand rational and irrational numbers; estimate irrational values" },
            { code: "A.2", name: "Use integer exponents and scientific notation" },
            { code: "A.3", name: "Apply square roots and cube roots" },
            { code: "A.4", name: "Perform operations with numbers expressed in scientific notation" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Understand and use linear equations in one variable, including special cases" },
            { code: "B.2", name: "Analyze and solve pairs of simultaneous linear equations" },
            { code: "B.3", name: "Define, compare, and model functions" },
            { code: "B.4", name: "Understand slope and y-intercept; interpret linear equations" },
            { code: "B.5", name: "Analyze linear and nonlinear relationships" },
            { code: "B.6", name: "Use algebraic reasoning to solve real-world problems" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Understand congruence and similarity through transformations" },
            { code: "C.2", name: "Apply the Pythagorean theorem and its converse" },
            { code: "C.3", name: "Find distances on the coordinate plane" },
            { code: "C.4", name: "Understand angle relationships and informal geometric proofs" },
            { code: "C.5", name: "Solve problems involving cylinders, cones, and spheres" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Use volume formulas for cones, cylinders, and spheres" },
            { code: "D.2", name: "Interpret scatter plots and describe associations" },
            { code: "D.3", name: "Construct and interpret two-way tables" },
            { code: "D.4", name: "Use technology to model and analyze data" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Investigate patterns of association in bivariate data" },
            { code: "E.2", name: "Fit and interpret informal lines of best fit" },
            { code: "E.3", name: "Distinguish association from causation" },
            { code: "E.4", name: "Analyze two-way tables and relative frequencies" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Explore introductory factoring and systems extensions" },
            { code: "F.2", name: "Prepare for high-school algebra, geometry, and function pathways" },
          ],
        },
      ],
    },
    {
      levelNumber: "9",
      levelLabel: "Grade 9",
      levelSlug: "grade-9",
      shortCode: "9",
      description: "High school mathematics for Grade 9: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Review real-number properties, rational exponents, and radicals" },
            { code: "A.2", name: "Use units and dimensional analysis in modeling" },
            { code: "A.3", name: "Apply estimation, precision, and reasonableness checks" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Solve linear equations, inequalities, and systems" },
            { code: "B.2", name: "Understand functions, notation, domain, and range" },
            { code: "B.3", name: "Analyze linear, absolute-value, and piecewise functions" },
            { code: "B.4", name: "Work with exponents, polynomials, and factoring" },
            { code: "B.5", name: "Solve quadratic equations by graphing, factoring, and other methods" },
            { code: "B.6", name: "Model real-world situations with equations and functions" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Develop definitions, constructions, and deductive reasoning" },
            { code: "C.2", name: "Prove relationships involving lines, angles, triangles, and quadrilaterals" },
            { code: "C.3", name: "Understand congruence and similarity" },
            { code: "C.4", name: "Apply coordinate geometry, distance, and midpoint" },
            { code: "C.5", name: "Use area, perimeter, and volume formulas" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Apply geometric measurement to design and modeling" },
            { code: "D.2", name: "Use units and scale factors in multistep contexts" },
            { code: "D.3", name: "Analyze precision and error in measurement" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Design statistical questions and collect representative data" },
            { code: "E.2", name: "Summarize data with graphs and measures of center/spread" },
            { code: "E.3", name: "Interpret scatter plots, correlation, and regression informally" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Explore mathematical proof, modeling, and computational tools" },
            { code: "F.2", name: "Enrichment: transformations, inequalities, and function families" },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Grade 10",
      levelSlug: "grade-10",
      shortCode: "10",
      description: "High school mathematics for Grade 10: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Use rational, irrational, and complex numbers as appropriate to course" },
            { code: "A.2", name: "Apply exponent rules, radicals, and scientific notation" },
            { code: "A.3", name: "Interpret numerical solutions in context" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Analyze quadratic functions, forms, zeros, and transformations" },
            { code: "B.2", name: "Perform polynomial operations and factor polynomials" },
            { code: "B.3", name: "Solve polynomial, rational, and radical equations" },
            { code: "B.4", name: "Study exponential functions and growth/decay" },
            { code: "B.5", name: "Analyze systems of equations and inequalities" },
            { code: "B.6", name: "Use function composition and inverse relationships where appropriate" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Prove triangle congruence and similarity theorems" },
            { code: "C.2", name: "Apply right-triangle trigonometry" },
            { code: "C.3", name: "Explore circles, arcs, chords, tangents, and angle measures" },
            { code: "C.4", name: "Use coordinate methods to prove geometric relationships" },
            { code: "C.5", name: "Solve surface area and volume problems" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Apply trigonometry and geometry to indirect measurement" },
            { code: "D.2", name: "Use geometric models to solve design and optimization problems" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Compare distributions and interpret standard deviation conceptually" },
            { code: "E.2", name: "Analyze association, residuals, and regression models" },
            { code: "E.3", name: "Use probability rules and counting methods" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Explore vectors, matrices, or conic sections where included in pathway" },
            { code: "F.2", name: "Use dynamic geometry and graphing technology to test conjectures" },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Grade 11",
      levelSlug: "grade-11",
      shortCode: "11",
      description: "High school mathematics for Grade 11: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Apply rational exponents, logarithms, and complex-number operations" },
            { code: "A.2", name: "Use units and precision in advanced mathematical models" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Analyze polynomial, rational, exponential, logarithmic, and piecewise functions" },
            { code: "B.2", name: "Solve exponential and logarithmic equations" },
            { code: "B.3", name: "Study sequences and series; arithmetic and geometric models" },
            { code: "B.4", name: "Explore systems, matrices, and nonlinear models as course requires" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Use unit circle and radian measure" },
            { code: "C.2", name: "Analyze trigonometric functions, graphs, identities, and equations" },
            { code: "C.3", name: "Apply laws of sines and cosines" },
            { code: "C.4", name: "Explore conic sections, vectors, and transformations where included" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Use trigonometry to model periodic and spatial phenomena" },
            { code: "D.2", name: "Apply optimization and mathematical modeling" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Study sampling methods, bias, and experimental design" },
            { code: "E.2", name: "Use conditional probability, independence, permutations, and combinations" },
            { code: "E.3", name: "Analyze normal distributions and statistical inference concepts" },
            { code: "E.4", name: "Interpret correlation and regression while recognizing limits of causal claims" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Precalculus topics: function transformations, limits intuition, and advanced trigonometry" },
            { code: "F.2", name: "Pathway options: statistics, discrete mathematics, data science, or mathematical analysis" },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Grade 12",
      levelSlug: "grade-12",
      shortCode: "12",
      description: "Advanced & applied mathematics for Grade 12: Number & Operations, Algebra, Geometry, Measurement & Data, Statistics & Probability, and Advanced topics.",
      categories: [
        {
          categoryName: "A. Number & Operations",
          topics: [
            { code: "A.1", name: "Synthesize number systems, structure, approximation, and precision" },
            { code: "A.2", name: "Apply quantitative reasoning to finance, science, and civic contexts" },
          ],
        },
        {
          categoryName: "B. Algebra",
          topics: [
            { code: "B.1", name: "Integrate functions and equations to model complex situations" },
            { code: "B.2", name: "Analyze limits and rates of change as preparation for calculus" },
            { code: "B.3", name: "Study advanced polynomial, rational, exponential, and logarithmic models" },
            { code: "B.4", name: "Use recursion, matrices, or systems in pathway-specific applications" },
          ],
        },
        {
          categoryName: "C. Geometry",
          topics: [
            { code: "C.1", name: "Apply analytic geometry, vectors, and transformations" },
            { code: "C.2", name: "Use trigonometry and geometric modeling in advanced applications" },
            { code: "C.3", name: "Explore proofs and spatial reasoning in depth" },
          ],
        },
        {
          categoryName: "D. Measurement & Data",
          topics: [
            { code: "D.1", name: "Use mathematical modeling to evaluate constraints, units, and error" },
            { code: "D.2", name: "Apply optimization and quantitative decision-making" },
          ],
        },
        {
          categoryName: "E. Statistics & Probability",
          topics: [
            { code: "E.1", name: "Conduct a complete statistical investigation from question to conclusion" },
            { code: "E.2", name: "Use confidence intervals, significance concepts, and inference when included" },
            { code: "E.3", name: "Apply expected value, conditional probability, and decision analysis" },
            { code: "E.4", name: "Evaluate data visualizations, claims, and uncertainty critically" },
          ],
        },
        {
          categoryName: "F. Advanced topics",
          topics: [
            { code: "F.1", name: "Calculus: limits, continuity, derivatives, integrals, and applications (where offered)" },
            { code: "F.2", name: "Discrete mathematics: logic, sets, graph theory, recursion, and algorithms" },
            { code: "F.3", name: "Linear algebra: vectors, matrices, and systems (where offered)" },
            { code: "F.4", name: "Data science: data cleaning, visualization, modeling, and ethical interpretation" },
            { code: "F.5", name: "Financial literacy: budgeting, credit, loans, savings, taxes, and compound growth" },
            { code: "F.6", name: "Computer science connections: computational thinking and algorithms" },
          ],
        },
      ],
    },
  ],
};

// ============================================================================
// USA PHYSICS (Grades 9–12)
// ============================================================================
export const usaPhysicsData: SubjectCurriculumSeed = {
  countryCode: "us",
  countryName: "United States",
  subjectSlug: "physics",
  subjectName: "Physics",
  systemLabel: "Grade",
  description: "U.S. High School Physics Curriculum Framework across Grades 9–12, covering Classical Mechanics, Waves & Optics, Electromagnetism, Thermodynamics, Modern Physics, and Research Applications.",
  levels: [
    {
      levelNumber: "9",
      levelLabel: "Grade 9",
      levelSlug: "grade-9",
      shortCode: "9",
      description: "Class 9 — Introductory Physics and Mechanics",
      categories: [
        {
          categoryName: "A. Measurement and Scientific topics",
          topics: [
            { code: "A.1", name: "SI units and conversions; scientific notation; significant figures; accuracy and precision; measurement uncertainty; laboratory safety; variables and fair tests; tables and graphs." },
          ],
        },
        {
          categoryName: "B. Physical Quantities and Vectors",
          topics: [
            { code: "B.1", name: "Fundamental and derived quantities; scalars and vectors; vector diagrams and components at an introductory level; dimensional reasoning." },
          ],
        },
        {
          categoryName: "C. Motion (Kinematics)",
          topics: [
            { code: "C.1", name: "Distance and displacement; speed and velocity; acceleration; motion diagrams; distance-time and velocity-time graphs; uniform and accelerated motion; introductory equations of motion." },
          ],
        },
        {
          categoryName: "D. Forces and Newton’s Laws",
          topics: [
            { code: "D.1", name: "Types of forces; balanced and unbalanced forces; inertia; Newton’s three laws; mass and weight; friction; free-body diagrams; everyday applications." },
          ],
        },
        {
          categoryName: "E. Gravity and Free Fall",
          topics: [
            { code: "E.1", name: "Gravitational force; acceleration due to gravity; falling objects; air resistance; comparing mass and weight." },
          ],
        },
        {
          categoryName: "F. Practical Work",
          topics: [
            { code: "F.1", name: "Measuring length, time, and mass; investigating motion; plotting and interpreting graphs; writing structured lab reports." },
          ],
        },
        {
          categoryName: "G. Expected Learning Evidence",
          topics: [
            { code: "G.1", name: "Explain key concepts using correct terminology, diagrams, graphs, and mathematical representations appropriate to the course." },
            { code: "G.2", name: "Solve conceptual and quantitative problems and show units and reasoning clearly." },
            { code: "G.3", name: "Conduct safe investigations, collect and analyze data, and discuss uncertainty and limitations." },
            { code: "G.4", name: "Connect physics principles to everyday phenomena, technology, and engineering applications." },
          ],
        },
      ],
    },
    {
      levelNumber: "10",
      levelLabel: "Grade 10",
      levelSlug: "grade-10",
      shortCode: "10",
      description: "Class 10 — Energy, Waves, and Thermal Physics",
      categories: [
        {
          categoryName: "A. Work, Energy, and Power",
          topics: [
            { code: "A.1", name: "Work done by a force; kinetic and potential energy; conservation and transformation of energy; power; efficiency; energy losses and practical examples." },
          ],
        },
        {
          categoryName: "B. Momentum",
          topics: [
            { code: "B.1", name: "Linear momentum; impulse; conservation of momentum; simple collision problems; applications to transport safety." },
          ],
        },
        {
          categoryName: "C. Circular Motion and Gravitation",
          topics: [
            { code: "C.1", name: "Circular paths; centripetal force and acceleration conceptually; gravitational fields; planetary and satellite motion at an introductory level." },
          ],
        },
        {
          categoryName: "D. Waves and Sound",
          topics: [
            { code: "D.1", name: "Transverse and longitudinal waves; amplitude, wavelength, frequency, period, and wave speed; reflection and refraction; sound production and propagation; pitch, loudness, and resonance." },
          ],
        },
        {
          categoryName: "E. Light and Optics",
          topics: [
            { code: "E.1", name: "Reflection; plane and curved mirrors; refraction; lenses; ray diagrams; image formation; dispersion and optical instruments." },
          ],
        },
        {
          categoryName: "F. Heat and Thermal Physics",
          topics: [
            { code: "F.1", name: "Temperature and thermal energy; conduction, convection, and radiation; specific heat; changes of state; insulation; basic calorimetry." },
          ],
        },
        {
          categoryName: "G. Practical Work",
          topics: [
            { code: "G.1", name: "Investigating energy transfer, wave properties, reflection/refraction, and thermal insulation; recording data and evaluating errors." },
          ],
        },
        {
          categoryName: "H. Expected Learning Evidence",
          topics: [
            { code: "H.1", name: "Explain key concepts using correct terminology, diagrams, graphs, and mathematical representations appropriate to the course." },
            { code: "H.2", name: "Solve conceptual and quantitative problems and show units and reasoning clearly." },
            { code: "H.3", name: "Conduct safe investigations, collect and analyze data, and discuss uncertainty and limitations." },
            { code: "H.4", name: "Connect physics principles to everyday phenomena, technology, and engineering applications." },
          ],
        },
      ],
    },
    {
      levelNumber: "11",
      levelLabel: "Grade 11",
      levelSlug: "grade-11",
      shortCode: "11",
      description: "Class 11 — Electricity, Magnetism, and Advanced Mechanics",
      categories: [
        {
          categoryName: "A. Electrostatics",
          topics: [
            { code: "A.1", name: "Electric charge; conservation of charge; conductors and insulators; charging methods; Coulomb’s law; electric fields and field diagrams; electric potential and potential difference." },
          ],
        },
        {
          categoryName: "B. Current Electricity",
          topics: [
            { code: "B.1", name: "Current, voltage, and resistance; Ohm’s law; resistivity; series and parallel circuits; electrical power and energy; circuit diagrams and measurements." },
          ],
        },
        {
          categoryName: "C. Magnetism",
          topics: [
            { code: "C.1", name: "Magnetic poles and fields; field-line models; magnetic force on moving charges and current-carrying conductors; electromagnets and applications." },
          ],
        },
        {
          categoryName: "D. Electromagnetic Induction",
          topics: [
            { code: "D.1", name: "Changing magnetic flux; Faraday’s and Lenz’s laws at a suitable course level; generators; transformers; practical applications." },
          ],
        },
        {
          categoryName: "E. Rotational and Circular Dynamics",
          topics: [
            { code: "E.1", name: "Torque; angular displacement, velocity, and acceleration; rotational equilibrium; centripetal acceleration and force; applications in machines and motion." },
          ],
        },
        {
          categoryName: "F. Fluids and Properties of Matter",
          topics: [
            { code: "F.1", name: "Density; pressure; pressure in fluids; buoyancy; Archimedes’ principle; fluid flow concepts, where included in the local course." },
          ],
        },
        {
          categoryName: "G. Practical Work",
          topics: [
            { code: "G.1", name: "Circuit investigations; measuring resistance and current; magnetic-field demonstrations; experimental analysis and formal reporting." },
          ],
        },
        {
          categoryName: "H. Expected Learning Evidence",
          topics: [
            { code: "H.1", name: "Explain key concepts using correct terminology, diagrams, graphs, and mathematical representations appropriate to the course." },
            { code: "H.2", name: "Solve conceptual and quantitative problems and show units and reasoning clearly." },
            { code: "H.3", name: "Conduct safe investigations, collect and analyze data, and discuss uncertainty and limitations." },
            { code: "H.4", name: "Connect physics principles to everyday phenomena, technology, and engineering applications." },
          ],
        },
      ],
    },
    {
      levelNumber: "12",
      levelLabel: "Grade 12",
      levelSlug: "grade-12",
      shortCode: "12",
      description: "Class 12 — Thermodynamics, Modern Physics, and Applications",
      categories: [
        {
          categoryName: "A. Thermodynamics",
          topics: [
            { code: "A.1", name: "Internal energy; heat and work; first and second laws; heat engines; efficiency; entropy conceptually; energy resources and applications." },
          ],
        },
        {
          categoryName: "B. Electromagnetic Waves and Optics",
          topics: [
            { code: "B.1", name: "Electromagnetic spectrum; wave behavior; interference, diffraction, and polarization; optical instruments and applications." },
          ],
        },
        {
          categoryName: "C. Atomic Physics",
          topics: [
            { code: "C.1", name: "Development of atomic models; photons and quantized energy; energy levels; emission and absorption spectra; introductory quantum concepts." },
          ],
        },
        {
          categoryName: "D. Nuclear Physics",
          topics: [
            { code: "D.1", name: "Nuclear structure; isotopes; radioactivity; half-life; nuclear fission and fusion; applications, risks, and radiation safety." },
          ],
        },
        {
          categoryName: "E. Relativity and Contemporary Physics",
          topics: [
            { code: "E.1", name: "Reference frames and introductory relativity concepts; wave-particle duality; limits of classical physics; modern technologies, as appropriate to course level." },
          ],
        },
        {
          categoryName: "F. Applied Physics and Engineering",
          topics: [
            { code: "F.1", name: "Semiconductors and electronics; medical imaging; communication systems; renewable energy; materials science; aerospace and environmental applications." },
          ],
        },
        {
          categoryName: "G. Research and Capstone",
          topics: [
            { code: "G.1", name: "Independent experiment, research investigation, or engineering design; defining a question; reviewing sources; collecting and analyzing data; discussing uncertainty; presenting evidence-based conclusions." },
          ],
        },
        {
          categoryName: "H. Expected Learning Evidence",
          topics: [
            { code: "H.1", name: "Explain key concepts using correct terminology, diagrams, graphs, and mathematical representations appropriate to the course." },
            { code: "H.2", name: "Solve conceptual and quantitative problems and show units and reasoning clearly." },
            { code: "H.3", name: "Conduct safe investigations, collect and analyze data, and discuss uncertainty and limitations." },
            { code: "H.4", name: "Connect physics principles to everyday phenomena, technology, and engineering applications." },
          ],
        },
      ],
    },
  ],
};

export const allUSASubjectsCurriculum: SubjectCurriculumSeed[] = [
  usaBiologyData,
  usaChemistryData,
  usaGeneralScienceData,
  usaMathematicsData,
  usaPhysicsData,
];

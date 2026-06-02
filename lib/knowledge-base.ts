// lib/knowledge-base.ts
// 50+ curated knowledge documents across diverse fields
// This serves as the internal training corpus for the RAG system

export interface Document {
  id: string;
  title: string;
  field: string;
  content: string;
  keywords: string[];
}

export const KNOWLEDGE_BASE: Document[] = [
  // ── ARTIFICIAL INTELLIGENCE ──────────────────────────────────────
  {
    id: "ai_001",
    title: "Introduction to Machine Learning",
    field: "Artificial Intelligence",
    keywords: ["machine learning", "supervised", "unsupervised", "training", "model", "algorithm"],
    content: `Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing computer programs that can access data and use it to learn for themselves. The process begins with observations or data, such as examples, direct experience, or instruction, to look for patterns in data and make better decisions in the future.

Types of machine learning include supervised learning, where the algorithm is trained on labeled data; unsupervised learning, where the algorithm finds patterns in unlabeled data; and reinforcement learning, where an agent learns by interacting with an environment and receiving rewards or penalties.

Key algorithms include linear regression for continuous output prediction, logistic regression for binary classification, decision trees for hierarchical decision making, random forests for ensemble learning, support vector machines for classification and regression, and neural networks for complex pattern recognition.

Overfitting occurs when a model learns the training data too well and fails to generalize to new data. Techniques to prevent overfitting include regularization (L1/L2), dropout in neural networks, cross-validation, and using more training data. The bias-variance tradeoff is fundamental: high bias leads to underfitting, high variance leads to overfitting.

Evaluation metrics vary by task: accuracy, precision, recall, F1-score for classification; mean squared error (MSE), root mean squared error (RMSE), mean absolute error (MAE) for regression. Confusion matrices provide detailed classification performance breakdowns.`
  },
  {
    id: "ai_002",
    title: "Deep Learning and Neural Networks",
    field: "Artificial Intelligence",
    keywords: ["deep learning", "neural network", "CNN", "RNN", "transformer", "backpropagation", "gradient descent"],
    content: `Deep learning is a subset of machine learning based on artificial neural networks with multiple layers (deep architectures). These networks learn representations of data with multiple levels of abstraction.

Convolutional Neural Networks (CNNs) are specialized for processing grid-like data such as images. They use convolutional layers to detect spatial features, pooling layers to reduce dimensionality, and fully connected layers for classification. CNNs power image recognition, object detection, and facial recognition systems.

Recurrent Neural Networks (RNNs) process sequential data by maintaining hidden state across time steps. Long Short-Term Memory (LSTM) networks and Gated Recurrent Units (GRUs) solve the vanishing gradient problem in standard RNNs. They excel at language modeling, time series prediction, and speech recognition.

The Transformer architecture, introduced in "Attention Is All You Need" (2017), uses self-attention mechanisms to model relationships between all positions in a sequence simultaneously. Transformers are the foundation of modern large language models (LLMs) like GPT, BERT, and their successors.

Backpropagation computes gradients of the loss function with respect to each weight using the chain rule. Gradient descent optimization algorithms (SGD, Adam, RMSprop) update weights to minimize loss. Batch normalization, residual connections (ResNets), and attention mechanisms have dramatically improved training stability and model performance.`
  },
  {
    id: "ai_003",
    title: "Natural Language Processing",
    field: "Artificial Intelligence",
    keywords: ["NLP", "tokenization", "embeddings", "sentiment analysis", "named entity recognition", "language model"],
    content: `Natural Language Processing (NLP) is a branch of AI concerned with the interaction between computers and human language. Core tasks include tokenization (splitting text into tokens), part-of-speech tagging, named entity recognition (NER), sentiment analysis, machine translation, summarization, and question answering.

Word embeddings like Word2Vec and GloVe represent words as dense vectors where semantic similarity corresponds to vector proximity. The famous analogy "king - man + woman ≈ queen" demonstrates how these embeddings capture relational meaning.

BERT (Bidirectional Encoder Representations from Transformers) revolutionized NLP by pre-training on massive text corpora using masked language modeling and next sentence prediction. Fine-tuning BERT on downstream tasks achieves state-of-the-art results with relatively small task-specific datasets.

GPT models (Generative Pre-trained Transformer) use autoregressive language modeling—predicting the next token—to learn rich language representations. GPT-3 with 175 billion parameters demonstrated remarkable few-shot learning capabilities. GPT-4 and subsequent models show emergent reasoning abilities.

Retrieval-Augmented Generation (RAG) combines information retrieval with generative models. The system retrieves relevant documents from a knowledge base and conditions generation on both the query and retrieved context, dramatically reducing hallucinations and enabling knowledge-grounded responses.`
  },
  {
    id: "ai_004",
    title: "Reinforcement Learning",
    field: "Artificial Intelligence",
    keywords: ["reinforcement learning", "reward", "policy", "Q-learning", "agent", "environment", "exploration"],
    content: `Reinforcement Learning (RL) is an area of machine learning where an agent learns to make decisions by interacting with an environment to maximize cumulative reward. Unlike supervised learning, RL doesn't require labeled training data; instead the agent discovers optimal strategies through trial and error.

Key concepts: the agent observes the environment state, selects actions according to a policy, receives rewards, and transitions to new states. The goal is to find an optimal policy that maximizes expected cumulative discounted reward.

Q-learning is a model-free RL algorithm that learns the value of actions in states. Deep Q-Networks (DQN) combine Q-learning with deep neural networks and have achieved human-level performance on Atari games. Policy gradient methods like REINFORCE directly optimize the policy parameters using gradient ascent on expected reward.

AlphaGo and AlphaZero from DeepMind demonstrated superhuman performance in Go, chess, and shogi using Monte Carlo Tree Search combined with deep RL, without any human expert knowledge. Proximal Policy Optimization (PPO) is widely used for training language models via RLHF (Reinforcement Learning from Human Feedback).

Key challenges in RL include sparse rewards (infrequent feedback), sample inefficiency (requiring millions of interactions), credit assignment (determining which actions led to rewards), and the exploration-exploitation tradeoff. Multi-agent RL extends these challenges to scenarios with multiple interacting agents.`
  },
  // ── SCIENCE & PHYSICS ────────────────────────────────────────────
  {
    id: "sci_001",
    title: "Quantum Mechanics Fundamentals",
    field: "Physics",
    keywords: ["quantum mechanics", "wave function", "superposition", "entanglement", "uncertainty principle", "Schrödinger"],
    content: `Quantum mechanics is the branch of physics describing the behavior of matter and energy at atomic and subatomic scales. It departs radically from classical physics in several key ways.

The wave-particle duality principle states that every particle exhibits both wave and particle properties. The double-slit experiment demonstrates that electrons create interference patterns—a wave phenomenon—yet are detected as individual particles. The wavefunction ψ describes the quantum state of a system; |ψ|² gives the probability density of finding the particle at a location.

Heisenberg's Uncertainty Principle states that the position and momentum of a particle cannot both be known with arbitrary precision simultaneously: Δx·Δp ≥ ℏ/2. This is not a measurement limitation but a fundamental property of quantum systems. Similarly, energy and time obey ΔE·Δt ≥ ℏ/2.

Quantum superposition allows a quantum system to exist in multiple states simultaneously until measured. Schrödinger's cat is a thought experiment illustrating this: a cat in a box is simultaneously alive and dead until observed. Quantum entanglement links particles so that measuring one instantly affects the other regardless of distance—Einstein called this "spooky action at a distance."

Quantum computing exploits superposition and entanglement to perform calculations. Qubits can be 0, 1, or both simultaneously. Quantum algorithms like Shor's algorithm (factoring) and Grover's algorithm (search) offer exponential and quadratic speedups over classical counterparts respectively.`
  },
  {
    id: "sci_002",
    title: "General Relativity and Cosmology",
    field: "Physics",
    keywords: ["general relativity", "spacetime", "gravity", "black holes", "Einstein", "cosmology", "universe"],
    content: `General Relativity (GR), published by Einstein in 1915, describes gravity not as a force but as the curvature of spacetime caused by mass and energy. The field equations Gμν = 8πG/c⁴ Tμν relate spacetime geometry to matter-energy distribution.

Key predictions confirmed by observation: gravitational time dilation (clocks run slower in stronger gravitational fields), gravitational lensing (light bends around massive objects), precession of Mercury's orbit, and gravitational waves—ripples in spacetime caused by accelerating masses—detected by LIGO in 2015.

Black holes form when sufficient mass concentrates in a small enough region that escape velocity exceeds the speed of light. The event horizon marks the point of no return. The singularity at the center, where density becomes infinite, represents a breakdown of GR. Hawking radiation—quantum mechanical emission from black holes—suggests they slowly evaporate.

The Big Bang Theory describes the universe's origin ~13.8 billion years ago from an extremely hot, dense state. Evidence includes cosmic microwave background radiation (CMB), the large-scale structure of galaxies, and the abundance of light elements (hydrogen, helium, lithium).

The universe is composed of ~5% ordinary matter, ~27% dark matter (detected only through gravitational effects), and ~68% dark energy (driving accelerating expansion). The cosmological constant Λ represents dark energy in Einstein's equations. Understanding dark matter and dark energy remains one of physics' greatest challenges.`
  },
  {
    id: "sci_003",
    title: "DNA, Genetics, and Molecular Biology",
    field: "Biology",
    keywords: ["DNA", "genetics", "gene", "mutation", "CRISPR", "protein", "RNA", "genome", "chromosome"],
    content: `DNA (deoxyribonucleic acid) is the molecule that carries genetic information in all living organisms. It consists of two complementary strands wound in a double helix, with nucleotide bases adenine (A) pairing with thymine (T), and guanine (G) pairing with cytosine (C).

The central dogma of molecular biology describes information flow: DNA → RNA → Protein. Transcription copies DNA sequences into messenger RNA (mRNA). Translation reads mRNA codons (three-nucleotide sequences) to assemble amino acid chains that fold into functional proteins.

Genes are segments of DNA encoding specific proteins or functional RNA molecules. The human genome contains ~3 billion base pairs and approximately 20,000 protein-coding genes. The Human Genome Project, completed in 2003, mapped the entire human genome.

Mutations are changes in DNA sequence. Point mutations (single base changes) can be silent (no protein change), missense (different amino acid), or nonsense (premature stop codon). Chromosomal mutations include deletions, duplications, inversions, and translocations. Many cancers arise from somatic mutations in oncogenes or tumor suppressor genes.

CRISPR-Cas9 is a revolutionary gene editing technology adapted from bacterial immune systems. Guide RNA directs the Cas9 protein to specific genomic locations where it makes precise cuts, allowing deletions, insertions, or corrections. CRISPR has applications in disease treatment, crop improvement, and basic research.`
  },
  {
    id: "sci_004",
    title: "Climate Change and Environmental Science",
    field: "Environmental Science",
    keywords: ["climate change", "greenhouse gas", "carbon dioxide", "global warming", "renewable energy", "carbon footprint"],
    content: `Climate change refers to long-term shifts in global temperatures and weather patterns. While natural factors have always influenced climate, since the Industrial Revolution human activities—particularly fossil fuel combustion—are the dominant driver.

The greenhouse effect: solar radiation warms Earth's surface, which emits infrared radiation. Greenhouse gases (CO₂, CH₄, N₂O, water vapor) absorb this radiation and re-emit it, warming the atmosphere. Atmospheric CO₂ has risen from ~280 ppm pre-industrial to over 420 ppm today, the highest level in at least 800,000 years.

Consequences include rising global average temperatures (1.1°C above pre-industrial levels), accelerating sea level rise (from thermal expansion and ice melt), more frequent and intense extreme weather events, ocean acidification, biodiversity loss, and disruption of agricultural systems.

The Paris Agreement (2015) aims to limit warming to 1.5-2°C above pre-industrial levels. This requires reaching net-zero CO₂ emissions by ~2050. Mitigation strategies include transitioning to renewable energy (solar, wind, hydroelectric), improving energy efficiency, electrifying transport, protecting forests, and developing carbon capture technology.

Renewable energy has achieved dramatic cost reductions: solar PV costs fell ~90% between 2010-2020. Wind and solar now represent the cheapest sources of new electricity generation in most of the world, driving an accelerating energy transition.`
  },
  // ── MEDICINE & HEALTH ────────────────────────────────────────────
  {
    id: "med_001",
    title: "The Human Immune System",
    field: "Medicine",
    keywords: ["immune system", "antibody", "vaccine", "T cell", "B cell", "infection", "inflammation", "autoimmune"],
    content: `The immune system is the body's defense network against pathogens, cancerous cells, and foreign substances. It comprises two main branches: innate immunity (rapid, non-specific) and adaptive immunity (slower, highly specific).

Innate immunity provides the first line of defense. Physical barriers (skin, mucous membranes), phagocytes (neutrophils, macrophages), and natural killer cells act within hours of infection. Pattern recognition receptors identify pathogen-associated molecular patterns (PAMPs) common to many microbes, triggering inflammation and cytokine release.

Adaptive immunity develops over days but generates immunological memory. B lymphocytes (B cells) produce antibodies—proteins that bind specifically to antigens (foreign molecules) and neutralize pathogens or mark them for destruction. T lymphocytes include cytotoxic T cells (kill infected cells) and helper T cells (coordinate immune responses).

Vaccines train the immune system by exposing it to harmless antigens or weakened pathogens, generating memory cells without causing disease. mRNA vaccines (like Pfizer/BioNTech and Moderna COVID-19 vaccines) instruct cells to produce viral proteins, which then trigger immune responses. They cannot alter DNA as mRNA doesn't enter the nucleus.

Autoimmune diseases occur when the immune system attacks the body's own tissues. Examples: rheumatoid arthritis (joints), multiple sclerosis (nervous system), Type 1 diabetes (pancreas), lupus (multiple organs). Treatment typically involves immunosuppressive drugs. Allergies represent inappropriate immune responses to harmless substances.`
  },
  {
    id: "med_002",
    title: "Cancer Biology and Treatment",
    field: "Medicine",
    keywords: ["cancer", "tumor", "chemotherapy", "immunotherapy", "oncology", "metastasis", "carcinogen"],
    content: `Cancer is a disease characterized by uncontrolled cell division and the ability to invade other tissues. It arises from mutations in genes controlling cell growth (oncogenes) and cell death (tumor suppressor genes). Mutations accumulate over time, driven by carcinogens, radiation, viral infections, or random DNA replication errors.

The hallmarks of cancer include sustained proliferative signaling, evasion of growth suppressors, resistance to cell death (apoptosis), replicative immortality, angiogenesis (new blood vessel formation), invasion and metastasis, reprogrammed metabolism, and immune evasion.

Traditional treatments: Surgery removes solid tumors; radiation therapy uses high-energy radiation to damage cancer cell DNA; chemotherapy uses cytotoxic drugs that kill rapidly dividing cells (but also affects normal rapidly dividing cells, causing side effects like hair loss and nausea).

Targeted therapy uses drugs designed to interfere with specific molecular targets that drive cancer growth. Examples: imatinib (Gleevec) targeting BCR-ABL fusion protein in CML; trastuzumab (Herceptin) targeting HER2 in breast cancer; EGFR inhibitors in lung cancer.

Immunotherapy harnesses the immune system to fight cancer. Checkpoint inhibitors (anti-PD-1/PD-L1, anti-CTLA-4) block proteins that prevent T cells from attacking cancer cells. CAR-T cell therapy engineers patients' own T cells to recognize and kill cancer cells. These approaches have achieved remarkable results in previously untreatable cancers.`
  },
  {
    id: "med_003",
    title: "Mental Health and Neuroscience",
    field: "Medicine",
    keywords: ["mental health", "depression", "anxiety", "neurotransmitter", "brain", "therapy", "psychiatric", "dopamine", "serotonin"],
    content: `Mental health encompasses emotional, psychological, and social well-being. Mental disorders affect millions globally: depression affects ~280 million people worldwide, anxiety disorders affect ~284 million, and schizophrenia affects ~24 million.

The brain's ~86 billion neurons communicate via synapses using neurotransmitters. Serotonin regulates mood, sleep, and appetite—low serotonin is associated with depression. Dopamine mediates reward, motivation, and motor control—dysregulation is linked to addiction, schizophrenia, and Parkinson's disease. GABA is the primary inhibitory neurotransmitter—reduced GABA function contributes to anxiety.

Depression is characterized by persistent low mood, anhedonia, fatigue, cognitive difficulties, and suicidal ideation. The monoamine hypothesis suggests it results from deficient serotonin, norepinephrine, or dopamine. SSRIs (selective serotonin reuptake inhibitors) like fluoxetine are first-line treatments. Cognitive-behavioral therapy (CBT) is equally effective for mild-moderate depression.

Neuroplasticity—the brain's ability to reorganize by forming new neural connections—provides the biological basis for therapy, learning, and recovery. Stress and trauma can damage the hippocampus (memory), while antidepressants and therapy can promote neurogenesis and synaptic plasticity.

Stigma remains a major barrier to mental health treatment. Only ~50% of people with mental disorders receive treatment in high-income countries; in low-income countries, the gap is even larger. Telepsychiatry and digital mental health tools are expanding access to care.`
  },
  // ── TECHNOLOGY ───────────────────────────────────────────────────
  {
    id: "tech_001",
    title: "Blockchain and Cryptocurrency",
    field: "Technology",
    keywords: ["blockchain", "bitcoin", "cryptocurrency", "smart contract", "ethereum", "decentralization", "consensus", "DeFi"],
    content: `Blockchain is a distributed ledger technology where data is stored in blocks linked cryptographically in a chain. Each block contains a cryptographic hash of the previous block, a timestamp, and transaction data. The distributed nature means no single entity controls the ledger, providing transparency and resistance to tampering.

Bitcoin, created by the pseudonymous Satoshi Nakamoto in 2008, was the first cryptocurrency. It uses proof-of-work (PoW) consensus, where miners compete to solve computational puzzles to add blocks and earn Bitcoin rewards. The Bitcoin network processes ~7 transactions per second with ~10 minute block times.

Ethereum, launched in 2015, introduced smart contracts—self-executing code stored on the blockchain. Smart contracts enable decentralized applications (dApps), decentralized finance (DeFi) protocols, and non-fungible tokens (NFTs). Ethereum transitioned from PoW to proof-of-stake (PoS) consensus in "The Merge" (2022), reducing energy consumption by ~99.95%.

DeFi replicates financial services (lending, trading, derivatives) without intermediaries using smart contracts. Protocols like Uniswap (decentralized exchange), Aave (lending), and Compound have collectively held tens of billions in value. However, smart contract vulnerabilities have led to hundreds of millions in losses from hacks.

Scalability remains a challenge: Bitcoin and Ethereum process far fewer transactions than Visa (24,000 TPS). Layer 2 solutions (Lightning Network for Bitcoin, Optimistic Rollups and ZK-Rollups for Ethereum) process transactions off-chain and settle on the main chain, dramatically increasing throughput.`
  },
  {
    id: "tech_002",
    title: "Cloud Computing and DevOps",
    field: "Technology",
    keywords: ["cloud computing", "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "microservices", "CI/CD", "DevOps"],
    content: `Cloud computing delivers computing services—servers, storage, databases, networking, software, analytics, and intelligence—over the internet. Service models include Infrastructure as a Service (IaaS), Platform as a Service (PaaS), and Software as a Service (SaaS). Major providers: Amazon Web Services (AWS), Microsoft Azure, and Google Cloud Platform (GCP).

Key cloud advantages: elasticity (scale resources up/down), pay-as-you-go pricing, global deployment, managed services reducing operational overhead, and high availability. Disadvantages include vendor lock-in, latency, compliance/data residency requirements, and unpredictable costs at scale.

Docker containers package applications with their dependencies into isolated, portable units. Unlike virtual machines, containers share the host OS kernel, making them lightweight and fast. A Dockerfile defines the container image; Docker Compose orchestrates multi-container applications.

Kubernetes (K8s) is the dominant container orchestration platform. It automates deployment, scaling, and management of containerized applications. Core concepts: Pods (groups of containers), Services (stable network endpoints), Deployments (desired state management), and ConfigMaps/Secrets (configuration management).

DevOps culture emphasizes collaboration between development and operations teams. CI/CD (Continuous Integration/Continuous Deployment) pipelines automate code testing, building, and deployment. Tools: GitHub Actions, Jenkins, GitLab CI, CircleCI. Infrastructure as Code (IaC) tools like Terraform and Ansible enable reproducible, version-controlled infrastructure.`
  },
  {
    id: "tech_003",
    title: "Cybersecurity Fundamentals",
    field: "Technology",
    keywords: ["cybersecurity", "encryption", "firewall", "malware", "phishing", "zero trust", "HTTPS", "penetration testing"],
    content: `Cybersecurity protects computer systems, networks, and data from digital attacks, unauthorized access, and damage. The CIA triad—Confidentiality, Integrity, Availability—defines core security objectives.

Common attack vectors: phishing (deceptive emails/websites stealing credentials), malware (viruses, ransomware, spyware), SQL injection (inserting malicious code into database queries), cross-site scripting (XSS), man-in-the-middle attacks, and denial-of-service (DoS/DDoS) attacks that overwhelm systems.

Encryption transforms readable data into ciphertext. Symmetric encryption (AES) uses the same key for encryption/decryption—fast but requires secure key exchange. Asymmetric encryption (RSA, ECC) uses public/private key pairs—the public key encrypts, private key decrypts. HTTPS uses TLS (Transport Layer Security) combining both: asymmetric for key exchange, symmetric for data transfer.

Zero Trust security assumes no user or system is inherently trustworthy, even inside the network perimeter. Principles: verify explicitly (always authenticate/authorize), use least privilege access (minimum necessary permissions), and assume breach (minimize blast radius, segment access). Zero Trust is increasingly essential with remote work and cloud adoption.

Defense in depth layers multiple security controls: network firewalls, endpoint detection and response (EDR), security information and event management (SIEM), multi-factor authentication (MFA), patch management, and security awareness training. Regular penetration testing and vulnerability assessments identify weaknesses before attackers do.`
  },
  {
    id: "tech_004",
    title: "Web Development and APIs",
    field: "Technology",
    keywords: ["web development", "HTML", "CSS", "JavaScript", "REST API", "GraphQL", "React", "Node.js", "database"],
    content: `Web development creates websites and web applications. The three core front-end technologies: HTML (structure), CSS (presentation), and JavaScript (behavior). Modern web development uses frameworks like React, Vue, and Angular for component-based UI development, and Next.js or Nuxt.js for full-stack capabilities.

REST (Representational State Transfer) is an architectural style for APIs using standard HTTP methods: GET (retrieve), POST (create), PUT/PATCH (update), DELETE (remove). Resources are identified by URLs. REST APIs return JSON or XML. GraphQL is an alternative where clients specify exactly what data they need, reducing over/under-fetching.

Node.js enables JavaScript on the server side using V8 engine. Its non-blocking, event-driven I/O model excels at handling concurrent connections. The npm ecosystem provides millions of packages. Express.js is the most popular minimalist web framework for Node.js; NestJS provides a more structured, Angular-inspired architecture.

Databases: Relational databases (PostgreSQL, MySQL) store structured data in tables with SQL. NoSQL databases (MongoDB, Redis, Cassandra) offer flexibility for unstructured data, high scalability, or specific use cases. ORMs (Object-Relational Mappers) like Prisma and Sequelize abstract database queries.

Performance optimization techniques: CDN for static assets, lazy loading, code splitting, caching strategies (browser cache, Redis), image optimization, and minimizing render-blocking resources. Core Web Vitals (LCP, FID, CLS) are Google's metrics for user experience quality.`
  },
  // ── HISTORY ──────────────────────────────────────────────────────
  {
    id: "hist_001",
    title: "World War II: Causes, Events, and Consequences",
    field: "History",
    keywords: ["World War II", "Hitler", "Holocaust", "D-Day", "atomic bomb", "Nazi", "Allied powers"],
    content: `World War II (1939-1945) was the deadliest conflict in human history, killing an estimated 70-85 million people. It arose from the unresolved tensions of WWI, the global Great Depression, the rise of fascism in Germany and Italy, and Japanese expansionism.

Adolf Hitler's Nazi Party rose to power in Germany in 1933, exploiting economic crisis and national humiliation from the Treaty of Versailles. Nazi ideology combined extreme nationalism, racial antisemitism, and expansionist ambitions. After annexing Austria and Czechoslovakia, Germany invaded Poland on September 1, 1939, triggering declarations of war from Britain and France.

The Holocaust: Nazi Germany systematically murdered six million Jews and millions of others (Roma, disabled people, LGBTQ individuals, political prisoners) in a state-sponsored genocide. The industrial-scale killing used concentration camps, death camps (Auschwitz-Birkenau), and mobile killing squads (Einsatzgruppen).

Key turning points: Germany's failed invasion of the Soviet Union (Operation Barbarossa, 1941), Japan's attack on Pearl Harbor bringing the US into the war (December 7, 1941), the Allied landings in Normandy (D-Day, June 6, 1944), and the Pacific island-hopping campaign.

The war ended in Europe with Germany's surrender on May 8, 1945 (V-E Day). In the Pacific, the US dropped atomic bombs on Hiroshima (August 6) and Nagasaki (August 9), leading to Japan's surrender on August 15, 1945 (V-J Day). The war's aftermath created the United Nations, the Cold War, decolonization movements, and set the stage for the modern world.`
  },
  {
    id: "hist_002",
    title: "The Industrial Revolution",
    field: "History",
    keywords: ["industrial revolution", "steam engine", "factory", "capitalism", "urbanization", "textile", "coal"],
    content: `The Industrial Revolution (roughly 1760-1840) transformed human society from agrarian economies to manufacturing-based ones, beginning in Britain and spreading worldwide. It fundamentally changed how goods were produced, how people lived, and the relationship between humanity and nature.

Key technological innovations: James Watt's improved steam engine (1769) powered factories, locomotives, and ships. The spinning jenny (1764) and power loom mechanized textile production. Abraham Darby's coke-smelting process (1709) enabled large-scale iron production. These innovations created positive feedback loops of technological development.

The factory system replaced cottage industries, bringing workers into centralized facilities with machinery. This enabled mass production but also created harsh working conditions: 14-16 hour days, child labor, dangerous machinery, and poverty wages. The industrial working class (proletariat) emerged as a distinct social group.

Urbanization accelerated as workers moved to factory towns. Manchester grew from 25,000 in 1772 to 300,000 by 1850. Cities were overcrowded, polluted, and lacking sanitation, creating public health crises. Cholera epidemics were common. These conditions eventually drove public health reform and labor movements.

The Industrial Revolution had profound global consequences: Britain's industrial advantage enabled imperial expansion; raw materials flowed from colonies to factories; finished goods flowed back. Global trade networks intensified. Social consequences included the rise of the middle class, labor organizing, and eventually socialist political movements responding to industrial capitalism's inequalities.`
  },
  {
    id: "hist_003",
    title: "The Space Race and Apollo Program",
    field: "History",
    keywords: ["space race", "Apollo", "moon landing", "NASA", "Soviet Union", "Sputnik", "Neil Armstrong", "Cold War"],
    content: `The Space Race was a 20th-century competition between the United States and Soviet Union to achieve supremacy in spaceflight. It emerged from Cold War geopolitical rivalry and technological competition following World War II.

The Soviets achieved multiple firsts: first satellite (Sputnik, October 4, 1957), first human in space (Yuri Gagarin, April 12, 1961), first spacewalk (Alexei Leonov, 1965), first woman in space (Valentina Tereshkova, 1963). Sputnik's launch shocked America, spurring massive investment in science education and space technology.

President Kennedy's 1961 declaration—"We choose to go to the Moon in this decade"—galvanized the Apollo program. NASA's massive effort employed 400,000 people and 20,000 companies. The Saturn V rocket, still the most powerful ever built, generated 7.6 million pounds of thrust.

Apollo 11 landed on the Moon on July 20, 1969. Neil Armstrong's first step—"That's one small step for man, one giant leap for mankind"—was watched by an estimated 600 million people. Twelve astronauts walked on the Moon across six successful landings (Apollo 12, 14, 15, 16, 17). Apollo 13 famously survived an onboard explosion and returned safely.

The Apollo program's legacy: it demonstrated human capability for extraordinary technological achievement under political pressure, produced foundational scientific knowledge about the Moon, drove technological advances in computing and materials science, and remains an enduring symbol of human aspiration. The microchip and many consumer technologies trace roots to NASA's miniaturization requirements.`
  },
  // ── ECONOMICS & FINANCE ──────────────────────────────────────────
  {
    id: "econ_001",
    title: "Macroeconomics: GDP, Inflation, and Monetary Policy",
    field: "Economics",
    keywords: ["GDP", "inflation", "monetary policy", "interest rate", "Federal Reserve", "recession", "unemployment", "central bank"],
    content: `Macroeconomics studies economy-wide phenomena including total output, unemployment, inflation, and growth. Gross Domestic Product (GDP) measures the monetary value of all final goods and services produced in a country over a period. Real GDP adjusts for inflation; GDP per capita divides by population for living standard comparisons.

Inflation is the rate at which the general price level rises, eroding purchasing power. Central banks (the Federal Reserve in the US, the ECB in Europe) target ~2% annual inflation as a balance between stimulating growth and maintaining price stability. The Consumer Price Index (CPI) and Personal Consumption Expenditures (PCE) measure inflation.

Monetary policy controls the money supply and interest rates. Central banks raise interest rates to slow inflation (making borrowing expensive, reducing spending and investment) and lower rates to stimulate growth during recessions. Quantitative Easing (QE) involves central banks purchasing securities to inject money into the economy when conventional rate policy is constrained by the zero lower bound.

The Phillips Curve describes a historical inverse relationship between inflation and unemployment: low unemployment tends to push wages and prices up. However, 1970s stagflation (high inflation AND high unemployment) challenged this model, and the curve appears much flatter in recent decades.

Business cycles of expansion and recession are normal features of market economies. The Great Financial Crisis (2008-09) caused the worst recession since the Great Depression, requiring unprecedented government intervention including bank bailouts (TARP) and massive fiscal stimulus. COVID-19 caused the sharpest but briefest recession in modern history in 2020.`
  },
  {
    id: "econ_002",
    title: "Behavioral Economics",
    field: "Economics",
    keywords: ["behavioral economics", "cognitive bias", "prospect theory", "nudge", "irrationality", "heuristics", "Kahneman"],
    content: `Behavioral economics integrates psychology with economics to understand how people actually make decisions, rather than assuming perfectly rational actors. The field was pioneered by Daniel Kahneman and Amos Tversky, and Kahneman received the Nobel Prize in Economics in 2002.

Prospect Theory (Kahneman & Tversky, 1979) describes how people evaluate outcomes relative to a reference point. People are loss-averse: losses feel roughly twice as painful as equivalent gains feel pleasurable. This explains why people hold losing stocks too long and sell winning ones too early (the disposition effect).

Cognitive biases are systematic errors in thinking: anchoring (over-relying on the first piece of information encountered), availability heuristic (judging probability by how easily examples come to mind), confirmation bias (favoring information that confirms existing beliefs), and the sunk cost fallacy (continuing investments because of past costs rather than future returns).

System 1 vs System 2 thinking (Kahneman's "Thinking, Fast and Slow"): System 1 is fast, automatic, intuitive, and prone to biases; System 2 is slow, deliberate, and rational but requires cognitive effort. Most everyday decisions use System 1; System 2 engages for complex problems.

Nudge theory (Thaler & Sunstein) uses insights about irrational behavior to design "choice architectures" that guide people toward better decisions without restricting freedom. Examples: automatic enrollment in retirement plans dramatically increases savings rates (status quo bias); placing healthy foods at eye level increases their selection; showing social norms about energy use reduces consumption.`
  },
  {
    id: "econ_003",
    title: "International Trade and Globalization",
    field: "Economics",
    keywords: ["international trade", "comparative advantage", "globalization", "tariff", "WTO", "supply chain", "trade deficit"],
    content: `International trade enables countries to specialize in goods where they have comparative advantage and trade for others, increasing total global production and consumption. David Ricardo's principle of comparative advantage shows that trade is beneficial even if one country is more productive at everything, as long as relative costs differ.

Globalization has dramatically expanded since WWII through trade liberalization, reduced transport costs, and digital communication. The World Trade Organization (WTO) governs international trade rules. Regional agreements like NAFTA/USMCA, EU Single Market, and RCEP facilitate trade among members through tariff reduction and harmonized regulations.

Global supply chains have become deeply integrated: components for a single product may cross dozens of borders. This creates efficiency and specialization gains but also fragility, as the COVID-19 pandemic demonstrated—semiconductor shortages disrupted auto manufacturing globally, highlighting dependencies.

Trade policy tensions: The US-China trade war (2018-present) involved escalating tariffs and restrictions. Protectionist arguments include protecting domestic industries and jobs, national security considerations for critical sectors, and addressing unfair trade practices. Free trade advocates counter that restrictions raise consumer prices and reduce overall efficiency.

The distributional effects of trade are uneven: trade creates winners and losers within countries, even if the aggregate effect is positive. Manufacturing workers in developed countries who compete with lower-wage imports can face job losses. Addressing these distributional consequences through education, retraining, and social support is crucial for maintaining political support for open trade.`
  },
  // ── PHILOSOPHY ───────────────────────────────────────────────────
  {
    id: "phil_001",
    title: "Ethics: Moral Philosophy",
    field: "Philosophy",
    keywords: ["ethics", "morality", "utilitarianism", "deontology", "virtue ethics", "moral philosophy", "Kant", "Bentham"],
    content: `Ethics is the branch of philosophy concerned with questions of right and wrong, good and bad, and how we ought to live. Major ethical frameworks offer systematic approaches to moral reasoning.

Consequentialism judges actions by their outcomes. Utilitarianism (Bentham, Mill) holds that the right action maximizes overall well-being or utility—"the greatest good for the greatest number." Act utilitarianism evaluates each action individually; rule utilitarianism follows rules that generally maximize utility. Critics argue it can justify harming minorities for majority benefit and fails to respect individual rights.

Deontological ethics (Kant) holds that some actions are intrinsically right or wrong regardless of consequences. The Categorical Imperative provides universal moral laws: "Act only according to that maxim by which you can at the same time will that it should become a universal law." Kant emphasizes treating persons as ends in themselves, never merely as means. Critics argue it can be rigid and unable to resolve conflicts between duties.

Virtue Ethics (Aristotle) focuses on character rather than rules or outcomes. The goal is eudaimonia (human flourishing), achieved by developing virtues (courage, justice, wisdom, temperance). The virtuous person acts rightly because they have the right character, not merely because a rule says so. Critics note it doesn't provide clear action guidance.

Contemporary issues: bioethics addresses moral questions in medicine (euthanasia, resource allocation, genetic engineering); AI ethics concerns algorithmic bias, privacy, autonomous weapons, and existential risk; environmental ethics examines humanity's moral obligations to nature and future generations. Moral relativism vs. universalism debates whether moral truths are culture-specific or universal.`
  },
  {
    id: "phil_002",
    title: "Epistemology and the Philosophy of Mind",
    field: "Philosophy",
    keywords: ["epistemology", "knowledge", "consciousness", "Descartes", "skepticism", "mind-body", "free will", "empiricism"],
    content: `Epistemology is the philosophical study of knowledge—what it is, how we acquire it, and its limits. Core questions: What is knowledge? What are its sources? What are the limits of human knowledge?

Descartes' method of radical doubt: to find certain knowledge, doubt everything that can be doubted. Sense perception can deceive; dreams are indistinguishable from waking life; an evil demon might make us believe falsehoods. The one thing that cannot be doubted is the act of doubting itself: "Cogito ergo sum" (I think, therefore I am).

Rationalism (Descartes, Leibniz, Spinoza) holds that reason is the primary source of knowledge. Some knowledge is innate or a priori—known independently of experience. Empiricism (Locke, Hume, Berkeley) holds that all knowledge derives from sensory experience; the mind is a "blank slate" (tabula rasa) at birth. Kant synthesized these: experience provides the content of knowledge, but the mind supplies a priori structures (space, time, causality) that organize experience.

The Hard Problem of Consciousness (Chalmers): Even if we fully explain the neural correlates of conscious experience, we have not explained why physical processes give rise to subjective experience—the "what it is like" of seeing red or feeling pain. Physicalists argue consciousness is identical to or reducible to brain states; dualists argue mind and body are distinct substances.

Free will debate: Determinism holds all events are caused by prior events (including brain states); if so, our choices are determined. Compatibilism argues free will is compatible with determinism if choices flow from our own desires and deliberation. Hard incompatibilism denies meaningful free will. Neuroscience suggests unconscious brain activity precedes conscious awareness of decisions, challenging intuitions about agency.`
  },
  // ── MATHEMATICS ──────────────────────────────────────────────────
  {
    id: "math_001",
    title: "Calculus and Mathematical Analysis",
    field: "Mathematics",
    keywords: ["calculus", "derivative", "integral", "limit", "differential equations", "Taylor series", "optimization"],
    content: `Calculus, developed independently by Newton and Leibniz in the 17th century, studies continuous change. It has two main branches: differential calculus (rates of change) and integral calculus (accumulation), unified by the Fundamental Theorem of Calculus.

Limits formalize the concept of approaching a value. The derivative f'(x) = lim[h→0] (f(x+h)-f(x))/h represents the instantaneous rate of change—the slope of the tangent line to f at x. Differentiation rules: power rule d/dx(xⁿ) = nxⁿ⁻¹, product rule, quotient rule, chain rule for composite functions.

The integral ∫f(x)dx represents the area under the curve f(x). The Fundamental Theorem: differentiation and integration are inverse operations. Definite integrals compute exact areas; indefinite integrals (antiderivatives) are families of functions differing by a constant. Techniques: substitution, integration by parts, partial fractions.

Ordinary Differential Equations (ODEs) relate functions to their derivatives. They model countless physical phenomena: Newton's laws, circuit dynamics, population growth (logistic equation), heat diffusion, chemical reactions. Partial Differential Equations (PDEs) involve partial derivatives—the wave equation, heat equation, and Schrödinger equation are foundational.

Applications of calculus pervade science and engineering: optimization (finding maxima/minima), arc lengths, volumes of revolution, center of mass, moments of inertia, gradient descent in machine learning (computing partial derivatives of loss functions), and economic marginal analysis (marginal cost = derivative of total cost).`
  },
  {
    id: "math_002",
    title: "Statistics and Probability Theory",
    field: "Mathematics",
    keywords: ["statistics", "probability", "hypothesis testing", "p-value", "normal distribution", "Bayes theorem", "regression", "confidence interval"],
    content: `Probability theory provides the mathematical foundation for reasoning under uncertainty. Sample space, events, and probability measures formalize random experiments. Axioms (Kolmogorov): probabilities are non-negative, the probability of the entire sample space is 1, and probabilities of mutually exclusive events add.

Key distributions: Normal (Gaussian) distribution with bell-curve shape, characterized by mean μ and standard deviation σ—arises naturally from sums of independent random variables (Central Limit Theorem). Binomial distribution models number of successes in fixed trials. Poisson distribution models rare events. Exponential distribution models time between events.

Bayes' Theorem: P(A|B) = P(B|A)·P(A)/P(B). It relates the probability of A given B to the probability of B given A. It provides a principled way to update beliefs given new evidence. Bayesian statistics treats parameters as random variables with prior distributions that are updated to posterior distributions given data.

Frequentist hypothesis testing: formulate null hypothesis H₀, compute test statistic, calculate p-value (probability of observing results at least as extreme as actual data if H₀ is true). Reject H₀ if p < significance level (typically 0.05). Confidence intervals provide a range likely to contain the true parameter. Criticisms: p-values are widely misinterpreted; statistical significance ≠ practical significance.

Regression analysis models relationships between variables. Simple linear regression: Y = β₀ + β₁X + ε. Multiple regression adds predictors. Logistic regression models binary outcomes. Assumptions: linearity, independence, homoscedasticity, normality of residuals. Model selection uses AIC, BIC, cross-validation to balance fit and complexity.`
  },
  // ── LITERATURE & ARTS ────────────────────────────────────────────
  {
    id: "lit_001",
    title: "Shakespeare and Elizabethan Literature",
    field: "Literature",
    keywords: ["Shakespeare", "tragedy", "comedy", "sonnet", "Hamlet", "Macbeth", "Othello", "Elizabethan", "iambic pentameter"],
    content: `William Shakespeare (1564-1616) is widely regarded as the greatest writer in the English language. He wrote 37 plays (comedies, tragedies, histories), 154 sonnets, and several longer poems. His works have been translated into every major language and are performed more than any other playwright.

Shakespeare's tragedies explore the fatal flaws of great individuals brought to ruin. Hamlet examines revenge, mortality, and paralysis through action—"To be or not to be" is literature's most famous soliloquy. Macbeth studies ambition and its corrupting effect. King Lear depicts aging, authority, and betrayal. Othello explores jealousy and manipulation.

His comedies feature mistaken identity, disguise, romantic complications resolved happily: A Midsummer Night's Dream (love and magic), Much Ado About Nothing (wit and courtship), The Tempest (power, colonialism, forgiveness). Histories dramatize English royal succession from Richard II to Henry VIII.

The Sonnets consist of 14 lines in iambic pentameter (unstressed-stressed syllable pairs, five per line), typically with a volta (turn) and couplet. They explore themes of beauty, time, love, and immortality. Sonnet 18 ("Shall I compare thee to a summer's day?") is among the most famous poems in English.

Elizabethan theater: plays were performed in open-air theatres (the Globe, rebuilt in London). All female roles were played by boy actors. The stage had minimal scenery; language created setting. Shakespeare's plays were popular entertainment drawing all social classes. His influence on English language and literature is immeasurable—he coined thousands of words and phrases still in common use.`
  },
  {
    id: "lit_002",
    title: "Modern Literature and Postmodernism",
    field: "Literature",
    keywords: ["modernism", "postmodernism", "stream of consciousness", "Woolf", "Joyce", "Kafka", "existentialism", "magical realism"],
    content: `Modernism (roughly 1890s-1940s) emerged as a radical break from Victorian literary conventions, reflecting disillusionment after WWI, urbanization, and new theories from Freud, Einstein, and Darwin. Modernist literature experiments with form: stream of consciousness, fragmented narrative, multiple perspectives.

James Joyce's Ulysses (1922) follows Leopold Bloom through a single day in Dublin using stream of consciousness, parody, and multiple narrative styles. Mrs. Dalloway (Virginia Woolf, 1925) captures interior psychological experience through fluid time and consciousness. T.S. Eliot's "The Waste Land" (1922) uses fragmentation and allusion to depict postwar spiritual desolation.

Franz Kafka's surrealist works (The Metamorphosis, The Trial, The Castle) depict individuals trapped in absurd, bureaucratic, or incomprehensible systems. "Kafkaesque" describes nightmarish, dehumanizing systems. His work anticipates existentialism and postmodernism.

Magical Realism, primarily a Latin American movement, blends realistic settings with magical or fantastical elements treated as mundane. Gabriel García Márquez's One Hundred Years of Solitude (1967) follows the Buendía family through generations in the mythical Macondo. It comments on Colombian history, colonialism, and cyclical time.

Postmodernism (post-1945) rejects grand narratives, embraces irony, intertextuality, and self-referentiality. Key features: metafiction (fiction about fiction), pastiche, unreliable narrators, blurring high/low culture. Thomas Pynchon, Don DeLillo, David Foster Wallace, and Salman Rushdie are major postmodern novelists. Postmodern theory (Derrida, Foucault) questions fixed meaning, binary oppositions, and the relationship between power and knowledge.`
  },
  // ── GEOGRAPHY & CULTURE ──────────────────────────────────────────
  {
    id: "geo_001",
    title: "World Geography and Geopolitics",
    field: "Geography",
    keywords: ["geography", "geopolitics", "continent", "nation state", "borders", "natural resources", "population", "development"],
    content: `Earth's surface is divided into seven continents: Asia (largest by area and population), Africa, North America, South America, Antarctica (uninhabited), Europe, and Australia/Oceania. The world's 195 countries are home to approximately 8 billion people (2023), with population concentrated in Asia (~60% of global population).

Geopolitics examines how geography influences politics and international relations. Heartland Theory (Mackinder, 1904): whoever controls the Eurasian heartland controls the world island, and thus the world. Sea power vs. land power theories shaped 20th-century strategy. Critical choke points—Strait of Hormuz, Strait of Malacca, Suez Canal, Panama Canal—control global trade flows.

Natural resource distribution drives geopolitical tensions. The Middle East holds ~48% of global proven oil reserves, making it strategically vital. Rare earth minerals essential for electronics and clean energy are concentrated in China (~37% of global production). Water scarcity is an increasing source of conflict, especially in the Middle East, Sub-Saharan Africa, and South Asia.

Development divides: the global north (North America, Europe, East Asia, Australia) has high HDI (Human Development Index), while much of sub-Saharan Africa, South Asia, and parts of Latin America have lower development levels. Development is measured by income, health (life expectancy), and education. The middle-income trap prevents many developing countries from reaching high-income status.

Climate geography: climate zones (tropical, subtropical, temperate, polar) determine agriculture, settlement patterns, and economic activity. Climate change is already causing migration pressure, agricultural disruption, and coastal flooding, with developing nations bearing disproportionate impacts despite contributing least to emissions.`
  },
  // ── PSYCHOLOGY ───────────────────────────────────────────────────
  {
    id: "psych_001",
    title: "Cognitive Psychology and Memory",
    field: "Psychology",
    keywords: ["cognitive psychology", "memory", "attention", "cognition", "working memory", "long-term memory", "schema", "Piaget"],
    content: `Cognitive psychology studies mental processes including perception, attention, memory, language, problem-solving, and reasoning. The information processing model compares the mind to a computer: input, processing, storage, and output.

Memory systems: Sensory memory holds brief perceptual impressions (iconic memory for vision, echoic for hearing) for fractions of a second. Working memory (short-term memory) holds ~7±2 items for seconds to minutes unless rehearsed. Atkinson-Shiffrin model describes transfer to long-term memory through rehearsal. Baddeley's working memory model identifies phonological loop (verbal), visuospatial sketchpad (visual), central executive (attentional control), and episodic buffer (integrated episodes).

Long-term memory types: Declarative (explicit) memory includes episodic memory (personal experiences) and semantic memory (facts, general knowledge). Procedural (implicit) memory stores motor skills and habits. Semantic memory is distributed across cortex; hippocampus is critical for episodic memory encoding (HM, the famous amnesia patient, lost the ability to form new episodic memories after hippocampal removal).

Memory is reconstructive, not reproductive—we rebuild memories each time we recall them, making them susceptible to distortion. The misinformation effect (Loftus) shows that post-event information can alter memories. False memory can be implanted by leading questions, imagination, or social pressure.

Schema theory: schemas are organized mental frameworks for understanding the world. They help efficient information processing but also cause errors—we remember schema-consistent information better and may distort inconsistent information to fit expectations. Piaget's developmental stages (sensorimotor, preoperational, concrete operational, formal operational) describe how children's schemas develop.`
  },
  {
    id: "psych_002",
    title: "Social Psychology",
    field: "Psychology",
    keywords: ["social psychology", "conformity", "obedience", "Milgram", "Asch", "groupthink", "social influence", "stereotypes"],
    content: `Social psychology studies how people's thoughts, feelings, and behaviors are influenced by others. Classic experiments reveal the extraordinary power of social situations to override individual character.

Milgram's obedience experiments (1960s): participants administered what they believed were severe electric shocks to a "learner" (an actor) when instructed by an authority figure. ~65% went to the maximum 450-volt level despite the learner's apparent pain and protests. The findings shocked the world, offering insights into how ordinary people commit atrocities under authority.

Asch's conformity experiments: participants gave clearly wrong answers on line-length comparison tasks when surrounded by confederates giving wrong answers. ~37% of the time, participants conformed to the group. Conformity increased with group size and unanimity but decreased if even one confederate dissented, suggesting the power of social support for independent judgment.

Groupthink occurs when the desire for group consensus overrides realistic evaluation of alternatives. Symptoms: illusion of invulnerability, collective rationalization, belief in group's inherent morality, stereotyped views of outgroups, pressure on dissenters, self-censorship. Historical examples: Bay of Pigs invasion, Challenger disaster. Solutions: assign devil's advocate, encourage dissent, use anonymous feedback.

Fundamental Attribution Error: tendency to overattribute others' behavior to character/personality and underattribute to situational factors ("she's rude" rather than "she's having a bad day"). Self-serving bias: attribute own successes to character, failures to situation. These cognitive biases have profound implications for relationships, organizations, and justice systems.`
  },
  // ── MUSIC & ARTS ─────────────────────────────────────────────────
  {
    id: "arts_001",
    title: "Music Theory and Western Classical Music",
    field: "Arts",
    keywords: ["music theory", "Bach", "Beethoven", "Mozart", "symphony", "harmony", "counterpoint", "classical music"],
    content: `Music theory provides the language and framework for understanding, analyzing, and creating music. Pitch (frequency of sound waves), rhythm (organization of music in time), harmony (simultaneous pitches), melody (linear sequence of pitches), and timbre (tone color) are fundamental elements.

Western tonal music is built on scales—ordered sets of pitches. The major scale (whole-whole-half-whole-whole-whole-half pattern) has a bright, happy quality; the natural minor scale is darker, more melancholic. Chords are combinations of three or more pitches. The tonic (I), subdominant (IV), and dominant (V) chords form the harmonic backbone of Western music. The V→I "authentic cadence" creates a strong sense of resolution.

Johann Sebastian Bach (1685-1750) is the supreme master of counterpoint—the art of combining independent melodic lines. The Well-Tempered Clavier, Mass in B Minor, and Brandenburg Concertos show extraordinary contrapuntal sophistication. Bach's influence on Western music cannot be overstated.

Wolfgang Amadeus Mozart (1756-1791) exemplifies Classical era elegance and formal perfection. His operas (Don Giovanni, The Magic Flute, The Marriage of Figaro), symphonies (40th, 41st "Jupiter"), and piano concertos combine formal clarity with expressive depth. Ludwig van Beethoven (1770-1827) bridged Classical and Romantic eras, expanding symphonic scale and emotional scope despite becoming deaf—the Ninth Symphony was composed when he could hear nothing.

The Romantic era (1820-1900) expanded harmonic language, orchestra size, and emotional expression. Wagner's chromatic harmony in Tristan und Isolde pushed tonality to its limits. Brahms, Schubert, Chopin, Liszt, Tchaikovsky, and Dvořák created the romantic repertoire still central to concert halls today.`
  },
  // ── ENGINEERING ──────────────────────────────────────────────────
  {
    id: "eng_001",
    title: "Structural Engineering and Architecture",
    field: "Engineering",
    keywords: ["structural engineering", "architecture", "bridge", "skyscraper", "concrete", "steel", "load", "stress", "foundation"],
    content: `Structural engineering applies physics and mathematics to design structures that safely support loads—the forces and weights they must bear. Key concepts: stress (force per unit area), strain (deformation per unit length), and Young's modulus (ratio of stress to strain—material stiffness).

Structural elements: beams span horizontally and resist bending; columns carry vertical compressive loads; trusses use triangular arrangements for rigid structures with material efficiency; arches transfer loads through compression along their curve—enabling ancient stone structures. Cables in suspension bridges carry tensile loads, allowing very long spans.

Concrete is strong in compression but weak in tension. Reinforced concrete adds steel rebar for tensile strength. Pre-stressed concrete applies compressive stress before loading to counteract tensile stresses during use. Structural steel offers high strength in both tension and compression, enabling slender, tall structures. Modern skyscrapers use steel frames, concrete cores, or composite systems.

The Empire State Building (443m, 1931) used a steel frame completed in just 410 days. Burj Khalifa (828m, 2010) uses a Y-shaped plan and bundled tube structural system to resist wind loads at extreme height. The challenge of supertall buildings is less vertical strength than wind-induced oscillations—dampers (including tuned mass dampers) reduce sway.

Bridge types by structural system: beam bridges (simple spans), arch bridges (Pont du Gard, Sydney Harbour), suspension bridges (Golden Gate, Akashi Kaikyō—longest at 1991m span), and cable-stayed bridges. Foundation design addresses bearing capacity, settlement, and drainage. Geotechnical investigation precedes all major structure construction.`
  },
  {
    id: "eng_002",
    title: "Electrical Engineering and Electronics",
    field: "Engineering",
    keywords: ["electrical engineering", "circuit", "transistor", "semiconductor", "Ohm's law", "capacitor", "inductor", "integrated circuit"],
    content: `Electrical engineering designs systems that use electrical energy. Ohm's Law (V = IR) relates voltage (V), current (I), and resistance (R). Kirchhoff's voltage law (sum of voltages in a loop = 0) and current law (sum of currents at a node = 0) are the foundations of circuit analysis.

Passive components: resistors dissipate energy; capacitors store energy in electric fields (C = Q/V); inductors store energy in magnetic fields (L = NΦ/I). RC circuits create frequency-dependent filtering. LC circuits create resonant oscillators. Transformers transfer energy between circuits via magnetic induction, enabling AC power transmission at high voltage (low current = less resistive loss).

The transistor (Bell Labs, 1947) was arguably the most important invention of the 20th century. Bipolar Junction Transistors (BJTs) and MOSFETs amplify signals or act as electronic switches. CMOS (Complementary Metal-Oxide-Semiconductor) technology pairs p-type and n-type MOSFETs for low-power logic circuits that form modern digital electronics.

Moore's Law (1965): transistor count in integrated circuits doubles approximately every two years, driving exponential growth in computing power. Modern chips (Apple M4, NVIDIA H100) contain tens to hundreds of billions of transistors fabricated at 3-4nm nodes. Physical limits of miniaturization are approaching, driving 3D chip stacking, specialized architectures, and new computing paradigms.

Signal processing manipulates signals (audio, video, sensor data) to extract information or add communication. Fourier transform decomposes signals into frequency components. Digital Signal Processors (DSPs) execute signal processing algorithms efficiently. Applications: noise cancellation in headphones, medical imaging, radar, telecommunications.`
  },
  // ── SPACE SCIENCE ────────────────────────────────────────────────
  {
    id: "space_001",
    title: "The Solar System and Planetary Science",
    field: "Astronomy",
    keywords: ["solar system", "planet", "Mars", "Jupiter", "asteroid", "comet", "orbit", "NASA", "exoplanet"],
    content: `The Solar System formed ~4.6 billion years ago from a collapsing molecular cloud. The Sun contains 99.86% of the Solar System's mass. Eight planets orbit the Sun in nearly circular orbits in the same plane (the ecliptic). The four inner rocky planets (Mercury, Venus, Earth, Mars) are separated from the four outer gas/ice giants (Jupiter, Saturn, Uranus, Neptune) by the asteroid belt.

Jupiter, the largest planet (1,300 Earths by volume), has a magnetic field 20,000 times Earth's, the Great Red Spot (a storm 1.3× Earth's diameter persisting for at least 400 years), and 95 known moons. Europa (Jupiter) and Enceladus (Saturn) have subsurface liquid oceans and are prime candidates for extraterrestrial life.

Mars exploration has accelerated: NASA's Perseverance rover (landed 2021) searches for biosignatures and collects samples for return to Earth. The Ingenuity helicopter demonstrated powered flight in another world's atmosphere. Mars has the Solar System's largest volcano (Olympus Mons, 22km high) and longest canyon system (Valles Marineris, 4000km long).

The James Webb Space Telescope (launched 2021) observes infrared wavelengths with unprecedented sensitivity, revealing galaxy formation 300 million years after the Big Bang, atmospheric compositions of exoplanets, and details of stellar formation.

Exoplanets—planets orbiting other stars—have been confirmed in the thousands since the first discovery (1992). The habitable zone is the range of orbital distances where liquid water could exist on a planet's surface. TRAPPIST-1, an ultracool dwarf star 40 light-years away, hosts seven Earth-sized planets, three in the habitable zone.`
  },
  // ── NUTRITION & FITNESS ──────────────────────────────────────────
  {
    id: "health_001",
    title: "Nutrition Science and Metabolism",
    field: "Health",
    keywords: ["nutrition", "metabolism", "protein", "carbohydrate", "fat", "calorie", "vitamins", "gut microbiome", "metabolism"],
    content: `Nutrition science studies how food and its components affect health. Macronutrients—carbohydrates, proteins, and fats—provide energy. Micronutrients—vitamins and minerals—are required in smaller amounts for essential physiological functions.

Carbohydrates (4 kcal/g) are the body's preferred energy source. Complex carbohydrates (whole grains, legumes) provide sustained energy and fiber; simple sugars (glucose, fructose) provide quick energy. Glycemic Index (GI) measures how quickly foods raise blood glucose—low-GI foods reduce insulin spikes and improve satiety.

Proteins (4 kcal/g) are essential for building and repairing tissues, enzymes, hormones, and immune function. They consist of amino acids; nine are "essential" (must be obtained from food). Complete proteins contain all essential amino acids (meat, eggs, dairy, soy); incomplete proteins (most plants) lack some. Recommended intake: 0.8g/kg body weight minimum; athletes may need 1.6-2.2g/kg.

Fats (9 kcal/g) are calorie-dense, essential for cell membrane structure, hormone synthesis, and fat-soluble vitamin absorption. Saturated fats (solid at room temperature, from animal products) raise LDL cholesterol. Unsaturated fats (olive oil, avocado, nuts) are cardioprotective. Omega-3 fatty acids (EPA, DHA from fish; ALA from flaxseed) have anti-inflammatory effects.

The gut microbiome—trillions of microorganisms in the digestive tract—profoundly affects digestion, immunity, metabolism, and mental health (gut-brain axis). Diverse microbiomes (promoted by fiber, fermented foods, diverse diets) are associated with better health outcomes. Antibiotics can disrupt the microbiome; probiotics and prebiotics support beneficial microbial communities.`
  },
  // ── SOCIOLOGY ────────────────────────────────────────────────────
  {
    id: "soc_001",
    title: "Sociology: Social Structures and Inequality",
    field: "Sociology",
    keywords: ["sociology", "social class", "inequality", "capitalism", "Durkheim", "Weber", "Marx", "social mobility", "stratification"],
    content: `Sociology is the scientific study of society, social institutions, and social relationships. It examines how social forces shape individual behavior, identity, and life chances. Founding theorists—Marx, Durkheim, and Weber—established competing frameworks still central to sociological analysis.

Karl Marx analyzed capitalism as a system of class conflict. The bourgeoisie (owners of production) exploit the proletariat (workers) by appropriating surplus value—the difference between workers' wages and the value they create. Historical materialism argues economic conditions drive social and ideological superstructure. Marxist analysis informs understanding of inequality, labor relations, and political economy.

Max Weber introduced multi-dimensional stratification: class (economic position), status (social prestige), and party (political power). Weber's Protestant Ethic thesis argued Calvinist religious ideas (predestination, worldly asceticism) fostered capitalist development. Weber emphasized understanding social action from the actor's perspective (Verstehen) and analyzed bureaucracy as modern rationalization.

Émile Durkheim studied social solidarity and integration. Mechanical solidarity characterizes traditional societies bound by shared beliefs; organic solidarity characterizes modern societies bound by interdependence from specialization. Anomie—normlessness—occurs when rapid social change disrupts norms, increasing suicide rates and social pathology. Durkheim's study of suicide rates across religious groups demonstrated sociology's empirical approach.

Social mobility: intergenerational mobility compares children's to parents' economic positions; intragenerational mobility tracks individuals over lifetimes. The US "American Dream" ideology emphasizes meritocracy, but research shows class origins strongly predict outcomes. Nordic countries have higher mobility than the US. Structural factors—educational access, inherited wealth, discrimination—constrain individual mobility.`
  },
  {
    id: "soc_002",
    title: "Gender Studies and Feminism",
    field: "Sociology",
    keywords: ["feminism", "gender", "patriarchy", "intersectionality", "equality", "gender roles", "reproductive rights"],
    content: `Feminism is a political and philosophical movement advocating for gender equality. The first wave (19th-early 20th century) fought for suffrage and legal rights; the second wave (1960s-80s) addressed workplace discrimination, reproductive rights, and domestic roles; the third wave (1990s-2000s) emphasized intersectionality and individual identity; the fourth wave (2010s-present) uses social media and focuses on sexual harassment (#MeToo).

Intersectionality (Kimberlé Crenshaw, 1989) recognizes that social identities—gender, race, class, sexuality, disability—intersect to create overlapping systems of discrimination. A Black woman's experience cannot be understood through race alone or gender alone; she faces a unique combination of both. This framework has transformed social justice analysis.

Gender vs. sex: sex typically refers to biological characteristics (chromosomes, hormones, anatomy); gender refers to socially constructed roles, behaviors, and identities. Judith Butler's "performativity" theory argues gender is not a fixed identity but is constituted through repeated performances of gendered acts. Transgender and non-binary identities challenge binary gender frameworks.

The gender pay gap: women earn ~82 cents for every dollar men earn in the US (overall gap). When controlling for occupation, hours, and experience, the adjusted gap narrows but doesn't disappear (~98 cents). Causes include occupational segregation (female-dominated fields pay less), the "motherhood penalty" (women's wages fall after children while men's rise), and unconscious bias.

Reproductive rights debates: abortion rights, access to contraception, and maternal health care intersect gender politics, religious values, and state power. The overturning of Roe v. Wade (2022) in the US illustrates the contested nature of reproductive rights and their relationship to women's economic independence.`
  },
  // ── POLITICAL SCIENCE ────────────────────────────────────────────
  {
    id: "poli_001",
    title: "Democracy and Political Systems",
    field: "Political Science",
    keywords: ["democracy", "authoritarianism", "constitution", "elections", "political parties", "voting", "civil rights"],
    content: `Political science studies power, governance, and political behavior. Systems of government range from direct democracy (citizens decide directly) to representative democracy (elected officials decide), from constitutional monarchies to presidential and parliamentary republics, from federal to unitary states.

Liberal democracy combines majority rule with constitutional protections for minority rights, separation of powers, rule of law, and civil liberties. Key institutions: free and fair elections, independent judiciary, free press, and civil society organizations. The Economist Intelligence Unit's Democracy Index classifies countries from "full democracies" to "authoritarian regimes."

Democratic backsliding—the gradual erosion of democratic institutions—has occurred in Hungary, Poland, Turkey, India, and elsewhere, typically through elected leaders concentrating power, undermining judicial independence, and attacking press freedom while maintaining electoral facade. "Illiberal democracy" or "competitive authoritarianism" describes these hybrid regimes.

Electoral systems shape political outcomes: First-Past-the-Post (FPTP, used in US and UK) favors two-party systems and may produce parliamentary majorities from pluralities of votes. Proportional representation (used in most democracies) better reflects voter preferences and enables multi-party systems. Ranked-choice voting (Australia, Ireland) reduces strategic voting.

Campaign finance and money in politics: Citizens United (2010) Supreme Court ruling equated political spending with free speech, allowing unlimited corporate political expenditures. The US spends more on election campaigns than any other democracy (~$14 billion in 2020 elections). Critics argue this creates plutocratic influence; defenders cite free speech and political participation rights.`
  },
  // ── ANTHROPOLOGY ─────────────────────────────────────────────────
  {
    id: "anth_001",
    title: "Human Evolution and Prehistory",
    field: "Anthropology",
    keywords: ["human evolution", "Homo sapiens", "Neanderthal", "fossil", "paleoanthropology", "migration", "stone age"],
    content: `Human evolution spans ~7 million years from the last common ancestor with chimpanzees. Key milestones: bipedalism emerged ~6-4 million years ago in early hominins (Australopithecus); the genus Homo appeared ~2.8 million years ago with larger brains and stone tool use; Homo sapiens evolved in Africa ~300,000 years ago.

Neanderthals (Homo neanderthalensis) lived in Europe and western Asia from ~400,000 to 40,000 years ago. They had brains comparable in size to modern humans, used sophisticated tools, buried their dead, and may have had language. Genetic analysis reveals modern humans of non-African descent carry ~2-3% Neanderthal DNA from interbreeding. They went extinct after Homo sapiens arrived in Europe, possibly from competition, climate change, or disease.

The "Out of Africa" model is supported by genetic and fossil evidence: Homo sapiens expanded out of Africa ~60,000-70,000 years ago, gradually replacing other hominins. Multiple migration waves settled the world: South Asia (~50,000 years ago), Southeast Asia and Australia (~50,000-65,000 years ago), Europe (~45,000 years ago), Americas (~15,000-25,000 years ago, crossing the Bering land bridge).

The Cognitive Revolution (~70,000-100,000 years ago) may mark the development of fully modern language and symbolic thought, enabling complex social coordination. Evidence: cave paintings (Lascaux, 17,000 BP; Sulawesi, 45,000 BP), figurative art, personal ornaments, and long-distance trade of symbolic objects.

The Neolithic Revolution (~12,000 years ago) saw independent transitions from hunting-gathering to agriculture in the Fertile Crescent, China, Mesoamerica, and elsewhere. Agriculture enabled population growth, cities, and civilizations but also increased disease, inequality, and warfare compared to hunter-gatherer societies.`
  },
  // ── COMPUTER SCIENCE ─────────────────────────────────────────────
  {
    id: "cs_001",
    title: "Algorithms and Data Structures",
    field: "Computer Science",
    keywords: ["algorithm", "data structure", "sorting", "searching", "Big O", "graph", "tree", "dynamic programming", "complexity"],
    content: `Algorithms are step-by-step procedures for solving computational problems. Data structures organize data for efficient operations. Together they are the foundation of computer science and software engineering.

Big O notation describes algorithmic time/space complexity as input size n grows. O(1) is constant time; O(log n) is logarithmic (binary search); O(n) is linear; O(n log n) is quasilinear (efficient sorting); O(n²) is quadratic (nested loops); O(2ⁿ) is exponential (infeasible for large n). Space complexity similarly measures memory usage.

Sorting algorithms: Bubble sort O(n²) is simple but slow. Merge sort O(n log n) divides array into halves, recursively sorts, and merges—stable and efficient. Quick sort O(n log n) average, O(n²) worst—uses pivot partitioning, fast in practice. Heap sort O(n log n) uses a max-heap. Counting/radix sort achieve O(n) for integer data by exploiting structure.

Trees and graphs: Binary Search Tree enables O(log n) search, insert, delete if balanced. AVL trees and Red-Black trees maintain balance automatically. Heaps (priority queues) efficiently find min/max. Hash tables provide O(1) average-case lookup using hash functions. Graphs model networks—BFS finds shortest path in unweighted graphs; Dijkstra's algorithm handles weighted graphs; Bellman-Ford handles negative weights.

Dynamic programming solves problems by breaking them into overlapping subproblems, storing results (memoization/tabulation). Classic examples: Fibonacci, Longest Common Subsequence, Knapsack, Matrix Chain Multiplication, and shortest path problems. Greedy algorithms make locally optimal choices at each step—Huffman coding, Kruskal's/Prim's for minimum spanning trees.`
  },
  {
    id: "cs_002",
    title: "Operating Systems and Computer Architecture",
    field: "Computer Science",
    keywords: ["operating system", "process", "thread", "memory management", "CPU", "kernel", "file system", "virtual memory"],
    content: `An operating system (OS) is system software that manages hardware resources and provides services to application programs. Core functions: process management, memory management, file system, I/O management, and security. Major OSes: Linux (dominant for servers and supercomputers), Windows (dominant desktop), macOS, Android, iOS.

Process management: a process is a program in execution with its own memory space. Threads are lighter execution units within a process sharing memory. Context switching rapidly switches the CPU between processes/threads, creating the illusion of parallelism. Scheduling algorithms (FCFS, Round Robin, Priority, Multi-Level Queue) determine execution order. Deadlock occurs when processes wait circularly for resources each other holds.

Memory management: physical memory is finite; virtual memory creates the illusion of unlimited memory using disk storage. The Memory Management Unit (MMU) translates virtual to physical addresses. Paging divides memory into fixed-size pages; demand paging loads pages only when accessed. Thrashing occurs when excessive page faults cause more paging than computation.

File systems organize data on storage devices. FAT32, NTFS (Windows), ext4 (Linux), APFS (macOS) manage directories, files, permissions, and metadata. Journaling file systems (ext4, NTFS) maintain journals to prevent corruption from incomplete writes during crashes. SSDs vs. HDDs: SSDs use flash memory (faster, lower latency, no moving parts); HDDs use magnetic platters (cheaper per GB, better for sequential read/write).

CPU architecture: modern CPUs use pipelining (overlapping instruction execution stages), out-of-order execution, branch prediction, and multiple cores. Cache hierarchy (L1, L2, L3) reduces memory latency—L1 cache latency ~1 cycle vs ~200 cycles for RAM. RISC vs. CISC architectures: ARM (RISC, dominant in mobile, increasingly in laptops/servers) vs. x86 (CISC, Intel/AMD, dominant in desktops/servers).`
  },
  // ── ENTREPRENEURSHIP ─────────────────────────────────────────────
  {
    id: "biz_001",
    title: "Entrepreneurship and Startup Strategy",
    field: "Business",
    keywords: ["entrepreneurship", "startup", "venture capital", "lean startup", "product-market fit", "MVP", "pivot", "growth hacking"],
    content: `Entrepreneurship involves creating new businesses, identifying opportunities, managing risk, and generating value. Successful startups typically address a significant unmet need with a scalable solution. Steve Blank defined a startup as "a temporary organization designed to search for a repeatable and scalable business model."

The Lean Startup methodology (Eric Ries) emphasizes: Build-Measure-Learn cycles, validating assumptions with minimum viable products (MVPs), and pivoting based on customer feedback rather than executing a rigid plan. The goal is to maximize learning while minimizing wasted resources. Hypothesis testing replaces business plans in uncertain, fast-moving environments.

Product-Market Fit (PMF)—when a product satisfies strong market demand—is the critical milestone. Marc Andreessen's heuristic: "You can always feel when product/market fit isn't happening" (poor retention, no organic growth, customers not passionate). When PMF is achieved: rapid growth, organic referrals, overwhelmed support teams.

Venture capital (VC) funds startups in exchange for equity, targeting outsized returns from a portfolio. Stages: pre-seed/seed (idea/early product), Series A (proving model, scaling), Series B (aggressive growth), Series C+ (expansion, late stage). VC returns follow power law: a few extreme successes (Google, Facebook, Airbnb) generate most fund returns, justifying many bets.

Key startup metrics: Monthly Recurring Revenue (MRR), Customer Acquisition Cost (CAC), Lifetime Value (LTV)—healthy unit economics require LTV/CAC > 3. Churn rate measures customer loss—high churn prevents growth regardless of acquisition. Net Promoter Score (NPS) measures customer advocacy. Burn rate and runway determine how long before additional funding is needed.`
  },
  {
    id: "biz_002",
    title: "Marketing and Consumer Behavior",
    field: "Business",
    keywords: ["marketing", "branding", "consumer behavior", "segmentation", "digital marketing", "SEO", "social media", "conversion"],
    content: `Marketing creates, communicates, and delivers value to customers. The classic 4Ps framework—Product, Price, Place, Promotion—evolved into 7Ps adding People, Process, and Physical evidence for services. Philip Kotler's marketing management has guided brand strategy for decades.

Market segmentation divides customers into groups with similar needs and behaviors: demographic (age, gender, income), geographic, psychographic (values, lifestyle), and behavioral (usage, loyalty) segmentation. Targeting selects the most attractive segments; positioning defines how the brand is perceived relative to competitors. The STP (Segmentation, Targeting, Positioning) framework guides strategy.

Consumer decision making follows stages: need recognition, information search, alternative evaluation, purchase decision, post-purchase behavior. Cognitive dissonance after purchase drives companies to reinforce decisions. Customer journey mapping visualizes all touchpoints from awareness to advocacy.

Digital marketing channels: Search Engine Optimization (SEO) improves organic search visibility through keyword optimization, quality content, and technical factors (page speed, mobile-friendliness). Paid search (Google Ads, PPC) targets high-intent keywords. Social media marketing builds communities and engagement. Email marketing offers highest ROI (~$42 per $1 spent). Content marketing creates valuable content attracting and retaining audiences.

Brand equity—the premium value a brand commands over generic alternatives—is built through consistent delivery on brand promises, emotional connections, quality associations, and broad awareness. Strong brands (Apple, Nike, Coca-Cola) command price premiums, enjoy customer loyalty, and attract talent. Brand strategy increasingly requires authenticity and alignment with consumer values.`
  },
  // ── FOOD & COOKING ───────────────────────────────────────────────
  {
    id: "food_001",
    title: "Culinary Science and World Cuisines",
    field: "Food & Cooking",
    keywords: ["cooking", "cuisine", "Maillard reaction", "fermentation", "umami", "French cuisine", "sushi", "spices"],
    content: `Culinary science applies chemistry and physics to cooking. The Maillard reaction—browning of proteins and sugars at ~150°C—creates hundreds of flavor compounds responsible for the crust of bread, sear on meat, and roasted coffee. Caramelization is the separate thermal decomposition of sugars above 160°C. Both reactions transform raw ingredients into complex, savory, and nutty flavors.

The five basic tastes—sweet, salty, sour, bitter, and umami—are detected by taste receptors on the tongue. Umami (savory, from Japanese "delicious taste") is triggered by glutamate found in tomatoes, aged cheese (Parmesan), mushrooms, soy sauce, and meat. MSG (monosodium glutamate) is the isolated form; despite controversy, scientific consensus confirms its safety.

French cuisine's technical foundations—sauces (béchamel, velouté, espagnole, hollandaise, tomato as "mother sauces"), knife skills, stock-making, and classical technique—underpin professional cooking worldwide. Chef Auguste Escoffier codified this system in the early 20th century. The "brigade de cuisine" organizational system for kitchen staffing originated with him.

Fermentation transforms food via microorganisms: yeast converts sugars to alcohol and CO₂ (bread, wine, beer); lactic acid bacteria create sour, tangy products (yogurt, kimchi, sauerkraut, cheese); acetic acid bacteria make vinegar. Fermented foods are nutrient-dense, have extended shelf life, and contain beneficial probiotics.

Global cuisines reflect geography, climate, history, and culture. Japanese cuisine emphasizes umami, seasonality, and minimalist preparation—sushi, sashimi, ramen, and dashi broth. Indian cuisine uses complex spice combinations (turmeric, cumin, coriander, cardamom) with regional variations across 28 states. Mexican cuisine's base of corn, beans, and chiles represents pre-Columbian agricultural heritage enriched by Spanish influence.`
  },
  // ── ADDITIONAL FIELDS ─────────────────────────────────────────────
  {
    id: "edu_001",
    title: "Education Theory and Pedagogy",
    field: "Education",
    keywords: ["pedagogy", "learning theory", "Bloom's taxonomy", "constructivism", "Montessori", "Vygotsky", "growth mindset"],
    content: `Educational theory studies how people learn and how teaching can facilitate learning. Major learning theories: Behaviorism (Pavlov, Skinner) focuses on observable behavior change through conditioning—positive reinforcement, punishment, and extinction shape behavior. Applied in token economies, programmed instruction, and behavioral interventions.

Constructivism (Piaget, Vygotsky) holds that learners actively construct knowledge through experience rather than passively receiving information. Piaget's stages of cognitive development describe qualitative shifts in children's thinking. Vygotsky's Zone of Proximal Development (ZPD) is the gap between what a learner can do alone and with skilled assistance—scaffolding supports learning within the ZPD.

Bloom's Taxonomy (revised) hierarchically organizes cognitive learning: Remember, Understand, Apply, Analyze, Evaluate, Create. Higher-order thinking involves the latter three levels. This framework guides curriculum design, assessment, and differentiated instruction for diverse learners.

Carol Dweck's Growth Mindset research shows that students who believe intelligence is malleable (growth mindset) achieve more than those who believe it is fixed (fixed mindset). Praise for effort ("you worked hard") rather than ability ("you're smart") fosters growth mindsets and resilience in the face of challenges.

Active learning pedagogies outperform passive lecturing: problem-based learning, project-based learning, collaborative learning, flipped classrooms (content delivery at home via video; active work in class), and inquiry-based learning all produce deeper understanding and better retention. Spaced repetition and retrieval practice (testing) are among the most evidence-based techniques for long-term retention.`
  },
  {
    id: "law_001",
    title: "Constitutional Law and Legal Systems",
    field: "Law",
    keywords: ["constitutional law", "Supreme Court", "civil rights", "due process", "First Amendment", "common law", "legal systems"],
    content: `Legal systems vary globally. Common law systems (US, UK, Australia) rely on precedent (stare decisis)—judges follow prior decisions to ensure consistency and predictability. Civil law systems (continental Europe, Latin America, Japan) are based on codified statutes; judges apply written law rather than precedent. Religious legal systems (Sharia, Halakha) derive from religious texts and tradition.

The US Constitution (1787, ratified 1788) establishes the federal government's structure and limits its power. The separation of powers divides government: Legislative (Congress makes laws), Executive (President enforces laws), Judicial (courts interpret laws). Checks and balances prevent concentration of power.

The Bill of Rights (First 10 Amendments, 1791) protects individual liberties: First Amendment (speech, press, religion, assembly, petition); Fourth Amendment (unreasonable searches and seizures); Fifth Amendment (self-incrimination, due process, takings); Sixth Amendment (fair trial rights). The Fourteenth Amendment (1868) extends constitutional protections against state action.

Landmark Supreme Court cases: Brown v. Board of Education (1954) struck down school segregation; Miranda v. Arizona (1966) established rights of the accused during interrogation; Roe v. Wade (1973) established abortion rights (overturned by Dobbs, 2022); Obergefell v. Hodges (2015) established same-sex marriage rights; Citizens United v. FEC (2010) allowed unlimited corporate political spending.

Judicial review—the power of courts to strike down laws as unconstitutional—was established in Marbury v. Madison (1803). Chief Justice Marshall's ruling that "a law repugnant to the Constitution is void" is foundational to American constitutional law and has been adopted by many democracies.`
  },
  {
    id: "rel_001",
    title: "World Religions and Comparative Theology",
    field: "Religion",
    keywords: ["religion", "Christianity", "Islam", "Hinduism", "Buddhism", "Judaism", "theology", "sacred texts"],
    content: `World religions offer frameworks for meaning, ethics, community, and ultimate questions. The major traditions: Christianity (~2.4 billion adherents), Islam (~1.9 billion), Hinduism (~1.2 billion), Buddhism (~500 million), Folk Religions (~430 million), Judaism (~15 million).

Christianity centers on Jesus of Nazareth as the Son of God and savior whose death and resurrection enables forgiveness of sins and eternal life. Core texts: Old Testament (Hebrew Bible), New Testament (Gospels, Epistles, Revelation). The Catholic, Orthodox, and Protestant traditions differ on authority, sacraments, and doctrine. Christianity spread globally through missionary activity and colonialism.

Islam (Arabic: "submission to God") was revealed to the Prophet Muhammad (570-632 CE) in Arabia. The Quran is the literal word of God; the Hadith records Muhammad's sayings and actions. Five Pillars: Shahada (declaration of faith), Salat (five daily prayers), Zakat (charitable giving), Sawm (Ramadan fasting), Hajj (pilgrimage to Mecca). Sunni (~85-90%) and Shia (~10-15%) traditions diverged over succession after Muhammad's death.

Hinduism is a diverse family of traditions originating in the Indian subcontinent with no single founder or text. Scriptures include the Vedas, Upanishads, Bhagavad Gita, and Puranas. Core concepts: Dharma (righteousness/duty), Karma (law of cause and effect), Samsara (cycle of rebirth), Moksha (liberation). Major deities: Brahma (creator), Vishnu (preserver), Shiva (destroyer).

Buddhism was founded by Siddhartha Gautama (the Buddha, "awakened one") in the 5th century BCE. The Four Noble Truths identify suffering (dukkha) as universal, caused by craving, cessable through the Eightfold Path of right understanding, intention, speech, action, livelihood, effort, mindfulness, and concentration. Theravada emphasizes individual enlightenment; Mahayana (including Zen, Pure Land) emphasizes universal salvation.`
  },
  {
    id: "sport_001",
    title: "Sports Science and Athletic Performance",
    field: "Sports Science",
    keywords: ["sports science", "training", "VO2 max", "strength training", "recovery", "injury prevention", "biomechanics"],
    content: `Sports science applies physiology, biomechanics, psychology, and nutrition to optimize athletic performance. The field has transformed modern sport—marginal gains strategies, data analytics, and periodization have pushed human performance to new limits.

Exercise physiology: VO₂ max (maximal oxygen consumption) is the gold standard of aerobic fitness—the maximum rate at which the body can use oxygen during intense exercise. World-class endurance athletes may have VO₂ max of 80-90 mL/kg/min (average untrained: 35-45). Training increases VO₂ max through cardiac adaptations (larger heart volume, greater stroke volume), increased capillary density, and enhanced mitochondrial density in muscles.

Strength training physiology: Progressive overload—gradually increasing stimulus over time—is the fundamental principle of strength development. Hypertrophy (muscle growth) occurs through mechanical tension, metabolic stress, and muscle damage, driving satellite cell activation and protein synthesis. Compound movements (squat, deadlift, bench press, overhead press) stimulate multiple muscle groups and hormonal responses.

Periodization organizes training into phases: macrocycles (annual plan), mesocycles (4-12 weeks), microcycles (weekly). Linear periodization progressively increases intensity; undulating periodization varies intensity and volume within shorter cycles; block periodization concentrates specific qualities in blocks. Elite athletes and their coaches meticulously plan training to peak at competitions.

Recovery is as important as training. Sleep is the most powerful recovery tool—growth hormone is secreted predominantly during deep sleep; cognitive performance, reaction time, and injury risk are significantly affected by sleep debt. Nutrition post-exercise: carbohydrate replenishes glycogen; protein (0.3-0.4g/kg) stimulates muscle protein synthesis; the 30-60 minute post-exercise window for nutrient intake aids recovery.`
  },
  {
    id: "lang_001",
    title: "Linguistics and Language Acquisition",
    field: "Linguistics",
    keywords: ["linguistics", "syntax", "grammar", "language acquisition", "Chomsky", "phonology", "semantics", "bilingualism"],
    content: `Linguistics is the scientific study of language. Core subfields: phonology (sound systems), morphology (word structure), syntax (sentence structure), semantics (meaning), and pragmatics (language in context and use).

Noam Chomsky's generative grammar revolutionized linguistics by arguing that humans have an innate Language Acquisition Device (LAD)—a biologically endowed capacity for language. Universal Grammar (UG) posits that all human languages share deep structural principles, explaining why children acquire language rapidly despite impoverished input (poverty of the stimulus). Critics argue language can be learned through statistical patterns and social interaction without UG.

Language acquisition: children typically produce first words around 12 months, two-word combinations by 18-24 months, and complex sentences by 3-4 years. The Critical Period Hypothesis suggests there's an optimal window (roughly pre-puberty) for native-like language acquisition—after which language learning becomes harder and accents more pronounced. Second language acquisition differs from first, relying more on explicit learning.

Bilingualism and multilingualism: ~half the world speaks more than one language. Bilinguals switch between languages (code-switching) with ease, a sophisticated linguistic skill rather than a deficit. Cognitive benefits of bilingualism remain debated—some studies show enhanced executive function and delayed dementia onset; others question the robustness of these findings.

Language change: languages evolve continuously through sound shifts, semantic drift, borrowing, and grammatical change. The Romance languages (Spanish, French, Portuguese, Italian, Romanian) all descended from Latin, diverging over centuries. Creole languages develop from contact between speakers of mutually unintelligible languages, forming fully complex grammatical systems within a generation. Writing systems—alphabetic (English), syllabic (Japanese kana), logographic (Chinese characters)—represent spoken language in fundamentally different ways.`
  },
  {
    id: "env_002",
    title: "Ecology and Biodiversity",
    field: "Environmental Science",
    keywords: ["ecology", "biodiversity", "ecosystem", "food web", "extinction", "conservation", "biome", "keystone species"],
    content: `Ecology studies interactions among living organisms and their environments. Ecosystems are communities of organisms interacting with the physical environment. Biomes—major ecosystem types—include tropical rainforests, temperate deciduous forests, grasslands, deserts, tundra, and marine ecosystems, each defined by climate, vegetation, and characteristic species.

Biodiversity—the variety of life at genetic, species, and ecosystem levels—is fundamental to ecosystem function and resilience. Earth hosts an estimated 8.7 million species, with only ~1.5 million formally described. Tropical rainforests covering <6% of Earth's surface harbor ~50% of species. Coral reefs cover <1% of the ocean floor but support ~25% of marine species.

The sixth mass extinction is underway: species extinction rates are estimated at 100-1000 times the background rate, driven by habitat destruction, overexploitation, pollution, invasive species, and climate change. The IUCN Red List categorizes ~40,000+ species as threatened. Major threats: deforestation (18 million acres annually), ocean acidification (threatening coral reefs), and climate change (shifting species ranges and disrupting timing of biological events).

Food webs describe feeding relationships: primary producers (plants, algae) convert solar energy to biomass; primary consumers (herbivores) eat plants; secondary consumers (carnivores) eat herbivores; decomposers break down dead organic matter. Energy transfer efficiency is ~10% per trophic level, limiting food chain length.

Keystone species have disproportionate impacts on ecosystems. Sea otters in Pacific kelp forests: without otters, sea urchin populations explode and devour kelp, eliminating entire ecosystem structure. Wolves reintroduced to Yellowstone triggered trophic cascade: reduced elk overgrazing restored riparian vegetation, benefiting beavers, birds, and fish—and even altered river courses. Conservation therefore requires understanding ecosystem-level effects.`
  },
  {
    id: "fin_001",
    title: "Personal Finance and Investment",
    field: "Finance",
    keywords: ["personal finance", "investing", "stocks", "bonds", "index fund", "compound interest", "retirement", "diversification"],
    content: `Personal finance encompasses managing income, expenses, saving, investing, and planning for financial goals. The foundation: spend less than you earn, build an emergency fund (3-6 months expenses), eliminate high-interest debt, and invest consistently for long-term goals.

Compound interest—earning returns on previous returns—is the most powerful force in wealth building. At 7% annual return (historical inflation-adjusted stock market average), money doubles roughly every 10 years. Starting to invest at 25 vs. 35 can result in ~twice the retirement wealth. Einstein reputedly called compound interest "the eighth wonder of the world."

Asset classes: equities (stocks) represent ownership in companies—higher expected return, higher volatility; bonds (fixed income) are loans to companies or governments—lower return, lower volatility; real estate; commodities (gold, oil). Asset allocation should reflect time horizon and risk tolerance—longer time horizons can accept more equity volatility.

Index funds passively track market indices (S&P 500, Total World Index) with very low expense ratios (~0.03-0.20%). Research consistently shows that most actively managed funds underperform their benchmark index over 10+ years, especially after fees. Vanguard founder Jack Bogle popularized index investing, enabling ordinary investors to efficiently capture market returns.

Tax-advantaged accounts: In the US, 401(k)/403(b) contributions reduce taxable income now (traditional) or are tax-free in retirement (Roth). IRA (Individual Retirement Account) provides similar benefits for those without employer plans. HSA (Health Savings Account) offers triple tax advantage. Maximizing contributions before investing in taxable accounts is generally optimal.`
  },
  {
    id: "arch_001",
    title: "Architecture and Urban Planning",
    field: "Architecture",
    keywords: ["architecture", "urban planning", "modernism", "sustainable design", "Frank Lloyd Wright", "Le Corbusier", "zoning"],
    content: `Architecture shapes the built environment—from individual buildings to urban form. Great architecture integrates function, structural integrity, aesthetics, cultural meaning, and environmental response. The Vitruvian triad (firmitas, utilitas, venustas—strength, utility, beauty) has guided architectural theory since ancient Rome.

Modernism in architecture (1920s-1970s) rejected historical ornament in favor of honest structural expression, industrial materials (glass, steel, reinforced concrete), and functional optimization. Walter Gropius's Bauhaus school, Mies van der Rohe's minimalist "less is more," and Le Corbusier's assertion that "a house is a machine for living in" defined the movement. Glass curtain-wall skyscrapers, open floor plans, and flat roofs became the dominant architectural language.

Frank Lloyd Wright (1867-1959) developed an organic architecture rooted in American landscapes and natural materials. Fallingwater (1935)—a house cantilevered over a waterfall—integrates nature and built form. The Guggenheim Museum (1959) features a continuous spiral ramp. Wright's Prairie Style houses have horizontal emphasis, low profiles, and seamless interior-exterior connections.

Sustainable/green architecture minimizes environmental impact: passive solar design orients buildings to maximize solar heating in winter and minimize it in summer; green roofs and walls provide insulation and reduce urban heat islands; high-performance insulation and glazing reduce energy demand; LEED (Leadership in Energy and Environmental Design) certification provides a framework for sustainable building.

Urban planning shapes city form and function. Zoning separates land uses (residential, commercial, industrial) but has also been used to segregate by race and income. New Urbanism advocates mixed-use, pedestrian-friendly, transit-oriented development as an alternative to suburban sprawl. Jane Jacobs' "The Death and Life of Great American Cities" (1961) championed diverse, mixed-use neighborhoods over modernist urban renewal.`
  },
  {
    id: "psych_003",
    title: "Positive Psychology and Well-being",
    field: "Psychology",
    keywords: ["positive psychology", "happiness", "well-being", "resilience", "flow", "gratitude", "Seligman", "mindfulness"],
    content: `Positive psychology, founded by Martin Seligman in the late 1990s, shifts focus from treating pathology to cultivating human flourishing. The PERMA model describes five elements of well-being: Positive emotions, Engagement, Relationships, Meaning, and Accomplishment.

Flow (Csíkszentmihályi) is a state of complete absorption in a challenging activity where skills match the challenge level. Characteristics: loss of self-consciousness, distorted time perception, intrinsic motivation, and clear goals/feedback. Flow produces significant well-being and is experienced in work, sports, music, and creative activities.

Gratitude interventions—keeping gratitude journals (noting three good things daily), writing gratitude letters—have produced measurable increases in well-being and decreases in depression in randomized controlled trials. They redirect attention from threats and deficits to positive experiences.

Resilience—the ability to bounce back from adversity—is not a fixed trait but can be developed. Key factors: strong social connections, sense of meaning and purpose, realistic optimism, self-regulation skills, and the ability to reframe adversity as growth opportunities (post-traumatic growth). Adversity, when overcome, can paradoxically strengthen individuals.

Mindfulness-based interventions have strong evidence for reducing anxiety, depression, and chronic pain. Mindfulness-Based Stress Reduction (MBSR, Kabat-Zinn) involves paying deliberate, non-judgmental attention to present-moment experience. Neuroimaging shows that regular meditation practice changes brain structure: increased gray matter in hippocampus and prefrontal cortex, reduced amygdala reactivity. The attention and emotional regulation skills developed generalize broadly.`
  },
  {
    id: "tech_005",
    title: "Renewable Energy and Clean Technology",
    field: "Technology",
    keywords: ["solar energy", "wind energy", "battery storage", "electric vehicles", "hydrogen", "clean technology", "grid"],
    content: `Renewable energy sources replenish naturally—solar, wind, hydroelectric, geothermal, and tidal power. The global energy transition from fossil fuels is accelerating, driven by falling costs, climate policy, and energy security concerns.

Solar photovoltaic (PV) technology converts sunlight directly to electricity via the photovoltaic effect. Monocrystalline silicon cells achieve ~22-26% efficiency; multi-junction concentrating cells exceed 47% in research settings. Utility-scale solar farms cost ~$30-40/MWh to generate electricity—cheaper than coal or natural gas in most markets. Rooftop solar has reached grid parity in most of the world.

Wind energy uses turbines to convert kinetic energy to electricity. Modern offshore turbines reach 15-20 MW capacity with 220-meter rotor diameters. Offshore wind benefits from stronger, more consistent winds and avoids land use conflicts. The North Sea has become a major offshore wind hub. Wind+solar costs have fallen ~90%+ since 2010, making renewables the cheapest energy source in history.

Battery storage is crucial for handling intermittent solar and wind generation. Lithium-ion battery costs have fallen ~97% since 1991 from ~$7,500/kWh to ~$130/kWh. Grid-scale batteries and pumped hydro storage provide hours to days of storage. Long-duration storage (weeks to seasons) requires other technologies: flow batteries, hydrogen, compressed air.

Electric vehicles (EVs): global EV sales reached ~14 million in 2023 (~18% of new car sales). Battery costs (~$110/kWh in 2024) are approaching the ~$100/kWh threshold for cost parity with internal combustion vehicles. China leads in EV adoption and manufacturing. The grid-to-wheels efficiency of EVs (~70-80%) dramatically exceeds gasoline vehicles (~20-25%), even accounting for grid carbon intensity.`
  },
  {
    id: "phil_003",
    title: "Logic and Critical Thinking",
    field: "Philosophy",
    keywords: ["logic", "fallacy", "argument", "deduction", "induction", "critical thinking", "Socratic method"],
    content: `Logic is the study of valid reasoning. Deductive arguments guarantee their conclusions if the premises are true and the argument is valid—the conclusion necessarily follows. "All humans are mortal; Socrates is human; therefore Socrates is mortal" is a valid syllogism. Soundness requires both validity and true premises.

Inductive arguments support conclusions with probability rather than certainty—observing 1000 white swans doesn't prove all swans are white (a black swan falsifies this). Abductive reasoning (inference to the best explanation) selects the hypothesis that best explains available evidence.

Logical fallacies are errors in reasoning. Ad hominem attacks the person rather than the argument. Straw man misrepresents an opponent's position. False dichotomy presents only two options when more exist. Appeal to authority bases truth on who says it rather than evidence. Slippery slope assumes one step necessarily leads to extreme consequences. Confirmation bias seeks evidence confirming existing beliefs while ignoring disconfirming evidence.

The Socratic method uses systematic questioning to expose contradictions in beliefs and stimulate critical thinking. Socrates claimed to know nothing but revealed through questioning that others' certainty was unfounded—"I know that I know nothing." This method forms the basis of philosophical dialogue, legal cross-examination, and much of education.

Scientific reasoning applies deductive and inductive logic: formulate hypotheses, derive testable predictions, test experimentally, update beliefs. Popper's falsifiability criterion distinguishes science from pseudoscience: a scientific claim must be theoretically possible to disprove. Unfalsifiable claims (all possible evidence is consistent with them) are not scientific. Bayes' theorem provides a formal framework for updating beliefs as evidence accumulates.`
  },
  {
    id: "astro_001",
    title: "Stellar Evolution and Astrophysics",
    field: "Astronomy",
    keywords: ["star", "stellar evolution", "supernova", "neutron star", "black hole", "Hertzsprung-Russell", "nucleosynthesis"],
    content: `Stars are giant balls of plasma held together by gravity, generating energy through nuclear fusion in their cores. A star's mass is the dominant factor determining its life cycle, brightness, and fate.

Stellar formation: molecular clouds of gas and dust collapse under gravity, forming protostars. As material accumulates, core pressure and temperature rise until hydrogen fusion begins—the star enters the Main Sequence where it spends most of its life. The Sun has been on the Main Sequence for ~4.6 billion years and will remain there for another ~5 billion.

The Hertzsprung-Russell (H-R) diagram plots stars by luminosity vs. temperature, revealing distinct populations: the Main Sequence (hydrogen-burning stars), Red Giants, and White Dwarfs. Massive stars are rare, luminous, and short-lived (millions of years); low-mass stars are common, dim, and extremely long-lived (trillions of years for red dwarfs).

When a star exhausts hydrogen in its core, it leaves the Main Sequence. Lower-mass stars (like the Sun) become Red Giants (expanding dramatically), then shed their outer layers as a Planetary Nebula, leaving a White Dwarf (dense, Earth-sized remnant, slowly cooling). Massive stars collapse catastrophically in supernovae—explosions so bright they can outshine entire galaxies—leaving neutron stars or black holes.

Nucleosynthesis: elements up to iron are forged in stellar cores through fusion. Elements heavier than iron require neutron capture processes. The r-process (rapid neutron capture) occurs in neutron star mergers and supernovae, creating gold, platinum, and uranium. Carl Sagan's phrase "we are starstuff" is literally true—all atoms in our bodies heavier than hydrogen were forged in stars and scattered by supernovae.`
  }
];

// Build an inverted index for fast retrieval
export interface InvertedIndex {
  [term: string]: string[]; // term -> array of document IDs
}

export function buildInvertedIndex(docs: Document[]): InvertedIndex {
  const index: InvertedIndex = {};
  
  for (const doc of docs) {
    const terms = extractTerms(doc.content + ' ' + doc.title + ' ' + doc.keywords.join(' '));
    for (const term of terms) {
      if (!index[term]) index[term] = [];
      if (!index[term].includes(doc.id)) index[term].push(doc.id);
    }
  }
  return index;
}

export function extractTerms(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 2)
    .filter(t => !STOP_WORDS.has(t));
}

const STOP_WORDS = new Set([
  'the','and','for','are','but','not','you','all','any','can','her','was','one',
  'our','out','day','get','has','him','his','how','its','man','new','now','old',
  'see','two','way','who','boy','did','does','let','put','say','she','too','use',
  'that','this','with','have','from','they','will','been','were','said','each',
  'which','their','time','what','about','than','into','them','then','some','these',
  'would','there','other','more','also','after','over','such','only','even',
  'most','made','many','well','just','back','also','could','both','when','much',
  'very','into','than','come','good','know','look','make','most','over','same',
  'take','than','them','then','upon','used','very','well','work','your'
]);

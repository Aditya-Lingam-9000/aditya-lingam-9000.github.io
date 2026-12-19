// Single source of truth for all site content. Pages read from here; edit text here only.

export const profile = {
  name: 'Jyothiradithya Lingam',
  // Spelling used on the arXiv record; highlighted in author lists.
  authorAliases: ['Jyothiradithya Lingam', 'Jyothiraditya Lingam'],
  photo: 'profile.jpg',
  photoAlt: 'Portrait of Jyothiradithya Lingam',
  captionTitle: 'B.Tech Student',
  captionSubtitle: 'Artificial Intelligence and Machine Learning',
  cv: 'cv.pdf',
};

// Home hero band.
export const hero = {
  eyebrow: [''],
  // B.Tech, Artificial Intelligence & Machine Learning', 'Rajiv Gandhi University of Knowledge Technologies
  statement: '',
  // I work on computer vision, robust deep learning and medical image analysis, mostly through international research challenges.
  primary: { label: 'View research', to: '/research' },
  secondary: { label: 'Download CV', to: 'cv.pdf' },
};

// Figures shown in the stats row under the hero.
export const stats = [
  { value: '3rd', label: 'ICRA 2026 GOOSE Challenge' },
  { value: '70.08%', label: 'Composite mIoU, GOOSE-M2F' },
  { value: '4', label: 'International research challenges' },
  { value: '9.2', label: 'B.Tech CGPA' },
];

// Three highlighted items on Home. `to` is an internal route or an external URL.
export const selectedWork = [
  {
    kind: 'Publication',
    badge: 'ICRA 2026',
    badgeKind: 'robotics',
    title: 'GOOSE-M2F',
    summary: 'A long-tail-aware Mask2Former (Swin-L) for 64-class outdoor terrain segmentation. 3rd place, 70.08% composite mIoU.',
    to: '/research',
  },
  {
    kind: 'Research challenge',
    badge: 'MICCAI 2026',
    badgeKind: 'medical',
    title: 'Multi-organ ultrasound analysis',
    summary: 'A unified multi-branch framework for ultrasound segmentation and diagnostic classification across B-mode images, CEUS clips and echocardiography video.',
    to: '/research',
  },
  {
    kind: 'Hackathon',
    badge: 'MacBook Pro Award',
    badgeKind: 'award',
    title: 'Satyamev-Bot',
    summary: 'A WhatsApp-based agentic RAG fact-checker for text, screenshot and voice-note claims in 10 Indian languages plus English. Top 34 of 3,000+ teams at Build for Good 2026.',
    to: '/achievements',
  },
];

// Closing call to action (footer band).
export const contactCta = {
  title: 'Open to research internships and collaborations.',
  text: 'Computer vision, medical imaging and robust deep learning.',
  email: 'adityalingam9000@gmail.com',
};

// Inner page headers.
export const pages = {
  research: {
    num: '02',
    label: 'Research',
    title: 'Research',
    intro: 'Publications and benchmark challenge work in computer vision, medical image analysis and robust deep learning.',
  },
  achievements: {
    num: '03',
    label: 'Achievements',
    title: 'Achievements',
    intro: 'Placements in international research challenges and national hackathons.',
  },
  cv: {
    num: '04',
    label: 'CV',
    title: 'Curriculum Vitae',
    intro: 'The full CV as a PDF, with a summary alongside.',
  },
};

export const contacts = [
  { icon: 'location', label: 'Nuzvid, Andhra Pradesh, India' },
  { icon: 'university', label: 'Rajiv Gandhi University of Knowledge Technologies, IIIT Nuzvid' },
  { icon: 'email', label: 'adityalingam9000@gmail.com', href: 'mailto:adityalingam9000@gmail.com' },
  { icon: 'github', label: 'GitHub', href: 'https://github.com/Aditya-Lingam-9000' },
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/aditya-lingam' },
  { icon: 'scholar', label: 'Google Scholar', href: 'https://scholar.google.com/citations?hl=en&user=WtGwXCwAAAAJ' },
  { icon: 'orcid', label: 'ORCID', href: 'https://orcid.org/0009-0000-7883-6906' },
  { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/mr.aditya.9573/' },
  { icon: 'file', label: 'CV', href: 'cv.pdf' },
];

export const socials = [
  { icon: 'github', label: 'GitHub', href: 'https://github.com/Aditya-Lingam-9000' },
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/aditya-lingam' },
  { icon: 'scholar', label: 'Google Scholar', href: 'https://scholar.google.com/citations?hl=en&user=WtGwXCwAAAAJ' },
  { icon: 'orcid', label: 'ORCID', href: 'https://orcid.org/0009-0000-7883-6906' },
  { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/mr.aditya.9573/' },
  { icon: 'email', label: 'Email', href: 'mailto:adityalingam9000@gmail.com' },
];

// Bio paragraphs. Inline segments: plain strings, { b: 'bold text' } or { text, href }.
export const bio = [
  [
    "Hello, I'm Jyothiradithya Lingam, a second-year B.Tech student in Artificial Intelligence and Machine Learning at ",
    { text: 'Rajiv Gandhi University of Knowledge Technologies, Nuzvid', href: 'https://www.rguktn.ac.in/' },
    ', where I hold a CGPA of 9.2. My work focuses on computer vision, robust deep learning and medical image analysis.',
  ],
  [
    'Most of my research has taken shape through international benchmark challenges hosted at ',
    { b: 'ICRA' }, ', ', { b: 'ECCV' }, ', ', { b: 'MICCAI' }, ' and ', { b: 'WACV' },
    '. These range from long-tailed semantic segmentation of unstructured outdoor terrain and Parkinsonian gait severity prediction to multi-organ ultrasound analysis and cross-domain person retrieval. My team placed ',
    { b: '3rd at the ICRA 2026 GOOSE 2D Fine-Grained Semantic Segmentation Challenge' },
    ' with GOOSE-M2F, and the method is available as a preprint on ',
    { text: 'arXiv', href: 'https://arxiv.org/abs/2606.15937' },
    '.',
  ],
  [
    'Beyond research challenges, I enjoy building applied AI systems and presenting my work. On 16 December 2026, I competed in three national finals at ',
    { b: 'IIT Bombay' },
    ': presenting GOOSE-M2F at ',
    { b: "TechConnect'26 (ResCon 2026)" },
    ', selected among the ',
    { b: 'Top 14 Finalists' },
    ' at the ',
    { b: 'TrueFoundry Forge-a-thon' },
    ', and achieving ',
    { b: 'Top 8 (Score: 88/100)' },
    ' in ',
    { b: 'The India @ 71/100 Challenge' },
    '. Previously, I received a ',
    { b: 'MacBook Pro Award' },
    ' at the Build for Good Hackathon 2026 for Satyamev-Bot and was a ',
    { b: 'Top 10 Finalist' },
    ' at Megathon 2026, IIIT Hyderabad, with SvaraAI.',
  ],
  [
    "I'm open to ", { b: 'research internships and collaborations' },
    ' in computer vision and medical imaging. Please feel free to reach out.',
  ],
];

export const researchInterests = ['Computer Vision', 'Robust Deep Learning under Class Imbalance and Distribution Shift', 'Medical Image Analysis'];

// Newest first. Inline segments follow the same format as bio.
export const news = [
  { date: 'Dec 2026', parts: ["Presented the GOOSE-M2F research poster at TechConnect'26 (ResCon 2026), IIT Bombay."] },
  { date: 'Dec 2026', parts: ['Selected among the Top 14 Finalists at the TrueFoundry Forge-a-thon, Techfest IIT Bombay, with ', { text: 'Payment Run Guard', href: 'https://github.com/Aditya-Lingam-9000/payment-run-guard' }, '.'] },
  { date: 'Dec 2026', parts: ['Achieved Top 8 (Score: 88/100) under Maternal & Early Childhood Nutrition in The India @ 71/100 Challenge, Techfest IIT Bombay, with Poshan Clock.'] },
  { date: 'Oct 2026', parts: ['Top 10 Finalist at ', { text: 'Megathon 2026, IIIT Hyderabad', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7516477167237763072/' }, ' for SvaraAI, an accessible Android dining assistant built on Bhashini.'] },
  { date: 'Oct 2026', parts: ['Ranked 33rd among 695 submissions in the ', 'WACV 2027 UPAR Challenge', ' (Track 2: Attribute-based Person Retrieval).'] },
  { date: 'Aug 2026', parts: ['Received the MacBook Pro Award at the ', { text: 'Build for Good Hackathon 2026', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7496968478638329856/' }, ', among the Top 34 of 3,000+ teams, for Satyamev-Bot.'] },
  { date: 'Aug 2026', parts: ['Placed 18th in the ', 'MICCAI Deep-Breath 2026 UUSIVC Challenge', ' for multi-organ ultrasound analysis.'] },
  { date: 'Aug 2026', parts: ['Placed 16th in the ', 'ECCV 2026 MoCha Challenge', ' on Parkinsonian gait severity prediction.'] },
  { date: 'Jun 2026', parts: [{ text: 'GOOSE-M2F', href: 'https://arxiv.org/abs/2606.15937' }, ' preprint released on arXiv.'] },
  { date: 'May 2026', parts: ['Secured 3rd place in the ', 'ICRA 2026 GOOSE 2D Fine-Grained Semantic Segmentation Challenge', ' with 70.08% composite mIoU.'] },
];

export const education = [
  {
    title: 'B.Tech in Artificial Intelligence and Machine Learning',
    period: 'Jul 2025 – May 2029',
    institution: 'Rajiv Gandhi University of Knowledge Technologies, IIIT Nuzvid',
    details: 'CGPA: 9.2/10',
  },
  {
    title: 'Pre-University Course (PUC)',
    period: '2023 – 2025',
    institution: 'Rajiv Gandhi University of Knowledge Technologies, IIIT Nuzvid',
    details: 'CGPA: 9.8/10',
  },
];

export const skills = [
  { group: 'Programming', items: ['Python', 'Java', 'C'] },
  { group: 'Areas', items: ['Computer Vision', 'Deep Learning', 'Machine Learning', 'AI Engineering', 'LLMs', 'VLMs'] },
  { group: 'Frameworks & Libraries', items: ['PyTorch', 'TensorFlow', 'OpenCV', 'Hugging Face', 'timm', 'CUDA', 'LangChain', 'FastAPI'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'Docker', 'VS Code', 'Kaggle', 'Google Colab', 'TensorBoard', 'Weights & Biases'] },
];

// The updated CV no longer lists languages, so the Home page hides this block while the list is empty.
export const languages = [];

// Badge colour keys: 'robotics' | 'vision' | 'medical' | 'preprint' (muted solid fills, see theme.css).
export const publications = [
  {
    id: 'goose-m2f',
    badge: 'ICRA 2026',
    badgeKind: 'robotics',
    title: 'GOOSE-M2F: Adapting Mask2Former for High-Fidelity, Long-Tailed Fine-Grained Semantic Segmentation in Unstructured Outdoor Terrain',
    url: 'https://arxiv.org/abs/2606.15937',
    authors: ['Jyothiraditya Lingam', 'Nikhileswara Rao Sulake', 'Sai Manikanta Eswar Machara'],
    venue: 'arXiv preprint, 2026 · ICRA 2026 GOOSE 2D Fine-Grained Semantic Segmentation Challenge',
    result: '3rd Place · 70.08% composite mIoU',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2606.15937' },
      { label: 'GitHub Repo', href: 'https://github.com/Aditya-Lingam-9000/GOOSE-M2F' },
      { label: 'Model', href: 'https://huggingface.co/XYZ9843/GOOSE-M2F' },
    ],
    presentation: {
      venue: "TechConnect'26 · ResCon 2026, IIT Bombay",
      date: '16 Dec 2026',
      note: 'Selected for the offline research poster presentation round at VMCC, IIT Bombay.',
      poster: {
        src: 'images/research/goose-m2f-poster.png',
        alt: 'GOOSE-M2F research poster presented at TechConnect 2026, ResCon, IIT Bombay',
        caption: 'Research Poster',
      },
      photos: [
        {
          src: 'images/research/rescon-standee.jpg',
          alt: 'At the ResCon 2026 and TechConnect banner at VMCC, IIT Bombay',
          caption: 'ResCon 2026 · IIT Bombay',
        },
        {
          src: 'images/research/rescon-poster-stand.jpg',
          alt: 'Standing beside the GOOSE-M2F research poster at ResCon 2026, IIT Bombay',
          caption: 'Poster session · VMCC',
        },
        {
          src: 'images/research/rescon-presenting.jpg',
          alt: 'Explaining the GOOSE-M2F architecture during the TechConnect 2026 poster evaluation',
          caption: 'Methodology walkthrough',
        },
        {
          src: 'images/research/rescon-professor.jpg',
          alt: 'Explaining the GOOSE-M2F research poster to an evaluator at ResCon 2026, IIT Bombay',
          caption: 'Poster evaluation',
        },
      ],
    },
  },
];

// Research challenge work, newest first.
export const challenges = [
  {
    id: 'upar-2027',
    domain: 'Computer Vision',
    badge: 'WACV 2027',
    badgeKind: 'vision',
    title: 'Cross-Domain Attribute-Based Person Retrieval',
    challenge: 'RWS 2027 at WACV 2027 - UPAR Challenge, Track 2: Attribute-Based Person Retrieval · 695 total submissions, 79 participants',
    period: 'September 2026 – October 2026',
    result: '33rd among 695 submissions',
    summary: 'Developed a cross-domain person retrieval framework for real-world surveillance datasets, combining visual representations with attribute-aware learning. Applied domain-shift calibration and cascaded re-ranking for fine-grained retrieval across datasets.',
    tags: ['Person Retrieval', 'Domain Shift', 'Attribute Learning', 'Re-ranking'],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/Aditya-Lingam-9000/upar_challenge_26_rws27' },
    ],
  },
  {
    id: 'deep-breath-2026',
    domain: 'Medical AI',
    badge: 'MICCAI 2026',
    badgeKind: 'medical',
    title: 'Unified Multi-Branch Framework for Multi-Organ Ultrasound Analysis',
    challenge: 'Deep-Breath 2026 at MICCAI - Universal UltraSound Image and Video Analysis Challenge (UUSIVC) · 1,137 submissions, 99 participants',
    period: 'June 2026 – August 2026',
    result: '18th Place',
    summary: 'Developed a unified multi-branch framework for multi-organ ultrasound segmentation and diagnostic classification across B-mode images, CEUS clips, and echocardiography video. Combined EfficientNet-B5 + UNet++ segmentation trained with a Dice–Focal–BCE loss, 16-frame temporal pooling for CEUS perfusion classification, and morphological refinement; packaged as a Docker submission.',
    tags: ['Medical Imaging', 'Ultrasound', 'Segmentation', 'UNet++'],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/Aditya-Lingam-9000/uusivc2026' },
    ],
  },
  {
    id: 'mocha-2026',
    domain: 'Medical AI',
    badge: 'ECCV 2026',
    badgeKind: 'vision',
    title: 'Cross-Site Parkinsonian Gait Severity Prediction',
    challenge: 'MoCha 2026: Benchmark and Challenge on Parkinsonian Gait · 1,669 submissions, 113 participants',
    period: 'May 2026 – August 2026',
    result: '16th Place',
    summary: 'Contributed to a cross-site Parkinsonian gait severity prediction pipeline fusing BiGRU/MoMask motion embeddings with engineered biomechanical features. Applied adversarial feature selection and calibrated ensemble learning to generalize across recording sites.',
    tags: ['Gait Analysis', 'Motion Embeddings', 'BiGRU', 'Ensemble Learning'],
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/Aditya-Lingam-9000/MoCha-26' },
    ],
  },
  {
    id: 'goose-2026',
    domain: 'Robotics',
    badge: 'ICRA 2026',
    badgeKind: 'robotics',
    title: 'GOOSE-M2F: Long-Tail-Aware Fine-Grained Semantic Segmentation',
    challenge: 'GOOSE 2D Fine-Grained Semantic Segmentation Challenge · First author, 3-member team',
    period: 'March 2026 – May 2026',
    result: '3rd Place · 70.08% composite mIoU',
    summary: 'Developed GOOSE-M2F, a long-tail-aware Mask2Former (Swin-L) for 64-class outdoor terrain segmentation, adding an ASPP + CBAM refinement module, a high-resolution auxiliary head, and 200 object queries. Tackled class imbalance with distribution-balanced loss, rare-class copy-paste, and class-aware repeat sampling. Achieved 70.08% official composite mIoU; a dense sliding-window inference pipeline with Gaussian blending and multi-scale flip TTA raised the score from 59.51%.',
    tags: ['Semantic Segmentation', 'Mask2Former', 'Long-Tail Learning', 'Robotics'],
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2606.15937' },
      { label: 'GitHub Repo', href: 'https://github.com/Aditya-Lingam-9000/GOOSE-M2F' },
      { label: 'Model', href: 'https://huggingface.co/XYZ9843/GOOSE-M2F' },
    ],
    presentation: {
      venue: "TechConnect'26 · ResCon 2026, IIT Bombay",
      date: '16 Dec 2026',
      note: 'Selected for the offline research poster presentation round at VMCC, IIT Bombay.',
      poster: {
        src: 'images/research/goose-m2f-poster.png',
        alt: 'GOOSE-M2F research poster presented at TechConnect 2026, ResCon, IIT Bombay',
        caption: 'Research Poster',
      },
      photos: [
        {
          src: 'images/research/rescon-standee.jpg',
          alt: 'At the ResCon 2026 and TechConnect banner at VMCC, IIT Bombay',
          caption: 'ResCon 2026 · IIT Bombay',
        },
        {
          src: 'images/research/rescon-poster-stand.jpg',
          alt: 'Standing beside the GOOSE-M2F research poster at ResCon 2026, IIT Bombay',
          caption: 'Poster session · VMCC',
        },
        {
          src: 'images/research/rescon-presenting.jpg',
          alt: 'Explaining the GOOSE-M2F architecture during the TechConnect 2026 poster evaluation',
          caption: 'Methodology walkthrough',
        },
        {
          src: 'images/research/rescon-professor.jpg',
          alt: 'Explaining the GOOSE-M2F research poster to an evaluator at ResCon 2026, IIT Bombay',
          caption: 'Poster evaluation',
        },
      ],
    },
  },
];

// Ranked results, in the order shown on the CV. `rank` + `suffix` drive the large ordinal; `context` is optional.
export const rankings = [
  { rank: '3', suffix: 'rd', place: '3rd Place', event: 'ICRA 2026', badgeKind: 'robotics', name: 'GOOSE 2D Fine-Grained Semantic Segmentation Challenge', metric: '70.08% composite mIoU', note: 'attaining 70.08% official composite mIoU with GOOSE-M2F.' },
  { prefix: 'Top ', rank: '8', place: 'Top 8 (Score: 88/100)', event: 'Techfest, IIT Bombay', badgeKind: 'medical', name: 'The India @ 71/100 Challenge', metric: 'Score: 88/100', note: 'achieved Top 8 under Maternal & Early Childhood Nutrition with Poshan Clock (2-member team).' },
  { prefix: 'Top ', rank: '14', place: 'Top 14 Finalist', event: 'Techfest, IIT Bombay', badgeKind: 'vision', name: 'TrueFoundry Forge-a-thon', metric: 'Finalist', note: 'selected among the Top 14 Finalists for Payment Run Guard, an approval-first supplier payment agent on TrueForge.' },
  { rank: '16', suffix: 'th', place: '16th Place', event: 'ECCV 2026', badgeKind: 'vision', name: 'MoCha Challenge', note: 'for cross-site Parkinsonian gait severity prediction using fused BiGRU/MoMask motion representations and biomechanical features.' },
  { rank: '18', suffix: 'th', place: '18th Place', event: 'Deep-Breath 2026 at MICCAI', badgeKind: 'medical', name: 'UUSIVC Challenge', note: 'for multi-organ ultrasound segmentation and diagnostic classification across B-mode images, CEUS clips, and echocardiography video.' },
  { rank: '33', suffix: 'rd', context: 'of 695 submissions', place: '33rd among 695 Submissions', event: 'WACV 2027', badgeKind: 'vision', name: 'UPAR Challenge', note: 'for cross-domain attribute-based person retrieval across real-world surveillance datasets.' },
];

// Hackathon and competition projects (newest first).
export const hackathons = [
  {
    id: 'forge-a-thon-2026',
    award: 'Top 14 Finalist',
    event: 'TrueFoundry Forge-a-thon · Techfest, IIT Bombay',
    date: '16 Dec 2026',
    title: 'Payment Run Guard: Approval-First Agent on TrueForge',
    summary: 'Built during the IIT Bombay finale (solo). An agent on TrueForge that validates weekly supplier invoices against purchase orders and goods receipts in exact decimal arithmetic, flags duplicates and bank-account-change fraud with file and row evidence, drafts vendor queries in dynamic sub-agents, and pauses for human approval before paying. Scored 13/13 (72/72 decisions) on live agent evaluations and 17/17 on blind rubric packs.',
    tags: ['TrueForge', 'MCP Tools', 'Sub-Agents', 'Human-in-the-Loop', 'Python', 'uv'],
    code: { label: 'GitHub Repo', href: 'https://github.com/Aditya-Lingam-9000/payment-run-guard' },
    media: [
      {
        src: 'images/achievements/forgeathon-presenting.jpg',
        alt: 'Presenting Payment Run Guard during the TrueFoundry Forge-a-thon finale at IIT Bombay',
        caption: 'Finale presentation · IIT Bombay',
      },
      {
        src: 'images/achievements/forgeathon-brief.jpg',
        alt: 'Payment Run Guard one-page technical brief presented at Forge-a-thon',
        caption: 'Technical brief',
      },
      {
        src: 'images/achievements/forgeathon-board.jpg',
        alt: 'TrueFoundry Forge-a-thon competition banner at Techfest, IIT Bombay',
        caption: 'TrueFoundry Forge-a-thon · IIT Bombay',
      },
    ],
  },
  {
    id: 'india-71100-2026',
    award: 'Top 8 · Score: 88/100',
    event: 'The India @ 71/100 Challenge · Techfest, IIT Bombay · Maternal & Early Child Nutrition',
    date: '16 Dec 2026',
    title: 'Poshan Clock: Closed-Loop Escalation for Child Nutrition',
    summary: '2-member team (Team Leader, with Reddi Hema Sundara Veerababu). A closed-loop measurement audit and 7-day escalation workflow built inside existing Anganwadi and Poshan Tracker systems so every at-risk child receives a named owner, verified measurements, and timely medical follow-up.',
    tags: ['Public Health Systems', 'Maternal & Child Nutrition', 'Policy Design', '2-Member Team'],
    media: [
      {
        src: 'images/achievements/poshan-clock-handout.jpg',
        alt: 'Poshan Clock policy and systems handout for Maternal and Early Childhood Nutrition',
        caption: 'Poshan Clock handout',
      },
      {
        src: 'images/achievements/india71100-ranklist.png',
        alt: 'India at 71/100 leaderboard highlighting Team TM-1F8C4C04F3C with score 88/100 (Top 8)',
        caption: 'Selection rank list · Score: 88/100',
      },
      {
        src: 'images/achievements/india71100-team.jpg',
        alt: 'Two-member team beside The India at 71/100 Challenge standee at Techfest, IIT Bombay',
        caption: 'Team at IIT Bombay',
      },
    ],
  },
  {
    id: 'megathon-2026',
    award: 'Top 10 Finalist',
    event: 'Megathon 2026, IIIT Hyderabad · Accessible AI Track',
    date: 'Oct 2026',
    title: 'SvaraAI: Accessible Dining Assistant for Android',
    summary: 'An Android app (Kotlin, Jetpack Compose) that helps visually, hearing-, and speech-impaired diners read menus, check dietary restrictions, and order through speech-to-speech interaction in 6 languages. Integrates Bhashini ASR, translation, and TTS with ML Kit OCR and Llama 3.3 70B for menu and diet reasoning.',
    tags: ['Android', 'Kotlin', 'Jetpack Compose', 'Bhashini', 'ML Kit OCR', 'Llama 3.3 70B'],
    link: { label: 'View Announcement', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7516477167237763072/' },
    code: { label: 'GitHub Repo', href: 'https://github.com/Aditya-Lingam-9000/SvaraAI' },
  },
  {
    id: 'satyamev-bot',
    award: 'MacBook Pro Award',
    event: 'Build for Good Hackathon 2026',
    date: 'Aug 2026',
    title: 'Satyamev-Bot: WhatsApp-Based Agentic RAG Fact-Checker',
    summary: 'Top 34 of 3,000+ teams nationwide. A WhatsApp-based agentic RAG fact-checker that verifies text, screenshot, and voice-note claims in 10 Indian languages plus English, returning a verdict, confidence score, and cited sources. Integrates Whisper ASR and Gemini Vision OCR with a LangChain agent using real-time web search; served via FastAPI and Twilio, containerized with Docker, and auto-deployed to Hugging Face Spaces with GitHub Actions.',
    tags: ['Agentic RAG', 'LangChain', 'Whisper ASR', 'Gemini Vision OCR', 'FastAPI', 'Docker'],
    link: { label: 'View Announcement', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7496968478638329856/' },
    code: { label: 'GitHub Repo', href: 'https://github.com/Aditya-Lingam-9000/SATYAMEV-BOT' },
  },
];

// Research poster presentations (shown on Achievements and linked to Research).
export const presentations = [
  {
    id: 'techconnect-2026',
    badge: "TechConnect'26",
    badgeKind: 'robotics',
    event: 'ResCon 2026 · IRCC & EnPoWER, IIT Bombay',
    date: '16 Dec 2026',
    title: 'GOOSE-M2F: Research Poster Presentation',
    summary: 'Selected for the offline research poster presentation round at VMCC, IIT Bombay, presenting our ICRA 2026 GOOSE-M2F work on long-tailed semantic segmentation in unstructured outdoor terrain.',
    secondary: { label: 'View on Research', to: '/research' },
    media: [
      {
        src: 'images/research/goose-m2f-poster.png',
        alt: 'GOOSE-M2F research poster presented at TechConnect 2026, IIT Bombay',
        caption: 'Research Poster',
      },
      {
        src: 'images/research/rescon-standee.jpg',
        alt: 'At the ResCon 2026 and TechConnect banner at VMCC, IIT Bombay',
        caption: 'ResCon 2026 · IIT Bombay',
      },
      {
        src: 'images/research/rescon-poster-stand.jpg',
        alt: 'Standing beside the GOOSE-M2F research poster at ResCon 2026, IIT Bombay',
        caption: 'Poster session · VMCC',
      },
      {
        src: 'images/research/rescon-presenting.jpg',
        alt: 'Explaining GOOSE-M2F methodology during the poster evaluation at IIT Bombay',
        caption: 'Methodology walkthrough',
      },
      {
        src: 'images/research/rescon-professor.jpg',
        alt: 'Explaining the GOOSE-M2F research poster to an evaluator at ResCon 2026, IIT Bombay',
        caption: 'Poster evaluation',
      },
    ],
  },
];

export const navLinks = [
  { to: '/', label: 'About', num: '01' },
  { to: '/research', label: 'Research', num: '02' },
  { to: '/achievements', label: 'Achievements', num: '03' },
  { to: '/cv', label: 'CV', num: '04' },
];

// Domains used by the Research page filter (must match challenge.domain values).
export const researchDomains = ['Computer Vision', 'Medical AI', 'Robotics'];

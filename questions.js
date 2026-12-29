const TOPICS = [
  { id: 'all', label: 'All Topics', icon: '📚' },
  { id: 'bph_ed', label: 'BPH, ED & Bladder', icon: '🩺' },
  { id: 'prostate_androgens', label: 'Prostate Ca & Androgens', icon: '🧬' },
  { id: 'sti', label: 'STIs & Genital Infections', icon: '🦠' },
  { id: 'fertility_uterotonics', label: 'Fertility, Uterotonics & OCPs', icon: '💊' },
  { id: 'serms', label: 'SERMs (Clomiphene / Tamoxifen / Raloxifene)', icon: '🎯' }
];

const QUESTIONS = [
  {
    id: 'Q1',
    topic: 'bph_ed',
    question: 'State the mechanism of action of tamsulosin, and how does it improve urinary symptoms?',
    answers: [
      'α1 receptor blocker.',
      'Relaxation of bladder neck – prostatic urethra – prostate.'
    ],
    keywords: [
      { label: 'α1 receptor blocker', patterns: ['a1', 'alpha 1', 'alpha-1', 'α1', 'alpha1'] },
      { label: 'Bladder neck relaxation', patterns: ['bladder neck'] },
      { label: 'Prostatic urethra', patterns: ['prostatic urethra', 'urethra'] },
      { label: 'Prostate relaxation', patterns: ['prostate'] }
    ],
    cloze: {
      template: 'Tamsulosin is an ___0___ receptor blocker that causes relaxation of the ___1___, prostatic urethra, and ___2___.',
      blanks: ['α1', 'bladder neck', 'prostate'],
      distractors: ['β3', 'α2', 'detrusor wall']
    },
    mcq: {
      prompt: 'How does tamsulosin improve urinary symptoms in BPH?',
      options: [
        'α1 receptor blocker → relaxation of bladder neck, prostatic urethra & prostate',
        'β3 receptor agonist → bladder wall relaxation during storage phase',
        '5α-reductase inhibitor → shrinks prostate over 6 months',
        'Antimuscarinic → blocks detrusor contraction'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Tamsulosin (MOA)',
      right: 'α1 blocker → relaxes bladder neck, prostatic urethra & prostate'
    },
    examTip: 'Recall all 3 sites relaxed: bladder neck – prostatic urethra – prostate.'
  },
  {
    id: 'Q2',
    topic: 'bph_ed',
    question: 'List the main side effects of tamsulosin.',
    answers: [
      'Floppy iris syndrome.',
      'Retrograde ejaculation doesn’t affect libido.',
      'Orthostatic hypotension.'
    ],
    keywords: [
      { label: 'Floppy iris syndrome', patterns: ['floppy iris', 'iris'] },
      { label: 'Retrograde ejaculation (libido unaffected)', patterns: ['retrograde', 'ejaculation'] },
      { label: 'Orthostatic hypotension', patterns: ['orthostatic', 'hypotension', 'postural'] }
    ],
    cloze: {
      template: 'Main side effects of tamsulosin: ___0___ syndrome, ___1___ (doesn’t affect libido), and ___2___ hypotension.',
      blanks: ['Floppy iris', 'retrograde ejaculation', 'orthostatic'],
      distractors: ['Priapism', 'gynecomastia', 'coronary vasospasm']
    },
    mcq: {
      prompt: 'Which triad lists the main side effects of tamsulosin?',
      options: [
        'Floppy iris syndrome, retrograde ejaculation (doesn’t affect libido), orthostatic hypotension',
        'Dry mouth, acute urine retention, constipation',
        'Priapism, visual disturbance, nasal congestion',
        'Gynecomastia, polycythemia, hepatotoxicity'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Tamsulosin (Side Effects)',
      right: 'Floppy iris syndrome, retrograde ejaculation, orthostatic hypotension'
    },
    examTip: 'Note the key exam caveat: retrograde ejaculation does NOT affect libido.'
  },
  {
    id: 'Q3',
    topic: 'bph_ed',
    question: 'What are the clinical uses of PDE5 inhibitors?',
    answers: [
      'ED.',
      'BPH (Tadalafil).',
      'Pulmonary HTN.'
    ],
    keywords: [
      { label: 'ED', patterns: ['ed', 'erectile'] },
      { label: 'BPH (Tadalafil)', patterns: ['bph', 'tadalafil', 'benign prostatic'] },
      { label: 'Pulmonary HTN', patterns: ['pulmonary', 'phtn', 'pulmonary htn', 'pulmonary hypertension'] }
    ],
    cloze: {
      template: 'Clinical uses of PDE5 inhibitors: ___0___, BPH (specifically ___1___), and ___2___ HTN.',
      blanks: ['ED', 'Tadalafil', 'Pulmonary'],
      distractors: ['Prostate cancer', 'Finasteride', 'Portal']
    },
    mcq: {
      prompt: 'Which PDE5 inhibitor is specifically noted for BPH alongside ED and Pulmonary HTN?',
      options: [
        'Tadalafil',
        'Mirabegron',
        'Alprostadil',
        'Relugolix'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'PDE5 inhibitors (Uses)',
      right: 'ED, BPH (Tadalafil), Pulmonary HTN'
    },
    examTip: '3 uses: ED, BPH (Tadalafil), Pulmonary HTN.'
  },
  {
    id: 'Q4',
    topic: 'bph_ed',
    question: 'Mention the adverse effects of PDE5 inhibitors and the cause of each.',
    answers: [
      'Visual disturbance: inhibition of PDE6.',
      'Affect cardiac contractility.',
      'Hypotension – flushing – nasal congestion (PDE5).',
      'PDE1 inhibition.'
    ],
    keywords: [
      { label: 'Visual disturbance → PDE6', patterns: ['visual', 'pde6', 'pde 6'] },
      { label: 'Cardiac contractility → PDE1', patterns: ['cardiac', 'contractility', 'pde1', 'pde 1'] },
      { label: 'Hypotension / flushing / nasal congestion → PDE5', patterns: ['hypotension', 'flushing', 'nasal', 'pde5', 'pde 5'] }
    ],
    cloze: {
      template: 'PDE5 inhibitor adverse effects: Visual disturbance via ___0___ inhibition; hypotension, flushing & nasal congestion via ___1___; cardiac contractility via ___2___ inhibition.',
      blanks: ['PDE6', 'PDE5', 'PDE1'],
      distractors: ['PDE3', 'PDE4', 'α1']
    },
    mcq: {
      prompt: 'Visual disturbances caused by PDE5 inhibitors are due to inhibition of which enzyme?',
      options: [
        'PDE6',
        'PDE1',
        'PDE5',
        '17α-hydroxylase'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Visual disturbance (PDE5i)',
      right: 'Inhibition of PDE6 (cardiac contractility = PDE1)'
    },
    examTip: 'PDE6 = vision (6 looks like eyes/glasses); PDE1 = 1 heart (cardiac contractility); PDE5 = vessels (hypotension, flushing, nasal congestion).'
  },
  {
    id: 'Q9',
    topic: 'bph_ed',
    question: 'What are the side effects of antimuscarinics, and which is the most serious?',
    answers: [
      'Atropine-like action (dry mouth).',
      'Most serious: acute urine retention.'
    ],
    keywords: [
      { label: 'Atropine-like action (dry mouth)', patterns: ['atropine', 'dry mouth'] },
      { label: 'Most serious: acute urine retention', patterns: ['urine retention', 'urinary retention', 'acute urine'] }
    ],
    cloze: {
      template: 'Antimuscarinics cause ___0___-like action (dry mouth); the most serious side effect is ___1___.',
      blanks: ['Atropine', 'acute urine retention'],
      distractors: ['Floppy iris', 'priapism', 'orthostatic hypotension']
    },
    mcq: {
      prompt: 'What is the MOST serious side effect of antimuscarinics?',
      options: [
        'Acute urine retention',
        'Dry mouth',
        'Floppy iris syndrome',
        'Nasopharyngitis'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Antimuscarinics (Most serious S/E)',
      right: 'Acute urine retention (plus atropine-like dry mouth)'
    },
    examTip: 'Atropine-like (dry mouth) is common; acute urine retention is the MOST serious!'
  },
  {
    id: 'Q10',
    topic: 'bph_ed',
    question: 'What is mirabegron? Mention its action and side effects.',
    answers: [
      'β3 receptor agonist.',
      'Bladder wall relaxation during storage phase.',
      'S/E: HTN – tachycardia – constipation – acute urine retention – UTI – nasopharyngitis.'
    ],
    keywords: [
      { label: 'β3 receptor agonist', patterns: ['b3', 'beta 3', 'beta-3', 'β3', 'beta3'] },
      { label: 'Bladder wall relaxation (storage phase)', patterns: ['bladder wall', 'relaxation', 'storage'] },
      { label: 'HTN & tachycardia', patterns: ['htn', 'hypertension', 'tachycardia'] },
      { label: 'Constipation / AUR / UTI / nasopharyngitis', patterns: ['constipation', 'retention', 'uti', 'nasopharyngitis'] }
    ],
    cloze: {
      template: 'Mirabegron is a ___0___ receptor agonist causing ___1___ during storage phase. S/E include HTN, tachycardia, constipation, ___2___, UTI, and nasopharyngitis.',
      blanks: ['β3', 'bladder wall relaxation', 'acute urine retention'],
      distractors: ['α1', 'prostatic relaxation', 'priapism']
    },
    mcq: {
      prompt: 'Which mechanism describes mirabegron?',
      options: [
        'β3 receptor agonist → bladder wall relaxation during storage phase',
        'α1 receptor blocker → relaxation of bladder neck and prostate',
        'Muscarinic antagonist → atropine-like action',
        '5α-reductase inhibitor → decreases prostate volume'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Mirabegron',
      right: 'β3 agonist → bladder wall relaxation in storage phase; S/E: HTN, tachycardia, UTI'
    },
    examTip: '6 side effects on sheet: HTN – tachycardia – constipation – acute urine retention – UTI – nasopharyngitis.'
  },
  {
    id: 'Q11',
    topic: 'bph_ed',
    question: 'State the indication for 5α-reductase inhibitors in BPH and the time to onset of their effect.',
    answers: [
      'BPH when prostate size >40 gm.',
      'Onset after 6 months.'
    ],
    keywords: [
      { label: 'Prostate size >40 gm', patterns: ['40', '>40', '40 gm', '40g', 'prostate size'] },
      { label: 'Onset after 6 months', patterns: ['6 month', 'six month'] }
    ],
    cloze: {
      template: '5α-reductase inhibitors are indicated in BPH when prostate size is ___0___, with onset of effect after ___1___.',
      blanks: ['>40 gm', '6 months'],
      distractors: ['>20 gm', '6 weeks', '24–48 h']
    },
    mcq: {
      prompt: 'When are 5α-reductase inhibitors indicated in BPH, and when is their onset?',
      options: [
        'Prostate size >40 gm; onset after 6 months',
        'Prostate size >20 gm; onset after 2 weeks',
        'Any prostate size; immediate onset',
        'Prostate size >60 gm; onset after 12 months'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: '5α-reductase inhibitors (BPH)',
      right: 'Prostate size >40 gm; onset after 6 months'
    },
    examTip: 'Two numbers to lock in: >40 gm prostate, 6 months onset.'
  },
  {
    id: 'Q12',
    topic: 'prostate_androgens',
    question: 'How do GnRH analogues such as leuprolide work in prostate cancer, and what is their main disadvantage?',
    answers: [
      'Continuous administration → downregulation of pituitary GnRH receptors.',
      '↓ FSH, LH, androgen secretion.',
      'Main disadvantage: initial increase in androgen levels.'
    ],
    keywords: [
      { label: 'Continuous administration → downregulation', patterns: ['continuous', 'downregulation', 'down-regulation', 'down regulation'] },
      { label: '↓ FSH, LH, androgen secretion', patterns: ['fsh', 'lh', 'androgen'] },
      { label: 'Initial increase in androgen levels', patterns: ['initial increase', 'flare', 'initial rise'] }
    ],
    cloze: {
      template: 'Continuous leuprolide causes ___0___ of pituitary GnRH receptors → ↓ FSH, LH & androgen secretion. Main disadvantage: ___1___.',
      blanks: ['downregulation', 'initial increase in androgen levels'],
      distractors: ['upregulation', 'no initial increase in androgen level', 'hepatotoxicity']
    },
    mcq: {
      prompt: 'What is the main disadvantage of GnRH analogues (like leuprolide) in prostate cancer?',
      options: [
        'Initial increase in androgen levels (before downregulation)',
        'Severe coronary vasospasm',
        'Hepatotoxicity via 1st-pass metabolism',
        'Ovarian hyperstimulation'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'GnRH analogues (Leuprolide)',
      right: 'Continuous → GnRH receptor downregulation (↓ FSH/LH/androgens); initial androgen surge'
    },
    examTip: 'Pulsatile GnRH = induces ovulation (Q30); Continuous GnRH = downregulates receptors for prostate cancer (Q12).'
  },
  {
    id: 'Q13',
    topic: 'prostate_androgens',
    question: 'Name the GnRH receptor antagonists. Their advantage over GnRH analogues?',
    answers: [
      'Relugolix – Degarelix.',
      'No initial increase in androgen level.'
    ],
    keywords: [
      { label: 'Relugolix', patterns: ['relugolix'] },
      { label: 'Degarelix', patterns: ['degarelix'] },
      { label: 'No initial increase in androgen level', patterns: ['no initial', 'no increase', 'without initial', 'no flare'] }
    ],
    cloze: {
      template: 'GnRH receptor antagonists: ___0___ and ___1___. Advantage: ___2___.',
      blanks: ['Relugolix', 'Degarelix', 'no initial increase in androgen level'],
      distractors: ['Leuprolide', 'Abiraterone', 'onset after 6 months']
    },
    mcq: {
      prompt: 'Which drugs are GnRH receptor antagonists, and what is their advantage over GnRH analogues?',
      options: [
        'Relugolix & Degarelix — no initial increase in androgen level',
        'Leuprolide & Nandrolone — oral bioavailability',
        'Clomiphene & Tamoxifen — agonist on bone',
        'Tamsulosin & Finasteride — rapid onset in 24 h'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Relugolix – Degarelix',
      right: 'GnRH antagonists; advantage: no initial increase in androgen level'
    },
    examTip: 'Both end in "-relix" (Relugolix, Degarelix) → NO initial androgen spike!'
  },
  {
    id: 'Q14',
    topic: 'prostate_androgens',
    question: 'Why is prednisolone added to abiraterone acetate?',
    answers: [
      'Because it is a 17α-hydroxylase inhibitor which is responsible for synthesis of androgen + corticosteroids.'
    ],
    keywords: [
      { label: '17α-hydroxylase inhibitor', patterns: ['17', '17a', '17-alpha', '17α', 'hydroxylase'] },
      { label: 'Synthesis of androgen + corticosteroids', patterns: ['androgen', 'corticosteroid', 'cortisol', 'steroid'] }
    ],
    cloze: {
      template: 'Prednisolone is added because abiraterone is a ___0___ inhibitor, which blocks synthesis of ___1___ + ___2___.',
      blanks: ['17α-hydroxylase', 'androgen', 'corticosteroids'],
      distractors: ['5α-reductase', 'progesterone', 'estrogen']
    },
    mcq: {
      prompt: 'Why is prednisolone co-administered with abiraterone acetate?',
      options: [
        'Abiraterone inhibits 17α-hydroxylase, which is responsible for synthesis of both androgens and corticosteroids',
        'Prednisolone prevents first-pass hepatic metabolism of abiraterone',
        'Abiraterone causes acute urine retention and floppy iris syndrome',
        'Prednisolone blocks PDE1 cardiac toxicity'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Abiraterone + Prednisolone',
      right: '17α-hydroxylase inhibitor blocks both androgen + corticosteroid synthesis'
    },
    examTip: '17α-hydroxylase makes BOTH androgens AND corticosteroids, so inhibiting it requires corticosteroid replacement (prednisolone).'
  },
  {
    id: 'Q15',
    topic: 'prostate_androgens',
    question: 'List the adverse effects of testosterone replacement, and the preferred route.',
    answers: [
      'Polycythemia – hepatotoxicity (oral route) – gynecomastia.',
      'Parenteral route (preferred).'
    ],
    keywords: [
      { label: 'Polycythemia', patterns: ['polycythemia'] },
      { label: 'Hepatotoxicity (oral route)', patterns: ['hepatotoxicity', 'liver', 'oral'] },
      { label: 'Gynecomastia', patterns: ['gynecomastia'] },
      { label: 'Parenteral route (preferred)', patterns: ['parenteral', 'injection', 'im'] }
    ],
    cloze: {
      template: 'Testosterone replacement A/E: ___0___, hepatotoxicity (___1___ route), and ___2___. Preferred route: ___3___.',
      blanks: ['Polycythemia', 'oral', 'gynecomastia', 'Parenteral'],
      distractors: ['Priapism', 'IV', 'orthostatic hypotension']
    },
    mcq: {
      prompt: 'What is the preferred route for testosterone replacement, and which adverse effects occur?',
      options: [
        'Parenteral route; A/E: polycythemia, hepatotoxicity (oral), gynecomastia',
        'Oral route; A/E: floppy iris, retrograde ejaculation',
        'IV route; A/E: coronary vasospasm, seizures',
        'Intrauterine route; A/E: endometrial hyperplasia'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Testosterone replacement',
      right: 'Polycythemia, hepatotoxicity (oral), gynecomastia; Parenteral preferred'
    },
    examTip: 'Oral = hepatotoxicity → therefore Parenteral route is preferred!'
  },
  {
    id: 'Q16',
    topic: 'bph_ed',
    question: 'List the most serious adverse effects of alprostadil and how to prevent it.',
    answers: [
      'Priapism.',
      'Use lowest effective dose, not more than one/24 h.'
    ],
    keywords: [
      { label: 'Priapism', patterns: ['priapism'] },
      { label: 'Lowest effective dose', patterns: ['lowest', 'low dose'] },
      { label: 'Not more than one/24 h', patterns: ['24', 'one/24', 'once', '1/24'] }
    ],
    cloze: {
      template: 'Most serious adverse effect of alprostadil: ___0___. Prevention: use ___1___ dose, not more than ___2___.',
      blanks: ['Priapism', 'lowest effective', 'one/24 h'],
      distractors: ['Acute urine retention', 'highest tolerated', 'three/week']
    },
    mcq: {
      prompt: 'How do you prevent priapism (the most serious adverse effect) from alprostadil?',
      options: [
        'Use lowest effective dose, not more than one/24 h',
        'Administer intravenously over 24–48 h',
        'Co-administer prednisolone daily',
        'Avoid in the first trimester only'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Alprostadil (Serious S/E & prevention)',
      right: 'Priapism → lowest effective dose, max 1 per 24 h'
    },
    examTip: 'Alprostadil → Priapism → Lowest effective dose, max 1 / 24 h.'
  },
  {
    id: 'Q17',
    topic: 'sti',
    question: 'What is the medical treatment of uncomplicated gonorrhea?',
    answers: [
      'Single dose of ceftriaxone + azithromycin (single dose) or doxycycline.'
    ],
    keywords: [
      { label: 'Single dose ceftriaxone', patterns: ['ceftriaxone'] },
      { label: 'Azithromycin (single dose) or doxycycline', patterns: ['azithromycin', 'doxycycline'] }
    ],
    cloze: {
      template: 'Uncomplicated gonorrhea: Single dose of ___0___ + ___1___ (single dose) or ___2___.',
      blanks: ['ceftriaxone', 'azithromycin', 'doxycycline'],
      distractors: ['benzathine penicillin', 'metronidazole', 'acyclovir']
    },
    mcq: {
      prompt: 'What is the medical treatment for uncomplicated gonorrhea?',
      options: [
        'Single dose of ceftriaxone + azithromycin (single dose) or doxycycline',
        'Ceftriaxone for 24–48 h then oral cefixime for 7 days',
        'Benzathine penicillin 2.4 MU single dose IM',
        'Oral acyclovir for 10 days'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Uncomplicated gonorrhea',
      right: 'Single dose ceftriaxone + azithromycin (single dose) or doxycycline'
    },
    examTip: 'Uncomplicated = Single-dose ceftriaxone + (single-dose azithromycin OR doxycycline).'
  },
  {
    id: 'Q18',
    topic: 'sti',
    question: 'What is the medical treatment of gonorrhea in pregnancy?',
    answers: [
      'Pregnancy → single dose ceftriaxone + azithromycin.',
      'Baby: single dose ceftriaxone + topical erythromycin (eye).'
    ],
    keywords: [
      { label: 'Pregnancy: single dose ceftriaxone + azithromycin', patterns: ['ceftriaxone', 'azithromycin'] },
      { label: 'Baby: ceftriaxone + topical erythromycin (eye)', patterns: ['baby', 'erythromycin', 'eye', 'topical'] }
    ],
    cloze: {
      template: 'Gonorrhea in pregnancy: single dose ceftriaxone + ___0___. Baby: single dose ceftriaxone + topical ___1___ (eye).',
      blanks: ['azithromycin', 'erythromycin'],
      distractors: ['doxycycline', 'tetracycline', 'penicillin G']
    },
    mcq: {
      prompt: 'In gonorrhea during pregnancy, what is given to mother and baby?',
      options: [
        'Mother: single dose ceftriaxone + azithromycin; Baby: single dose ceftriaxone + topical erythromycin (eye)',
        'Mother: ceftriaxone + doxycycline; Baby: oral cefixime for 7 days',
        'Mother: benzathine penicillin 2 doses; Baby: metronidazole',
        'Mother: oral acyclovir 10 days; Baby: topical acyclovir'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Gonorrhea in pregnancy (+ Baby)',
      right: 'Mom: ceftriaxone + azithromycin; Baby: ceftriaxone + topical erythromycin eye'
    },
    examTip: 'No doxycycline in pregnancy! Azithromycin for mom, topical erythromycin (eye) + ceftriaxone for baby.'
  },
  {
    id: 'Q19',
    topic: 'sti',
    question: 'What is the medical treatment of disseminated gonorrhea?',
    answers: [
      'Ceftriaxone (24–48 h), then cefixime (oral) for 7 days.'
    ],
    keywords: [
      { label: 'Ceftriaxone (24–48 h)', patterns: ['ceftriaxone', '24', '48'] },
      { label: 'Cefixime (oral) for 7 days', patterns: ['cefixime', '7 day', 'seven day'] }
    ],
    cloze: {
      template: 'Disseminated gonorrhea: ___0___ for ___1___, then ___2___ (oral) for 7 days.',
      blanks: ['Ceftriaxone', '24–48 h', 'cefixime'],
      distractors: ['Azithromycin', '10–14 days', 'doxycycline']
    },
    mcq: {
      prompt: 'What is the regimen for disseminated gonorrhea?',
      options: [
        'Ceftriaxone (24–48 h), then oral cefixime for 7 days',
        'Single dose ceftriaxone + single dose azithromycin',
        'Penicillin G 24 MU for 10–14 days',
        'Metronidazole 2 gm single dose'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Disseminated gonorrhea',
      right: 'Ceftriaxone (24–48 h) → oral cefixime for 7 days'
    },
    examTip: 'Disseminated = parenteral Ceftriaxone (24–48 h) step-down to oral Cefixime (7 days).'
  },
  {
    id: 'Q20',
    topic: 'sti',
    question: 'What is the medical treatment of secondary syphilis?',
    answers: [
      'Early → Benzathine penicillin (2.4 MU) single dose IM.',
      'If allergy: doxycycline twice daily for 14 days.'
    ],
    keywords: [
      { label: 'Benzathine penicillin 2.4 MU single dose IM', patterns: ['benzathine', '2.4', 'single dose', 'im'] },
      { label: 'Allergy: doxycycline BID for 14 days', patterns: ['doxycycline', '14', 'twice'] }
    ],
    cloze: {
      template: 'Secondary syphilis (Early): Benzathine penicillin ___0___ single dose IM. If allergy: ___1___ twice daily for ___2___.',
      blanks: ['(2.4 MU)', 'doxycycline', '14 days'],
      distractors: ['(24 MU)', 'azithromycin', '28 days']
    },
    mcq: {
      prompt: 'In secondary syphilis with penicillin allergy, what is the exact alternative?',
      options: [
        'Doxycycline twice daily for 14 days',
        'Doxycycline for 28 days',
        'Desensitization only',
        'Ceftriaxone for 7 days'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Secondary syphilis',
      right: 'Benzathine penicillin 2.4 MU single IM (allergy: doxycycline BID × 14d)'
    },
    examTip: 'Early/Secondary = 1 injection (2.4 MU IM) or 14 days doxycycline. Contrast with Latent = 3 injections or 28 days!'
  },
  {
    id: 'Q21',
    topic: 'sti',
    question: 'What is the medical treatment of latent syphilis?',
    answers: [
      'Benzathine penicillin (2.4 MU) 3 successive weeks → 3 injections.',
      'If allergy: doxycycline 28 days.'
    ],
    keywords: [
      { label: 'Benzathine penicillin 2.4 MU × 3 weeks (3 injections)', patterns: ['benzathine', '2.4', '3 successive', '3 injection', 'three'] },
      { label: 'Allergy: doxycycline 28 days', patterns: ['doxycycline', '28'] }
    ],
    cloze: {
      template: 'Latent syphilis: Benzathine penicillin (2.4 MU) ___0___ → 3 injections. If allergy: doxycycline ___1___.',
      blanks: ['3 successive weeks', '28 days'],
      distractors: ['single dose IM', '14 days', '10–14 days']
    },
    mcq: {
      prompt: 'How is latent syphilis treated (and if penicillin-allergic)?',
      options: [
        'Benzathine penicillin (2.4 MU) 3 successive weeks (3 injections); allergy: doxycycline 28 days',
        'Benzathine penicillin (2.4 MU) single dose IM; allergy: doxycycline 14 days',
        'Penicillin G 24 MU megadose for 10–14 days',
        'Add another dose (2 doses); allergy: desensitize'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Latent syphilis',
      right: 'Benzathine penicillin 2.4 MU × 3 weeks (3 doses) or doxycycline 28d'
    },
    examTip: 'Latent = 3 weekly injections (2.4 MU) or 28 days doxycycline (double the 14 days of early/secondary).'
  },
  {
    id: 'Q22',
    topic: 'sti',
    question: 'What is the medical treatment of neurosyphilis?',
    answers: [
      'Penicillin G, 24 MU injection (megadose) for 10–14 days.'
    ],
    keywords: [
      { label: 'Penicillin G', patterns: ['penicillin g'] },
      { label: '24 MU (megadose)', patterns: ['24', 'megadose'] },
      { label: '10–14 days', patterns: ['10', '14', '10-14', '10–14'] }
    ],
    cloze: {
      template: 'Neurosyphilis: ___0___, ___1___ injection (megadose) for ___2___.',
      blanks: ['Penicillin G', '24 MU', '10–14 days'],
      distractors: ['Benzathine penicillin', '2.4 MU', '28 days']
    },
    mcq: {
      prompt: 'What is the medical treatment of neurosyphilis?',
      options: [
        'Penicillin G, 24 MU injection (megadose) for 10–14 days',
        'Benzathine penicillin 2.4 MU single dose IM',
        'Benzathine penicillin 2.4 MU for 3 successive weeks',
        'Oral doxycycline for 28 days'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Neurosyphilis',
      right: 'Penicillin G 24 MU (megadose) injection for 10–14 days'
    },
    examTip: 'Don’t confuse 2.4 MU (Benzathine) with 24 MU (Penicillin G megadose for neurosyphilis, 10–14 days)!'
  },
  {
    id: 'Q23',
    topic: 'sti',
    question: 'What is the medical treatment of primary syphilis in pregnancy?',
    answers: [
      'Add another dose (2 doses) if allergic: desensitization and continue drug.'
    ],
    keywords: [
      { label: 'Add another dose (2 doses)', patterns: ['another dose', '2 dose', 'two dose'] },
      { label: 'If allergic: desensitization & continue', patterns: ['desensitiz', 'continue'] }
    ],
    cloze: {
      template: 'Primary syphilis in pregnancy: add another dose (___0___); if allergic: ___1___ and continue drug.',
      blanks: ['2 doses', 'desensitization'],
      distractors: ['3 injections', 'switch to doxycycline', '28 days']
    },
    mcq: {
      prompt: 'How do you manage penicillin allergy in primary syphilis during pregnancy?',
      options: [
        'Desensitization and continue penicillin (with 2 doses total)',
        'Switch to doxycycline twice daily for 14 days',
        'Switch to metronidazole 2 gm single dose',
        'Give oral cefixime for 7 days'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Primary syphilis in pregnancy',
      right: '2 doses; if allergic → desensitization and continue drug'
    },
    examTip: 'Pregnancy = 2 doses; if allergic, NEVER use doxycycline → desensitization & continue penicillin!'
  },
  {
    id: 'Q24',
    topic: 'sti',
    question: 'What is the medical treatment of early syphilis in HIV patients?',
    answers: [
      'Treat as late latent → Benzathine penicillin 3 injections or doxycycline for 28 days.'
    ],
    keywords: [
      { label: 'Treat as late latent', patterns: ['late latent', 'latent'] },
      { label: 'Benzathine penicillin 3 injections', patterns: ['benzathine', '3 injection', 'three'] },
      { label: 'Or doxycycline for 28 days', patterns: ['doxycycline', '28'] }
    ],
    cloze: {
      template: 'Early syphilis in HIV patients: treat as ___0___ → Benzathine penicillin ___1___ or doxycycline for ___2___.',
      blanks: ['late latent', '3 injections', '28 days'],
      distractors: ['secondary', 'single dose', '14 days']
    },
    mcq: {
      prompt: 'How is early syphilis treated in HIV patients?',
      options: [
        'Treat as late latent → Benzathine penicillin 3 injections or doxycycline for 28 days',
        'Single dose Benzathine penicillin 2.4 MU IM',
        'Oral acyclovir for 10 days',
        'Penicillin G 24 MU for 10–14 days'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Early syphilis in HIV',
      right: 'Treat as late latent → Benzathine penicillin 3 injections or doxycycline 28d'
    },
    examTip: 'HIV + early syphilis gets upgraded to the late latent regimen (3 injections / 28d doxy).'
  },
  {
    id: 'Q25',
    topic: 'sti',
    question: 'What is the medical treatment of genital herpes?',
    answers: [
      'Oral acyclovir for 10 days.'
    ],
    keywords: [
      { label: 'Oral acyclovir', patterns: ['acyclovir'] },
      { label: 'For 10 days', patterns: ['10 day', 'ten day'] }
    ],
    cloze: {
      template: 'Medical treatment of genital herpes: ___0___ for ___1___.',
      blanks: ['Oral acyclovir', '10 days'],
      distractors: ['Metronidazole', '7 days', '14 days']
    },
    mcq: {
      prompt: 'What is the medical treatment of genital herpes?',
      options: [
        'Oral acyclovir for 10 days',
        'Metronidazole 2 gm single dose',
        'Oral cefixime for 7 days',
        'Doxycycline for 14 days'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Genital herpes',
      right: 'Oral acyclovir for 10 days'
    },
    examTip: 'Short & exact: Oral acyclovir for 10 days.'
  },
  {
    id: 'Q26',
    topic: 'sti',
    question: 'What is the treatment of trichomoniasis, and what is the precaution in pregnancy?',
    answers: [
      'Metronidazole single dose 2 gm.',
      'Failure → 7-day course.',
      'CI in first trimester of pregnancy.'
    ],
    keywords: [
      { label: 'Metronidazole single dose 2 gm', patterns: ['metronidazole', '2 gm', '2g', 'single dose'] },
      { label: 'Failure → 7-day course', patterns: ['7-day', '7 day', 'seven day', 'failure'] },
      { label: 'CI in 1st trimester of pregnancy', patterns: ['first trimester', '1st trimester', 'ci', 'contraindicated'] }
    ],
    cloze: {
      template: 'Trichomoniasis: ___0___ single dose ___1___ (failure → 7-day course). Precaution: ___2___ of pregnancy.',
      blanks: ['Metronidazole', '2 gm', 'CI in first trimester'],
      distractors: ['Acyclovir', '2.4 MU', 'CI in third trimester']
    },
    mcq: {
      prompt: 'What is the treatment and pregnancy precaution for trichomoniasis?',
      options: [
        'Metronidazole 2 gm single dose (failure → 7-day course); CI in first trimester of pregnancy',
        'Oral acyclovir for 10 days; CI in third trimester',
        'Single dose ceftriaxone + azithromycin; safe in all trimesters',
        'Doxycycline for 14 days; desensitize if allergic'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Trichomoniasis',
      right: 'Metronidazole 2 gm single dose (fail → 7d); CI in 1st trimester'
    },
    examTip: '2 gm single dose → if failure, 7-day course → CI in 1st trimester!'
  },
  {
    id: 'Q27',
    topic: 'prostate_androgens',
    question: 'Mention the clinical uses of anabolic steroids.',
    answers: [
      'Osteoporosis in male – chronic debilitating disease – prolonged immobilization – cancer prostate.'
    ],
    keywords: [
      { label: 'Osteoporosis in male', patterns: ['osteoporosis'] },
      { label: 'Chronic debilitating disease', patterns: ['debilitating', 'chronic'] },
      { label: 'Prolonged immobilization', patterns: ['immobilization', 'immobilisation'] },
      { label: 'Cancer prostate', patterns: ['prostate'] }
    ],
    cloze: {
      template: 'Clinical uses of anabolic steroids: ___0___ in male, chronic debilitating disease, ___1___, and ___2___.',
      blanks: ['Osteoporosis', 'prolonged immobilization', 'cancer prostate'],
      distractors: ['Breast cancer', 'endometrial hyperplasia', 'benign prostatic hyperplasia']
    },
    mcq: {
      prompt: 'Which set lists the clinical uses of anabolic steroids on your sheet?',
      options: [
        'Osteoporosis in male – chronic debilitating disease – prolonged immobilization – cancer prostate',
        'ED – BPH – pulmonary HTN',
        'Induction of ovulation – hyperprolactinemia – postpartum hemorrhage',
        'Therapeutic abortion – uterine atony – osteoporosis in females'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Anabolic steroids (Uses)',
      right: 'Male osteoporosis, chronic debilitating disease, prolonged immobilization, cancer prostate'
    },
    examTip: '4 sheet items: Osteoporosis in male – chronic debilitating disease – prolonged immobilization – cancer prostate.'
  },
  {
    id: 'Q28',
    topic: 'prostate_androgens',
    question: 'List the adverse effects of anabolic steroids.',
    answers: [
      'Azoospermia – ↑ lipids – gynecomastia – liver cancer (oral) – male virilization – acne in female – short stature – cholestatic jaundice.'
    ],
    keywords: [
      { label: 'Azoospermia', patterns: ['azoospermia'] },
      { label: '↑ lipids', patterns: ['lipid'] },
      { label: 'Gynecomastia', patterns: ['gynecomastia'] },
      { label: 'Liver cancer (oral) / cholestatic jaundice', patterns: ['liver', 'jaundice', 'cholestatic'] },
      { label: 'Male virilization / acne in female', patterns: ['virilization', 'acne'] },
      { label: 'Short stature', patterns: ['short stature', 'stature'] }
    ],
    cloze: {
      template: 'Anabolic steroid A/E: ___0___, ↑ lipids, gynecomastia, ___1___ (oral), male virilization, acne in female, ___2___, and cholestatic jaundice.',
      blanks: ['Azoospermia', 'liver cancer', 'short stature'],
      distractors: ['Priapism', 'floppy iris', 'endometrial hyperplasia']
    },
    mcq: {
      prompt: 'Which of the following is NOT an adverse effect of anabolic steroids listed in your Q&A?',
      options: [
        'Floppy iris syndrome',
        'Azoospermia & gynecomastia',
        'Liver cancer (oral) & cholestatic jaundice',
        'Short stature & acne in female'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Anabolic steroids (Adverse effects)',
      right: 'Azoospermia, ↑ lipids, gynecomastia, liver cancer, virilization, short stature, cholestatic jaundice'
    },
    examTip: '8 items: Azoospermia, ↑ lipids, gynecomastia, liver cancer (oral), male virilization, acne in female, short stature, cholestatic jaundice.'
  },
  {
    id: 'Q29',
    topic: 'prostate_androgens',
    question: 'Why is nandrolone given by injection and mention one adverse effect?',
    answers: [
      'Extensive 1st-pass metabolism – liver; cannot use oral.'
    ],
    keywords: [
      { label: 'Extensive 1st-pass metabolism (liver)', patterns: ['1st-pass', 'first-pass', 'first pass', '1st pass', 'liver'] },
      { label: 'Cannot use oral', patterns: ['oral', 'cannot'] }
    ],
    cloze: {
      template: 'Nandrolone is given by injection because of ___0___ metabolism in the ___1___; cannot use ___2___.',
      blanks: ['extensive 1st-pass', 'liver', 'oral'],
      distractors: ['renal clearance', 'kidney', 'parenteral']
    },
    mcq: {
      prompt: 'Why must nandrolone be given by injection rather than orally?',
      options: [
        'Extensive 1st-pass metabolism in the liver (cannot use oral)',
        'Causes severe coronary vasospasm if swallowed',
        'Only works topically on the eye',
        'Blocks pituitary GnRH receptors only when IV'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Nandrolone (Injection route)',
      right: 'Extensive 1st-pass liver metabolism; cannot use oral (+ anabolic steroid S/E)'
    },
    examTip: 'Sheet lists: Extensive 1st-pass metabolism – liver; cannot use oral (and if asked an S/E, add any from Q28 like cholestatic jaundice or gynecomastia).'
  },
  {
    id: 'Q30',
    topic: 'fertility_uterotonics',
    question: 'Name the ovulation-inducing agents used in infertility.',
    answers: [
      'Clomiphene citrate – GnRH analogue (pulsatile) – GnRH antagonists.',
      'Bromocriptine in hyperprolactinemia – gonadotropins (LH – FSH – hCG).'
    ],
    keywords: [
      { label: 'Clomiphene citrate', patterns: ['clomiphene'] },
      { label: 'GnRH analogue (pulsatile) & GnRH antagonists', patterns: ['gnrh', 'pulsatile'] },
      { label: 'Bromocriptine (hyperprolactinemia)', patterns: ['bromocriptine', 'hyperprolactinemia'] },
      { label: 'Gonadotropins (LH, FSH, hCG)', patterns: ['gonadotropin', 'lh', 'fsh', 'hcg'] }
    ],
    cloze: {
      template: 'Ovulation-inducing agents: ___0___, GnRH analogue (___1___), GnRH antagonists, ___2___ in hyperprolactinemia, and gonadotropins (LH – FSH – hCG).',
      blanks: ['Clomiphene citrate', 'pulsatile', 'Bromocriptine'],
      distractors: ['Tamoxifen', 'continuous', 'Mifepristone']
    },
    mcq: {
      prompt: 'Which GnRH regimen & dopamine agonist are listed for ovulation induction in infertility?',
      options: [
        'GnRH analogue (pulsatile) and Bromocriptine (in hyperprolactinemia)',
        'GnRH analogue (continuous) and Tamsulosin',
        'Raloxifene and Mifepristone',
        'Abiraterone and Prednisolone'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Ovulation-inducing agents',
      right: 'Clomiphene, pulsatile GnRH analogue, GnRH antagonists, Bromocriptine, LH/FSH/hCG'
    },
    examTip: 'Remember all 5 groups: Clomiphene, pulsatile GnRH analogue, GnRH antagonists, Bromocriptine (hyperprolactinemia), gonadotropins (LH–FSH–hCG).'
  },
  {
    id: 'Q31',
    topic: 'fertility_uterotonics',
    question: 'Why are ergot alkaloids not given intravenously?',
    answers: [
      'Severe vasospasm → coronary vasoconstriction → ↑↑ HTN.',
      'Prevent: IV.'
    ],
    keywords: [
      { label: 'Severe vasospasm', patterns: ['vasospasm'] },
      { label: 'Coronary vasoconstriction', patterns: ['coronary', 'vasoconstriction'] },
      { label: '↑↑ HTN', patterns: ['htn', 'hypertension'] }
    ],
    cloze: {
      template: 'Ergot alkaloids are NOT given IV because they cause severe ___0___ → ___1___ vasoconstriction → ___2___.',
      blanks: ['vasospasm', 'coronary', '↑↑ HTN'],
      distractors: ['vasodilation', 'orthostatic hypotension', 'priapism']
    },
    mcq: {
      prompt: 'Why is the IV route avoided for ergot alkaloids?',
      options: [
        'Severe vasospasm → coronary vasoconstriction → ↑↑ HTN',
        'Extensive 1st-pass liver metabolism',
        'Acute urine retention and dry mouth',
        'Initial surge in androgen levels'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Ergot alkaloids (No IV)',
      right: 'Severe vasospasm → coronary vasoconstriction → ↑↑ HTN'
    },
    examTip: 'Chain: Severe vasospasm → coronary vasoconstriction → ↑↑ HTN → Prevent: IV.'
  },
  {
    id: 'Q32',
    topic: 'fertility_uterotonics',
    question: 'Mention the clinical uses of methylergometrine.',
    answers: [
      'Post-partum Hge – subinvolution of uterus – uterine atony.'
    ],
    keywords: [
      { label: 'Post-partum Hge', patterns: ['post-partum', 'postpartum', 'hge', 'hemorrhage', 'haemorrhage'] },
      { label: 'Subinvolution of uterus', patterns: ['subinvolution'] },
      { label: 'Uterine atony', patterns: ['atony'] }
    ],
    cloze: {
      template: 'Clinical uses of methylergometrine: ___0___, ___1___ of uterus, and ___2___.',
      blanks: ['Post-partum Hge', 'subinvolution', 'uterine atony'],
      distractors: ['Therapeutic abortion', 'osteoporosis', 'ovulation induction']
    },
    mcq: {
      prompt: 'What are the 3 clinical uses of methylergometrine?',
      options: [
        'Post-partum Hge – subinvolution of uterus – uterine atony',
        'Induction of therapeutic abortion – breast cancer – osteoporosis',
        'Ovulation induction – hyperprolactinemia – BPH',
        'Uncomplicated gonorrhea – latent syphilis – herpes'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Methylergometrine (Uses)',
      right: 'Post-partum Hge, subinvolution of uterus, uterine atony'
    },
    examTip: 'All 3 are postpartum uterine contraction needs: Post-partum Hge – subinvolution of uterus – uterine atony.'
  },
  {
    id: 'Q33',
    topic: 'fertility_uterotonics',
    question: 'List the side effects and contraindications of ergot alkaloids.',
    answers: [
      'S/E: seizures – headache (CNS) – ↓ milk production (prolonged use) – HTN – coronary vasospasm – chest pain.',
      'CI: pregnancy – HTN – cardiac patient – IHD – IU route.'
    ],
    keywords: [
      { label: 'CNS: seizures, headache', patterns: ['seizure', 'headache'] },
      { label: '↓ milk production (prolonged use)', patterns: ['milk'] },
      { label: 'HTN / coronary vasospasm / chest pain', patterns: ['htn', 'hypertension', 'vasospasm', 'chest pain'] },
      { label: 'CI: pregnancy, HTN, cardiac/IHD, IU route', patterns: ['pregnancy', 'cardiac', 'ihd', 'iu'] }
    ],
    cloze: {
      template: 'Ergot S/E: seizures, headache (CNS), ___0___ (prolonged use), HTN, coronary vasospasm, chest pain. CI: ___1___, HTN, cardiac patient, ___2___, and IU route.',
      blanks: ['↓ milk production', 'pregnancy', 'IHD'],
      distractors: ['↑ milk production', 'first trimester only', 'osteoporosis']
    },
    mcq: {
      prompt: 'Which set correctly states the contraindications (CI) of ergot alkaloids?',
      options: [
        'Pregnancy – HTN – cardiac patient – IHD – IU route',
        'Oral route – BPH – glaucoma',
        'Osteoporosis – breast cancer – DVT only',
        'First trimester only – liver disease'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Ergot alkaloids (S/E & CI)',
      right: 'S/E: seizures, ↓ milk, HTN, chest pain; CI: pregnancy, HTN, cardiac/IHD, IU'
    },
    examTip: 'Note BOTH special points: ↓ milk production (prolonged use) and IU route in CI (plus IV in Q31).'
  },
  {
    id: 'Q34',
    topic: 'fertility_uterotonics',
    question: 'List the major risks of combined contraceptive pills.',
    answers: [
      'Endometrial hyperplasia (cancer) – breast cancer – DVT – pulmonary embolism.'
    ],
    keywords: [
      { label: 'Endometrial hyperplasia (cancer)', patterns: ['endometrial', 'hyperplasia'] },
      { label: 'Breast cancer', patterns: ['breast'] },
      { label: 'DVT', patterns: ['dvt', 'deep vein'] },
      { label: 'Pulmonary embolism', patterns: ['pulmonary embolism', 'pe', 'embolism'] }
    ],
    cloze: {
      template: 'Major risks of combined contraceptive pills: ___0___ (cancer), ___1___, ___2___, and pulmonary embolism.',
      blanks: ['Endometrial hyperplasia', 'breast cancer', 'DVT'],
      distractors: ['Osteoporosis', 'azoospermia', 'coronary vasospasm']
    },
    mcq: {
      prompt: 'Which 4 major risks are listed for combined contraceptive pills?',
      options: [
        'Endometrial hyperplasia (cancer) – breast cancer – DVT – pulmonary embolism',
        'Priapism – floppy iris – orthostatic hypotension – UTI',
        'Seizures – ↓ milk production – chest pain – IHD',
        'Multiple pregnancy – ovarian hyperstimulation – hot flushes'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Combined contraceptive pills (Risks)',
      right: 'Endometrial hyperplasia (cancer), breast cancer, DVT, pulmonary embolism'
    },
    examTip: '2 cancers (endometrial hyperplasia/cancer, breast cancer) + 2 clots (DVT, pulmonary embolism).'
  },
  {
    id: 'Q35',
    topic: 'serms',
    question: 'Explain the mechanism, uses and adverse effects of clomiphene.',
    answers: [
      'MOA: SERM – blocks estrogen receptors centrally on hypothalamus → ↑ FSH, LH.',
      'Uses: induction of ovulation.',
      'S/E: multiple pregnancy – ovarian hyperstimulation – hot flushes.'
    ],
    keywords: [
      { label: 'SERM blocking hypothalamic estrogen receptors', patterns: ['serm', 'hypothalamus', 'central', 'estrogen receptor'] },
      { label: '↑ FSH, LH', patterns: ['fsh', 'lh'] },
      { label: 'Use: induction of ovulation', patterns: ['ovulation'] },
      { label: 'S/E: multiple pregnancy, OHSS, hot flushes', patterns: ['multiple', 'hyperstimulation', 'hot flush'] }
    ],
    cloze: {
      template: 'Clomiphene MOA: SERM – blocks estrogen receptors centrally on ___0___ → ↑ FSH, LH. Use: ___1___. S/E: ___2___, ovarian hyperstimulation, hot flushes.',
      blanks: ['hypothalamus', 'induction of ovulation', 'multiple pregnancy'],
      distractors: ['breast', 'breast cancer', 'endometrial hyperplasia']
    },
    mcq: {
      prompt: 'How does clomiphene induce ovulation?',
      options: [
        'Blocks estrogen receptors centrally on hypothalamus → ↑ FSH, LH',
        'Agonist on bone, uterus & blood; antagonist on breast',
        'Competitive antagonist of progesterone receptors',
        'Continuous downregulation of pituitary GnRH receptors'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Clomiphene (SERM)',
      right: 'Blocks hypothalamic ER → ↑ FSH/LH; ovulation; S/E: twins, OHSS, hot flushes'
    },
    examTip: 'Clomiphene = Central hypothalamus SERM → ↑ FSH/LH → Ovulation → Twins + OHSS + hot flushes.'
  },
  {
    id: 'Q36',
    topic: 'serms',
    question: 'Explain the mechanism, use and adverse effects of tamoxifen.',
    answers: [
      'MOA: SERM – agonist on bone – uterus – blood; antagonist on breast.',
      'Uses: breast cancer.',
      'S/E: endometrial hyperplasia – DVT – thrombosis – hot flushes.'
    ],
    keywords: [
      { label: 'Agonist on bone, uterus, blood', patterns: ['bone', 'uterus', 'blood'] },
      { label: 'Antagonist on breast', patterns: ['breast'] },
      { label: 'Use: breast cancer', patterns: ['breast cancer'] },
      { label: 'S/E: endometrial hyperplasia, DVT, thrombosis, hot flushes', patterns: ['endometrial', 'dvt', 'thrombosis', 'hot flush'] }
    ],
    cloze: {
      template: 'Tamoxifen MOA: SERM – agonist on bone, ___0___, blood; antagonist on ___1___. Use: breast cancer. S/E: ___2___, DVT, thrombosis, hot flushes.',
      blanks: ['uterus', 'breast', 'endometrial hyperplasia'],
      distractors: ['hypothalamus', 'osteoporosis', 'ovarian hyperstimulation']
    },
    mcq: {
      prompt: 'How does Tamoxifen differ from Raloxifene on the uterus?',
      options: [
        'Tamoxifen is an AGONIST on uterus (causing endometrial hyperplasia); Raloxifene is an ANTAGONIST on uterus',
        'Tamoxifen is an ANTAGONIST on uterus; Raloxifene is an AGONIST on uterus',
        'Both are agonists on breast tissue',
        'Tamoxifen is used only for osteoporosis'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Tamoxifen (SERM)',
      right: 'Agonist: bone/uterus/blood; Antagonist: breast; Use: breast Ca; S/E: endometrial hyperplasia, DVT'
    },
    examTip: 'Tamoxifen = Uterus AGONIST → endometrial hyperplasia! Used in breast cancer.'
  },
  {
    id: 'Q37',
    topic: 'serms',
    question: 'Describe the mechanism, use and side effects of raloxifene.',
    answers: [
      'MOA: SERM – agonist on bone; antagonist on breast – uterus.',
      'Uses: osteoporosis.',
      'S/E: DVT – pulmonary embolism.'
    ],
    keywords: [
      { label: 'Agonist on bone', patterns: ['bone'] },
      { label: 'Antagonist on breast & uterus', patterns: ['breast', 'uterus'] },
      { label: 'Use: osteoporosis', patterns: ['osteoporosis'] },
      { label: 'S/E: DVT, pulmonary embolism', patterns: ['dvt', 'pulmonary embolism', 'embolism'] }
    ],
    cloze: {
      template: 'Raloxifene MOA: SERM – agonist on ___0___; antagonist on ___1___. Use: ___2___. S/E: DVT – pulmonary embolism.',
      blanks: ['bone', 'breast – uterus', 'osteoporosis'],
      distractors: ['uterus', 'hypothalamus', 'breast cancer']
    },
    mcq: {
      prompt: 'What is the mechanism and clinical use of raloxifene?',
      options: [
        'SERM: agonist on bone; antagonist on breast & uterus → Osteoporosis',
        'SERM: agonist on bone, uterus & blood; antagonist on breast → Breast cancer',
        'SERM: central hypothalamic blocker → Ovulation induction',
        'Progesterone antagonist → Therapeutic abortion'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Raloxifene (SERM)',
      right: 'Agonist: bone; Antagonist: breast & uterus; Use: osteoporosis; S/E: DVT, PE'
    },
    examTip: 'Raloxifene = Bone ONLY agonist → Osteoporosis! Antagonist on BOTH breast & uterus (so NO endometrial hyperplasia).'
  },
  {
    id: 'Q38',
    topic: 'fertility_uterotonics',
    question: 'State the mechanism and major use of mifepristone.',
    answers: [
      'Competitive antagonist of progesterone and corticosteroid receptors.',
      'Use: induction of therapeutic abortion (intrauterine fetal death).'
    ],
    keywords: [
      { label: 'Competitive antagonist of progesterone', patterns: ['progesterone'] },
      { label: 'Corticosteroid receptors', patterns: ['corticosteroid', 'glucocorticoid'] },
      { label: 'Therapeutic abortion (IUFD)', patterns: ['abortion', 'intrauterine', 'fetal death'] }
    ],
    cloze: {
      template: 'Mifepristone is a competitive antagonist of ___0___ and ___1___ receptors. Major use: induction of ___2___ (intrauterine fetal death).',
      blanks: ['progesterone', 'corticosteroid', 'therapeutic abortion'],
      distractors: ['estrogen', 'androgen', 'ovulation']
    },
    mcq: {
      prompt: 'Which receptors does mifepristone competitively antagonize?',
      options: [
        'Progesterone and corticosteroid receptors',
        'Estrogen and β3 receptors',
        'GnRH and α1 receptors',
        'PDE5 and PDE6 enzymes'
      ],
      correctIndex: 0
    },
    matchPair: {
      left: 'Mifepristone',
      right: 'Competitive antagonist of progesterone & corticosteroid receptors → therapeutic abortion'
    },
    examTip: 'Don’t forget BOTH receptors: progesterone AND corticosteroid receptors!'
  }
];

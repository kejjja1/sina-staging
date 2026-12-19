/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "biochem-case-struggling-draw",
  "subject": "biochem",
  "lecs": [
   "biochem-preanalytical",
   "biochem-tutorial-1"
  ],
  "title": "A potassium that did not fit the baby",
  "stem": "A 10-month-old boy comes to the emergency department with fever and cough for one week and is treated for pneumonia. The first venous blood draw is difficult because he moves his arms and legs, so two nurses restrain him and a tourniquet is used, and blood is taken partly from a forearm and partly from a foot into a lithium heparin tube and a K3-EDTA tube. Plasma potassium is 6.9 mmol/L (reference 3.5 to 4.5), and reanalysis of the same plasma gives 7.1 mmol/L. His ECG is normal. Estimated free haemoglobin is 0.1 g/L, with no sign of haemolysis. A second sample taken 67 minutes later by an easy and quick collection from the other forearm shows a whole-blood potassium of 3.7 mmol/L.",
  "source": {
   "t": "A case of severe pseudohyperkalaemia due to muscle contraction",
   "j": "Van Elslande J et al. Biochemia Medica, 2020",
   "pub": "Biochemia Medica, 2020",
   "u": "https://biochemia-medica.com/en/journal/30/2/10.11613/BM.2020.021004"
  },
  "dx": "Pseudohyperkalaemia, most likely from potassium released by contracting muscle under venous stasis during a difficult draw. The authors reached it by excluding haemolysis, EDTA contamination, high cell counts and familial pseudohyperkalaemia.",
  "qs": [
   {
    "q": "Which feature of the first result should make the biologist suspect a preanalytical error and ask for an urgent repeat sample?",
    "options": [
     "The repeat measurement on the same plasma gave a slightly different value",
     "A potassium above the life-threatening threshold with a normal ECG, in a sample drawn with restraint and a tourniquet",
     "A potassium above 5.5 mmol/L is always an artefact in an infant",
     "A potassium above 6.5 mmol/L is only dangerous in adults"
    ],
    "why": "The course gives 6.5 mmol/L as the level where the vital prognosis is engaged, with cardiac conduction disturbances. A difficult draw with restraint and a tourniquet is full of known error sources, so a falsely high result is plausible. A normal ECG does not rule out dangerous hyperkalaemia, though. The right response is an urgent, well-taken repeat sample with cardiac monitoring, and treatment while waiting if true hyperkalaemia is clinically likely.",
    "notes": [
     "Rerunning the same plasma only checks the analyser. Both values are high, so the error happened before the analysis.",
     "",
     "Real hyperkalaemia does occur in infants, for example in renal failure. The word always makes this false.",
     "The threshold in the course is not limited to adults."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/24.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 24
     },
     {
      "src": "files/slides/biochem-preanalytical/58.jpg",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 58
     }
    ],
    "answer": 1
   },
   {
    "q": "What does the course recommend about the tourniquet to avoid this kind of error?",
    "options": [
     "Place it 7 to 10 cm above the site, not too tight, release it within 1 minute, and skip it when the vein is visible or palpable",
     "Tighten it firmly, because a loose tourniquet causes haemolysis",
     "Keep it on for the whole draw so that every tube gets the same stasis",
     "Place it right at the puncture point so the vein fills faster"
    ],
    "why": "The slide sets the rules: 7 to 10 cm above the site, not too tight, released at the latest after 1 minute, and not used at all if the vein can be seen or felt. Prolonged stasis raises measured constituents, potassium by 6% in the slide table and some results by up to 10%.",
    "notes": [
     "",
     "Too tight is a cause of error, not a protection against it.",
     "Prolonged stasis is exactly what raises the results.",
     "A tourniquet close to the puncture point is listed as a cause of haemolysis."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/41.jpg",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 41
     },
     {
      "src": "files/slides/biochem-preanalytical/42.jpg",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 42
     }
    ],
    "answer": 0
   },
   {
    "q": "The authors excluded haemolysis. Which findings in this child are listed in the course as patient factors that favour haemolysis of a sample?",
    "options": [
     "Being a boy",
     "A raised white cell count from pneumonia",
     "A fever above 38 degrees",
     "Agitation and difficult small veins needing several punctures"
    ],
    "why": "The course lists the patient condition among causes of haemolysis: agitation, anaemia, stress and small, distal, difficult or multi-punctured veins. A struggling infant drawn from two sites ticks several of these boxes, which is why the free haemoglobin had to be checked.",
    "notes": [
     "Sex is not a haemolysis factor.",
     "A high white count is not a cause of haemolysis in the course.",
     "Fever is not in the course list of haemolysis causes.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/58.jpg",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 58
     },
     {
      "src": "files/slides/biochem-preanalytical/59.jpg",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 59
     }
    ],
    "answer": 3
   },
   {
    "q": "A K3-EDTA tube was also filled. Suppose some K3-EDTA had been carried over into the heparin tube. Which pair of changes would you expect in that heparin plasma?",
    "options": [
     "A falsely high potassium together with a falsely high calcium, because EDTA releases calcium from red cells",
     "A falsely high potassium together with a falsely low calcium, because EDTA complexes calcium",
     "No change at all, because EDTA can only contaminate a sample if blood is poured from one tube into another",
     "A falsely high potassium with no effect on calcium, because EDTA only affects potassium"
    ],
    "why": "The tube order exists to avoid transfer of additives between tubes. The calcium lecture forbids EDTA, citrate and oxalate for calcium because they complex it, and the electrolyte lecture forbids EDTA tubes for potassium because they give a false result. Combining these slide facts, a carry-over would add potassium and pull the measured calcium down, which is why the authors checked for EDTA contamination.",
    "notes": [
     "EDTA binds calcium, it does not release it.",
     "",
     "The order of the tubes is respected precisely to avoid additive transfer during the draw. The word only makes this false.",
     "EDTA complexes calcium, which is why it is forbidden for its assay."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/43.jpg",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 43
     },
     {
      "src": "files/slides/biochem-calcium/20.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 20
     },
     {
      "src": "files/slides/biochem-water/19.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 19
     }
    ],
    "answer": 1
   },
   {
    "q": "If the first tube had simply waited several hours at room temperature before analysis, how would its potassium and glucose have changed?",
    "options": [
     "Potassium would fall and glucose would rise",
     "Both would fall, because cells take up potassium and glucose",
     "Both would stay stable if the tube is kept upright",
     "Potassium would rise and glucose would fall, because cells release potassium and keep consuming glucose"
    ],
    "why": "The course says the delay between sampling and analysis should not exceed 2 hours. Beyond that glucose falls as blood cells consume it, while potassium and transaminases rise as they leave the cells, and the change is faster at 30 degrees than at 4 degrees.",
    "notes": [
     "This is the reverse of what the slide describes.",
     "Potassium moves out of the cells into the serum, not into them.",
     "Keeping tubes upright helps serum separation but does not stop these exchanges.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-preanalytical/54.jpg",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 54
     },
     {
      "src": "files/slides/biochem-preanalytical/55.jpg",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 55
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "biochem-case-high-tsh-racing-heart",
  "subject": "biochem",
  "lecs": [
   "biochem-thyroid",
   "biochem-tutorial-2"
  ],
  "title": "A racing heart and a high TSH",
  "stem": "A 65-year-old man with no past medical history consults for palpitations. He has a diffuse, symmetrically enlarged thyroid, normal eyes and warm moist skin, and the ECG shows sinus tachycardia at 146 bpm. An initial TSH of 9 mU/l led to a diagnosis of hypothyroidism and he was started on levothyroxine. Later tests show TSH 10.15 mU/l (0.27 to 4.2), FT3 7.86 pmol/l (2.58 to 5.44) and FT4 28.63 pmol/l (12 to 22). Anti-thyroid peroxidase antibodies are 4.0 IU/ml (below 9.0).",
  "source": {
   "t": "A Case Report of a Thyrotropin-Secreting Pituitary Macroadenoma",
   "j": "Atwi B et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9400375/"
  },
  "dx": "Central hyperthyroidism from a TSH-secreting pituitary macroadenoma, removed by transsphenoidal surgery. Treatment with somatostatin analogues is beyond the course.",
  "qs": [
   {
    "q": "How do you interpret his thyroid profile?",
    "options": [
     "Peripheral hyperthyroidism, because FT4 is high",
     "A normal profile, because a high TSH always compensates a high FT4",
     "Hyperthyroidism of central origin, because FT4 and FT3 are high while TSH is high instead of suppressed",
     "Peripheral hypothyroidism, because TSH is high"
    ],
    "why": "FT4 makes the positive diagnosis of hyper or hypothyroidism, and TSH locates the fault centrally or peripherally. In peripheral hyperthyroidism the excess T4 exerts negative feedback and TSH falls. Here TSH is high despite high hormones, so the pituitary is driving the gland.",
    "notes": [
     "A peripheral cause would suppress TSH by negative feedback.",
     "TSH rises to correct a low T4, not a high one. A high TSH with high FT4 is not normal.",
     "",
     "In hypothyroidism FT4 would be low, and his is high."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/36.jpg",
      "lec": "Thyroid hormones",
      "n": 36
     },
     {
      "src": "files/slides/biochem-thyroid/17.jpg",
      "lec": "Thyroid hormones",
      "n": 17
     }
    ],
    "answer": 2
   },
   {
    "q": "Why was starting levothyroxine on the basis of the first TSH a mistake?",
    "options": [
     "A TSH alone cannot make the diagnosis, FT4 is needed to know whether the patient is hyper or hypothyroid",
     "TSH is secreted by the hypothalamus and does not reflect thyroid function",
     "Levothyroxine is T3, which has a half-life too short for once daily dosing",
     "Ultrasensitive TSH is only useful for detecting very low values, so a high TSH is meaningless"
    ],
    "why": "The lecture separates the roles of the two tests: FT4 gives the positive diagnosis and TSH the level of the fault. A high TSH reads as peripheral hypothyroidism only if FT4 is low. Treatment with T4 in a patient whose FT4 was already high adds to the excess.",
    "notes": [
     "",
     "TSH is an anterior pituitary hormone.",
     "Levothyroxine is T4, chosen precisely because its one week half-life allows once daily dosing.",
     "TSHus detects small deviations on both sides of the reference values, high ones included."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/36.jpg",
      "lec": "Thyroid hormones",
      "n": 36
     },
     {
      "src": "files/slides/biochem-thyroid/37.jpg",
      "lec": "Thyroid hormones",
      "n": 37
     }
    ],
    "answer": 0
   },
   {
    "q": "Which mechanism explains his goiter?",
    "options": [
     "Autoimmune destruction of the follicles by anti-peroxidase antibodies",
     "Permanent TSH stimulation of the thyroid, which activates every step of hormone synthesis and enlarges the gland",
     "Iodine deficiency with colloid build-up but no hormone synthesis",
     "Anti-TSH receptor antibodies that mimic TSH"
    ],
    "why": "The slides list central hyperthyroidism, for example a pituitary adenoma, as a cause of goiter: TSH stimulates the thyroid permanently, which then over-secretes its hormones. TSH activates all stages of synthesis, from iodine uptake to secretion, via TPO and thyroglobulin synthesis.",
    "notes": [
     "Autoimmune destruction of the gland would lower thyroid hormones, while his are high, and his anti-TPO is negative.",
     "",
     "Iodine deficiency gives goiter with hypothyroidism, while his FT4 is high.",
     "That is Graves disease, where TSH would be suppressed."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/29.jpg",
      "lec": "Thyroid hormones",
      "n": 29
     },
     {
      "src": "files/slides/biochem-thyroid/18.jpg",
      "lec": "Thyroid hormones",
      "n": 18
     }
    ],
    "answer": 1
   },
   {
    "q": "Which actions of thyroid hormones explain his tachycardia and warm moist skin?",
    "options": [
     "Hyperkalaemia from aldosterone excess",
     "Inhibition of growth hormone and of lipolysis",
     "Lower nerve excitability and slower basal metabolism",
     "More adrenergic receptors raising pulse rate, and higher heat production with more oxygen consumption"
    ],
    "why": "Thyroid hormones increase the number of adrenergic receptors, raising pulse rate and systolic pressure, and they increase heat production with oxygen consumption. The hyperthyroid profile on the slides lists tachycardia, heat intolerance and excessive sweating.",
    "notes": [
     "Aldosterone is not involved here.",
     "They act in synergy with GH and increase lipolysis.",
     "Thyroid hormones increase excitability and metabolism.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/23.jpg",
      "lec": "Thyroid hormones",
      "n": 23
     },
     {
      "src": "files/slides/biochem-thyroid/24.jpg",
      "lec": "Thyroid hormones",
      "n": 24
     },
     {
      "src": "files/slides/biochem-thyroid/26.jpg",
      "lec": "Thyroid hormones",
      "n": 26
     }
    ],
    "answer": 3
   },
   {
    "q": "Modern TSH assays target the beta chain of TSH. Why?",
    "options": [
     "The alpha chain is common to TSH, LH, FSH and HCG, so an assay against it could give false positives",
     "Only the beta chain is secreted into the blood",
     "The beta chain carries the iodine atoms of the hormone",
     "The alpha chain is destroyed by deiodinase before it reaches the blood"
    ],
    "why": "TSH has two subunits. The alpha chain is shared by the glycoprotein hormones TSH, LH, FSH and HCG, while the beta chain is specific. The slide states that new assays measure the specific beta part to avoid false positives.",
    "notes": [
     "",
     "Both subunits make up the active hormone.",
     "TSH carries no iodine. Iodine belongs to T3 and T4.",
     "Deiodinase removes iodine from MIT, DIT and T4, not from TSH."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-thyroid/18.jpg",
      "lec": "Thyroid hormones",
      "n": 18
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "biochem-case-salt-wasting-infant",
  "subject": "biochem",
  "lecs": [
   "biochem-steroids",
   "biochem-tutorial-3"
  ],
  "title": "Vomiting and dark genitals at five weeks",
  "stem": "A 35-day-old boy, born at 41 weeks and 4 days by elective caesarean section with a birth weight of 3.1 kg, is brought in with three days of projectile non-bilious vomiting, diarrhoea and less urine. He is lethargic with sunken eyes, a dry mouth and a depressed fontanelle, and weighs 3.0 kg. His genitalia are normal in form but hyperpigmented, darker than his skin. Serum Na+ is 116 meq/l and K+ 6.1 meq/l, and random blood sugar is 75 mg/dl. Ultrasound is normal. 17-hydroxyprogesterone is 405 ng/ml (below 22.0 ng/ml).",
  "source": {
   "t": "Congenital Adrenal Hyperplasia with Salt Wasting Crisis: A Case Report",
   "j": "Khanal D et al. JNMA: Journal of the Nepal Medical Association, 2020",
   "pub": "the Journal of the Nepal Medical Association, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7580480"
  },
  "dx": "Salt-wasting crisis of congenital adrenal hyperplasia, most likely 21-hydroxylase deficiency. Replacement with hydrocortisone and fludrocortisone is beyond the course.",
  "qs": [
   {
    "q": "Which enzyme deficiency best explains the very high 17-hydroxyprogesterone?",
    "options": [
     "Aromatase",
     "11-beta-hydroxylase",
     "17,20-desmolase",
     "21-hydroxylase"
    ],
    "why": "21-hydroxylase acts on 17-OH progesterone on the way to cortisol. When it is missing, the precursor upstream of the block accumulates, which is why 17-OHP is the diagnostic assay in the tutorial.",
    "notes": [
     "Aromatase converts androgens to oestrogens and does not make cortisol or aldosterone.",
     "11-beta-hydroxylase deficiency raises DOC and gives hypertension, not salt wasting.",
     "A 17,20-desmolase block would reduce androgens, not cause a cortisol and aldosterone failure.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/27.jpg",
      "lec": "Steroid hormones",
      "n": 27
     },
     {
      "src": "files/slides/biochem-tutorial-3/12.jpg",
      "lec": "Tutorial 3: steroid hormones",
      "n": 12
     }
    ],
    "answer": 3
   },
   {
    "q": "Which mechanism explains his sodium of 116 and potassium of 6.1?",
    "options": [
     "Excess cortisol causing water retention that dilutes sodium",
     "Lack of aldosterone, so the distal tubule no longer retains sodium or eliminates potassium",
     "Excess DOC acting as a strong mineralocorticoid",
     "Excess adrenal androgens that block the aldosterone receptor"
    ],
    "why": "The deficiency decreases or abolishes both aldosterone and cortisol. Aldosterone normally retains sodium and eliminates potassium in the distal tubule. Without it he loses salt and keeps potassium, giving dehydration attacks that resist rehydration alone.",
    "notes": [
     "Cortisol is low or absent in this disease.",
     "",
     "A strong mineralocorticoid excess would cause sodium retention and hypertension, as in 11-beta-hydroxylase deficiency.",
     "Androgens are not presented as aldosterone antagonists in the course."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/28.jpg",
      "lec": "Steroid hormones",
      "n": 28
     },
     {
      "src": "files/slides/biochem-steroids/44.jpg",
      "lec": "Steroid hormones",
      "n": 44
     }
    ],
    "answer": 1
   },
   {
    "q": "Why are his genitalia hyperpigmented?",
    "options": [
     "Androgens are converted to melanin in the skin",
     "High potassium deposits pigment in the skin",
     "Low cortisol removes negative feedback, ACTH rises, and MSH comes from the same precursor as ACTH",
     "Excess aldosterone stimulates melanocytes"
    ],
    "why": "Without cortisol there is no negative feedback on the anterior pituitary, so ACTH is hypersecreted. ACTH and MSH come from the same precursor, which is the same reason Addison disease causes skin pigmentation.",
    "notes": [
     "Androgens are not melanin precursors.",
     "Potassium does not pigment skin.",
     "",
     "Aldosterone is low here and has no pigmenting action."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/27.jpg",
      "lec": "Steroid hormones",
      "n": 27
     },
     {
      "src": "files/slides/biochem-steroids/58.jpg",
      "lec": "Steroid hormones",
      "n": 58
     },
     {
      "src": "files/slides/biochem-tutorial-3/08.jpg",
      "lec": "Tutorial 3: steroid hormones",
      "n": 8
     }
    ],
    "answer": 2
   },
   {
    "q": "His genitalia are normal in form. What would the same deficiency have caused at birth in a girl?",
    "options": [
     "No visible change, because adrenal androgens only appear at puberty",
     "Ambiguous genitalia from excess oestrogens",
     "Ambiguous external genitalia, from excess adrenal androgens",
     "Turner syndrome"
    ],
    "why": "The block diverts precursors towards adrenal androgens such as DHEA, while ACTH keeps the cortex hyperactive. The slide states that at birth this causes ambiguity of the external genitalia in the girl. In a boy the effect is early virilization rather than ambiguity.",
    "notes": [
     "The androgen excess is present before birth.",
     "The excess hormones are androgens, not oestrogens.",
     "",
     "Turner syndrome is a chromosomal disorder, not an enzyme defect."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/28.jpg",
      "lec": "Steroid hormones",
      "n": 28
     },
     {
      "src": "files/slides/biochem-steroids/63.jpg",
      "lec": "Steroid hormones",
      "n": 63
     }
    ],
    "answer": 2
   },
   {
    "q": "Which set of results fits untreated 21-hydroxylase deficiency?",
    "options": [
     "Low ACTH, low androgens, high cortisol",
     "High ACTH, high androstenedione, low cortisol",
     "Low ACTH, high cortisol, high aldosterone",
     "High cortisol and high aldosterone with low androgens"
    ],
    "why": "The pathology slide summarizes 21-hydroxylase deficiency as increased DHA and androstenedione, decreased cortisol and increased ACTH. A classic trap is the claim that this deficiency raises cortisol and aldosterone, which is false.",
    "notes": [
     "This is the opposite of the summary slide.",
     "",
     "ACTH is high because cortisol is missing.",
     "Cortisol and aldosterone are both low."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-steroids/63.jpg",
      "lec": "Steroid hormones",
      "n": 63
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "biochem-case-teen-headaches-bp",
  "subject": "biochem",
  "lecs": [
   "biochem-adrenal-medulla"
  ],
  "title": "A teenager with pounding headaches",
  "stem": "A 14-year-old boy has had six months of severe headaches and vomiting. The headaches are frontal, throbbing, come in attacks and have worsened over the last two weeks. His blood pressure is 195/130 mmHg, and his ECG and the rest of the examination are normal. Serum metanephrine is below 50 ng/dl (below 95) while serum normetanephrine is above 5000 ng/dl (below 129). In urine, noradrenaline is 7970 μg/g creatinine (5.0 to 53.0), dopamine 772 μg/g creatinine (59.0 to 552) and VMA 46.7 mg/g creatinine (1.0 to 5.6). Potassium is 5.0 mmol/L.",
  "source": {
   "t": "Bilateral Pheochromocytoma and Paraganglioma Tumors Due to Von Hippel-Lindau Syndrome in a 15-Year-Old Boy: A Case Report",
   "j": "Khalaf S et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10676564"
  },
  "dx": "Bilateral phaeochromocytoma with a paraganglioma, due to von Hippel-Lindau syndrome confirmed by genetic testing. The genetic syndrome is beyond the course.",
  "qs": [
   {
    "q": "Which first-line test is recommended when a phaeochromocytoma is suspected?",
    "options": [
     "Plasma adrenaline alone at a random time",
     "24 hour urine dopamine and VMA",
     "Plasma metanephrine and normetanephrine",
     "Plasma neuron-specific enolase"
    ],
    "why": "The slide gives plasma metanephrine and normetanephrine as first intention for phaeochromocytoma, with very good sensitivity and specificity. Urine dopamine and VMA are the first-line tests for neuroblastoma, and NSE is its tumour marker.",
    "notes": [
     "The slide recommends the methoxylated derivatives in plasma, not adrenaline itself.",
     "These are the first-line tests for neuroblastoma.",
     "",
     "NSE is the plasma tumour marker for neuroblastoma."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/19.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 19
     }
    ],
    "answer": 2
   },
   {
    "q": "Normetanephrine is huge while metanephrine is normal. What does this tell you?",
    "options": [
     "The result shows a neuroblastoma, which never makes noradrenaline",
     "The tumour releases mainly noradrenaline, which COMT converts to normetanephrine",
     "The tumour releases mainly adrenaline, which COMT converts to normetanephrine",
     "The tumour lacks COMT, so metanephrines cannot be formed"
    ],
    "why": "COMT methylates circulating catecholamines: adrenaline becomes metanephrine and noradrenaline becomes normetanephrine. A rise confined to normetanephrine, with very high urine noradrenaline, points to a tumour that stops at noradrenaline rather than methylating it further into adrenaline.",
    "notes": [
     "This is a phaeochromocytoma picture, and the word never makes it false anyway.",
     "",
     "Adrenaline gives metanephrine, which is normal here.",
     "Normetanephrine is very high, so COMT is clearly working."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/14.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 14
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/05.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 5
     }
    ],
    "answer": 1
   },
   {
    "q": "Which enzyme step separates his tumour from a typical adult adrenal medulla, where adrenaline makes up most of the secretion?",
    "options": [
     "N-methylation of noradrenaline into adrenaline",
     "Decarboxylation of dopa into dopamine",
     "Hydroxylation of tyrosine into dopa",
     "Beta-hydroxylation of dopamine into noradrenaline"
    ],
    "why": "In adults adrenaline is about 80% of adrenal medulla secretion, and it is made in the last step by methylation of noradrenaline. His tumour makes large amounts of noradrenaline, while his normal metanephrine shows little adrenaline is formed, so that final methylation is what is weak.",
    "notes": [
     "",
     "Decarboxylation works, as dopamine and noradrenaline are made.",
     "Tyrosine hydroxylation must work, since he makes a lot of noradrenaline.",
     "This step works, because noradrenaline is in great excess."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/05.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 5
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/03.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 3
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/14.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 14
     }
    ],
    "answer": 0
   },
   {
    "q": "Which receptor effects best explain a blood pressure of 195/130 mmHg?",
    "options": [
     "Alpha 2 stimulation, which increases noradrenaline release",
     "Inhibition of renin secretion through beta 2 receptors",
     "Alpha 1 vasoconstriction of skin, renal and splanchnic vessels together with beta 1 stimulation of heart rate and contractility",
     "Beta 2 relaxation of vascular smooth muscle in all territories"
    ],
    "why": "Alpha 1 receptors on vessels cause vasoconstriction, and beta 1 receptors raise cardiac rate and force. Catecholamines raise peripheral resistance by constricting inactive territories, so cardiac output and blood pressure rise.",
    "notes": [
     "Alpha 2 stimulation inhibits noradrenaline release.",
     "Beta 2 stimulation increases renin secretion.",
     "",
     "Beta 2 relaxation would lower resistance, and it applies to active territories only."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/09.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 9
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/10.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 10
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/08.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 8
     }
    ],
    "answer": 2
   },
   {
    "q": "His urine VMA is high. Why is VMA the main urinary product of catecholamines?",
    "options": [
     "It is formed only by MAO in nerve endings",
     "It is the storage form of catecholamines in chromaffin vesicles",
     "It is unchanged adrenaline filtered by the kidney",
     "It is the end product after the combined action of COMT and MAO and hepatic conjugation, making up about 80% of urinary metabolites"
    ],
    "why": "The metabolites of COMT and MAO are conjugated in the liver and excreted, and VMA makes up about 80% of urinary elimination, compared with 10 to 15% for methoxylated derivatives and 5% for free catecholamines.",
    "notes": [
     "VMA requires both enzymes, not MAO alone.",
     "Catecholamines are stored as such in vesicles, not as VMA.",
     "Free catecholamines are only about 5% of urinary elimination.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-adrenal-medulla/15.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 15
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "biochem-case-skipped-lunch-syncope",
  "subject": "biochem",
  "lecs": [
   "biochem-insulin"
  ],
  "title": "Fainting after skipping lunch",
  "stem": "An 86-year-old woman has had several fainting episodes, one of which broke her right femur three months earlier. This time paramedics find her unresponsive with a glucose of 38 mg/dL (70 to 99 mg/dL fasting), and she wakes after 50 mL of 50% dextrose. She admits she skipped lunch. During a 72-hour fast her glucose falls to 32 mg/dL with symptoms within 48 hours. Drawn during hypoglycaemia, insulin is 22.05 ulU/mL (1.90 to 23.00 ulU/mL) and C-peptide 3.61 ng/mL (0.78 to 5.19 ng/mL). HbA1c is 4.7% (4 to 5.6%) and a sulfonylurea screen is negative.",
  "source": {
   "t": "Case Report and Literature Review of Insulinoma in the Geriatric Population: An 86-Year-Old Female with Syncope of Unknown Origin",
   "j": "Eichelberger GS et al. Case Reports in Endocrinology, 2020",
   "pub": "Case Reports in Endocrinology, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7383333"
  },
  "dx": "Insulinoma, a 1.5 cm low-grade neuroendocrine tumour of the pancreatic tail, removed by enucleation. The 72-hour fast criteria are beyond the course.",
  "qs": [
   {
    "q": "Her insulin is within the reference range. Why is it still abnormal?",
    "options": [
     "Insulin should be above the range during hypoglycaemia to restore glucose",
     "The reference range applies only to men",
     "Insulin is secreted according to blood glucose, so at a glucose of 32 to 38 mg/dL it should be almost switched off",
     "A value inside the range always excludes an insulin problem"
    ],
    "why": "Insulin is the only hypoglycaemic hormone and is secreted according to nutritional status and glycaemia. A reference range is built on people with normal glucose. In severe hypoglycaemia the right answer is no insulin, so any measurable level is inappropriate.",
    "notes": [
     "Insulin lowers glucose, so more insulin would worsen the hypoglycaemia.",
     "The course gives no sex-specific range for insulin.",
     "",
     "A result must be read against the clinical context. The word always makes this false."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/03.jpg",
      "lec": "Insulin",
      "n": 3
     },
     {
      "src": "files/slides/biochem-insulin/08.jpg",
      "lec": "Insulin",
      "n": 8
     }
    ],
    "answer": 2
   },
   {
    "q": "Why does a C-peptide of 3.61 ng/mL during hypoglycaemia point to insulin made by her own beta cells?",
    "options": [
     "C-peptide is the active part of insulin that lowers glucose",
     "C-peptide is cut from proinsulin and secreted together with insulin by the beta cell, so it rises only when insulin is produced endogenously",
     "C-peptide is released by alpha cells with glucagon",
     "C-peptide is made by the liver in response to low glucose"
    ],
    "why": "In the beta cell a proteinase cleaves proinsulin and releases the C part, so the cell secretes insulin plus C-peptide. Combined with the fact that injected insulin is the hormone alone, a high C-peptide means the insulin comes from her pancreas. That second fact is beyond the course.",
    "notes": [
     "The A and B chains form insulin. C-peptide is the removed connecting part.",
     "",
     "C-peptide is a beta cell product.",
     "C-peptide comes from proinsulin in the beta cell."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/07.jpg",
      "lec": "Insulin",
      "n": 7
     },
     {
      "src": "files/slides/biochem-insulin/06.jpg",
      "lec": "Insulin",
      "n": 6
     }
    ],
    "answer": 1
   },
   {
    "q": "In a normal beta cell, which chain of events stops insulin release when glucose falls?",
    "options": [
     "Less glucose metabolism gives less ATP, K+ channels stay open, the membrane does not depolarize and Ca2+ channels stay closed",
     "Low glucose opens Ca2+ channels and triggers exocytosis",
     "Insulin binds its own receptor and blocks its gene transcription",
     "Low glucose closes K+ channels and depolarizes the cell"
    ],
    "why": "Glucose metabolism raises ATP, which inhibits K+ release and depolarizes the beta cell. Depolarization opens voltage-gated Ca2+ channels, and Ca2+ moves the granules to the membrane. When glucose is low this chain does not start, which her tumour ignores.",
    "notes": [
     "",
     "Ca2+ entry follows depolarization, which needs high glucose.",
     "Autocrine insulin activates transcription of its own gene.",
     "K+ channel closure is driven by ATP from glucose metabolism."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/08.jpg",
      "lec": "Insulin",
      "n": 8
     },
     {
      "src": "files/slides/biochem-insulin/09.jpg",
      "lec": "Insulin",
      "n": 9
     }
    ],
    "answer": 0
   },
   {
    "q": "Why did skipping a meal make her collapse?",
    "options": [
     "Insulin stimulates lipolysis and ketone production, which causes the syncope",
     "Insulin increases hepatic glucose output, which runs out between meals",
     "Without food her C-peptide stops working",
     "Her insulin keeps inhibiting glycogenolysis, gluconeogenesis and the exit of free glucose from the liver, so fasting cannot be covered"
    ],
    "why": "Insulin inhibits gluconeogenesis, glycogenolysis and the release of free glucose from the liver. Between meals these pathways keep glucose up. With unregulated insulin they stay blocked, so a missed meal leads to hypoglycaemia.",
    "notes": [
     "Insulin inhibits lipolysis.",
     "Insulin decreases hepatic glucose output.",
     "C-peptide does not lower or raise glucose in the course.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/10.jpg",
      "lec": "Insulin",
      "n": 10
     },
     {
      "src": "files/slides/biochem-insulin/11.jpg",
      "lec": "Insulin",
      "n": 11
     }
    ],
    "answer": 3
   },
   {
    "q": "What does her HbA1c of 4.7% reflect?",
    "options": [
     "Her glucose at the exact moment of the sample",
     "Glucose over the previous 2 weeks only",
     "Fructosamine, which is the same test",
     "Average glycaemia over the previous 2 to 3 months, here at the low end of normal"
    ],
    "why": "The course repeats HbA1c, measured by HPLC, every 2 to 3 months in diabetes follow-up, while fructosamines, the alternative in haemoglobinopathies, are monitored every 15 days. Each test is repeated over the period it reflects. That HbA1c averages glycaemia over the life of the red cells is beyond the course.",
    "notes": [
     "A single glucose gives the moment. HbA1c integrates months.",
     "That shorter window describes fructosamine, monitored every 15 days.",
     "Fructosamine is a different test based on serum proteins.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-insulin/14.jpg",
      "lec": "Insulin",
      "n": 14
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "biochem-case-pink-milky-blood",
  "subject": "biochem",
  "lecs": [
   "biochem-lipids",
   "biochem-water"
  ],
  "title": "Pink milky blood in a breastfed baby",
  "stem": "A 24-day-old exclusively breastfed infant is brought in with pink urine. The eldest sibling had seizures and pink blood and died within 3 months of birth without a diagnosis. The infant has mild hepatomegaly and no xanthomas, and the blood drawn is pink, milky and viscous. Triglycerides are above 4000 mg/dL by manual testing, and the analyser cannot read total cholesterol, HDL, LDL or the transaminases. Breastfeeding is stopped, the infant is switched to a triglyceride-free diet with added medium-chain triglycerides, and fenofibrate is started. Six weeks later triglycerides are 1338 mg/dL, total cholesterol 170 mg/dL, HDL 12 mg/dL and LDL 38 mg/dL.",
  "source": {
   "t": "Familial chylomicronemia syndrome: a case report",
   "j": "Susheela AT et al. Journal of Medical Case Reports, 2021",
   "pub": "the Journal of Medical Case Reports, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7791813/"
  },
  "dx": "Familial chylomicronaemia syndrome, diagnosed clinically without genetic confirmation. Treatment with medium-chain triglyceride oil and fenofibrate is beyond the course.",
  "qs": [
   {
    "q": "What does a milky serum with a creamy look tell the biologist?",
    "options": [
     "Nothing, because serum appearance has no diagnostic value",
     "An excess of HDL",
     "An excess of chylomicrons",
     "An excess of LDL"
    ],
    "why": "The appearance of the serum must be written in the report. A lactescent serum with a creamy layer corresponds to excess chylomicrons, a cloudy one to excess VLDL or IDL, while a clear serum is normal but does not exclude hypercholesterolaemia.",
    "notes": [
     "The lecture says the appearance must always be reported.",
     "HDL does not make serum milky.",
     "",
     "Excess LDL leaves the serum clear."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/25.jpg",
      "lec": "Exploration of a lipid anomaly",
      "n": 25
     }
    ],
    "answer": 2
   },
   {
    "q": "The milky serum shows chylomicrons that are not being cleared. Which step normally removes the triglycerides of circulating chylomicrons?",
    "options": [
     "Lipoprotein lipase of the capillary endothelium splits them into glycerol and fatty acids",
     "Bile acids in the intestine solubilize them so they can leave the blood",
     "The enterocyte reassembles them into new chylomicrons",
     "Adipocytes take up whole chylomicrons and store them unchanged"
    ],
    "why": "Chylomicrons and VLDL undergo the action of lipoprotein lipase on the capillary endothelium, which degrades their triglycerides into glycerol and fatty acids for energy or storage. When this step fails, chylomicrons accumulate and the serum turns milky. The Fredrickson table lists familial lipoprotein lipase deficiency among the inherited dyslipidaemias.",
    "notes": [
     "",
     "Bile acids act in the intestine before absorption, not on chylomicrons in the blood.",
     "The enterocyte builds chylomicrons, it does not clear them.",
     "Adipocytes store the fatty acids released by the lipase, not whole chylomicrons."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/16.jpg",
      "lec": "Exploration of a lipid anomaly",
      "n": 16
     },
     {
      "src": "files/slides/biochem-lipids/15.jpg",
      "lec": "Exploration of a lipid anomaly",
      "n": 15
     },
     {
      "src": "files/slides/biochem-lipids/30.jpg",
      "lec": "Exploration of a lipid anomaly",
      "n": 30
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does replacing breast milk with a triglyceride-free diet help lower the triglycerides?",
    "options": [
     "Breast milk contains chylomicrons that pass directly into the blood",
     "Fat-free formula stimulates lipoprotein lipase",
     "Formula activates hepatic synthesis of LDL, which carries the triglycerides away",
     "Chylomicrons are built by the enterocyte from dietary triglycerides, so removing them from the diet means fewer chylomicrons to clear"
    ],
    "why": "Dietary triglycerides, over 95% of dietary lipids, are digested and absorbed, then reassembled into chylomicrons by the enterocyte. Chylomicrons are the exogenous, intestinal lipoproteins, so removing dietary triglycerides cuts their supply. That medium-chain triglycerides are absorbed without forming chylomicrons, and the role of fenofibrate, are beyond the course.",
    "notes": [
     "Chylomicrons are made in the infant enterocyte, not absorbed intact.",
     "Nothing in the course says this diet activates the enzyme.",
     "LDL carries mainly cholesterol esters, not triglycerides.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/15.jpg",
      "lec": "Exploration of a lipid anomaly",
      "n": 15
     },
     {
      "src": "files/slides/biochem-lipids/16.jpg",
      "lec": "Exploration of a lipid anomaly",
      "n": 16
     }
    ],
    "answer": 3
   },
   {
    "q": "At six weeks, can the LDL be calculated with the Friedewald formula?",
    "options": [
     "No, because Friedewald can only be used in adults",
     "No, because triglycerides of 1338 mg/dL, that is 13.38 g/l, exceed the 3.5 g/l limit",
     "Yes, as long as HDL is below 0.35 g/l",
     "Yes, because the formula works at any triglyceride level"
    ],
    "why": "Friedewald needs triglycerides below 4 mmol/l or 3.5 g/l. Above that, LDL is measured on an analyser or estimated with the Planella formula, which uses apo B. Converting 1338 mg/dL gives 13.38 g/l, far above the limit.",
    "notes": [
     "The limit in the course concerns triglycerides, not age.",
     "",
     "The condition is about triglycerides, not HDL.",
     "The slide sets a triglyceride limit for the formula."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-lipids/26.jpg",
      "lec": "Exploration of a lipid anomaly",
      "n": 26
     }
    ],
    "answer": 1
   },
   {
    "q": "At diagnosis the analyser could not read several tests. Which interference does the water and electrolyte lecture warn about in such lactescent serum?",
    "options": [
     "A falsely high potassium from the lipids",
     "No interference, lipids only change triglyceride results",
     "A falsely low sodium, a pseudohyponatraemia",
     "A falsely high calcium"
    ],
    "why": "The electrolyte lecture lists hyperlipidaemia with lactescent serum among interferences that can lead to false hyponatraemia. Combined with the lipid lecture, this is one more reason the serum appearance must be reported with the results.",
    "notes": [
     "Lipaemia is not listed as a cause of high potassium.",
     "The analyser failure itself shows that other tests are affected.",
     "",
     "The slides do not link lipaemia to calcium."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/19.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 19
     },
     {
      "src": "files/slides/biochem-lipids/25.jpg",
      "lec": "Exploration of a lipid anomaly",
      "n": 25
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "biochem-case-itching-yellow-eyes",
  "subject": "biochem",
  "lecs": [
   "biochem-hepatic",
   "biochem-tutorial-6"
  ],
  "title": "Itching, yellow eyes and dark urine",
  "stem": "A 49-year-old woman on levothyroxine for Hashimoto hypothyroidism has had intermittent abdominal pain for two months, worse with eating. She reports progressive yellowing of her skin and eyes, itching, dark urine and weight loss. She has icteric sclerae and scratch marks all over her body. Total bilirubin is 4.2 mg/dl (0.2 to 1.2), direct bilirubin 2.8 mg/dl (below 0.2) and alkaline phosphatase 320 IU/L (40 to 150). ALT is 45 IU/L (7 to 56) and AST 38 IU/L (below 40).",
  "source": {
   "t": "Type 1 Autoimmune Pancreatitis Masquerading as Pancreatic Head Carcinoma",
   "j": "Agboola AA et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10662655"
  },
  "dx": "Type 1 autoimmune pancreatitis forming a pancreatic head mass that obstructed the bile duct, first suspected to be cancer. IgG4 disease and its steroid treatment are beyond the course.",
  "qs": [
   {
    "q": "Which syndrome do her liver tests show?",
    "options": [
     "Cytolysis, because bilirubin is high",
     "A mixed picture dominated by cytolysis",
     "Cholestasis, with high ALP and conjugated bilirubin while transaminases are normal",
     "Hepatocellular insufficiency, because ALP is high"
    ],
    "why": "ALP rises in intra and extrahepatic cholestasis, and conjugated bilirubin flows back into the blood when bile cannot drain. With normal ALT and AST there is no cytolysis, which is the reasoning used in tutorial 6.",
    "notes": [
     "Cytolysis is judged on transaminases, which are normal.",
     "The transaminases are normal, so cytolysis does not dominate.",
     "",
     "Insufficiency is judged on albumin, coagulation factors and ammonium, not ALP."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/30.jpg",
      "lec": "Hepatic biochemical exploration",
      "n": 30
     },
     {
      "src": "files/slides/biochem-hepatic/27.jpg",
      "lec": "Hepatic biochemical exploration",
      "n": 27
     },
     {
      "src": "files/slides/biochem-tutorial-6/13.jpg",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 13
     }
    ],
    "answer": 2
   },
   {
    "q": "What is her unconjugated bilirubin, and what does it tell you?",
    "options": [
     "1.4 mg/dl, so the rise is mainly conjugated bilirubin, the type that refluxes in biliary retention",
     "7.0 mg/dl, so the jaundice is from haemolysis",
     "1.4 mg/dl, so the jaundice is mainly free bilirubin",
     "It cannot be calculated from these results"
    ],
    "why": "Unconjugated bilirubin is calculated as total minus conjugated: 4.2 minus 2.8 gives 1.4 mg/dl. Conjugated bilirubin is the form that rises in cholestasis and gives jaundice of skin and mucous membranes.",
    "notes": [
     "",
     "The values must be subtracted, not added.",
     "Conjugated bilirubin is 2.8 of the 4.2, so it dominates.",
     "The slide gives the formula total minus conjugated."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/36.jpg",
      "lec": "Hepatic biochemical exploration",
      "n": 36
     },
     {
      "src": "files/slides/biochem-hepatic/27.jpg",
      "lec": "Hepatic biochemical exploration",
      "n": 27
     }
    ],
    "answer": 0
   },
   {
    "q": "Which mechanism explains her itching?",
    "options": [
     "Free bilirubin deposits in nerve endings",
     "Bile acids that cannot reach the gut flow back into the blood",
     "High transaminases irritate the skin",
     "Vitamin K deficiency"
    ],
    "why": "In cholestasis the constituents of bile flow back into the blood. The slide links the serum rise of bile acids to pruritus, conjugated bilirubin to jaundice and cholesterol to its plasma rise.",
    "notes": [
     "The slide links pruritus to bile acids, not bilirubin.",
     "",
     "Her transaminases are normal.",
     "Vitamin K deficiency causes bleeding."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/27.jpg",
      "lec": "Hepatic biochemical exploration",
      "n": 27
     }
    ],
    "answer": 1
   },
   {
    "q": "ALP is also present in bone. Which test best confirms that her ALP comes from the biliary tree?",
    "options": [
     "Lactate dehydrogenase",
     "Ammonium",
     "Aspartate aminotransferase",
     "Gamma-glutamyl transferase"
    ],
    "why": "GGT is a membrane enzyme like ALP, its circulating form is hepatic, and it is the most sensitive indicator of liver and bile duct disease. In cholestasis both ALP and GGT rise together, which tutorial 6 uses to confirm the jaundice type.",
    "notes": [
     "LDH is found in many tissues and is not specific.",
     "Ammonium explores hepatocellular insufficiency.",
     "AST explores cytolysis and is also in heart and muscle.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/34.jpg",
      "lec": "Hepatic biochemical exploration",
      "n": 34
     },
     {
      "src": "files/slides/biochem-tutorial-6/13.jpg",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 13
     }
    ],
    "answer": 3
   },
   {
    "q": "Which precaution must be taken with her bilirubin sample, and why?",
    "options": [
     "Shake it well, because bilirubin settles with the cells",
     "Draw it into an EDTA tube, because bilirubin binds calcium",
     "Keep it at 37 degrees, because bilirubin precipitates in the cold",
     "Protect it from light, because bilirubin is photo-oxidized and could fall falsely toward normal"
    ],
    "why": "Bilirubin is light sensitive. The longer a tube from a jaundiced patient is left in daylight, the more bilirubin degrades, and the result can wrongly return toward normal. The tube is wrapped, for example in aluminium foil, as soon as it is collected.",
    "notes": [
     "Shaking tubes is discouraged in transport.",
     "Nothing in the course links bilirubin to EDTA.",
     "The course gives light, not cold, as the risk.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-hepatic/36.jpg",
      "lec": "Hepatic biochemical exploration",
      "n": 36
     },
     {
      "src": "files/slides/biochem-preanalytical/56.jpg",
      "lec": "Preanalytical phase of biochemical analyses",
      "n": 56
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "biochem-case-oozing-lip-cut",
  "subject": "biochem",
  "lecs": [
   "biochem-renal",
   "biochem-tutorial-6"
  ],
  "title": "A lip cut that would not stop oozing",
  "stem": "A 27-year-old man with obesity and long-standing uncontrolled hypertension diagnosed at age 13 stopped his blood pressure medicine a year ago. He comes in with fatigue, generalized weakness, a lip cut oozing blood for a week and 25 to 30 lb of weight loss over two months. His blood pressure is 175/99 mm Hg and he looks pale and lethargic. Creatinine is above 37 mg/dL and BUN 228 mg/dL, with sodium 137 mmol/L, potassium 5.0 mmol/L, chloride 98 mmol/L and bicarbonate 9 mmol/L. Phosphorus is 11.7 mg/dL, corrected calcium 7 mg/dL, parathyroid hormone 1,008 pg/mL, uric acid 16.5 mg/dL and haemoglobin 4.7 g/dL. The estimated GFR is below 1.5 mL/min/1.73 m2, and ultrasound shows increased echogenicity and cortical thinning in both kidneys.",
  "source": {
   "t": "Extraordinary Creatinine Level: A Case Report",
   "j": "Asif AA et al. Cureus, 2020",
   "pub": "Cureus, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7357312"
  },
  "dx": "Acute on chronic kidney failure from hypertensive nephrosclerosis, with severe metabolic acidosis, secondary hyperparathyroidism and anaemia, treated by emergency haemodialysis. Uraemic platelet dysfunction as the cause of bleeding is beyond the course.",
  "qs": [
   {
    "q": "Why does the course prefer creatinine to urea to follow glomerular filtration?",
    "options": [
     "Creatinine depends on muscle mass but not on diet, protein intake or hydration, while urea also varies with diuresis and protein catabolism",
     "Creatinine is secreted only by the liver, so it is more specific",
     "Urea is not filtered by the glomerulus",
     "Creatinine must be measured after a protein-rich meal"
    ],
    "why": "Creatinine is a muscle creatine catabolite whose level does not depend on diet, protein intake or hydration, so it reflects GFR. Urea also depends on fluid intake, dietary nitrogen and endogenous protein catabolism, and must be taken fasting.",
    "notes": [
     "",
     "Creatinine comes from muscle, not the liver.",
     "Urea is filtered, but its level depends on other factors too.",
     "Fasting should be moderate for creatinine, and protein loads affect urea."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/05.jpg",
      "lec": "Renal biochemical exploration",
      "n": 5
     },
     {
      "src": "files/slides/biochem-renal/06.jpg",
      "lec": "Renal biochemical exploration",
      "n": 6
     }
    ],
    "answer": 0
   },
   {
    "q": "His estimated GFR is below 1.5 mL/min/1.73 m2. How does the course classify this?",
    "options": [
     "Below 5 ml/min, the kidney can no longer ensure homeostasis and haemodialysis or transplantation is needed",
     "Moderate chronic kidney disease, usually without clinical impact",
     "Severe chronic kidney disease, between 5 and 20 ml/min",
     "Significant chronic kidney disease, between 20 and 50 ml/min"
    ],
    "why": "The course grades chronic kidney failure by creatinine clearance: 50 to 70 moderate, 20 to 50 significant, 5 to 20 severe, and below 5 ml/min the kidney cannot maintain blood homeostasis, so dialysis or transplantation is required. He was dialysed urgently.",
    "notes": [
     "",
     "Moderate is 50 to 70 ml/min.",
     "His value is below even the severe band.",
     "Significant is 20 to 50 ml/min."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/21.jpg",
      "lec": "Renal biochemical exploration",
      "n": 21
     }
    ],
    "answer": 0
   },
   {
    "q": "Using the course formula, what is his anion gap and what does it mean?",
    "options": [
     "35 mmol/L, a raised gap pointing to retained unmeasured anions",
     "25 mmol/L, a normal gap for renal failure",
     "It cannot be calculated without arterial blood gases",
     "12 mmol/L, a normal gap"
    ],
    "why": "The course formula is (Na+ + K+) minus (Cl- + HCO3-), normal 12 plus or minus 2: (137 + 5.0) minus (98 + 9) gives 35 mmol/L. The report gives 30 because it leaves out K+. Tutorial 6 interprets a raised gap the same way, as unmeasured acid anions.",
    "notes": [
     "",
     "The course normal is 12 plus or minus 2, so 25 would already be raised, and the formula gives 35.",
     "The anion gap uses the ionogram, not blood gases.",
     "The formula gives 35, far above normal."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/24.jpg",
      "lec": "Acid-base balance",
      "n": 24
     },
     {
      "src": "files/slides/biochem-tutorial-6/25.jpg",
      "lec": "Tutorial 6: liver and kidney exploration",
      "n": 25
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is his bicarbonate only 9 mmol/L?",
    "options": [
     "The failing kidney loses HCO3- and can no longer secrete NH4+, so fixed acids accumulate",
     "Bicarbonate is consumed by the excess phosphate in bone",
     "His high potassium converts bicarbonate into CO2",
     "He hyperventilates, which destroys bicarbonate"
    ],
    "why": "Bicarbonate falls in chronic renal failure because of HCO3- loss and the reduced ability of the tubules to secrete NH4+. Ammonium normally carries two thirds of the acid load, and each mmol of H+ excreted regenerates a mmol of HCO3-.",
    "notes": [
     "",
     "This is not the mechanism given in the course.",
     "Potassium does not convert bicarbonate.",
     "Hyperventilation is the lung response to acidosis, not its cause."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/10.jpg",
      "lec": "Renal biochemical exploration",
      "n": 10
     },
     {
      "src": "files/slides/biochem-acid-base/18.jpg",
      "lec": "Acid-base balance",
      "n": 18
     }
    ],
    "answer": 0
   },
   {
    "q": "Which mechanism links his low calcium, high phosphorus and very high PTH?",
    "options": [
     "The diseased kidney no longer activates vitamin D, calcium falls, phosphate is retained and the parathyroids are stimulated",
     "Low phosphate excretion is caused by high calcitriol",
     "A parathyroid adenoma secretes PTH, which lowers calcium",
     "Excess calcitonin from the thyroid lowers calcium and raises PTH"
    ],
    "why": "The kidney activates vitamin D. In chronic renal failure serum calcium usually falls, phosphate rises and PTH rises, giving renal osteodystrophy with secondary hyperparathyroidism. Calcitriol is hypercalcaemic, so losing it lowers calcium.",
    "notes": [
     "",
     "Calcitriol is reduced, not raised, in renal failure.",
     "PTH is hypercalcaemic. A primary adenoma would raise calcium.",
     "Calcitonin is not the driver described in the course."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/11.jpg",
      "lec": "Renal biochemical exploration",
      "n": 11
     },
     {
      "src": "files/slides/biochem-calcium/18.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 18
     }
    ],
    "answer": 0
   },
   {
    "q": "Which renal function explains his haemoglobin of 4.7 g/dL, at least in part?",
    "options": [
     "Synthesis of erythropoietin",
     "Synthesis of renin",
     "Excretion of uric acid",
     "Reabsorption of glucose"
    ],
    "why": "Among the endocrine functions of the nephron the slide lists renin, erythropoietin for red cell production and active vitamin D. Loss of erythropoietin production contributes to the anaemia of chronic kidney failure. His report also mentions acute blood loss.",
    "notes": [
     "",
     "Renin regulates blood pressure.",
     "Uric acid retention does not cause anaemia.",
     "Glucose reabsorption is not linked to red cell production."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/04.jpg",
      "lec": "Renal biochemical exploration",
      "n": 4
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "biochem-case-calcium-that-lied",
  "subject": "biochem",
  "lecs": [
   "biochem-spe",
   "biochem-calcium",
   "biochem-tutorial-4"
  ],
  "title": "A high calcium that was not real",
  "stem": "A 47-year-old woman is referred for headache, a 5 kg weight loss over four months and recurrent mild anaemia, with haemoglobin 6.7 mmol/L (7.4 to 9.9). Her sedimentation rate is 43 mm/h (1 to 20). Total plasma protein is 87 g/L (57 to 82) and albumin 34 g/L (34 to 50). Total calcium is 2.90 mmol/L (2.18 to 2.60), but ionized calcium is 1.18 mmol/L (1.10 to 1.30), and PTH is 4.8 pmol/L (2.0 to 9.3). Protein electrophoresis reveals a monoclonal IgG kappa paraprotein at 32 g/L.",
  "source": {
   "t": "Hematologists/Physicians Need to Be Aware of Pseudohypercalcemia in Monoclonal Gammopathy: Lessons from a Case Report",
   "j": "Mennens SFBJ et al. Case Reports in Hematology, 2024",
   "pub": "Case Reports in Hematology, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11347025"
  },
  "dx": "Smouldering myeloma with 50% monoclonal plasma cells in the marrow, and pseudohypercalcaemia caused by calcium binding to the IgG kappa paraprotein. Myeloma staging and treatment are beyond the course.",
  "qs": [
   {
    "q": "Which findings justified asking for a serum protein electrophoresis?",
    "options": [
     "A normal haemoglobin",
     "A high total protein and an unexplained raised sedimentation rate",
     "A low albumin alone",
     "A normal PTH"
    ],
    "why": "The lecture lists the indications for a PEP: high blood protein, unexplained raised sedimentation rate, recurrent infections, bone pain or hypercalcaemia, suspected inflammation and suspected cirrhosis. She had the first two, plus an apparent hypercalcaemia.",
    "notes": [
     "Her haemoglobin is low.",
     "",
     "Her albumin is at the lower limit, and that is not what drove the request.",
     "A normal PTH is not an indication for PEP."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/30.jpg",
      "lec": "Serum protein electrophoresis",
      "n": 30
     },
     {
      "src": "files/slides/biochem-tutorial-4/04.jpg",
      "lec": "Tutorial 4: serum proteins",
      "n": 4
     }
    ],
    "answer": 1
   },
   {
    "q": "What does a narrow-based peak in the gamma zone mean, and which test then identifies it?",
    "options": [
     "A polyclonal rise from infection, typed by CRP",
     "A fibrinogen artefact, confirmed by repeating on plasma",
     "A monoclonal gammopathy, typed by immunofixation with anti-G, A, M, kappa and lambda antibodies",
     "An inflammatory syndrome, confirmed by a rise in alpha 2 globulins"
    ],
    "why": "A narrow-based peak in the gamma fraction is monoclonal, while a polyclonal rise has a dome shape. PEP cannot tell the immunoglobulin type, so immunofixation deposits the serum on six tracks with anti-IgG, IgA, IgM, kappa and lambda antibodies. Her IgG kappa type fits myeloma.",
    "notes": [
     "A polyclonal rise is dome shaped, not narrow.",
     "Fibrinogen appears when plasma is used, so repeating on plasma would add the artefact.",
     "",
     "Inflammation raises alpha 1 and alpha 2, not a narrow gamma peak."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/27.jpg",
      "lec": "Serum protein electrophoresis",
      "n": 27
     },
     {
      "src": "files/slides/biochem-spe/28.jpg",
      "lec": "Serum protein electrophoresis",
      "n": 28
     },
     {
      "src": "files/slides/biochem-spe/29.jpg",
      "lec": "Serum protein electrophoresis",
      "n": 29
     }
    ],
    "answer": 2
   },
   {
    "q": "Why is her total calcium high while her ionized calcium is normal?",
    "options": [
     "Ionized calcium is the bound form, so it cannot rise",
     "PTH is secreted in excess and raises only the total fraction",
     "The ionized calcium is falsely low because of a tourniquet",
     "About half of serum calcium is bound to protein, and the paraprotein binds extra calcium that is counted in the total but is not ionized"
    ],
    "why": "Half of serum calcium is diffusible, mostly ionized, and half is bound to proteins. Any change in protein level changes total calcium. Here the extra calcium sits on the paraprotein, so the total rises while the biologically active ionized fraction stays normal.",
    "notes": [
     "Ionized calcium is the free diffusible form.",
     "Her PTH is normal.",
     "A tourniquet raises total calcium through stasis, it does not lower ionized calcium.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/06.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 6
     },
     {
      "src": "files/slides/biochem-calcium/21.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 21
     }
    ],
    "answer": 3
   },
   {
    "q": "Applying the course correction formula to her result gives 2.90 + (40 minus 34)/40 = 3.05 mmol/L. Why is this misleading here?",
    "options": [
     "The formula is only valid in children",
     "The calculation is wrong and the real corrected value is normal",
     "The formula must use total protein, not albumin",
     "The formula only corrects for albumin, and her excess calcium is bound to an immunoglobulin, so the correction pushes the value further from the truth"
    ],
    "why": "The Parfitt formula adjusts measured calcium to an albumin of 40 g/l. It assumes albumin is the binding protein that varies. In her the abnormal binder is the paraprotein, so the correction raises an already falsely high value while the ionized calcium is normal.",
    "notes": [
     "The course gives no age limit for the formula.",
     "The arithmetic is right. The problem is the assumption behind the formula.",
     "The slide gives both an albumin and a total protein version, so neither is a must, and the protein version is also distorted by her paraprotein.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/21.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-calcium/06.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 6
     }
    ],
    "answer": 3
   },
   {
    "q": "Before analysis, which sample precaution matters for a serum protein electrophoresis?",
    "options": [
     "Use an EDTA tube so that calcium does not interfere",
     "Use a dry tube or one with clot activator, because plasma fibrinogen would show as an extra band near gamma",
     "A haemolysed sample is acceptable because haemoglobin does not migrate",
     "Any delay is fine because proteins are stable for months at room temperature"
    ],
    "why": "PEP is done on serum. Anticoagulated plasma contains fibrinogen, which forms a supernumerary band that can mimic a monoclonal peak in the gamma zone. Haemolysis adds haemoglobin, which splits the alpha 2 fraction.",
    "notes": [
     "An anticoagulant leaves fibrinogen in the sample.",
     "",
     "Haemoglobin migrates and creates an abnormal peak.",
     "Deferred samples are stored at 4 degrees for a limited time."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-spe/07.jpg",
      "lec": "Serum protein electrophoresis",
      "n": 7
     },
     {
      "src": "files/slides/biochem-spe/20.jpg",
      "lec": "Serum protein electrophoresis",
      "n": 20
     },
     {
      "src": "files/slides/biochem-spe/19.jpg",
      "lec": "Serum protein electrophoresis",
      "n": 19
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "biochem-case-chest-pain-after-flu",
  "subject": "biochem",
  "lecs": [
   "biochem-cardiac"
  ],
  "title": "Chest pain ten days after a cold",
  "stem": "A 24-year-old man with no cardiac history had flu-like upper respiratory symptoms 10 days earlier. He presents with a six-hour history of severe stabbing retrosternal pain that began in his sleep and radiates to both arms, worse lying down and eased by sitting up or leaning forward. He has a pulse of 100/min and a mild apical rub, and the ECG shows widespread mild ST elevation, concave in the anterolateral leads, with some PR segment depression. Troponin I is 13,564 ng/L at 0 h, 15,129 ng/L at 3 h and 12,840 ng/L after more than 24 h (below 19.8 ng/L). NT-proBNP is 454 pg/mL (below 400), CRP 78 mg/L (0 to 8) and creatinine 64 µmol/L (60 to 105).",
  "source": {
   "t": "A Young Male Presenting With Chest Pain, Elevated Troponin Levels, and a Clinical Dilemma: A Case Report",
   "j": "Omodara AB et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10783203"
  },
  "dx": "Myopericarditis, with acute coronary syndrome excluded by cardiac MRI. Treatment with naproxen and colchicine is beyond the course.",
  "qs": [
   {
    "q": "Why do clinicians measure troponin rather than CK, AST or LDH in a chest pain like his?",
    "options": [
     "Cardiac troponins T and I have heart-specific isoforms, while the old markers are found in other tissues",
     "Troponin C is specific to the heart",
     "CK and AST cannot rise in heart disease",
     "Troponin is the only marker that rises within minutes"
    ],
    "why": "The old markers, CPK, CK-MB, AST and LDH, are not specific for infarction. Troponin T and I each have a cardiac isoform, cTnT and cTnI, which gives higher specificity. Troponin C has a single isoform common to all striated muscle.",
    "notes": [
     "",
     "Troponin C is common to all striated muscles and has no diagnostic interest.",
     "AST does rise in myocardial infarction, but it is not specific.",
     "Even the hypersensitive test rises only after about 2 hours."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/05.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 5
     },
     {
      "src": "files/slides/biochem-cardiac/07.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 7
     }
    ],
    "answer": 0
   },
   {
    "q": "His troponin is very high but his coronary disease was excluded. How is that possible?",
    "options": [
     "Troponin rises in non-ischaemic heart muscle injury such as myocarditis and in pericarditis, not only in acute coronary syndrome",
     "His troponin is raised by kidney failure",
     "A raised troponin always means myocardial infarction, so the MRI must be wrong",
     "Troponin rises in any viral infection without heart involvement"
    ],
    "why": "The slide lists rises outside acute coronary syndrome: non-ischaemic myocardial attacks like myocarditis and drug toxicity, and other heart diseases such as pericarditis. Troponin is specific to the heart, not to infarction, so it must be read with the pain and ECG.",
    "notes": [
     "",
     "His creatinine is normal.",
     "The word always makes this false. The course lists other causes.",
     "The course ties the rise to heart involvement, not to any infection."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/07.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 7
     },
     {
      "src": "files/slides/biochem-cardiac/04.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 4
     }
    ],
    "answer": 0
   },
   {
    "q": "His troponin is still 12,840 ng/L after more than 24 hours. Is that expected?",
    "options": [
     "No, a persisting troponin proves a new event",
     "Yes, cTnI stays high for 75 to 140 hours, which allows the course of the injury to be followed",
     "Yes, because troponin I stays high for more than ten days in every patient",
     "No, troponin returns to normal within 12 hours"
    ],
    "why": "After myocardial injury troponins peak around the 14th hour and stay high for 75 to 140 hours for cTnI and more than ten days for cTnT. This lets clinicians monitor the evolution.",
    "notes": [
     "Persistence is the expected kinetics.",
     "",
     "More than ten days is the cTnT figure, and always is too absolute.",
     "The plasma peak is only around the 14th hour."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/06.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 6
     }
    ],
    "answer": 1
   },
   {
    "q": "If his troponin is followed over the next days, what does the course advise?",
    "options": [
     "Use a non-hypersensitive test, because it detects earlier rises",
     "Switch between laboratories to confirm each result",
     "Keep measuring in the same laboratory, because troponin assays are not standardized",
     "Change from troponin I to troponin T halfway through"
    ],
    "why": "Troponin assays are not standardized, so patients should be monitored with this parameter in the same laboratory. The hypersensitive test is positive about 2 hours after pain, against 4 hours for the classic test.",
    "notes": [
     "The hypersensitive test is the earlier one.",
     "Different laboratories give non-comparable values.",
     "",
     "The course says to keep the same assay and laboratory."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/08.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 8
     }
    ],
    "answer": 2
   },
   {
    "q": "Can his CRP of 78 mg/L be used to grade his long-term cardiovascular risk?",
    "options": [
     "Yes, any CRP above 10 mg/l means high cardiovascular risk",
     "Yes, because CRP comes from the heart",
     "No, ultrasensitive CRP grades risk only when a low concentration below 10 mg/l persists after inflammation has settled",
     "No, because CRP is not produced in inflammation"
    ],
    "why": "CRP is an acute phase protein from the liver, rising 6 to 7 hours after inflammation starts, peaking at 48 to 72 hours and normalizing within a week. Only a persisting low concentration, below 10 mg/l and measured by the ultrasensitive test, is read as cardiovascular risk.",
    "notes": [
     "His value reflects acute inflammation, not baseline risk.",
     "CRP is made mainly by the liver.",
     "",
     "CRP is the classic acute phase protein of inflammation."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-cardiac/11.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 11
     },
     {
      "src": "files/slides/biochem-cardiac/12.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 12
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "biochem-case-stones-and-pancreatitis",
  "subject": "biochem",
  "lecs": [
   "biochem-calcium"
  ],
  "title": "Kidney stones and a second pancreatitis",
  "stem": "A man with occasional alcohol use and recurrent kidney stones is admitted with his second episode of pancreatitis in four months, with epigastric pain, nausea and vomiting. CT shows pancreatitis and stones in both kidneys. Total calcium is 12.9 mg/dL (9 to 11), albumin 4.5 g/dL (3.7 to 5.3) and phosphorus 2.2 mg/dL (2.5 to 5.0). Intact PTH is 105.9 pg/mL (18.5 to 88.0), 25-OH vitamin D 11.22 ng/mL and alkaline phosphatase 204.0 U/L (50.0 to 136.0). Creatinine is 0.68 mg/dL and the urine calcium to creatinine ratio is 0.32 (below 0.14).",
  "source": {
   "t": "Unveiling the hidden culprit: Parathyroid adenoma induced recurrent renal calculus and pancreatitis, a case report",
   "j": "Pandit AK et al. Clinical Case Reports, 2024",
   "pub": "Clinical Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11300816"
  },
  "dx": "Primary hyperparathyroidism from a right parathyroid adenoma, removed surgically, with hypercalcaemia, recurrent kidney stones and pancreatitis. The link between hypercalcaemia and pancreatitis is beyond the course.",
  "qs": [
   {
    "q": "Which pattern do his calcium, phosphorus and PTH show?",
    "options": [
     "Excess calcitriol, because calcium is high",
     "A normal response of PTH to high calcium",
     "Primary hyperparathyroidism, because PTH is high together with high calcium and low phosphorus",
     "Secondary hyperparathyroidism of renal failure"
    ],
    "why": "PTH is hypercalcaemic and hypophosphataemic. A high PTH with high calcium and low phosphorus means the parathyroid secretes despite hypercalcaemia. In renal failure calcium falls and phosphorus rises, and his creatinine is normal.",
    "notes": [
     "Calcitriol is hypercalcaemic and hyperphosphataemic, so phosphorus would not be low.",
     "High calcium should suppress PTH, not raise it.",
     "",
     "Renal failure gives low calcium and high phosphorus."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/16.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 16
     },
     {
      "src": "files/slides/biochem-renal/11.jpg",
      "lec": "Renal biochemical exploration",
      "n": 11
     }
    ],
    "answer": 2
   },
   {
    "q": "How does PTH produce his low phosphorus?",
    "options": [
     "It converts phosphorus into calcium in bone",
     "It acts on phosphorus in the opposite direction to calcium, increasing its urinary loss",
     "It stores phosphorus in the thyroid",
     "It blocks intestinal absorption of phosphorus only"
    ],
    "why": "On calcium PTH activates bone decalcification, intestinal absorption and renal reabsorption. The slide states that its action on phosphorus at these three tissues is inverse, with increased urinary output, so the net effect is hypophosphataemia.",
    "notes": [
     "Ions are not converted into each other.",
     "",
     "The thyroid does not store phosphorus.",
     "The slide describes the renal effect as the key output, not a purely intestinal block."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/16.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 16
     }
    ],
    "answer": 1
   },
   {
    "q": "His albumin is 4.5 g/dL. Does it explain the high calcium?",
    "options": [
     "Yes, a high albumin binds more calcium and raises the total",
     "Yes, albumin below 40 g/l always raises corrected calcium",
     "It cannot be judged without a urine calcium",
     "No, albumin is normal, so the Parfitt correction barely changes the value and the hypercalcaemia is real"
    ],
    "why": "Half of serum calcium is protein bound, so total calcium must be read against albumin. His albumin of 4.5 g/dL, that is 45 g/l, is normal. The Parfitt correction, adding (40 minus albumin)/40 in mmol/l, even lowers his value slightly, by 0.125 mmol/l. His 12.9 mg/dL, that is 129 mg/l, stays far above the 85 to 105 mg/l reference.",
    "notes": [
     "His albumin is normal.",
     "His albumin is above 40, and always is too absolute.",
     "The serum values are enough to judge the albumin effect.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/21.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-calcium/20.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 20
     }
    ],
    "answer": 3
   },
   {
    "q": "Why does a high blood calcium lead to more calcium in his urine and to stones?",
    "options": [
     "When calcaemia is high, only about half of filtered calcium is reabsorbed, so calciuria rises",
     "Bound calcium is filtered more easily than ionized calcium",
     "PTH blocks glomerular filtration of calcium",
     "Calcitonin forces calcium into the urine"
    ],
    "why": "Only ultrafiltrable calcium is filtered, and normally 95% of it is reabsorbed. Calciuria depends on calcaemia: when it is low all filtered calcium is reabsorbed, when it is high only half. Urinary calcium is measured to explore the risk of kidney stones.",
    "notes": [
     "",
     "Protein-bound calcium is not filtered.",
     "Filtration of calcium continues. PTH increases tubular reabsorption.",
     "Calcitonin is not the mechanism described."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/08.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 8
     },
     {
      "src": "files/slides/biochem-renal/16.jpg",
      "lec": "Renal biochemical exploration",
      "n": 16
     }
    ],
    "answer": 0
   },
   {
    "q": "Which sampling rule applies to his calcium measurement?",
    "options": [
     "Any anticoagulant tube, because calcium is stable",
     "Fasting morning sample, tourniquet not too tight or long, no EDTA, citrate or oxalate tube",
     "A long tightly applied tourniquet to fill the vein",
     "Afternoon sample after a dairy meal"
    ],
    "why": "The slide asks for a morning fasting sample. Prolonged venous stasis raises proteins and therefore calcium at the sampling site. EDTA, citrate and oxalate complex calcium and are forbidden.",
    "notes": [
     "These anticoagulants complex calcium.",
     "",
     "Stasis falsely raises calcium.",
     "The sample is taken fasting in the morning."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-calcium/20.jpg",
      "lec": "Calcium-phosphate balance",
      "n": 20
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "biochem-case-bronze-skin",
  "subject": "biochem",
  "lecs": [
   "biochem-iron"
  ],
  "title": "Bronze skin and a raised bilirubin",
  "stem": "A 68-year-old man is admitted for a raised bilirubin lasting more than 3 months. He has smoked 10 cigarettes a day for 40 years, drinks 100 g of alcohol a day, and denies taking oral iron or receiving transfusions. His skin is bronzed all over, with hyperpigmentation in the skin folds of the limbs and slight scleral jaundice. Serum iron is 40 μmol/L, ferritin 1550 μg/L, transferrin 136 mg/dL and transferrin saturation 97.5%. ALT is 41 U/L and AST 46 U/L. A liver biopsy stained with Prussian blue shows grade 4+ iron in hepatocytes.",
  "source": {
   "t": "Hereditary hemochromatosis caused by a C282Y/H63D mutation in the HFE gene: A case report",
   "j": "Li D et al. Heliyon, 2024",
   "pub": "Heliyon, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10979142"
  },
  "dx": "Hereditary haemochromatosis with liver iron overload, in a C282Y/H63D compound heterozygote of the HFE gene, treated by repeated phlebotomy. The genotype details are beyond the course.",
  "qs": [
   {
    "q": "How do you read his iron profile?",
    "options": [
     "Iron deficiency, because transferrin is low",
     "Inflammatory anaemia, because ferritin is high and iron low",
     "A normal profile for a drinker",
     "Iron overload: high serum iron, low transferrin, very high saturation and high ferritin"
    ],
    "why": "The slide lists the biology of primary haemochromatosis: serum iron significantly increased, transferrin reduced and transferrin saturation very high, with ferritin rising in advanced stages. Against the course references, his iron of 40 μmol/L is above 10 to 30, his transferrin of 136 mg/dL, that is 1.36 g/l, is below 2.4 to 3.8, and his ferritin is far above 30 to 300. The course confirms haemochromatosis with a saturation above 45% and ferritin above 300 μg/L in men. The course formula applied to his iron and transferrin gives even more than the 97.5% the report gives, so either way the saturation is far above 45%.",
    "notes": [
     "In deficiency transferrin rises and ferritin falls.",
     "His serum iron is high, not low.",
     "His saturation of 97.5% is far from normal.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/29.jpg",
      "lec": "Iron balance",
      "n": 29
     },
     {
      "src": "files/slides/biochem-iron/31.jpg",
      "lec": "Iron balance",
      "n": 31
     },
     {
      "src": "files/slides/biochem-iron/19.jpg",
      "lec": "Iron balance",
      "n": 19
     },
     {
      "src": "files/slides/biochem-iron/22.jpg",
      "lec": "Iron balance",
      "n": 22
     },
     {
      "src": "files/slides/biochem-iron/20.jpg",
      "lec": "Iron balance",
      "n": 20
     }
    ],
    "answer": 3
   },
   {
    "q": "Why is his transferrin low rather than high?",
    "options": [
     "Hepatocytes reduce transferrin synthesis when iron stores are overloaded",
     "Transferrin is made by red cells, which are reduced",
     "Transferrin is destroyed by excess hepcidin",
     "Transferrin is lost in the urine in haemochromatosis"
    ],
    "why": "Transferrin synthesis by the hepatocyte depends on stored iron: falling stores increase it, and overload reduces it. This is why a high transferrin points to deficiency and a low one, with high saturation, to overload.",
    "notes": [
     "",
     "Transferrin is made mainly by hepatocytes.",
     "Hepcidin is actually decreased in HFE haemochromatosis.",
     "Urinary loss is not the mechanism in the course."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/11.jpg",
      "lec": "Iron balance",
      "n": 11
     }
    ],
    "answer": 0
   },
   {
    "q": "Which mechanism links an HFE mutation to iron overload?",
    "options": [
     "Excess hepcidin that traps iron in the liver",
     "Loss of transferrin receptors on erythroblasts",
     "Increased iron loss in stools",
     "Reduced hepatic hepcidin, so enterocytes and macrophages keep releasing iron into the plasma"
    ],
    "why": "Hepcidin normally blocks the exit of iron from enterocytes and macrophages. HFE mutations lower hepatic hepcidin, so more iron enters the plasma, transferrin saturation rises and non-transferrin-bound iron loads the liver, heart and pancreas.",
    "notes": [
     "The mutation lowers hepcidin.",
     "The course does not link HFE to transferrin receptors.",
     "Hepcidin excess, not deficiency, sends iron to the stool.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/30.jpg",
      "lec": "Iron balance",
      "n": 30
     },
     {
      "src": "files/slides/biochem-iron/23.jpg",
      "lec": "Iron balance",
      "n": 23
     }
    ],
    "answer": 3
   },
   {
    "q": "He drinks 100 g of alcohol a day, and liver disease can raise ferritin. Which test result separates true overload from an isolated ferritin rise?",
    "options": [
     "A normal serum iron",
     "A ferritin above 300 μg/L alone",
     "A low ALT",
     "A transferrin saturation above 45%"
    ],
    "why": "The course says an isolated high ferritin cannot be used to diagnose iron overload, though it is useful to monitor treatment. The HAS screening threshold is a transferrin saturation of 45%. Liver disease is listed among the contexts to consider when interpreting the iron profile.",
    "notes": [
     "His serum iron is high.",
     "The course warns that an isolated high ferritin is not enough.",
     "A low ALT does not show iron status.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/31.jpg",
      "lec": "Iron balance",
      "n": 31
     },
     {
      "src": "files/slides/biochem-iron/24.jpg",
      "lec": "Iron balance",
      "n": 24
     }
    ],
    "answer": 3
   },
   {
    "q": "Prussian blue staining showed iron in his hepatocytes. Which storage form does this stain demonstrate?",
    "options": [
     "Haem iron of myoglobin",
     "Transferrin-bound iron",
     "Soluble transferrin receptor",
     "Haemosiderin, the slowly mobilized iron-protein complex from digested ferritin aggregates"
    ],
    "why": "Haemosiderin is a stable reserve form, coming from lysosomal digestion of ferritin aggregates, found in macrophages and hepatocytes. The slide states it can be shown by Perls staining with Prussian blue. In haemochromatosis iron accumulates first in the liver.",
    "notes": [
     "Myoglobin iron is haem iron in muscle.",
     "Transferrin is the plasma carrier.",
     "sTfR is a plasma marker of marrow activity.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-iron/14.jpg",
      "lec": "Iron balance",
      "n": 14
     },
     {
      "src": "files/slides/biochem-iron/29.jpg",
      "lec": "Iron balance",
      "n": 29
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "biochem-case-eight-litres",
  "subject": "biochem",
  "lecs": [
   "biochem-water",
   "biochem-renal"
  ],
  "title": "Eight litres of urine a day",
  "stem": "A 41-year-old man with hypertension is admitted with a 3-month history of dry mouth, heavy drinking of water and passing large volumes of urine, with a maximum urine output of 8000 ml per day. Serum sodium is 147.79 mmol/L (137 to 147) and serum potassium 3 mmol/L (3.5 to 4.5). Urine specific gravity is low at 1.005. ADH is below 1.4 pmol/L. Urine output does not fall with fluid restriction but falls clearly after desmopressin, with a rise in urine osmolality.",
  "source": {
   "t": "Rapid-onset hypernatremia induced by central diabetes insipidus leading to osmotic demyelination syndrome: a case report",
   "j": "Zhang Y et al. Frontiers in Medicine, 2025",
   "pub": "Frontiers in Medicine, 2025",
   "u": "https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2025.1498731/full"
  },
  "dx": "Central diabetes insipidus with a thickened pituitary stalk. His sodium later rose to 195 mmol/L and he developed osmotic demyelination, which is beyond the course.",
  "qs": [
   {
    "q": "How does the course classify a urine output of 8000 ml per day?",
    "options": [
     "Oliguria",
     "Polyuria, above 2.5 litres per 24 hours, with diabetes insipidus among its main causes",
     "Anuria",
     "Normal diuresis, which runs up to 10 litres"
    ],
    "why": "Normal adult diuresis is 0.75 to 2 litres. Polyuria is above 2.5 litres per 24 hours, and its main causes include acute and chronic renal failure and diabetes insipidus from ADH dysfunction.",
    "notes": [
     "Oliguria is below 0.6 L per 24 h.",
     "",
     "Anuria is below 0.1 L per 24 h.",
     "Normal diuresis is 0.75 to 2 litres."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/12.jpg",
      "lec": "Renal biochemical exploration",
      "n": 12
     }
    ],
    "answer": 1
   },
   {
    "q": "Which hydration disorder does diabetes insipidus cause?",
    "options": [
     "Intracellular dehydration from renal loss of free water",
     "Extracellular dehydration from loss of isotonic fluid",
     "Extracellular hyperhydration with oedema",
     "Intracellular hyperhydration from sodium dilution"
    ],
    "why": "The slide lists kidney loss of free water in diabetes insipidus, an inability to retain free water from ADH deficiency, as a cause of intracellular dehydration, alongside respiratory losses and inability to satisfy thirst.",
    "notes": [
     "",
     "Isotonic losses come from vomiting, diarrhoea or heat stroke.",
     "Oedema is extracellular hyperhydration, as in renal failure or cirrhosis.",
     "His sodium is high, not diluted."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/29.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 29
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does losing free water make his sodium rise and his cells shrink?",
    "options": [
     "ADH deficiency increases sodium reabsorption",
     "Sodium enters the plasma from cells, pulling water in",
     "Water moves from plasma into cells when plasma is hypertonic",
     "Plasma loses more water than sodium, osmolality rises, and water leaves the cells toward the more concentrated plasma"
    ],
    "why": "Hypernatraemia can come from water loss of renal origin. Natraemia reflects osmolality, and water moves by osmosis from the less concentrated medium to the more concentrated one, so hypertonic plasma draws water out of cells.",
    "notes": [
     "ADH acts on water alone, not sodium.",
     "Sodium is mainly extracellular and is not released from cells here.",
     "Water moves toward the hypertonic side, which is the plasma.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/21.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-water/14.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 14
     },
     {
      "src": "files/slides/biochem-water/27.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 27
     }
    ],
    "answer": 3
   },
   {
    "q": "What is the role of ADH that he lacks?",
    "options": [
     "Reabsorption of water alone in the collecting tubes",
     "Excretion of sodium and water by the kidney",
     "Reabsorption of sodium and water in the distal tubule",
     "Stimulation of thirst only"
    ],
    "why": "In renal regulation ADH, made by the hypothalamus and released by the pituitary, acts by reabsorbing water alone in the collecting tubes. Aldosterone reabsorbs sodium and water, and atrial natriuretic factor excretes both.",
    "notes": [
     "",
     "That is the atrial natriuretic factor.",
     "That is the action of aldosterone.",
     "Thirst is the extra-renal regulation, not the ADH action."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/17.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 17
     }
    ],
    "answer": 0
   },
   {
    "q": "During water restriction a normal kidney reaches a high urine osmolality. What value does the course give, and why did his test fail?",
    "options": [
     "Exactly 290 mOsm/kg, equal to plasma",
     "Above 800 mOsm/kg by the next morning, which he cannot reach without ADH",
     "About 100 mOsm/kg, which he exceeds",
     "Above 2000 mOsm/kg, which no patient reaches"
    ],
    "why": "In the concentration test the subject fasts from water from 8 p.m. to 8 a.m., and urine osmolality at 8 a.m. should be above 800 mOsm/kg. Without ADH his collecting tubes cannot reabsorb water, so the urine stays dilute until desmopressin replaces the hormone.",
    "notes": [
     "Matching plasma would be a failure to concentrate.",
     "",
     "About 100 mOsm/kg is the target of the dilution test.",
     "This is not the course threshold."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-renal/23.jpg",
      "lec": "Renal biochemical exploration",
      "n": 23
     },
     {
      "src": "files/slides/biochem-water/17.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 17
     }
    ],
    "answer": 1
   }
  ]
 },
 {
  "id": "biochem-case-months-of-vomiting",
  "subject": "biochem",
  "lecs": [
   "biochem-acid-base",
   "biochem-water"
  ],
  "title": "Four months of vomiting after meals",
  "stem": "A 58-year-old woman, a smoker, has had four months of nausea and intermittent vomiting after meals, with fatigue, poor intake and about 20 kg of weight loss. She is cachectic, with a tender abdomen and a mass in the epigastrium. Her ionogram shows Na 131 mmol/L, K 3.4 mmol/L, Cl 65.8 mmol/L (normal 96 to 106 mEq/L) and HCO3 39 mmol/L. Blood gas shows pH 7.51, HCO3 33.8 mmol/L and pCO2 42 mmHg. BUN is 31 mg/dL and creatinine 1.01 mg/dL.",
  "source": {
   "t": "Severe Symptomatic Hypochloremia Associated with Rare Signet Ring Cell Carcinoma of the Ampulla of Vater: A Case Report",
   "j": "Akoum A et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8664403"
  },
  "dx": "Signet ring cell carcinoma of the ampulla of Vater causing gastric outlet obstruction, with severe chloride loss from recurrent vomiting. The tumour is beyond the course.",
  "qs": [
   {
    "q": "Which acid-base disorder does her blood gas show?",
    "options": [
     "Metabolic alkalosis, with pH above 7.42 and bicarbonate above 26 mmol/l",
     "Mixed acidosis",
     "Metabolic acidosis, because chloride is low",
     "Respiratory alkalosis, because pCO2 is normal"
    ],
    "why": "The post-analytical table defines metabolic alkalosis as pH above 7.42 with a primary rise in HCO3- above 26 mmol/l, and the expected compensation is a rise in paCO2. Her pH is 7.51 and HCO3 33.8 mmol/L.",
    "notes": [
     "",
     "Mixed acidosis needs high pCO2 and low HCO3-.",
     "Her pH is alkaline.",
     "Respiratory alkalosis needs a pCO2 below 36 mmHg."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/25.jpg",
      "lec": "Acid-base balance",
      "n": 25
     },
     {
      "src": "files/slides/biochem-acid-base/23.jpg",
      "lec": "Acid-base balance",
      "n": 23
     }
    ],
    "answer": 0
   },
   {
    "q": "What explains her very low chloride?",
    "options": [
     "Dehydration concentrating sodium and chloride",
     "Infusion of potassium chloride",
     "Excess chloride reabsorption in a tubulopathy",
     "Loss of chloride through the digestive tract by vomiting"
    ],
    "why": "Hypochloraemia is linked to loss of chloride through the digestive tract by vomiting, or through urine with some diuretics. Chloride varies in the opposite direction to bicarbonate, which fits her high HCO3.",
    "notes": [
     "Dehydration raises chloride.",
     "KCl infusion raises chloride.",
     "Excess reabsorption gives hyperchloraemia.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/26.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 26
     },
     {
      "src": "files/slides/biochem-water/25.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 25
     }
    ],
    "answer": 3
   },
   {
    "q": "Why is her potassium low?",
    "options": [
     "Acidosis moving potassium out of cells",
     "Renal failure retaining potassium",
     "Digestive potassium losses from vomiting",
     "Cell lysis"
    ],
    "why": "Among the causes of hypokalaemia the slide lists digestive losses by vomiting or diarrhoea, renal losses and low intake as in anorexia. She has both vomiting and poor intake.",
    "notes": [
     "She is alkalotic, not acidotic, and acidosis raises potassium.",
     "Renal failure causes hyperkalaemia.",
     "",
     "Cell lysis releases potassium and raises it."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-water/23.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 23
     },
     {
      "src": "files/slides/biochem-acid-base/17.jpg",
      "lec": "Acid-base balance",
      "n": 17
     }
    ],
    "answer": 2
   },
   {
    "q": "What respiratory response would the course expect, and what does her pCO2 of 42 mmHg suggest?",
    "options": [
     "Complete compensation that brings pH back to normal",
     "Hypoventilation raising pCO2, here only to the upper limit of normal, showing that respiratory compensation is limited",
     "No respiratory response, because the lungs only correct acidosis",
     "Hyperventilation lowering pCO2"
    ],
    "why": "In metabolic alkalosis the high pH depresses the respiratory centres, causing alveolar hypoventilation with a rise in CO2. The slide adds that this regulation remains limited. Her pCO2 sits at the top of the 37 to 43 mmHg range while pH stays at 7.51.",
    "notes": [
     "Her pH remains clearly alkaline.",
     "",
     "The lungs respond to both acidosis and alkalosis.",
     "Hyperventilation is the response to metabolic acidosis."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/13.jpg",
      "lec": "Acid-base balance",
      "n": 13
     },
     {
      "src": "files/slides/biochem-acid-base/23.jpg",
      "lec": "Acid-base balance",
      "n": 23
     }
    ],
    "answer": 1
   },
   {
    "q": "Which renal mechanism normally protects against a rising bicarbonate?",
    "options": [
     "Excretion of HCO3- once its blood concentration exceeds 28 mmol/L",
     "Increased excretion of NH4+",
     "Increased titratable acid excretion",
     "Increased H+ secretion in exchange for Na+"
    ],
    "why": "Bicarbonate is reabsorbed in the proximal tubule, but as soon as blood HCO3- exceeds 28 mmol/L the kidney excretes it to protect against an alkaline overload. Why her kidney fails to do so, linked to her chloride and volume loss, is beyond the course.",
    "notes": [
     "",
     "NH4+ excretion eliminates acid and regenerates bicarbonate, which would worsen alkalosis.",
     "Titratable acid excretion also regenerates bicarbonate.",
     "H+ secretion adds bicarbonate to the blood."
    ],
    "slides": [
     {
      "src": "files/slides/biochem-acid-base/15.jpg",
      "lec": "Acid-base balance",
      "n": 15
     }
    ],
    "answer": 0
   }
  ]
 }
]);

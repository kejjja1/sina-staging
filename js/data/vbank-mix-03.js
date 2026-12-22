/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "mix03-pyloric-apnoea",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting",
   "physio-renal-acidbase"
  ],
  "title": "Ten days of vomiting at five weeks",
  "stem": "A 5-week-old boy has had 10 days of persistent projectile non-bilious vomiting, then 5 days of constipation and 1 day without urine. He is lethargic, pale and dehydrated, with a 14% weight loss. The epigastrium is full with visible peristalsis. A venous blood gas is drawn.",
  "qs": [
   {
    "q": "Which pH and which PCO2 would you expect on his gas?",
    "options": [
     "A low pH with a high PCO2",
     "A low pH with a low PCO2",
     "A high pH with a high PCO2",
     "A high pH with a low PCO2"
    ],
    "why": "From the vomiting lecture: among the complications of vomiting are hydro electrolytic disorders, with hypokalaemia, hyponatraemia and metabolic alkalosis, as he loses gastric acid. So his pH is high. From the acid base lecture: the curve of alveolar ventilation against arterial pH falls as pH rises, so an alkalotic infant breathes less and retains CO2, and by the Henderson Hasselbalch equation the higher PCO2 brings the pH back down. His gas showed a pH of 7.53, a PCO2 of 9.2 kPa and a bicarbonate of 55, and his hypoventilation went as far as episodes of apnoea.",
    "notes": [
     "Vomiting gives a metabolic alkalosis with a high pH, and the lungs answer it by breathing less, which raises the PCO2.",
     "The vomiting lecture lists metabolic alkalosis, not acidosis, as the acid base complication of vomiting, so his pH is high.",
     "",
     "The ventilation curve falls as pH rises, so an alkalotic infant breathes less and his PCO2 rises. A low PCO2 would need more ventilation."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/29.jpg",
      "lec": "Nausea and vomiting",
      "n": 29
     },
     {
      "src": "files/slides/physio-renal-acidbase/14.jpg",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-acidbase/07.jpg",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 7
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Infantile hypertrophic pyloric stenosis (IHPS): it can take away your breath, alertness, wee and poo",
   "j": "Patel RV et al. BMJ Case Reports, 2013",
   "pub": "BMJ Case Reports, 2013",
   "u": "https://casereports.bmj.com/content/2013/bcr-2013-201435.full"
  },
  "dx": "Infantile hypertrophic pyloric stenosis with severe dehydration and metabolic alkalosis, whose respiratory compensation caused apnoea, treated by correction then pyloromyotomy."
 },
 {
  "id": "mix03-swallow-cannot-start",
  "subject": "semio",
  "lecs": [
   "semio-gi-dysphagia",
   "physio-muscle-workshop"
  ],
  "title": "Secretions he cannot clear",
  "stem": "A 78-year-old man has had three weeks of progressive dysphagia, first for solids and then, two days before admission, for liquids as well. He cannot initiate a swallow and he has trouble handling his secretions. He has a hoarse voice, nasal and guttural dysarthria, weakness of the face and tongue, and a bilateral fatigable ptosis. He is found to have myasthenia gravis.",
  "qs": [
   {
    "q": "Which type of dysphagia is this, and what does his disease attack?",
    "options": [
     "Oesophageal dysphagia, with antibodies against the postsynaptic nicotinic ACh receptors",
     "Oropharyngeal dysphagia, with antibodies against presynaptic voltage gated calcium channels",
     "Oropharyngeal dysphagia, with antibodies against the postsynaptic nicotinic ACh receptors",
     "Oesophageal dysphagia, with antibodies against presynaptic voltage gated calcium channels"
    ],
    "why": "From the dysphagia lecture: difficulty initiating swallowing is high, oropharyngeal dysphagia, with neurologic, muscular and ENT causes, and myasthenia gravis is among the neuromuscular causes. Solids before liquids points to an organic oesophageal obstruction only when food sticks behind the sternum. From the muscle workshop: myasthenia gravis is an autoimmune attack on the postsynaptic nicotinic ACh receptors, while Lambert Eaton syndrome targets presynaptic voltage gated calcium channels. His acetylcholine receptor antibodies were high and repetitive nerve stimulation showed a decrement of 14.8 to 28%.",
    "notes": [
     "Oesophageal dysphagia is a sensation of food sticking behind the sternum. Difficulty initiating a swallow is oropharyngeal, even when solids were affected first.",
     "Antibodies against presynaptic calcium channels define Lambert Eaton syndrome. Myasthenia gravis targets the postsynaptic nicotinic ACh receptors.",
     "",
     "His trouble starting a swallow is oropharyngeal, and presynaptic calcium channel antibodies define Lambert Eaton syndrome."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-dysphagia/06.jpg",
      "lec": "Dysphagia",
      "n": 6
     },
     {
      "src": "files/slides/semio-gi-dysphagia/19.jpg",
      "lec": "Dysphagia",
      "n": 19
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.jpg",
      "lec": "Muscle physiology workshop",
      "n": 36
     },
     {
      "src": "files/slides/physio-muscle-2/68.jpg",
      "lec": "Muscle physiology, part II",
      "n": 68
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A Rare Presentation of a Rare Disease: Oropharyngeal Dysphagia as The Main Manifestation of Myasthenia Gravis",
   "j": "Abudalou M et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8411993/"
  },
  "dx": "Acetylcholine receptor antibody positive myasthenia gravis presenting mainly as oropharyngeal dysphagia, later with hypercapnic respiratory failure, treated with pyridostigmine, IVIG and prednisone."
 },
 {
  "id": "mix03-hungry-at-dawn",
  "subject": "semio",
  "lecs": [
   "semio-endo-diabetes",
   "physio-stress"
  ],
  "title": "Hungry and shaking at dawn",
  "stem": "A lean 20-year-old man has had three years of increased hunger, tremors, sweating, palpitations, confusion and frequent seizures. The episodes come mostly late at night or early in the morning while fasting, last minutes to hours and settle with meals. During a 48 hour fast his glucose falls to 37 mg/dL with an insulin of 190 pmol/L, and a dextrose injection relieves his symptoms.",
  "qs": [
   {
    "q": "In which group of hypoglycaemic symptoms does the lecture place his hunger, and which adrenal tissue releases the epinephrine of his stress response?",
    "options": [
     "The autonomic group, with epinephrine from the adrenal cortex",
     "The autonomic group, with epinephrine from the adrenal medulla",
     "The neuroglycopenic group, with epinephrine from the adrenal medulla",
     "The neuroglycopenic group, with epinephrine from the adrenal cortex"
    ],
    "why": "From the diabetes lecture: hunger sits with tremor, palpitations, anxiety and sweating in the adrenergic, or autonomic, column, while confusion, convulsions and loss of consciousness are neuroglycopenic. From the stress lecture: the fight or flight response of the sympathetic nervous system and SAM axis releases epinephrine from the adrenal medulla, and raises heart rate and blood glucose. The adrenal cortex makes aldosterone, glucocorticoids and androgens. His insulinoma kept driving his glucose down, so each fast set off this sympathoadrenal alarm. Beyond the course: hunger and sweating are carried mainly by sympathetic nerves, while epinephrine from the medulla adds tremor and palpitations.",
    "notes": [
     "The adrenal cortex makes corticosteroids such as aldosterone and glucocorticoids. Epinephrine comes from the adrenal medulla.",
     "",
     "The lecture lists hunger with the adrenergic, autonomic symptoms. Neuroglycopenic symptoms include confusion, convulsions and loss of consciousness.",
     "Hunger is in the adrenergic, autonomic column, and epinephrine comes from the medulla, not from the cortex, which makes corticosteroids."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-diabetes/37.jpg",
      "lec": "Diabetes semiology",
      "n": 37
     },
     {
      "src": "files/slides/physio-stress/15.jpg",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 15
     },
     {
      "src": "files/slides/physio-stress/17.jpg",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 17
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "A Rare Case of Insulinoma in a Thin, Lean Adult Male: A Case Report",
   "j": "Khan AR et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9026231/"
  },
  "dx": "Pancreatic insulinoma causing fasting hypoglycaemia with autonomic and neuroglycopenic symptoms, Whipple triad confirmed during a 48 hour fast."
 },
 {
  "id": "mix03-pickles-and-tan",
  "subject": "semio",
  "lecs": [
   "semio-endo-adrenal",
   "physio-taste-smell"
  ],
  "title": "Pickles and a tan that stayed",
  "stem": "A 15-year-old girl has right pleuritic chest pain and dizziness after several months of anorexia, a 7 kg weight loss, epigastric discomfort and fatigue. Her summer tan has not faded although she has been indoors for a month, she drinks up to 3 L of water a day and she craves salty foods and pickles. Her blood pressure is 90/50 mmHg supine and her tongue is hyperpigmented. Sodium is 133 mmol/L and a random cortisol is below 25 nmol/L.",
  "qs": [
   {
    "q": "Which level of failure fits her, and through which channel does Na+ enter her taste cells to give a salty taste?",
    "options": [
     "Adrenal failure with a high ACTH, and a channel that also admits K+",
     "Adrenal failure with a high ACTH, and a channel that amiloride blocks",
     "Pituitary failure with a low ACTH, and a channel that amiloride blocks",
     "Pituitary failure with a low ACTH, and a channel that also admits K+"
    ],
    "why": "From the adrenal lecture: hyperpigmentation means a high ACTH and therefore a primary adrenal failure, with low cortisol and low aldosterone. A pituitary cause has a low ACTH and no pigmentation. From the taste lecture: Addison disease brings an abnormal appetite for salt, and salty taste comes from Na+ influx through a selective sodium channel that lets in only Li+ and Na+ and is blocked by the diuretic amiloride. Her ACTH stimulation test confirmed a failing adrenal cortex.",
    "notes": [
     "The salt taste channel is selective. It lets in only Li+ and Na+, not K+, and amiloride blocks it.",
     "",
     "Pituitary failure gives a low ACTH and no hyperpigmentation. Her tanned skin and tongue point to a high ACTH from a primary adrenal failure.",
     "Her pigmentation points to a high ACTH from adrenal failure, and the salt taste channel admits only Li+ and Na+."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-adrenal/61.jpg",
      "lec": "Adrenal semiology",
      "n": 61
     },
     {
      "src": "files/slides/physio-taste-smell/12.jpg",
      "lec": "Taste and olfaction",
      "n": 12
     },
     {
      "src": "files/slides/physio-taste-smell/16.jpg",
      "lec": "Taste and olfaction",
      "n": 16
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Her tongue tipped us off",
   "j": "Barnard C, Kanani R, Friedman JN. Canadian Medical Association Journal, 2004",
   "pub": "Canadian Medical Association Journal, 2004",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC514640/"
  },
  "dx": "Primary adrenal insufficiency, Addison's disease, with a flat cortisol response to ACTH stimulation, treated with hydrocortisone and fludrocortisone."
 },
 {
  "id": "mix03-ascites-sodium-105",
  "subject": "semio",
  "lecs": [
   "semio-gi-ascites",
   "physio-renal-onsite"
  ],
  "title": "Bulging flanks after years of beer",
  "stem": "A 47-year-old man with alcoholic cirrhosis, who drinks 8 to 12 beers a day, has three days of shortness of breath, weakness, anorexia and an unsteady gait. He has marked ascites with a fluid wave and bulging flanks, and bilateral pitting oedema above the knees. He is later discharged on spironolactone, an aldosterone antagonist, with furosemide and a low sodium diet.",
  "qs": [
   {
    "q": "Which change in his cirrhosis and which renal cells best explain why his body keeps retaining sodium?",
    "options": [
     "Splanchnic vasoconstriction lowers his effective arterial volume, and his granular cells release renin",
     "Splanchnic vasodilation lowers his effective arterial volume, and his macula densa cells release renin",
     "Splanchnic vasoconstriction lowers his effective arterial volume, and his macula densa cells release renin",
     "Splanchnic vasodilation lowers his effective arterial volume, and his granular cells release renin"
    ],
    "why": "From the ascites lecture: in cirrhosis, portal hypertension brings splanchnic vasodilation and a drop in effective arterial blood volume, with activation of the RAAS and sodium and water retention. From the renal on-site revision: a low blood volume stimulates the renal baroreceptors and the granular cells release renin. The macula densa senses Na+ in the distal tubule and acts on the granular cells, which are the cells that release renin. The angiotensin II and aldosterone that follow retain sodium, which is why spironolactone is part of his treatment.",
    "notes": [
     "The ascites lecture describes splanchnic vasodilation, not vasoconstriction, as the step that drops his effective arterial volume.",
     "The lecture has renin released by the granular cells. The macula densa senses Na+ in the distal tubule and acts on them, it does not release renin itself.",
     "Portal hypertension dilates the splanchnic vessels, and renin comes from the granular cells, not from the macula densa.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-ascites/09.jpg",
      "lec": "Ascites",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-onsite/20.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 20
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Profound hyponatremia in cirrhosis: a case report",
   "j": "Lindsay A. Cases Journal, 2010",
   "pub": "Cases Journal, 2010",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2851673/"
  },
  "dx": "Alcoholic cirrhosis with tense ascites and profound hyponatraemia, precipitated by left lower lobe pneumonia and binge drinking."
 },
 {
  "id": "mix03-bruises-and-loose-stools",
  "subject": "semio",
  "lecs": [
   "semio-gi-diarrhoea",
   "physio-bioen-lipids"
  ],
  "title": "Nosebleeds after years of loose stools",
  "stem": "A 17-year-old girl has had three months of nosebleeds and leg bruising after minor knocks. She has had frequent diarrhoea since childhood and had operations on her upper gut in infancy and childhood. Her BMI is 16.1 kg/m2, her abdomen is slightly distended and she has no signs of chronic liver disease. Her platelet count is 183 x 10^9/L, but her prothrombin time is 65.5 s with an INR of 6.06.",
  "qs": [
   {
    "q": "Which type of chronic diarrhoea best fits her, and by which route does vitamin K normally reach her circulation?",
    "options": [
     "Exudative diarrhoea, with vitamin K carried into the portal blood with sugars",
     "Exudative diarrhoea, with vitamin K carried into the lymph in chylomicrons",
     "Malabsorption diarrhoea, with vitamin K carried into the lymph in chylomicrons",
     "Malabsorption diarrhoea, with vitamin K carried into the portal blood with sugars"
    ],
    "why": "From the diarrhoea lecture: malabsorption diarrhoea is poor absorption of nutrients or vitamins, with weight loss and other deficiencies, and small intestine disease is among its causes. Exudative diarrhoea is a loss of plasma proteins into the gut. Her low BMI and her clotting defect from lack of vitamin K are deficiencies of the malabsorption kind. From the lipids lecture: the fat soluble vitamins A, D, E and K are absorbed with dietary fat, and fat leaves the small intestine as chylomicrons taken up by the lymph, which drains into the bloodstream. That these vitamins ride inside the chylomicrons is beyond the course, but it follows from those two slides. Her stagnant, dilated small bowel let bacteria overgrow, and a single dose of vitamin K corrected her prothrombin time within hours.",
    "notes": [
     "Her deficiencies point to malabsorption, and vitamin K travels with dietary fat, which enters the lymph as chylomicrons.",
     "Exudative diarrhoea is a loss of plasma proteins, diagnosed by alpha 1 antitrypsin clearance. Weight loss and vitamin deficiency are the deficiencies the lecture links to malabsorption.",
     "",
     "The lecture groups vitamin K with A, D and E as fat soluble, absorbed with dietary fat, and fat enters the lymph as chylomicrons, not the portal blood."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-diarrhoea/17.jpg",
      "lec": "Diarrhoea",
      "n": 17
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/19.jpg",
      "lec": "Diarrhoea",
      "n": 19
     },
     {
      "src": "files/slides/physio-bioen-lipids/03.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-lipids/14.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Small intestinal bacterial overgrowth (SIBO) and vitamin K-responsive coagulopathy: a previously unrecorded association",
   "j": "Oliveira RB et al. BMJ Case Reports, 2018",
   "pub": "BMJ Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6011438/"
  },
  "dx": "Small intestinal bacterial overgrowth from a grossly dilated duodenum, with vitamin K responsive coagulopathy and low vitamins A, D and E."
 },
 {
  "id": "mix03-vertigo-after-vaccine",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting",
   "physio-vestibular"
  ],
  "title": "Vomiting whenever she moves her head",
  "stem": "A woman in her fifties develops sudden, continuous vertigo that progresses over a day, starting less than 72 hours after a vaccine dose. It is better lying down and goes when she closes her eyes. She has nausea and vomiting, set off by movement. She has horizontal nystagmus to the right, and a head impulse test, a quick turn of the head, is abnormal and brings on marked nausea and vomiting. She has no hearing loss.",
  "qs": [
   {
    "q": "Which receptors sense the head turn that sets off her vomiting, and which sodium disorder does the vomiting lecture list among its complications?",
    "options": [
     "The cristae of the semicircular canals, and hyponatraemia",
     "The maculae of the utricle and saccule, and hypernatraemia",
     "The cristae of the semicircular canals, and hypernatraemia",
     "The maculae of the utricle and saccule, and hyponatraemia"
    ],
    "why": "From the vestibular lecture: the semicircular canals, through the cupula of the crista ampullaris, detect angular acceleration from rotation of the head, while the maculae of the utricle and saccule detect linear acceleration and tilt. A head impulse is a rotation, so it stimulates the canals. From the vomiting lecture: vestibular system disturbances are one of the triggers of the vomiting centre, and the hydro electrolytic complications of vomiting are hypokalaemia, hyponatraemia, metabolic alkalosis and dehydration. Her vestibular neuronitis turned every head movement into a vestibular trigger for vomiting.",
    "notes": [
     "",
     "A turn of the head is a rotation sensed by the cristae, and the lecture lists hyponatraemia as the sodium complication of vomiting.",
     "The vomiting lecture lists hyponatraemia, not hypernatraemia, among the electrolyte complications of vomiting.",
     "The maculae of the utricle and saccule sense linear acceleration and tilt. A quick turn of the head is a rotation, sensed by the cristae of the semicircular canals."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/07.jpg",
      "lec": "Nausea and vomiting",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-vomiting/29.jpg",
      "lec": "Nausea and vomiting",
      "n": 29
     },
     {
      "src": "files/slides/physio-vestibular/09.jpg",
      "lec": "The vestibular system",
      "n": 9
     },
     {
      "src": "files/slides/physio-vestibular/11.jpg",
      "lec": "The vestibular system",
      "n": 11
     }
    ],
    "answer": 0
   }
  ],
  "source": {
   "t": "Vestibular neuronitis after COVID-19 vaccination",
   "j": "Bramer S, Jaffe Y, Sivagnanaratnam A. BMJ Case Reports, 2022",
   "pub": "BMJ Case Reports, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9171170/"
  },
  "dx": "Vestibular neuronitis with an impaired vestibulo ocular reflex and normal brain MRI, starting within 72 hours of a Pfizer BioNTech vaccine dose."
 },
 {
  "id": "mix03-t-ferry",
  "subject": "semio",
  "lecs": [
   "semio-gi-vomiting",
   "physio-vestibular"
  ],
  "title": "Sick on a rough crossing",
  "stem": "A 24-year-old woman on a ferry in a rough sea feels nauseated within an hour as the deck heaves up and down. She vomits forcefully several times, and the last vomit contains a streak of bright red blood.",
  "qs": [
   {
    "q": "Which receptors sense the up and down heave, and which complication of vomiting best explains the blood?",
    "options": [
     "The cristae of the semicircular canals, and Boerhaave syndrome",
     "The maculae of the utricle and saccule, and Boerhaave syndrome",
     "The maculae of the utricle and saccule, and Mallory Weiss syndrome",
     "The cristae of the semicircular canals, and Mallory Weiss syndrome"
    ],
    "why": "From the vestibular lecture: the otolithic organs, the utricle and the saccule, detect linear acceleration, including the up and down movements of the head, while the semicircular canals detect angular acceleration from rotation. Motion of the boat is a vestibular system disturbance, one of the triggers of the vomiting centre. From the vomiting lecture: forceful vomiting can tear the mucosa at the junction of the stomach and oesophagus, Mallory Weiss syndrome, which leads to bleeding. Boerhaave syndrome is a life threatening rupture of the oesophagus with leakage of its contents into the mediastinum. That Boerhaave syndrome goes through the full thickness of the wall is beyond the course.",
    "notes": [
     "An up and down heave is sensed by the maculae, and bleeding after forceful vomiting fits Mallory Weiss syndrome rather than Boerhaave syndrome.",
     "Boerhaave syndrome is a life threatening rupture of the oesophagus with leakage into the mediastinum. Bleeding from a mucosal tear at the junction of stomach and oesophagus is Mallory Weiss syndrome.",
     "",
     "The cristae of the semicircular canals sense rotation. An up and down heave is a linear acceleration, sensed by the maculae of the otolithic organs."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-vomiting/07.jpg",
      "lec": "Nausea and vomiting",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-vomiting/30.jpg",
      "lec": "Nausea and vomiting",
      "n": 30
     },
     {
      "src": "files/slides/physio-vestibular/09.jpg",
      "lec": "The vestibular system",
      "n": 9
     },
     {
      "src": "files/slides/physio-vestibular/11.jpg",
      "lec": "The vestibular system",
      "n": 11
     }
    ],
    "answer": 2
   }
  ],
  "teach": true
 },
 {
  "id": "mix03-t-bleed-urine",
  "subject": "semio",
  "lecs": [
   "semio-gi-bleeding",
   "physio-stress"
  ],
  "title": "Blood, then a black stool",
  "stem": "A 58-year-old man vomits bright red blood twice and then passes a black stool. He is pale and restless with cold extremities and a pulse of 118 per minute, and the nurse notes that he has passed very little urine since admission.",
  "qs": [
   {
    "q": "How does the course grade his low urine output, and which stress system acts first to cut the blood flow to his kidneys?",
    "options": [
     "A warning sign, with the sympathetic adrenomedullary system acting first",
     "A sign of a severe form, with the hypothalamic pituitary adrenal axis acting first",
     "A warning sign, with the hypothalamic pituitary adrenal axis acting first",
     "A sign of a severe form, with the sympathetic adrenomedullary system acting first"
    ],
    "why": "From the GI bleeding lecture: pallor, cold extremities, restlessness and tachycardia are warning signs, while hypotension, polypnoea, oliguria, altered consciousness and mottling mark the severe forms. Haematemesis with melaena also means an abundant bleed. From the stress lecture: a haemorrhage is a physical stressor. The first phase of the stress response is the rapid activation of the sympathetic nervous system and the sympathetic adrenomedullary system, whose fight or flight response constricts arterioles in many areas and decreases blood flow to the GI tract and the kidneys. The hypothalamic pituitary adrenal axis is the second, sluggish, hormonal phase.",
    "notes": [
     "Oliguria is listed with the severe forms, not with the warning signs, which are pallor, cold extremities, restlessness and tachycardia.",
     "The lecture calls the hypothalamic pituitary adrenal axis the second, sluggish phase. The rapid first phase, which cuts flow to the kidneys, is the sympathetic adrenomedullary system.",
     "Oliguria marks a severe form, and the fast first phase of the stress response is sympathetic adrenomedullary, not the slower hormonal axis.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-bleeding/10.jpg",
      "lec": "Gastrointestinal bleeding",
      "n": 10
     },
     {
      "src": "files/slides/physio-stress/09.jpg",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 9
     },
     {
      "src": "files/slides/physio-stress/10.jpg",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 10
     },
     {
      "src": "files/slides/physio-stress/15.jpg",
      "lec": "Physiology of stress, 2025-2026 slides",
      "n": 15
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "mix03-t-stairs-atp",
  "subject": "semio",
  "lecs": [
   "semio-cv-angina",
   "physio-bioen-atp"
  ],
  "title": "Heaviness on the second flight",
  "stem": "A 64-year-old man feels a squeezing heaviness in his chest that spreads to his left arm whenever he climbs two flights of stairs. It stops within minutes of rest. An ECG taken during an attack shows ST segment depression.",
  "qs": [
   {
    "q": "Which product of ATP breakdown does his ischaemic heart muscle release that helps trigger his pain, and what would happen to its cross bridges if ATP ran out completely?",
    "options": [
     "Adenosine, and the myosin heads would stay bound to actin",
     "Adenosine, and the myosin heads could not attach to actin",
     "Inorganic phosphate, and the myosin heads would stay bound to actin",
     "Inorganic phosphate, and the myosin heads could not attach to actin"
    ],
    "why": "From the angina lecture: in hypoxia, oxidative phosphorylation falls while ATP use goes on, so ADP and AMP accumulate, and AMP is degraded to adenosine. Ischaemia of the subendocardium releases adenosine and bradykinin, which bring on the pain of angina. From the ATP lecture: ATP binding to myosin makes the cross bridge detach from actin, and without ATP the heads stay attached, as in rigor mortis. In a reversible attack of angina ATP falls but does not run out, so his heart muscle does not go into rigor.",
    "notes": [
     "",
     "Myosin heads bind actin without ATP. ATP is needed to make them let go, so a complete lack of ATP leaves them attached.",
     "The lecture traces ATP breakdown through ADP and AMP to adenosine, and names adenosine with bradykinin as the substances released by ischaemia that bring on the pain.",
     "The lecture names adenosine as the pain trigger, and without ATP the myosin heads stay attached rather than failing to attach."
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-angina/11.jpg",
      "lec": "Angina pectoris",
      "n": 11
     },
     {
      "src": "files/slides/semio-cv-angina/12.jpg",
      "lec": "Angina pectoris",
      "n": 12
     },
     {
      "src": "files/slides/physio-bioen-atp/21.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 21
     },
     {
      "src": "files/slides/physio-bioen-atp/22.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 22
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "mix03-t-reflux-chest",
  "subject": "semio",
  "lecs": [
   "semio-gi-gerd",
   "physio-pain"
  ],
  "title": "Burning after dinner, aching at night",
  "stem": "A 45-year-old man has a retrosternal burning that rises from the epigastrium to the throat after heavy meals and when he lies down, and antacids relieve it. He also has episodes of chest pain that he describes as a diffuse ache he cannot point to with one finger. A full cardiac work up is normal.",
  "qs": [
   {
    "q": "How does the course classify his chest pain episodes, and which fibres carry pain from his oesophagus?",
    "options": [
     "A typical oesophageal symptom of reflux, carried by Aδ fibres",
     "An extra digestive manifestation of reflux, carried by type C fibres",
     "An extra digestive manifestation of reflux, carried by Aδ fibres",
     "A typical oesophageal symptom of reflux, carried by type C fibres"
    ],
    "why": "From the reflux lecture: the typical oesophageal symptoms are pyrosis, a retrosternal burning that rises from the epigastrium, regurgitation and other digestive signs, while non cardiac chest pain mimicking angina is listed among the extra digestive manifestations. From the pain lecture: essentially all visceral pain from the thoracic and abdominal cavities travels in small type C fibres and can only give the aching, poorly localised slow type of pain. Aδ fibres carry fast, sharp pain, which is not felt in deeper tissues.",
    "notes": [
     "The pseudo anginal pain is extra digestive, and visceral pain travels in type C fibres.",
     "",
     "Aδ fibres carry fast, sharp, well localised pain. Visceral pain from the thorax travels in type C fibres, which suits his diffuse ache.",
     "Pseudo anginal chest pain is listed with the extra digestive manifestations. The typical symptom is the rising burning he also has."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-gerd/07.jpg",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 7
     },
     {
      "src": "files/slides/semio-gi-gerd/11.jpg",
      "lec": "Gastro-oesophageal reflux disease",
      "n": 11
     },
     {
      "src": "files/slides/physio-pain/16.jpg",
      "lec": "Physiology of pain",
      "n": 16
     },
     {
      "src": "files/slides/physio-pain/41.jpg",
      "lec": "Physiology of pain",
      "n": 41
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 },
 {
  "id": "mix03-t-renal-plaque",
  "subject": "semio",
  "lecs": [
   "semio-cv-onsite",
   "physio-renal-gfr"
  ],
  "title": "A plaque in one renal artery",
  "stem": "A 67-year-old smoker with hypertension has an atherosclerotic plaque that halves the radius of his right renal artery. His mean arterial pressure and the length of the artery are unchanged.",
  "qs": [
   {
    "q": "By the course formula, how does the resistance of this segment change, and which change at the efferent arteriole would, like his plaque, lower the glomerular capillary pressure?",
    "options": [
     "It doubles, and dilation of the efferent arteriole",
     "It rises 16 fold, and constriction of the efferent arteriole",
     "It doubles, and constriction of the efferent arteriole",
     "It rises 16 fold, and dilation of the efferent arteriole"
    ],
    "why": "From the cardiovascular on-site revision: by Poiseuille law R = 8L / πr4, so resistance depends on the radius to the fourth power, and halving r multiplies R by 2 to the fourth, 16. With Q = ΔP / R and an unchanged pressure, flow falls. From the glomerular filtration lecture: constricting the afferent arteriole, before the glomerulus, or dilating the efferent arteriole, after it, lowers the glomerular capillary pressure and the GFR, while constricting the efferent arteriole raises them. His plaque acts like a resistance before the glomerulus. In reality angiotensin II constricts the efferent arteriole and so partly protects his GFR, as the GFR regulation lecture shows.",
    "notes": [
     "Resistance depends on r to the fourth power, not on r alone. Halving r multiplies it by 16, not 2.",
     "Constricting the efferent arteriole raises the glomerular capillary pressure and the GFR. It is dilation of the efferent arteriole that lowers them.",
     "Resistance rises 16 fold because of the fourth power, and constriction of the efferent arteriole raises glomerular pressure rather than lowering it.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-onsite/06.jpg",
      "lec": "Cardiovascular on site revision",
      "n": 6
     },
     {
      "src": "files/slides/physio-renal-gfr/18.jpg",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-gfr/19.jpg",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 19
     },
     {
      "src": "files/slides/physio-renal-gfr/20.jpg",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 20
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "mix03-t-itch-cholesterol",
  "subject": "semio",
  "lecs": [
   "semio-gi-jaundice",
   "physio-bioen-lipids"
  ],
  "title": "Itching, yellow eyelids and a high cholesterol",
  "stem": "A 50-year-old woman has two years of generalised itching, gradually deepening jaundice, dark urine and pale stools. She has yellow plaques on her eyelids. Her conjugated bilirubin, alkaline phosphatase and total cholesterol are all raised.",
  "qs": [
   {
    "q": "Which syndrome fits her, and which lipoprotein returns cholesterol from the tissues to the liver for disposal?",
    "options": [
     "Cholestasis, with HDL returning it to the liver",
     "Non cholestatic jaundice, with HDL returning it to the liver",
     "Cholestasis, with LDL returning it to the liver",
     "Non cholestatic jaundice, with LDL returning it to the liver"
    ],
    "why": "From the jaundice lecture: pruritus, dark urine, acholic stools, xanthelasma, a raised conjugated bilirubin and alkaline phosphatase, and hypercholesterolaemia belong to the cholestasis syndrome. From the lipids lecture: HDL shells pick up cholesterol from the tissues and return it to the liver, and the liver excretes excess cholesterol and bile acids. LDL delivers cholesterol to the cells, which take it up by receptor mediated endocytosis. That the liver excretes this cholesterol in bile, so that a block to bile flow raises blood cholesterol, is beyond the course.",
    "notes": [
     "",
     "Itching, pale stools, dark urine, xanthelasma and a raised conjugated bilirubin and alkaline phosphatase define the cholestasis syndrome.",
     "LDL carries cholesterol to the cells, which absorb it by receptor mediated endocytosis. HDL brings cholesterol from the tissues back to the liver.",
     "Her features are cholestatic, and HDL, not LDL, brings cholesterol back to the liver."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-jaundice/14.jpg",
      "lec": "Jaundice",
      "n": 14
     },
     {
      "src": "files/slides/semio-gi-jaundice/16.jpg",
      "lec": "Jaundice",
      "n": 16
     },
     {
      "src": "files/slides/physio-bioen-lipids/12.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 12
     },
     {
      "src": "files/slides/physio-bioen-lipids/14.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "mix03-t-frothy-dull",
  "subject": "semio",
  "lecs": [
   "semio-resp-syndromes",
   "physio-renal-gfr"
  ],
  "title": "Frothy urine and a dull right base",
  "stem": "A 40-year-old man has frothy urine and swelling of the eyelids and legs. At the right lung base there is dullness to percussion, reduced tactile fremitus and absent breath sounds. His urine contains a large amount of albumin and his plasma albumin is low.",
  "qs": [
   {
    "q": "Which chest syndrome is present, and what does his low plasma albumin do to his glomerular net filtration pressure?",
    "options": [
     "A pleural fluid effusion, and his net filtration pressure rises",
     "A lung consolidation, and his net filtration pressure rises",
     "A pleural fluid effusion, and his net filtration pressure falls",
     "A lung consolidation, and his net filtration pressure falls"
    ],
    "why": "From the thoracic syndromes lecture: dullness with reduced or absent tactile fremitus and faint or absent breath sounds is the fluid effusion syndrome, while consolidation gives dullness with increased fremitus. From the glomerular filtration lecture: damage to the filtration membrane lets albumin filter, giving proteinuria, and the net filtration pressure is the blood hydrostatic pressure minus the colloid osmotic pressure minus the capsular pressure. A lower colloid osmotic pressure opposes filtration less, so the net filtration pressure rises. That his albuminuria lowers his plasma albumin and so the colloid osmotic pressure that holds fluid in the vessels, which may add to his oedema and effusion, is beyond the course.",
    "notes": [
     "",
     "Consolidation gives increased tactile fremitus. His reduced fremitus and absent breath sounds point to fluid.",
     "The colloid osmotic pressure is subtracted in the net filtration pressure. Less albumin lowers it, so the net filtration pressure rises.",
     "Reduced fremitus means fluid, not consolidation, and a lower colloid osmotic pressure raises the net filtration pressure."
    ],
    "slides": [
     {
      "src": "files/slides/semio-resp-syndromes/04.jpg",
      "lec": "Thoracic syndromes",
      "n": 4
     },
     {
      "src": "files/slides/semio-resp-syndromes/37.jpg",
      "lec": "Thoracic syndromes",
      "n": 37
     },
     {
      "src": "files/slides/physio-renal-gfr/13.jpg",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-gfr/14.jpg",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 14
     }
    ],
    "answer": 0
   }
  ],
  "teach": true
 },
 {
  "id": "mix03-t-copd-swelling",
  "subject": "semio",
  "lecs": [
   "semio-cv-rhf",
   "physio-renal-gfr-reg"
  ],
  "title": "Swollen ankles after years of COPD",
  "stem": "A 66-year-old man with long-standing COPD has swollen ankles, distended jugular veins, an enlarged tender liver and ascites, and his weight has gone up.",
  "qs": [
   {
    "q": "Which side of his heart has failed, and where does the aldosterone his angiotensin II releases make his kidneys hold sodium and water?",
    "options": [
     "The right side, with aldosterone acting on the PCT and descending limb",
     "The right side, with aldosterone acting on the DCT and collecting duct",
     "The left side, with aldosterone acting on the PCT and descending limb",
     "The left side, with aldosterone acting on the DCT and collecting duct"
    ],
    "why": "From the right heart failure lecture: chronic lung disease such as COPD causes hypoxic pulmonary vasoconstriction and a pressure load on the right ventricle, and blood backing up gives distended jugular veins, an enlarged liver, ascites, oedema and weight gain. Left failure congests the lungs instead. From the regulation of GFR lecture: angiotensin II stimulates the adrenal cortex to secrete aldosterone, which promotes Na+ and water reabsorption in the DCT and collecting duct. Angiotensin II itself acts on the PCT.",
    "notes": [
     "The lecture places the action of aldosterone in the DCT and collecting duct. Angiotensin II, not aldosterone, stimulates reabsorption in the PCT.",
     "",
     "His signs are those of right failure, and aldosterone acts on the DCT and collecting duct.",
     "Distended neck veins, a large liver, ascites and ankle oedema are signs of congestion behind the right heart. Left failure gives pulmonary oedema and orthopnoea."
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-rhf/09.jpg",
      "lec": "Right heart failure",
      "n": 9
     },
     {
      "src": "files/slides/semio-cv-rhf/17.jpg",
      "lec": "Right heart failure",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/25.jpg",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 }
]);

/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "physio-case-epo-dialysis",
  "subject": "physio",
  "lecs": [
   "physio-renal-intro"
  ],
  "title": "A dialysis patient with too many red cells",
  "stem": "A 67-year-old woman with polycystic kidney disease has been on hemodialysis since the age of 58. She also has a dilated cardiomyopathy with an ejection fraction of 25 to 30%. She used to receive recombinant erythropoietin, which was stopped in June 2003. In September 2003 her hemoglobin is 16.5 g/dl and her serum erythropoietin 372 mU/ml, normal being 8 to 36. In October 2003 she is admitted with redness of the face and hands, a hemoglobin of 17.4 g/dl, a hematocrit of 57.1% and an erythropoietin of 893 mU/ml. CT shows an enhancing lesion of about 3 cm in the lower part of her left kidney.",
  "source": {
   "t": "Erythropoietin production in renal cell carcinoma and renal cysts in autosomal dominant polycystic kidney disease in a chronic dialysis patient with polycythemia: A case report",
   "j": "Ito K et al. Oncology Letters, 2014",
   "pub": "Oncology Letters, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4186598"
  },
  "dx": "Polycythemia from erythropoietin made by a clear cell renal cell carcinoma and by the lining cells of her renal cysts, in a hemodialysis patient with polycystic kidney disease. Tumours making hormones of their own are beyond the course.",
  "qs": [
   {
    "q": "Why did she need recombinant erythropoietin before this admission?",
    "options": [
     "Erythropoietin is made exclusively by the liver, and dialysis removes it from the blood",
     "Her bone marrow cannot make red cells at all, whatever the level of erythropoietin",
     "Her failed kidneys could no longer make enough erythropoietin, the kidney hormone that stimulates red blood cell production",
     "Healthy kidneys always lose erythropoietin into the urine, so every adult needs a supplement"
    ],
    "why": "The lecture lists the secretion of erythropoietin among the functions of the kidney, alongside filtering plasma and activating vitamin D. Erythropoietin travels to the bone marrow and stimulates erythropoiesis. Kidneys destroyed by polycystic disease lose this endocrine job, so patients on dialysis become anemic unless the hormone is given.",
    "notes": [
     "The kidney is the source named in the lecture, and the word exclusively makes this wrong.",
     "Her marrow answered the tumour hormone with a hematocrit of 57.1%, so it can make red cells.",
     "",
     "Healthy kidneys keep their own erythropoietin and need no supplement. The word always makes this wrong."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/09.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-intro/16.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 16
     }
    ],
    "answer": 2
   },
   {
    "q": "How is erythropoietin production normally controlled?",
    "options": [
     "Erythropoietin is secreted at a fixed rate that does not depend on oxygen",
     "Hypoxia-inducible factor is stable at normal oxygen tension and is destroyed during hypoxia",
     "Hypoxia in the kidney raises erythropoietin production, by more than 100-fold in severe anemia, and the extra red cells restore tissue oxygen, which turns production down",
     "A high hematocrit stimulates erythropoietin so that blood can carry even more oxygen"
    ],
    "why": "The kidney senses oxygen. Under hypoxia, for example with severe anemia, it can raise erythropoietin production more than 100-fold. More red cells increase tissue oxygenation, which closes the loop. Hypoxia-inducible factor is degraded at normal oxygen tension and promotes erythropoiesis in anemia or hypoxia.",
    "notes": [
     "Production rises more than 100-fold under hypoxia, so it is anything but fixed.",
     "It is the other way round. The factor is degraded when oxygen is normal and acts when oxygen is low.",
     "",
     "This would be positive feedback. Plenty of oxygen-carrying red cells should lower the drive, not raise it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/10.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 10
     },
     {
      "src": "files/slides/physio-renal-intro/15.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 15
     }
    ],
    "answer": 2
   },
   {
    "q": "Why is an erythropoietin of 893 mU/ml so abnormal in her?",
    "options": [
     "It is simply left over from the injections stopped in June",
     "With a hematocrit of 57.1% her blood carries plenty of oxygen, which should switch erythropoietin down, so the hormone must come from a source that ignores the oxygen feedback",
     "It is the expected answer of healthy kidney tissue to a high hematocrit",
     "Hemodialysis always raises erythropoietin above normal"
    ],
    "why": "In the normal loop, anemia and hypoxia raise erythropoietin and the extra oxygen delivery then lowers it. She has too many red cells, so the loop should keep erythropoietin low. A value that keeps rising, from 372 to 893 mU/ml, points to production that escapes this feedback.",
    "notes": [
     "Her level rose from 372 to 893 mU/ml months after the injections stopped. Leftover hormone would fall, not climb.",
     "",
     "A high hematocrit raises oxygen delivery, which lowers erythropoietin in the normal loop.",
     "Dialysis patients usually lack erythropoietin, which is why she needed injections. The word always makes this wrong."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/16.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-intro/15.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 15
     }
    ],
    "answer": 1
   },
   {
    "q": "After her left kidney is removed, her hematocrit falls to 31.7% and her hemoglobin to 9.2 g/dl by March 2004, and recombinant erythropoietin is needed again about three months after surgery. What does this show?",
    "options": [
     "Her marrow became unable to respond to erythropoietin after surgery",
     "Most of the erythropoietin driving her red cell excess came from the removed kidney, and her remaining kidney tissue does not make enough to prevent anemia",
     "Her liver had taken over all erythropoietin production and stopped after the operation",
     "Removing a kidney always causes heavy bleeding that explains months of anemia"
    ],
    "why": "Anemia lowers the oxygen carrying capacity of blood and should make the kidney raise erythropoietin. Her own kidneys failed long ago, so this response is too weak. Once the kidney holding the tumour was gone, she was back to the anemia of failed kidneys and needed the hormone again.",
    "notes": [
     "Her marrow responded to the tumour hormone and responds to the injections. It is the hormone that is missing.",
     "",
     "Nothing points to the liver. The lecture names the kidney as the source.",
     "Nothing in her story suggests ongoing bleeding, and the word always makes this wrong."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/16.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-intro/22.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 22
     }
    ],
    "answer": 1
   },
   {
    "q": "Besides erythropoietin, which other hormonal job have her own failed kidneys lost?",
    "options": [
     "Producing insulin to control blood glucose",
     "Turning HDL cholesterol into bile salts",
     "The 25-hydroxylation of cholecalciferol, the first step of vitamin D activation",
     "The 1-alpha-hydroxylation in proximal tubule cells that turns 25-hydroxyvitamin D into calcitriol, the active form that helps regulate calcium"
    ],
    "why": "The kidney helps regulate calcium by taking part in calcitriol synthesis. Its proximal tubule cells carry out the last step, 1-alpha-hydroxylation of 25-hydroxyvitamin D. The first hydroxylation happens in the liver.",
    "notes": [
     "Insulin comes from the pancreas. It is not a kidney function.",
     "The liver converts the cholesterol brought back by HDL into bile salts.",
     "That first step takes place in the liver, not in the kidney.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/17.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 17
     },
     {
      "src": "files/slides/physio-renal-intro/09.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 9
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "physio-case-lithium-ndi",
  "subject": "physio",
  "lecs": [
   "physio-renal-nephron",
   "physio-renal-reabs",
   "physio-renal-onsite"
  ],
  "title": "Fifteen litres a day",
  "stem": "A 37-year-old man with paranoid schizophrenia has taken lithium for over 10 years. He has a long history of passing large volumes of urine, about 15 L a day, with excessive thirst, heavy fluid intake and nocturia, getting up about every 2 hours at night. His serum sodium is 150 mmol/l, reference 133 to 146. His urine is inappropriately dilute while his serum osmolality is high. An injection of desmopressin, a synthetic form of ADH, changes neither his urine volume nor his serum osmolality.",
  "source": {
   "t": "Nephrogenic diabetes insipidus partially responsive to oral desmopressin in a subject with lithium-induced multiple endocrinopathy",
   "j": "Kamath C et al. Clinical Medicine, 2013",
   "pub": "Clinical Medicine, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4954314"
  },
  "dx": "Nephrogenic diabetes insipidus caused by long-term lithium. How lithium damages the collecting duct is beyond the course. Lithium also caused high calcium and a thyroiditis in him.",
  "qs": [
   {
    "q": "How does ADH normally reduce urine volume?",
    "options": [
     "It binds receptors on collecting duct cells, raises cAMP and makes the cells insert aquaporin-2 water pores in their apical membrane, so water follows the osmotic gradient into the medulla and blood",
     "It pumps water actively out of the collecting duct using ATP",
     "It lowers urine volume by decreasing glomerular filtration",
     "It opens water channels in the ascending limb of the loop of Henle"
    ],
    "why": "Vasopressin binds its membrane receptor, the receptor activates the cAMP second messenger system, and the cell inserts aquaporin-2 water pores into the apical membrane. Water then moves by osmosis from the 300 mOsm filtrate toward the 600 to 700 mOsm medullary interstitium and the vasa recta.",
    "notes": [
     "",
     "Water cannot be actively pumped out of the tubule. It only moves by osmosis.",
     "ADH acts on water reabsorption in the collecting duct, not on filtration.",
     "The ascending limb stays impermeable to water. ADH acts on the collecting duct."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-nephron/20.jpg",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-reabs/17.jpg",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 17
     }
    ],
    "answer": 0
   },
   {
    "q": "What do his dilute urine, high serum sodium and lack of response to desmopressin point to?",
    "options": [
     "Central diabetes insipidus, a lack of vasopressin production or secretion",
     "Nephrogenic diabetes insipidus, a renal resistance to vasopressin",
     "A normal kidney response to the large volume he drinks",
     "Primary polydipsia, in which excessive drinking is the first problem"
    ],
    "why": "The lecture separates three causes of excessive hypotonic urine. In central diabetes insipidus vasopressin is missing, so giving it works. In primary polydipsia the person drinks too much, which tends to dilute the plasma rather than concentrate it. His kidneys ignore the hormone while his plasma is concentrated, which is renal resistance to vasopressin.",
    "notes": [
     "Central diabetes insipidus would respond to desmopressin, because the hormone is what is lacking.",
     "",
     "A normal kidney would concentrate the urine when serum osmolality is high.",
     "Excessive drinking would lower his serum sodium, yet it is 150 mmol/l."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-nephron/23.jpg",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 23
     },
     {
      "src": "files/slides/physio-renal-nephron/21.jpg",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 21
     }
    ],
    "answer": 1
   },
   {
    "q": "The lecture gives about 22,500 ml a day of urine when ADH is absent. Which tubular water reabsorption still works in him?",
    "options": [
     "About 65% of the filtered water in the proximal tubule and another 20% in the descending limb, because that reabsorption is continuous and not under hormonal control",
     "None, because all water reabsorption depends on ADH",
     "The collecting duct, which reabsorbs water equally well with or without ADH",
     "The ascending limb of the loop of Henle, which reabsorbs the water the collecting duct misses"
    ],
    "why": "The proximal tubule reabsorbs about 65% of salt and water and the descending limb another 20%. This happens continuously and is unregulated. Only the final 15% is under hormonal control, so losing the ADH effect costs at most this share, about 15 ml/min of a 120 ml/min filtration rate.",
    "notes": [
     "",
     "If no water were reabsorbed he would pass about 170 L a day, not about 15 L.",
     "Without ADH the collecting duct keeps few water pores, which is why his urine is dilute.",
     "The ascending limb is impermeable to water."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/16.jpg",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 16
     },
     {
      "src": "files/slides/physio-renal-nephron/23.jpg",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 23
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is his serum sodium high at 150 mmol/l?",
    "options": [
     "Drinking a lot of water always raises plasma sodium",
     "His high sodium is the cause of his polyuria rather than its result",
     "He loses more water than salt in a dilute urine, so his plasma becomes concentrated, and that raised osmolarity also drives his thirst",
     "ADH normally makes the kidney excrete sodium, so without its effect he retains sodium"
    ],
    "why": "Urine without the ADH effect is mostly water. Losing water faster than solute concentrates the plasma, so sodium and osmolarity rise. Increased blood osmolarity is the stimulus for thirst and for ADH release, which explains his heavy drinking.",
    "notes": [
     "Drinking water dilutes the plasma. The word always makes this wrong anyway.",
     "The order is the reverse. The kidney loses water first and the plasma concentrates as a result.",
     "",
     "ADH acts on water, not on sodium excretion."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/15.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-nephron/23.jpg",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 23
     }
    ],
    "answer": 2
   },
   {
    "q": "What would you expect of his own ADH release?",
    "options": [
     "It should be normal, because ADH release depends only on blood pressure",
     "It should be absent, because lithium always destroys the posterior pituitary",
     "It should be raised, because his high plasma osmolarity stimulates osmoreceptors, but his collecting ducts do not respond to it",
     "It should be low, because a large urine volume inhibits ADH release"
    ],
    "why": "Increased blood osmolarity and decreased vascular volume activate osmoreceptors and baroreceptors, which trigger ADH release and thirst. His plasma is concentrated, so his pituitary should be releasing ADH. The failure is in the kidney response, which is why injected desmopressin did nothing.",
    "notes": [
     "Osmolarity is a main stimulus of ADH release, together with vascular volume.",
     "Desmopressin did not work, so the missing piece is the kidney response, not the hormone. The word always also makes this wrong.",
     "",
     "Losing water concentrates the plasma, which stimulates ADH release."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/15.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-nephron/17.jpg",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 17
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-renal-glucosuria",
  "subject": "physio",
  "lecs": [
   "physio-renal-reabs",
   "physio-renal-nephron",
   "physio-bioen-atp"
  ],
  "title": "Ants where she passed urine",
  "stem": "A four-year-old girl is brought in for increased thirst, and because ants gather where she passes urine. She has no polyuria, weakness, muscle cramps, burning on urination or significant weight loss, and her examination is unremarkable. Her blood pressure is 92/56 mm Hg. Her fasting blood glucose is 82.0 mg/dL and her glucose after a meal 87.0 mg/dL. Her urea is 29.6 mg/dL, creatinine 0.6 mg/dL, sodium 142.3 mEq/L and potassium 4.2 mEq/L. Her urine glucose is 100 mg/dL on repeated tests, with no proteinuria, hematuria or pyuria.",
  "source": {
   "t": "Isolated renal glucosuria due to SLC5A2 gene mutation: a rare presentation",
   "j": "Dua P et al. Brazilian Journal of Nephrology, 2025",
   "pub": "the Brazilian Journal of Nephrology, 2025",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11772041/"
  },
  "dx": "Isolated renal glucosuria caused by variants in SLC5A2, the gene of the sodium glucose transporter SGLT2. The gene name and inheritance are beyond the course.",
  "qs": [
   {
    "q": "Glucose is in her urine although her blood glucose is normal. Where is the problem?",
    "options": [
     "In filtration, because her blood glucose is high and too much is filtered",
     "In her glomerular barrier, which leaks glucose that is normally held back in the blood",
     "In tubular reabsorption, because a normal amount of glucose is filtered but her tubule fails to take all of it back",
     "In tubular secretion, because her tubules add glucose from the blood to the urine"
    ],
    "why": "The glomerulus filters small solutes from the blood, so glucose is normally present in the filtrate. Sodium glucose transporters then reabsorb it, and normally all of it is reabsorbed. With normal blood glucose the filtered load is normal, so glucose in the urine means reabsorption has failed.",
    "notes": [
     "Her fasting glucose is 82.0 mg/dL and after a meal 87.0 mg/dL, both normal.",
     "Glucose is a small solute that is filtered freely. It does not need a leak to reach the filtrate.",
     "",
     "Glucose is reabsorbed, not secreted, by the tubule."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/14.jpg",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-nephron/05.jpg",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 5
     }
    ],
    "answer": 2
   },
   {
    "q": "How does the sodium glucose transporter move glucose into the tubule cell?",
    "options": [
     "By simple diffusion of glucose down its own concentration gradient",
     "By secondary active transport, using the Na+ gradient that the basolateral Na+/K+ pump creates with ATP",
     "By antiport, exchanging one glucose for each Na+ that leaves the cell",
     "By primary active transport, splitting ATP directly at the apical membrane"
    ],
    "why": "The apical symports do not consume ATP directly. They depend on the Na+/K+ pumps at the base of the cell, which keep intracellular Na+ low. Na+ entering down its gradient drags glucose with it, which is secondary active transport.",
    "notes": [
     "Glucose is carried by the SGLT symport, coupled to Na+.",
     "",
     "SGLT is a symport. Na+ and glucose enter together.",
     "The pumps that split ATP sit on the basal surface. The apical symport does not use ATP itself."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/13.jpg",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 13
     },
     {
      "src": "files/slides/physio-renal-reabs/14.jpg",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 14
     }
    ],
    "answer": 1
   },
   {
    "q": "Why does Na+ flow into the tubule cell so easily on the apical side?",
    "options": [
     "The cell holds more Na+ than the lumen, so Na+ is pushed in against its gradient",
     "The Na+/K+ pump keeps cell Na+ near 15 mM and the cell interior near minus 70 mV, so Na+ from the 145 mM lumen moves in down both its chemical and electrical gradients",
     "The cell interior is positive, which attracts Na+",
     "Na+ enters only through the tight junctions, never across the apical membrane"
    ],
    "why": "The lecture shows lumen Na+ at 145 mM, cell Na+ at 15 mM and a cell interior at minus 70 mV. Entry across the apical membrane is therefore downhill, while exit across the basolateral membrane is uphill and needs the pump. This downhill entry is the energy that drives glucose in with it.",
    "notes": [
     "Cell Na+ is low, about 15 mM, compared with 145 mM in the lumen.",
     "",
     "The pump makes the cell interior negative.",
     "Na+ crosses the apical membrane, and backleak through the tight junction is a separate pathway. The word never makes this wrong."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/12.jpg",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 12
     },
     {
      "src": "files/slides/physio-renal-reabs/11.jpg",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 11
     }
    ],
    "answer": 1
   },
   {
    "q": "In which segment is most filtered glucose normally reabsorbed?",
    "options": [
     "The thick ascending limb of the loop of Henle",
     "The proximal convoluted tubule, with its brush border and abundant mitochondria",
     "The collecting duct, under the control of ADH",
     "The glomerulus, before the filtrate reaches the tubule"
    ],
    "why": "The proximal convoluted tubule reabsorbs about two thirds of the filtrate together with nutrients. Its microvilli and abundant mitochondria provide surface and ATP for active transport.",
    "notes": [
     "The ascending limb reabsorbs Na+ and Cl-.",
     "",
     "The collecting duct adjusts water under hormonal control. Glucose is taken back much earlier.",
     "The glomerulus filters. Reabsorption happens in the tubule."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-reabs/15.jpg",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-nephron/05.jpg",
      "lec": "Renal physiology 2: physiology of the nephron",
      "n": 5
     }
    ],
    "answer": 1
   },
   {
    "q": "Which drug gives a healthy kidney the same urine finding as hers?",
    "options": [
     "Digoxin, which blocks the Na+/K+ ATPase of heart cells",
     "Desmopressin, which acts like ADH on the collecting duct",
     "An SGLT2 inhibitor, which blocks glucose reabsorption in the proximal tubule",
     "An ACE inhibitor, which lowers angiotensin II"
    ],
    "why": "The ATP lecture shows SGLT2 inhibitors acting on the renal proximal tubule. Blocking the transporter stops glucose reabsorption, so glucose appears in the urine although blood glucose is not high, just as in her.",
    "notes": [
     "Digoxin acts on the Na+/K+ pump. It does not cause glucose in the urine.",
     "Desmopressin changes water handling, not glucose.",
     "",
     "An ACE inhibitor acts on the renin angiotensin system, not on glucose transport."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/18.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-reabs/14.jpg",
      "lec": "Renal physiology 5: tubular reabsorption",
      "n": 14
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-reninoma",
  "subject": "physio",
  "lecs": [
   "physio-renal-onsite",
   "physio-renal-gfr-reg"
  ],
  "title": "Pressure that would not come down",
  "stem": "A 33-year-old man has had high blood pressure since the age of 28, with severe headaches, intense thirst, frequent urination, nocturia and dizziness. On a calcium channel blocker his blood pressure is 210/120 mmHg. His potassium is 2.4 to 3.0 mEq/L, reference 3.2 to 4.8, and his urine contains 276 mEq of potassium per 24 hours, reference 25 to 125. His creatinine is 0.9 mg/dL. His direct renin is 352 pg/mL, reference 2.7 to 16.5, and his aldosterone 1114 pmol/L, reference 137 to 486. CT angiography shows no narrowing of his renal arteries.",
  "source": {
   "t": "Juxtaglomerular cell tumour of the kidney: a rare cause of resistant hypertension",
   "j": "Skarakis NS et al. Endocrinology, Diabetes & Metabolism Case Reports, 2022",
   "pub": "Endocrinology, Diabetes & Metabolism Case Reports, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8789008"
  },
  "dx": "A juxtaglomerular cell tumour, or reninoma, of the right kidney. After nephrectomy his renin, aldosterone and potassium returned to normal. How aldosterone makes the kidney lose potassium is beyond the course.",
  "qs": [
   {
    "q": "Which cells normally secrete renin, and what do they sense?",
    "options": [
     "Mesangial cells, which turn ATP into renin",
     "Granular juxtaglomerular cells, modified smooth muscle cells of the afferent arteriole that act as mechanoreceptors for blood pressure",
     "Macula densa cells, which secrete renin whenever NaCl in the filtrate rises",
     "Cells of the adrenal cortex, next to the aldosterone-making cells"
    ],
    "why": "Granular cells wrap around the arterioles close to the macula densa. They contain secretory granules of renin and sense blood pressure in the afferent arteriole. His tumour is made of these cells.",
    "notes": [
     "Mesangial cells may contract and limit GFR. Renin is stored in the granular cells.",
     "",
     "The macula densa senses NaCl, and more NaCl in the distal tubule inhibits renin release.",
     "The adrenal cortex makes aldosterone. Renin comes from the kidney."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/07.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 7
     },
     {
      "src": "files/slides/physio-renal-onsite/04.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 4
     }
    ],
    "answer": 1
   },
   {
    "q": "Why is a high renin so striking at a pressure of 210/120 mmHg?",
    "options": [
     "High pressure and volume normally inhibit renin release from the granular cells, so a high renin at this pressure means a source that ignores the baroreceptor signal",
     "His renin is high because his renal arteries are narrowed",
     "His renin is high because his GFR is very low",
     "High pressure always stimulates renin to protect the kidney from damage"
    ],
    "why": "Low blood volume stimulates the renal baroreceptors and the granular cells release renin. Increased blood volume inhibits them, and more Na+ reaching the macula densa also inhibits renin release. His pressure should therefore drive renin down, yet it is high.",
    "notes": [
     "",
     "CT angiography showed no narrowing of his renal arteries.",
     "His creatinine is 0.9 mg/dL, which does not suggest a low GFR.",
     "The normal response to high pressure is less renin. The word always makes this wrong too."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/18.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 18
     },
     {
      "src": "files/slides/physio-renal-onsite/07.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 7
     }
    ],
    "answer": 0
   },
   {
    "q": "How does his excess renin lead to a high aldosterone?",
    "options": [
     "His low potassium is what stimulates the adrenal cortex",
     "Renin acts directly on the adrenal cortex with no other step",
     "Renin converts angiotensin I into angiotensin II, which is itself aldosterone",
     "Renin converts angiotensinogen into angiotensin I, ACE in the lungs and kidneys converts it into angiotensin II, and angiotensin II stimulates the adrenal cortex to secrete aldosterone"
    ],
    "why": "Renin is an enzyme acting on angiotensinogen, a blood protein, to make angiotensin I. ACE turns angiotensin I into angiotensin II, and angiotensin II stimulates the adrenal cortex to secrete aldosterone.",
    "notes": [
     "It is a high potassium that stimulates the adrenal cortex directly. His potassium is low.",
     "Renin is an enzyme of the cascade, not a direct signal to the adrenal.",
     "ACE converts angiotensin I into angiotensin II. Renin acts one step earlier.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/09.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/25.jpg",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     },
     {
      "src": "files/slides/physio-renal-onsite/19.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 19
     }
    ],
    "answer": 3
   },
   {
    "q": "How does this cascade raise his blood pressure?",
    "options": [
     "ANP from his atria adds to the vasoconstriction",
     "Aldosterone constricts arterioles directly, while angiotensin II lowers plasma volume",
     "Angiotensin II constricts arterioles throughout the body, and aldosterone increases Na+ and water reabsorption in the cortical collecting ducts, which expands plasma volume",
     "Renin itself is the potent vasoconstrictor of the system"
    ],
    "why": "Angiotensin II is a potent vasoconstrictor that raises pressure throughout the body. It also triggers aldosterone, which promotes Na+ and water reabsorption in the distal tubule and collecting duct. Vasoconstriction plus a larger plasma volume both push pressure up.",
    "notes": [
     "ANP causes vasodilation and natriuresis, and lowers renin.",
     "The roles are swapped. Angiotensin II constricts, aldosterone retains Na+ and water.",
     "",
     "Renin is an enzyme. The vasoconstrictor is angiotensin II."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr-reg/25.jpg",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     },
     {
      "src": "files/slides/physio-renal-onsite/11.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 11
     },
     {
      "src": "files/slides/physio-renal-onsite/13.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 13
     }
    ],
    "answer": 2
   },
   {
    "q": "Which statement about giving him an ACE inhibitor is correct?",
    "options": [
     "It would lower angiotensin II formation even though his tumour keeps secreting renin",
     "It would raise his aldosterone further",
     "It would stop his tumour from secreting renin",
     "It would act exclusively by blocking ADH release"
    ],
    "why": "ACE converts angiotensin I into angiotensin II. Blocking it removes the active hormone downstream of renin, so vasoconstriction and aldosterone secretion fall, whatever the amount of renin.",
    "notes": [
     "",
     "Less angiotensin II means less stimulation of the adrenal cortex.",
     "The drug acts one step after renin. It does not reach the granular cells.",
     "Its main action is on angiotensin II formation, and the word exclusively makes this wrong."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-onsite/09.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 9
     },
     {
      "src": "files/slides/physio-renal-onsite/10.jpg",
      "lec": "Renal physiology 7: on-site revision (GFR control and RAAS)",
      "n": 10
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-scurvy",
  "subject": "physio",
  "lecs": [
   "physio-bioen-intro",
   "physio-bioen-lipids",
   "physio-bioen-onsite"
  ],
  "title": "Bleeding gums and corkscrew hairs",
  "stem": "A 35-year-old man, a non-smoker who does not drink alcohol and has no chronic disease, comes with lesions on his legs that he first noticed a month earlier. They are neither painful nor itchy. He also reports headaches and fever. He has a history of oesophageal irritation triggered by certain foods, including citrus fruits, and a recent gastroenterology evaluation found no digestive disease. On examination he has follicular hyperkeratosis, bleeding around the hair follicles and corkscrew hairs on his legs, gums that bleed easily after minor trauma, several hematomas and purpura on the palate. His tests are mostly normal apart from an ESR of 41 mm/hr.",
  "source": {
   "t": "Clinical Diagnosis and Treatment of Scurvy in a Young Adult With Poor Dietary Habits: A Case Report and Literature Review",
   "j": "Saeid L et al. Case Reports in Dermatological Medicine, 2024",
   "pub": "Case Reports in Dermatological Medicine, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11530288/"
  },
  "dx": "Scurvy, vitamin C deficiency, diagnosed clinically. The role of vitamin C in collagen, which explains the bleeding, is beyond the course.",
  "qs": [
   {
    "q": "Why does his illness depend on what he eats?",
    "options": [
     "Adults need vitamins only during periods of growth",
     "Vitamin C is an essential nutrient, which his body cannot synthesize, so it must be consumed in the diet",
     "Vitamin C is a macronutrient that must be eaten in large quantities every day",
     "Vitamin C is made from glucose in his liver, so his illness must come from liver disease"
    ],
    "why": "Essential nutrients cannot be synthesized in the body and must be consumed in the diet. The lecture lists most vitamins among them, including vitamin C. Avoiding citrus fruits removed a major source.",
    "notes": [
     "Nutrients are also needed for repair and maintenance of the body, at every age.",
     "",
     "Vitamins are micronutrients, needed only in small quantities.",
     "His body cannot make it, which is what essential means."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/15.jpg",
      "lec": "Bioenergetics 1: introduction",
      "n": 15
     },
     {
      "src": "files/slides/physio-bioen-intro/14.jpg",
      "lec": "Bioenergetics 1: introduction",
      "n": 14
     }
    ],
    "answer": 1
   },
   {
    "q": "Which statement about micronutrients, the group his vitamin belongs to, is correct?",
    "options": [
     "They include water and fats",
     "They are harmless whatever amount is eaten",
     "They are macromolecules needed in larger amounts than proteins",
     "They must be present in the daily diet but only in small amounts, and they can be harmful if ingested in large quantities"
    ],
    "why": "Micronutrients are vitamins and minerals, required only in small quantities. The revision questions add that they can be harmful in large amounts. Water, carbohydrates, lipids and proteins are the macronutrients.",
    "notes": [
     "Water and fats are macronutrients.",
     "The revision states they can be harmful in large quantities, so harmless whatever the amount is wrong.",
     "Only small quantities of micronutrients are required.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/44.jpg",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 44
     },
     {
      "src": "files/slides/physio-bioen-intro/14.jpg",
      "lec": "Bioenergetics 1: introduction",
      "n": 14
     }
    ],
    "answer": 3
   },
   {
    "q": "Which statement about vitamin C and dietary fat is correct?",
    "options": [
     "Vitamin C is a fat-soluble vitamin absorbed with dietary fat",
     "Vitamin C is not one of the fat-soluble vitamins A, D, E and K, so his deficiency does not come from a lack of dietary fat",
     "All vitamins are lipids and travel in lipoproteins",
     "Eating less than 20 g of fat a day is the classic cause of his disease"
    ],
    "why": "The lecture names A, D, E and K as the fat-soluble vitamins, absorbed with dietary fat, and warns that less than 20 g of fat a day risks their deficiency. Vitamin C is not on this list. His problem is a lack of fruit, not of fat.",
    "notes": [
     "Vitamin C is not among the fat-soluble vitamins.",
     "",
     "Only the fat-soluble vitamins are counted among the lipids.",
     "A very low fat intake risks deficiency of A, D, E and K, not vitamin C."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/03.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-lipids/04.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 4
     }
    ],
    "answer": 1
   },
   {
    "q": "Which statement about where vitamins sit among nutrients is correct?",
    "options": [
     "Vitamins help the growth of new body components but are not among the substances that provide energy",
     "Vitamins provide about 9 kcal per gram, like fat",
     "A diet with enough calories always contains enough vitamins",
     "Sugar and alcohol supply the vitamins a diet needs"
    ],
    "why": "The lecture sorts nutrients by role. Lipids and carbohydrates provide energy, proteins repair, minerals are necessary chemicals and vitamins help growth. Energy comes at 4 kcal per gram from carbohydrate and protein, 9 from fat and 7 from alcohol. Good nutrition therefore needs a large variety of foods.",
    "notes": [
     "",
     "Vitamins are not counted as an energy source. Fat is the one at 9 kcal per gram.",
     "Calories and vitamins come from different nutrients, and the word always makes this wrong.",
     "Sugar and alcohol are empty calories that provide few nutrients."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/07.jpg",
      "lec": "Bioenergetics 1: introduction",
      "n": 7
     },
     {
      "src": "files/slides/physio-bioen-intro/19.jpg",
      "lec": "Bioenergetics 1: introduction",
      "n": 19
     },
     {
      "src": "files/slides/physio-bioen-intro/20.jpg",
      "lec": "Bioenergetics 1: introduction",
      "n": 20
     }
    ],
    "answer": 0
   },
   {
    "q": "He is given vitamin C 500 mg twice daily and improves markedly within 10 days. Which statement about essential nutrients and RDAs is correct?",
    "options": [
     "Essential nutrients differ from one person to another",
     "The RDA is what defines which nutrients are essential",
     "The list of essential nutrients is the same for all humans, while the RDA, the amount needed, varies with age, sex, pregnancy and other factors",
     "The RDA is the maximum dose that anyone may take"
    ],
    "why": "Being essential is a biological concept that says which nutrients are necessary, the same for everyone. The RDA is a public health guideline that says how much most healthy people need, and it varies between groups. His treatment dose is a separate, therapeutic choice.",
    "notes": [
     "Which nutrients are essential is the same for all humans.",
     "The RDA says how much, not which.",
     "",
     "The RDA is a safe estimate of daily intake that meets the needs of most healthy people, not a ceiling."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-intro/17.jpg",
      "lec": "Bioenergetics 1: introduction",
      "n": 17
     },
     {
      "src": "files/slides/physio-bioen-intro/15.jpg",
      "lec": "Bioenergetics 1: introduction",
      "n": 15
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-von-gierke",
  "subject": "physio",
  "lecs": [
   "physio-bioen-regulation"
  ],
  "title": "A baby with a swollen belly",
  "stem": "A seven-month-old girl, born of a consanguineous marriage, has had four months of progressive abdominal distention, vomiting and lethargy, with one earlier admission for the same complaints. Her weight is below the 10th percentile and her length below the 5th. Her liver span is 14 cm, and her spleen and kidneys are not palpable. Her blood shows low hemoglobin, low glucose, high lactic acid, hyperlipidemia, hyperuricemia and a mild rise of liver enzymes, with a normal creatine kinase and a high anion gap metabolic acidosis. A liver biopsy shows a mosaic of enlarged hepatocytes with glycogen and lipid vacuoles.",
  "source": {
   "t": "Dietary Therapy for Von Gierke's Disease: A Case Report",
   "j": "Raza M et al. Cureus, 2017",
   "pub": "Cureus, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5630462/"
  },
  "dx": "Von Gierke disease, glycogen storage disease type I, from a lack of glucose-6-phosphatase. Why it also raises lactate, lipids and uric acid is beyond the course.",
  "qs": [
   {
    "q": "Her liver is packed with glycogen, yet her blood glucose is low. Which enzyme defect explains both?",
    "options": [
     "Glycogen synthase, which builds glycogen from glucose",
     "Muscle glycogen phosphorylase, which breaks down muscle glycogen",
     "Hexokinase, which phosphorylates glucose when it enters cells",
     "Glucose-6-phosphatase, which removes the phosphate from glucose 6-phosphate so that free glucose can leave liver cells"
    ],
    "why": "Glucose 6-phosphate is the crossroads of glucose storage and use. Glucose-6-phosphatase, found in liver, kidney and intestinal cells, turns it back into free glucose for the blood. Without it the liver keeps storing glycogen but cannot export glucose.",
    "notes": [
     "Without glycogen synthase her liver would hold less glycogen, not more.",
     "That is the muscle enzyme missing in McArdle disease, with exercise pain and a raised creatine kinase.",
     "Without hexokinase glucose would not even be trapped in the liver.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/40.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     },
     {
      "src": "files/slides/physio-bioen-regulation/37.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 37
     }
    ],
    "answer": 3
   },
   {
    "q": "Why does hexokinase trap the glucose that enters her liver cells?",
    "options": [
     "It turns glucose into glucose 6-phosphate, and phosphorylated compounds cannot pass through the cell membrane",
     "It splits glucose into two pyruvate in one step",
     "It needs insulin to let glucose out of the cell again",
     "It links glucose into glycogen at once"
    ],
    "why": "Hexokinase transfers a phosphate from ATP to glucose. This keeps the cell glucose concentration low, favouring further entry, and stops the sugar leaving, because phosphorylated compounds cannot cross the membrane. Only glucose-6-phosphatase can undo it.",
    "notes": [
     "",
     "Glycolysis splits glucose into pyruvate in 10 steps, not one.",
     "Leaving the cell needs the phosphate removed. Insulin is not the key here.",
     "Glycogen synthase builds glycogen, a later step."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/32.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-regulation/40.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is her muscle spared, with a normal creatine kinase?",
    "options": [
     "Muscle has no glucose-6-phosphatase anyway, because the enzyme is found in liver, kidney and intestinal cells, so muscle glycogen normally serves the muscle's own glycolysis",
     "Muscle stores only a small fraction of the body glycogen",
     "Muscle lacks hexokinase and does not use glucose",
     "Muscle releases its glucose into the blood all the time"
    ],
    "why": "The lecture places glucose-6-phosphatase in liver, kidney and intestinal cells only, while hexokinase is in all cells. Muscle glycogen is broken down for the fibre's own glycolysis, not exported. Losing the enzyme therefore hits the organs that feed blood glucose, not muscle.",
    "notes": [
     "",
     "About 75% of body glycogen is in skeletal muscle.",
     "Hexokinase is present in all cells.",
     "Without glucose-6-phosphatase muscle cannot release free glucose into the blood."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/40.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     },
     {
      "src": "files/slides/physio-bioen-regulation/36.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 36
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does she become hypoglycemic between feeds even though gluconeogenesis is intact?",
    "options": [
     "Glycogenolysis and gluconeogenesis both need the final step that releases free glucose from her liver, and that step is missing",
     "Gluconeogenesis takes place exclusively in muscle",
     "Gluconeogenesis turns glucose into glycogen, so it cannot raise blood glucose",
     "Gluconeogenesis happens only during long fasts, so it never runs between feeds"
    ],
    "why": "Between meals, glycogenolysis and gluconeogenesis keep blood glucose up. Gluconeogenesis forms new glucose from lactic acid, amino acids and glycerol and is always taking place. The lecture diagram of making glucose shows new glucose passing through glucose 6-phosphate before it becomes free glucose, so both routes need the enzyme she lacks.",
    "notes": [
     "",
     "The liver is the main site, and the word exclusively makes this wrong.",
     "Making glycogen is glycogenesis. Gluconeogenesis makes new glucose from non-carbohydrates.",
     "Gluconeogenesis is always taking place, on a large scale during fasting. The word never makes this wrong."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/39.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 39
     },
     {
      "src": "files/slides/physio-bioen-regulation/37.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 37
     },
     {
      "src": "files/slides/physio-bioen-regulation/40.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 40
     }
    ],
    "answer": 0
   },
   {
    "q": "She is given frequent high-carbohydrate meals with uncooked cornstarch, and told to limit sucrose, fructose and galactose. Why does this make sense?",
    "options": [
     "Cellulose would work even better, since it is also a glucose polymer",
     "Cornstarch is converted into fat, which neurons burn in place of glucose",
     "Starch is a digestible polymer of glucose, so its digestion supplies glucose to the blood from the gut, whereas fructose and galactose must first be turned into glucose by the small intestine and liver",
     "Fructose and galactose enter the blood already as glucose and bypass the liver"
    ],
    "why": "Starch, cellulose and glycogen are all glucose polymers, but humans lack the enzyme to digest cellulose. Carbohydrate digestion ultimately generates glucose. Galactose and fructose must be converted to glucose in the small intestine and liver, a route her liver cannot finish. Why uncooked cornstarch releases its glucose slowly is beyond the course.",
    "notes": [
     "Humans lack the enzyme to digest cellulose.",
     "Neurons cannot use fat, which is why fat spares glucose for them.",
     "",
     "The small intestine and liver must first convert them to glucose."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-regulation/08.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 8
     },
     {
      "src": "files/slides/physio-bioen-regulation/09.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 9
     },
     {
      "src": "files/slides/physio-bioen-regulation/06.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 6
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-abetalipo",
  "subject": "physio",
  "lecs": [
   "physio-bioen-lipids"
  ],
  "title": "A child who did not thrive",
  "stem": "A young girl has episodes of diarrhoea, abdominal pain and failure to thrive, and her diagnosis is confirmed at the age of 4. A fresh blood film shows acanthocytosis in virtually every cell. Her plasma total cholesterol is 1.68 mmol/L, with 1.57 mmol in the high-density lipoprotein fraction, and her plasma triglyceride is less than 0.1 mmol/L. Agarose electrophoresis shows no betalipoprotein band. After a fat load her plasma triglyceride does not rise, and chylomicrons are not seen at any time.",
  "source": {
   "t": "A successful spontaneous pregnancy in abetalipoproteinemia: Amsterdam or the art of vitamin replacement?",
   "j": "Ferreira F et al. BMJ Case Reports, 2014",
   "pub": "BMJ Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4265040/"
  },
  "dx": "Abetalipoproteinemia, a rare inherited disorder of lipid absorption, treated with a low-fat diet and high doses of fat-soluble vitamins. As an adult she had a healthy son. Why her red cells become acanthocytes is beyond the course.",
  "qs": [
   {
    "q": "Why does her plasma triglyceride not rise after a fat load, with no chylomicrons ever seen?",
    "options": [
     "Her lipoprotein lipase works so fast that chylomicrons are cleared before they can be measured",
     "Triglycerides are hydrophobic and must be packed into lipoproteins to travel in blood, and dietary fat reaches the blood as chylomicrons carried by lymph from the small intestine, which she cannot form",
     "Triglycerides dissolve freely in plasma, so they are filtered and lost in the urine",
     "Dietary fat is absorbed straight into the blood as free triglyceride, which the laboratory cannot detect"
    ],
    "why": "Triglycerides are nonpolar and very hydrophobic, so they travel in blood only inside lipoproteins. In the chylomicron pathway, lymph absorbs chylomicrons from the small intestine and drains into the bloodstream. If no chylomicrons are formed, the fat of a meal never reaches her plasma.",
    "notes": [
     "Lipoprotein lipase acts on chylomicrons already in the blood. Her chylomicrons are never seen at any time, so they are not being made.",
     "",
     "Triglycerides are hydrophobic and cannot travel freely in plasma.",
     "Absorbed fat reaches the blood packed in chylomicrons through the lymph, not as free triglyceride."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/07.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 7
     },
     {
      "src": "files/slides/physio-bioen-lipids/14.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     }
    ],
    "answer": 1
   },
   {
    "q": "She is given high doses of vitamins A, D, E and K by mouth. Why are these four at risk in her?",
    "options": [
     "They are water-soluble vitamins that she loses in her diarrhoea",
     "They are fat-soluble vitamins, absorbed together with dietary fat, so poor fat absorption risks their deficiency",
     "All four are made from cholesterol, and her cholesterol is low",
     "They are carried in blood only by HDL, which she lacks"
    ],
    "why": "The lecture states that the fat-soluble vitamins A, D, E and K are absorbed with dietary fat, and that eating less than 20 g of fat a day risks vitamin deficiency. A child who cannot absorb fat normally cannot absorb these vitamins well either.",
    "notes": [
     "A, D, E and K are the fat-soluble vitamins.",
     "",
     "Cholesterol is the precursor of vitamin D, not of all four vitamins.",
     "Her HDL fraction holds almost all of her cholesterol, so she does not lack HDL."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/03.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-lipids/13.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 13
     }
    ],
    "answer": 1
   },
   {
    "q": "Almost all of her cholesterol is in the HDL fraction. Which part of the lipoprotein processing pathway explains why HDL can still be present?",
    "options": [
     "HDL is mostly triglyceride, so it is the main carrier of dietary fat",
     "HDL forms when LDL picks up extra protein in the blood",
     "The liver produces empty HDL shells that pick up cholesterol and phospholipids from tissues, a pathway separate from the chylomicron and VLDL to LDL pathways",
     "HDL is made by the small intestine from chylomicron remnants"
    ],
    "why": "In the lecture diagram, the liver produces empty HDL shells, which pick up cholesterol and phospholipids from tissues and return filled to the liver. This HDL pathway does not start from chylomicrons or from VLDL, so it can run while those are missing.",
    "notes": [
     "HDL is about 5% triglyceride and 50% protein.",
     "In the pathway, VLDL becomes LDL. LDL does not become HDL.",
     "",
     "The liver disposes of chylomicron remnants. HDL shells come from the liver."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/14.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-lipids/10.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 10
     }
    ],
    "answer": 2
   },
   {
    "q": "The missing betalipoprotein band means she has no LDL. Where does LDL normally come from, and what is it for?",
    "options": [
     "LDL is formed inside adipocytes and never leaves them",
     "LDL forms from filled HDL on its way back to the liver",
     "The liver produces VLDL, which loses triglyceride to become LDL, mainly cholesterol, and cells take up LDL by receptor-mediated endocytosis",
     "LDL is made by the small intestine and is about 90% triglyceride, the main carrier of dietary fat"
    ],
    "why": "In the VLDL and LDL pathway, the liver produces VLDL, its triglycerides are removed and stored in adipocytes, and VLDL becomes LDL containing mainly cholesterol, about 53%. Cells absorb LDL by receptor-mediated endocytosis, so LDL delivers cholesterol to cells.",
    "notes": [
     "LDL circulates in blood and is taken up by body cells.",
     "Filled HDL returns to the liver. It is not converted to LDL.",
     "",
     "The 90% triglyceride particle from the gut is the chylomicron. LDL is 6% triglyceride."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/14.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-lipids/10.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 10
     }
    ],
    "answer": 2
   },
   {
    "q": "Why does poor absorption of dietary fat weigh so heavily on her energy supply?",
    "options": [
     "Fat contains less energy per gram than carbohydrate, so losing it matters only for vitamins",
     "Neurons run mainly on fat, so without dietary fat her brain has no fuel",
     "Fat is hydrophilic and holds water, so losing it causes diarrhoea but not energy loss",
     "Fat contains over twice as much energy as carbohydrate, 9 against 4 kcal per gram, and normally covers much of resting energy needs"
    ],
    "why": "The lecture gives 9 kcal/g for fat against 4 kcal/g for carbohydrate, and states that a well-nourished adult meets 80% to 90% of resting energy needs from fat. Fat also spares glucose and protein. Losing much of the fat in her food removes a dense source of energy, which fits her failure to thrive.",
    "notes": [
     "Fat holds over twice the energy of carbohydrate per gram.",
     "Neurons cannot use fat. Fat spares glucose for them.",
     "Fat is hydrophobic, which is why it is a compact energy store.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-lipids/02.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 2
     },
     {
      "src": "files/slides/physio-bioen-lipids/03.jpg",
      "lec": "Bioenergetics 3: lipid metabolism",
      "n": 3
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "physio-case-digoxin",
  "subject": "physio",
  "lecs": [
   "physio-bioen-atp",
   "physio-renal-intro"
  ],
  "title": "A pulse of 25 at 81",
  "stem": "An 81-year-old man with atrial fibrillation treated with apixaban and digoxin, and heart failure with a preserved ejection fraction of 58%, has had a few days of worsening breathlessness on exertion, confusion and abdominal distention. At his doctor's office his heart rate is 25 bpm and his blood pressure 85/38 mmHg. In the emergency department his potassium is 6.9 mmol/L, his creatinine 3.10 mg/dL against a baseline of 0.7, and his digoxin level 2.7 ng/mL. His ECG shows a wide complex bradycardia with a ventricular rate of 48 beats per minute.",
  "source": {
   "t": "Bradycardia, Renal Failure, Atrioventricular Nodal Blockade, Shock and Hyperkalaemia Syndrome Involving Digoxin Toxicity: A Case Report",
   "j": "Shah M et al. Heart International, 2023",
   "pub": "Heart International, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10339457"
  },
  "dx": "Digoxin toxicity with acute kidney failure, hyperkalaemia and severe bradycardia, treated with digoxin antibodies and dialysis. The effect of digoxin on the AV node is beyond the course.",
  "qs": [
   {
    "q": "What does digoxin act on?",
    "options": [
     "It blocks the Na+/Ca2+ exchanger directly",
     "It inhibits ATP synthase in the mitochondria",
     "It inhibits the Na+/K+ ATPase, the pump that uses ATP to move 3 Na+ out of the cell and 2 K+ in",
     "It opens voltage-gated Na+ channels"
    ],
    "why": "The lecture shows digitalis blocking the Na+/K+ ATPase of the cardiac cell. This pump moves 3 Na+ out for 2 K+ in, using ATP.",
    "notes": [
     "The exchanger is affected indirectly, through the Na+ that builds up.",
     "Digoxin acts on the membrane pump, not on mitochondrial ATP synthesis.",
     "",
     "It acts on a pump, not on a channel."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/20.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 20
     },
     {
      "src": "files/slides/physio-bioen-atp/15.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 15
     }
    ],
    "answer": 2
   },
   {
    "q": "Why does toxic digoxin raise his plasma potassium?",
    "options": [
     "His high potassium can only come from his diet",
     "The pump normally moves K+ out of cells, so blocking it should lower plasma K+",
     "Digoxin makes cells release K+ through the Na+/Ca2+ exchanger",
     "With the pump inhibited, less K+ is moved back into cells against its gradient of about 140 mM inside and 5 mM outside, so K+ builds up in the extracellular fluid"
    ],
    "why": "Cells hold about 140 mM K+ and the extracellular fluid about 5 mM. K+ constantly leaks out and the Na+/K+ ATPase pumps it back. Blocking the pump leaves more K+ outside, and his failing kidneys excrete less of it.",
    "notes": [
     "Blocked pumps leave more K+ outside cells. The word only makes this wrong.",
     "The pump moves K+ into the cell.",
     "The exchanger swaps Na+ and Ca2+, not K+.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/14.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 14
     },
     {
      "src": "files/slides/physio-bioen-atp/15.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 15
     }
    ],
    "answer": 3
   },
   {
    "q": "At normal doses, how does digoxin strengthen heart contraction?",
    "options": [
     "It raises cell ATP, so myosin works harder",
     "It pumps Ca2+ into the cell through the Na+/K+ ATPase",
     "Na+ builds up inside the cell, so the Na+/Ca2+ exchanger removes less Ca2+, and more Ca2+ binds troponin C",
     "It has no effect on Ca2+, because the exchanger swaps one Na+ for one Ca2+"
    ],
    "why": "The Na+/Ca2+ exchanger uses the Na+ gradient to push Ca2+ out, 3 Na+ for 1 Ca2+. When the pump is blocked, cell Na+ rises, the gradient weakens and less Ca2+ leaves. More Ca2+ binds troponin C and inotropy increases.",
    "notes": [
     "The drug inhibits an ATPase. It does not raise ATP.",
     "The Na+/K+ ATPase does not carry Ca2+.",
     "",
     "The exchanger ratio is 3 Na+ for 1 Ca2+, and it is affected by the Na+ gradient."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/20.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 20
     },
     {
      "src": "files/slides/physio-bioen-atp/19.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 19
     }
    ],
    "answer": 2
   },
   {
    "q": "Why did his digoxin level climb as his creatinine rose from 0.7 to 3.10?",
    "options": [
     "The kidneys filter blood plasma and excrete therapeutic medications in the urine, so when kidney function falls the drug accumulates",
     "Digoxin is cleared exclusively by the lungs, so creatinine is unrelated",
     "Failing kidneys produce digoxin",
     "Kidney failure always lowers drug levels, because less drug is reabsorbed"
    ],
    "why": "The kidney filters plasma and removes metabolic wastes, hormones and exogenous chemicals, including therapeutic medications, which are excreted in the urine. Creatinine, a waste of creatine phosphate, rises when this filtering fails, and the drug builds up with it.",
    "notes": [
     "",
     "The kidney is a main route for removing medications, and the word exclusively makes this wrong.",
     "The kidney removes drugs. It does not make them.",
     "Failing kidneys excrete less, so levels rise. The word always makes this wrong too."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-intro/05.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 5
     },
     {
      "src": "files/slides/physio-renal-intro/06.jpg",
      "lec": "Renal physiology 1: introduction",
      "n": 6
     }
    ],
    "answer": 0
   },
   {
    "q": "Which statement about the Na+/K+ pump, the target of his drug, is correct?",
    "options": [
     "It works without ATP, using only the Na+ gradient",
     "It moves equal numbers of Na+ and K+, so it carries no net charge",
     "At rest it pumps K+ into the cell and Na+ out, keeping the gradients on which resting and action potentials depend",
     "It produces the rapid upstroke of the action potential by itself"
    ],
    "why": "At the resting potential the voltage-gated Na+ channels and most voltage-gated K+ channels are closed, and the Na+/K+ transporter pumps K+ in and Na+ out. The gradients it keeps are what the channels use during an action potential.",
    "notes": [
     "It is an ATPase. It splits ATP to move ions against their gradients.",
     "It moves 3 Na+ for 2 K+, so it carries net charge.",
     "",
     "The upstroke comes from voltage-gated Na+ channels opening."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-atp/13.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 13
     },
     {
      "src": "files/slides/physio-bioen-atp/14.jpg",
      "lec": "Bioenergetics 4: ATP as energy source",
      "n": 14
     }
    ],
    "answer": 2
   }
  ]
 },
 {
  "id": "physio-case-dnp",
  "subject": "physio",
  "lecs": [
   "physio-bioen-balance",
   "physio-bioen-regulation"
  ],
  "title": "A slimming pill that turned up the heat",
  "stem": "A 32-year-old man with hypertension, proteinuria, current anabolic steroid use and earlier cocaine abuse has taken 2,4-dinitrophenol for four days to lose weight, 1.4 g in total, aiming at 200 mg three times daily. About 6 hours after his last dose he arrives with anxiety, breathlessness and a feeling of overheating. He is agitated, sweating, breathing 40 times a minute, with a heart rate of 126 bpm and blood pressure of 185/101 mmHg. After intubation his core temperature peaks at 38.9 °C and his glucose falls to 2.7 mmol/L, while his lactate stays normal. On day 6, sedated and ventilated, his resting energy expenditure is about 3,500 kcal a day.",
  "source": {
   "t": "Runaway uncoupling in 2,4-dinitrophenol poisoning: Clinical and mitochondrial observations from two cases",
   "j": "Lindeman E et al. Toxicology Reports, 2025, case 2",
   "pub": "Toxicology Reports, 2025",
   "u": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12756549/"
  },
  "dx": "2,4-dinitrophenol poisoning, a mitochondrial uncoupler. He was extubated on day 7 and recovered fully. Why the extra CO2 worsens the poisoning is beyond the course.",
  "qs": [
   {
    "q": "How does 2,4-dinitrophenol act on his mitochondria?",
    "options": [
     "It is a protonophore that lets H+ return to the matrix without passing through ATP synthase",
     "It blocks complex IV, so electrons can no longer reach oxygen",
     "It stops glycolysis in the cytoplasm",
     "It blocks ATP synthase while the proton gradient keeps growing"
    ],
    "why": "The electron transport chain pumps H+ into the intermembrane space, and ATP synthase uses the H+ flowing back to make ATP. DNP creates a proton leak that lets H+ return without passing through ATP synthase, so respiration is uncoupled from ATP synthesis.",
    "notes": [
     "",
     "That is cyanide, which inhibits cytochrome c oxidase.",
     "DNP acts on the inner mitochondrial membrane, not on glycolysis.",
     "DNP dissipates the gradient. It does not let it grow."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/03.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 3
     },
     {
      "src": "files/slides/physio-bioen-balance/02.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 2
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does he overheat?",
    "options": [
     "Electron transport stops, and the blocked electrons release heat",
     "His mitochondria make far more ATP than usual, and ATP itself is hot",
     "Energy released by fuel oxidation that would normally be captured in ATP is released as heat instead",
     "Heat production is not part of how this drug acts"
    ],
    "why": "Glucose catabolism transfers as much energy as possible to ATP, and the rest is released as heat. When H+ bypasses ATP synthase, the energy of the gradient is no longer captured in ATP, so heat production rises sharply.",
    "notes": [
     "Electron transport speeds up with DNP. It stops with cyanide.",
     "ATP synthesis falls with DNP.",
     "",
     "The comparison table gives DNP a large rise in heat production."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/05.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 5
     },
     {
      "src": "files/slides/physio-bioen-regulation/14.jpg",
      "lec": "Bioenergetics 2: regulation of energy metabolism",
      "n": 14
     }
    ],
    "answer": 2
   },
   {
    "q": "Why is his energy expenditure about 3,500 kcal a day while he lies sedated?",
    "options": [
     "Electron transport and fuel oxidation speed up as the cells try to rebuild the gradient, so O2 consumption and CO2 production rise",
     "His ATP synthesis rises, which burns more fuel",
     "His O2 consumption falls, as it does after cyanide",
     "His cells switch fully to glycolysis, so no CO2 is formed"
    ],
    "why": "With DNP, electron transport, O2 consumption and fuel oxidation all go up while ATP synthesis goes down. Burning fuel to no useful end raises energy expenditure and CO2 output, which is why he breathes 40 times a minute. His normal lactate fits aerobic metabolism running flat out.",
    "notes": [
     "",
     "ATP synthesis falls with DNP.",
     "O2 consumption falls with cyanide, but rises with DNP.",
     "His lactate stays normal, and oxidation of fuel in the mitochondria produces CO2."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/05.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 5
     }
    ],
    "answer": 0
   },
   {
    "q": "Which statement compares his poisoning with cyanide poisoning correctly?",
    "options": [
     "Both lower ATP synthesis, but cyanide stops electron transport and O2 consumption while DNP increases them",
     "Both increase O2 consumption and heat production",
     "Cyanide is the uncoupler and DNP inhibits complex IV",
     "DNP leaves the proton gradient intact, unlike cyanide"
    ],
    "why": "Cyanide inhibits complex IV, so respiration is inhibited. DNP is a protonophore, so respiration is uncoupled from ATP synthesis. Both cut ATP and both lower the proton gradient, but they move O2 consumption, electron transport and fuel oxidation in opposite directions.",
    "notes": [
     "",
     "Cyanide lowers O2 consumption, and heat is not its defining effect.",
     "The roles are swapped.",
     "DNP lowers the proton gradient. That is how it acts."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/05.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 5
     },
     {
      "src": "files/slides/physio-bioen-balance/04.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 4
     }
    ],
    "answer": 0
   },
   {
    "q": "Why did he expect the drug to make him lose weight?",
    "options": [
     "The drug raises leptin, the hunger hormone",
     "The drug blocks fat absorption from the gut",
     "Body weight is fixed by a set point, so drugs can never change it",
     "Weight depends on energy balance, and the drug raises energy output above intake, so stored fuel is burned"
    ],
    "why": "Weight is stable when energy intake and output are equal, rises when intake exceeds output and falls when output exceeds intake. Uncoupling turns fuel into heat, raising output without any gain in useful work.",
    "notes": [
     "Leptin is the satiety hormone, and DNP is not described as acting on it.",
     "Nothing in its mechanism acts on the gut. It acts on mitochondria.",
     "There is a set point, but weight still follows energy balance. The word never makes this wrong.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/07.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 7
     },
     {
      "src": "files/slides/physio-bioen-balance/08.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 8
     }
    ],
    "answer": 3
   }
  ]
 },
 {
  "id": "physio-case-pomc",
  "subject": "physio",
  "lecs": [
   "physio-bioen-onsite",
   "physio-bioen-balance"
  ],
  "title": "A boy who never felt full",
  "stem": "A boy born to consanguineous parents had bilateral pneumothorax and asymptomatic hypoglycemia after birth. A deficiency of ACTH was diagnosed on day 5, and he has taken hydrocortisone since day 6. He has severe hyperphagia. At 5 years he weighs 82 kg for a height of 142 cm, a BMI of 40.7 kg/m2. His fasting insulin is 20.4 μU/mL, normal being below 5, and his triglycerides 3.8 mmol/L. Both his parents carry the same genetic variant as he does, in one copy.",
  "source": {
   "t": "Beneficial Effects of Setmelanotide in a 5-Year-Old Boy With POMC Deficiency and on His Caregivers",
   "j": "Dubern B et al. JCEM Case Reports, 2023",
   "pub": "JCEM Case Reports, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10580505"
  },
  "dx": "Proopiomelanocortin deficiency from a homozygous POMC variant, c.251G>A, treated with setmelanotide, a melanocortin-4 receptor agonist. The drug is beyond the course.",
  "qs": [
   {
    "q": "A single missing molecule can explain both his ACTH deficiency and his hunger. Which one?",
    "options": [
     "Neuropeptide Y, made in the arcuate nucleus",
     "Proopiomelanocortin, the precursor cleaved into ACTH and alpha-melanocyte stimulating hormone",
     "Leptin, the satiety hormone made by adipocytes",
     "Ghrelin, the hunger hormone made by the stomach"
    ],
    "why": "The lecture shows proopiomelanocortin derivatives: gamma-MSH, ACTH, beta-lipotropin and, from ACTH, alpha-MSH. Losing the precursor removes both the hormone that drives the adrenal cortex and the melanocortin that signals satiety.",
    "notes": [
     "Neuropeptide Y stimulates appetite. Losing it would not cause hyperphagia or ACTH deficiency.",
     "",
     "Leptin is not a precursor of ACTH.",
     "A ghrelin defect would reduce hunger and would not touch ACTH."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/24.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 24
     },
     {
      "src": "files/slides/physio-bioen-onsite/26.jpg",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 26
     }
    ],
    "answer": 1
   },
   {
    "q": "Why can he not feel satiety?",
    "options": [
     "Ghrelin is a long-term regulator, and he lacks it",
     "His arcuate POMC neurons cannot release alpha-MSH, so melanocortin-3 and -4 receptors of the paraventricular nucleus are not activated",
     "The melanocortin pathway normally increases food intake, so its loss should make him thin",
     "His NPY and AgRP neurons are missing"
    ],
    "why": "In the arcuate nucleus, POMC neurons make alpha-MSH, which acts on melanocortin-3 and -4 receptors in the paraventricular nucleus to reduce food intake and increase energy expenditure through the sympathetic system. Without alpha-MSH this anorexigenic signal is lost, while the orexigenic NPY and AgRP signal is left unopposed.",
    "notes": [
     "Ghrelin is a short-term regulator, and a hunger signal.",
     "",
     "Melanocortins inhibit eating.",
     "Losing NPY and AgRP would remove hunger signals, not satiety."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/26.jpg",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 26
     },
     {
      "src": "files/slides/physio-bioen-balance/25.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 25
     }
    ],
    "answer": 1
   },
   {
    "q": "His large fat mass should give him a high leptin. Why does it not stop his eating?",
    "options": [
     "Leptin levels do not depend on fat stores",
     "Leptin is made by the stomach and falls after every meal",
     "Leptin acts partly by stimulating melanocortin secretion from POMC neurons, and that output is what he lacks",
     "Leptin is an orexigenic hormone that drives hunger"
    ],
    "why": "Leptin is secreted by adipocytes in proportion to fat stores and informs the brain how much fat we have. In the arcuate nucleus it inhibits the NPY and AgRP neurons and stimulates melanocortin secretion. With no POMC, the melanocortin arm of its message has nowhere to go.",
    "notes": [
     "Leptin is proportionate to fat stores.",
     "That describes ghrelin. Leptin comes from adipose tissue.",
     "",
     "Leptin is the anorexigenic, satiety hormone."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-balance/32.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     },
     {
      "src": "files/slides/physio-bioen-onsite/08.jpg",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 8
     }
    ],
    "answer": 2
   },
   {
    "q": "His fasting insulin is 20.4 μU/mL. Which statement about insulin and appetite is correct?",
    "options": [
     "Insulin has no receptors in the brain",
     "Insulin is secreted by adipocytes in proportion to fat",
     "Insulin acts in the brain like leptin, as an index of fat stores, but its effect on appetite is weaker than that of leptin",
     "Insulin is an orexigenic hormone, so his high level is what causes his hunger"
    ],
    "why": "Insulin from pancreatic beta cells has receptors in the brain and, like leptin, works as an index of body fat. It inhibits NPY and AgRP secretion but has a weaker effect on appetite than leptin, so it cannot make up for his missing melanocortin signal.",
    "notes": [
     "Insulin has receptors in the brain.",
     "Insulin comes from pancreatic beta cells. Leptin comes from adipocytes.",
     "",
     "Insulin is a satiety hormone."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/30.jpg",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 30
     },
     {
      "src": "files/slides/physio-bioen-balance/32.jpg",
      "lec": "Bioenergetics 5: energy balance",
      "n": 32
     }
    ],
    "answer": 2
   },
   {
    "q": "He is given setmelanotide, an agonist of the melanocortin-4 receptor, and loses 30 kg in 12 months. Why does it work?",
    "options": [
     "It restores the production of proopiomelanocortin",
     "It blocks ghrelin receptors in the stomach",
     "It activates the melanocortin-4 receptor directly, standing in for the missing alpha-MSH downstream of his defect",
     "It replaces leptin, which he is unable to make"
    ],
    "why": "Alpha-MSH from POMC neurons normally acts on melanocortin-3 and -4 receptors in the paraventricular nucleus to reduce food intake. His receptors are intact, so an agonist acting on them bypasses the missing hormone. The drug itself is beyond the course.",
    "notes": [
     "An agonist acts on the receptor. It does not repair the gene.",
     "Ghrelin receptors are in the brain, and the drug acts on melanocortin receptors.",
     "",
     "His adipocytes can make leptin. His problem lies downstream of it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-onsite/26.jpg",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 26
     },
     {
      "src": "files/slides/physio-bioen-onsite/28.jpg",
      "lec": "Bioenergetics 7: on-site revision (appetite and nutrients)",
      "n": 28
     }
    ],
    "answer": 2
   }
  ]
 }
]);

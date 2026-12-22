/* Clinical case bank: one vignette per question. teach = built from the lectures, else a published case report. */
SINA.vbank = (SINA.vbank || []).concat([
 {
  "id": "mix02-rhythm-drug-weight",
  "subject": "semio",
  "lecs": [
   "semio-endo-thyroid",
   "biochem-thyroid"
  ],
  "title": "Losing weight on a heart rhythm drug",
  "stem": "A 66-year-old man takes amiodarone for atrial fibrillation. He presents with a fast heart rate, breathlessness on ordinary effort and unexplained weight loss. His TSH is below 0.05 mIU/L, free T3 13.9 pmol/L and free T4 72 pmol/L.",
  "qs": [
   {
    "q": "Which heart finding also belongs to his thyrotoxicosis syndrome, and which property of his drug does the course link to hyperthyroidism?",
    "options": [
     "A diastolic murmur, mostly at the base, and the iodine in its molecule",
     "A diastolic murmur, mostly at the base, and its triggering of antibodies to the TSH receptor",
     "A systolic murmur, mostly at the apex, and its triggering of antibodies to the TSH receptor",
     "A systolic murmur, mostly at the apex, and the iodine in its molecule"
    ],
    "why": "From the thyroid semiology lecture: weight loss, a persistent fast heart rate and exertional breathlessness belong to the thyrotoxicosis syndrome common to all causes of hyperthyroidism, whose cardiovascular signs also include loud, ringing heart sounds and a systolic murmur heard mostly at the apex. From the thyroid hormones lecture: amiodarone is an antiarrhythmic whose structure includes iodine, listed as a cause of iatrogenic hyperthyroidism, which is why thyroid function is checked before it is prescribed and every 6 months afterwards. The authors could not settle the mechanism in this man and thought a destructive thyroiditis from the drug possible, which is why prednisone was added to carbimazole (beyond the course).",
    "notes": [
     "The thyrotoxicosis syndrome brings a systolic murmur heard mostly at the apex, not a diastolic one at the base. The iodine link to the drug is right.",
     "The murmur of thyrotoxicosis is systolic and mostly apical, and the lecture blames the iodine in the drug molecule, not antibodies.",
     "The murmur is right, but the lecture links amiodarone to hyperthyroidism through the iodine its structure contains. Antibodies stimulating the TSH receptor define Graves disease.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-thyroid/20.jpg",
      "lec": "Thyroid semiology",
      "n": 20
     },
     {
      "src": "files/slides/semio-endo-thyroid/25.jpg",
      "lec": "Thyroid semiology",
      "n": 25
     },
     {
      "src": "files/slides/biochem-thyroid/30.jpg",
      "lec": "Thyroid hormones",
      "n": 30
     },
     {
      "src": "files/slides/biochem-thyroid/32.jpg",
      "lec": "Thyroid hormones",
      "n": 32
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Cardiac evaluation in amiodarone-induced thyroid dysfunction with suspected cardiac ischemia?: a case report and review of the literature",
   "j": "Aubry Y et al. Journal of Medical Case Reports, 2024",
   "pub": "Journal of Medical Case Reports, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11064290/"
  },
  "dx": "Amiodarone-induced thyrotoxicosis in a man treated for atrial fibrillation, managed with carbimazole and then prednisone."
 },
 {
  "id": "mix02-thirsty-after-surgery",
  "subject": "semio",
  "lecs": [
   "semio-endo-pituitary",
   "biochem-water"
  ],
  "title": "Thirsty the day after surgery",
  "stem": "A 42-year-old man has a large non-functioning pituitary macroadenoma that extends upward out of the sella. Part of it is removed through a subfrontal approach. On the first day after surgery he passes 200 mL of urine an hour and complains of thirst. His sodium is 149 mEq/L, plasma osmolality 301 mOsm/kg and urine osmolality 293 mOsm/kg.",
  "qs": [
   {
    "q": "Which visual problem had the upward extension of his tumour most likely caused, and which dehydration does he now have?",
    "options": [
     "Double vision with a drooping eyelid, and an intracellular dehydration",
     "Loss of the outer visual field of both eyes, and an extracellular dehydration",
     "Loss of the outer visual field of both eyes, and an intracellular dehydration",
     "Double vision with a drooping eyelid, and an extracellular dehydration"
    ],
    "why": "From the pituitary semiology lecture: the optic chiasm lies above the pituitary and the cavernous sinuses on both sides. A suprasellar extension compresses the chiasm and gives a bitemporal visual loss, while compression of nerves III, IV and VI gives double vision and a drooping eyelid. The same lecture shows arginine vasopressin deficiency after a hypothalamic pituitary disruption, with too little AVP, polyuria and thirst. From the hydro-electrolytic lecture: ADH reabsorbs water alone in the collecting ducts, so without it free water is lost, a water cause of hypernatraemia, and diabetes insipidus causes an intracellular dehydration. His high sodium and osmolality, with a urine no more concentrated than his plasma, fit this. He had a bitemporal hemianopsia before surgery, and his tumour also invaded both cavernous sinuses.",
    "notes": [
     "His pure water loss is an intracellular dehydration, but double vision and a drooping eyelid come from the nerves in the cavernous sinuses beside the sella. Above the sella lies the optic chiasm, whose compression takes the outer half of both visual fields.",
     "The visual loss is right, but losing water alone concentrates the plasma and draws water out of the cells, an intracellular dehydration with thirst. Extracellular dehydration follows the loss of isotonic fluid, as in vomiting or diarrhoea.",
     "",
     "Upward extension reaches the optic chiasm, not the nerves of eye movement in the cavernous sinuses, and losing water alone dehydrates the cells."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-pituitary/04.jpg",
      "lec": "Pituitary semiology",
      "n": 4
     },
     {
      "src": "files/slides/semio-endo-pituitary/22.jpg",
      "lec": "Pituitary semiology",
      "n": 22
     },
     {
      "src": "files/slides/semio-endo-pituitary/24.jpg",
      "lec": "Pituitary semiology",
      "n": 24
     },
     {
      "src": "files/slides/semio-endo-pituitary/35.jpg",
      "lec": "Pituitary semiology",
      "n": 35
     },
     {
      "src": "files/slides/biochem-water/17.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 17
     },
     {
      "src": "files/slides/biochem-water/21.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 21
     },
     {
      "src": "files/slides/biochem-water/29.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 29
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "A challenging coexistence of central diabetes insipidus and cerebral salt wasting syndrome: a case report",
   "j": "Costa MM et al. Journal of Medical Case Reports, 2018",
   "pub": "Journal of Medical Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6048751/"
  },
  "dx": "Central diabetes insipidus after partial resection of a non-functioning pituitary macroadenoma, later combined with cerebral salt wasting."
 },
 {
  "id": "mix02-pancreas-watery",
  "subject": "semio",
  "lecs": [
   "semio-gi-diarrhoea",
   "biochem-water"
  ],
  "title": "Three months of watery stools",
  "stem": "A 33-year-old woman has had multiple watery, non-bloody stools a day for 3 months, lately nearly 8 a day, and has lost 50 pounds. She now has severe generalized weakness and muscle pain and finds it hard to walk. Stool cultures are negative, and imaging shows a 4.0 cm mass in the tail of the pancreas.",
  "qs": [
   {
    "q": "Which mechanism of chronic diarrhoea fits her, and which potassium disorder best explains her weakness?",
    "options": [
     "Secretory, persisting during fasting, with a high potassium",
     "Osmotic, stopping with fasting, with a high potassium",
     "Osmotic, stopping with fasting, with a low potassium",
     "Secretory, persisting during fasting, with a low potassium"
    ],
    "why": "From the diarrhoea lecture: diarrhoea lasting more than 4 weeks is chronic. Secretory diarrhoea is an active hypersecretion of water and electrolytes, profuse and watery, that persists during fasting, and endocrine tumours such as a VIPoma cause it, while osmotic diarrhoea is moderate and stops with fasting. From the hydro-electrolytic lecture: digestive losses through diarrhoea cause hypokalaemia, below 3.5 mmol/L, whose neuromuscular signs are cramps and hypotonia, while cell lysis, as in burns, raises potassium instead. Her potassium was 1.7 mEq/L. A very low potassium can itself damage muscle, as it did in her (beyond the course).",
    "notes": [
     "Her diarrhoea is secretory, but months of profuse diarrhoea are a digestive loss of potassium, a listed cause of hypokalaemia with cramps and hypotonia. The lecture ties a high potassium to cell lysis, as in burns, and to renal failure.",
     "Profuse watery diarrhoea from an endocrine tumour is secretory and persists during fasting, and digestive losses lower potassium rather than raise it.",
     "A low potassium is right, but osmotic diarrhoea comes from osmotically active substances such as lactulose and is moderate. Profuse watery diarrhoea from an endocrine tumour such as a VIPoma is secretory.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-diarrhoea/04.jpg",
      "lec": "Diarrhoea",
      "n": 4
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/18.jpg",
      "lec": "Diarrhoea",
      "n": 18
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/19.jpg",
      "lec": "Diarrhoea",
      "n": 19
     },
     {
      "src": "files/slides/semio-gi-diarrhoea/20.jpg",
      "lec": "Diarrhoea",
      "n": 20
     },
     {
      "src": "files/slides/biochem-water/23.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 23
     },
     {
      "src": "files/slides/biochem-water/24.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 24
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Successful Treatment of Hypokalemic Rhabdomyolysis Caused by a Pancreatic VIPoma: A Case Report",
   "j": "Ramirez S et al. American Journal of Case Reports, 2019",
   "pub": "American Journal of Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6883984/"
  },
  "dx": "Pancreatic VIPoma, a well differentiated neuroendocrine carcinoma, causing secretory diarrhoea and hypokalaemic rhabdomyolysis."
 },
 {
  "id": "mix02-slow-wide-beats",
  "subject": "semio",
  "lecs": [
   "semio-cv-arrhythmia",
   "biochem-water"
  ],
  "title": "Fainting at the doctor's office",
  "stem": "A 51-year-old man with known renal insufficiency faints at his doctor's office after several days of progressive weakness and fatigue. His ECG shows a heart rate of 39 beats per minute and a QRS duration of 173 ms, and he is hypotensive. His creatinine is 3.3 mg/dL, against a baseline of 1.7 mg/dL.",
  "qs": [
   {
    "q": "How should his QRS be read, and which electrolyte disorder best explains his ECG?",
    "options": [
     "Wide, from slowed ventricular depolarization, due to a low serum potassium",
     "Within normal limits, with the slow rate starting in the atria, due to a high potassium",
     "Wide, from slowed ventricular depolarization, due to a high serum potassium",
     "Within normal limits, with the slow rate starting in the atria, due to a low potassium"
    ],
    "why": "From the arrhythmia lecture: the QRS complex is ventricular depolarization and lasts 0.08 to 0.12 s in adults, so 0.173 s is a wide QRS. From the hydro-electrolytic lecture: absent renal elimination of potassium in renal failure causes hyperkalaemia, and above 6.5 mmol/L cardiac conduction disturbances occur and the prognosis is vital. His potassium was 8.6 mmol/L.",
    "notes": [
     "The QRS is wide, but renal failure stops potassium elimination and raises it. Above 6.5 mmol/L the lecture warns of cardiac conduction disturbances.",
     "A QRS of 173 ms, 0.173 s, is above the 0.08 to 0.12 s range, so it is wide, which reflects slowed depolarization of the ventricles.",
     "",
     "His QRS is wide, not normal, and failing kidneys raise potassium rather than lower it."
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-arrhythmia/11.jpg",
      "lec": "Arrhythmias",
      "n": 11
     },
     {
      "src": "files/slides/semio-cv-arrhythmia/12.jpg",
      "lec": "Arrhythmias",
      "n": 12
     },
     {
      "src": "files/slides/biochem-water/22.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 22
     },
     {
      "src": "files/slides/biochem-water/24.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 24
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Trimethoprim/Sulfamethoxazole-Induced Bradycardia, Renal Failure, AV-Node Blockers, Shock and Hyperkalemia Syndrome",
   "j": "Diribe N et al. Clinical Practice and Cases in Emergency Medicine, 2019",
   "pub": "Clinical Practice and Cases in Emergency Medicine, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6682249/"
  },
  "dx": "BRASH syndrome with complete heart block and a potassium of 8.6 mmol/L, set off by trimethoprim sulfamethoxazole in a man taking carvedilol and eplerenone."
 },
 {
  "id": "mix02-breathless-flat",
  "subject": "semio",
  "lecs": [
   "semio-cv-lhf",
   "biochem-cardiac"
  ],
  "title": "Three weeks of breathlessness at night",
  "stem": "A previously healthy 45-year-old woman has had three weeks of progressive breathlessness, worse when she lies flat, and she wakes at night short of breath. She also has nausea and has lost 15 pounds. On examination there are crackles at both lung bases.",
  "qs": [
   {
    "q": "Which failing side of the heart and which blood marker best fit her picture?",
    "options": [
     "The right side, with a raised NT-proBNP from overloaded heart muscle cells",
     "The left side, with a raised troponin from necrotic heart muscle cells",
     "The right side, with a raised troponin from necrotic heart muscle cells",
     "The left side, with a raised NT-proBNP from overloaded heart muscle cells"
    ],
    "why": "From the left heart failure lecture: when the left ventricle fails, blood backs up into the pulmonary veins, and pulmonary oedema gives breathlessness, orthopnoea, paroxysmal nocturnal dyspnoea and crackles. From the cardiac exploration lecture: BNP and NT-proBNP, secreted mainly by cardiomyocytes, rise in heart failure with fluid overload and allow its diagnosis, whereas troponin is the marker of acute coronary syndrome. Her NT-proBNP was 6305 against a reference below 900, and her troponin was normal. She also had a raised jugular venous pressure and leg oedema, signs of right-sided failure, as her cardiomyopathy affected both ventricles.",
    "notes": [
     "NT-proBNP is the right marker, but orthopnoea, nocturnal breathlessness and basal crackles are the signs of pulmonary oedema that the lecture ties to left heart failure.",
     "Her picture is left sided, but troponin is the marker of acute coronary syndrome and myocyte damage. The lecture gives BNP and NT-proBNP as the markers that diagnose heart failure.",
     "Her signs come from congested lungs, so the left side, and troponin marks myocyte damage and diagnoses coronary syndromes, while BNP and NT-proBNP diagnose heart failure.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-lhf/02.jpg",
      "lec": "Left heart failure",
      "n": 2
     },
     {
      "src": "files/slides/semio-cv-lhf/22.jpg",
      "lec": "Left heart failure",
      "n": 22
     },
     {
      "src": "files/slides/semio-cv-lhf/23.jpg",
      "lec": "Left heart failure",
      "n": 23
     },
     {
      "src": "files/slides/biochem-cardiac/04.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 4
     },
     {
      "src": "files/slides/biochem-cardiac/09.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 9
     }
    ],
    "answer": 3
   }
  ],
  "source": {
   "t": "Heart in Disguise: Unmasking a Novel Gene Deletion in Dilated Cardiomyopathy",
   "j": "Sun M et al. Cureus, 2024",
   "pub": "Cureus, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10984555/"
  },
  "dx": "Dilated cardiomyopathy with an ejection fraction of 15% from a deletion of DMD exons 49 to 51 (dystrophinopathy)."
 },
 {
  "id": "mix02-two-normal-troponins",
  "subject": "semio",
  "lecs": [
   "semio-cv-angina",
   "biochem-cardiac"
  ],
  "title": "Pressure in the chest on exertion",
  "stem": "A 61-year-old man had about 30 minutes of pressure-like chest discomfort during exertion, spreading to his neck and left arm, with sweating, palpitations and breathlessness. His ECG on arrival shows no ST segment changes. His high-sensitivity troponin is 12 ng/L on admission and 11 ng/L four hours later.",
  "qs": [
   {
    "q": "Which ECG change would an attack of his kind of angina typically show, and what do his two troponins show?",
    "options": [
     "ST segment depression, and necrosis not yet excluded, as troponin first rises near the 14th hour",
     "ST segment elevation, and necrosis not yet excluded, as troponin first rises near the 14th hour",
     "ST segment depression, and no necrosis, as a high-sensitivity troponin rises within about 2 hours",
     "ST segment elevation, and no necrosis, as a high-sensitivity troponin rises within about 2 hours"
    ],
    "why": "From the angina lecture: angina is transient ischaemia with no infarction. Pain brought on by exertion comes from a narrowed, obstructed artery, and during attacks this obstructive angina gives ST segment depression from subendocardial ischaemia, while vasospastic, Prinzmetal angina comes at rest, often at night, with ST segment elevation from transmural ischaemia. From the cardiac exploration lecture: the high-sensitivity test detects the rise of troponin about 2 hours after chest pain, against 4 hours for the classic test, with a peak around the 14th hour. Two normal high-sensitivity values, the second taken 4 hours after admission, therefore fit ischaemia without necrosis. Angiography later showed a 99% ostial LAD stenosis, and the authors discussed his picture as a possible unstable angina.",
    "notes": [
     "ST depression is right for exertional, obstructive angina, but the 14th hour is the troponin peak, not its first rise. A high-sensitivity test turns positive about 2 hours after the pain.",
     "ST elevation belongs to vasospastic angina at rest, and troponin peaks, rather than first rises, near the 14th hour. A high-sensitivity test detects the rise after about 2 hours.",
     "",
     "His troponins do exclude necrosis, but ST elevation during attacks marks vasospastic, Prinzmetal angina, which comes at rest, often at night. Pain on exertion from a narrowed artery gives ST depression."
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-angina/05.jpg",
      "lec": "Angina pectoris",
      "n": 5
     },
     {
      "src": "files/slides/semio-cv-angina/13.jpg",
      "lec": "Angina pectoris",
      "n": 13
     },
     {
      "src": "files/slides/semio-cv-angina/15.jpg",
      "lec": "Angina pectoris",
      "n": 15
     },
     {
      "src": "files/slides/semio-cv-angina/20.jpg",
      "lec": "Angina pectoris",
      "n": 20
     },
     {
      "src": "files/slides/semio-cv-angina/23.jpg",
      "lec": "Angina pectoris",
      "n": 23
     },
     {
      "src": "files/slides/biochem-cardiac/06.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 6
     },
     {
      "src": "files/slides/biochem-cardiac/08.jpg",
      "lec": "Cardiac biochemical exploration",
      "n": 8
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Polymorphic Ventricular Tachycardia (PMVT) in a Patient With Troponin-Negative Chest Pain: A Case Report and Literature Review",
   "j": "Baruah AB et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12208511/"
  },
  "dx": "Critical 99% ostial LAD stenosis causing exertional ischaemia without infarction, with polymorphic ventricular tachycardia, treated by PCI."
 },
 {
  "id": "mix02-mass-above-kidney",
  "subject": "semio",
  "lecs": [
   "semio-endo-adrenal",
   "biochem-adrenal-medulla"
  ],
  "title": "Palpitations and a pressure of 199/93",
  "stem": "A 57-year-old woman has been treated with insulin for diabetes for years. She reports intermittent palpitations, and nausea and vomiting when she cycles. Her blood pressure is 199/93 mmHg, and ultrasound shows a 120 mm mass above the left kidney. Her plasma normetanephrine is 17,856 pmol/L.",
  "qs": [
   {
    "q": "Which two symptoms complete the classic triad of her tumour with palpitations, and which receptors help explain her diabetes?",
    "options": [
     "Headache and sweating, with beta 1 receptors in her liver breaking down glycogen",
     "Headache and sweating, with beta 2 receptors in her liver breaking down glycogen",
     "Fever and losing weight, with beta 2 receptors in her liver breaking down glycogen",
     "Fever and losing weight, with beta 1 receptors in her liver breaking down glycogen"
    ],
    "why": "From the adrenal semiology lecture: a pheochromocytoma is a tumour of the chromaffin cells of the adrenal medulla that secretes catecholamines. Its paroxysmal symptoms form the triad of headache, sweating and palpitations, while weight loss, fever, heat intolerance and glucose intolerance or diabetes are listed apart as signs of hypermetabolism. From the adrenal medulla lecture: beta 2 receptors in the liver stimulate glycogenolysis, while beta 1 receptors act on the heart and on adipose tissue. Alpha 2 receptors on the insulin-secreting cells of the pancreas also reduce insulin secretion, which adds to her diabetes (beyond the course). Her diabetes remitted after the tumour was removed.",
    "notes": [
     "Headache and sweating complete the triad, but the lecture places liver glycogenolysis on beta 2 receptors. Beta 1 receptors act on the heart, raising its strength and rate, and on adipose tissue, stimulating lipolysis.",
     "",
     "Beta 2 receptors in the liver are right, but weight loss and fever are listed as signs of hypermetabolism. The triad of the paroxysms is headache, sweating and palpitations.",
     "The triad is headache, sweating and palpitations, with weight loss and fever listed apart as hypermetabolism, and liver glycogenolysis runs through beta 2 receptors, while beta 1 receptors act on the heart and fat."
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-adrenal/71.jpg",
      "lec": "Adrenal semiology",
      "n": 71
     },
     {
      "src": "files/slides/semio-endo-adrenal/73.jpg",
      "lec": "Adrenal semiology",
      "n": 73
     },
     {
      "src": "files/slides/semio-endo-adrenal/75.jpg",
      "lec": "Adrenal semiology",
      "n": 75
     },
     {
      "src": "files/slides/biochem-adrenal-medulla/08.jpg",
      "lec": "Adrenal medulla hormones",
      "n": 8
     }
    ],
    "answer": 1
   }
  ],
  "source": {
   "t": "Remission of longstanding insulin-treated diabetes mellitus following surgical resection of pheochromocytoma",
   "j": "Leng OM et al. AACE Clinical Case Reports, 2019",
   "pub": "AACE Clinical Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6876972/"
  },
  "dx": "Left adrenal pheochromocytoma causing diabetes that had been labelled type 1, which remitted after adrenalectomy."
 },
 {
  "id": "mix02-rings-and-ascites",
  "subject": "semio",
  "lecs": [
   "semio-gi-ascites",
   "biochem-hepatic"
  ],
  "title": "A slit-lamp finding in a jaundiced man",
  "stem": "A 32-year-old man with known alcoholic liver disease has had two weeks of worsening abdominal distension and yellowing of his skin. His sclerae are markedly icteric and his abdomen is protuberant with a fluid wave, and imaging shows cirrhosis with large-volume ascites. Slit-lamp examination shows Kayser-Fleischer rings, and his serum ceruloplasmin is low at 17.6 mg/dL.",
  "qs": [
   {
    "q": "Which ascitic fluid protein level would you expect, and why can his low ceruloplasmin not, on its own, prove a disorder of copper metabolism?",
    "options": [
     "Above 25 g/L, an exudate, and as an acute phase protein ceruloplasmin falls with inflammation",
     "Below 25 g/L, a transudate, and as an acute phase protein ceruloplasmin falls with inflammation",
     "Below 25 g/L, a transudate, and his failing liver may simply make less ceruloplasmin",
     "Above 25 g/L, an exudate, and his failing liver may simply make less ceruloplasmin"
    ],
    "why": "From the ascites lecture: ascitic fluid with a protein level below 25 g/L is a transudate and above 25 g/L an exudate, and decompensated cirrhosis is the first cause of transudative ascites, combining ascites with signs of portal hypertension and of liver failure such as jaundice. From the hepatic exploration lecture: ceruloplasmin is made by the liver to transport copper, it is an acute phase protein of inflammation, and it collapses both in Wilson disease and in liver failure, from absent synthesis. His ascitic protein was 0.4 g/dL, 4 g/L. In his decompensated cirrhosis a low ceruloplasmin is therefore not specific, and the diagnosis also rested on the Kayser-Fleischer rings and a high 24 hour urine copper (beyond the course).",
    "notes": [
     "Cirrhosis gives a transudate, below 25 g/L, and as an acute phase protein ceruloplasmin tends to rise, not fall, with inflammation.",
     "A transudate is right, but the lecture calls ceruloplasmin an acute phase protein of inflammation, which means inflammation tends to raise it, not lower it.",
     "",
     "The liver reason is right, but cirrhosis is the first cause of transudative ascites, with a protein level below 25 g/L. An exudate above 25 g/L points to tuberculosis or carcinomatosis."
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-ascites/24.jpg",
      "lec": "Ascites",
      "n": 24
     },
     {
      "src": "files/slides/semio-gi-ascites/32.jpg",
      "lec": "Ascites",
      "n": 32
     },
     {
      "src": "files/slides/semio-gi-ascites/33.jpg",
      "lec": "Ascites",
      "n": 33
     },
     {
      "src": "files/slides/biochem-hepatic/46.jpg",
      "lec": "Hepatic biochemical exploration",
      "n": 46
     }
    ],
    "answer": 2
   }
  ],
  "source": {
   "t": "Wilson disease: a diagnostic challenge in a patient with alcoholic liver disease",
   "j": "Patel R. BMJ Case Reports, 2019",
   "pub": "BMJ Case Reports, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6827920/"
  },
  "dx": "Wilson disease with concomitant alcoholic liver disease, decompensated cirrhosis and large-volume ascites."
 },
 {
  "id": "mix02-t-dark-skin-liver",
  "subject": "semio",
  "lecs": [
   "semio-gi-hepatomegaly",
   "biochem-iron"
  ],
  "title": "Darker skin, new diabetes and a large liver",
  "stem": "A 52-year-old man has noticed his skin darkening over the past year, and diabetes was diagnosed six months ago. His liver span on the right mid-clavicular line is 16 cm.",
  "qs": [
   {
    "q": "Which features of his enlarged liver and which iron results would you expect?",
    "options": [
     "A soft, smooth and painful enlargement, with a high transferrin and a very high saturation",
     "A soft, smooth and painful enlargement, with a low transferrin and a very high saturation",
     "A smooth, regular and painless enlargement, with a high transferrin and a very high saturation",
     "A smooth, regular and painless enlargement, with a low transferrin and a very high saturation"
    ],
    "why": "From the iron lecture: primary haemochromatosis, an accumulation of iron in many tissues, gives melanoderma, hepatomegaly and diabetes, with a raised serum iron, a reduced transferrin and a very high transferrin saturation. The liver makes less transferrin when iron stores are overloaded and more when they fall. From the hepatomegaly lecture: a span above 12 cm is enlarged, and consistency, border, surface and pain orient the cause. A storage disease, such as haemochromatosis among the metabolic causes, gives a diffuse, smooth, regular and painless enlargement, while a congested cardiac liver is soft and painful.",
    "notes": [
     "A storage liver is painless, the painful liver being the congested one of heart failure, and in an iron overload the liver makes less transferrin, not more.",
     "His iron results are right, but a storage disease such as haemochromatosis gives a painless enlargement. A soft, painful liver is the congested liver of heart failure.",
     "The liver features are right, but in an iron overload the liver makes less transferrin, so transferrin is reduced. A high transferrin goes with falling iron stores.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-gi-hepatomegaly/16.jpg",
      "lec": "Hepatomegaly",
      "n": 16
     },
     {
      "src": "files/slides/semio-gi-hepatomegaly/23.jpg",
      "lec": "Hepatomegaly",
      "n": 23
     },
     {
      "src": "files/slides/semio-gi-hepatomegaly/25.jpg",
      "lec": "Hepatomegaly",
      "n": 25
     },
     {
      "src": "files/slides/biochem-iron/11.jpg",
      "lec": "Iron balance",
      "n": 11
     },
     {
      "src": "files/slides/biochem-iron/29.jpg",
      "lec": "Iron balance",
      "n": 29
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "mix02-t-deep-breaths",
  "subject": "semio",
  "lecs": [
   "semio-endo-diabetes",
   "biochem-acid-base"
  ],
  "title": "Deep, fast breathing at nineteen",
  "stem": "A thin 19-year-old student has had several days of thirst, frequent urination and weight loss, then abdominal pain and vomiting. She has dry mucous membranes, deep rapid breathing and a fruity smell on her breath. Her capillary glucose is 4.2 g/L and her urine strip shows ketones at 3+.",
  "qs": [
   {
    "q": "How is her ketoacidosis classed, and what kind of acids are the ketone bodies she is making?",
    "options": [
     "Moderate to severe, with ketone bodies as volatile acids that the lungs can eliminate",
     "Mild, with ketone bodies as fixed acids that the kidneys must eliminate",
     "Mild, with ketone bodies as volatile acids that the lungs can eliminate",
     "Moderate to severe, with ketone bodies as fixed acids that the kidneys must eliminate"
    ],
    "why": "From the diabetes semiology lecture: mild ketoacidosis shows signs of hyperglycaemia and of ketosis, such as abdominal pain, nausea, vomiting and a fruity breath, while moderate to severe ketoacidosis adds signs of acidosis: dehydration, with thirst and dry mucous membranes, and Kussmaul respiration, a tachypnoea with deep inspirations. From the acid-base lecture: ketone bodies are organic fixed acids, eliminated by the kidneys as free or bound H+, while the volatile acid, CO2, is eliminated by the lungs. Her deep breathing lowers the pCO2 to compensate, but it cannot remove the ketone bodies themselves.",
    "notes": [
     "Moderate to severe is right, but ketone bodies are organic fixed acids that the kidneys eliminate. The lungs eliminate only the volatile acid, CO2, which is why her deep breathing can compensate but not clear them.",
     "Ketone bodies are fixed acids, but abdominal pain, vomiting and a fruity breath are only the ketosis signs of mild ketoacidosis. Her deep Kussmaul breathing and dehydration are signs of acidosis, which make it moderate to severe.",
     "Kussmaul breathing and dehydration make her ketoacidosis moderate to severe, and ketone bodies are fixed acids eliminated by the kidneys, not volatile acids removed by the lungs.",
     ""
    ],
    "slides": [
     {
      "src": "files/slides/semio-endo-diabetes/30.jpg",
      "lec": "Diabetes semiology",
      "n": 30
     },
     {
      "src": "files/slides/semio-endo-diabetes/32.jpg",
      "lec": "Diabetes semiology",
      "n": 32
     },
     {
      "src": "files/slides/biochem-acid-base/05.jpg",
      "lec": "Acid-base balance",
      "n": 5
     },
     {
      "src": "files/slides/biochem-acid-base/13.jpg",
      "lec": "Acid-base balance",
      "n": 13
     }
    ],
    "answer": 3
   }
  ],
  "teach": true
 },
 {
  "id": "mix02-t-full-neck-veins",
  "subject": "semio",
  "lecs": [
   "semio-cv-rhf",
   "biochem-water"
  ],
  "title": "Swollen ankles and full neck veins",
  "stem": "A 66-year-old man with long-standing COPD has had increasing swelling of both ankles over a month. His jugular veins are distended, his liver is enlarged, and pressing on his shins leaves a pit that lasts several seconds.",
  "qs": [
   {
    "q": "Which side of his heart is failing, and which hydration disorder is his oedema?",
    "options": [
     "The left side, with an intracellular hyperhydration",
     "The right side, with an extracellular hyperhydration",
     "The left side, with an extracellular hyperhydration",
     "The right side, with an intracellular hyperhydration"
    ],
    "why": "From the right heart failure lecture: when the right ventricle fails, often from chronic lung disease such as COPD, blood backs up into the systemic veins, giving jugular venous distention, an enlarged liver and pitting oedema graded by the depth of the pit. From the hydro-electrolytic lecture: exchanges between plasma and interstitium follow Starling's law, hydrostatic pressure pushing water out of the capillaries and oncotic pressure recalling it, so a raised venous pressure keeps water in the interstitium. Heart failure is listed as a cause of extracellular hyperhydration, or oedema.",
    "notes": [
     "His signs are systemic, so the right side, and oedema sits in the interstitium, part of the extracellular sector.",
     "",
     "Left heart failure backs blood up into the lungs, with breathlessness and crackles. Distended neck veins, an enlarged liver and leg oedema show systemic venous congestion from a failing right heart.",
     "The right side is right, but oedema is fluid in the interstitium, part of the extracellular sector. Intracellular hyperhydration follows a fall in plasma sodium and osmolarity."
    ],
    "slides": [
     {
      "src": "files/slides/semio-cv-rhf/15.jpg",
      "lec": "Right heart failure",
      "n": 15
     },
     {
      "src": "files/slides/semio-cv-rhf/16.jpg",
      "lec": "Right heart failure",
      "n": 16
     },
     {
      "src": "files/slides/semio-cv-rhf/17.jpg",
      "lec": "Right heart failure",
      "n": 17
     },
     {
      "src": "files/slides/biochem-water/15.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 15
     },
     {
      "src": "files/slides/biochem-water/16.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 16
     },
     {
      "src": "files/slides/biochem-water/30.jpg",
      "lec": "Hydro-electrolytic balance",
      "n": 30
     }
    ],
    "answer": 1
   }
  ],
  "teach": true
 }
]);

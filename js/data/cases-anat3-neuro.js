/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "anat3-case-anterior-cord",
  "subject": "anat3",
  "lecs": [
   "anat3-blood-supply-cns",
   "anat3-spinal-cord",
   "anat3-ascending-tracts",
   "anat3-descending-tracts"
  ],
  "title": "Weak arms after lifting a heavy box",
  "stem": "A 57-year-old man with chronic low back pain felt a sudden neck pain radiating down his arms while lifting a heavy object on a warm summer day. His arms became weak and numb, and a few hours later the weakness spread to his legs. He developed urinary retention, and he had had an episode of diarrhea within 12 hours of admission. His blood pressure was 90/50 mm Hg, against a baseline of roughly 120/80 mm Hg. His grip strength was 1/5 on both sides, hip flexion and extension were 2/5, and reflexes were diminished to 1+ in all four limbs. He had lost pinprick and temperature sensation at the T3-T4 level, but vibration and proprioception were preserved.",
  "source": {
   "t": "Progressive Tetraparesis in a 57-Year-Old Man With Congenital Absence of an Anterior Spinal Artery: A Case of Anterior Spinal Cord Infarction",
   "j": "Selvadurai C et al. The Neurohospitalist, 2020",
   "pub": "The Neurohospitalist, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7495689/"
  },
  "dx": "Anterior spinal cord infarction from C3 to C5 and T1 to T3. Angiography showed that he had no anterior spinal artery, and the drop in blood pressure probably tipped his cord into ischaemia.",
  "qs": [
   {
    "q": "Which arterial territory of the spinal cord best explains his whole picture?",
    "options": [
     "The territory of the anterior spinal artery, which supplies the anterior two thirds of the cord",
     "The territory of the two posterior spinal arteries, which supply the posterior third of the cord",
     "The territory of the posterior inferior cerebellar artery, which supplies the lateral medulla",
     "The territory of a single radicular artery, which supplies only the roots of one spinal nerve"
    ],
    "why": "Weakness and loss of pain and temperature with intact vibration and proprioception is the signature of the anterior two thirds of the cord. The slide lists motor pathways and spinothalamic tracts in the anterior spinal artery territory, and dorsal columns in the posterior spinal artery territory.",
    "notes": [
     "",
     "A posterior lesion would take away vibration and proprioception, which he kept.",
     "PICA supplies the lateral medulla and inferior cerebellum, not the cervical and thoracic cord.",
     "Radicular branches supply the roots of spinal nerves. One root would not give a sensory level with weakness of four limbs."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/41.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 41
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/38.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 38
     }
    ],
    "answer": 0
   },
   {
    "q": "Why did he keep vibration and proprioception?",
    "options": [
     "These modalities run in the dorsal columns, which lie in the posterior third of the cord and are supplied by the posterior spinal arteries",
     "These modalities cross in the anterior white commissure, which is supplied by the posterior spinal arteries",
     "Vibration and proprioception travel only in the spinocerebellar tracts, which never reach consciousness",
     "The dorsal columns are fed exclusively by the artery of Adamkiewicz, which was spared"
    ],
    "why": "Fine touch, vibration and proprioception ascend ipsilaterally in the dorsal columns, the fasciculus gracilis and cuneatus. The two posterior spinal arteries supply the posterior third of the cord, where the dorsal columns lie, so an anterior infarct spares them.",
    "notes": [
     "",
     "It is the spinothalamic fibres that cross in the anterior white commissure. Dorsal column fibres cross in the medulla.",
     "Conscious proprioception and vibration travel in the dorsal column medial lemniscus pathway, not only in spinocerebellar tracts.",
     "The artery of Adamkiewicz joins the anterior spinal artery and feeds the anterior two thirds of the cord. Exclusively is wrong."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/41.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 41
     },
     {
      "src": "files/slides/anat3-ascending-tracts/09.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 9
     }
    ],
    "answer": 0
   },
   {
    "q": "In a normal person, where does the anterior spinal artery come from?",
    "options": [
     "From branches of the two vertebral arteries that converge in the midline in front of the medulla oblongata",
     "From the basilar artery at the pontomesencephalic sulcus",
     "From the internal carotid artery in the cavernous sinus",
     "From the artery of Adamkiewicz, which is its only source along the whole cord"
    ],
    "why": "The vertebral artery gives off the anterior spinal artery, and the two branches converge in the midline anterior to the medulla. Segmental medullary arteries, including the artery of Adamkiewicz, then reinforce it lower down.",
    "notes": [
     "",
     "At the pontomesencephalic sulcus the basilar artery divides into the two posterior cerebral arteries.",
     "The internal carotid artery belongs to the anterior circulation and gives the ophthalmic, anterior and middle cerebral arteries.",
     "Adamkiewicz joins and reinforces the anterior spinal artery. It is not its origin, and only is wrong."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/23.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 23
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/38.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 38
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/39.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 39
     }
    ],
    "answer": 0
   },
   {
    "q": "Pain and temperature were lost on both sides below the lesion. Which fact about the pathway explains why one anterior infarct can do this?",
    "options": [
     "Second order neurons in the dorsal horn send their axons across the anterior white commissure and up the anterolateral column, which lies in the anterior territory on both sides",
     "Second order neurons sit in the nucleus gracilis and cuneatus, so the loss always reflects a lesion of the medulla",
     "The lateral spinothalamic tract stays ipsilateral until the thalamus, so a bilateral loss needs two separate lesions",
     "Pain fibres travel in the dorsal columns together with vibration"
    ],
    "why": "The spinothalamic first order neuron synapses in the dorsal horn, and the second order axon crosses straight away in the anterior white commissure and climbs in the anterolateral column. Both anterolateral columns sit inside the anterior spinal artery territory, so one infarct removes pain and temperature on both sides below the level.",
    "notes": [
     "",
     "Gracilis and cuneatus nuclei belong to the dorsal column pathway, which he kept.",
     "The spinothalamic axons cross immediately in the cord, not at the thalamus.",
     "Pain and temperature use the anterolateral system. He lost them while keeping vibration, so they cannot share one tract."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/11.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 11
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/41.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 41
     }
    ],
    "answer": 0
   },
   {
    "q": "His angiogram did not show the artery of Adamkiewicz. Which statement about this artery is correct?",
    "options": [
     "It is the largest anterior segmental medullary artery, usually left sided between T8 and L2, and it joins the anterior spinal artery",
     "It is a branch of the basilar artery that enters the canal through the foramen magnum",
     "It always arises on the right side at C4 and feeds the cervical enlargement",
     "It supplies only the posterior third of the cord, mainly the dorsal columns"
    ],
    "why": "The slide describes Adamkiewicz as the largest medullary artery, usually on the left, between T8 and L2. It enters through an intervertebral foramen, joins the anterior spinal artery and feeds the anterior two thirds of the cord, especially the lumbar enlargement.",
    "notes": [
     "",
     "It enters through an intervertebral foramen as a segmental artery, not through the foramen magnum.",
     "Usually left sided, between T8 and L2. Always right sided is wrong on both counts.",
     "It reinforces the anterior spinal artery, so its territory is the anterior two thirds."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/39.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 39
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-azygous-aca",
  "subject": "anat3",
  "lecs": [
   "anat3-blood-supply-cns",
   "anat3-descending-tracts"
  ],
  "title": "Four weak limbs, legs worst",
  "stem": "A 45-year-old woman suddenly developed weakness in all four limbs, legs more than arms, and was admitted on the second day of the illness. Muscle tone was increased in all four limbs. Strength was 3/5 at the hips, knees and ankles, 3/5 at the shoulders and 4+/5 at the elbows and wrists. Tendon reflexes were brisk in all four limbs and both plantar responses were extensor. Sensation, coordination, cranial nerves, speech and higher functions were normal. A CT scan of the head showed no acute infarction or haemorrhage, and an MR scan of the cervical spine was normal.",
  "source": {
   "t": "Azygous anterior cerebral artery infarction",
   "j": "Fernando N et al. Practical Neurology, 2024",
   "pub": "Practical Neurology, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10958280/"
  },
  "dx": "Infarction in both anterior cerebral artery territories from a single azygous anterior cerebral artery, a rare variant with no anterior communicating artery. The variant itself is beyond the course.",
  "qs": [
   {
    "q": "Brain MRI later showed infarcts in both hemispheres. Which arterial territory, hit on both sides, best explains weakness that predominates in the legs?",
    "options": [
     "The anterior cerebral artery, which supplies the medial surface of the frontal and parietal lobes with the leg and foot motor areas",
     "The middle cerebral artery, which supplies the lateral surface with the face and upper limb areas",
     "The posterior cerebral artery, which supplies the occipital lobe and inferior temporal lobe",
     "The ophthalmic artery, which supplies the eye and orbit"
    ],
    "why": "The leg and foot areas of the motor cortex sit on the medial surface, in the paracentral lobule, which is anterior cerebral artery territory. The slide states that the cortical branches of the ACA are responsible for the somatosensory and motor cortices of the lower limbs.",
    "notes": [
     "",
     "An MCA lesion weakens the face and arm more than the leg and often touches speech. Her speech was normal.",
     "PCA territory is visual and temporal. It does not hold the motor strip.",
     "The ophthalmic artery supplies the eye and orbit, not motor cortex."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/40.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 40
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/14.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 14
     }
    ],
    "answer": 0
   },
   {
    "q": "Normally, how are the two anterior cerebral arteries linked?",
    "options": [
     "By the anterior communicating artery, a short vessel in front of the optic chiasm that forms the anterior bridge of the circle of Willis",
     "By the posterior communicating arteries, which run medial to the uncus",
     "By the basilar artery, which runs in the basilar groove of the pons",
     "They are never linked, because every artery beyond the circle of Willis is terminal"
    ],
    "why": "The two ACAs travel anteromedially above the optic nerves and anastomose through the short anterior communicating artery, anterior to the optic chiasm. Her MR angiogram found a single fused trunk with no anterior communicating artery, so one blocked vessel took out both territories.",
    "notes": [
     "",
     "The posterior communicating arteries link the carotid system to the posterior cerebral arteries, not the two ACAs.",
     "The basilar artery belongs to the posterior circulation and ends by giving the posterior cerebral arteries.",
     "The two ACAs are linked at the circle itself. Beyond the circle the vessels are terminal, which is a different point."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/13.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 13
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/15.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 15
     }
    ],
    "answer": 0
   },
   {
    "q": "Where do the upper motor neurons for her legs start before they descend in the corticospinal tract?",
    "options": [
     "In the upper part of the precentral gyrus and its extension on the medial surface of the hemisphere",
     "In the lower part of the precentral gyrus, near the lateral sulcus",
     "In the postcentral gyrus of the parietal lobe",
     "In the red nucleus of the midbrain"
    ],
    "why": "The corticospinal tract arises from the upper two thirds of the precentral gyrus and its extension on the medial surface, then converges into the posterior limb of the internal capsule. The leg part lies on the medial surface, which is why a medial frontal infarct weakens the legs most.",
    "notes": [
     "",
     "The lower precentral gyrus holds the face area, which sends corticobulbar fibres. Her face was spared.",
     "The postcentral gyrus is the primary somatosensory cortex. Her sensation was normal.",
     "The red nucleus gives the rubrospinal tract, an extrapyramidal pathway, not the corticospinal tract."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-descending-tracts/27.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 27
     },
     {
      "src": "files/slides/anat3-descending-tracts/25.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 25
     },
     {
      "src": "files/slides/anat3-descending-tracts/44.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 44
     }
    ],
    "answer": 0
   },
   {
    "q": "Why did the circle of Willis fail to protect her here?",
    "options": [
     "Its collateral flow depends on the communicating arteries, and she had a single anterior cerebral trunk with no anterior communicating artery to divert blood",
     "The circle of Willis only links the two vertebral arteries, so it never protects the anterior circulation",
     "The circle of Willis always fails during an acute occlusion because it lies outside the subarachnoid space",
     "The circle protects only the brainstem, which is why her cranial nerves were normal"
    ],
    "why": "The circle unites the carotid and vertebrobasilar systems and keeps the brain perfused if one artery is blocked. That works through the communicating segments. With one fused trunk feeding both territories and no anterior communicating artery, there was no alternative route.",
    "notes": [
     "",
     "The circle unites the internal carotid and vertebrobasilar systems, so it does serve the anterior circulation.",
     "The circle lies in the subarachnoid space, in the chiasmatic and interpeduncular cisterns. Always fails is wrong.",
     "It maintains perfusion of the brain as a whole, not only the brainstem."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/29.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 29
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/28.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 28
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/05.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 5
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-ant-choroidal",
  "subject": "anat3",
  "lecs": [
   "anat3-blood-supply-cns",
   "anat3-descending-tracts",
   "anat3-pns"
  ],
  "title": "A headache and a missing half of the view",
  "stem": "A 41-year-old schoolteacher with diabetes on oral hypoglycaemic drugs and hypertension had a left-sided headache that built up gradually over 2 days, with nausea. On the morning she came in, she noticed a visual disturbance in her right eye. Her blood pressure was 161/120 mm Hg, falling to 142/80 after 1 h. She had a right upper motor neuron facial palsy, a right pronator drift and a right homonymous hemianopia, and her NIHSS was 4. MRI showed an acute infarct involving the left hippocampus, the posterior limb of the left internal capsule, the posterolateral thalamus and the tail of the caudate.",
  "source": {
   "t": "A Case of Anterior Choroidal Artery Occlusion and Stroke Secondary to External Compression",
   "j": "Patro SN et al. Case Reports in Neurology, 2021",
   "pub": "Case Reports in Neurology, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8255703/"
  },
  "dx": "Infarction in the left anterior choroidal artery territory. Angiography showed the artery cut off in the choroidal fissure, which the authors put down to compression by a small bleed, probably a ruptured cavernoma, which is beyond the course.",
  "qs": [
   {
    "q": "Which artery supplies all the structures damaged on her MRI?",
    "options": [
     "The anterior choroidal artery",
     "The lenticulostriate arteries of the middle cerebral artery",
     "The recurrent artery of Heubner",
     "The anterior communicating artery"
    ],
    "why": "The cisternal segment of the anterior choroidal artery supplies the posterior limb of the internal capsule with the optic radiations, the lateral thalamus with the lateral geniculate nucleus, the optic tract, the tail of the caudate and the head of the hippocampus. Her lesion matches that list point by point.",
    "notes": [
     "",
     "The lenticulostriate arteries supply the lentiform nucleus and the posterior limb of the internal capsule, but not the hippocampus or the thalamus.",
     "Heubner supplies the head of the caudate and the anterior limb of the internal capsule, the opposite end from her lesion.",
     "The anterior communicating artery joins the two ACAs. Its central branches go to the chiasm, lamina terminalis and hypothalamus."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/19.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 19
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/32.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 32
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/14.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 14
     }
    ],
    "answer": 0
   },
   {
    "q": "Where does this artery arise?",
    "options": [
     "From the posterior wall of the internal carotid artery, near the origin of the posterior communicating artery",
     "From the basilar artery, just before it divides",
     "From the posterior cerebral artery, as it wraps around the cerebral peduncle",
     "From the middle cerebral artery, inside the Sylvian fissure"
    ],
    "why": "The anterior choroidal artery is a branch of the internal carotid artery, from its posterior wall near the posterior communicating artery. It runs along the optic tract and around the cerebral peduncle to the lateral geniculate body, then enters the choroidal fissure.",
    "notes": [
     "",
     "The basilar artery gives the cerebellar, labyrinthine and posterior cerebral arteries, not the anterior choroidal.",
     "The PCA is a terminal branch of the basilar artery. The anterior choroidal is a branch of the internal carotid artery.",
     "The MCA gives lenticulostriate and cortical branches. The anterior choroidal leaves the carotid before it divides."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/18.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 18
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/11.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 11
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/25.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 25
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is her visual loss a right homonymous hemianopia and not blindness of the right eye?",
    "options": [
     "The left optic tract and its relays carry the right visual field of both eyes, and this artery supplies the optic tract, lateral geniculate nucleus and optic radiations",
     "The artery supplies the right optic nerve, which carries all the fibres of the right eye",
     "The artery supplies the optic chiasm, where the nasal fibres of both eyes cross",
     "The left occipital cortex processes the left visual field, so the defect must come from the right hemisphere"
    ],
    "why": "Behind the chiasm each optic tract carries the contralateral visual field from both eyes, and a tract lesion gives a contralateral homonymous hemianopia. The anterior choroidal artery supplies the optic tract, the lateral geniculate nucleus and the optic radiations, so a left territory infarct removes the right half field of both eyes.",
    "notes": [
     "",
     "An optic nerve lesion gives ipsilateral blindness, and the left sided artery would not reach the right optic nerve.",
     "A chiasm lesion gives a bitemporal hemianopia, not a homonymous one.",
     "Each hemisphere processes the opposite visual field. Her left sided lesion fits a right field defect."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/15.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 15
     },
     {
      "src": "files/slides/anat3-pns/17.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 17
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/19.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 19
     }
    ],
    "answer": 0
   },
   {
    "q": "Her right pronator drift comes from damage to which fibres in the left posterior limb of the internal capsule?",
    "options": [
     "Corticospinal fibres, which cross to the right at the junction of the medulla and spinal cord",
     "Corticospinal fibres, which have already crossed in the midbrain before reaching the capsule",
     "Rubrospinal fibres, which arise in the left red nucleus and stay on the left",
     "Fibres of the medial lemniscus, which carry motor commands to the right arm"
    ],
    "why": "Corticospinal fibres converge and descend through the posterior limb of the internal capsule, pass the cerebral peduncle and pyramid, and about 90% decussate at the lower medulla in the lateral corticospinal tract. So a left capsular lesion weakens the right limbs.",
    "notes": [
     "",
     "The decussation is at the bulbospinal junction, below the capsule, not in the midbrain.",
     "The rubrospinal tract starts in the midbrain, below the capsule, and it decussates.",
     "The medial lemniscus is an ascending sensory pathway, not a motor one."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-descending-tracts/27.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 27
     },
     {
      "src": "files/slides/anat3-descending-tracts/28.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 28
     },
     {
      "src": "files/slides/anat3-descending-tracts/29.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 29
     },
     {
      "src": "files/slides/anat3-descending-tracts/44.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 44
     }
    ],
    "answer": 0
   },
   {
    "q": "If her facial weakness follows the usual pattern of a lesion above the facial nucleus, which part of her face is weakest?",
    "options": [
     "The lower right face, because the lower face receives upper motor neuron input only from the opposite cortex",
     "The upper right face, because the forehead receives input only from the opposite cortex",
     "The whole left face, because corticobulbar fibres never cross",
     "The whole right face equally, because the facial nucleus receives only crossed fibres"
    ],
    "why": "Corticobulbar fibres to the facial nucleus give the upper face bilateral input and the lower face contralateral input only. A left upper motor neuron lesion therefore weakens mainly the lower right face, while the forehead keeps input from the right hemisphere.",
    "notes": [
     "",
     "It is the upper face that has bilateral input, so it is the part that tends to be spared.",
     "Corticobulbar fibres cross the midline gradually as they descend through the brainstem.",
     "The upper face nucleus receives both crossed and uncrossed fibres, so the weakness is not equal."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/21.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 21
     },
     {
      "src": "files/slides/anat3-descending-tracts/32.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 32
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-pcom-third-nerve",
  "subject": "anat3",
  "lecs": [
   "anat3-pns",
   "anat3-blood-supply-cns"
  ],
  "title": "A headache and a drooping eyelid",
  "stem": "A 55-year-old woman came to the emergency department with 2 weeks of an aching right-sided headache and a droopy eyelid. Three days before, her symptoms had worsened and she began to have double vision. She had right-sided ptosis, a dilated pupil with a sluggish light response, and a downward and lateral deviation of the right eye. The rest of the neurological examination was within normal limits. A non-contrast CT of the brain was negative for bleed, mass or acute stroke.",
  "source": {
   "t": "Image Diagnosis: Headache and an Isolated Oculomotor Nerve Palsy",
   "j": "Mebust D. The Permanente Journal, 2013",
   "pub": "The Permanente Journal, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3783085/"
  },
  "dx": "Right oculomotor nerve palsy from a 3 mm by 7 mm posterior communicating artery aneurysm, treated by endovascular coiling. Her headache resolved but the palsy persisted.",
  "qs": [
   {
    "q": "Which single nerve explains all her eye findings?",
    "options": [
     "The right oculomotor nerve",
     "The right abducens nerve",
     "The right trochlear nerve",
     "The right ophthalmic division of the trigeminal nerve"
    ],
    "why": "The oculomotor nerve lifts the upper eyelid through levator palpebrae superioris, moves the eye through the superior, inferior and medial recti and the inferior oblique, and drives pupillary constriction. Ptosis, a dilated pupil and a deviated eye together fit one nerve.",
    "notes": [
     "",
     "An abducens palsy turns the eye inward. It does not cause ptosis or a dilated pupil.",
     "The trochlear nerve supplies only the superior oblique, with no eyelid or pupil role.",
     "V1 is purely sensory and does not move the eye."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/10.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 10
     },
     {
      "src": "files/slides/anat3-pns/18.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 18
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does her right eye rest down and out?",
    "options": [
     "The lateral rectus, supplied by the abducens nerve, and the superior oblique, supplied by the trochlear nerve, still work unopposed",
     "The superior oblique is paralysed, so the eye drifts downward",
     "The medial rectus is supplied by the abducens nerve and pulls the eye out",
     "Loss of the levator palpebrae superioris drags the globe downward"
    ],
    "why": "With the oculomotor nerve down, the only working muscles are the lateral rectus from VI, which abducts, and the superior oblique from IV, which moves the eye down and in. Together they leave the eye down and out.",
    "notes": [
     "",
     "The superior oblique is spared here, since it belongs to the trochlear nerve. Its pull is part of the reason the eye is down.",
     "The medial rectus belongs to the oculomotor nerve. Abducens supplies the lateral rectus.",
     "The levator lifts the eyelid. It does not position the globe."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/18.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 18
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is her pupil dilated?",
    "options": [
     "The oculomotor nerve carries the parasympathetic fibres that constrict the pupil, so the sympathetic dilating action is left unopposed",
     "The aneurysm stimulates the sympathetic fibres inside the oculomotor nerve",
     "The optic nerve is compressed, so no light reaches the retina",
     "The facial nerve carries the fibres to the pupil and is stretched by the aneurysm"
    ],
    "why": "The oculomotor nerve is one of the cranial nerves with parasympathetic fibres, and they initiate pupillary constriction. The sympathetic system dilates the pupil. Lose the parasympathetic side and the pupil stays wide with a sluggish light response.",
    "notes": [
     "",
     "The pupil is dilated because constriction is lost. Nothing here points to extra sympathetic drive.",
     "Her vision was not reported lost, and an optic nerve lesion gives blindness of that eye, not ptosis and deviation.",
     "The facial and glossopharyngeal parasympathetic fibres initiate salivation, not pupil constriction."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/11.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 11
     },
     {
      "src": "files/slides/anat3-pns/43.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 43
     },
     {
      "src": "files/slides/anat3-pns/45.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 45
     }
    ],
    "answer": 0
   },
   {
    "q": "Imaging found a 3 mm by 7 mm aneurysm on the posterior communicating artery. Which statement about this artery is correct?",
    "options": [
     "It completes the circle of Willis posteriorly and lies medial to the uncus and lateral to the mammillary bodies",
     "It is a short vessel in front of the optic chiasm that joins the two anterior cerebral arteries",
     "It arises from the basilar artery and supplies the cerebellum",
     "It lies far from the oculomotor nerve, inside the cavernous sinus"
    ],
    "why": "The posterior communicating artery is a long slender vessel that completes the circle of Willis posteriorly, linking the posterior cerebral artery to the carotid system. The oculomotor nerve emerges between the posterior cerebral and superior cerebellar arteries, right next to this junction, so an aneurysm here can press on it.",
    "notes": [
     "",
     "That describes the anterior communicating artery.",
     "The basilar artery gives the superior and anterior inferior cerebellar arteries. The PComm is part of the circle.",
     "The PComm lies in the subarachnoid cisterns next to the nerve, not inside the cavernous sinus."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/27.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 27
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/25.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 25
     }
    ],
    "answer": 0
   },
   {
    "q": "Which statement about aneurysms of the cerebral arteries is correct?",
    "options": [
     "About 90% of cerebral aneurysms form on the circle of Willis",
     "Cerebral aneurysms form exclusively on the posterior communicating artery",
     "Aneurysms only occur on the vertebral arteries in the neck",
     "Aneurysms carry no risk of rupture because the circle of Willis has collateral flow"
    ],
    "why": "The circle of Willis is the most common site of aneurysmal malformations, with about 90% of cerebral aneurysms forming there. An aneurysm is an abnormal bulge with a risk of rupture.",
    "notes": [
     "",
     "Exclusively is wrong. They form across the whole circle.",
     "The slide places 90% on the circle of Willis, inside the skull.",
     "The slide stresses the risk of rupture."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/29.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 29
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/45.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 45
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-medial-medulla",
  "subject": "anat3",
  "lecs": [
   "anat3-descending-tracts",
   "anat3-ascending-tracts",
   "anat3-blood-supply-cns",
   "anat3-pns"
  ],
  "title": "Vertigo, a weak right side and a crooked tongue",
  "stem": "A 63-year-old man came in several days after the sudden onset of weakness of the right side of his body and vertigo. This had been preceded by 3 episodes of alternating hemiparesis. Examination showed dysarthria, right hemibody paresis, deviation of the tongue to the left and loss of vibration sense on the right side.",
  "source": {
   "t": "Medial Medullary Infarction With Acute Bilateral Vertebral Artery Occlusions",
   "j": "Mirian A et al. The Neurohospitalist, 2021",
   "pub": "The Neurohospitalist, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7958683/"
  },
  "dx": "Infarction of the left medial medulla, Dejerine syndrome, with thrombus in both vertebral arteries. That the tongue deviates toward the side of a hypoglossal lesion is beyond the course.",
  "qs": [
   {
    "q": "MRI showed a small infarct on one side of the medulla. Where is it?",
    "options": [
     "In the left medial medulla, involving the left pyramid and left medial lemniscus",
     "In the right medial medulla, involving the right pyramid and right medial lemniscus",
     "In the left lateral medulla, in the PICA territory",
     "In the right lateral spinal cord at C2"
    ],
    "why": "Corticospinal fibres in the pyramid have not crossed yet, so a left pyramid lesion weakens the right side. The medial lemniscus has already crossed, so a left lemniscus lesion removes vibration on the right. Both deficits point to the same left medial strip of the medulla.",
    "notes": [
     "",
     "A right pyramid lesion above the decussation would weaken the left side.",
     "The lateral medulla is PICA territory. The pyramid and medial lemniscus lie medially.",
     "A right cord lesion could explain right weakness and right vibration loss, but not the dysarthria or the tongue sign, since the hypoglossal nerve that moves the tongue leaves the brainstem."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-descending-tracts/10.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 10
     },
     {
      "src": "files/slides/anat3-descending-tracts/29.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 29
     },
     {
      "src": "files/slides/anat3-ascending-tracts/09.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 9
     },
     {
      "src": "files/slides/anat3-pns/10.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 10
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does a lesion of the left medulla weaken his right limbs?",
    "options": [
     "About 90% of corticospinal fibres decussate in the lowest part of the medulla, below the pyramids, to form the lateral corticospinal tract",
     "Corticospinal fibres cross in the posterior limb of the internal capsule",
     "Corticospinal fibres cross in the anterior white commissure at each spinal segment",
     "Corticospinal fibres never cross, so the weakness must come from the extrapyramidal tracts"
    ],
    "why": "The pyramid is the bulge made by the corticospinal tract on the front of the medulla. The tract decussates at the bulbospinal junction, so a lesion in the pyramid, just above the crossing, gives contralateral weakness.",
    "notes": [
     "",
     "The internal capsule is above the crossing. A capsular lesion also gives contralateral weakness, but the fibres do not cross there.",
     "The anterior white commissure is the crossing point of the spinothalamic fibres. Only the small anterior corticospinal tract crosses segmentally.",
     "The lateral corticospinal tract carries 90% of the fibres and it crosses."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-descending-tracts/28.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 28
     },
     {
      "src": "files/slides/anat3-descending-tracts/29.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 29
     },
     {
      "src": "files/slides/anat3-descending-tracts/10.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 10
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is his vibration sense lost on the right and not the left?",
    "options": [
     "Second order neurons in the nucleus gracilis and cuneatus send their axons across the midline to form the medial lemniscus, so the left lemniscus carries the right side",
     "First order dorsal column fibres cross as soon as they enter the cord",
     "Vibration travels in the lateral spinothalamic tract, which crosses in the anterior white commissure",
     "Vibration travels in the posterior spinocerebellar tract to the ipsilateral cerebellum"
    ],
    "why": "In the dorsal column medial lemniscus pathway, first order fibres climb on the same side to the nucleus gracilis and cuneatus in the medulla. The second order axons cross there and form the medial lemniscus, so from the medulla upward each lemniscus carries the opposite half of the body.",
    "notes": [
     "",
     "Dorsal column fibres ascend ipsilaterally. They cross only in the medulla.",
     "The spinothalamic tract carries pain, temperature and crude touch, not vibration.",
     "Spinocerebellar tracts carry unconscious proprioception. Vibration is a conscious modality."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/09.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 9
     },
     {
      "src": "files/slides/anat3-ascending-tracts/05.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 5
     }
    ],
    "answer": 0
   },
   {
    "q": "Which arterial supply does the infarcted region depend on?",
    "options": [
     "Paramedian branches of the vertebral artery, which supply the medial medulla",
     "The posterior inferior cerebellar artery, which supplies the lateral medulla",
     "The anterior inferior cerebellar artery, which supplies the lateral caudal pons",
     "The superior cerebellar artery, which supplies the rostral pons and caudal midbrain"
    ],
    "why": "The slide on brainstem vascularization gives the medial medulla to the paramedian branches of the vertebral artery and the lateral medulla to PICA. The vertebral artery also gives medullary arteries and the anterior spinal artery, which run near the midline in front of the medulla. His angiogram showed thrombus in both vertebral arteries.",
    "notes": [
     "",
     "PICA territory is lateral. A lateral lesion would spare the pyramid.",
     "AICA arises from the basilar artery and supplies the lateral pons, not the medulla.",
     "SCA arises from the top of the basilar artery, far above the medulla."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/37.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 37
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/23.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 23
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-stab-back",
  "subject": "anat3",
  "lecs": [
   "anat3-ascending-tracts",
   "anat3-descending-tracts",
   "anat3-spinal-cord"
  ],
  "title": "A kitchen knife in the back",
  "stem": "A 38-year-old man with no significant medical history was stabbed once with a 20 cm kitchen knife in the left midthoracic back. His left lower limb was markedly weak, with motor function 1/5, and its patellar and Achilles reflexes were decreased to 1+. Pinprick, temperature and deep touch sensation were decreased in his right lower limb, while vibration, proprioception and touch were decreased on the left. He was unable to void but had preserved rectal continence and sphincter function.",
  "source": {
   "t": "Traumatic Brown-Séquard syndrome: modern reminder of a neurological injury",
   "j": "Rodríguez-Quintero JH et al. BMJ Case Reports, 2020",
   "pub": "BMJ Case Reports, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7705369/"
  },
  "dx": "Brown-Séquard syndrome from a stab injury to the left half of the spinal cord at T11. After removal of the knife he walked with crutches and his left leg strength improved to 4/5 at 3 months.",
  "qs": [
   {
    "q": "What lesion explains his pattern of deficits?",
    "options": [
     "A hemisection of the left half of the spinal cord",
     "A hemisection of the right half of the spinal cord",
     "A lesion of the left dorsal columns only",
     "A lesion of the anterior white commissure only"
    ],
    "why": "Brown-Séquard syndrome is a hemisection of the cord: ipsilateral loss of touch, vibration and proprioception from the dorsal columns, and contralateral loss of pain and temperature from the anterolateral system. His proprioceptive loss and weakness are left sided, his temperature loss is right sided, so the left half is cut.",
    "notes": [
     "",
     "A right hemisection would weaken the right leg and remove pain and temperature on the left.",
     "A dorsal column lesion alone would not weaken the leg or touch temperature on the right.",
     "A commissure lesion cuts crossing pain fibres on both sides and would not cause leg weakness or loss of proprioception."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/35.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 35
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is temperature sensation lost on the side opposite the wound?",
    "options": [
     "Second order spinothalamic axons cross in the anterior white commissure close to their entry level, so the left cord carries fibres from the right leg",
     "Temperature fibres cross in the medulla, so a cord lesion affects the opposite side",
     "The left dorsal columns carry temperature from the right leg",
     "Temperature fibres cross in the internal capsule"
    ],
    "why": "Pain and temperature fibres synapse in the dorsal horn, and the second order axons cross immediately in the anterior white commissure before climbing in the anterolateral column. A cut through the left anterolateral column therefore removes these sensations from the right side below the level.",
    "notes": [
     "",
     "It is the dorsal column pathway that crosses in the medulla.",
     "The dorsal columns are ipsilateral and carry fine touch, vibration and proprioception.",
     "The internal capsule is a relay for third order fibres, which have already crossed in the cord."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/11.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 11
     },
     {
      "src": "files/slides/anat3-ascending-tracts/34.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 34
     }
    ],
    "answer": 0
   },
   {
    "q": "Why are vibration and proprioception lost on the same side as the wound?",
    "options": [
     "Dorsal column fibres ascend on the side they entered and only cross in the medulla, above the wound",
     "Dorsal column fibres cross in the anterior white commissure at every segment",
     "Vibration travels in the anterior spinothalamic tract, which stays ipsilateral",
     "Proprioception is carried only by the cuneocerebellar tract, which ends in the ipsilateral cerebellum"
    ],
    "why": "First order neurons of the dorsal column medial lemniscus pathway enter the cord and ascend ipsilaterally in the fasciculus gracilis and cuneatus to the medulla. The cut at a thoracic level is below the crossing, so the loss stays on the side of the lesion.",
    "notes": [
     "",
     "That is the spinothalamic crossing, not the dorsal column one.",
     "The anterior spinothalamic tract carries crude touch and pressure and crosses in the cord.",
     "The cuneocerebellar tract carries unconscious proprioception from the upper limb. Conscious proprioception from the leg uses the fasciculus gracilis."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/09.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 9
     },
     {
      "src": "files/slides/anat3-ascending-tracts/33.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 33
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is his left leg weak and not his right?",
    "options": [
     "The lateral corticospinal tract has already crossed in the medulla, so in the left cord it carries fibres to the left leg",
     "The lateral corticospinal tract crosses at each segment just before reaching the ventral horn",
     "The leg is supplied by the anterior corticospinal tract, which ends in the thoracic cord",
     "The weakness comes from the left spinothalamic tract, which carries motor fibres"
    ],
    "why": "About 90% of corticospinal fibres decussate at the lower medulla and descend in the lateral corticospinal tract to the ventral horn of the same side of the cord. Below the crossing, a left cord lesion weakens the left limbs.",
    "notes": [
     "",
     "The lateral tract crosses in the medulla, not segment by segment.",
     "The anterior corticospinal tract ends in cervical and upper thoracic segments for axial muscles. The legs use the lateral tract.",
     "The spinothalamic tract is sensory."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-descending-tracts/29.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 29
     },
     {
      "src": "files/slides/anat3-spinal-cord/23.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 23
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-syrinx",
  "subject": "anat3",
  "lecs": [
   "anat3-ascending-tracts",
   "anat3-spinal-cord",
   "anat3-cerebellum",
   "anat3-descending-tracts"
  ],
  "title": "Pages he could no longer turn",
  "stem": "A 21-year-old right-handed man with no medical history of note had a 5-year history of numbness and pain in his upper limbs. The pain was constant and current-like, tracked down his arms and sometimes over his chest, and frequently disturbed his sleep. The numbness made it difficult to turn the pages of the newspaper, and he had also suffered occipital headaches for a number of years. On examination the thenar and hypothenar eminences of the left hand were wasted, and pain and temperature sensation were lost in the C3-T2 dermatomes on both sides.",
  "source": {
   "t": "Dissociated sensory loss and muscle wasting in a young male with headaches: syringomyelia with type 1 Arnold-Chiari malformation",
   "j": "Waqar M et al. BMJ Case Reports, 2013",
   "pub": "BMJ Case Reports, 2013",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3822245/"
  },
  "dx": "Syringomyelia with a type 1 Arnold-Chiari malformation. MRI showed a long fluid filled central cavity in the cord with descent of the cerebellar tonsils, and he was offered decompressive surgery.",
  "qs": [
   {
    "q": "MRI showed a fluid filled cavity in the centre of the cord. Which fibres does it cut to remove pain and temperature on both sides?",
    "options": [
     "Spinothalamic second order axons crossing in the anterior white commissure in front of the central canal",
     "Dorsal column fibres crossing in the posterior median sulcus",
     "Corticospinal fibres crossing at each cervical segment",
     "First order neurons in the dorsal root ganglia"
    ],
    "why": "Pain and temperature fibres cross in the anterior white commissure, right next to the central canal. A cavity there cuts the crossing fibres from both sides, which the slide gives as the classic result of syringomyelia.",
    "notes": [
     "",
     "Dorsal column fibres do not cross in the cord.",
     "Corticospinal fibres are motor, and the lateral tract crosses in the medulla.",
     "The ganglia sit outside the cord, and a ganglion lesion would also remove touch and vibration."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/34.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 34
     },
     {
      "src": "files/slides/anat3-ascending-tracts/11.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 11
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is the loss limited to a band from C3 to T2 instead of everything below C3?",
    "options": [
     "Only fibres crossing at the segments the cavity occupies are cut, while fibres from lower segments have already crossed and ascend in the anterolateral column",
     "The spinothalamic tract ends at T2, so nothing below it carries pain",
     "Pain from below T2 travels in the dorsal columns",
     "Sensation below T2 crosses only in the medulla"
    ],
    "why": "Second order spinothalamic axons cross immediately at their own segment, then join the anterolateral column. A central cavity cuts the fibres crossing at its own levels, while fibres from the legs and lower trunk are already in the outer white matter and pass by intact.",
    "notes": [
     "",
     "The tract ascends all the way to the thalamus.",
     "Pain uses the anterolateral system at all levels.",
     "Spinothalamic fibres cross at their segment of entry, not in the medulla."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/11.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 11
     },
     {
      "src": "files/slides/anat3-spinal-cord/23.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 23
     }
    ],
    "answer": 0
   },
   {
    "q": "His left thenar and hypothenar muscles are wasted. Which neurons has the cavity most likely reached?",
    "options": [
     "Motor neurons in the ventral horn, in the lateral group destined for the limbs",
     "Sensory neurons in the dorsal horn",
     "Sympathetic neurons in the lateral horn of the sacral segments",
     "Pyramidal cells of the precentral gyrus"
    ],
    "why": "Ventral horn motor neurons send efferent fibres through the ventral roots to skeletal muscle, and the lateral group goes to the limbs. Laterally placed motor neurons supply distal muscles such as those of the hand. Losing them wastes the muscles they supply.",
    "notes": [
     "",
     "Dorsal horn neurons are sensory. Their loss causes sensory deficits, not wasting.",
     "Lateral horns in the sacral segments S2 to S4 are parasympathetic, and the thoracolumbar ones are sympathetic. Neither moves the hand.",
     "Loss of cortical upper motor neurons does not cause this focal wasting, and his lesion is in the cord."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/21.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 21
     },
     {
      "src": "files/slides/anat3-descending-tracts/48.jpg",
      "lec": "Functional anatomy: the descending tracts",
      "n": 48
     }
    ],
    "answer": 0
   },
   {
    "q": "The MRI also showed his cerebellar tonsils pushed down. Which statement about the tonsils is correct?",
    "options": [
     "They are rounded parts of the medial inferior cerebellar hemispheres beside the inferior vermis, and their herniation can compress the medulla oblongata",
     "They lie on the superior surface of the cerebellum, under the tentorium cerebelli",
     "They are part of the flocculonodular lobe and project into the fourth ventricle",
     "Their herniation only ever causes headache, because the medulla lies far from them"
    ],
    "why": "The cerebellar tonsils are rounded portions of the medial inferior hemispheres on either side of the inferior vermis, above the foramen magnum. Tonsillar herniation compresses the medulla oblongata and threatens vital respiratory and cardiovascular functions.",
    "notes": [
     "",
     "The tonsils are on the inferior surface. The superior surface faces the tentorium.",
     "The flocculonodular lobe is separated from the posterior lobe by the posterolateral fissure. The tonsils belong to the hemispheres.",
     "The slide stresses compression of the medulla. Only ever is wrong."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebellum/12.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 12
     },
     {
      "src": "files/slides/anat3-cerebellum/13.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 13
     },
     {
      "src": "files/slides/anat3-cerebellum/27.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 27
     },
     {
      "src": "files/slides/anat3-cerebellum/11.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 11
     },
     {
      "src": "files/slides/anat3-cerebellum/14.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 14
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-pancoast-horner",
  "subject": "anat3",
  "lecs": [
   "anat3-pns",
   "anat3-spinal-cord"
  ],
  "title": "Shoulder pain in a heavy smoker",
  "stem": "A 51-year-old man who had smoked about three packs a day for 40 years had a 4-week history of right shoulder and chest pain radiating to the back, with distal and proximal weakness of the right upper limb. He had lost about 3 kg in the last week. He had ptosis, enophthalmos, narrowing of the palpebral fissure and miosis of the right eye, with anhidrosis of the right half of the face. His fingers were clubbed, power in the right upper limb was grade 3 plus with a weak handgrip, and breath sounds were reduced over the right upper half of the chest.",
  "source": {
   "t": "Shoulder pain in smokers could be a life changer",
   "j": "Sayeed A et al. BMJ Case Reports, 2017",
   "pub": "BMJ Case Reports, 2017",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5535100/"
  },
  "dx": "Pancoast tumour, a squamous cell carcinoma at the right lung apex, with Horner syndrome. How the apical tumour reaches the sympathetic chain is beyond the course.",
  "qs": [
   {
    "q": "His eye and face findings point to a lesion of which system?",
    "options": [
     "The sympathetic pathway to the head",
     "The oculomotor nerve",
     "The facial nerve",
     "The parasympathetic fibres of the vagus nerve"
    ],
    "why": "The slide defines Horner syndrome as a lesion of the sympathetic pathway, with ptosis, miosis and anhidrosis. He has all three on the right.",
    "notes": [
     "",
     "An oculomotor lesion causes ptosis with a dilated pupil and a down and out eye. His pupil is small.",
     "The facial nerve closes the eye and moves the face. It does not cause ptosis or miosis.",
     "The vagus targets thoracic and abdominal organs, and losing parasympathetic tone would not make the pupil small."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/48.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 48
     }
    ],
    "answer": 0
   },
   {
    "q": "Why is his right pupil small?",
    "options": [
     "The sympathetic fibres that dilate the pupil are lost, so the parasympathetic constriction carried by the oculomotor nerve is unopposed",
     "The tumour stimulates the oculomotor parasympathetic fibres directly",
     "The sympathetic system normally constricts the pupil, and the tumour overstimulates it",
     "The optic nerve is damaged, so the pupil cannot react to light"
    ],
    "why": "Sympathetic activity dilates the pupil, causing mydriasis, while oculomotor parasympathetic fibres constrict it. Remove the sympathetic side and the constrictor wins, giving miosis.",
    "notes": [
     "",
     "Nothing in the case suggests the tumour reaches the oculomotor nerve, which runs from the midbrain to the orbit.",
     "The sympathetic system dilates the pupil.",
     "An optic nerve lesion gives blindness of that eye, not a small pupil with ptosis."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/43.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 43
     },
     {
      "src": "files/slides/anat3-pns/11.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 11
     }
    ],
    "answer": 0
   },
   {
    "q": "Where are the preganglionic neurons of the sympathetic pathway that has been damaged?",
    "options": [
     "In the lateral horns of spinal cord segments T1 to L2, leaving through the ventral roots to the sympathetic chain",
     "In the lateral horns of the sacral segments S2 to S4",
     "In the brainstem nuclei of cranial nerves III, VII, IX and X",
     "In the dorsal root ganglia of the cervical nerves"
    ],
    "why": "The sympathetic division is thoracolumbar. Its preganglionic neurons sit in the lateral horn of T1 to L2, leave by the ventral roots and enter the paravertebral chain through the white rami communicantes. The lung apex lies next to the upper end of this outflow.",
    "notes": [
     "",
     "S2 to S4 is the sacral parasympathetic outflow.",
     "These brainstem nuclei form the cranial parasympathetic outflow.",
     "Dorsal root ganglia hold sensory cell bodies, not autonomic motor neurons."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/42.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 42
     },
     {
      "src": "files/slides/anat3-spinal-cord/20.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 20
     }
    ],
    "answer": 0
   },
   {
    "q": "He also has weakness of the right arm with a weak handgrip. Which structure, near the lung apex, can a tumour there reach?",
    "options": [
     "The brachial plexus, formed by the ventral rami of C5 to T1, which passes from the neck to the axilla",
     "The phrenic nerve, a branch of the cervical plexus, which supplies the muscles of the hand",
     "The lumbar plexus, which gives the femoral nerve",
     "The sciatic nerve, formed from L4 to S3"
    ],
    "why": "The brachial plexus is formed by the ventral rami of C5, C6, C7, C8 and T1, passes from the neck toward the axilla and provides most of the motor and sensory supply of the upper limb. How an apical lung tumour reaches the lowest roots of the plexus is beyond the course.",
    "notes": [
     "",
     "The phrenic nerve connects to the diaphragm, not the hand.",
     "The lumbar plexus supplies the pelvic region and the anterior leg.",
     "The sciatic nerve comes from L4 to S3 and supplies the lower limb."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/29.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 29
     },
     {
      "src": "files/slides/anat3-pns/28.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 28
     },
     {
      "src": "files/slides/anat3-pns/30.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 30
     }
    ],
    "answer": 0
   },
   {
    "q": "Which statement about the sympathetic supply of sweat glands is correct?",
    "options": [
     "Sympathetic postganglionic fibres to sweat glands use acetylcholine, unlike most sympathetic postganglionic fibres, which use norepinephrine",
     "Sweat glands receive only parasympathetic fibres from the facial nerve",
     "All sympathetic postganglionic fibres, including those to sweat glands, release norepinephrine",
     "Sweat glands are supplied by somatic motor neurons with nicotinic receptors"
    ],
    "why": "Acetylcholine is used by all preganglionic fibres and by parasympathetic postganglionic fibres. Most sympathetic postganglionic fibres use norepinephrine, except those to sweat glands, which use acetylcholine. The sympathetic system stimulates sweat glands, so his lesion gives anhidrosis.",
    "notes": [
     "",
     "Sweating is a sympathetic function in the slides.",
     "The slide makes sweat glands the exception.",
     "Somatic motor neurons supply skeletal muscle, not glands."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/40.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 40
     },
     {
      "src": "files/slides/anat3-pns/43.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 43
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-bell-palsy",
  "subject": "anat3",
  "lecs": [
   "anat3-pns"
  ],
  "title": "Soup that tasted like dish soap",
  "stem": "A 28-year-old had 3 days of right-sided pain behind the ear, a right cervicogenic headache and right neck pain. On the third day, soup at dinner had a dish-soap taste. The next day the patient presented to a neurosurgeon with a six-hour history of right-sided facial weakness. The weakness took in all the right facial movements, including the forehead, and right eye closure was severely reduced. Within 48 hours all movement of the right side of the face was lost. Taste was lost on the front right two thirds of the tongue, any loud or high-pitched noise caused significant pain in the right ear, and the right eye no longer produced the tears needed to lubricate it. MRI with and without contrast at two months showed enhancement at the fundus of the right internal auditory canal.",
  "source": {
   "t": "A Detailed Account of Severe Bell's Palsy: An Autobiographical Case Report",
   "j": "Cole KL et al. Cureus, 2021",
   "pub": "Cureus, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8702389/"
  },
  "dx": "Severe idiopathic facial nerve palsy, Bell's palsy, described by the patient in an autobiographical report. The cause of Bell's palsy and its treatment are beyond the course.",
  "qs": [
   {
    "q": "The forehead is paralysed too. What does that tell you about the level of the lesion?",
    "options": [
     "The lesion is in the facial nucleus or the nerve itself, because the upper face receives bilateral upper motor neuron input and is spared by a cortical lesion",
     "The lesion is in the genu of the internal capsule, because that lesion paralyses the whole face",
     "The lesion is in the left motor cortex, because each cortex controls the whole opposite face",
     "The forehead is never spared by any facial lesion, so it gives no localising information"
    ],
    "why": "Corticobulbar input to the upper face is bilateral, while the lower face gets contralateral input only. A lesion above the nucleus therefore spares the forehead. Paralysis of the whole half face, forehead included, means the final common path, the nucleus or the nerve, is cut.",
    "notes": [
     "",
     "A small capsular lesion causes lower face weakness, since the upper face keeps input from the other side.",
     "A left cortical lesion would weaken the lower right face and spare the forehead.",
     "Forehead sparing is precisely what separates upper from lower motor neuron facial palsy."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/21.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 21
     }
    ],
    "answer": 0
   },
   {
    "q": "Taste is lost on the front two thirds of the tongue. What does that add to the localisation?",
    "options": [
     "The lesion lies at or above the origin of the chorda tympani in the mastoid segment, since taste leaves the nerve there",
     "The lesion lies in the parotid gland, since the parotid branches carry taste",
     "The lesion lies in the glossopharyngeal nerve, which is the only nerve of taste",
     "Taste loss gives no localising information because taste travels with the trigeminal nerve"
    ],
    "why": "Inside the temporal bone the mastoid segment gives the chorda tympani, carrying taste and parasympathetic fibres. A lesion distal to that point, for example in the parotid, would leave taste intact, since the five terminal branches are purely motor.",
    "notes": [
     "",
     "The parotid branches are purely motor.",
     "The glossopharyngeal nerve also carries part of taste, but only is wrong and it does not explain a facial palsy.",
     "Taste from the anterior tongue reaches the facial nerve through the chorda tympani."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/22.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 22
     },
     {
      "src": "files/slides/anat3-pns/23.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 23
     }
    ],
    "answer": 0
   },
   {
    "q": "Loud sounds hurt the right ear. Which branch explains this?",
    "options": [
     "The nerve to stapedius, given off in the mastoid segment",
     "The chorda tympani, which carries taste",
     "The cervical branch in the parotid plexus",
     "The vestibulocochlear nerve, which supplies the muscles of the middle ear"
    ],
    "why": "The mastoid segment gives two major branches, the nerve to stapedius and the chorda tympani. Beyond the course, the stapedius damps sound transmission in the middle ear, so its paralysis makes sounds painfully loud. This again places the lesion above the mastoid segment.",
    "notes": [
     "",
     "The chorda tympani carries taste and secretory fibres, not supply to a muscle of the ear.",
     "The cervical branch is one of the five purely motor terminal branches in the parotid gland, outside the skull.",
     "The vestibulocochlear nerve is sensory for hearing and balance."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/22.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 22
     },
     {
      "src": "files/slides/anat3-pns/10.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 10
     },
     {
      "src": "files/slides/anat3-pns/23.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 23
     }
    ],
    "answer": 0
   },
   {
    "q": "The right eye stopped making tears. Which statement best explains it?",
    "options": [
     "The facial nerve carries parasympathetic fibres from the brainstem, and parasympathetic activity stimulates lacrimation",
     "Tears depend on the sympathetic system, which the facial nerve carries to the eye",
     "Tears are made by the oculomotor nerve, which runs with the facial nerve",
     "The trigeminal motor root drives the lacrimal gland"
    ],
    "why": "The parasympathetic outflow arises from brainstem nuclei of cranial nerves III, VII, IX and X and from S2 to S4, and it stimulates salivation, lacrimation and digestive secretions. A facial nerve lesion proximal enough removes this secretory supply.",
    "notes": [
     "",
     "Lacrimation is listed as a parasympathetic effect.",
     "The oculomotor parasympathetic fibres act on the pupil.",
     "The trigeminal motor root supplies the muscles of mastication."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/44.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 44
     },
     {
      "src": "files/slides/anat3-pns/45.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 45
     },
     {
      "src": "files/slides/anat3-pns/11.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 11
     }
    ],
    "answer": 0
   },
   {
    "q": "The MRI showed enhancement at the fundus of the internal auditory canal. Which statement about the facial nerve course is correct?",
    "options": [
     "It enters the internal auditory canal with cranial nerve VIII, then its labyrinthine segment, the narrowest part of the facial canal, reaches the geniculate ganglion",
     "It enters the internal auditory canal with cranial nerve V and leaves the skull through the foramen ovale",
     "It has no segment inside the temporal bone and runs straight to the parotid gland",
     "It leaves the skull through the jugular foramen before entering the parotid gland"
    ],
    "why": "After leaving the brainstem the facial nerve enters the internal auditory canal with VIII, then crosses the temporal bone in three segments, labyrinthine, tympanic and mastoid, and exits through the stylomastoid foramen. The labyrinthine segment is the narrowest part of the facial canal.",
    "notes": [
     "",
     "The foramen ovale carries V3. The facial nerve travels with VIII.",
     "The nerve has three segments inside the temporal bone.",
     "It exits through the stylomastoid foramen."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-pns/22.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 22
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-cerebellar-pica",
  "subject": "anat3",
  "lecs": [
   "anat3-cerebellum",
   "anat3-blood-supply-cns",
   "anat3-ascending-tracts"
  ],
  "title": "Vertigo and a clumsy left side",
  "stem": "A right-handed woman in her late 60s with diabetes and hypertension came in with intense vertigo and unsteadiness of gait. Her blood pressure was 154/93 mmHg. Examination showed disturbances of balance and motor coordination, ataxia of gait, and dysmetria in her left extremities. MRI showed an infarct in the left cerebellum, in lobules VII and VIII, with a volume of 62.5 mL.",
  "source": {
   "t": "Reduced cerebral blood flow and cognitive dysfunction following isolated cerebellar infarction: two case reports",
   "j": "Liu Q et al. The Journal of International Medical Research, 2024",
   "pub": "the Journal of International Medical Research, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10958817/"
  },
  "dx": "Isolated left cerebellar infarct in the territory of the posterior inferior cerebellar artery, linked to occlusion of the left vertebral artery. This is the first of two patients in the report. Her cognitive changes and the reduced blood flow in the opposite cerebral hemisphere are beyond the course.",
  "qs": [
   {
    "q": "Why is her dysmetria on the left, the same side as the infarct?",
    "options": [
     "Each cerebellar hemisphere controls the same side of the body, so a cerebellar lesion gives ipsilateral signs",
     "Each cerebellar hemisphere controls the opposite side, so she must also have a right sided lesion",
     "The corticospinal tract crosses inside the cerebellum",
     "The left hemisphere of the cerebellum controls both sides equally"
    ],
    "why": "The slide states that each cerebellar hemisphere controls the same side of the body, so symptoms of damage occur ipsilaterally. The lecture quiz asks the same thing: a right hemisphere lesion gives right sided dysmetria.",
    "notes": [
     "",
     "That is the rule for the cerebral cortex, not the cerebellum.",
     "The corticospinal tract does not pass through the cerebellum. It crosses in the lower medulla.",
     "Each hemisphere works mainly for its own side."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebellum/40.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 40
     },
     {
      "src": "files/slides/anat3-cerebellum/46.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 46
     }
    ],
    "answer": 0
   },
   {
    "q": "The infarct lay in the territory of the posterior inferior cerebellar artery. Where does this artery arise?",
    "options": [
     "From the vertebral artery",
     "From the basilar artery, at its top",
     "From the internal carotid artery",
     "From the posterior cerebral artery"
    ],
    "why": "The cerebellum has three paired arteries. SCA and AICA are branches of the basilar artery, and PICA is a branch of the vertebral artery. That is why her infarct followed occlusion of the left vertebral artery.",
    "notes": [
     "",
     "The top of the basilar artery gives the SCA. AICA also comes from the basilar.",
     "The carotid system supplies the anterior circulation, not the cerebellum.",
     "The PCA is a terminal branch of the basilar artery and supplies occipital and temporal lobes."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebellum/28.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 28
     },
     {
      "src": "files/slides/anat3-blood-supply-cns/36.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 36
     }
    ],
    "answer": 0
   },
   {
    "q": "Besides the inferior cerebellum, which structures does this artery supply?",
    "options": [
     "The lateral medulla and the inferior cerebellar peduncle",
     "The rostral pons and the superior cerebellar peduncle",
     "The lateral caudal pons and the middle cerebellar peduncle",
     "The occipital lobe and the visual cortex"
    ],
    "why": "PICA supplies the lateral medulla, the inferior cerebellum and the inferior cerebellar peduncle. AICA takes the lateral caudal pons and middle peduncle, and SCA the rostral pons, superior peduncle and superior cerebellum.",
    "notes": [
     "",
     "That is SCA territory.",
     "That is AICA territory.",
     "That is PCA territory."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-blood-supply-cns/37.jpg",
      "lec": "Blood supply of the central nervous system",
      "n": 37
     }
    ],
    "answer": 0
   },
   {
    "q": "Unconscious proprioception from her left leg reaches her damaged left hemisphere mainly through which route?",
    "options": [
     "The posterior spinocerebellar tract, which ascends ipsilaterally and enters through the inferior cerebellar peduncle",
     "The anterior spinocerebellar tract, which crosses once and ends in the opposite cerebellum",
     "The fasciculus gracilis, which ends in the cerebellar cortex without a synapse",
     "The middle cerebellar peduncle, which carries fibres from the spinal cord"
    ],
    "why": "The posterior spinocerebellar tract arises in Clarke column from T1 to L2, carries proprioception from the lower limb and ascends on the same side into the inferior cerebellar peduncle. The inferior peduncle carries inputs from the spinal cord and helps maintain balance and posture.",
    "notes": [
     "",
     "The anterior tract crosses twice, so it also ends in the ipsilateral cerebellum, and it enters through the superior peduncle.",
     "The fasciculus gracilis ends in the nucleus gracilis of the medulla, for conscious proprioception.",
     "The middle peduncle carries pontocerebellar fibres from the contralateral pontine nuclei."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ascending-tracts/14.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 14
     },
     {
      "src": "files/slides/anat3-ascending-tracts/13.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 13
     },
     {
      "src": "files/slides/anat3-ascending-tracts/15.jpg",
      "lec": "Functional anatomy: the ascending tracts",
      "n": 15
     },
     {
      "src": "files/slides/anat3-cerebellum/39.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 39
     },
     {
      "src": "files/slides/anat3-cerebellum/38.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 38
     }
    ],
    "answer": 0
   },
   {
    "q": "Which statement about the output of the infarcted cerebellar cortex is correct?",
    "options": [
     "Purkinje cells are the only output neurons of the cerebellar cortex and they send inhibitory signals to the deep cerebellar nuclei",
     "Granule cells send the cortical output directly to the thalamus",
     "Purkinje cells excite the red nucleus directly through the middle cerebellar peduncle",
     "Climbing fibres are the output of the cortex and arise from the cerebellar nuclei"
    ],
    "why": "Purkinje cells form a single row and are the only output neurons of the cerebellar cortex. They inhibit the deep nuclei, and the deep nuclei send the output out of the cerebellum, mainly through the superior peduncle to the red nucleus and thalamus.",
    "notes": [
     "",
     "Granule cells act on Purkinje cells through parallel fibres. They do not leave the cortex.",
     "Purkinje cells are inhibitory and project to the deep nuclei. The middle peduncle is an input pathway.",
     "Climbing fibres are inputs from the contralateral inferior olivary nucleus."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-cerebellum/21.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 21
     },
     {
      "src": "files/slides/anat3-cerebellum/25.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 25
     },
     {
      "src": "files/slides/anat3-cerebellum/37.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 37
     },
     {
      "src": "files/slides/anat3-cerebellum/38.jpg",
      "lec": "Anatomy of the cerebellum",
      "n": 38
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-conus",
  "subject": "anat3",
  "lecs": [
   "anat3-spinal-cord",
   "anat3-pns",
   "anat3-ventricles"
  ],
  "title": "A truck driver who saw the urologist",
  "stem": "A 52-year-old man who had been a truck driver for more than 30 years, with 10 years of lower back pain, saw a urologist for acute-onset dysuria and lower back pain, with no leg symptoms. Neurological examination showed mild perineal anesthesia. Lower limb motor function and sensation were normal except for weakness of left ankle dorsiflexion, graded 4/5 on manual muscle testing, and the deep tendon reflexes were absent. MRI showed compression of the spinal cord by a mass extending from behind the L1/2 intervertebral disc, with severe lower lumbar canal stenosis at L3/4 and L4/5.",
  "source": {
   "t": "Pure Conus Medullaris Syndrome without Lower Extremity Involvement Caused by Intradural Disc Herniation at L1/2: A Case Report",
   "j": "Inoue T. Spine Surgery and Related Research, 2019",
   "pub": "Spine Surgery and Related Research, 2019",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6834459/"
  },
  "dx": "Conus medullaris syndrome from an intradural disc herniation at L1/2. After removal of the fragments his urinary disturbance and perineal anesthesia resolved at once. Intradural disc herniation is beyond the course.",
  "qs": [
   {
    "q": "Which part of the spinal cord lies behind the L1/2 disc in an adult?",
    "options": [
     "The conus medullaris, the tapered end of the cord",
     "The cervical enlargement",
     "The thoracic part, which is narrow with little grey matter",
     "Only the filum terminale, since the cord ends at L3 in adults"
    ],
    "why": "In adults the cord terminates at the L1/L2 disc, at the lowest border of the first lumbar vertebra, as the conus medullaris. A mass behind L1/2 compresses the conus.",
    "notes": [
     "",
     "The cervical enlargement is at C4 to T1 for the upper limbs.",
     "The thoracic part extends from T1 to T12 vertebrae.",
     "The cord ends at L3 at birth, but at L1/L2 in adults."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/09.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 9
     },
     {
      "src": "files/slides/anat3-spinal-cord/12.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 12
     },
     {
      "src": "files/slides/anat3-spinal-cord/15.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 15
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does a lesion of the conus disturb his bladder?",
    "options": [
     "The sacral segments S2 to S4 in the conus hold the parasympathetic outflow that contracts the bladder",
     "The conus holds the sympathetic outflow of T1 to L2, which empties the bladder",
     "The bladder is supplied only by the phrenic nerve",
     "The conus contains the dorsal column nuclei, which control voiding"
    ],
    "why": "Lateral horns are present in T1 to L2 for sympathetic outflow and in S2 to S4 for parasympathetic outflow. The parasympathetic system contracts the bladder and relaxes the sphincter for urination, so damage to the sacral segments of the conus disturbs voiding.",
    "notes": [
     "",
     "The thoracolumbar sympathetic outflow sits higher in the cord, and it is the parasympathetic side that empties the bladder.",
     "The phrenic nerve supplies the diaphragm.",
     "The gracilis and cuneatus nuclei are in the medulla."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/20.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 20
     },
     {
      "src": "files/slides/anat3-pns/45.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 45
     },
     {
      "src": "files/slides/anat3-pns/44.jpg",
      "lec": "Anatomy of the peripheral nervous system",
      "n": 44
     }
    ],
    "answer": 0
   },
   {
    "q": "Why do the sacral segments of his cord sit as high as the L1/2 disc?",
    "options": [
     "The cord stops growing much earlier than the vertebral column, so its lower end appears to rise during development",
     "The sacral segments are pulled upward by the denticulate ligaments in adult life",
     "The cord always ends at S1 from fetal life onward",
     "The cord is shorter only in people with long term back pain"
    ],
    "why": "The cord finishes growing at about 4 years while the vertebral column grows until 14 to 18. The lower end therefore appears to move up, from S1 at 6 months of fetal life to L3 at birth and L1/L2 in adults, so the sacral segments end up opposite the upper lumbar vertebrae.",
    "notes": [
     "",
     "The denticulate ligaments anchor the cord laterally. They do not cause the level difference.",
     "S1 is the level at 6 months of fetal life. Always is wrong.",
     "The disproportion is normal development, found in everyone."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/08.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 8
     },
     {
      "src": "files/slides/anat3-spinal-cord/09.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 9
     },
     {
      "src": "files/slides/anat3-spinal-cord/34.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 34
     }
    ],
    "answer": 0
   },
   {
    "q": "He also had severe canal stenosis at L3/4 and L4/5. What lies in the canal at those levels?",
    "options": [
     "The cauda equina, the lumbar, sacral and coccygeal nerve roots below the conus",
     "The lumbar enlargement of the spinal cord",
     "The conus medullaris and the lateral horns",
     "Nothing, since the dural sac ends at L2"
    ],
    "why": "Below the conus the roots run vertically and form the cauda equina in the lumbar cistern. This is why a lumbar puncture is done at L3 to L4 or L4 to L5: the subarachnoid space continues below the cord, and the needle meets roots, not cord.",
    "notes": [
     "",
     "The lumbar enlargement is part of the cord itself, which ends at L1/L2.",
     "The conus ends at L1/L2.",
     "The lumbar subarachnoid space extends below the end of the cord, which is what makes lumbar puncture possible."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-spinal-cord/12.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 12
     },
     {
      "src": "files/slides/anat3-spinal-cord/15.jpg",
      "lec": "Anatomy of the spinal cord",
      "n": 15
     },
     {
      "src": "files/slides/anat3-ventricles/60.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 60
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-aqueduct-etv",
  "subject": "anat3",
  "lecs": [
   "anat3-ventricles"
  ],
  "title": "A year of worsening headaches",
  "stem": "A 39-year-old man with no significant past medical history had an approximately 1-year history of progressive headaches with nausea and emesis. His neurological examination was intact. A head CT showed enlargement of the lateral ventricles and the third ventricle.",
  "source": {
   "t": "High intracranial pressure following endoscopic third ventriculostomy: illustrative case",
   "j": "Sokol Z et al. Journal of Neurosurgery: Case Lessons, 2024",
   "pub": "the Journal of Neurosurgery: Case Lessons, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11633016/"
  },
  "dx": "Obstructive hydrocephalus from aqueductal stenosis, treated by endoscopic third ventriculostomy. At 2 years he was symptom free and MRI showed a patent ventriculocisternostomy.",
  "qs": [
   {
    "q": "Where is the block most likely to be?",
    "options": [
     "In the cerebral aqueduct",
     "At one foramen of Monro",
     "At the median and lateral apertures of the fourth ventricle",
     "In the arachnoid granulations of the superior sagittal sinus"
    ],
    "why": "CSF flows from the lateral ventricles through the foramina of Monro to the third ventricle, then through the aqueduct to the fourth ventricle. Dilated lateral and third ventricles mean the block sits after the third ventricle and before the fourth, in the aqueduct.",
    "notes": [
     "",
     "A block at one foramen of Monro would enlarge only one lateral ventricle, not the third.",
     "A block at the fourth ventricle outlets would enlarge the fourth ventricle too.",
     "Poor absorption gives communicating hydrocephalus with all ventricles enlarged."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/48.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 48
     },
     {
      "src": "files/slides/anat3-ventricles/28.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 28
     }
    ],
    "answer": 0
   },
   {
    "q": "What type of hydrocephalus is this?",
    "options": [
     "Non-communicating, obstructive hydrocephalus",
     "Communicating hydrocephalus from poor absorption",
     "Communicating hydrocephalus from a choroid plexus papilloma",
     "Not hydrocephalus at all, since his neurological examination was intact"
    ],
    "why": "Non-communicating or obstructive hydrocephalus occurs when CSF flow is blocked along one of the passages connecting the ventricles. The slide names the aqueduct as a common site of obstruction in non-communicating hydrocephalus.",
    "notes": [
     "",
     "Communicating hydrocephalus comes from inadequate absorption or excess production, not a block between ventricles.",
     "Excess production is rare and would not spare the fourth ventricle.",
     "Hydrocephalus is defined by the enlarged ventricles, not by the examination."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/54.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 54
     },
     {
      "src": "files/slides/anat3-ventricles/28.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 28
     },
     {
      "src": "files/slides/anat3-ventricles/53.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 53
     }
    ],
    "answer": 0
   },
   {
    "q": "Which statement about the blocked channel is correct?",
    "options": [
     "It is a narrow channel through the midbrain that joins the third to the fourth ventricle and normally has no choroid plexus",
     "It joins the lateral ventricles to the third ventricle and contains a large choroid plexus",
     "It lies between the two thalami and forms the floor of the third ventricle",
     "It opens into the cisterna magna"
    ],
    "why": "The cerebral aqueduct, or aqueduct of Sylvius, passes through the midbrain and connects the third and fourth ventricles. It does not normally contain a choroid plexus, and it is a common site of obstruction.",
    "notes": [
     "",
     "That describes the interventricular foramen of Monro.",
     "The third ventricle is the median cleft between the thalami.",
     "The median aperture of Magendie opens into the cisterna magna."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/28.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 28
     },
     {
      "src": "files/slides/anat3-ventricles/24.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 24
     },
     {
      "src": "files/slides/anat3-ventricles/34.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 34
     }
    ],
    "answer": 0
   },
   {
    "q": "He was treated by endoscopic third ventriculostomy. Which structures form the floor that the surgeon opens?",
    "options": [
     "From front to back, the optic chiasm, the infundibulum, the tuber cinereum and the mammillary bodies",
     "The lamina terminalis, the anterior commissure and the columns of the fornix",
     "The habenular commissure, the pineal gland and the posterior commissure",
     "The rhomboid fossa of the pons and medulla"
    ],
    "why": "The floor of the third ventricle runs from the optic chiasm through the infundibulum and tuber cinereum to the mammillary bodies. The ventriculostomy opens this floor so CSF flows from the third ventricle into the interpeduncular cistern below.",
    "notes": [
     "",
     "These form the anterior wall.",
     "These form the posterior wall.",
     "The rhomboid fossa is the floor of the fourth ventricle."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/26.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 26
     },
     {
      "src": "files/slides/anat3-ventricles/25.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 25
     },
     {
      "src": "files/slides/anat3-ventricles/56.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 56
     },
     {
      "src": "files/slides/anat3-ventricles/57.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 57
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does a hole in the third ventricle floor relieve his hydrocephalus without opening the aqueduct?",
    "options": [
     "CSF then reaches the subarachnoid cisterns directly, and from the subarachnoid space it is absorbed through arachnoid granulations into the dural venous sinuses",
     "CSF is absorbed by the choroid plexus once it reaches the cisterns",
     "The opening drains CSF straight into the fourth ventricle",
     "The opening stops the choroid plexus from producing CSF"
    ],
    "why": "CSF normally leaves the fourth ventricle into the subarachnoid space and returns to the blood through arachnoid granulations, mainly into the superior sagittal sinus. The ventriculostomy gives CSF a shortcut into the cisterns, bypassing the blocked aqueduct, and absorption works as before.",
    "notes": [
     "",
     "The choroid plexus produces CSF. It does not absorb it.",
     "The opening leads into the interpeduncular cistern, outside the ventricles.",
     "Production goes on at about 500 mL per day. The operation changes the route, not the amount."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/49.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 49
     },
     {
      "src": "files/slides/anat3-ventricles/48.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 48
     },
     {
      "src": "files/slides/anat3-ventricles/56.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 56
     },
     {
      "src": "files/slides/anat3-ventricles/36.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 36
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "anat3-case-epidural",
  "subject": "anat3",
  "lecs": [
   "anat3-skull-tutorial",
   "anat3-ventricles"
  ],
  "title": "An electric shock and a fall",
  "stem": "A 33-year-old man working with high-voltage power units got an electric shock, collapsed and suffered a head injury. On arrival he was alert, with a GCS of 15, no anisocoria and no motor or sensory deficit. CT showed a single straight fracture running from the right temporal bone to the right parietal bone, with two separate hematomas next to it. The temporoparietal one was about 80 cm³ and caused a midline shift, and the other, in the right middle cranial fossa, was under 5 cm³. Contrast CT showed contrast leaking from an artery in both hematomas, and after the scan his GCS fell to 14.",
  "source": {
   "t": "Multiple Ipsilateral Acute Epidural Hematomas: A Case Report and Literature Review",
   "j": "Dowaki R et al. Cureus, 2025",
   "pub": "Cureus, 2025",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12436205/"
  },
  "dx": "Two separate acute epidural hematomas from bleeding of the middle meningeal artery, evacuated through one craniotomy. He went home without any neurological deficit.",
  "qs": [
   {
    "q": "Which artery is the usual source of bleeding beside a temporoparietal fracture like his?",
    "options": [
     "The middle meningeal artery",
     "The middle cerebral artery",
     "The superior sagittal sinus",
     "The vertebral artery"
    ],
    "why": "The branches of the middle meningeal artery run in grooves on the inside of the calvaria, laterally. A fracture over these grooves can tear the artery and cause an epidural hematoma, a neurosurgical emergency.",
    "notes": [
     "",
     "The MCA lies on the brain surface in the Sylvian fissure, under the arachnoid, not against the bone.",
     "The superior sagittal sinus is a vein in the midline groove, not an artery.",
     "The vertebral arteries enter through the foramen magnum and run on the brainstem."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-skull-tutorial/10.jpg",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 10
     },
     {
      "src": "files/slides/anat3-skull-tutorial/22.jpg",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 22
     }
    ],
    "answer": 0
   },
   {
    "q": "Through which opening does this artery enter the skull?",
    "options": [
     "The foramen spinosum",
     "The foramen ovale",
     "The foramen rotundum",
     "The superior orbital fissure"
    ],
    "why": "In the middle cranial fossa, the foramen spinosum transmits the middle meningeal vessels and the meningeal branch of the mandibular nerve. His second hematoma sat in this fossa.",
    "notes": [
     "",
     "The foramen ovale carries V3 and a small accessory meningeal artery.",
     "The foramen rotundum carries V2.",
     "The superior orbital fissure carries the ophthalmic veins with III, IV, V1, VI and sympathetic fibres."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-skull-tutorial/12.jpg",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 12
     }
    ],
    "answer": 0
   },
   {
    "q": "Where does an epidural hematoma collect?",
    "options": [
     "Between the inner surface of the skull and the dura mater",
     "Between the dura mater and the arachnoid mater",
     "Between the arachnoid mater and the pia mater, in the CSF",
     "Inside the ventricles"
    ],
    "why": "The epidural space lies between the skull and the dura mater. The middle meningeal artery runs in this plane on the inner table, so its bleeding peels the dura off the bone.",
    "notes": [
     "",
     "That is the subdural space.",
     "That is the subarachnoid space, which holds CSF.",
     "The ventricles lie inside the brain."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-ventricles/39.jpg",
      "lec": "Anatomy of the ventricles and CSF",
      "n": 39
     },
     {
      "src": "files/slides/anat3-skull-tutorial/22.jpg",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 22
     }
    ],
    "answer": 0
   },
   {
    "q": "His fracture ran from the temporal bone to the parietal bone. Which bones meet at the pterion, the H shaped junction on the side of the skull?",
    "options": [
     "The frontal bone, the parietal bone, the greater wing of the sphenoid and the squamous temporal bone",
     "The parietal bone, the occipital bone and the mastoid part of the temporal bone",
     "The two parietal bones and the frontal bone",
     "The occipital bone and the two parietal bones"
    ],
    "why": "In the temporal fossa the sutures of the parietal, frontal, greater wing of the sphenoid and squamous temporal bones form an H shape, the pterion. It is a key surgical landmark in neurosurgery.",
    "notes": [
     "",
     "That junction is the asterion.",
     "That is the bregma region, where the sagittal meets the coronal suture.",
     "That is the lambda region."
    ],
    "slides": [
     {
      "src": "files/slides/anat3-skull-tutorial/15.jpg",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 15
     },
     {
      "src": "files/slides/anat3-skull-tutorial/22.jpg",
      "lec": "Neuroanatomy tutorial: osteology of the skull",
      "n": 22
     }
    ],
    "answer": 0
   }
  ]
 }
]);

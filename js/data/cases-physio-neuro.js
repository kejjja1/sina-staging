/* Clinical cases, each built on a published case report. */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "physio-case-monro",
  "subject": "physio",
  "lecs": [
   "physio-intro-neuro"
  ],
  "title": "A headache that eases lying down",
  "stem": "A 54-year-old woman has had a frontal headache for two days. It is worse when she sits upright and better when she lies flat, and she also reports fatigue, overall soreness and a feeling of heaviness. Her cranial nerves, sensation and strength are normal, but her gait is abnormal and unsteady. CT shows that her lateral ventricles are dilated while her third and fourth ventricles are normal in size. MRI shows a cystic mass in the region of the foramen of Monro, obstructing the flow of cerebrospinal fluid.",
  "source": {
   "t": "Colloid cyst of the third ventricle",
   "j": "Roberts A et al. JACEP Open, 2021",
   "pub": "JACEP Open, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8360874/"
  },
  "dx": "Obstructive hydrocephalus from a colloid cyst at the foramen of Monro, drained and then removed surgically, after which she recovered without deficits. The type of cyst and its surgery are beyond the course.",
  "qs": [
   {
    "q": "Why are her lateral ventricles dilated while her third and fourth ventricles stay normal?",
    "options": [
     "CSF made by the choroid plexus keeps entering the lateral ventricles but cannot pass through the foramen of Monro into the third ventricle",
     "The cyst blocks the cerebral aqueduct, so CSF backs up into the lateral ventricles only",
     "Her arachnoid granulations have stopped absorbing CSF, which always dilates the lateral ventricles alone",
     "The cyst itself secretes CSF, which fills the lateral ventricles from inside"
    ],
    "why": "CSF is produced by the choroid plexus and flows from the lateral ventricles through the foramen of Monro into the third ventricle, then through the cerebral aqueduct into the fourth ventricle. A block at the foramen of Monro traps the fluid upstream, so only the lateral ventricles swell, while everything downstream keeps a normal size.",
    "notes": [
     "",
     "A block of the aqueduct would also dilate the third ventricle, which sits upstream of it. Her third ventricle is normal.",
     "Failed absorption would back fluid up through the whole system, including the third and fourth ventricles.",
     "The CSF comes from the choroid plexus. The mass is an obstacle, not a source."
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/26.jpg",
      "lec": "Introduction to neurophysiology",
      "n": 26
     },
     {
      "src": "files/slides/physio-intro-neuro/28.jpg",
      "lec": "Introduction to neurophysiology",
      "n": 28
     }
    ],
    "answer": 0
   },
   {
    "q": "If her CSF could flow normally, what would happen to it after it leaves the fourth ventricle?",
    "options": [
     "It passes through the foramen of Magendie into the subarachnoid space and is absorbed by the arachnoid granulations into the superior sagittal sinus",
     "It flows back through the cerebral aqueduct into the third ventricle to be produced again",
     "It is reabsorbed exclusively by the choroid plexus that produced it",
     "It drains straight into the venous circulation through the foramen of Monro"
    ],
    "why": "The lecture follows one direction of flow: choroid plexus, lateral ventricles, foramen of Monro, third ventricle, cerebral aqueduct, fourth ventricle, foramen of Magendie, subarachnoid space, arachnoid granulations, superior sagittal sinus and the venous circulation.",
    "notes": [
     "",
     "CSF flows one way, from the third to the fourth ventricle, never back.",
     "The choroid plexus produces CSF. Absorption happens at the arachnoid granulations.",
     "The foramen of Monro links the lateral and third ventricles. It is not a route into the veins."
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/28.jpg",
      "lec": "Introduction to neurophysiology",
      "n": 28
     }
    ],
    "answer": 0
   },
   {
    "q": "Which statement best explains why a block of CSF flow raises the pressure inside her skull?",
    "options": [
     "CSF production goes on while its outflow is blocked, so fluid accumulates in the ventricles and intracranial pressure rises",
     "The choroid plexus stops producing CSF as soon as flow is blocked, so the pressure comes only from the mass itself",
     "Accumulated CSF always enlarges the head at any age, which lets the pressure fall again",
     "CSF is a still fluid that never circulates, so only a new mass can change intracranial pressure"
    ],
    "why": "Hydrocephalus is defined on the slide as an abnormal accumulation of CSF in the ventricles that increases intracranial pressure. The fluid accumulates because the choroid plexus keeps producing it while the flow chain toward the arachnoid granulations is interrupted. The slide adds that the head enlarges only if this happens in childhood. Why an adult skull cannot expand is beyond the course.",
    "notes": [
     "",
     "If production stopped there would be no accumulation of CSF, yet her lateral ventricles are dilated.",
     "The slide limits head enlargement to childhood. In an adult the pressure has nowhere to go.",
     "CSF circulates continuously from the choroid plexus to the venous sinuses."
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/30.jpg",
      "lec": "Introduction to neurophysiology",
      "n": 30
     },
     {
      "src": "files/slides/physio-intro-neuro/28.jpg",
      "lec": "Introduction to neurophysiology",
      "n": 28
     }
    ],
    "answer": 0
   },
   {
    "q": "Which statement about the normal functions of the CSF that is now trapped in her ventricles is correct?",
    "options": [
     "Because the brain floats in CSF, its net weight falls from about 1,400 g to about 50 g, which lowers the pressure at the base of the brain",
     "CSF carries waste products from the blood into the brain, where they are broken down",
     "Hormones can never travel in CSF, because CSF is separated from the brain tissue",
     "CSF protects the brain only against infection and gives no protection against a blow to the head"
    ],
    "why": "The lecture lists four functions of CSF: protection by cushioning a blow, buoyancy that reduces the net weight of the brain from about 1,400 g to about 50 g, excretion of waste through one-way flow from CSF to blood, and transport of hormones to remote brain areas.",
    "notes": [
     "",
     "The flow of waste goes the other way, from the CSF to the blood.",
     "The slide calls CSF an endocrine medium that carries hormones to remote parts of the brain.",
     "Cushioning a blow is the first function listed on the slide."
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/29.jpg",
      "lec": "Introduction to neurophysiology",
      "n": 29
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-pufferfish",
  "subject": "physio",
  "lecs": [
   "physio-neurons",
   "physio-myotatic"
  ],
  "title": "A numb tongue after lunch",
  "stem": "A 60-year-old man with type 2 diabetes and hyperlipidaemia eats pufferfish for lunch at home, eating from the liver part of the fish. His tongue goes numb straight away, then he feels numbness around his mouth and in his hands, and two hours later he is weak and unable to walk. About five hours after eating he has difficulty breathing. On arrival, about seven hours after the meal, limb power is 5/5 but he is unable to move his torso at all, his reflexes are absent on both sides, sharp sensation is lost on the fingertips of both hands and his tongue is weak. His ECG, blood count, urea and electrolytes and brain CT and MRI are normal.",
  "source": {
   "t": "Tetrodotoxin Poisoning Due to Pufferfish Ingestion in the United Arab Emirates",
   "j": "Al Dhuhaibat ZK, Zarzour T. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9911934/"
  },
  "dx": "Tetrodotoxin poisoning from pufferfish, treated with supportive care. His reflexes returned after 24 hours and he walked on his own at 72 hours. The toxin itself, which blocks voltage-gated Na+ channels, is beyond the course.",
  "qs": [
   {
    "q": "The pufferfish toxin blocks voltage-gated Na+ channels. Which part of the action potential does it prevent?",
    "options": [
     "The rising phase, because voltage-gated Na+ channels must open at threshold to let Na+ rush in and depolarize the membrane",
     "The falling phase, because repolarization depends on Na+ leaving the cell",
     "The resting potential, because voltage-gated Na+ channels are the main open channels at rest",
     "Only the after-hyperpolarization, because Na+ channels are what carry the membrane below rest"
    ],
    "why": "Voltage-gated Na+ channels are closed at rest, at -70 mV, and open rapidly when threshold is reached. Their opening lets Na+ rush in and produces the depolarizing rising phase. With the channels blocked, the membrane cannot be driven past threshold into an action potential, so nerve conduction fails.",
    "notes": [
     "",
     "Repolarization comes from voltage-gated K+ channels letting K+ out, not from Na+ leaving.",
     "At rest the voltage-gated Na+ channels are closed. Leak K+ channels are the open ones.",
     "The dip below rest comes from K+ continuing to leave through slowly closing K+ channels."
    ],
    "slides": [
     {
      "src": "files/slides/physio-neurons/70.jpg",
      "lec": "Neurons and electrical communication",
      "n": 70
     },
     {
      "src": "files/slides/physio-neurons/72.jpg",
      "lec": "Neurons and electrical communication",
      "n": 72
     },
     {
      "src": "files/slides/physio-neurons/71.jpg",
      "lec": "Neurons and electrical communication",
      "n": 71
     }
    ],
    "answer": 0
   },
   {
    "q": "Why would his resting membrane potential stay close to normal even though his axons can no longer fire?",
    "options": [
     "At rest the voltage-gated Na+ channels are already closed, and the resting potential depends mostly on K+ leaking out through open leak channels",
     "The resting potential is set exclusively by the Na+/K+ pump, which the toxin cannot reach",
     "At rest Na+ permeability is high, so blocking Na+ channels would actually make the cell more positive",
     "The resting potential equals the Na+ equilibrium potential of +60 mV, which no toxin can change"
    ],
    "why": "At rest, leak K+ channels are open and K+ permeability is high, so the membrane sits near the K+ equilibrium potential of -90 mV. Very few Na+ channels are open, and the voltage-gated ones are closed. A drug that blocks voltage-gated Na+ channels therefore removes the ability to fire without moving the resting value much.",
    "notes": [
     "",
     "The pump helps keep the gradients, but the lecture builds the resting value from the negative proteins, the K+ leak and the low Na+ permeability. The word exclusively spoils it.",
     "At rest Na+ permeability is low and far from its equilibrium.",
     "The resting potential is about -70 mV, close to the K+ equilibrium, not the Na+ one."
    ],
    "slides": [
     {
      "src": "files/slides/physio-neurons/51.jpg",
      "lec": "Neurons and electrical communication",
      "n": 51
     },
     {
      "src": "files/slides/physio-neurons/71.jpg",
      "lec": "Neurons and electrical communication",
      "n": 71
     },
     {
      "src": "files/slides/physio-neurons/48.jpg",
      "lec": "Neurons and electrical communication",
      "n": 48
     }
    ],
    "answer": 0
   },
   {
    "q": "Suppose the toxin spares the mechanically gated channels of his skin receptors. Why would his fingertips still feel numb?",
    "options": [
     "Touch can still produce graded potentials through mechanically gated channels, but without voltage-gated Na+ channels these cannot trigger action potentials that travel to the CNS",
     "Graded potentials are all-or-none events, so they are blocked together with the action potentials",
     "Graded potentials travel long distances without decrement, so the numbness must come from the brain",
     "Once threshold is reached, an action potential propagates without needing any voltage-gated channels"
    ],
    "why": "Graded potentials come from ligand-gated or mechanically gated channels, vary with stimulus strength and stay local. Action potentials are produced by voltage-gated channels and are what carry the signal along the axon. Blocking the voltage-gated Na+ channels leaves the local response but cuts the long-distance message.",
    "notes": [
     "",
     "Graded potentials vary in size with the stimulus. It is the action potential that is all-or-none.",
     "Graded potentials dissipate with distance. That is why the action potential is needed.",
     "Propagation is a domino effect of voltage-gated Na+ channels opening patch after patch."
    ],
    "slides": [
     {
      "src": "files/slides/physio-neurons/89.jpg",
      "lec": "Neurons and electrical communication",
      "n": 89
     },
     {
      "src": "files/slides/physio-neurons/57.jpg",
      "lec": "Neurons and electrical communication",
      "n": 57
     },
     {
      "src": "files/slides/physio-neurons/77.jpg",
      "lec": "Neurons and electrical communication",
      "n": 77
     }
    ],
    "answer": 0
   },
   {
    "q": "Even his fastest myelinated motor axons fail. Which fact about saltatory conduction explains this?",
    "options": [
     "The action potential is regenerated at each node of Ranvier, where voltage-gated Na+ and K+ channels are concentrated",
     "Myelin itself conducts the ions, so myelinated axons do not depend on channels",
     "Under the myelin, ions flow continuously along the whole axolemma",
     "Large axons conduct faster because they receive stronger stimuli"
    ],
    "why": "In myelinated axons there are no channels and no ion flow under the myelin. Voltage-gated Na+ and K+ channels are concentrated at the nodes of Ranvier, and the impulse jumps from node to node, regenerating at each one. If the nodal Na+ channels are blocked, the impulse cannot be regenerated and conduction stops, however large and myelinated the axon.",
    "notes": [
     "",
     "Myelin is an insulator with no ion flow beneath it.",
     "The slide states that there are no ion channels and no ion flow under the myelin.",
     "Conduction speed depends on diameter and myelination and is not related to stimulus strength."
    ],
    "slides": [
     {
      "src": "files/slides/physio-neurons/81.jpg",
      "lec": "Neurons and electrical communication",
      "n": 81
     },
     {
      "src": "files/slides/physio-neurons/78.jpg",
      "lec": "Neurons and electrical communication",
      "n": 78
     }
    ],
    "answer": 0
   },
   {
    "q": "His reflexes are absent although nothing suggests a lesion of the spinal cord. Why?",
    "options": [
     "The myotatic reflex arc needs action potentials in both the afferent fibres from the spindles and the motor neurons, so blocking axonal conduction breaks the arc itself",
     "Absent reflexes always mean a lesion above the spinal cord",
     "The reflex arc needs approval from the cortex, which the toxin has sedated",
     "Reflexes vanish because the muscle spindle stops sensing stretch, while both nerves of the arc keep conducting"
    ],
    "why": "Hyporeflexia usually points to disease of one or more parts of the two-neuron reflex arc itself. The arc depends on the afferent neuron carrying spindle signals into the cord and the motor neuron carrying the command out, and both conduct by action potentials. A drug that stops axonal action potentials silences both limbs of the arc. This combines the reflex lecture with the action potential lecture.",
    "notes": [
     "",
     "A lesion above the spinal reflex level gives hyperreflexia, not absent reflexes.",
     "The myotatic reflex is a spinal reflex. Its central synapse lies in the cord, so it does not need the cortex.",
     "Even if the spindle still sensed stretch, the afferent and motor axons could not carry action potentials."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/17.jpg",
      "lec": "The myotatic reflexes",
      "n": 17
     },
     {
      "src": "files/slides/physio-myotatic/47.jpg",
      "lec": "The myotatic reflexes",
      "n": 47
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-nitrous",
  "subject": "physio",
  "lecs": [
   "physio-myotatic"
  ],
  "title": "Brisk arms, quiet legs",
  "stem": "A 22-year-old man has had tingling in his left arm and leg for 3 weeks, followed by weakness and reduced sensation in the left leg. For 3 years he has inhaled nitrous oxide weekly, rising from about 120 to 288 canisters a week over the last 3 months. On repeat examination the reflexes in both arms are brisk with Hoffmann's jerks, while the reflexes in his legs are reduced and can only be obtained with reinforcement. Vibration and proprioception are absent below the ankle on both sides, Romberg's test is positive and his gait is unsteady. Ankle dorsiflexion is 3/5 on the left and 4/5 on the right.",
  "source": {
   "t": "Lessons of the month: Nitrous oxide-induced functional vitamin B12 deficiency causing subacute combined degeneration of the spinal cord",
   "j": "Seed A, Jogia M. Clinical Medicine, 2020",
   "pub": "Clinical Medicine, 2020",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7354036/"
  },
  "dx": "Subacute combined degeneration of the spinal cord from nitrous oxide induced functional vitamin B12 deficiency, with high signal in the cervical dorsal columns on MRI. The B12 mechanism, Hoffmann's sign and Romberg's test are beyond the course.",
  "qs": [
   {
    "q": "What do his brisk arm reflexes indicate?",
    "options": [
     "An interruption of corticospinal and other descending pathways above the level of the spinal reflex arc",
     "A lesion of the Ia afferent fibres that carry spindle signals from his arm muscles",
     "Damage to the alpha motor neurons that serve his biceps and triceps",
     "Hyperreflexia always means that the muscle itself is diseased"
    ],
    "why": "The lecture defines hyperreflexia as hyperactive or clonic reflexes that usually indicate an interruption of corticospinal and other descending pathways by a suprasegmental lesion, above the level of the spinal reflex pathways. Those pathways normally influence the arc, so losing them releases the reflex.",
    "notes": [
     "",
     "A lesion of the afferent limb weakens the reflex. It does not make it brisk.",
     "Loss of the motor neurons removes the response, which gives hyporeflexia.",
     "The slide links hyperreflexia to descending pathways, not to the muscle."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/17.jpg",
      "lec": "The myotatic reflexes",
      "n": 17
     }
    ],
    "answer": 0
   },
   {
    "q": "What do his reduced leg reflexes indicate, by the same logic?",
    "options": [
     "Disease of one or more components of the two-neuron reflex arc, such as the afferent fibres carrying spindle signals",
     "A lesion of the descending pathways, which universally abolishes reflexes",
     "A normal finding, because a reflex rated 1+ on the 0 to 4+ scale is the expected response",
     "Overactive gamma motor neurons that make his leg spindles too sensitive"
    ],
    "why": "Hyporeflexia usually indicates disease of a component of the reflex arc itself. The myotatic arc has two neuron populations, the T-shaped afferent from the spindle and the motor neuron, linked by one central synapse. His legs show both reduced reflexes and lost position sense, which fits a problem with the afferent side. The exact site of his lesion is beyond the course.",
    "notes": [
     "",
     "Descending lesions give brisk reflexes, which is what his arms show. The word universally spoils it.",
     "On the scale, 2+ is normal and 1+ is a visible but diminished contraction.",
     "Overactive gamma drive would make the spindles more responsive and the reflexes livelier, not weaker."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/17.jpg",
      "lec": "The myotatic reflexes",
      "n": 17
     },
     {
      "src": "files/slides/physio-myotatic/21.jpg",
      "lec": "The myotatic reflexes",
      "n": 21
     },
     {
      "src": "files/slides/physio-myotatic/47.jpg",
      "lec": "The myotatic reflexes",
      "n": 47
     }
    ],
    "answer": 0
   },
   {
    "q": "His leg reflexes appear only with reinforcement. Which mechanism from the lecture best explains how descending activity can make a reflex easier to obtain?",
    "options": [
     "Gamma motor neurons contract the ends of the intrafusal fibres, keeping the spindle taut and sensitive, so a tap produces more Ia firing",
     "The Golgi tendon organs are stretched and excite the alpha motor neuron through one direct synapse",
     "Reinforcement adds a second synapse to the arc, which always doubles the response",
     "Descending activity opens the voltage-gated channels in the tendon so that the tap is felt more strongly"
    ],
    "why": "Gamma efferents from small ventral horn motor neurons contract the poles of the intrafusal fibres. Their role, as the lecture states, is to maintain spindle sensitivity, and the brain can raise or lower that sensitivity through them. A more sensitive spindle fires more Ia impulses for the same tap. How reinforcement manoeuvres are performed is beyond the course.",
    "notes": [
     "",
     "Golgi tendon organs sense tension and act through an inhibitory interneuron on the same muscle.",
     "The myotatic reflex stays monosynaptic. The word always spoils it.",
     "The tendon has no role in transmission. The receptor that responds to the tap is the spindle in the muscle belly."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/49.jpg",
      "lec": "The myotatic reflexes",
      "n": 49
     },
     {
      "src": "files/slides/physio-myotatic/51.jpg",
      "lec": "The myotatic reflexes",
      "n": 51
     }
    ],
    "answer": 0
   },
   {
    "q": "He has lost proprioception below the ankles. Which receptor signal about muscle length and limb movement normally reaches the brain from these muscles?",
    "options": [
     "Muscle spindle signals carried by group Ia and II afferents, which report muscle length and the speed of stretch",
     "Golgi tendon organ signals, which are the only source of information on limb position",
     "Gamma motor neuron signals, which travel from the spindle up to the brain",
     "Signals from the extrafusal fibres, which report their own length directly to the cortex"
    ],
    "why": "The neuromuscular spindle is the proprioceptor that reports changes in muscle length. Primary Ia endings carry dynamic and static information, length and speed of stretch, while group II endings carry static length only. Proprioception, the perception of the body in terms of movement and position, depends on such receptors.",
    "notes": [
     "",
     "Golgi tendon organs report tension, and the spindle reports length. The word only spoils it.",
     "Gamma fibres are efferent motor fibres to the spindle, not sensory fibres.",
     "Extrafusal fibres are the contractile fibres of the muscle. They have no sensory endings of their own."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/28.jpg",
      "lec": "The myotatic reflexes",
      "n": 28
     },
     {
      "src": "files/slides/physio-myotatic/29.jpg",
      "lec": "The myotatic reflexes",
      "n": 29
     },
     {
      "src": "files/slides/physio-myotatic/42.jpg",
      "lec": "The myotatic reflexes",
      "n": 42
     }
    ],
    "answer": 0
   },
   {
    "q": "How many synapses does his ankle jerk arc contain, and where is the cell body of its afferent neuron?",
    "options": [
     "Two synapses, one between the afferent and motor neuron in the spinal cord and one at the neuromuscular junction, with a T-shaped afferent cell body in the dorsal root ganglion",
     "One synapse in total, with the afferent cell body lying in the ventral horn",
     "Three synapses, because an excitatory interneuron is always placed between the afferent and the motor neuron",
     "Two synapses, both inside the spinal cord, with the afferent cell body in the muscle spindle"
    ],
    "why": "The lecture counts two synapses in the myotatic arc: the neuro-neuronal synapse in the cord and the neuromuscular junction. It is called monosynaptic because only one synapse lies inside the CNS. The afferent is a T-shaped neuron with its body in the spinal ganglion of the dorsal root, and motor neuron bodies lie in the ventral horn.",
    "notes": [
     "",
     "The ventral horn holds the efferent motor neuron bodies.",
     "The stretch reflex to the same muscle has no interneuron. Interneurons appear in the reciprocal inhibition of the antagonist.",
     "The second synapse is the neuromuscular junction, outside the cord, and the cell body is in the dorsal root ganglion."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/47.jpg",
      "lec": "The myotatic reflexes",
      "n": 47
     },
     {
      "src": "files/slides/physio-myotatic/53.jpg",
      "lec": "The myotatic reflexes",
      "n": 53
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-mh",
  "subject": "physio",
  "lecs": [
   "physio-muscle-1"
  ],
  "title": "Rigid and burning on the operating table",
  "stem": "An 8-year-old boy is given general anaesthesia for closed reduction and pinning of a fractured left humerus. His pre-anaesthetic assessment is normal and there is no family history of problems with anaesthesia. Anaesthesia is maintained with isoflurane. After about 15 minutes his end-tidal CO2 rises from 60 to 100 mmHg, his temperature rises rapidly from 37°C to 43°C, his heart rate climbs and both his arms and legs become rigid. His first blood gas shows pH 6.89, PCO2 109.3 mmHg, lactate 8.5 mmol/l and potassium 5.45 mmol/l. His CK is 1355 U/l, peaking at about 8050 U/l the following day.",
  "source": {
   "t": "Malignant hyperthermia in a paediatric patient; managed successfully without dantrolene: a case report",
   "j": "Ranjit S et al. Annals of Medicine and Surgery, 2024",
   "pub": "the Annals of Medicine and Surgery, 2024",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11230752/"
  },
  "dx": "Malignant hyperthermia triggered by isoflurane, managed with cooling and supportive care because dantrolene was unavailable. Its usual genetic basis in the ryanodine receptor gene RYR1 is beyond the course.",
  "qs": [
   {
    "q": "In this disorder, the anaesthetic makes the Ca2+ release channels of the sarcoplasmic reticulum stay open. Which channels are these?",
    "options": [
     "Ryanodine receptors of the terminal cisternae, which are normally gated by the dihydropyridine receptors of the T tubules",
     "Dihydropyridine receptors, which store Ca2+ inside the T tubules",
     "The sarcoplasmic Ca2+ ATPase, which normally pumps Ca2+ out of the sarcoplasmic reticulum",
     "The voltage-gated Na+ channels of the sarcolemma"
    ],
    "why": "In the sarcomere parts list, the ryanodine receptors are the Ca2+ channels of the sarcoplasmic reticulum, gated by the dihydropyridine receptors, the voltage sensors of the T tubule. The terminal cisternae of each triad concentrate Ca2+ and release it into the sarcomeres to start contraction. A channel that will not close floods the sarcoplasm with Ca2+.",
    "notes": [
     "",
     "The DHP receptor is a voltage-gated channel and sensor in the T tubule membrane. Ca2+ is stored in the sarcoplasmic reticulum.",
     "The Ca2+ ATPase removes Ca2+ from the sarcoplasm back into the reticulum. It is the relaxing pump.",
     "Na+ channels propagate the action potential. They are not the source of Ca2+."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/27.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 27
     },
     {
      "src": "files/slides/physio-muscle-1/19.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 19
     }
    ],
    "answer": 0
   },
   {
    "q": "How does a sustained rise in sarcoplasmic Ca2+ make his limbs rigid?",
    "options": [
     "Ca2+ stays bound to troponin, tropomyosin stays off the active sites of actin, and myosin heads keep forming cross-bridges",
     "Ca2+ binds tropomyosin and makes it detach completely from the thin filament",
     "Ca2+ binds directly to the myosin heads and gives them the force to pull",
     "Ca2+ makes the thick and thin filaments shorten, which locks the sarcomere"
    ],
    "why": "In the cross-bridge sequence, Ca2+ binding to troponin moves tropomyosin and exposes the active sites, then myosin heads bind, pivot, detach and re-cock. As long as Ca2+ stays high, the active sites stay exposed and cycling never stops, so the fibres cannot relax.",
    "notes": [
     "",
     "Ca2+ binds troponin, which then shifts tropomyosin. Tropomyosin does not come off the filament.",
     "Myosin heads are powered by ATP hydrolysis. Ca2+ acts through troponin on the thin filament.",
     "Actin and myosin do not change length. The filaments slide past each other."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/42.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 42
     },
     {
      "src": "files/slides/physio-muscle-1/49.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 49
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does this runaway contraction produce so much heat and CO2?",
    "options": [
     "Every cross-bridge cycle uses ATP to detach and re-cock the myosin head, and pumping the extra Ca2+ back costs ATP too, so ATP turnover and metabolism soar",
     "The muscle produces force by lengthening, which releases heat without using ATP",
     "Contracting muscle stops using ATP, so the energy is released as heat instead",
     "CO2 comes only from his breathing circuit, and the muscle contributes nothing"
    ],
    "why": "ATP binding detaches myosin from actin, and its hydrolysis re-cocks the head for the next stroke. The sarcoplasmic Ca2+ ATPase also spends ATP to pump Ca2+ back. Constant cycling and pumping make muscle metabolism race, which produces heat and CO2. Muscle being a major source of body heat is on the functions slide.",
    "notes": [
     "",
     "Muscle only produces force by shortening. It does not push or produce force by lengthening.",
     "Each detachment and recocking needs a new ATP, so ATP use rises, not falls.",
     "His PCO2 reached 109.3 mmHg while his temperature climbed to 43°C, which points to production in his own muscles."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/45.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 45
     },
     {
      "src": "files/slides/physio-muscle-1/46.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 46
     },
     {
      "src": "files/slides/physio-muscle-1/27.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 27
     },
     {
      "src": "files/slides/physio-muscle-1/05.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 5
     }
    ],
    "answer": 0
   },
   {
    "q": "What must happen inside his muscle fibres for them to relax?",
    "options": [
     "Cytosolic Ca2+ must fall as the sarcoplasmic Ca2+ ATPase pumps it back into the reticulum, so tropomyosin covers the myosin-binding sites again",
     "Ca2+ must stay bound to troponin to stop further cross-bridges from forming",
     "Myosin ATPase activity must rise to hold the cross-bridges attached",
     "Actin and myosin must shorten to restore the resting length of the sarcomere"
    ],
    "why": "Relaxation needs the Ca2+ signal to end. The sarcoplasmic Ca2+ ATPase removes Ca2+ from the sarcoplasm and the cisternae concentrate it again. Troponin then loses its Ca2+ and tropomyosin returns over the active sites.",
    "notes": [
     "",
     "Ca2+ bound to troponin is the signal for contraction, not relaxation.",
     "Attached cross-bridges are contraction. Relaxation means detachment without new attachment.",
     "The filaments never change length. During relaxation the sarcomeres lengthen as the filaments slide apart."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/27.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 27
     },
     {
      "src": "files/slides/physio-muscle-1/19.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 19
     },
     {
      "src": "files/slides/physio-muscle-1/32.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 32
     }
    ],
    "answer": 0
   },
   {
    "q": "If you could look at a sarcomere in his rigid muscle, which change would you see compared with rest?",
    "options": [
     "The I band and H zone would narrow while the A band keeps its width",
     "The A band would shorten while the I band stays the same",
     "The thick myosin filaments would shorten and pull the Z discs together",
     "Both thick and thin filaments would shorten as the sarcomere contracts"
    ],
    "why": "In the sliding filament model, actin slides over myosin and the sarcomere shortens from Z disc to Z disc, while actin and myosin do not change length. The A band matches the length of the thick filaments, so it stays the same. The I band and H zone, which are zones without overlap, get narrower.",
    "notes": [
     "",
     "The A band is the length of the thick filament, which does not change.",
     "Myosin does not shorten. The thin filaments slide toward the M line.",
     "The slide states that actin and myosin do not change length."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-1/32.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 32
     },
     {
      "src": "files/slides/physio-muscle-1/36.jpg",
      "lec": "Muscle physiology, part I: skeletal muscle structure",
      "n": 36
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-takotsubo",
  "subject": "physio",
  "lecs": [
   "physio-stress",
   "physio-intro-neuro"
  ],
  "title": "Chest pain at the scene",
  "stem": "A 60-year-old woman with a history of anxiety and stomach ulcers watches her husband fall flat on his face. Emergency services advise CPR by phone, but she cannot turn him over because of his morbid obesity, and he is pronounced dead at the scene. She develops sudden 10/10 chest pain radiating to her back, with tearfulness and worsening anxiety. Her ECG shows sinus rhythm at 75/min with inverted T waves in V4 and V5, and her high-sensitivity troponin rises from 584 to 4192 before falling to 1650. Echocardiography shows an ejection fraction of 40 to 45% with basal hyperkinesis and apical akinesis, and coronary angiography shows stenoses of about 30% in the left anterior descending, 50 to 60% in the left circumflex and about 40% in the right coronary artery.",
  "source": {
   "t": "A Broken Heart After Witnessing a Dying Heart: A Case of Takotsubo Cardiomyopathy",
   "j": "To M et al. Cureus, 2022",
   "pub": "Cureus, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9529233/"
  },
  "dx": "Takotsubo, or stress-induced, cardiomyopathy. How a surge of catecholamines stuns the apex of the heart is beyond the course.",
  "qs": [
   {
    "q": "Which sequence best describes how her body responds to this acute stressor?",
    "options": [
     "A rapid first phase through the sympathetic nervous system and adrenal medulla, followed by a slower and more protracted hormonal phase through the hypothalamic pituitary adrenal axis",
     "A rapid hormonal phase through cortisol, followed hours later by sympathetic activation",
     "Only the hypothalamic pituitary adrenal axis, because psychological stressors exclusively engage hormones",
     "A first phase of parasympathetic activation that slows and protects the heart"
    ],
    "why": "The lecture describes two phases. The sympathetic and sympathetic adrenomedullary systems give a rapid adaptation, then the HPA axis, considered sluggish by comparison, gives an amplified and protracted secretory response. Psychological stressors activate both, together with limbic structures such as the amygdala and hippocampus, while parasympathetic activity is typically diminished in acute stress.",
    "notes": [
     "",
     "The order is reversed. The hormonal HPA phase is the slow one.",
     "Psychological stressors activate the SN, SAM and HPA systems together. The word exclusively spoils it.",
     "In acute stress the parasympathetic system is typically diminished."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/10.jpg",
      "lec": "Physiology of stress",
      "n": 10
     },
     {
      "src": "files/slides/physio-stress/11.jpg",
      "lec": "Physiology of stress",
      "n": 11
     },
     {
      "src": "files/slides/physio-stress/13.jpg",
      "lec": "Physiology of stress",
      "n": 13
     }
    ],
    "answer": 0
   },
   {
    "q": "How does her sympathetic system make the adrenal medulla release epinephrine?",
    "options": [
     "Preganglionic sympathetic neurons synapse directly on the adrenal gland and release acetylcholine onto nicotinic receptors, and the gland releases epinephrine and norepinephrine in about a 4 to 1 ratio",
     "Postganglionic neurons from the paravertebral ganglia release norepinephrine onto the adrenal medulla",
     "ACTH from the anterior pituitary is the main signal for epinephrine release from the medulla",
     "The adrenal medulla releases mainly cortisol and aldosterone into the blood"
    ],
    "why": "The adrenal gland is an exception in the sympathetic system: preganglionic neurons skip the paravertebral ganglion, synapse directly on the gland, release acetylcholine and activate nicotinic receptors. The medulla then releases epinephrine and norepinephrine, 4 to 1, into the circulation. This combines the autonomic slides of the introduction lecture with the stress lecture.",
    "notes": [
     "",
     "There is no postganglionic neuron in this pathway. The medulla takes its place.",
     "ACTH drives cortisol from the adrenal cortex, not catecholamines from the medulla.",
     "Cortisol and aldosterone come from the adrenal cortex. The medulla makes catecholamines."
    ],
    "slides": [
     {
      "src": "files/slides/physio-intro-neuro/40.jpg",
      "lec": "Introduction to neurophysiology",
      "n": 40
     },
     {
      "src": "files/slides/physio-stress/15.jpg",
      "lec": "Physiology of stress",
      "n": 15
     },
     {
      "src": "files/slides/physio-stress/17.jpg",
      "lec": "Physiology of stress",
      "n": 17
     }
    ],
    "answer": 0
   },
   {
    "q": "Which of the following is decreased during her acute stress response?",
    "options": [
     "Blood flow to the gastrointestinal tract and kidneys",
     "Cardiac output",
     "Epinephrine release from the adrenal medulla",
     "Glucose release from the liver"
    ],
    "why": "Fight-or-flight redistributes blood toward the active skeletal muscles and the heart and away from the GI tract, kidneys and other relatively inactive organs. Heart rate, contractility, cardiac output, epinephrine release and blood glucose all rise. This mirrors the quiz at the end of the stress lecture.",
    "notes": [
     "",
     "Cardiac output rises with heart rate and strength of contraction.",
     "Epinephrine release from the adrenal medulla is one of the major responses.",
     "Blood glucose and liver glycolysis increase."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/15.jpg",
      "lec": "Physiology of stress",
      "n": 15
     },
     {
      "src": "files/slides/physio-stress/16.jpg",
      "lec": "Physiology of stress",
      "n": 16
     },
     {
      "src": "files/slides/physio-stress/36.jpg",
      "lec": "Physiology of stress",
      "n": 36
     }
    ],
    "answer": 0
   },
   {
    "q": "What normally ends the hormonal part of her stress response?",
    "options": [
     "Cortisol feeds back to inhibit CRH and ACTH release, and acts on the hippocampus, which turns off the HPA response",
     "ACTH inhibits the adrenal cortex directly once cortisol is high",
     "Aldosterone from the zona glomerulosa is the main stress hormone and switches itself off",
     "Nothing ends it while she remembers the event, because cortisol never acts on the brain"
    ],
    "why": "In the HPA axis, the hypothalamus releases CRH, the anterior pituitary releases ACTH and the adrenal cortex releases cortisol. Circulating cortisol is the major inhibitor of CRH and ACTH secretion, and its feedback on the hippocampus, through the circuit to the paraventricular nucleus, is critical to terminate the stress response.",
    "notes": [
     "",
     "ACTH stimulates the adrenal cortex. The brake is cortisol acting upstream.",
     "Cortisol from the zona fasciculata is the HPA stress hormone.",
     "The lecture describes cortisol feedback on the hippocampus and on CRH and ACTH release."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/18.jpg",
      "lec": "Physiology of stress",
      "n": 18
     },
     {
      "src": "files/slides/physio-stress/23.jpg",
      "lec": "Physiology of stress",
      "n": 23
     }
    ],
    "answer": 0
   },
   {
    "q": "She has a history of stomach ulcers. Which statement about stress and the stomach is taught in the lecture?",
    "options": [
     "Selye found bleeding ulcers of the stomach and duodenum in his alarm reaction, and chronic stress can cause hypersecretion of gastric acid and pepsin leading to peptic ulcer disease",
     "Cortisol is anti-inflammatory, so stress never contributes to ulcers",
     "Acute stress increases blood flow to the stomach, which is how stress ulcers form",
     "Chronic stress affects only the cardiovascular system and spares the gut"
    ],
    "why": "Selye's triad of the general alarm reaction included enlarged adrenal cortex, involution of the thymus and lymphatic tissue and deep bleeding ulcers in the stomach and duodenum. Among the effects of chronic stress, the lecture lists hypersecretion of gastric acid and pepsin causing peptic ulcer disease. Whether stress caused her own ulcers is not stated in the report.",
    "notes": [
     "",
     "The lecture lists peptic ulcer as an effect of chronic stress. The word never spoils it.",
     "Acute stress lowers blood flow to the GI tract.",
     "The lecture lists gastrointestinal, immune, respiratory, reproductive and skin effects as well."
    ],
    "slides": [
     {
      "src": "files/slides/physio-stress/05.jpg",
      "lec": "Physiology of stress",
      "n": 5
     },
     {
      "src": "files/slides/physio-stress/27.jpg",
      "lec": "Physiology of stress",
      "n": 27
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-adie",
  "subject": "physio",
  "lecs": [
   "physio-vision"
  ],
  "title": "One big pupil in the mirror",
  "stem": "A 31-year-old woman with no relevant illness, medication or trauma notices in the mirror that her left pupil is larger than her right. Her vision is not lost, but she has difficulty reading. Her left pupil is dilated and irregular and does not react to light, either directly or when light is shone in the other eye. Both pupils constrict when she looks at a near object. Both Achilles reflexes are absent, and her visual fields, macula and cranial CT and MRI are normal.",
  "source": {
   "t": "A Rare Case in the Emergency Department: Holmes-Adie Syndrome",
   "j": "Colak S et al. Turkish Journal of Emergency Medicine, 2015",
   "pub": "the Turkish Journal of Emergency Medicine, 2015",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4909970/"
  },
  "dx": "Holmes-Adie syndrome: a tonic left pupil with absent Achilles reflexes. Dilute 0.5% pilocarpine removed the anisocoria within about 30 minutes. The pilocarpine test and the cause of the syndrome are beyond the course.",
  "qs": [
   {
    "q": "Why is her left pupil dilated?",
    "options": [
     "Loss of parasympathetic drive to the pupil constrictor leaves the sympathetic dilator pathway unopposed",
     "Sympathetic overactivity through the cervical ganglion is the only way a pupil can dilate",
     "Damage to her left optic nerve stops light from reaching the brain",
     "Her left lens has lost elasticity, which pulls the iris open"
    ],
    "why": "Pupil size is a balance between the two divisions. Parasympathetic fibres of the oculomotor nerve, via the ciliary ganglion, drive the constrictor, and sympathetic fibres, via the cervical ganglion, drive the dilator. When the parasympathetic supply fails, nothing opposes the dilator and the pupil stays large.",
    "notes": [
     "",
     "Loss of the constrictor is enough to give a large pupil. The word only spoils it.",
     "An optic nerve lesion would still allow the left pupil to constrict when light is shone into the right eye.",
     "Loss of lens elasticity is presbyopia. It affects accommodation, not pupil size."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/13.jpg",
      "lec": "Physiology of vision",
      "n": 13
     },
     {
      "src": "files/slides/physio-vision/14.jpg",
      "lec": "Physiology of vision",
      "n": 14
     }
    ],
    "answer": 0
   },
   {
    "q": "Her left pupil also fails to constrict when light is shone into her other eye. What does this tell you?",
    "options": [
     "The problem lies on the output side to the left pupil, because light entering either eye normally reaches both sides of the brainstem through the decussating optic pathways",
     "The problem lies in her right retina, since the consensual response depends only on the lit eye",
     "The problem lies in the visual cortex, since the light reflex needs conscious perception",
     "Nothing, because the consensual response is not a normal reflex"
    ],
    "why": "The lecture explains the direct and consensual, or indirect, light responses by the decussation of the optic pathways, and states that a light reflex present in one eye only points to a problem with the third cranial nerve. Her left pupil ignores light from both eyes, so the input side is not the issue: the motor pathway to that pupil is.",
    "notes": [
     "",
     "The stem says nothing to suggest her right eye fails to see light, and that would not explain a left pupil that ignores both eyes.",
     "The reflex is relayed in the pretectal area and brainstem, not the cortex.",
     "The consensual response is a normal part of the light reflex."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/15.jpg",
      "lec": "Physiology of vision",
      "n": 15
     },
     {
      "src": "files/slides/physio-vision/14.jpg",
      "lec": "Physiology of vision",
      "n": 14
     }
    ],
    "answer": 0
   },
   {
    "q": "Which pathway does the pupillary light reflex normally follow?",
    "options": [
     "Retina, optic nerve, pretectal area, Edinger-Westphal nucleus, oculomotor nerve, ciliary ganglion, pupil constrictor",
     "Retina, optic nerve, visual cortex, frontal eye field, facial nerve, pupil constrictor",
     "Cornea, trigeminal nerve, facial nucleus, facial nerve, pupil constrictor",
     "Retina, optic nerve, cervical sympathetic ganglion, pupil constrictor"
    ],
    "why": "Light signals travel in the optic nerve and, on the way to the visual cortex, also end in the pretectal area. There they connect with the parasympathetic Edinger-Westphal nucleus of the third cranial nerve, whose fibres reach the constrictor through the ciliary ganglion.",
    "notes": [
     "",
     "The reflex does not need the cortex or the facial nerve.",
     "That is the corneal reflex, which closes the eye.",
     "The cervical sympathetic ganglion drives the dilator, not the constrictor."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/14.jpg",
      "lec": "Physiology of vision",
      "n": 14
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does she have difficulty reading?",
    "options": [
     "Near vision needs parasympathetic contraction of the ciliary muscle, which relaxes the zonular fibres so the lens becomes thicker and its refractive power rises",
     "Contraction of the ciliary muscle tightens the zonular fibres and flattens the lens for near vision",
     "Reading needs a dilated pupil, because a large pupil always improves acuity",
     "She has presbyopia, because her lens proteins have denatured with age"
    ],
    "why": "Accommodation is the capacity of the lens to change its refractive power. When the ciliary muscles contract, the zonular fibres relax and the lens becomes thicker and more spherical, with higher refractive power for near vision. This is a parasympathetic event, so impaired parasympathetic supply makes near focus difficult.",
    "notes": [
     "",
     "The relation is reversed. Ciliary relaxation tightens the zonules and flattens the lens for distance.",
     "A constricted pupil gives better depth of focus and higher acuity. The word always spoils it.",
     "Presbyopia is a loss of lens elasticity with aging. She is 31 and her problem is one-sided."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/23.jpg",
      "lec": "Physiology of vision",
      "n": 23
     },
     {
      "src": "files/slides/physio-vision/12.jpg",
      "lec": "Physiology of vision",
      "n": 12
     },
     {
      "src": "files/slides/physio-vision/25.jpg",
      "lec": "Physiology of vision",
      "n": 25
     }
    ],
    "answer": 0
   },
   {
    "q": "Her pupils still constrict at near although the left one ignores light. Which events together make up the near response taught in the course?",
    "options": [
     "Accommodation of the lens, pupil constriction and convergence of the eyeballs",
     "Flattening of the lens, pupil dilation and divergence of the eyeballs",
     "Accommodation of the lens, pupil dilation and convergence of the eyeballs",
     "Eye closure, tearing and pupil constriction"
    ],
    "why": "The lecture lists three components of near vision: thickening of the lens through ciliary muscle contraction, pupil constriction and convergence of the eyeballs. The first two are parasympathetic. Why near constriction can survive when the light reflex is lost is beyond the course.",
    "notes": [
     "",
     "These are the changes for distant vision.",
     "The pupil constricts for near vision, which improves depth of focus.",
     "Eye closure and tearing make up the corneal reflex."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/24.jpg",
      "lec": "Physiology of vision",
      "n": 24
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-ear-zoster",
  "subject": "physio",
  "lecs": [
   "physio-hearing",
   "physio-vision"
  ],
  "title": "A sore ear, then a weak face",
  "stem": "A 25-year-old man with type 1 diabetes treated with insulin has had weakness of the right side of his face for two days. It was preceded by pain in the right ear, reduced hearing and a discharge from that ear. His right auricle is swollen and inflamed, with vesicles in the concha. Otoscopy shows an inflamed ear canal and a congested eardrum, and he has no vestibular syndrome. Eye examination shows no keratitis. Pure-tone audiometry shows a right conductive hearing loss with an absent stapedial reflex.",
  "source": {
   "t": "Zona otitique, aspects cliniques et thérapeutiques: à propos d'un cas",
   "j": "Rouihi A et al. Pan African Medical Journal, 2022 (in French)",
   "pub": "the Pan African Medical Journal, 2022",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9074047/"
  },
  "dx": "Herpes zoster oticus, or Ramsay Hunt syndrome, with a right peripheral facial palsy. He received intravenous acyclovir, corticosteroids and eye and ear care, and at 9 months his face had fully recovered and his hearing had clearly improved. The virus and the path of the facial nerve are beyond the course.",
  "qs": [
   {
    "q": "His hearing loss is conductive, with an inflamed ear canal and a congested eardrum. Why can trouble before the cochlea reduce hearing even when the cochlea itself works?",
    "options": [
     "Sound must pass from air into cochlear fluid, where most of it would reflect, and only the eardrum and ossicles working together raise the pressure about 20 times so that little energy is lost",
     "The middle ear is where sound is converted into nerve impulses, so a sick middle ear silences the auditory nerve",
     "The ear canal is the only part of the ear that amplifies sound, so an inflamed canal removes all the gain",
     "The cochlea is filled with air, so any fluid in the middle ear blocks the path of sound"
    ],
    "why": "The lecture states the problem: sound must pass from air into cochlear fluid and most of it would reflect. The ossicular lever and the area ratio of the large eardrum to the small oval window raise the pressure about 20 times, which is impedance matching. When the eardrum and middle ear cannot do this job, less sound energy reaches a cochlea that is still able to transduce it.",
    "notes": [
     "",
     "Transduction happens in the hair cells of the cochlea, not in the middle ear.",
     "The canal resonates and boosts 1 to 4 kHz, but the main gain of about 20 times comes from the middle ear. The word only spoils it.",
     "The cochlea is a fluid-filled spiral of perilymph and endolymph."
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/05.jpg",
      "lec": "Physiology of hearing",
      "n": 5
     },
     {
      "src": "files/slides/physio-hearing/06.jpg",
      "lec": "Physiology of hearing",
      "n": 6
     }
    ],
    "answer": 0
   },
   {
    "q": "His stapedial reflex is absent. What does this reflex normally do?",
    "options": [
     "When a sound is loud, the stapedius and tensor tympani stiffen the ossicular chain so that the sound is damped",
     "When a sound is quiet, the stapedius pulls the eardrum tight so that the sound is amplified about 20 times",
     "It opens the K+ channels of the hair cells so that loud sound is transduced faster",
     "It shifts the peak of the traveling wave toward the apex so that loud sounds are heard as low tones"
    ],
    "why": "The lecture calls it the attenuation reflex: with loud sound, the tensor tympani and the stapedius stiffen the ossicular chain and the sound is damped. An absent reflex means this protective damping is lost on his right side. That the stapedius is supplied by the facial nerve, which is why it fails together with his face, is beyond the course.",
    "notes": [
     "",
     "The reflex damps loud sound. The gain of about 20 times comes from the lever and the area ratio, not from the reflex.",
     "The K+ channels of the hair cells open when the stereocilia bend, not through a middle ear reflex.",
     "The place of the peak depends on frequency, not on a middle ear reflex."
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/07.jpg",
      "lec": "Physiology of hearing",
      "n": 7
     }
    ],
    "answer": 0
   },
   {
    "q": "Suppose the infection had damaged the hair cells of his cochlea instead. Which sequence would then fail?",
    "options": [
     "Stereocilia bend, K+ from the endolymph flows in and depolarizes the cell, voltage-gated Ca2+ channels open and glutamate is released onto the auditory nerve",
     "Stereocilia bend, Na+ from the perilymph flows in and acetylcholine is released onto the auditory nerve",
     "Stereocilia bend, K+ leaves the cell and hyperpolarizes it, and this triggers glutamate release",
     "Hair cells fire action potentials that run straight to the auditory cortex without any relay"
    ],
    "why": "In transduction, bending of the stereocilia opens K+ channels. The endolymph is rich in K+, so K+ flows in and depolarizes the hair cell. Voltage-gated Ca2+ channels open and glutamate is released onto the auditory nerve. Such a loss would lie in the cochlea itself, unlike his conductive loss.",
    "notes": [
     "",
     "The hair cell sits in K+-rich endolymph and releases glutamate, not acetylcholine.",
     "K+ enters and depolarizes the cell. Depolarization opens the Ca2+ channels that trigger release.",
     "The signal passes through the spiral ganglion and the cochlear nuclei of the brainstem before reaching the cortex."
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/11.jpg",
      "lec": "Physiology of hearing",
      "n": 11
     },
     {
      "src": "files/slides/physio-hearing/08.jpg",
      "lec": "Physiology of hearing",
      "n": 8
     },
     {
      "src": "files/slides/physio-hearing/13.jpg",
      "lec": "Physiology of hearing",
      "n": 13
     }
    ],
    "answer": 0
   },
   {
    "q": "Audiometry tests hearing with pure tones of different frequencies. How does a normal cochlea tell a high tone from a low one?",
    "options": [
     "By where the traveling wave peaks on the basilar membrane, near the stiff base for high tones and near the floppy apex for low tones",
     "By where the traveling wave peaks, near the apex for high tones and near the base for low tones",
     "Only by how fast the auditory nerve fires, since the whole basilar membrane vibrates equally",
     "In the middle ear, where each ossicle carries a different range of frequencies"
    ],
    "why": "Sound makes a traveling wave that peaks at one place and then fades. The stiff base responds to high frequencies and the floppy apex to low frequencies, and the place of the peak encodes the pitch. This tonotopy is preserved at every relay up to the auditory cortex.",
    "notes": [
     "",
     "The map is the other way round. The base is stiff and codes high frequencies.",
     "The lecture codes pitch by place. The word only spoils it.",
     "The ossicles act together as one lever. Frequency is sorted by the basilar membrane."
    ],
    "slides": [
     {
      "src": "files/slides/physio-hearing/12.jpg",
      "lec": "Physiology of hearing",
      "n": 12
     },
     {
      "src": "files/slides/physio-hearing/13.jpg",
      "lec": "Physiology of hearing",
      "n": 13
     }
    ],
    "answer": 0
   },
   {
    "q": "He was given eye care to prevent exposure keratitis. Using the corneal reflex, why is his right eye at risk?",
    "options": [
     "The facial nerve carries both outputs of the corneal reflex, closing the eye and increasing the tears that wash it, so a palsy of this nerve leaves the cornea exposed and dry",
     "The trigeminal nerve closes the eyelid, and the virus has paralysed it",
     "The cornea loses its nerve endings whenever the face is weak, so it no longer senses touch",
     "The cornea supplies only one third of the refractive power of the eye, so it dries easily"
    ],
    "why": "In the corneal reflex, touch on the cornea is sensed by the trigeminal nerve, which connects with the motor nucleus of the facial nerve. The facial nerve closes the eye, and the second component, lacrimation, is also controlled by the seventh cranial nerve. With a facial palsy both protective outputs are weak, so the cornea must be protected.",
    "notes": [
     "",
     "The trigeminal nerve is the sensory limb. Closing the eye is done by the facial nerve.",
     "His problem is on the motor side. Nothing in the report suggests the cornea lost its sensation.",
     "The cornea holds about two thirds of the refractive power, and this has nothing to do with drying."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vision/09.jpg",
      "lec": "Physiology of vision",
      "n": 9
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-hay",
  "subject": "physio",
  "lecs": [
   "physio-taste-smell"
  ],
  "title": "The smell of hay, nine years later",
  "stem": "A 54-year-old man was in a severe car accident at the age of 38, with multiple central facial fractures. His right eye was removed and replaced with a prosthesis, and he spent over two weeks in intensive care. Afterwards he could not smell smoke or gas, and he could not taste food or drink. About nine years after the accident, during a walk, he smelled hay. His sense of smell then improved gradually over three years and has since stayed stable, without any specific smell therapy. CT shows open olfactory clefts, and 16 years after the accident he scores 28.5 points on the Sniffin' Sticks test, within the lower normal range.",
  "source": {
   "t": "Recovery of olfactory function after nine years of post-traumatic anosmia: a case report",
   "j": "Mueller CA, Hummel T. Journal of Medical Case Reports, 2009",
   "pub": "the Journal of Medical Case Reports, 2009",
   "u": "https://jmedicalcasereports.biomedcentral.com/articles/10.4076/1752-1947-3-9283"
  },
  "dx": "Post-traumatic anosmia with recovery of smell starting about nine years after the injury. The cause of such late recovery is not known, and the Sniffin' Sticks test is beyond the course.",
  "qs": [
   {
    "q": "How can a head injury like his abolish the sense of smell?",
    "options": [
     "By tearing the olfactory nerve fibres where they cross the cribriform plate, by injuring the nasal passages, or by bruising olfactory regions of the brain",
     "By damaging the taste buds of the soft palate, which detect odours",
     "By cutting the facial nerve, which carries all smell signals to the brain",
     "By always destroying the olfactory bulb permanently"
    ],
    "why": "The lecture shows three mechanisms of olfactory loss after head injury: injury or tearing of the olfactory nerve fibres at the cribriform plate, mechanical injury to the nasal passages, and contusion or haemorrhage of olfactory brain regions. Which one occurred in him is not known.",
    "notes": [
     "",
     "Taste buds detect dissolved chemicals in the mouth, not odours.",
     "Smell travels in the olfactory nerve fibres from the receptor neurons.",
     "His smell came back, so the damage was not permanent. The word always spoils it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/23.jpg",
      "lec": "Taste and olfaction",
      "n": 23
     },
     {
      "src": "files/slides/physio-taste-smell/19.jpg",
      "lec": "Taste and olfaction",
      "n": 19
     }
    ],
    "answer": 0
   },
   {
    "q": "Why did his food lose its flavour, although no injury to his tongue is described?",
    "options": [
     "Perception of taste is strongly influenced by information from other receptors, especially odour, so flavour depends on smell",
     "The olfactory receptors are the taste receptors of the tongue",
     "Loss of smell blocks the Na+ channel of salty taste, as amiloride does",
     "Taste buds are found only in the nose, so tasting needs the nasal cavity"
    ],
    "why": "The lecture states that the perception of taste is influenced by information from other receptors, especially odour, as well as by temperature, texture and past experience. Losing smell therefore removes much of what we call flavour, even with normal taste buds. The slide also warns that ageusia is not anosmia.",
    "notes": [
     "",
     "Olfactory receptor cells are neurons in the nasal epithelium. Taste receptor cells are in taste buds.",
     "Amiloride blocks the salty taste channel. Loss of smell has nothing to do with it.",
     "Taste buds sit on the tongue, palate, pharynx, larynx, epiglottis and upper oesophagus."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/14.jpg",
      "lec": "Taste and olfaction",
      "n": 14
     },
     {
      "src": "files/slides/physio-taste-smell/15.jpg",
      "lec": "Taste and olfaction",
      "n": 15
     },
     {
      "src": "files/slides/physio-taste-smell/09.jpg",
      "lec": "Taste and olfaction",
      "n": 9
     }
    ],
    "answer": 0
   },
   {
    "q": "Which feature of the olfactory epithelium makes recovery after injury possible at all?",
    "options": [
     "Its receptor cells are neurons that can be replaced, because basal stem cells divide and develop into new receptor cells",
     "Its receptor cells are ordinary epithelial cells, unlike all other sensory receptors",
     "New receptor cells come exclusively from the taste buds of the tongue",
     "Neurogenesis in the olfactory system rises sharply with age, which guarantees recovery in older adults"
    ],
    "why": "The lecture stresses that olfactory receptor cells are neurons, and the epithelium slide shows basal cells, dividing stem cells and developing receptor cells alongside mature ones. If the basal layer is spared, new cell production is up-regulated after injury. Whether this explains his late recovery is not known and is beyond the course.",
    "notes": [
     "",
     "The lecture names the olfactory receptor cells as neurons.",
     "New receptor cells arise from the basal stem cells of the olfactory epithelium.",
     "Neurogenesis declines with age, by 90% between young and old mice. The word guarantees spoils it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/19.jpg",
      "lec": "Taste and olfaction",
      "n": 19
     },
     {
      "src": "files/slides/physio-taste-smell/17.jpg",
      "lec": "Taste and olfaction",
      "n": 17
     },
     {
      "src": "files/slides/physio-taste-smell/25.jpg",
      "lec": "Taste and olfaction",
      "n": 25
     }
    ],
    "answer": 0
   },
   {
    "q": "When the smell of hay reached his recovered receptors, which sequence of transduction followed?",
    "options": [
     "The odorant bound a G-protein coupled receptor, adenylate cyclase made cAMP, cAMP opened channels letting Na+ and Ca2+ in, and Ca2+ opened Cl- channels that added to the depolarization",
     "The odorant entered the cell through a selective Na+ channel, as in salty taste",
     "The odorant opened a proton channel, as in sour taste",
     "The odorant closed leak K+ channels directly, with no second messenger"
    ],
    "why": "The olfactory transduction slide shows an odorant binding a receptor protein that activates a G protein. Adenylate cyclase converts ATP to cAMP, cAMP opens a channel for Na+ and Ca2+, and Ca2+ opens Ca2+-gated Cl- channels, while a Na+/Ca2+ exchanger later removes the Ca2+.",
    "notes": [
     "",
     "Direct Na+ entry is the salty taste mechanism.",
     "The proton channel PKD2L1 belongs to sour taste.",
     "The slide shows a G protein and cAMP as second messenger."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/21.jpg",
      "lec": "Taste and olfaction",
      "n": 21
     },
     {
      "src": "files/slides/physio-taste-smell/12.jpg",
      "lec": "Taste and olfaction",
      "n": 12
     }
    ],
    "answer": 0
   },
   {
    "q": "Before recovery he could not smell smoke or gas at all. How is this classified?",
    "options": [
     "Anosmia, a quantitative olfactory dysfunction",
     "Parosmia, a qualitative change in the perception of odours",
     "Agnosia, the inability to detect any odour",
     "Hyposmia, the complete loss of smell"
    ],
    "why": "The lecture splits dysosmia into qualitative disorders, parosmia, phantosmia and cacosmia, and quantitative ones, normosmia, hyposmia and anosmia. Anosmia is the inability to detect odours and can be acquired, as after his injury.",
    "notes": [
     "",
     "Parosmia means a distorted smell. He smelled nothing.",
     "Agnosia is the inability to classify odours although they are detected.",
     "Hyposmia is a reduced, not absent, ability to detect odours."
    ],
    "slides": [
     {
      "src": "files/slides/physio-taste-smell/22.jpg",
      "lec": "Taste and olfaction",
      "n": 22
     }
    ],
    "answer": 0
   }
  ]
 }
]);

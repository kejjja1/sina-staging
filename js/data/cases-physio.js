/* Physiology clinical cases, each built on a published case report (source and diagnosis shown after the last question). */
SINA.cases = (SINA.cases || []).concat([
 {
  "id": "physio-case-lems",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2",
   "physio-chemical",
   "physio-muscle-workshop"
  ],
  "title": "The man who choked at dinner",
  "stem": "A man in his 70s, a heavy smoker, comes to the emergency department after choking on food. Over the past year his legs have grown steadily weaker, and in recent months he has had trouble swallowing, slurred speech and constipation. On examination he has drooping eyelids, weakness of all four limbs and weak reflexes. After he contracts his biceps, his biceps reflex comes back to normal. Repetitive stimulation of the ulnar nerve at 30 Hz makes the response of a small hand muscle grow by 225% in amplitude.",
  "source": {
   "t": "Paraneoplastic Lambert-Eaton myasthenic syndrome: a diagnostic challenge",
   "j": "Viveiros L et al. BMJ Case Reports, 2023",
   "pub": "BMJ Case Reports, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9884852/"
  },
  "dx": "Lambert-Eaton syndrome, later found together with a small cell lung cancer. The link with the cancer is beyond the course.",
  "qs": [
   {
    "q": "Which mechanism best explains why his reflex returns after he contracts the muscle?",
    "options": [
     "Repeated action potentials let Ca2+ build up in the nerve terminal, so more vesicles fuse and more acetylcholine is released",
     "Repeated contraction increases the number of nicotinic receptors exposed at the end plate",
     "Exercise inhibits acetylcholinesterase, so acetylcholine is degraded only after the contraction stops",
     "Repeated stimulation always enlarges the action potential of the motor axon, which strengthens the end plate potential"
    ],
    "why": "Ca2+ entry through the voltage-gated channels of the terminal is the signal for vesicle exocytosis. His channels are partly blocked, so one impulse lets in too little Ca2+. A burst of impulses adds Ca2+ entry on Ca2+ entry, so release recovers for a short time. The workshop names a higher action potential frequency as the physiological way to modulate the neuromuscular signal.",
    "notes": [
     "",
     "Receptor numbers do not change with a few seconds of effort, and his receptors are not the problem.",
     "Acetylcholinesterase activity is not regulated. It does not switch off with exercise.",
     "An action potential is all-or-none. Firing more often does not make each one larger."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/13.jpg",
      "lec": "Synapses and chemical communication",
      "n": 13
     },
     {
      "src": "files/slides/physio-chemical/18.jpg",
      "lec": "Synapses and chemical communication",
      "n": 18
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.jpg",
      "lec": "Muscle physiology workshop",
      "n": 36
     }
    ],
    "answer": 0
   },
   {
    "q": "Where is his primary defect?",
    "options": [
     "Presynaptic voltage-gated Ca2+ channels of the motor nerve terminal",
     "Postsynaptic nicotinic receptors of the end plate",
     "Acetylcholinesterase in the synaptic cleft",
     "Voltage-gated Na+ channels of the muscle fibre membrane"
    ],
    "why": "The lecture defines Lambert-Eaton syndrome as an autoimmune attack on the presynaptic voltage-gated Ca2+ channels, which blocks exocytosis of acetylcholine vesicles. A defect that improves with repeated firing points to release, because it is release that builds up with Ca2+.",
    "notes": [
     "",
     "That is myasthenia gravis. Firing the nerve faster would not add receptors.",
     "Less enzyme would make acetylcholine act longer, not fail.",
     "A fault in the muscle membrane would not improve after a few seconds of nerve firing."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/68.jpg",
      "lec": "Muscle physiology, part II",
      "n": 68
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.jpg",
      "lec": "Muscle physiology workshop",
      "n": 36
     }
    ],
    "answer": 0
   },
   {
    "q": "Using what happens at his end plate, why does a single nerve impulse often fail to make the muscle fibre fire?",
    "options": [
     "Fewer vesicles are released, so fewer miniature end plate potentials sum and the end plate potential is too small to bring the nearby membrane to threshold",
     "Each vesicle now holds less acetylcholine, so every miniature end plate potential falls well below 0.5 mV",
     "The end plate potential is an all-or-none event that the antibodies block completely",
     "The nicotinic receptors become permeable only to K+, so the end plate hyperpolarizes"
    ],
    "why": "One vesicle gives a miniature end plate potential of about 0.5 mV. The full end plate potential is the sum of many vesicles. His receptors and vesicles are normal, so each vesicle still gives its 0.5 mV, but fewer are released, the sum is small and the membrane next to the end plate does not reach threshold.",
    "notes": [
     "",
     "Vesicle content is not what his antibodies attack. The problem is how many vesicles are released.",
     "The end plate potential is graded. It is the muscle action potential that is all-or-none.",
     "The nicotinic receptor passes mainly Na+ and Ca2+ and depolarizes. His receptors are normal."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/10.jpg",
      "lec": "Muscle physiology, part II",
      "n": 10
     },
     {
      "src": "files/slides/physio-muscle-2/09.jpg",
      "lec": "Muscle physiology, part II",
      "n": 9
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does the same disease also give him constipation?",
    "options": [
     "Acetylcholine is also a transmitter of the autonomic nervous system, and at every chemical synapse its release depends on Ca2+ entering the terminal through voltage-gated channels",
     "The antibodies block the nicotinic receptors of the smooth muscle of his gut",
     "Autonomic nerves release only norepinephrine, and the antibodies destroy it in the cleft",
     "Gut smooth muscle contracts only when Ca2+ binds troponin, which the antibodies block"
    ],
    "why": "The lecture lists acetylcholine as a transmitter at neuromuscular synapses and in the autonomic nervous system. At every chemical synapse the action potential opens voltage-gated Ca2+ channels in the terminal, and Ca2+ triggers exocytosis of the transmitter. Antibodies against those channels can therefore weaken autonomic synapses as well as the end plate. Which autonomic synapses are involved is beyond the course.",
    "notes": [
     "",
     "His defect is presynaptic, in the Ca2+ channels of the nerve terminal, not in receptors.",
     "The lecture lists acetylcholine as a transmitter of the autonomic nervous system. The word only spoils it.",
     "Smooth muscle passes the Ca2+ signal through calmodulin to myosin light chain kinase, not through troponin."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/28.jpg",
      "lec": "Synapses and chemical communication",
      "n": 28
     },
     {
      "src": "files/slides/physio-chemical/18.jpg",
      "lec": "Synapses and chemical communication",
      "n": 18
     },
     {
      "src": "files/slides/physio-muscle-2/22.jpg",
      "lec": "Muscle physiology, part II",
      "n": 22
     }
    ],
    "answer": 0
   },
   {
    "q": "He is treated with pyridostigmine, an acetylcholinesterase inhibitor, among other drugs. Why can such a drug help although his receptors are normal?",
    "options": [
     "It keeps the smaller amount of acetylcholine in the cleft for longer, so it keeps acting on the receptors and the end plate potential grows",
     "It increases Ca2+ entry into the nerve terminal, which corrects the primary defect",
     "It works only in myasthenia gravis, so his improvement must come from something else",
     "It directly opens the voltage-gated Na+ channels of the muscle fibre"
    ],
    "why": "Acetylcholinesterase splits acetylcholine in the cleft, and a postsynaptic potential lasts only as long as the transmitter stays bound. Blocking the enzyme lets the little acetylcholine he releases act for longer. The lecture names this drug class as the classic treatment of myasthenia gravis. Its use in Lambert-Eaton syndrome is beyond the course.",
    "notes": [
     "",
     "The drug acts in the cleft. It does not touch the presynaptic Ca2+ channels.",
     "The mechanism does not depend on which disease lowered the signal, only on acetylcholine staying longer.",
     "The muscle Na+ channels are opened by the end plate potential, not by the drug."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/08.jpg",
      "lec": "Muscle physiology, part II",
      "n": 8
     },
     {
      "src": "files/slides/physio-chemical/34.jpg",
      "lec": "Synapses and chemical communication",
      "n": 34
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-mcardle",
  "subject": "physio",
  "lecs": [
   "physio-muscle-2"
  ],
  "title": "Cola-coloured urine after a goal",
  "stem": "A 23-year-old man has had muscle pain with exercise since his school years. During a 12-minute walk test he shows a second wind. Twice, after tensing his arms while cheering a goal, he developed severe muscle pain and urine the colour of cola. His creatine kinase reached 62,000 and 120,000 IU/L in these episodes, normal being below 250.",
  "source": {
   "t": "Emotionally-intense situations can result in rhabdomyolysis in McArdle disease",
   "j": "Brady S et al. BMJ Case Reports, 2014",
   "pub": "BMJ Case Reports, 2014",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4187416/"
  },
  "dx": "McArdle disease, type V glycogen storage disease, confirmed by genetic testing.",
  "qs": [
   {
    "q": "Which defect best explains his story?",
    "options": [
     "Muscle glycogen phosphorylase is missing, so his fibres cannot release glucose-1-phosphate from glycogen during exercise",
     "Muscle phosphofructokinase is missing, so glucose-6-phosphate builds up and blocks an intact phosphorylase",
     "Dystrophin is missing, so the fibres lose their integrity and slowly degenerate",
     "Autoantibodies block the presynaptic Ca2+ channels, so less acetylcholine is released"
    ],
    "why": "Both glycogen storage myopathies give cramps, fatigue, myalgia and myoglobinuria with strenuous exercise. What singles out McArdle disease in the lecture is the second wind: after a brief rest, exercise tolerance improves. He describes exactly that.",
    "notes": [
     "",
     "That is Tarui disease. Its symptoms overlap, but the lecture describes the second wind for McArdle disease.",
     "A dystrophy gives progressive weakness, not pain with effort that eases after a short rest.",
     "That is Lambert-Eaton syndrome, a junction disease without cramps or dark urine."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/64.jpg",
      "lec": "Muscle physiology, part II",
      "n": 64
     },
     {
      "src": "files/slides/physio-muscle-2/65.jpg",
      "lec": "Muscle physiology, part II",
      "n": 65
     }
    ],
    "answer": 0
   },
   {
    "q": "What explains the second wind he shows on the walk test?",
    "options": [
     "His muscle switches to blood-borne glucose and fatty acids, burned by oxidative metabolism",
     "His glycogen phosphorylase is reactivated once glucose-6-phosphate falls during the rest",
     "Creatine phosphate is rebuilt during the rest and then powers the rest of the effort",
     "Lactate from the cramping muscle is turned back into muscle glycogen"
    ],
    "why": "His fibres cannot use their own glycogen. After a short recovery, exercise tolerance improves because the muscle uses alternate substrates brought by the blood, glucose and fatty acids, through oxidative metabolism.",
    "notes": [
     "",
     "The enzyme is absent, not inhibited. Nothing can reactivate it.",
     "The lecture explains the second wind by blood-borne glucose and fatty acids, not by creatine phosphate.",
     "His problem is using glycogen, not making it, and lactate barely rises in him anyway."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/64.jpg",
      "lec": "Muscle physiology, part II",
      "n": 64
     }
    ],
    "answer": 0
   },
   {
    "q": "If his forearm muscles were made to work hard, what would happen to his blood lactate, and why?",
    "options": [
     "It would barely rise, because glycogen cannot feed glycolysis on to pyruvate and lactate",
     "It would rise more than normal, because his muscle depends on anaerobic glycolysis",
     "It would rise normally, because blood glucose replaces glycogen at once in a hard effort",
     "It would fall, because his muscle oxidizes lactate faster than normal"
    ],
    "why": "In a hard effort the muscle breaks down its glycogen by glycolysis to lactate. Without phosphorylase the glycogen stays locked, the rate of glycolysis falls and lactate does not rise. The lecture gives the missing lactate rise as a feature of McArdle disease.",
    "notes": [
     "",
     "His glycolysis is slowed, so he makes less lactate, not more.",
     "Blood-borne fuels take over only after a period of recovery, the second wind.",
     "Nothing in the lecture suggests faster lactate oxidation."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/64.jpg",
      "lec": "Muscle physiology, part II",
      "n": 64
     },
     {
      "src": "files/slides/physio-muscle-2/63.jpg",
      "lec": "Muscle physiology, part II",
      "n": 63
     }
    ],
    "answer": 0
   },
   {
    "q": "Which advice matches the lecture's treatment for his disease?",
    "options": [
     "Take sucrose before exercise and keep to gentle aerobic exercise",
     "Avoid every form of exercise for life",
     "Do heavy weight training to enlarge his glycogen stores",
     "Eat a high-fat meal before exercise so that his glycogen is spared"
    ],
    "why": "The lecture's table gives sucrose before exercise and gentle aerobic exercise for McArdle disease. Sugar in the blood offers a fuel that does not need muscle phosphorylase, and gentle aerobic work relies on oxidative metabolism. His attacks came after tensing his arms while cheering.",
    "notes": [
     "",
     "The lecture advises gentle aerobic exercise, not complete rest.",
     "His glycogen is normal or increased. The problem is reaching it, and intense effort is what triggers attacks.",
     "The lecture names sucrose, a fuel ready to use, not fat."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/66.jpg",
      "lec": "Muscle physiology, part II",
      "n": 66
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-organophosphate",
  "subject": "physio",
  "lecs": [
   "physio-chemical",
   "physio-muscle-workshop",
   "physio-muscle-2"
  ],
  "title": "Found unconscious in the olive grove",
  "stem": "An 84-year-old man is found unconscious in his field after spraying an organophosphate pesticide on his olive plants. In the emergency department his pupils are pinpoint. Tears are running, his airways are full of secretions and narrowed, his skin is wet with sweat and he is incontinent of urine. He has muscle fasciculations, including around his mouth. Over the next day his heart slows to an extreme bradycardia.",
  "source": {
   "t": "Organophosphates pesticide poisoning: a peculiar case report",
   "j": "Faluomi M et al. Journal of Emergency and Critical Care Medicine, 2022",
   "pub": "the Journal of Emergency and Critical Care Medicine, 2022",
   "u": "https://jeccm.amegroups.org/article/view/7712/html"
  },
  "dx": "Organophosphate poisoning, an acetylcholinesterase inhibitor. His treatment with atropine and pralidoxime is beyond the course.",
  "qs": [
   {
    "q": "Which mechanism best explains why acetylcholine keeps acting at his synapses?",
    "options": [
     "The enzyme that splits acetylcholine in the cleft is inhibited, so acetylcholine stays bound and the postsynaptic potentials last as long as it does",
     "Acetylcholine is no longer taken back by reuptake, which is the only way its action ends",
     "More vesicles fuse because the presynaptic Ca2+ channels stay open",
     "The pesticide binds the receptors itself and opens them permanently"
    ],
    "why": "A graded postsynaptic potential continues as long as the transmitter is bound, so the transmitter must be removed. For acetylcholine the main route is acetylcholinesterase in the cleft, which splits it into acetate and choline. The workshop lists organophosphates and nerve agents such as sarin as acetylcholinesterase inhibitors.",
    "notes": [
     "",
     "Signalling can end by reuptake, enzymes or diffusion, so no route is the only one. For acetylcholine the enzyme is the key step, and only choline is taken back.",
     "Organophosphates act on the enzyme, not on release.",
     "That describes a receptor agonist, like succinylcholine, not an enzyme inhibitor."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/34.jpg",
      "lec": "Synapses and chemical communication",
      "n": 34
     },
     {
      "src": "files/slides/physio-chemical/36.jpg",
      "lec": "Synapses and chemical communication",
      "n": 36
     },
     {
      "src": "files/slides/physio-muscle-workshop/36.jpg",
      "lec": "Muscle physiology workshop",
      "n": 36
     }
    ],
    "answer": 0
   },
   {
    "q": "The same excess of acetylcholine makes his skeletal muscles twitch but slows his heart. Which statement best explains this?",
    "options": [
     "The effect depends on the receptor: acetylcholine excites skeletal muscle through nicotinic receptors and inhibits cardiac muscle through muscarinic receptors",
     "Acetylcholine produces the same response in every tissue, so the slow heart must come from a second poison",
     "The response is set exclusively by the concentration of acetylcholine, whatever the target cell",
     "Cardiac muscle has no acetylcholine receptors, so the slowing is a direct toxic effect"
    ],
    "why": "Some transmitters are excitatory in one place and inhibitory in another. The lecture uses acetylcholine as its example: excitatory at the neuromuscular junction through nicotinic receptors, inhibitory in cardiac muscle through muscarinic receptors. What decides the effect is the receptor of the target cell.",
    "notes": [
     "",
     "A transmitter does not act the same way in all tissues. The receptor decides.",
     "Concentration changes how strong the effect is, not whether it excites or inhibits.",
     "The heart carries muscarinic receptors, which is why acetylcholine slows it."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/30.jpg",
      "lec": "Synapses and chemical communication",
      "n": 30
     }
    ],
    "answer": 0
   },
   {
    "q": "Which agent acts at the neuromuscular junction by the same mechanism as his pesticide?",
    "options": [
     "Sarin",
     "Botulinum toxin",
     "Curare",
     "Succinylcholine"
    ],
    "why": "The workshop lists the ways to change the acetylcholine signal. Organophosphate insecticides and nerve agents such as sarin inhibit acetylcholinesterase.",
    "notes": [
     "",
     "Botulinum toxin stops vesicle fusion, so acetylcholine is not released.",
     "Curare is a receptor antagonist, a non-depolarizing muscle relaxant.",
     "Succinylcholine is a receptor agonist, a depolarizing muscle relaxant."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-workshop/36.jpg",
      "lec": "Muscle physiology workshop",
      "n": 36
     }
    ],
    "answer": 0
   },
   {
    "q": "Which statement about acetylcholinesterase at his end plates is correct?",
    "options": [
     "It is bound to the end plate membrane facing the cleft, and its activity is not regulated",
     "Its activity rises when a longer contraction is needed",
     "It sits inside the nerve terminal and splits acetylcholine before release",
     "It turns acetylcholine into products that still excite the receptor"
    ],
    "why": "Acetylcholinesterase is bound to the end plate membrane facing the cleft and rapidly splits acetylcholine into acetate and choline, which have no activity. Its activity is not regulated, so a muscle that needs longer stimulation must release more acetylcholine. Choline goes back into the terminal to make new acetylcholine.",
    "notes": [
     "",
     "The enzyme is not regulated. A longer stimulus needs more acetylcholine instead.",
     "It works in the cleft, on the end plate side.",
     "Acetate and choline have no physiological activity."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-2/08.jpg",
      "lec": "Muscle physiology, part II",
      "n": 8
     },
     {
      "src": "files/slides/physio-chemical/36.jpg",
      "lec": "Synapses and chemical communication",
      "n": 36
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-tetanus",
  "subject": "physio",
  "lecs": [
   "physio-chemical",
   "physio-muscle-workshop",
   "physio-myotatic"
  ],
  "title": "A disc grinder and a locked jaw",
  "stem": "A 63-year-old man from a rural area cuts his right knee with a disc grinder, and the wound is sutured at a local clinic. His tetanus vaccination is incomplete. One week after the injury he comes to hospital unable to open his mouth, his face is fixed in a forced grin, his neck is rigid and his abdominal muscles are hard. Spasms arch his back. He is fully oriented and his sensation is normal.",
  "source": {
   "t": "Generalized Tetanus in an Adult Patient",
   "j": "Castaneda K et al. Cureus, 2023",
   "pub": "Cureus, 2023",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10561902/"
  },
  "dx": "Generalized tetanus from Clostridium tetani, grown from his blood. His intensive care course is beyond the course.",
  "qs": [
   {
    "q": "Which mechanism best explains his rigidity and spasms?",
    "options": [
     "The toxin stops inhibitory neurons from releasing GABA, so motor neurons lose their IPSPs and excitation goes unopposed",
     "The toxin blocks nicotinic receptors at the end plate",
     "The toxin inhibits acetylcholinesterase, so acetylcholine stays in the cleft",
     "The toxin stops all transmitter release at the neuromuscular junction"
    ],
    "why": "The lecture gives tetanus toxin as a drug-and-disease example: it prevents GABA release from inhibitory neurons, which causes uncontrolled muscle spasms, too much excitation, and lock jaw. GABA is the main inhibitory transmitter. Without it the motor neurons keep firing.",
    "notes": [
     "",
     "Blocking the receptors, as curare does, gives weakness, not spasm.",
     "That is the organophosphate mechanism, which gives twitching, secretions and a slow heart.",
     "That is botulinum toxin, which gives weakness."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/38.jpg",
      "lec": "Synapses and chemical communication",
      "n": 38
     },
     {
      "src": "files/slides/physio-chemical/30.jpg",
      "lec": "Synapses and chemical communication",
      "n": 30
     }
    ],
    "answer": 0
   },
   {
    "q": "At an inhibitory synapse on one of his motor neurons, what does the missing transmitter normally do?",
    "options": [
     "It opens channels that let negative ions such as Cl- flow in, hyperpolarizing the membrane and reducing action potentials",
     "It opens Na+ channels, so positive ions flow in and the membrane depolarizes",
     "It triggers an all-or-none action potential that blocks the motor neuron",
     "It closes Ca2+ channels in the postsynaptic membrane, so the motor neuron cannot release transmitter"
    ],
    "why": "If the receptor lets negative ions such as Cl- flow in, the postsynaptic potential is an IPSP: the membrane hyperpolarizes and fires fewer action potentials. EPSPs and IPSPs are summed, so losing the IPSPs leaves only excitation.",
    "notes": [
     "",
     "Na+ entry is an EPSP, the excitatory kind.",
     "Postsynaptic potentials are graded, not all-or-none.",
     "An IPSP acts on the membrane potential of the cell it reaches, not on that cell's own release."
    ],
    "slides": [
     {
      "src": "files/slides/physio-chemical/20.jpg",
      "lec": "Synapses and chemical communication",
      "n": 20
     },
     {
      "src": "files/slides/physio-chemical/26.jpg",
      "lec": "Synapses and chemical communication",
      "n": 26
     }
    ],
    "answer": 0
   },
   {
    "q": "His jaw-closing muscles and the muscles that open his jaw are both tight. What normally lets one muscle relax while its antagonist contracts?",
    "options": [
     "An inhibitory interneuron in the cord relaxes the antagonist while the agonist contracts, and his toxin silences that kind of inhibition",
     "The antagonist relaxes by itself because muscle can only pull",
     "The motor cortex sends a separate relaxing impulse down the corticospinal tract to each antagonist",
     "The antagonist runs out of ATP during the agonist's contraction"
    ],
    "why": "In the myotatic reflex the stretched agonist contracts while its antagonist relaxes at the same time. The relaxation comes through an inhibitory interneuron in the cord, reciprocal inhibition. Without inhibitory transmitter, agonists and antagonists are driven together, which locks the jaw and arches the back.",
    "notes": [
     "",
     "Muscle only pulls, but whether the antagonist relaxes depends on its motor neurons being inhibited.",
     "Reciprocal inhibition is a spinal circuit, not a separate cortical command.",
     "A resting antagonist is not running out of ATP, and lack of ATP gives rigor, not relaxation."
    ],
    "slides": [
     {
      "src": "files/slides/physio-myotatic/48.jpg",
      "lec": "The myotatic reflexes",
      "n": 48
     },
     {
      "src": "files/slides/physio-myotatic/09.jpg",
      "lec": "The myotatic reflexes",
      "n": 9
     }
    ],
    "answer": 0
   },
   {
    "q": "Botulinum toxin also blocks transmitter release, yet it gives a floppy patient, not a rigid one. Why?",
    "options": [
     "Botulinum toxin blocks acetylcholine release at the neuromuscular junction, while tetanus toxin blocks inhibitory transmitter release, so one removes excitation and the other removes inhibition",
     "Botulinum toxin destroys the postsynaptic receptors, while tetanus toxin leaves them intact",
     "Both block the same transmitter, but botulinum toxin is weaker",
     "Botulinum toxin inhibits acetylcholinesterase, while tetanus toxin activates it"
    ],
    "why": "The workshop lists botulinum toxin as an inhibitor of presynaptic vesicle fusion at the neuromuscular junction, so acetylcholine is not released and the muscle cannot be driven. Tetanus toxin removes the brake instead: inhibitory neurons cannot release GABA. Same kind of action, opposite targets, opposite pictures.",
    "notes": [
     "",
     "Botulinum toxin acts on vesicle fusion in the terminal, not on receptors.",
     "They act on different transmitters, so the difference is not one of strength.",
     "Neither toxin acts on acetylcholinesterase."
    ],
    "slides": [
     {
      "src": "files/slides/physio-muscle-workshop/36.jpg",
      "lec": "Muscle physiology workshop",
      "n": 36
     },
     {
      "src": "files/slides/physio-chemical/38.jpg",
      "lec": "Synapses and chemical communication",
      "n": 38
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-ino",
  "subject": "physio",
  "lecs": [
   "physio-vestibular",
   "physio-neurons"
  ],
  "title": "A teacher whose eyes move oddly",
  "stem": "A 26-year-old teacher has had a week of blurred vision and poor depth perception, worst when she glances left or right while driving. Her students say her eyes are moving oddly. When she looks to the right, her left eye cannot move inward past the midline and her right eye moves outward slowly. When she looks to the left, her right eye cannot move inward past the midline and her left eye moves outward slowly.",
  "source": {
   "t": "Young woman with blurry vision",
   "j": "DiTullio C et al. JACEP Open, 2021",
   "pub": "JACEP Open, 2021",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7819349/"
  },
  "dx": "Bilateral internuclear ophthalmoplegia from a demyelinating lesion, the first sign of multiple sclerosis. Her steroid treatment is beyond the course.",
  "qs": [
   {
    "q": "Which pathway links the nuclei that must work together for both eyes to turn the same way?",
    "options": [
     "The medial longitudinal fasciculus, which connects the vestibular nuclei with the oculomotor, trochlear and abducens nuclei",
     "The optic tract, which carries the command from the retina to the eye muscles",
     "The lateral corticospinal tract, which carries voluntary commands to the eye muscles",
     "The vestibulospinal tract, which joins the vestibular nuclei to the eye muscle nuclei"
    ],
    "why": "Gaze is held steady chiefly through the medial longitudinal fasciculus, which connects the vestibular nuclear complex with the oculomotor, trochlear and abducens nuclei and with upper spinal motor neurons.",
    "notes": [
     "",
     "The optic tract carries vision to the thalamus, not commands to eye muscles.",
     "The corticospinal tract serves spinal motor neurons.",
     "Vestibulospinal tracts run down to the cord, not to the eye nuclei."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/23.jpg",
      "lec": "The vestibular system",
      "n": 23
     }
    ],
    "answer": 0
   },
   {
    "q": "Each eye fails to move inward on gaze to the other side, while moving outward is still possible. Where is the lesion?",
    "options": [
     "In the medial longitudinal fasciculus on both sides",
     "In both abducens nerves",
     "In the right oculomotor nerve only",
     "In the optic chiasm"
    ],
    "why": "A lesion of the medial longitudinal fasciculus slows or abolishes adduction of the eye on the same side, usually with nystagmus of the abducting eye. Both of her eyes fail to adduct, each on gaze to the opposite side, so both fasciculi are affected.",
    "notes": [
     "",
     "Abducens damage would stop the eyes moving outward, which she can still do.",
     "One oculomotor nerve could not explain the failure of both eyes, and it would also affect the eyelid and pupil.",
     "The chiasm carries vision, not eye movement commands."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/24.jpg",
      "lec": "The vestibular system",
      "n": 24
     }
    ],
    "answer": 0
   },
   {
    "q": "Why can multiple sclerosis produce this picture?",
    "options": [
     "It demyelinates axons in the central nervous system, and when the axons of the medial longitudinal fasciculus lose their myelin, their signals fail",
     "It destroys the extraocular muscles themselves",
     "It affects only peripheral nerves, so the nerves to the eye muscles are cut",
     "It blocks the nicotinic receptors of the eye muscles"
    ],
    "why": "The lecture states that multiple sclerosis demyelinates central nervous system axons and can cause internuclear ophthalmoplegia when the axons of the medial longitudinal fasciculus are demyelinated. Myelin insulates the axon, and without it conduction slows or fails.",
    "notes": [
     "",
     "Her muscles work: each eye still moves fully in other directions.",
     "Multiple sclerosis is a disease of the central nervous system.",
     "That is myasthenia gravis, which acts at the neuromuscular junction."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/24.jpg",
      "lec": "The vestibular system",
      "n": 24
     },
     {
      "src": "files/slides/physio-neurons/26.jpg",
      "lec": "Neurons and electrical communication",
      "n": 26
     }
    ],
    "answer": 0
   },
   {
    "q": "Which findings does the lecture link to internuclear ophthalmoplegia from multiple sclerosis?",
    "options": [
     "Nystagmus of the abducting eye",
     "Double vision",
     "Loss of the pupillary light reflex",
     "A drooping eyelid"
    ],
    "why": "The lecture describes the syndrome as slowed or absent adduction with nystagmus of the abducting eye, presenting with pathologic nystagmus and diplopia. Her poor depth perception fits eyes that no longer move together.",
    "notes": [
     "",
     "",
     "The pupillary light reflex runs through the oculomotor nerve and is not part of this syndrome.",
     "A drooping eyelid points to the oculomotor nerve, not the medial longitudinal fasciculus."
    ],
    "slides": [
     {
      "src": "files/slides/physio-vestibular/24.jpg",
      "lec": "The vestibular system",
      "n": 24
     }
    ],
    "answers": [
     0,
     1
    ],
    "multi": true
   }
  ]
 },
 {
  "id": "physio-case-leptin",
  "subject": "physio",
  "lecs": [
   "physio-bioen-revision"
  ],
  "title": "A girl who is always hungry",
  "stem": "A 9-year-old girl of Pakistani origin weighs 94.4 kg, above the 99.9th percentile for her age. She and her cousin both have severe obesity with an insatiable appetite. Their serum leptin is undetectable, and both carry the same mutation on both copies of the leptin gene. Her fasting plasma insulin is 41 µU/ml, normal being 5 to 20, with a normal fasting glucose.",
  "source": {
   "t": "Effects of recombinant leptin therapy in a child with congenital leptin deficiency",
   "j": "Farooqi IS et al. New England Journal of Medicine, 1999",
   "pub": "the New England Journal of Medicine, 1999",
   "u": "https://pubmed.ncbi.nlm.nih.gov/10486419/"
  },
  "dx": "Congenital leptin deficiency from an ob gene mutation. Daily recombinant leptin cut her appetite and her fat mass.",
  "qs": [
   {
    "q": "Why is she always hungry?",
    "options": [
     "Without leptin from her fat, her hypothalamus receives no long-term satiety signal, so hunger signals go unchecked",
     "Her ghrelin receptors are missing, so she cannot feel full after a meal",
     "Her fat cells make too much leptin, and the excess drives hunger",
     "Her insulin is too low to act on the brain"
    ],
    "why": "In the ob/ob picture, no leptin means no satiety, so the animal is always hungry. Leptin is a long-term regulator from fat that signals satiety to the hypothalamus. Her mutation removes the hormone itself.",
    "notes": [
     "",
     "Ghrelin is a hunger signal. Losing its action would reduce hunger, not cause it.",
     "Her leptin is undetectable.",
     "Her lack is leptin, and the lecture puts insulin's effect on appetite below leptin's."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/05.jpg",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 5
     },
     {
      "src": "files/slides/physio-bioen-revision/04.jpg",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 4
     }
    ],
    "answer": 0
   },
   {
    "q": "Which treatment should work for her, and why?",
    "options": [
     "Recombinant leptin, because only the hormone is missing while her receptors and its transport into the brain still work",
     "Recombinant leptin, because it works whatever the cause of obesity",
     "Nothing hormonal, because a missing hormone cannot be replaced",
     "A drug that blocks leptin receptors, so that the hypothalamus stops sensing fat"
    ],
    "why": "The lecture shows a child with an ob gene mutation before and after recombinant leptin, with a dramatic fall in weight. Replacement works because the rest of the leptin system is intact. It would not help when the problem is an abnormal transporter for leptin or an abnormal receptor.",
    "notes": [
     "",
     "In obesity with an abnormal leptin transporter or receptor, more leptin does not help.",
     "A hormone that is simply missing can be given back, as the lecture shows.",
     "Blocking the receptors would remove satiety even further."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/06.jpg",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 6
     },
     {
      "src": "files/slides/physio-bioen-revision/10.jpg",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 10
     }
    ],
    "answer": 0
   },
   {
    "q": "Her insulin is high. Which statement from the lecture helps explain this?",
    "options": [
     "Leptin normally inhibits insulin biosynthesis and secretion by the beta cells, and she has no leptin",
     "Leptin normally stimulates insulin secretion, so insulin rises to replace it",
     "Insulin is the main long-term satiety signal and rises whenever leptin is absent",
     "Insulin blocks leptin secretion, which is why her leptin is undetectable"
    ],
    "why": "In healthy people leptin inhibits insulin biosynthesis and secretion from pancreatic beta cells, while insulin stimulates leptin secretion from fat. With no leptin, that brake on the beta cells is gone.",
    "notes": [
     "",
     "The lecture gives the opposite: leptin inhibits insulin secretion.",
     "Insulin works like leptin as an index of fat stores, but with a weaker effect on appetite.",
     "The lecture says insulin stimulates leptin secretion, and her leptin is missing because of her gene."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/16.jpg",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 16
     },
     {
      "src": "files/slides/physio-bioen-revision/14.jpg",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 14
     }
    ],
    "answer": 0
   },
   {
    "q": "Which change in her hypothalamus fits the missing satiety signal?",
    "options": [
     "Less alpha-MSH acting on the melanocortin-3 and -4 receptors of the paraventricular nucleus, with neuropeptide Y and agouti-related peptide left unopposed",
     "More alpha-MSH acting on the paraventricular nucleus, which drives her hunger",
     "Less neuropeptide Y, which removes her satiety",
     "Agouti-related peptide stimulating the melanocortin receptors"
    ],
    "why": "The lecture's hypothalamic map puts satiety on the alpha-MSH side, from proopiomelanocortin neurons acting on the melanocortin-3 and -4 receptors of the paraventricular nucleus. Hunger comes from neuropeptide Y and agouti-related peptide. Without the satiety signal, the hunger side wins.",
    "notes": [
     "",
     "Alpha-MSH is a satiety signal. More of it would reduce hunger.",
     "Neuropeptide Y is a hunger signal, not a satiety signal.",
     "Agouti-related peptide is on the hunger side and opposes the melanocortin satiety pathway."
    ],
    "slides": [
     {
      "src": "files/slides/physio-bioen-revision/12.jpg",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 12
     },
     {
      "src": "files/slides/physio-bioen-revision/13.jpg",
      "lec": "Bioenergetics 6: revision (obesity, leptin, insulin, cholesterol)",
      "n": 13
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-aki",
  "subject": "physio",
  "lecs": [
   "physio-renal-gfr-reg",
   "physio-renal-gfr",
   "physio-renal-acidbase"
  ],
  "title": "Kidneys after a hip replacement",
  "stem": "A 46-year-old man with high blood pressure and mild chronic kidney disease takes lisinopril, an ACE inhibitor, and hydrochlorothiazide, a diuretic. Before an elective hip replacement he is given celecoxib, an anti-inflammatory drug. Around the operation his blood pressure falls and he becomes anaemic. Within 36 hours his creatinine rises from 1.21 to 2.58 mg/dL, his urine output falls and he develops a metabolic acidosis.",
  "source": {
   "t": "\"Quadruple whammy\": a preventable newly described syndrome of post-operative AKI in CKD II and CKD III patients on combination \"triple whammy\" medications. A Mayo Clinic Health System, Eau Claire, Wisconsin experience",
   "j": "Onuigbo MA, Agbasi N. Nigerian Journal of Clinical Practice, 2014, case II",
   "pub": "the Nigerian Journal of Clinical Practice, 2014",
   "u": "https://ajol.info/index.php/njcp/article/view/108671"
  },
  "dx": "Acute kidney injury after surgery in a patient taking an ACE inhibitor, a diuretic and an anti-inflammatory drug, a combination known as the triple whammy. How anti-inflammatory drugs limit afferent dilation is beyond the course. His kidney function recovered within a month.",
  "qs": [
   {
    "q": "When his arterial pressure falls, how does the myogenic mechanism try to protect his GFR?",
    "options": [
     "His afferent arterioles dilate and let blood flow more easily into the glomerulus, so filtration stays stable",
     "His afferent arterioles constrict to keep pressure inside the glomerulus",
     "His efferent arterioles dilate so that blood leaves the glomerulus faster",
     "It does nothing, because only nerves and hormones adjust GFR"
    ],
    "why": "The myogenic mechanism, the Bayliss effect, rests on smooth muscle contracting when stretched. When arterial pressure falls, the afferent arteriole is stretched less and dilates, so flow into the glomerulus and filtration stay similar.",
    "notes": [
     "",
     "Afferent constriction is the response to a rise in pressure.",
     "Efferent dilation would lower glomerular pressure further.",
     "Autoregulation is the kidney adjusting itself without nervous or hormonal control."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr-reg/07.jpg",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 7
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/04.jpg",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 4
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/03.jpg",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 3
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does lisinopril leave his GFR at the mercy of his blood pressure?",
    "options": [
     "It blocks the conversion of angiotensin I to angiotensin II, so his efferent arterioles cannot constrict to hold GFR up when pressure is low",
     "It constricts his afferent arterioles directly",
     "It stops the macula densa from sensing NaCl",
     "It raises angiotensin II, which dilates the efferent arterioles"
    ],
    "why": "Angiotensin-converting enzyme turns angiotensin I into angiotensin II. Angiotensin II constricts the efferent arteriole, which raises GFR despite low blood pressure. An ACE inhibitor removes that rescue just when his pressure falls.",
    "notes": [
     "",
     "The drug acts on the hormone pathway, not on the afferent arteriole.",
     "The macula densa still senses NaCl. The drug acts further down the pathway.",
     "An ACE inhibitor lowers angiotensin II, and angiotensin II constricts the efferent arteriole."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr-reg/20.jpg",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 20
     },
     {
      "src": "files/slides/physio-renal-gfr-reg/25.jpg",
      "lec": "Renal physiology 4: regulation of GFR",
      "n": 25
     }
    ],
    "answer": 0
   },
   {
    "q": "Using the forces of filtration, why does a fall in glomerular blood pressure cut his GFR so sharply?",
    "options": [
     "Blood hydrostatic pressure is the force pushing filtrate out against colloid osmotic and capsular pressures, so a fall in it shrinks the net filtration pressure, and GFR is net filtration pressure times Kf",
     "Colloid osmotic pressure is what drives filtration, and it falls with blood pressure",
     "Kf rises when pressure falls, which reduces filtration",
     "Capsular hydrostatic pressure rises whenever blood pressure falls"
    ],
    "why": "GFR equals net filtration pressure times the filtration coefficient. The blood hydrostatic pressure in the glomerulus favours filtration, while the colloid osmotic pressure and the capsular hydrostatic pressure oppose it. Because the net pressure is the small difference between them, a modest fall in glomerular blood pressure removes a large part of it.",
    "notes": [
     "",
     "Colloid osmotic pressure opposes filtration.",
     "Kf depends on the permeability and surface of the barrier, not on blood pressure.",
     "Nothing in his story raises capsular pressure. Low blood pressure lowers the blood hydrostatic pressure instead."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-gfr/14.jpg",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 14
     },
     {
      "src": "files/slides/physio-renal-gfr/16.jpg",
      "lec": "Renal physiology 3: glomerular filtration",
      "n": 16
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does his falling kidney function leave him with a metabolic acidosis?",
    "options": [
     "His kidneys secrete less H+ and reabsorb less HCO3-, and the kidney is the only way to eliminate acids other than carbonic acid",
     "His lungs can no longer remove CO2",
     "His bicarbonate buffer turns H+ into a strong acid",
     "More HCO3- is filtered and kept in his blood"
    ],
    "why": "Kidneys keep blood pH by secreting H+, and H+ secretion goes together with HCO3- reabsorption. Renal excretion is the slowest mechanism but the only way to remove acids other than carbonic acid. With little filtration and tubular work, these acids build up.",
    "notes": [
     "",
     "Nothing in his story affects breathing. Lungs remove carbonic acid as CO2.",
     "A buffer binds H+ temporarily. It does not create strong acid.",
     "Keeping more HCO3- would push blood toward alkalosis."
    ],
    "slides": [
     {
      "src": "files/slides/physio-renal-acidbase/15.jpg",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 15
     },
     {
      "src": "files/slides/physio-renal-acidbase/20.jpg",
      "lec": "Renal physiology 6: acid-base balance",
      "n": 20
     }
    ],
    "answer": 0
   }
  ]
 },
 {
  "id": "physio-case-earache",
  "subject": "physio",
  "lecs": [
   "physio-pain"
  ],
  "title": "Both ears hurt at breakfast",
  "stem": "A 47-year-old man with high blood pressure and coronary artery disease, who had two earlier heart attacks treated with stents, wakes and, as he is about to eat breakfast, develops sudden pain in both ears that lasts 30 to 45 minutes. He has no chest, jaw or arm pain, no breathlessness, no nausea and no sweating. His ear examination is normal. His troponin rises over the next day, and angiography shows narrowed branches of a coronary artery. After stenting, the ear pain goes.",
  "source": {
   "t": "Myocardial Infarction Presenting as Ear Fullness and Pain",
   "j": "Ugalde I et al. Journal of Investigative Medicine High Impact Case Reports, 2018",
   "pub": "the Journal of Investigative Medicine High Impact Case Reports, 2018",
   "u": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5846929/"
  },
  "dx": "A heart attack felt as ear pain. The authors suggest the vagus nerve as the route. The exact pathway to the ear is beyond the course.",
  "qs": [
   {
    "q": "Which mechanism best explains why heart ischaemia was felt in a place far from the heart?",
    "options": [
     "Visceral pain fibres synapse on the same second-order neurons that receive pain from the body surface, so the brain reads the signal as coming from that surface",
     "Visceral pain fibres leave the heart and travel to the ears inside cutaneous nerves",
     "The ischaemic heart releases bradykinin that circulates and excites nociceptors in the ears",
     "Visceral pain is carried by A-delta fibres that map precisely onto the skin"
    ],
    "why": "Branches of visceral pain fibres synapse in the cord on the same second-order neurons that receive pain from the skin. Signals from the viscera then run through neurons that normally carry skin pain, and the person feels the pain in the surface area. This is the convergence-projection theory.",
    "notes": [
     "",
     "The fibres do not travel to the referred area. The mixing happens centrally, on shared neurons.",
     "Referred pain comes from shared pathways, not from substances carried in the blood.",
     "Visceral pain is poorly localized, not precisely mapped."
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/40.jpg",
      "lec": "Physiology of pain",
      "n": 40
     },
     {
      "src": "files/slides/physio-pain/42.jpg",
      "lec": "Physiology of pain",
      "n": 42
     }
    ],
    "answer": 0
   },
   {
    "q": "Which description of visceral pain in the lecture fits his story?",
    "options": [
     "Less sharp and poorly localized, often referred to another area",
     "Sharp and precisely localized, like a cut in the skin",
     "Carried by large A-beta touch fibres",
     "Never caused by ischaemia"
    ],
    "why": "Visceral pain is less sharp and poorly localized, is often accompanied by nausea, sweating and blood pressure changes, and often radiates or is referred to other areas. Ischaemia is one of its common causes.",
    "notes": [
     "",
     "That describes fast pain from the skin.",
     "A-beta fibres carry touch.",
     "Ischaemia is listed among the common causes of visceral pain."
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/42.jpg",
      "lec": "Physiology of pain",
      "n": 42
     }
    ],
    "answer": 0
   },
   {
    "q": "By which nerves do afferent fibres from his heart reach the central nervous system?",
    "options": [
     "Sympathetic and parasympathetic nerves",
     "Only the somatic spinal nerves of the chest wall",
     "The vestibulocochlear nerve",
     "The optic nerve"
    ],
    "why": "The lecture states that afferent fibres from visceral structures reach the central nervous system through sympathetic and parasympathetic nerves.",
    "notes": [
     "",
     "Somatic nerves carry pain from the body wall, not from the heart.",
     "That nerve carries hearing and balance from the inner ear. His ears were normal.",
     "The optic nerve carries vision."
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/42.jpg",
      "lec": "Physiology of pain",
      "n": 42
     }
    ],
    "answer": 0
   },
   {
    "q": "Why does the lecture stress knowing referred pain patterns?",
    "options": [
     "In many visceral ailments the only clinical sign is referred pain",
     "Referred pain always comes with chest pain, which confirms the organ",
     "Referred pain shows exactly which organ is damaged without any test",
     "Referred pain occurs only in the skin over the diseased organ"
    ],
    "why": "The lecture says knowledge of referred pain is important in diagnosis because in many visceral ailments the only clinical sign is referred pain. He had no chest pain at all, only ear pain.",
    "notes": [
     "",
     "He had no chest pain, which is exactly why his case is a trap.",
     "Referred pain raises suspicion, but tests such as troponin and angiography confirm the organ.",
     "Referred pain is felt in areas that can be remote from the organ."
    ],
    "slides": [
     {
      "src": "files/slides/physio-pain/39.jpg",
      "lec": "Physiology of pain",
      "n": 39
     }
    ],
    "answer": 0
   }
  ]
 }
]);

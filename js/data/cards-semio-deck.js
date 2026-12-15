/* Semiology Resp/Cardio flashcards (AnKing style). Replaces the text cards of these lectures; picture cards stay. */
(function () {
  var D = {
 "semio-resp-symptoms": [
  {
   "id": "ak3153111-c1",
   "type": "cloze",
   "k": 1,
   "front": "Cough durations: acute {{c1::< 3 weeks}}, subacute {{c2::3–8 weeks}}, chronic {{c3::> 8 weeks}}",
   "extra": [
    [
     "Acute < 3 wk",
     "because most <b>viral infections resolve</b> within 3 weeks"
    ],
    [
     "Subacute 3–8 wk",
     "because this is the <b>post-infectious</b> grey zone"
    ],
    [
     "Chronic > 8 wk",
     "because a cough this long has a <b>persistent cause</b> (asthma, GERD, ENT, COPD, drugs, cancer)"
    ]
   ]
  },
  {
   "id": "ak3153111-c2",
   "type": "cloze",
   "k": 2,
   "front": "Cough durations: acute {{c1::< 3 weeks}}, subacute {{c2::3–8 weeks}}, chronic {{c3::> 8 weeks}}",
   "extra": [
    [
     "Acute < 3 wk",
     "because most <b>viral infections resolve</b> within 3 weeks"
    ],
    [
     "Subacute 3–8 wk",
     "because this is the <b>post-infectious</b> grey zone"
    ],
    [
     "Chronic > 8 wk",
     "because a cough this long has a <b>persistent cause</b> (asthma, GERD, ENT, COPD, drugs, cancer)"
    ]
   ]
  },
  {
   "id": "ak3153111-c3",
   "type": "cloze",
   "k": 3,
   "front": "Cough durations: acute {{c1::< 3 weeks}}, subacute {{c2::3–8 weeks}}, chronic {{c3::> 8 weeks}}",
   "extra": [
    [
     "Acute < 3 wk",
     "because most <b>viral infections resolve</b> within 3 weeks"
    ],
    [
     "Subacute 3–8 wk",
     "because this is the <b>post-infectious</b> grey zone"
    ],
    [
     "Chronic > 8 wk",
     "because a cough this long has a <b>persistent cause</b> (asthma, GERD, ENT, COPD, drugs, cancer)"
    ]
   ]
  },
  {
   "id": "ak3153115",
   "type": "text",
   "front": "Cough: when should it be <b>respected</b> vs <b>fought</b>?",
   "back": "==Respected when productive== (expels intra-bronchial secretions)<br>Fought when it is a useless dry irritative cough",
   "extra": [
    [
     "Respected (productive)",
     "because it <b>clears secretions</b>; suppressing it traps mucus and infection"
    ],
    [
     "Fought (dry)",
     "because it <b>clears nothing</b> and only exhausts the patient"
    ]
   ]
  },
  {
   "id": "ak3153117",
   "type": "text",
   "front": "Unusual (extra-respiratory) tussigenic zones?",
   "back": "==External auditory canal==, pleura, mediastinum, pericardium, diaphragm, oesophagus/stomach, gallbladder area, appendix region, utero-adnexal zone",
   "extra": "Cough receptors follow <b>vagal afferents</b>, so the ear canal (Arnold's nerve), pleura, mediastinum, pericardium, diaphragm and abdominal organs can all trigger it",
   "img": [
    "files/slides/semio-resp-symptoms/05.jpg"
   ]
  },
  {
   "id": "ak3153119",
   "type": "text",
   "front": "Main cough receptor site in the airways (marked +++)?",
   "back": "==Spurs (carinae)== of the large bronchi",
   "extra": "Particles <b>impact where airways divide</b>, so receptors are densest on the carina and bronchial spurs"
  },
  {
   "id": "ak3153121",
   "type": "text",
   "front": "Cough triggers by type?",
   "back": "Mechanical: inhaled particles, mucus<br>==Chemical: gastric acid (GERD)==<br>Thermal: cold air",
   "extra": [
    [
     "Mechanical",
     "because particles and mucus <b>physically touch</b> the receptors"
    ],
    [
     "Chemical",
     "because <b>refluxed acid</b> irritates the larynx/airways"
    ],
    [
     "Thermal",
     "because <b>cold air</b> irritates airways and triggers bronchospasm"
    ]
   ]
  },
  {
   "id": "ak3153123",
   "type": "text",
   "front": "<b>Nocturnal</b> cough → 2 classic causes?",
   "back": "GERD, asthma",
   "extra": [
    [
     "GERD",
     "because <b>lying flat lets acid reflux</b> up to the larynx/airways"
    ],
    [
     "Asthma",
     "because <b>airway tone and inflammation peak at night</b> (circadian ↓ cortisol)"
    ]
   ]
  },
  {
   "id": "ak3153125",
   "type": "text",
   "front": "<b>Morning</b> productive cough (\"bronchial cleansing\") → causes?",
   "back": "Bronchiectasis, chronic bronchitis",
   "extra": [
    [
     "Bronchiectasis",
     "because <b>secretions pool overnight</b> in dilated bronchi and are mobilised on waking"
    ],
    [
     "Chronic bronchitis",
     "because <b>hypersecreted mucus accumulates overnight</b> and is cleared in the morning"
    ]
   ]
  },
  {
   "id": "ak3153127",
   "type": "text",
   "front": "Cough triggered by the <b>supine position</b> → causes?",
   "back": "GERD, ==left heart failure== (acute pulmonary oedema)",
   "extra": [
    [
     "GERD",
     "because <b>acid refluxes more easily</b> lying flat"
    ],
    [
     "Left HF",
     "because lying down <b>↑ venous return</b> → ↑ pulmonary capillary pressure → interstitial oedema"
    ]
   ]
  },
  {
   "id": "ak3153129",
   "type": "text",
   "front": "Cough triggered by <b>exercise</b> → causes?",
   "back": "Asthma, ==left heart failure==",
   "extra": [
    [
     "Asthma",
     "because hyperventilating <b>cold, dry air triggers bronchospasm</b>"
    ],
    [
     "Left HF",
     "because exercise <b>↑ demand → ↑ LA and pulmonary pressure</b> → congestion"
    ]
   ]
  },
  {
   "id": "ak3153131",
   "type": "text",
   "front": "<b>Bitonal</b> cough suggests?",
   "back": "Compression or paralysis of the ==recurrent laryngeal nerve==",
   "extra": "The <b>recurrent laryngeal nerve</b> supplies the vocal cords; compression/paralysis (mediastinal tumour, nodes, aneurysm) leaves one cord paralysed → double-toned cough"
  },
  {
   "id": "ak3153133",
   "type": "text",
   "front": "<b>Painful</b> cough suggests?",
   "back": "==Pleural or parietal== (chest wall) involvement",
   "extra": "Lung parenchyma has <b>no pain fibres</b>, but the <b>parietal pleura and chest wall do</b> → painful cough = pleural or parietal involvement"
  },
  {
   "id": "ak3153135",
   "type": "text",
   "front": "Permanent vs intermittent cough — examples of each?",
   "back": "Permanent: sinus infection, ==bronchial cancer==, whooping cough, pulmonary fibrosis<br>Intermittent: allergy, GERD, bronchial hyperreactivity",
   "extra": [
    [
     "Permanent",
     "because the cause is <b>constant</b> (tumour, chronic infection, fibrosis)"
    ],
    [
     "Intermittent",
     "because the cause <b>comes and goes with triggers</b> (allergen, reflux episodes, hyperreactivity)"
    ]
   ]
  },
  {
   "id": "ak3153137",
   "type": "text",
   "front": "Mechanical complications of cough?",
   "back": "Loss of consciousness, rupture of aneurysm/emphysema bulla (pneumothorax), ==rib fracture==, urinary incontinence, umbilical/inguinal hernia",
   "extra": [
    [
     "Syncope",
     "because high intrathoracic pressure <b>↓ venous return</b>"
    ],
    [
     "Bulla rupture / pneumothorax, aneurysm rupture",
     "because of <b>pressure spikes</b> on weak walls"
    ],
    [
     "Rib fracture",
     "because of <b>repeated violent muscle contraction</b>"
    ],
    [
     "Incontinence, hernias",
     "because of <b>↑ abdominal pressure</b>"
    ]
   ]
  },
  {
   "id": "ak3153139",
   "type": "text",
   "front": "Classic drug cause of chronic dry cough?",
   "back": "ACE inhibitors",
   "extra": "ACE inhibitors <b>block breakdown of bradykinin and substance P</b>, which accumulate and sensitise the cough reflex"
  },
  {
   "id": "ak3153141",
   "type": "text",
   "front": "Causes of chronic <b>dry</b> cough?",
   "back": "Bronchial cancer, interstitial lung disease, asthma, ENT (rhinitis/rhinosinusitis), GERD, ==ACE inhibitors==, psychogenic",
   "extra": [
    [
     "Bronchial cancer",
     "because of <b>endobronchial irritation</b>"
    ],
    [
     "ILD",
     "because the <b>stiff lung stimulates receptors</b> without mucus"
    ],
    [
     "Asthma",
     "because of <b>airway hyperreactivity</b> (cough-variant)"
    ],
    [
     "Rhinitis/sinusitis",
     "because of <b>post-nasal drip</b>"
    ],
    [
     "GERD",
     "because of <b>acid irritating the larynx</b>"
    ],
    [
     "ACE inhibitors",
     "because of <b>bradykinin accumulation</b>"
    ],
    [
     "Psychogenic",
     "after <b>organic causes are excluded</b>"
    ]
   ]
  },
  {
   "id": "ak3153143-c1",
   "type": "cloze",
   "k": 1,
   "front": "Chronic bronchitis = productive cough with sputum {{c1::at least 3 months a year}} for {{c2::2 consecutive years}}",
   "extra": "This is the <b>epidemiological definition</b> of chronic bronchitis (part of COPD): based on symptom duration, not imaging"
  },
  {
   "id": "ak3153143-c2",
   "type": "cloze",
   "k": 2,
   "front": "Chronic bronchitis = productive cough with sputum {{c1::at least 3 months a year}} for {{c2::2 consecutive years}}",
   "extra": "This is the <b>epidemiological definition</b> of chronic bronchitis (part of COPD): based on symptom duration, not imaging"
  },
  {
   "id": "ak3153146",
   "type": "text",
   "front": "Acute cough (< 3 weeks): causes by category?",
   "back": "Infectious (URTI/LRTI), allergic (asthma exacerbation), pleural (pneumothorax, pleurisy), cardiac (left HF, ==pulmonary embolism==)",
   "extra": [
    [
     "Infectious",
     "because <b>infections are the commonest</b> short-lived cause"
    ],
    [
     "Allergic",
     "because an <b>asthma exacerbation</b> starts suddenly"
    ],
    [
     "Pleural",
     "because pneumothorax/pleurisy <b>irritate pleural receptors</b>"
    ],
    [
     "Cardiac",
     "because left HF and PE cause <b>sudden congestion/pleural irritation</b>"
    ]
   ]
  },
  {
   "id": "ak3153148-c1",
   "type": "cloze",
   "k": 1,
   "front": "Excessive expectoration = {{c1::> 30 ml/day}}; bronchorrhoea = {{c2::> 100 ml/day}}",
   "extra": "Normal mucus is swallowed unnoticed; <b>> 30 ml/day is abnormal</b>, and <b>> 100 ml/day</b> means large-volume production (bronchiectasis)"
  },
  {
   "id": "ak3153148-c2",
   "type": "cloze",
   "k": 2,
   "front": "Excessive expectoration = {{c1::> 30 ml/day}}; bronchorrhoea = {{c2::> 100 ml/day}}",
   "extra": "Normal mucus is swallowed unnoticed; <b>> 30 ml/day is abnormal</b>, and <b>> 100 ml/day</b> means large-volume production (bronchiectasis)"
  },
  {
   "id": "ak3153151",
   "type": "text",
   "front": "Why may women and children appear to have no sputum?",
   "back": "They don't spit — they ==swallow sputum== unconsciously",
   "extra": "They <b>don't spit — they swallow sputum</b>, so no visible sputum doesn't exclude a productive cough"
  },
  {
   "id": "ak3153153",
   "type": "text",
   "front": "Diseases with reduced mucociliary clearance?",
   "back": "Acquired: bronchiectasis, chronic bronchitis, ==smoking (+++)==<br>Congenital: cystic fibrosis, primary ciliary dyskinesia, Kartagener syndrome",
   "extra": [
    [
     "Smoking",
     "because it <b>paralyses and destroys cilia</b>"
    ],
    [
     "Bronchiectasis, chronic bronchitis",
     "because they <b>destroy the escalator</b>"
    ],
    [
     "Cystic fibrosis",
     "because the CFTR defect makes <b>thick mucus</b>"
    ],
    [
     "PCD / Kartagener",
     "because the <b>cilia are immotile</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-symptoms/22.jpg"
   ]
  },
  {
   "id": "ak3153155",
   "type": "text",
   "front": "<b>Foul-smelling</b> sputum suggests?",
   "back": "Anaerobic infection",
   "extra": "<b>Anaerobic bacteria</b> (aspiration abscess, bronchiectasis) produce foul-smelling metabolites"
  },
  {
   "id": "ak3153157",
   "type": "text",
   "front": "<b>Frothy, pink (salmon)</b> sputum suggests?",
   "back": "Acute pulmonary oedema",
   "extra": "In acute pulmonary oedema <b>transudate mixes with air</b> (froth) and <b>red cells leak</b> from congested capillaries (pink)"
  },
  {
   "id": "ak3153159",
   "type": "text",
   "front": "<b>Pearly</b> sputum (Laennec) is seen in?",
   "back": "Asthma",
   "extra": "Laennec described <b>small pearl-like mucus plugs</b> coughed up at the end of an asthma attack"
  },
  {
   "id": "ak3153161",
   "type": "text",
   "front": "Haemoptoic sputum has the same value as…?",
   "back": "Haemoptysis",
   "extra": "<b>Any blood in sputum gets the full haemoptysis work-up</b> (TB, cancer, bronchiectasis), whatever the amount"
  },
  {
   "id": "ak3153163",
   "type": "text",
   "front": "Definition of <b>vomica</b>?",
   "back": "==Sudden evacuation== through the mouth, during a coughing effort, of an abundant purulent collection",
   "extra": "The key word is <b>sudden</b>: a collection (abscess, cyst, empyema) <b>ruptures into a bronchus</b> and empties at once"
  },
  {
   "id": "ak3153165-c1",
   "type": "cloze",
   "k": 1,
   "front": "Vomica — colour of fluid: clear → {{c1::hydatid cyst}}; pus + bile → {{c2::liver abscess with bronchial fistula}}; chocolate pus → {{c3::amoebic abscess}}",
   "extra": [
    [
     "Clear fluid → hydatid cyst",
     "because <b>cyst fluid is clear</b> ('rock water')"
    ],
    [
     "Pus + bile → liver abscess",
     "because it <b>fistulised through the diaphragm</b> into a bronchus"
    ],
    [
     "Chocolate pus → amoebic abscess",
     "because amoebic liver pus is <b>'anchovy-sauce'</b> brown"
    ]
   ],
   "img": [
    "files/slides/semio-resp-symptoms/33.jpg"
   ]
  },
  {
   "id": "ak3153165-c2",
   "type": "cloze",
   "k": 2,
   "front": "Vomica — colour of fluid: clear → {{c1::hydatid cyst}}; pus + bile → {{c2::liver abscess with bronchial fistula}}; chocolate pus → {{c3::amoebic abscess}}",
   "extra": [
    [
     "Clear fluid → hydatid cyst",
     "because <b>cyst fluid is clear</b> ('rock water')"
    ],
    [
     "Pus + bile → liver abscess",
     "because it <b>fistulised through the diaphragm</b> into a bronchus"
    ],
    [
     "Chocolate pus → amoebic abscess",
     "because amoebic liver pus is <b>'anchovy-sauce'</b> brown"
    ]
   ],
   "img": [
    "files/slides/semio-resp-symptoms/33.jpg"
   ]
  },
  {
   "id": "ak3153165-c3",
   "type": "cloze",
   "k": 3,
   "front": "Vomica — colour of fluid: clear → {{c1::hydatid cyst}}; pus + bile → {{c2::liver abscess with bronchial fistula}}; chocolate pus → {{c3::amoebic abscess}}",
   "extra": [
    [
     "Clear fluid → hydatid cyst",
     "because <b>cyst fluid is clear</b> ('rock water')"
    ],
    [
     "Pus + bile → liver abscess",
     "because it <b>fistulised through the diaphragm</b> into a bronchus"
    ],
    [
     "Chocolate pus → amoebic abscess",
     "because amoebic liver pus is <b>'anchovy-sauce'</b> brown"
    ]
   ],
   "img": [
    "files/slides/semio-resp-symptoms/33.jpg"
   ]
  },
  {
   "id": "ak3153169-c1",
   "type": "cloze",
   "k": 1,
   "front": "Massive vomica = {{c1::> 100 ml}}; \"nummular\" vomica = {{c2::small amounts \"in coins\" at short intervals}}",
   "extra": [
    [
     "Massive > 100 ml",
     "because a large collection <b>empties at once</b> (asphyxia risk)"
    ],
    [
     "Nummular",
     "because the collection <b>drains in small repeated discharges</b>"
    ]
   ]
  },
  {
   "id": "ak3153169-c2",
   "type": "cloze",
   "k": 2,
   "front": "Massive vomica = {{c1::> 100 ml}}; \"nummular\" vomica = {{c2::small amounts \"in coins\" at short intervals}}",
   "extra": [
    [
     "Massive > 100 ml",
     "because a large collection <b>empties at once</b> (asphyxia risk)"
    ],
    [
     "Nummular",
     "because the collection <b>drains in small repeated discharges</b>"
    ]
   ]
  },
  {
   "id": "ak3153172",
   "type": "text",
   "front": "Definition of <b>haemoptysis</b>?",
   "back": "Expectoration of blood from the ==subglottic (lower) airways== during a coughing effort",
   "extra": "Bleeding comes from <b>below the glottis</b> and is <b>brought up by coughing</b> — not from mouth, nose or stomach"
  },
  {
   "id": "ak3153174",
   "type": "text",
   "front": "Haemoptysis vs haematemesis — key differences?",
   "back": "Haemoptysis: respiratory history, cough effort, ==bright red, aerated/frothy blood==<br>Haematemesis: digestive history, vomiting effort, dark non-aerated blood ± food debris",
   "extra": [
    [
     "Haemoptysis: bright red, frothy",
     "because it is <b>bronchial arterial blood mixed with air</b>"
    ],
    [
     "Haematemesis: dark, with food",
     "because it is <b>altered by gastric acid</b> and brought up by vomiting"
    ]
   ],
   "img": [
    "files/slides/semio-resp-symptoms/39.jpg"
   ]
  },
  {
   "id": "ak3153176",
   "type": "text",
   "front": "Differential diagnoses excluded by the definition of haemoptysis?",
   "back": "Gingivorrhagia, pharyngolaryngeal bleeding, swallowed epistaxis, ==haematemesis==",
   "extra": "They bleed <b>above the glottis or from the GI tract</b>, so they don't fit 'lower airways during coughing'"
  },
  {
   "id": "ak3153178-c1",
   "type": "cloze",
   "k": 1,
   "front": "Haemoptysis abundance: low {{c1::< 50 ml}}; medium {{c2::300–500 ml}}; high {{c3::> 500 ml at once or > 500 ml in 24 h}}",
   "extra": [
    [
     "Low < 50 ml",
     "a <b>trickle/streaks</b>"
    ],
    [
     "Medium 300–500 ml",
     "enough blood to threaten the airway; cut-offs for \"massive\" vary between sources"
    ],
    [
     "High > 500 ml",
     "at once or in 24 h — the danger is <b>asphyxia from airway flooding</b>"
    ]
   ]
  },
  {
   "id": "ak3153178-c2",
   "type": "cloze",
   "k": 2,
   "front": "Haemoptysis abundance: low {{c1::< 50 ml}}; medium {{c2::300–500 ml}}; high {{c3::> 500 ml at once or > 500 ml in 24 h}}",
   "extra": [
    [
     "Low < 50 ml",
     "a <b>trickle/streaks</b>"
    ],
    [
     "Medium 300–500 ml",
     "enough blood to threaten the airway; cut-offs for \"massive\" vary between sources"
    ],
    [
     "High > 500 ml",
     "at once or in 24 h — the danger is <b>asphyxia from airway flooding</b>"
    ]
   ]
  },
  {
   "id": "ak3153178-c3",
   "type": "cloze",
   "k": 3,
   "front": "Haemoptysis abundance: low {{c1::< 50 ml}}; medium {{c2::300–500 ml}}; high {{c3::> 500 ml at once or > 500 ml in 24 h}}",
   "extra": [
    [
     "Low < 50 ml",
     "a <b>trickle/streaks</b>"
    ],
    [
     "Medium 300–500 ml",
     "enough blood to threaten the airway; cut-offs for \"massive\" vary between sources"
    ],
    [
     "High > 500 ml",
     "at once or in 24 h — the danger is <b>asphyxia from airway flooding</b>"
    ]
   ]
  },
  {
   "id": "ak3153182",
   "type": "text",
   "front": "Does the amount of haemoptysis change its significance?",
   "back": "No — same significance regardless of quantity; ==always a diagnostic and therapeutic emergency==",
   "extra": "Even a streak can <b>reveal cancer or TB</b> and a small bleed can <b>herald a massive one</b> → always an emergency"
  },
  {
   "id": "ak3153184",
   "type": "text",
   "front": "Prodrome of moderate haemoptysis?",
   "back": "Vague malaise, anxiety, chest tightness, laryngeal tingling, retrosternal heat, ==metallic taste==",
   "extra": "Blood <b>irritating the larynx/trachea</b> gives tingling, warmth and a metallic taste before it is coughed up"
  },
  {
   "id": "ak3153186-c1",
   "type": "cloze",
   "k": 1,
   "front": "Haemoptysis is idiopathic in about {{c1::15%}} of cases",
   "extra": "Even after full work-up, <b>~15% have no cause found</b> (cryptogenic). Other series report no cause in 20–50%"
  },
  {
   "id": "ak3153188",
   "type": "text",
   "front": "Main bronchopulmonary causes of haemoptysis?",
   "back": "==Bronchial cancer, tuberculosis==, bronchiectasis, ruptured hydatid cyst, acute pneumonia, foreign body",
   "extra": [
    [
     "Bronchial cancer",
     "because the <b>tumour invades vessels</b>"
    ],
    [
     "TB",
     "because cavities <b>erode vessels</b> (Rasmussen aneurysm)"
    ],
    [
     "Bronchiectasis",
     "because of <b>hypertrophied bronchial arteries</b>"
    ],
    [
     "Hydatid cyst rupture, pneumonia",
     "because of <b>wall necrosis</b>"
    ],
    [
     "Foreign body",
     "because of <b>mucosal erosion</b>"
    ]
   ]
  },
  {
   "id": "ak3153190",
   "type": "text",
   "front": "Which thoracic structures are <b>insensitive</b> to pain vs <b>very sensitive</b>?",
   "back": "==Weak/none: lung parenchyma== & tracheobronchial tree<br>Intense: parietal/diaphragmatic pleura, mediastinum, chest wall",
   "extra": [
    [
     "Insensitive: lung, bronchi",
     "because they <b>lack somatic pain fibres</b> (big tumours can be painless)"
    ],
    [
     "Sensitive: parietal pleura, mediastinum, chest wall",
     "because they are <b>richly innervated</b>"
    ]
   ]
  },
  {
   "id": "ak3153192",
   "type": "text",
   "front": "Afferent nerves of thoracic pain?",
   "back": "Intercostal nerves and ==phrenic nerve==",
   "extra": [
    [
     "Intercostal nerves",
     "because they carry <b>chest wall and costal pleura</b> pain (well localised)"
    ],
    [
     "Phrenic nerve (C3–C5)",
     "because it carries <b>central diaphragm/mediastinal pleura</b> pain → referred to the shoulder"
    ]
   ]
  },
  {
   "id": "ak3153194",
   "type": "text",
   "front": "Sudden stabbing (\"like a stab\") chest pain → think?",
   "back": "Pneumothorax",
   "extra": "Air bursting into the pleura <b>abruptly stretches the parietal pleura</b>"
  },
  {
   "id": "ak3153196",
   "type": "text",
   "front": "Chest pain of <b>pericarditis</b> — key features?",
   "back": "Sharp retrosternal pleuritic pain, worse with cough/swallowing/deep inspiration, <b>==relieved by sitting and leaning forward==</b>, radiates to neck/left shoulder, faint heart sounds",
   "extra": [
    [
     "Retrosternal, pleuritic",
     "because the <b>inflamed pericardium rubs</b> with movement"
    ],
    [
     "Better sitting forward",
     "because the heart <b>moves away from the inflamed posterior pericardium</b>"
    ],
    [
     "Faint heart sounds",
     "because the <b>effusion muffles</b> them"
    ]
   ]
  },
  {
   "id": "ak3153198",
   "type": "text",
   "front": "Chest pain of <b>aortic dissection</b>?",
   "back": "Intense median retrosternal pain ==radiating to the back==; elderly hypertensive atheromatous men",
   "extra": [
    [
     "Median, radiates to back",
     "because the <b>tear runs along the aorta</b>"
    ],
    [
     "Elderly hypertensive men",
     "because <b>HTN + atheroma weaken the wall</b>"
    ]
   ]
  },
  {
   "id": "ak3153200",
   "type": "text",
   "front": "Chest pain of <b>acute coronary syndrome</b>?",
   "back": "Retrosternal oppression ==radiating to both arms, shoulders or jaw==",
   "extra": "Ischaemic visceral pain travels via <b>sympathetic afferents T1–T4</b> → referred to the arms, shoulders and jaw (same dermatomes)"
  },
  {
   "id": "ak3153202",
   "type": "text",
   "front": "Pulmonary embolism: type of pain and associated signs?",
   "back": "Pleural-type pain + haemoptysis, fever, cough, ==signs of venous thrombosis== (risk: bed rest, recent surgery)",
   "extra": [
    [
     "Pleural pain, haemoptysis",
     "because the <b>clot infarcts lung near the pleura</b>"
    ],
    [
     "Bed rest, surgery",
     "because they cause <b>DVT (Virchow's triad)</b>"
    ]
   ]
  },
  {
   "id": "ak3153204",
   "type": "text",
   "front": "Oesophageal rupture — typical presentation?",
   "back": "Retrosternal pain ==preceded by vomiting==, deteriorating general state, usually > 60 years",
   "extra": "<b>Forceful vomiting tears the oesophagus</b> (Boerhaave) → pain after vomiting and rapid deterioration (mediastinitis)"
  },
  {
   "id": "ak3153206",
   "type": "text",
   "front": "Psychogenic chest pain — characteristics?",
   "back": "Very localized, migratory, recurrent — diagnosis ==only after excluding organic causes/emergencies==",
   "extra": "Organic pain <b>follows anatomy</b>; pin-point, migratory, recurrent pain fits a functional cause — <b>only after excluding emergencies</b>"
  },
  {
   "id": "ak3153208",
   "type": "text",
   "front": "Chronic cardiovascular causes of chest pain?",
   "back": "Hypertrophic cardiomyopathy, ==tight aortic stenosis==, pulmonary arterial hypertension",
   "extra": [
    [
     "Hypertrophic cardiomyopathy",
     "because the <b>thick muscle outgrows its supply</b>"
    ],
    [
     "Tight aortic stenosis",
     "because of <b>high LV pressure + low output</b>"
    ],
    [
     "Pulmonary arterial HTN",
     "because of <b>RV ischaemia</b>"
    ]
   ]
  },
  {
   "id": "ak3153210",
   "type": "text",
   "front": "Gallstone pain radiates where?",
   "back": "Right shoulder (hepatic colic)",
   "extra": "Biliary pain irritates the diaphragm and is referred via the <b>phrenic nerve (C3–C5)</b> to the right shoulder"
  },
  {
   "id": "ak3153212-c1",
   "type": "cloze",
   "k": 1,
   "front": "Normal resting respiratory rate quoted with dyspnoea: about {{c1::16}} cycles/min",
   "extra": "Normal adult range: <b>12–20/min</b>"
  },
  {
   "id": "ak3153214",
   "type": "text",
   "front": "Inspiratory vs expiratory dyspnoea → level of obstruction?",
   "back": "==Inspiratory: high obstruction== (laryngotracheal)<br>Expiratory: low obstruction (asthma)",
   "extra": [
    [
     "Inspiratory → high obstruction",
     "because inspiration <b>collapses the extrathoracic airway</b> further"
    ],
    [
     "Expiratory → low obstruction",
     "because <b>intrathoracic airways narrow on expiration</b> (asthma)"
    ]
   ]
  },
  {
   "id": "ak3153216",
   "type": "text",
   "front": "<b>Orthopnoea</b> vs <b>platypnoea</b>?",
   "back": "Orthopnoea: dyspnoea lying down (decubitus)<br>==Platypnoea: dyspnoea on moving from lying to sitting/standing==",
   "extra": [
    [
     "Orthopnoea",
     "because lying flat <b>↑ venous return</b> and congests the lungs in left HF"
    ],
    [
     "Platypnoea",
     "is the opposite — worse <b>upright</b> (e.g. shunts)"
    ]
   ]
  },
  {
   "id": "ak3153218",
   "type": "text",
   "front": "Dyspnoea that wakes the patient, forcing them to sit/stand → underlying cause?",
   "back": "Heart failure (==paroxysmal nocturnal dyspnoea==)",
   "extra": "Lying down <b>reabsorbs leg oedema</b> → ↑ circulating volume → the failing left heart <b>floods the lungs</b> → patient wakes and sits up"
  },
  {
   "id": "ak3153220",
   "type": "text",
   "front": "Postprandial dyspnoea → causes?",
   "back": "==GERD==, aspiration, food allergy",
   "extra": [
    [
     "GERD",
     "because <b>reflux irritates the airways</b> after meals"
    ],
    [
     "Aspiration",
     "because <b>food/acid enters the airways</b>"
    ],
    [
     "Food allergy",
     "because it causes <b>bronchospasm</b>"
    ]
   ]
  },
  {
   "id": "ak3153222",
   "type": "text",
   "front": "Which dyspnoea grading scale is marked +++ for respiratory disease?",
   "back": "==mMRC== (modified Medical Research Council); NYHA is the cardiac scale",
   "extra": "<b>mMRC is the respiratory scale</b> (COPD); NYHA comes from cardiology"
  },
  {
   "id": "ak3153224",
   "type": "text",
   "front": "NYHA classes?",
   "back": "I: no limitation<br>II: dyspnoea on ordinary exertion<br>III: dyspnoea on less-than-ordinary exertion<br>==IV: dyspnoea at rest==",
   "extra": "Grades <b>how much activity brings on dyspnoea</b>, from none (I) to at rest (IV)",
   "img": [
    "files/slides/semio-resp-symptoms/k73.jpg"
   ]
  },
  {
   "id": "ak3153226",
   "type": "text",
   "front": "mMRC dyspnoea grades 0–4?",
   "back": "0: only strenuous exercise<br>1: hurrying/walking up slight hill<br>2: walks slower than peers / stops at own pace<br>==3: stops after ~100 m== or a few minutes<br>4: too breathless to leave house / dressing",
   "extra": "Grades <b>effort needed to cause breathlessness</b>; grade ≥ 2 = significant handicap",
   "img": [
    "files/slides/semio-resp-symptoms/74.jpg"
   ]
  },
  {
   "id": "ak3153228",
   "type": "text",
   "front": "Causes of <b>acute</b> dyspnoea by level?",
   "back": "Laryngotracheal (spasm, oedema, foreign body), bronchial (asthma), pulmonary (massive pneumonia, miliary), pleural (pleurisy, pneumothorax), ==cardiovascular (PE, HF, acute== pulmonary oedema)",
   "extra": [
    [
     "Laryngotracheal",
     "because of <b>sudden upper-airway obstruction</b> (spasm, oedema, FB)"
    ],
    [
     "Bronchial",
     "because of <b>acute bronchospasm</b> (asthma)"
    ],
    [
     "Pulmonary",
     "because of <b>sudden alveolar filling</b> (pneumonia, miliary)"
    ],
    [
     "Pleural",
     "because <b>air/fluid compresses the lung</b>"
    ],
    [
     "Cardiovascular",
     "because of <b>acute congestion or perfusion loss</b> (APO, PE)"
    ]
   ]
  },
  {
   "id": "ak3153581",
   "type": "text",
   "front": "Exam trap: acute cough = less than __ ; chronic cough = more than __?",
   "back": "Acute < 3 weeks; ==chronic > 8 weeks== (= 2 months)",
   "extra": "<b>2 months = 8 weeks</b>, so both wordings give the same cut-off",
   "pp": true
  },
  {
   "id": "ak3153583",
   "type": "text",
   "front": "Lung diseases causing chronic cough in the <b>elderly (> 60 y)</b>?",
   "back": "COPD, ==idiopathic pulmonary fibrosis==, tobacco-related lung cancer",
   "extra": [
    [
     "COPD",
     "because of <b>cumulative smoking</b>"
    ],
    [
     "Idiopathic pulmonary fibrosis",
     "because it is a <b>disease of older adults</b>"
    ],
    [
     "Lung cancer",
     "because of <b>age + tobacco exposure</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153585",
   "type": "text",
   "front": "Lung diseases causing chronic cough in <b>children (< 12 y)</b>?",
   "back": "Asthma, ==cystic fibrosis==",
   "extra": [
    [
     "Asthma",
     "because it is the <b>commonest chronic airway disease of children</b>"
    ],
    [
     "Cystic fibrosis",
     "because it is <b>genetic and presents in childhood</b>"
    ],
    [
     "NOT COPD / smoking cancer",
     "because children <b>don't have smoking-related disease</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153587",
   "type": "text",
   "front": "Causes of <b>acute</b> cough in children (< 12 y)?",
   "back": "Asthma, acute bronchitis, ==post-viral cough==",
   "extra": [
    [
     "Asthma flare",
     "because of <b>viral/allergen-triggered bronchospasm</b>"
    ],
    [
     "Acute bronchitis, post-viral",
     "because <b>viral infections are frequent</b> in children"
    ],
    [
     "NOT IPF/COPD",
     "because they are <b>adult diseases</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153589",
   "type": "text",
   "front": "Most common causes of <b>acute</b> cough?",
   "back": "Upper respiratory infection, acute bronchitis, post-viral cough",
   "extra": [
    [
     "URTI, acute bronchitis",
     "because <b>infection is the commonest</b> acute cause"
    ],
    [
     "Post-viral cough",
     "because of <b>airway hyperreactivity after a cold</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153591",
   "type": "text",
   "front": "Most common causes of <b>chronic</b> cough?",
   "back": "Chronic sinusitis / allergic rhinitis, COPD, cough-variant asthma, GERD, ==ACE inhibitors==",
   "extra": [
    [
     "Sinusitis/rhinitis",
     "because of <b>post-nasal drip</b>"
    ],
    [
     "Cough-variant asthma",
     "because of <b>hyperreactive airways</b>"
    ],
    [
     "COPD",
     "because of <b>smoking-related mucus</b>"
    ],
    [
     "GERD",
     "because of <b>acid reaching the larynx</b>"
    ],
    [
     "ACE inhibitors",
     "because of <b>bradykinin accumulation</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153593",
   "type": "text",
   "front": "<b>Extra-pulmonary</b> conditions causing chronic cough in adults?",
   "back": "ACE inhibitors, GERD, ==heart failure==, allergic rhinitis",
   "extra": [
    [
     "ACE inhibitors",
     "because of <b>bradykinin</b>"
    ],
    [
     "GERD",
     "because of <b>acid reflux</b>"
    ],
    [
     "Heart failure",
     "because of <b>pulmonary congestion</b>"
    ],
    [
     "Allergic rhinitis",
     "because of <b>post-nasal drip</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153595",
   "type": "text",
   "front": "Acute dyspnoea — signs that must prompt <b>hospitalization</b>?",
   "back": "Cyanosis, ==impaired consciousness==, intercostal retractions (accessory muscles), tripod position",
   "extra": [
    [
     "Cyanosis",
     "because it means <b>desaturation</b>"
    ],
    [
     "Impaired consciousness",
     "because <b>hypoxia/hypercapnia affect the brain</b>"
    ],
    [
     "Intercostal retractions, tripod",
     "because they mean <b>maximal respiratory effort</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153597",
   "type": "text",
   "front": "Dyspnoea is a common feature of which lung/heart diseases?",
   "back": "Asthma, COPD, pulmonary fibrosis, pulmonary oedema",
   "extra": [
    [
     "Asthma",
     "because of <b>bronchospasm</b>"
    ],
    [
     "COPD",
     "because of <b>airflow obstruction</b>"
    ],
    [
     "Pulmonary fibrosis",
     "because of <b>stiff lungs</b>"
    ],
    [
     "Pulmonary oedema",
     "because of <b>fluid-filled alveoli</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153599",
   "type": "text",
   "front": "Non-cardiopulmonary conditions that can cause dyspnoea?",
   "back": "Fever, pain, ==panic attack==, hypoxia, hypercapnia",
   "extra": [
    [
     "Fever",
     "because of <b>↑ metabolism</b>"
    ],
    [
     "Pain, panic attack",
     "because they <b>drive ventilation</b>"
    ],
    [
     "Hypoxia, hypercapnia",
     "because they <b>stimulate chemoreceptors</b>"
    ]
   ],
   "pp": true
  }
 ],
 "semio-resp-exam": [
  {
   "id": "ak3153230",
   "type": "text",
   "front": "4 successive stages of chest examination?",
   "back": "Inspection → palpation → percussion → auscultation",
   "extra": "Each step <b>builds on the previous</b>: look, feel (fremitus), percuss (air vs fluid vs solid), listen — then <b>group into syndromes</b>"
  },
  {
   "id": "ak3153232",
   "type": "text",
   "front": "Most important part of the respiratory physical exam?",
   "back": "Auscultation",
   "extra": "Breath-sound changes and <b>added sounds</b> (crackles, wheeze, rub) <b>discriminate most syndromes</b>"
  },
  {
   "id": "ak3153234-c1",
   "type": "cloze",
   "k": 1,
   "front": "Normal adult RR: {{c1::12–20}}/min; infants/neonates {{c2::30–60}}/min. Polypnoea = RR {{c3::> 20}}; bradypnoea = RR {{c4::< 12}}",
   "extra": [
    [
     "Infants faster",
     "because of <b>higher metabolic rate and small tidal volumes</b>"
    ],
    [
     "Polypnoea / bradypnoea",
     "defined by the <b>adult limits</b> (> 20, < 12)"
    ]
   ]
  },
  {
   "id": "ak3153234-c2",
   "type": "cloze",
   "k": 2,
   "front": "Normal adult RR: {{c1::12–20}}/min; infants/neonates {{c2::30–60}}/min. Polypnoea = RR {{c3::> 20}}; bradypnoea = RR {{c4::< 12}}",
   "extra": [
    [
     "Infants faster",
     "because of <b>higher metabolic rate and small tidal volumes</b>"
    ],
    [
     "Polypnoea / bradypnoea",
     "defined by the <b>adult limits</b> (> 20, < 12)"
    ]
   ]
  },
  {
   "id": "ak3153234-c3",
   "type": "cloze",
   "k": 3,
   "front": "Normal adult RR: {{c1::12–20}}/min; infants/neonates {{c2::30–60}}/min. Polypnoea = RR {{c3::> 20}}; bradypnoea = RR {{c4::< 12}}",
   "extra": [
    [
     "Infants faster",
     "because of <b>higher metabolic rate and small tidal volumes</b>"
    ],
    [
     "Polypnoea / bradypnoea",
     "defined by the <b>adult limits</b> (> 20, < 12)"
    ]
   ]
  },
  {
   "id": "ak3153234-c4",
   "type": "cloze",
   "k": 4,
   "front": "Normal adult RR: {{c1::12–20}}/min; infants/neonates {{c2::30–60}}/min. Polypnoea = RR {{c3::> 20}}; bradypnoea = RR {{c4::< 12}}",
   "extra": [
    [
     "Infants faster",
     "because of <b>higher metabolic rate and small tidal volumes</b>"
    ],
    [
     "Polypnoea / bradypnoea",
     "defined by the <b>adult limits</b> (> 20, < 12)"
    ]
   ]
  },
  {
   "id": "ak3153239",
   "type": "text",
   "front": "Barrel chest — definition and causes?",
   "back": "==↑ antero-posterior diameter== from thoracic distension — emphysema, asthma",
   "extra": "<b>Air trapping</b> holds the chest in inspiration → ↑ AP diameter, horizontal ribs",
   "img": [
    "files/slides/semio-resp-exam/08.jpg"
   ]
  },
  {
   "id": "ak3153241",
   "type": "text",
   "front": "Unilateral hemithorax distension vs global retraction — classic causes?",
   "back": "Distension: pleurisy (effusion)<br>Retraction of whole thorax: ==pachypleuritis==",
   "extra": [
    [
     "Distension (pleurisy)",
     "because <b>fluid adds volume</b> to one side"
    ],
    [
     "Retraction (pachypleuritis)",
     "because <b>pleural fibrosis shrinks</b> and pulls the wall in"
    ]
   ]
  },
  {
   "id": "ak3153243",
   "type": "text",
   "front": "Pectus excavatum vs carinatum vs arcuatum?",
   "back": "Excavatum: funnel chest (sunken sternum)<br>Carinatum: keel/pigeon chest (protruding)<br>Arcuatum: wave-like chest",
   "extra": "Three <b>congenital sternal deformities</b>; they can restrict ventilation and suggest <b>connective-tissue disease</b> (Marfan)",
   "img": [
    "files/slides/semio-resp-exam/09.jpg"
   ]
  },
  {
   "id": "ak3153245",
   "type": "text",
   "front": "Tripod position — who and why?",
   "back": "Emphysema/respiratory distress; leaning forward on knees optimises accessory muscles (esp. ==pectoralis major==)",
   "extra": "Fixing the arms on the knees <b>fixes the shoulder girdle</b>, so the <b>pectorals can pull the ribs up</b> as accessory muscles",
   "img": [
    "files/slides/semio-resp-exam/13.jpg"
   ]
  },
  {
   "id": "ak3153247",
   "type": "text",
   "front": "Signs of increased work of breathing?",
   "back": "Accessory muscle use (SCM, scalenes), nasal flaring, intercostal/subcostal/suprasternal retractions, grunting, pursed lips, ==paradoxical thoraco-abdominal breathing==, expiratory abdominal contraction",
   "extra": [
    [
     "Accessory muscles",
     "because they <b>add inspiratory force</b>"
    ],
    [
     "Retractions",
     "because of <b>strong negative intrathoracic pressure</b>"
    ],
    [
     "Grunting, pursed lips",
     "because they <b>create PEEP</b> to keep airways open"
    ],
    [
     "Paradoxical breathing",
     "because the <b>diaphragm is fatiguing</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-exam/15.jpg"
   ]
  },
  {
   "id": "ak3153249",
   "type": "text",
   "front": "Digital clubbing indicates…?",
   "back": "Underlying pathology causing ==chronic hypoxaemia==",
   "extra": "<b>Chronic hypoxaemia</b> → growth factors (PDGF, VEGF) → <b>soft-tissue proliferation</b> of the fingertips",
   "img": [
    "files/slides/semio-resp-exam/22.jpg"
   ]
  },
  {
   "id": "ak3153251-c1",
   "type": "cloze",
   "k": 1,
   "front": "Clubbing: Lovibond angle {{c1::≥ 180°}}; Schamroth test = {{c2::loss of the diamond-shaped window}} between opposed nails",
   "extra": "Swollen tissue under the nail bed <b>flattens the angle (≥ 180°)</b> and <b>closes the window</b> between opposed nails",
   "img": [
    "files/slides/semio-resp-exam/23.jpg"
   ]
  },
  {
   "id": "ak3153251-c2",
   "type": "cloze",
   "k": 2,
   "front": "Clubbing: Lovibond angle {{c1::≥ 180°}}; Schamroth test = {{c2::loss of the diamond-shaped window}} between opposed nails",
   "extra": "Swollen tissue under the nail bed <b>flattens the angle (≥ 180°)</b> and <b>closes the window</b> between opposed nails",
   "img": [
    "files/slides/semio-resp-exam/23.jpg"
   ]
  },
  {
   "id": "ak3153254",
   "type": "text",
   "front": "Pierre Marie hypertrophic osteoarthropathy — features?",
   "back": "Painful clubbing, hypertrophy of extremities with synovial effusions, vasomotor disorders, arthralgia; X-ray: ==periostitis of long bones== (hereditary or paraneoplastic)",
   "extra": "An extension of clubbing with <b>periosteal new bone</b>; most often <b>paraneoplastic (lung cancer)</b>",
   "img": [
    "files/slides/semio-resp-exam/25.jpg"
   ]
  },
  {
   "id": "ak3153256",
   "type": "text",
   "front": "Horner syndrome — signs?",
   "back": "==Miosis, ptosis==, (apparent) enophthalmos, anhidrosis of the same side of the face",
   "extra": [
    [
     "Miosis",
     "because the <b>pupil dilator loses sympathetic input</b>"
    ],
    [
     "Ptosis",
     "because <b>Müller's muscle is denervated</b>"
    ],
    [
     "Anhidrosis",
     "because <b>sweat glands lose sympathetic supply</b>"
    ],
    [
     "In chest disease",
     "think <b>apical tumour (Pancoast)</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-exam/29.jpg"
   ]
  },
  {
   "id": "ak3153258",
   "type": "text",
   "front": "How is tactile fremitus tested?",
   "back": "Both hands on posterior chest; patient says \"toy boat\" (EN) / 44 (AR) / 33 (FR); ==compare vibrations bilaterally==",
   "extra": "The spoken vibration travels <b>down the airways to the chest wall</b>; comparing sides detects better or worse conduction",
   "img": [
    "files/slides/semio-resp-exam/30.jpg"
   ]
  },
  {
   "id": "ak3153260",
   "type": "text",
   "front": "Tactile fremitus <b>increased</b> in…?",
   "back": "Pneumonia (consolidation)",
   "extra": "<b>Solid (consolidated) lung conducts vibration better</b> than air-filled lung"
  },
  {
   "id": "ak3153262",
   "type": "text",
   "front": "Tactile fremitus <b>decreased/abolished</b> in…?",
   "back": "==Pleurisy, pneumothorax==, large-bronchus obstruction (atelectasis), emphysema bulla",
   "extra": [
    [
     "Pleurisy, pneumothorax",
     "because <b>fluid/air separates lung from wall</b>"
    ],
    [
     "Atelectasis",
     "because the <b>blocked bronchus stops transmission</b>"
    ],
    [
     "Emphysema bulla",
     "because <b>air conducts poorly</b>"
    ]
   ]
  },
  {
   "id": "ak3153264",
   "type": "text",
   "front": "Percussion: frank dullness vs hyperresonance — causes?",
   "back": "Dullness: pleurisy, pachypleuritis, consolidation (pneumonia)<br>==Hyperresonance: pneumothorax, emphysema==",
   "extra": [
    [
     "Dullness",
     "because <b>fluid and solid absorb sound</b> (effusion, consolidation)"
    ],
    [
     "Hyperresonance",
     "because <b>excess air resonates</b> (pneumothorax, emphysema)"
    ]
   ]
  },
  {
   "id": "ak3153266",
   "type": "text",
   "front": "Normally dull vs resonant organs on percussion?",
   "back": "Dull: liver, heart<br>==Resonant: gastric air bubble==, left colic angle",
   "extra": [
    [
     "Dull: liver, heart",
     "because they are <b>solid</b>"
    ],
    [
     "Resonant: gastric bubble, colon",
     "because they are <b>gas-filled</b>"
    ]
   ]
  },
  {
   "id": "ak3153268",
   "type": "text",
   "front": "Vesicular breathing — where/when heard?",
   "back": "Over both lungs; air from bronchioles to alveoli; ==mainly inspiration== + beginning of expiration",
   "extra": "<b>Air entering the alveoli</b> makes the soft rustle — loudest on inspiration"
  },
  {
   "id": "ak3153270",
   "type": "text",
   "front": "Bronchial vs tracheal breathing?",
   "back": "Bronchial: loud, high-pitched, part of inspiration + ==all expiration==, over sternum<br>Tracheal: very loud, both phases, over the neck",
   "extra": [
    [
     "Bronchial (over sternum)",
     "because you hear the <b>large airway directly</b>"
    ],
    [
     "Tracheal (over neck)",
     "because it is the <b>loudest, most turbulent</b> airway"
    ],
    [
     "Heard over the periphery",
     "means <b>consolidation is conducting it</b>"
    ]
   ]
  },
  {
   "id": "ak3153272",
   "type": "text",
   "front": "Globally reduced/abolished breath sounds → causes?",
   "back": "Upper airway obstruction (laryngeal/tracheal stenosis), advanced emphysema, ==severe asthma (life-threatening)==, COPD",
   "extra": [
    [
     "Upper airway obstruction, severe asthma",
     "because <b>little air is moving</b> (silent chest)"
    ],
    [
     "Advanced emphysema/COPD",
     "because there is <b>little lung to make sound</b>"
    ]
   ]
  },
  {
   "id": "ak3153274",
   "type": "text",
   "front": "Coarse vs fine crackles?",
   "back": "Coarse (\"rice krispies\"): fluid/infection<br>==Fine (\"velcro\"): fibrosis==, pulmonary oedema, infection",
   "extra": [
    [
     "Coarse",
     "because of <b>fluid bubbling in larger airways</b>"
    ],
    [
     "Fine (velcro)",
     "because <b>small airways/alveoli snap open</b> at end-inspiration"
    ]
   ]
  },
  {
   "id": "ak3153276",
   "type": "text",
   "front": "Pleural rub — timing and description?",
   "back": "End of inspiration (can also be heard in expiration); inflamed pleura; ==\"creak of foot in fresh snow\"==",
   "extra": "<b>Rough inflamed pleural layers grind</b> together; unlike crackles it doesn't clear with coughing"
  },
  {
   "id": "ak3153278",
   "type": "text",
   "front": "Stridor — definition and cause?",
   "back": "Inspiratory, loud, musical monophonic wheeze; laryngeal spasm/mucosal swelling — ==upper airway obstruction==/infection",
   "extra": "<b>Turbulent flow through a narrowed larynx/trachea</b> → loud inspiratory sound = upper-airway emergency"
  },
  {
   "id": "ak3153280",
   "type": "text",
   "front": "Wheeze vs rhonchi?",
   "back": "Wheeze: whistling from narrowed airways<br>==Rhonchi: low-pitched, snoring==",
   "extra": [
    [
     "Wheeze",
     "because <b>small airways are narrowed</b> (high-pitched)"
    ],
    [
     "Rhonchi",
     "because <b>larger airways are narrowed</b>, often by secretions (low-pitched, may clear on coughing)"
    ]
   ]
  },
  {
   "id": "ak3153282",
   "type": "text",
   "front": "Exam table — <b>consolidation</b>: percussion / breath sounds / added / vocal resonance?",
   "back": "Dull / ==bronchial breathing== / coarse crackles / increased",
   "extra": [
    [
     "Dull",
     "because the lung is <b>solid</b>"
    ],
    [
     "Bronchial breathing, ↑ resonance",
     "because <b>solid tissue conducts sound</b> with bronchi still open"
    ],
    [
     "Coarse crackles",
     "because of <b>alveolar exudate</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-exam/42.jpg"
   ]
  },
  {
   "id": "ak3153284",
   "type": "text",
   "front": "Exam table — <b>pleural effusion</b>?",
   "back": "Dull / ==abolished breath sounds== / ± rub / decreased",
   "extra": [
    [
     "Dull",
     "because <b>fluid is dense</b>"
    ],
    [
     "↓ sounds and resonance",
     "because <b>fluid blocks transmission</b>"
    ],
    [
     "Rub",
     "at the <b>upper edge</b> where pleura still rubs"
    ]
   ],
   "img": [
    "files/slides/semio-resp-exam/42.jpg"
   ]
  },
  {
   "id": "ak3153286",
   "type": "text",
   "front": "Exam table — <b>pneumothorax</b>?",
   "back": "==Hyperresonant== / abolished breath sounds / – / decreased",
   "extra": [
    [
     "Hyperresonant",
     "because of <b>pleural air</b>"
    ],
    [
     "↓ sounds and resonance",
     "because <b>air blocks transmission</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-exam/42.jpg"
   ]
  },
  {
   "id": "ak3153288",
   "type": "text",
   "front": "Exam table — <b>fibrosis</b> and <b>pulmonary oedema</b>?",
   "back": "Normal percussion, normal breath sounds, ==fine crackles==",
   "extra": "Both are <b>interstitial/alveolar</b> with no big air or fluid collection → normal percussion and breath sounds; <b>only fine crackles</b> show them",
   "img": [
    "files/slides/semio-resp-exam/42.jpg"
   ]
  },
  {
   "id": "ak3153290",
   "type": "text",
   "front": "In pleurisy, which extra findings must always be reported on general exam?",
   "back": "Presence/absence of ==pericarditis, ascites and meningeal signs==",
   "extra": [
    [
     "Pericarditis",
     "because pleurisy can be part of a <b>polyserositis</b> (TB, lupus)"
    ],
    [
     "Ascites",
     "because <b>liver/heart failure</b> may cause both effusions"
    ],
    [
     "Meningeal signs",
     "because of <b>TB spread</b>"
    ]
   ]
  }
 ],
 "semio-resp-syndromes": [
  {
   "id": "ak3153292",
   "type": "text",
   "front": "Pleural (fluid) effusion syndrome — triad on exam?",
   "back": "↓/abolished tactile fremitus, ==dullness==, ↓/abolished vesicular breathing",
   "extra": [
    [
     "↓ fremitus",
     "because <b>fluid blocks vibration</b>"
    ],
    [
     "Dullness",
     "because <b>fluid is dense</b>"
    ],
    [
     "↓ breath sounds",
     "because <b>fluid blocks sound</b>"
    ]
   ]
  },
  {
   "id": "ak3153294",
   "type": "text",
   "front": "Pleural effusion — chest X-ray signs?",
   "back": "Homogeneous opacity with ==meniscus-shaped upper border==, blunted costophrenic angle; large: whole hemithorax opaque + mediastinal/tracheal shift <b>away</b>",
   "extra": [
    [
     "Meniscus",
     "because fluid <b>climbs the chest wall</b> by gravity/capillarity"
    ],
    [
     "Mediastinal shift away",
     "because a <b>large volume pushes</b> the mediastinum"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/07.jpg"
   ]
  },
  {
   "id": "ak3153296",
   "type": "text",
   "front": "Earliest X-ray sign of a small pleural effusion?",
   "back": "Blunting of the ==costophrenic angle==",
   "extra": "The <b>costophrenic recess is the lowest point</b>, so a little fluid collects there first",
   "img": [
    "files/slides/semio-resp-syndromes/k08.jpg"
   ]
  },
  {
   "id": "ak3153298",
   "type": "text",
   "front": "Thoracentesis technique?",
   "back": "Sitting, in area of complete dullness, needle along the <b>==upper edge of the lower rib==</b> (± local anaesthesia)",
   "extra": [
    [
     "Complete dullness",
     "because you are <b>sure to hit fluid</b>"
    ],
    [
     "Upper border of the lower rib",
     "because the <b>intercostal bundle runs under each rib</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/12.jpg"
   ]
  },
  {
   "id": "ak3153300",
   "type": "text",
   "front": "3 roles of thoracentesis?",
   "back": "Confirm effusion, gross (macroscopic) appearance, ==samples for fluid analysis==",
   "extra": [
    [
     "Confirm",
     "that there <b>is fluid</b>"
    ],
    [
     "Macroscopic appearance",
     "<b>serous, pus, blood, milky</b> → orientates the cause"
    ],
    [
     "Samples",
     "for <b>biochemistry, cytology, microbiology</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/k15.jpg"
   ]
  },
  {
   "id": "ak3153302-c1",
   "type": "cloze",
   "k": 1,
   "front": "Pleural fluid albumin {{c1::> 30 g/L}} = exudate ({{c2::inflammatory}}); {{c3::< 30 g/L}} = transudate ({{c4::mechanical}})",
   "extra": [
    [
     "Exudate (> 30 g/L)",
     "because <b>inflammation makes the pleura leaky to protein</b> (infection, TB, cancer)"
    ],
    [
     "Transudate (< 30 g/L)",
     "because <b>pressure pushes fluid across an intact membrane</b> (HF, cirrhosis)"
    ]
   ]
  },
  {
   "id": "ak3153302-c2",
   "type": "cloze",
   "k": 2,
   "front": "Pleural fluid albumin {{c1::> 30 g/L}} = exudate ({{c2::inflammatory}}); {{c3::< 30 g/L}} = transudate ({{c4::mechanical}})",
   "extra": [
    [
     "Exudate (> 30 g/L)",
     "because <b>inflammation makes the pleura leaky to protein</b> (infection, TB, cancer)"
    ],
    [
     "Transudate (< 30 g/L)",
     "because <b>pressure pushes fluid across an intact membrane</b> (HF, cirrhosis)"
    ]
   ]
  },
  {
   "id": "ak3153302-c3",
   "type": "cloze",
   "k": 3,
   "front": "Pleural fluid albumin {{c1::> 30 g/L}} = exudate ({{c2::inflammatory}}); {{c3::< 30 g/L}} = transudate ({{c4::mechanical}})",
   "extra": [
    [
     "Exudate (> 30 g/L)",
     "because <b>inflammation makes the pleura leaky to protein</b> (infection, TB, cancer)"
    ],
    [
     "Transudate (< 30 g/L)",
     "because <b>pressure pushes fluid across an intact membrane</b> (HF, cirrhosis)"
    ]
   ]
  },
  {
   "id": "ak3153302-c4",
   "type": "cloze",
   "k": 4,
   "front": "Pleural fluid albumin {{c1::> 30 g/L}} = exudate ({{c2::inflammatory}}); {{c3::< 30 g/L}} = transudate ({{c4::mechanical}})",
   "extra": [
    [
     "Exudate (> 30 g/L)",
     "because <b>inflammation makes the pleura leaky to protein</b> (infection, TB, cancer)"
    ],
    [
     "Transudate (< 30 g/L)",
     "because <b>pressure pushes fluid across an intact membrane</b> (HF, cirrhosis)"
    ]
   ]
  },
  {
   "id": "ak3153307",
   "type": "text",
   "front": "Investigations that confirm the <b>aetiology</b> of a pleurisy?",
   "back": "==Pleural biopsy==, thoracoscopy",
   "extra": "The tap only shows the fluid type; <b>tissue is needed</b> to find TB granulomas or cancer"
  },
  {
   "id": "ak3153309",
   "type": "text",
   "front": "Two origins of air in the pleural cavity?",
   "back": "Breach of visceral pleura (alveolus → pleura, e.g. ==ruptured bulla==) or parietal pleura (external, e.g. chest wound)",
   "extra": [
    [
     "Visceral breach",
     "because the <b>lung surface tears</b> (ruptured bulla)"
    ],
    [
     "Parietal breach",
     "because of a <b>wound from outside</b>"
    ]
   ]
  },
  {
   "id": "ak3153311",
   "type": "text",
   "front": "Primary vs secondary pneumothorax?",
   "back": "Primary: no detectable lung lesion<br>==Secondary: pre-existing lung disease==",
   "extra": [
    [
     "Primary",
     "because it occurs in <b>apparently healthy lungs</b> (apical blebs)"
    ],
    [
     "Secondary",
     "because it <b>complicates lung disease</b> → more dangerous"
    ]
   ]
  },
  {
   "id": "ak3153313",
   "type": "text",
   "front": "Pneumothorax — physical signs?",
   "back": "Distended painful hemithorax, ↓ expansion, ↓ fremitus, <b>==hyperresonance==</b>, ↓/absent breath sounds",
   "extra": [
    [
     "Distended, ↓ expansion",
     "because the <b>hemithorax is full of air</b>"
    ],
    [
     "↓ fremitus, ↓ sounds",
     "because <b>air blocks transmission</b>"
    ],
    [
     "Hyperresonance",
     "because of <b>excess air</b>"
    ]
   ]
  },
  {
   "id": "ak3153315",
   "type": "text",
   "front": "Pneumothorax — X-ray signs?",
   "back": "Hyperlucent area ==without bronchovascular markings==, thin visceral pleural line around collapsed lung; ± contralateral mediastinal shift, depressed hemidiaphragm, widened ICS",
   "extra": [
    [
     "No markings",
     "because <b>no lung beyond the collapsed edge</b>"
    ],
    [
     "Pleural line",
     "is the <b>visceral pleura at the lung edge</b>"
    ],
    [
     "Mediastinal shift away",
     "because of <b>tension</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/k29.jpg"
   ]
  },
  {
   "id": "ak3153317",
   "type": "text",
   "front": "Mixed (hydro-pneumothorax) effusion — X-ray?",
   "back": "Pleural opacity with ==horizontal level== surmounted by a hyperlucent area without markings",
   "extra": "<b>Air rises, fluid falls</b> → a flat horizontal <b>air–fluid level</b>",
   "img": [
    "files/slides/semio-resp-syndromes/34.jpg"
   ]
  },
  {
   "id": "ak3153319",
   "type": "text",
   "front": "Mixed effusion: names by pleural fluid type?",
   "back": "Yellow: hydro-pneumothorax; pus: pyo-; blood: haemo-; ==milky: chylo-pneumothorax==",
   "extra": "Named by <b>what the tap brings back along with the air</b>: hydro (yellow), pyo (pus), haemo (blood), chylo (milky)",
   "img": [
    "files/slides/semio-resp-syndromes/35.jpg"
   ]
  },
  {
   "id": "ak3153321",
   "type": "text",
   "front": "Consolidation syndrome — physical signs?",
   "back": "==↑ tactile fremitus==, dullness, bronchial breath sounds, crackles",
   "extra": [
    [
     "↑ fremitus",
     "because <b>solid lung conducts vibration</b>"
    ],
    [
     "Dullness",
     "because the lung is <b>solid</b>"
    ],
    [
     "Bronchial breathing",
     "because <b>open bronchi conduct through solid lung</b>"
    ],
    [
     "Crackles",
     "because of <b>alveolar exudate</b>"
    ]
   ]
  },
  {
   "id": "ak3153323",
   "type": "text",
   "front": "Consolidation — X-ray features?",
   "back": "Dense, homogeneous, confluent alveolar opacity, ill-defined borders, systematized (lobe/segment), <b>==air bronchogram==</b>",
   "extra": [
    [
     "Dense, homogeneous",
     "because <b>alveoli are filled</b>"
    ],
    [
     "Systematised",
     "because it <b>spreads along airways</b> (lobe/segment)"
    ],
    [
     "Air bronchogram",
     "because <b>bronchi stay air-filled</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/39.jpg"
   ]
  },
  {
   "id": "ak3153325",
   "type": "text",
   "front": "What is an air bronchogram?",
   "back": "==Translucent bronchi== visible inside an opaque area of alveolar consolidation",
   "extra": "Air-filled bronchi <b>stand out against fluid-filled alveoli</b> → proves the opacity is <b>parenchymal</b>, not pleural",
   "img": [
    "files/slides/semio-resp-syndromes/39.jpg"
   ]
  },
  {
   "id": "ak3153327",
   "type": "text",
   "front": "Non-retracted vs retracted systematized consolidation — causes?",
   "back": "Non-retracted: acute pneumonia, pulmonary infarction, TB pneumonia<br>==Retracted (atelectasis)==: intrinsic/extrinsic bronchial obstruction, parenchymal destruction",
   "extra": [
    [
     "Non-retracted",
     "because alveoli fill but <b>volume is kept</b> (pneumonia, infarct)"
    ],
    [
     "Retracted",
     "because air beyond a <b>blocked bronchus is absorbed</b> → collapse (atelectasis)"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/k41.jpg"
   ]
  },
  {
   "id": "ak3153329",
   "type": "text",
   "front": "Retracted opacity — signs of volume loss?",
   "back": "Structures pulled <b>==toward==</b> the lesion, crowded ribs (narrowed ICS)",
   "extra": "A lobe losing volume <b>pulls mobile structures toward it</b> (mediastinum, diaphragm, ribs)",
   "img": [
    "files/slides/semio-resp-syndromes/42.jpg"
   ]
  },
  {
   "id": "ak3153331",
   "type": "text",
   "front": "Emphysema — physical signs?",
   "back": "Barrel chest, polypnoea, ==diffuse hyperresonance==, ↓ fremitus, ↓ breath sounds",
   "extra": [
    [
     "Barrel chest, hyperresonance",
     "because of <b>air trapping</b>"
    ],
    [
     "↓ fremitus and sounds",
     "because there is <b>less tissue to conduct</b>"
    ]
   ]
  },
  {
   "id": "ak3153333",
   "type": "text",
   "front": "Centrilobular vs panlobular emphysema — classic phenotypes?",
   "back": "Centrilobular: \"blue bloater\"<br>Panlobular: \"pink puffer\"",
   "extra": [
    [
     "Centrilobular = blue bloater",
     "because it is <b>smoking-related, bronchitic and hypoxic</b>"
    ],
    [
     "Panlobular = pink puffer",
     "because the patient <b>hyperventilates to keep O₂</b> (α1-antitrypsin)"
    ],
    [
     "Careful",
     "many textbooks use <b>pink puffer</b> for emphysema in general and <b>blue bloater</b> for chronic bronchitis"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/47.jpg"
   ]
  },
  {
   "id": "ak3153335",
   "type": "text",
   "front": "Emphysema X-ray?",
   "back": "Distension: ↑ AP diameter and ==↑ retrosternal airspace==",
   "extra": "<b>Hyperinflation flattens the diaphragm</b> and widens the retrosternal space",
   "img": [
    "files/slides/semio-resp-syndromes/k48.jpg"
   ]
  },
  {
   "id": "ak3153337",
   "type": "text",
   "front": "Cavitary syndrome — 4 causes?",
   "back": "==TB cavern==, lung abscess, excavated cancer, ruptured hydatid cyst",
   "extra": [
    [
     "TB cavern",
     "because of <b>caseous necrosis</b>"
    ],
    [
     "Abscess",
     "because of <b>suppurative necrosis</b>"
    ],
    [
     "Excavated cancer",
     "because of <b>tumour necrosis</b>"
    ],
    [
     "Ruptured hydatid cyst",
     "because the <b>emptied cyst leaves a cavity</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/k53.jpg"
   ]
  },
  {
   "id": "ak3153339",
   "type": "text",
   "front": "Cavitary syndrome — physical signs?",
   "back": "Dullness, ==↑ tactile fremitus==, sub-crackles",
   "extra": [
    [
     "Dullness, ↑ fremitus",
     "because the <b>wall around the cavity is consolidated</b>"
    ],
    [
     "Sub-crackles",
     "because <b>air bubbles through fluid in the cavity</b>"
    ]
   ]
  },
  {
   "id": "ak3153341",
   "type": "text",
   "front": "Acute bronchitis — exam and X-ray?",
   "back": "Dry then productive cough; exam often normal (± wheeze/rhonchi); ==X-ray normal==",
   "extra": "Inflammation is <b>limited to the bronchial mucosa</b> → parenchyma and X-ray stay normal"
  },
  {
   "id": "ak3153343-c1",
   "type": "cloze",
   "k": 1,
   "front": "Bronchiectasis = permanent, irreversible dilation of bronchi of {{c1::3rd to 8th}} order; main symptom {{c2::bronchorrhoea (morning bronchial cleansing)}}",
   "extra": "<b>Permanently dilated mid-sized bronchi pool infected mucus</b> → large volumes coughed up each morning",
   "img": [
    "files/slides/semio-resp-syndromes/k58.jpg"
   ]
  },
  {
   "id": "ak3153343-c2",
   "type": "cloze",
   "k": 2,
   "front": "Bronchiectasis = permanent, irreversible dilation of bronchi of {{c1::3rd to 8th}} order; main symptom {{c2::bronchorrhoea (morning bronchial cleansing)}}",
   "extra": "<b>Permanently dilated mid-sized bronchi pool infected mucus</b> → large volumes coughed up each morning",
   "img": [
    "files/slides/semio-resp-syndromes/k58.jpg"
   ]
  },
  {
   "id": "ak3153346",
   "type": "text",
   "front": "Mediastinal syndrome — definition?",
   "back": "Clinical/radiological signs from irritation or ==compression of mediastinal organs==",
   "extra": "The mediastinum is <b>packed with vital structures</b> → a mass compresses several; <b>group signs by organ</b>"
  },
  {
   "id": "ak3153348",
   "type": "text",
   "front": "SVC syndrome — most common mechanisms?",
   "back": "Thrombosis or ==tumour infiltration== of the SVC wall",
   "extra": "The SVC is <b>thin-walled and low-pressure</b> → easily invaded by tumour or thrombosed"
  },
  {
   "id": "ak3153350",
   "type": "text",
   "front": "SVC syndrome — early vs late signs?",
   "back": "Early: dizziness, tinnitus, headache, discreet eyelid oedema, jugular turgor<br>Late: ==cape oedema== (face/neck/thorax), collateral chest veins, telangiectasia, facial cyanosis worse with cough",
   "extra": [
    [
     "Early: headache, tinnitus, eyelid oedema",
     "because of <b>head venous congestion</b>"
    ],
    [
     "Late: cape oedema, cyanosis",
     "because of <b>severe venous stasis</b>"
    ],
    [
     "Collateral chest veins",
     "because blood <b>finds another way back</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/k68.jpg"
   ]
  },
  {
   "id": "ak3153352",
   "type": "text",
   "front": "SVC syndrome without mediastinal opacity → consider?",
   "back": "SVC thrombosis (==Behçet==) or fibrous mediastinitis",
   "extra": [
    [
     "Behçet thrombosis",
     "because the <b>obstruction is inside the vein</b>"
    ],
    [
     "Fibrous mediastinitis",
     "because <b>fibrosis encases the SVC</b> without a mass"
    ]
   ]
  },
  {
   "id": "ak3153354",
   "type": "text",
   "front": "IVC syndrome — signs?",
   "back": "Hepatomegaly, ascites, ==lower-limb oedema==",
   "extra": [
    [
     "Hepatomegaly, ascites",
     "because of <b>liver venous congestion</b>"
    ],
    [
     "Leg oedema",
     "because of <b>blocked lower-body return</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/k70.jpg"
   ]
  },
  {
   "id": "ak3153356",
   "type": "text",
   "front": "Pancoast–Tobias syndrome?",
   "back": "Apical lung tumour + ==Horner syndrome== + bone (rib) lysis ± C8-T1 neuralgia, hand atrophy",
   "extra": [
    [
     "Horner",
     "because the tumour invades the <b>stellate ganglion</b>"
    ],
    [
     "Arm pain, hand atrophy",
     "because it invades the <b>brachial plexus (C8–T1)</b>"
    ],
    [
     "Bone lysis",
     "because it invades the <b>ribs</b>"
    ]
   ],
   "img": [
    "files/slides/semio-resp-syndromes/72.jpg"
   ]
  },
  {
   "id": "ak3153358",
   "type": "text",
   "front": "Mediastinal nerve involvement: phrenic / recurrent / vagus — signs?",
   "back": "Phrenic: hiccups, diaphragm paralysis<br>==Recurrent: dysphonia, bitonal voice==<br>Vagus: whooping cough, bradycardia, sialorrhoea",
   "extra": [
    [
     "",
     "Phrenic → hiccups, <b>diaphragm paralysis</b>"
    ],
    [
     "",
     "Recurrent laryngeal → <b>vocal cord paralysis</b> (dysphonia, bitonal voice)"
    ],
    [
     "",
     "Vagus → <b>parasympathetic effects</b> (bradycardia, salivation, cough)"
    ]
   ]
  },
  {
   "id": "ak3153360",
   "type": "text",
   "front": "Oesophageal compression in mediastinum → symptom + classic posterior lesion?",
   "back": "Dysphagia; posterior mediastinal opacity (==neurinoma==)",
   "extra": [
    [
     "Dysphagia",
     "because the <b>oesophagus is in the posterior mediastinum</b>"
    ],
    [
     "Neurinoma",
     "because neurogenic tumours <b>arise from posterior paravertebral nerves</b>"
    ]
   ]
  },
  {
   "id": "ak3153601",
   "type": "text",
   "front": "Normal frontal chest X-ray of acceptable quality — criteria?",
   "back": "No excess rotation, fine vascular markings to the periphery, ==right hemidiaphragm higher than left==, no pneumothorax, cardiothoracic ratio < 50%",
   "extra": [
    [
     "No rotation",
     "because rotation <b>distorts the mediastinum</b>"
    ],
    [
     "Vessels to periphery",
     "because <b>normal lung is perfused</b> to the edge"
    ],
    [
     "Right dome higher",
     "because the <b>liver pushes it up</b>"
    ],
    [
     "CTR < 50%",
     "because that is the <b>normal heart size</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153603",
   "type": "text",
   "front": "Abnormal chest X-ray findings in the MCQs?",
   "back": "Pneumothorax, pneumomediastinum, pleural effusion, CTR > 50% (e.g. 65%), ==left hemidiaphragm higher than right==",
   "extra": [
    [
     "Pneumothorax, pneumomediastinum, effusion",
     "because of <b>air/fluid where it shouldn't be</b>"
    ],
    [
     "CTR > 50%",
     "because the <b>heart is enlarged</b>"
    ],
    [
     "Left dome higher",
     "because the <b>normal level is inverted</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153605",
   "type": "text",
   "front": "Features of COPD (symptoms + X-ray)?",
   "back": "Dyspnoea, chronic cough, wheezing, sputum, ==hyperinflation on X-ray==",
   "extra": [
    [
     "Dyspnoea, wheeze",
     "because of <b>airflow obstruction</b>"
    ],
    [
     "Hyperinflation",
     "because of <b>air trapping</b>"
    ],
    [
     "Cough, sputum",
     "because of <b>mucus hypersecretion</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153607",
   "type": "text",
   "front": "Features of asthma or COPD that are <b>NOT</b> found in pulmonary fibrosis?",
   "back": "==Wheezing, sputum production, hyperinflation== (fibrosis shares only dyspnoea and chronic cough)",
   "extra": [
    [
     "Wheezing",
     "because fibrosis has <b>no bronchospasm</b>"
    ],
    [
     "Sputum",
     "because fibrosis has <b>no mucus hypersecretion</b>"
    ],
    [
     "Hyperinflation",
     "because fibrosis is <b>restrictive (small stiff lungs)</b>"
    ]
   ],
   "pp": true
  }
 ],
 "semio-cv-intro": [
  {
   "id": "ak3153362",
   "type": "text",
   "front": "Conditions for taking vital signs (BP)?",
   "back": "==Rested 3–5 min==, supine or seated, no prior blood draw, bare arm, avoid diseased arm / mastectomy side",
   "extra": [
    [
     "Rest 3–5 min",
     "because <b>exertion and stress</b> raise BP/HR"
    ],
    [
     "No blood draw",
     "because <b>pain alters vitals</b>"
    ],
    [
     "Bare arm",
     "because <b>clothing distorts</b> the cuff reading"
    ],
    [
     "Avoid mastectomy arm",
     "because of <b>lymphoedema risk</b>"
    ]
   ]
  },
  {
   "id": "ak3153364",
   "type": "text",
   "front": "Why avoid the mastectomy-side arm for BP?",
   "back": "To avoid triggering/aggravating breast-cancer-related ==lymphoedema==",
   "extra": "<b>Axillary nodes were removed</b> → cuff compression further impairs lymph drainage",
   "img": [
    "files/slides/semio-cv-intro/k04.jpg"
   ]
  },
  {
   "id": "ak3153366",
   "type": "text",
   "front": "Vertical sternal scar indicates?",
   "back": "Prior ==open-heart surgery==",
   "extra": "A <b>median sternotomy</b> is the standard approach for CABG and valve surgery"
  },
  {
   "id": "ak3153368",
   "type": "text",
   "front": "Pectus excavatum/carinatum + ligamentous hypermobility → suggest?",
   "back": "==Marfan syndrome== (connective tissue disease)",
   "extra": "Chest deformity + hypermobile joints = <b>connective-tissue disorder (Marfan)</b> → risk of <b>aortic dissection, mitral prolapse</b>",
   "img": [
    "files/slides/semio-cv-intro/k08.jpg"
   ]
  },
  {
   "id": "ak3153370",
   "type": "text",
   "front": "Yellow plaques on eyelids (xanthelasma) suggest?",
   "back": "==Hypercholesterolaemia== (CV risk factor) — though may occur without hyperlipidaemia",
   "extra": "Eyelid lipid deposits often reflect <b>high LDL</b>, a major atherosclerosis risk factor",
   "img": [
    "files/slides/semio-cv-intro/08.jpg"
   ]
  },
  {
   "id": "ak3153372",
   "type": "text",
   "front": "Roth spots — appearance, classic association, frequency?",
   "back": "Retinal haemorrhage with ==white centre==; infective endocarditis (~2% of IE); not specific (diabetes, HTN, autoimmune)",
   "extra": "<b>Ruptured retinal capillaries</b> plugged by fibrin and platelets (the white centre); classic for IE but <b>rare (about 2–5%) and non-specific</b>",
   "img": [
    "files/slides/semio-cv-intro/k10.jpg"
   ]
  },
  {
   "id": "ak3153374",
   "type": "text",
   "front": "<b>Osler</b> nodes vs <b>Janeway</b> lesions?",
   "back": "Osler: raised, <b>==painful==</b>, red — immune complexes<br>Janeway: small, red, <b>painless</b>",
   "extra": [
    [
     "Osler — painful",
     "classically explained by <b>immune-complex vasculitis</b> in finger pads ('Ouch')"
    ],
    [
     "Janeway — painless",
     "classically explained by <b>septic micro-emboli</b> on palms/soles"
    ]
   ],
   "img": [
    "files/slides/semio-cv-intro/13.jpg",
    "files/slides/semio-cv-intro/k15.jpg"
   ]
  },
  {
   "id": "ak3153376",
   "type": "text",
   "front": "Splinter haemorrhages — appearance and cause?",
   "back": "Short dark lines under nails — ==microemboli (IE)==",
   "extra": "<b>Micro-emboli or capillary damage</b> under the nail → linear haemorrhages",
   "img": [
    "files/slides/semio-cv-intro/k16.jpg"
   ]
  },
  {
   "id": "ak3153378",
   "type": "text",
   "front": "Central vs peripheral cyanosis — which is more serious?",
   "back": "Central cyanosis",
   "extra": [
    [
     "Central",
     "because <b>arterial blood is desaturated</b> (lungs/heart failing) → systemic threat"
    ],
    [
     "Peripheral",
     "because of <b>slow flow at the extremities</b> with normal SaO₂"
    ]
   ],
   "img": [
    "files/slides/semio-cv-intro/k13.jpg"
   ]
  },
  {
   "id": "ak3153380-c1",
   "type": "cloze",
   "k": 1,
   "front": "At Hb 10 g/dL cyanosis appears only when SaO₂ falls to about {{c1::70%}}; cyanosis in a severely anaemic patient means {{c2::critical illness}}",
   "extra": "Cyanosis needs about <b>5 g/dL of deoxygenated Hb in capillary blood</b> (≈ 3 g/dL arterial); with less total Hb, saturation must <b>fall much lower</b> → a late sign meaning severe hypoxaemia"
  },
  {
   "id": "ak3153380-c2",
   "type": "cloze",
   "k": 2,
   "front": "At Hb 10 g/dL cyanosis appears only when SaO₂ falls to about {{c1::70%}}; cyanosis in a severely anaemic patient means {{c2::critical illness}}",
   "extra": "Cyanosis needs about <b>5 g/dL of deoxygenated Hb in capillary blood</b> (≈ 3 g/dL arterial); with less total Hb, saturation must <b>fall much lower</b> → a late sign meaning severe hypoxaemia"
  },
  {
   "id": "ak3153383",
   "type": "text",
   "front": "Which vein is assessed for JVD?",
   "back": "Right internal jugular vein",
   "extra": "The right IJV runs <b>straight into the right atrium without valves</b> → best reflects RA pressure",
   "img": [
    "files/slides/semio-cv-intro/k18.jpg"
   ]
  },
  {
   "id": "ak3153385-c1",
   "type": "cloze",
   "k": 1,
   "front": "JVD: head elevated {{c1::15–45°}}; positive if sustained height {{c2::> 4 cm}} above the {{c3::sternal angle}}",
   "extra": "The sternal angle is <b>~5 cm above the right atrium</b> in any position → a column <b>> 4 cm above it</b> = raised CVP",
   "img": [
    "files/slides/semio-cv-intro/18.jpg"
   ]
  },
  {
   "id": "ak3153385-c2",
   "type": "cloze",
   "k": 2,
   "front": "JVD: head elevated {{c1::15–45°}}; positive if sustained height {{c2::> 4 cm}} above the {{c3::sternal angle}}",
   "extra": "The sternal angle is <b>~5 cm above the right atrium</b> in any position → a column <b>> 4 cm above it</b> = raised CVP",
   "img": [
    "files/slides/semio-cv-intro/18.jpg"
   ]
  },
  {
   "id": "ak3153385-c3",
   "type": "cloze",
   "k": 3,
   "front": "JVD: head elevated {{c1::15–45°}}; positive if sustained height {{c2::> 4 cm}} above the {{c3::sternal angle}}",
   "extra": "The sternal angle is <b>~5 cm above the right atrium</b> in any position → a column <b>> 4 cm above it</b> = raised CVP",
   "img": [
    "files/slides/semio-cv-intro/18.jpg"
   ]
  },
  {
   "id": "ak3153389",
   "type": "text",
   "front": "Hepatojugular reflux manoeuvre?",
   "back": "Firm pressure on the ==right upper quadrant== (liver) for a few seconds → IJV fills",
   "extra": "Pressing the liver <b>pushes blood into the right heart</b>; a failing RV can't accept it → jugular stays up"
  },
  {
   "id": "ak3153391",
   "type": "text",
   "front": "JVD evaluates…? (and is it a dehydration sign?)",
   "back": "Right heart function / central venous pressure — ==NOT a sign of dehydration==",
   "extra": "JVP reflects <b>right atrial pressure</b>; a dehydrated patient has <b>flat</b> neck veins"
  },
  {
   "id": "ak3153393",
   "type": "text",
   "front": "Dependent oedema — definition and sites?",
   "back": "Fluid under the skin in body parts lower than the heart — legs, ankles, arms (==sacrum when lying==)",
   "extra": "<b>Gravity</b> pulls interstitial fluid to the lowest parts: legs upright, sacrum in bed",
   "img": [
    "files/slides/semio-cv-intro/20.jpg"
   ]
  },
  {
   "id": "ak3153551",
   "type": "text",
   "front": "Signs to look for in a patient <b>at risk for cardiovascular disease</b> (recurring MCQ)?",
   "back": "Xanthelasma, Roth spots, Osler nodes, ==jugular venous distension==",
   "extra": [
    [
     "Xanthelasma",
     "because it reflects <b>dyslipidaemia</b>"
    ],
    [
     "Roth spots, Osler nodes",
     "because they are <b>endocarditis</b> signs"
    ],
    [
     "JVD",
     "because it shows <b>right-heart pressure</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153553",
   "type": "text",
   "front": "Which of these is <b>painful</b>: xanthelasma, Roth spots, Janeway lesions, Osler nodes?",
   "back": "Only <b>==Osler nodes==</b> (Janeway = painless; Roth spots are retinal, not a skin sign)",
   "extra": [
    [
     "Osler — painful",
     "because of <b>immune-complex inflammation</b>"
    ],
    [
     "Janeway — painless",
     "because they are <b>septic emboli</b>"
    ],
    [
     "Xanthelasma — painless",
     "because it is <b>lipid</b>"
    ],
    [
     "Roth spots — painless",
     "because they are <b>retinal</b>, not skin"
    ]
   ],
   "img": [
    "files/slides/semio-cv-intro/13.jpg",
    "files/slides/semio-cv-intro/k15.jpg"
   ],
   "pp": true
  }
 ],
 "semio-cv-lhf": [
  {
   "id": "ak3153395",
   "type": "text",
   "front": "Systolic vs diastolic HF in one line each?",
   "back": "Systolic: weak ventricle — can't pump<br>Diastolic: ==stiff ventricle — can't fill==",
   "extra": [
    [
     "Systolic",
     "because <b>contraction fails</b> → low output"
    ],
    [
     "Diastolic",
     "because <b>relaxation/filling fails</b> → high filling pressure"
    ]
   ],
   "img": [
    "files/slides/semio-cv-lhf/k04.jpg"
   ]
  },
  {
   "id": "ak3153397",
   "type": "text",
   "front": "Systolic HF: ventricle and EF?",
   "back": "Dilated, weak, thin-walled; ==EF reduced ≤ 40%== (HFrEF)",
   "extra": "Lost or weak muscle <b>dilates the chamber</b> → a smaller fraction is ejected → <b>EF ≤ 40%</b>",
   "img": [
    "files/slides/semio-cv-lhf/06.jpg"
   ]
  },
  {
   "id": "ak3153399",
   "type": "text",
   "front": "Diastolic HF: ventricle and EF?",
   "back": "Thick, stiff, small cavity; ==EF preserved ≥ 50%== (HFpEF)",
   "extra": "A <b>thick stiff wall</b> fills poorly but <b>squeezes normally</b> → EF preserved (≥ 50%)",
   "img": [
    "files/slides/semio-cv-lhf/06.jpg"
   ]
  },
  {
   "id": "ak3153401-c1",
   "type": "cloze",
   "k": 1,
   "front": "EF: normal {{c1::50–70%}}, borderline {{c2::40–50%}}, HFrEF {{c3::≤ 40%}}",
   "extra": "EF = <b>fraction of EDV ejected</b> per beat; ≤ 40% = HFrEF, ≥ 50% = HFpEF. Guidelines now call 41–49% <b>mildly reduced EF</b> (HFmrEF)",
   "img": [
    "files/slides/semio-cv-lhf/k14.jpg"
   ]
  },
  {
   "id": "ak3153401-c2",
   "type": "cloze",
   "k": 2,
   "front": "EF: normal {{c1::50–70%}}, borderline {{c2::40–50%}}, HFrEF {{c3::≤ 40%}}",
   "extra": "EF = <b>fraction of EDV ejected</b> per beat; ≤ 40% = HFrEF, ≥ 50% = HFpEF. Guidelines now call 41–49% <b>mildly reduced EF</b> (HFmrEF)",
   "img": [
    "files/slides/semio-cv-lhf/k14.jpg"
   ]
  },
  {
   "id": "ak3153401-c3",
   "type": "cloze",
   "k": 3,
   "front": "EF: normal {{c1::50–70%}}, borderline {{c2::40–50%}}, HFrEF {{c3::≤ 40%}}",
   "extra": "EF = <b>fraction of EDV ejected</b> per beat; ≤ 40% = HFrEF, ≥ 50% = HFpEF. Guidelines now call 41–49% <b>mildly reduced EF</b> (HFmrEF)",
   "img": [
    "files/slides/semio-cv-lhf/k14.jpg"
   ]
  },
  {
   "id": "ak3153405",
   "type": "text",
   "front": "Most typical cause of systolic vs diastolic HF?",
   "back": "Systolic: ischaemic heart disease / MI (also dilated cardiomyopathy, myocarditis)<br>Diastolic: ==long-standing hypertension== (also ageing, aortic stenosis, obesity, diabetes, hypertrophic/restrictive CM)",
   "extra": [
    [
     "MI → systolic",
     "because it <b>destroys contractile muscle</b>"
    ],
    [
     "HTN → diastolic",
     "because <b>pressure overload thickens and stiffens</b> the wall"
    ],
    [
     "DCM, myocarditis → systolic",
     "because they <b>weaken the muscle</b>"
    ]
   ]
  },
  {
   "id": "ak3153407",
   "type": "text",
   "front": "Can clinical examination distinguish systolic from diastolic HF?",
   "back": "No — ==signs overlap==; advanced disease often has both",
   "extra": "Both give the <b>same congestion signs</b> → you need <b>echocardiography (EF)</b>"
  },
  {
   "id": "ak3153409-c1",
   "type": "cloze",
   "k": 1,
   "front": "Cardiac output = {{c1::heart rate × stroke volume}} (e.g. 70 × 70 mL ≈ {{c2::5 L/min}})",
   "extra": "<b>Volume per beat × beats per minute</b>: 70 mL × 70 = 4.9 L/min"
  },
  {
   "id": "ak3153409-c2",
   "type": "cloze",
   "k": 2,
   "front": "Cardiac output = {{c1::heart rate × stroke volume}} (e.g. 70 × 70 mL ≈ {{c2::5 L/min}})",
   "extra": "<b>Volume per beat × beats per minute</b>: 70 mL × 70 = 4.9 L/min"
  },
  {
   "id": "ak3153412-c1",
   "type": "cloze",
   "k": 1,
   "front": "Stroke volume = {{c1::EDV − ESV}}; ejection fraction = {{c2::SV / EDV}}",
   "extra": "SV = <b>filled minus left over</b>; EF expresses it <b>as a proportion of filling</b>"
  },
  {
   "id": "ak3153412-c2",
   "type": "cloze",
   "k": 2,
   "front": "Stroke volume = {{c1::EDV − ESV}}; ejection fraction = {{c2::SV / EDV}}",
   "extra": "SV = <b>filled minus left over</b>; EF expresses it <b>as a proportion of filling</b>"
  },
  {
   "id": "ak3153415",
   "type": "text",
   "front": "Two compensatory mechanisms raising SV in HF?",
   "back": "==Frank–Starling== (↑ EDV/preload) and sympathetic activation (↓ ESV)",
   "extra": [
    [
     "Frank–Starling",
     "because <b>more stretch → stronger contraction</b> (↑ EDV)"
    ],
    [
     "Sympathetic",
     "because <b>inotropy empties the ventricle more</b> (↓ ESV)"
    ]
   ],
   "img": [
    "files/slides/semio-cv-lhf/k11.jpg"
   ]
  },
  {
   "id": "ak3153417",
   "type": "text",
   "front": "How does RAAS worsen congestion in HF?",
   "back": "↓ renal perfusion → renin–angiotensin–aldosterone → ==fluid retention== → ↑ preload",
   "extra": "Low output → <b>kidneys sense hypoperfusion</b> → renin → aldosterone → <b>salt and water retention</b> → ↑ preload → more congestion"
  },
  {
   "id": "ak3153419",
   "type": "text",
   "front": "Left HF → why pulmonary oedema?",
   "back": "Blood backs up → ==↑ pulmonary venous pressure== → fluid leaks into lungs",
   "extra": "LV can't empty → <b>↑ LA and pulmonary venous pressure</b> → capillary hydrostatic pressure > oncotic → <b>fluid leaks into alveoli</b>"
  },
  {
   "id": "ak3153421",
   "type": "text",
   "front": "Symptoms of pulmonary oedema?",
   "back": "Dyspnoea, orthopnoea, PND, crackles, ==bloody/frothy sputum==, can't speak full sentences, anxiety, pallor, sweating",
   "extra": [
    [
     "Dyspnoea, can't finish sentences",
     "because <b>alveolar fluid impairs gas exchange</b>"
    ],
    [
     "Crackles, frothy pink sputum",
     "because <b>fluid and red cells fill alveoli</b>"
    ],
    [
     "Orthopnoea, PND",
     "because <b>lying ↑ venous return</b>"
    ],
    [
     "Sweating, pallor, anxiety",
     "because of <b>sympathetic drive</b>"
    ]
   ]
  },
  {
   "id": "ak3153423-c1",
   "type": "cloze",
   "k": 1,
   "front": "Paroxysmal nocturnal dyspnoea: patient wakes {{c1::1–2 hours}} after falling asleep with \"air hunger\"/\"drowning\" sensation",
   "extra": "Leg oedema is <b>reabsorbed over 1–2 h lying down</b>, expanding volume until the lungs congest"
  },
  {
   "id": "ak3153425",
   "type": "text",
   "front": "Main causes of congestive HF?",
   "back": "==Coronary artery disease/MI==, hypertension, valve disease, cardiomyopathy, myocarditis, arrhythmia, diabetes, obesity",
   "extra": [
    [
     "CAD/MI, cardiomyopathy, myocarditis",
     "because they <b>damage muscle</b>"
    ],
    [
     "Hypertension",
     "because of <b>pressure overload</b>"
    ],
    [
     "Valve disease",
     "because of <b>pressure/volume overload</b>"
    ],
    [
     "Arrhythmia",
     "because it <b>disturbs filling and output</b>"
    ],
    [
     "Diabetes, obesity",
     "because of <b>metabolic stress</b> on the myocardium"
    ]
   ],
   "img": [
    "files/slides/semio-cv-lhf/k17.jpg"
   ]
  },
  {
   "id": "ak3153557",
   "type": "text",
   "front": "<b>Isolated left</b> HF — which of: ascites, hepatosplenomegaly, crackles, pulmonary oedema?",
   "back": "Crackles and pulmonary oedema only — <b>==NOT==</b> ascites or hepatosplenomegaly",
   "extra": [
    [
     "Crackles, pulmonary oedema",
     "because the LV <b>backs blood into pulmonary veins</b>"
    ],
    [
     "NOT ascites/hepatosplenomegaly",
     "because those need the <b>right side to fail</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-rhf/k20.jpg"
   ],
   "pp": true
  },
  {
   "id": "ak3153561",
   "type": "text",
   "front": "Acute pulmonary oedema from severe left HF — signs?",
   "back": "Orthopnoea, PND, cough with frothy sputum, anxiety/restlessness (==dependent oedema is a right-sided sign==)",
   "extra": [
    [
     "Orthopnoea, PND",
     "because <b>lying ↑ venous return</b> to the failing LV"
    ],
    [
     "Frothy sputum",
     "because <b>oedema fluid mixes with air</b>"
    ],
    [
     "Anxiety",
     "because of <b>hypoxia + sympathetic drive</b>"
    ],
    [
     "NOT dependent oedema",
     "because that is a <b>right-sided</b> sign"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153565",
   "type": "text",
   "front": "Causes of <b>left</b> HF (recurring MCQ)?",
   "back": "Long-standing systemic hypertension, aortic stenosis, mitral insufficiency — <b>==NOT==</b> chronic hypoxic lung disease or pulmonary hypertension (those → right HF)",
   "extra": [
    [
     "Long-standing HTN, aortic stenosis",
     "because of <b>LV pressure overload</b>"
    ],
    [
     "Mitral insufficiency",
     "because of <b>LV volume overload</b>"
    ],
    [
     "NOT chronic lung disease / pulmonary HTN",
     "because they load the <b>right</b> ventricle"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153567",
   "type": "text",
   "front": "Cardiovascular causes of pulmonary oedema?",
   "back": "Left HF, severe aortic stenosis, mitral insufficiency, long-standing systemic hypertension (==drug toxicity = non-cardiogenic==)",
   "extra": [
    [
     "Left HF",
     "because the <b>failing LV backs up</b> into the lungs"
    ],
    [
     "Severe aortic stenosis",
     "because of <b>outflow obstruction</b>"
    ],
    [
     "Mitral insufficiency",
     "because <b>regurgitant volume ↑ LA pressure</b>"
    ],
    [
     "Long-standing HTN",
     "because of a <b>stiff hypertrophied LV</b>"
    ],
    [
     "NOT drug toxicity",
     "because it damages the <b>capillary membrane</b> (non-cardiogenic)"
    ]
   ],
   "pp": true
  }
 ],
 "semio-cv-rhf": [
  {
   "id": "ak3153427",
   "type": "text",
   "front": "Most common cause of right HF?",
   "back": "==Left heart failure== (→ biventricular failure)",
   "extra": "Left HF raises <b>pulmonary venous then arterial pressure</b> → the RV pumps against a high load and fails"
  },
  {
   "id": "ak3153429",
   "type": "text",
   "front": "Cor pulmonale — definition?",
   "back": "Right HF secondary to ==chronic lung disease==",
   "extra": "The RV fails from <b>pulmonary hypertension caused by lung disease</b>, not left-heart disease",
   "img": [
    "files/slides/semio-cv-rhf/17.jpg"
   ]
  },
  {
   "id": "ak3153431",
   "type": "text",
   "front": "Mechanism: chronic lung disease (COPD) → right HF?",
   "back": "Hypoxia → ==hypoxic pulmonary vasoconstriction== → ↑ PVR / pulmonary hypertension → RV hypertrophy → failure",
   "extra": "Chronic hypoxia <b>constricts and remodels pulmonary arterioles</b> → permanent pulmonary HTN → <b>RV hypertrophy then failure</b>",
   "img": [
    "files/slides/semio-cv-rhf/k12.jpg"
   ]
  },
  {
   "id": "ak3153433",
   "type": "text",
   "front": "Benefit of <b>local</b> hypoxic pulmonary vasoconstriction?",
   "back": "Diverts blood away from hypoxic alveoli → ==better V/Q matching== → better oxygenation (harmful when diffuse/sustained)",
   "extra": "Locally it <b>diverts blood from poorly ventilated alveoli</b> to good ones → better V/Q; harmful only when <b>hypoxia is global</b>",
   "img": [
    "files/slides/semio-cv-rhf/k08.jpg"
   ]
  },
  {
   "id": "ak3153435",
   "type": "text",
   "front": "Congenital shunt causes of right HF?",
   "back": "==Left-to-right shunts==: ASD, VSD → ↑ right-sided volume",
   "extra": "Blood shunts <b>left → right</b> through the defect → <b>extra volume overloads</b> the right heart",
   "img": [
    "files/slides/semio-cv-rhf/k05.jpg"
   ]
  },
  {
   "id": "ak3153437",
   "type": "text",
   "front": "Signs of systemic venous congestion (right HF)?",
   "back": "JVD, ==painful hepatosplenomegaly==, ascites, dependent oedema, weight gain, anorexia/GI distress",
   "extra": [
    [
     "JVD",
     "because <b>RA pressure rises</b>"
    ],
    [
     "Painful hepatosplenomegaly",
     "because of <b>capsule stretch from congestion</b>"
    ],
    [
     "Ascites, dependent oedema",
     "because of <b>fluid leaking from congested veins</b>"
    ],
    [
     "Anorexia, GI distress",
     "because of <b>gut congestion</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-rhf/14.jpg"
   ]
  },
  {
   "id": "ak3153439",
   "type": "text",
   "front": "Long-term liver complication of right HF?",
   "back": "==Cardiac cirrhosis== / liver failure",
   "extra": "<b>Chronic hepatic venous congestion</b> → centrilobular necrosis → fibrosis"
  },
  {
   "id": "ak3153441-c1",
   "type": "cloze",
   "k": 1,
   "front": "Pitting oedema grades: 1 = {{c1::2 mm}}, 2 = {{c2::3–4 mm}}, 3 = {{c3::5–6 mm}}, 4 = {{c4::8 mm}}",
   "extra": "Graded by <b>pit depth</b> after pressing: deeper = more interstitial fluid. Other scales: 1+ up to 2 mm, 2+ 2–4 mm, 3+ 4–6 mm, 4+ over 6 mm",
   "img": [
    "files/slides/semio-cv-rhf/k16.jpg"
   ]
  },
  {
   "id": "ak3153441-c2",
   "type": "cloze",
   "k": 2,
   "front": "Pitting oedema grades: 1 = {{c1::2 mm}}, 2 = {{c2::3–4 mm}}, 3 = {{c3::5–6 mm}}, 4 = {{c4::8 mm}}",
   "extra": "Graded by <b>pit depth</b> after pressing: deeper = more interstitial fluid. Other scales: 1+ up to 2 mm, 2+ 2–4 mm, 3+ 4–6 mm, 4+ over 6 mm",
   "img": [
    "files/slides/semio-cv-rhf/k16.jpg"
   ]
  },
  {
   "id": "ak3153441-c3",
   "type": "cloze",
   "k": 3,
   "front": "Pitting oedema grades: 1 = {{c1::2 mm}}, 2 = {{c2::3–4 mm}}, 3 = {{c3::5–6 mm}}, 4 = {{c4::8 mm}}",
   "extra": "Graded by <b>pit depth</b> after pressing: deeper = more interstitial fluid. Other scales: 1+ up to 2 mm, 2+ 2–4 mm, 3+ 4–6 mm, 4+ over 6 mm",
   "img": [
    "files/slides/semio-cv-rhf/k16.jpg"
   ]
  },
  {
   "id": "ak3153441-c4",
   "type": "cloze",
   "k": 4,
   "front": "Pitting oedema grades: 1 = {{c1::2 mm}}, 2 = {{c2::3–4 mm}}, 3 = {{c3::5–6 mm}}, 4 = {{c4::8 mm}}",
   "extra": "Graded by <b>pit depth</b> after pressing: deeper = more interstitial fluid. Other scales: 1+ up to 2 mm, 2+ 2–4 mm, 3+ 4–6 mm, 4+ over 6 mm",
   "img": [
    "files/slides/semio-cv-rhf/k16.jpg"
   ]
  },
  {
   "id": "ak3153446",
   "type": "text",
   "front": "Where does oedema collect standing vs lying?",
   "back": "Standing: legs/feet<br>==Lying: sacrum==",
   "extra": "<b>Gravity</b>: dependent parts collect fluid → check the <b>sacrum in bedbound</b> patients"
  },
  {
   "id": "ak3153448",
   "type": "text",
   "front": "Right vs left HF: which gives pulmonary congestion and which gives peripheral congestion?",
   "back": "Left: pulmonary (dyspnoea, orthopnoea, PND, frothy sputum)<br>==Right: peripheral== (oedema, ascites, hepatomegaly, JVD)",
   "extra": [
    [
     "Left → lungs",
     "because the LV <b>backs blood into pulmonary veins</b>"
    ],
    [
     "Right → systemic veins",
     "because the RV <b>backs blood into the vena cavae</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-rhf/k20.jpg"
   ]
  },
  {
   "id": "ak3153450",
   "type": "text",
   "front": "Symptoms of severe hypoxia?",
   "back": "Tachycardia, tachypnoea, ==(later) bradycardia==, extreme restlessness, cyanosis",
   "extra": [
    [
     "Tachycardia, tachypnoea, restlessness",
     "because of <b>sympathetic activation</b>"
    ],
    [
     "Bradycardia (late)",
     "because of <b>myocardial depression</b> — pre-arrest"
    ],
    [
     "Cyanosis",
     "because of <b>desaturated Hb</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-rhf/k14.jpg"
   ]
  },
  {
   "id": "ak3153555",
   "type": "text",
   "front": "<b>Isolated right</b> HF — which of: ascites, hepatosplenomegaly, dependent oedema, pulmonary oedema?",
   "back": "Ascites, enlarged liver & spleen, dependent oedema — <b>==NOT==</b> pulmonary oedema",
   "extra": [
    [
     "Ascites, hepatosplenomegaly, oedema",
     "because the RV <b>backs blood into systemic veins</b>"
    ],
    [
     "NOT pulmonary oedema",
     "because that needs the <b>left side to fail</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-rhf/k20.jpg"
   ],
   "pp": true
  },
  {
   "id": "ak3153559",
   "type": "text",
   "front": "<b>Biventricular</b> HF — which signs can be present?",
   "back": "==All of them==: dependent oedema, hepatosplenomegaly, JVD and crackles",
   "extra": "<b>Both ventricles fail</b> → pulmonary (crackles) AND systemic (oedema, hepatosplenomegaly, JVD) signs",
   "img": [
    "files/slides/semio-cv-rhf/k20.jpg"
   ],
   "pp": true
  },
  {
   "id": "ak3153563",
   "type": "text",
   "front": "Causes of <b>right</b> HF (recurring MCQ)?",
   "back": "Chronic hypoxic lung disease, left-to-right shunt, severe left HF, severe pulmonary hypertension — <b>==NOT==</b> mild systemic hypertension",
   "extra": [
    [
     "Chronic hypoxic lung disease",
     "because of <b>hypoxic pulmonary vasoconstriction</b>"
    ],
    [
     "L→R shunt",
     "because of <b>extra right-sided volume</b>"
    ],
    [
     "Severe left HF",
     "because of <b>back-pressure</b> into the pulmonary circulation"
    ],
    [
     "Severe pulmonary HTN",
     "because of <b>RV pressure load</b>"
    ],
    [
     "NOT mild systemic HTN",
     "because it loads the <b>left</b> ventricle"
    ]
   ],
   "pp": true
  }
 ],
 "semio-cv-angina": [
  {
   "id": "ak3153452",
   "type": "text",
   "front": "Angina pectoris — definition?",
   "back": "Chest pain from ==myocardial ischaemia== (reduced coronary flow) — Latin \"strangling of the chest\"",
   "extra": "<b>Myocardial O₂ demand exceeds coronary supply</b> → ischaemic pain"
  },
  {
   "id": "ak3153454",
   "type": "text",
   "front": "Angina vs infarction?",
   "back": "Angina: transient, reversible ischaemia, ==no necrosis==<br>Infarction: permanent damage (necrosis)",
   "extra": [
    [
     "Angina",
     "because ischaemia is <b>transient and reversible</b> (no necrosis)"
    ],
    [
     "Infarction",
     "because <b>cells die</b> (troponin rises)"
    ]
   ],
   "img": [
    "files/slides/semio-cv-angina/k05.jpg"
   ]
  },
  {
   "id": "ak3153456",
   "type": "text",
   "front": "Atypical angina presentation in elderly and in women?",
   "back": "Elderly: epigastric pain (after meals)<br>==Women: burning sensation or tenderness==",
   "extra": "<b>Altered visceral pain perception</b> → epigastric/burning instead of crushing pain → diagnosis delayed"
  },
  {
   "id": "ak3153458-c1",
   "type": "cloze",
   "k": 1,
   "front": "Stable angina: atherosclerotic stenosis {{c1::> 70%}}; pain on {{c2::exertion/stress}}, relieved by {{c3::rest}}",
   "extra": [
    [
     "> 70% stenosis",
     "because flow is <b>enough at rest but not on exertion</b>"
    ],
    [
     "Relieved by rest",
     "because stopping effort <b>restores supply/demand balance</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-angina/k13.jpg"
   ]
  },
  {
   "id": "ak3153458-c2",
   "type": "cloze",
   "k": 2,
   "front": "Stable angina: atherosclerotic stenosis {{c1::> 70%}}; pain on {{c2::exertion/stress}}, relieved by {{c3::rest}}",
   "extra": [
    [
     "> 70% stenosis",
     "because flow is <b>enough at rest but not on exertion</b>"
    ],
    [
     "Relieved by rest",
     "because stopping effort <b>restores supply/demand balance</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-angina/k13.jpg"
   ]
  },
  {
   "id": "ak3153458-c3",
   "type": "cloze",
   "k": 3,
   "front": "Stable angina: atherosclerotic stenosis {{c1::> 70%}}; pain on {{c2::exertion/stress}}, relieved by {{c3::rest}}",
   "extra": [
    [
     "> 70% stenosis",
     "because flow is <b>enough at rest but not on exertion</b>"
    ],
    [
     "Relieved by rest",
     "because stopping effort <b>restores supply/demand balance</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-angina/k13.jpg"
   ]
  },
  {
   "id": "ak3153462",
   "type": "text",
   "front": "Which layer becomes ischaemic first in stable angina?",
   "back": "Subendocardium",
   "extra": "The subendocardium is <b>farthest from the epicardial coronaries</b> and <b>most compressed in systole</b>",
   "img": [
    "files/slides/semio-cv-angina/k10.jpg"
   ]
  },
  {
   "id": "ak3153464",
   "type": "text",
   "front": "Mediators of anginal pain?",
   "back": "==Adenosine and bradykinin== (released by ischaemic myocardium)",
   "extra": "Ischaemic cells release <b>adenosine (ATP breakdown) and bradykinin</b>, which stimulate cardiac afferents"
  },
  {
   "id": "ak3153466",
   "type": "text",
   "front": "Why does hypoxia produce adenosine?",
   "back": "↓ oxidative phosphorylation → ATP use > production → ADP/AMP accumulate (2 ADP ⇌ ATP + AMP) → ==AMP degraded to adenosine==",
   "extra": "ATP use continues but <b>resynthesis stops</b> → AMP accumulates → <b>degraded to adenosine</b> (a vasodilating distress signal)"
  },
  {
   "id": "ak3153468",
   "type": "text",
   "front": "Unstable angina — mechanism and features?",
   "back": "Thrombus on plaque; pain at rest or minimal effort, not relieved; ==EMERGENCY== — high risk of MI",
   "extra": [
    [
     "Thrombus on plaque",
     "because the <b>plaque ruptures</b>"
    ],
    [
     "Pain at rest",
     "because <b>flow can drop even without effort</b>"
    ],
    [
     "Emergency",
     "because the clot can <b>progress to occlusion (MI)</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-angina/14.jpg"
   ]
  },
  {
   "id": "ak3153470",
   "type": "text",
   "front": "Prinzmetal (vasospastic) angina — mechanism?",
   "back": "Coronary artery ==vasospasm== (± no atherosclerosis); likely vasoconstrictors e.g. thromboxane A2",
   "extra": "<b>Smooth-muscle spasm</b> closes the artery transiently, even in normal coronaries; <b>thromboxane A2</b> is a likely trigger",
   "img": [
    "files/slides/semio-cv-angina/k20.jpg"
   ]
  },
  {
   "id": "ak3153472",
   "type": "text",
   "front": "Prinzmetal angina — timing and triggers?",
   "back": "At rest, ==often at night==; triggers: emotional stress, smoking, cocaine",
   "extra": [
    [
     "At night/rest",
     "because of <b>high vagal tone</b>"
    ],
    [
     "Smoking, cocaine",
     "because they are <b>sympathomimetic vasoconstrictors</b>"
    ],
    [
     "Emotional stress",
     "because of <b>catecholamine surge</b>"
    ]
   ]
  },
  {
   "id": "ak3153474",
   "type": "text",
   "front": "ECG: stable/unstable angina vs Prinzmetal?",
   "back": "Stable/unstable: ST <b>depression</b> (subendocardial ischaemia)<br>Prinzmetal: ST <b>==elevation==</b> (transmural ischaemia)",
   "extra": [
    [
     "Stable/unstable → ST depression",
     "because a partial narrowing makes only the <b>subendocardium</b> ischaemic"
    ],
    [
     "Prinzmetal → ST elevation",
     "because spasm closes the lumen → <b>transmural</b> ischaemia"
    ]
   ],
   "img": [
    "files/slides/semio-cv-angina/k25.jpg"
   ]
  },
  {
   "id": "ak3153476",
   "type": "text",
   "front": "Provocative test for vasospastic angina?",
   "back": "Ergonovine or ==acetylcholine==",
   "extra": "They <b>induce spasm</b> in susceptible arteries to reproduce the attack under monitoring"
  },
  {
   "id": "ak3153478",
   "type": "text",
   "front": "Treatment of Prinzmetal angina?",
   "back": "Nitroglycerin + ==calcium channel blockers==",
   "extra": [
    [
     "Nitroglycerin",
     "because it is a <b>NO donor</b> → relaxes spasm"
    ],
    [
     "Ca²⁺ channel blockers",
     "because they <b>block smooth-muscle contraction</b>"
    ]
   ]
  },
  {
   "id": "ak3153480",
   "type": "text",
   "front": "Microvascular angina is also called?",
   "back": "Cardiac syndrome X",
   "extra": "Angina with <b>normal epicardial coronaries</b> — the <b>small vessels</b> are dysfunctional",
   "img": [
    "files/slides/semio-cv-angina/k17.jpg"
   ]
  },
  {
   "id": "ak3153482",
   "type": "text",
   "front": "Investigations in angina?",
   "back": "ECG during attack, ==stress test==, imaging (coronary angiography)",
   "extra": [
    [
     "ECG",
     "because it shows <b>ischaemic ST changes</b> during attacks"
    ],
    [
     "Stress test",
     "because it <b>provokes ischaemia</b> under monitoring"
    ],
    [
     "Angiography",
     "because it <b>shows the stenosis</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-angina/k16.jpg"
   ]
  },
  {
   "id": "ak3153484",
   "type": "text",
   "front": "Drug treatment of angina?",
   "back": "Sublingual nitroglycerin, long-acting nitrates, aspirin, ==beta-blockers==, calcium channel blockers",
   "extra": [
    [
     "Nitrates",
     "because they <b>dilate veins (↓ preload) and coronaries</b>"
    ],
    [
     "Aspirin",
     "because it <b>prevents thrombosis</b>"
    ],
    [
     "Beta-blockers",
     "because they <b>↓ HR and contractility</b> (↓ O₂ demand)"
    ],
    [
     "Ca²⁺ blockers",
     "because they <b>vasodilate</b> (some ↓ HR)"
    ]
   ],
   "img": [
    "files/slides/semio-cv-angina/k28.jpg"
   ]
  },
  {
   "id": "ak3153486",
   "type": "text",
   "front": "Revascularisation options?",
   "back": "Coronary angioplasty, coronary artery ==bypass==",
   "extra": [
    [
     "Angioplasty",
     "because it <b>reopens</b> the narrowed artery (stent)"
    ],
    [
     "Bypass",
     "because grafts <b>route blood around</b> the blockage"
    ]
   ]
  },
  {
   "id": "ak3153488",
   "type": "text",
   "front": "How do nitrates work?",
   "back": "Exogenous ==NO donors== → vascular smooth muscle relaxation (vasodilation)",
   "extra": "They release <b>NO → guanylate cyclase → cGMP</b> → smooth muscle relaxation, mimicking endothelial NO",
   "img": [
    "files/slides/semio-cv-revision/k28.jpg"
   ]
  }
 ],
 "semio-cv-arrhythmia": [
  {
   "id": "ak3153490",
   "type": "text",
   "front": "Most common clinically significant arrhythmia worldwide?",
   "back": "Atrial fibrillation",
   "extra": "AF is <b>age-related</b> and linked to common diseases (HTN, HF, valves) → rising with population ageing"
  },
  {
   "id": "ak3153492",
   "type": "text",
   "front": "Normal conduction sequence?",
   "back": "SA node → atria → ==AV node== → bundle of His → Purkinje fibres → ventricles",
   "extra": [
    [
     "SA node leads",
     "because it <b>fires fastest</b>"
    ],
    [
     "AV node delays",
     "so the <b>atria empty first</b>"
    ],
    [
     "His–Purkinje",
     "spreads the impulse <b>fast</b> through the ventricles"
    ]
   ],
   "img": [
    "files/slides/semio-cv-arrhythmia/k09.jpg"
   ]
  },
  {
   "id": "ak3153494",
   "type": "text",
   "front": "P wave represents?",
   "back": "Atrial depolarization (==right atrium slightly before left==)",
   "extra": "The SA node is in the <b>right atrium</b> → RA depolarises first, then LA; the P wave is their <b>sum</b>",
   "img": [
    "files/slides/semio-cv-arrhythmia/k11.jpg"
   ]
  },
  {
   "id": "ak3153496-c1",
   "type": "cloze",
   "k": 1,
   "front": "QRS = {{c1::ventricular depolarization}}; normal adult duration {{c2::0.08–0.12 s}}",
   "extra": "His–Purkinje conducts fast → narrow QRS; a <b>wide QRS = slow muscle-to-muscle conduction</b> (BBB, ventricular origin). Many ECG references give <b>0.06–0.10 s</b>; ≥ 0.12 s is clearly wide",
   "img": [
    "files/slides/semio-cv-arrhythmia/k12.jpg"
   ]
  },
  {
   "id": "ak3153496-c2",
   "type": "cloze",
   "k": 2,
   "front": "QRS = {{c1::ventricular depolarization}}; normal adult duration {{c2::0.08–0.12 s}}",
   "extra": "His–Purkinje conducts fast → narrow QRS; a <b>wide QRS = slow muscle-to-muscle conduction</b> (BBB, ventricular origin). Many ECG references give <b>0.06–0.10 s</b>; ≥ 0.12 s is clearly wide",
   "img": [
    "files/slides/semio-cv-arrhythmia/k12.jpg"
   ]
  },
  {
   "id": "ak3153499",
   "type": "text",
   "front": "AF — ECG hallmark?",
   "back": "No distinct P waves; ==irregularly irregular QRS==",
   "extra": [
    [
     "No P waves",
     "because atrial activity is <b>chaotic</b>"
    ],
    [
     "Irregularly irregular QRS",
     "because the <b>AV node conducts impulses randomly</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-arrhythmia/k16.jpg"
   ]
  },
  {
   "id": "ak3153501",
   "type": "text",
   "front": "Atrial flutter — ECG hallmark?",
   "back": "==\"Sawtooth\"== F (flutter) waves; often regular ventricular response",
   "extra": [
    [
     "Sawtooth F waves",
     "because <b>one regular re-entry loop</b> runs in the RA"
    ],
    [
     "Regular pulse",
     "because the <b>AV node conducts in a fixed ratio</b> (e.g. 2:1)"
    ]
   ],
   "img": [
    "files/slides/semio-cv-arrhythmia/k26.jpg"
   ]
  },
  {
   "id": "ak3153503-c1",
   "type": "cloze",
   "k": 1,
   "front": "Atrial rate: flutter {{c1::250–350}} bpm; AF {{c2::350–600}} bpm",
   "extra": [
    [
     "Flutter slower (250–350)",
     "because it is <b>one organised loop</b>"
    ],
    [
     "AF faster (350–600)",
     "because of <b>many chaotic wavelets</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-arrhythmia/27.jpg"
   ]
  },
  {
   "id": "ak3153503-c2",
   "type": "cloze",
   "k": 2,
   "front": "Atrial rate: flutter {{c1::250–350}} bpm; AF {{c2::350–600}} bpm",
   "extra": [
    [
     "Flutter slower (250–350)",
     "because it is <b>one organised loop</b>"
    ],
    [
     "AF faster (350–600)",
     "because of <b>many chaotic wavelets</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-arrhythmia/27.jpg"
   ]
  },
  {
   "id": "ak3153506",
   "type": "text",
   "front": "Electrical mechanism: flutter vs AF?",
   "back": "Flutter: organized rapid re-entrant circuit<br>AF: ==chaotic migrating wavelets== of re-entry",
   "extra": [
    [
     "",
     "Flutter = <b>one large organised re-entrant circuit</b>"
    ],
    [
     "",
     "AF = <b>many small random re-entrant wavelets</b>"
    ]
   ]
  },
  {
   "id": "ak3153508",
   "type": "text",
   "front": "Underlying structural causes of AF?",
   "back": "Hypertension (atrial enlargement/fibrosis), coronary artery disease, ==valvular disease (esp. mitral)==, heart failure/cardiomyopathy",
   "extra": [
    [
     "Hypertension",
     "because of <b>atrial enlargement and fibrosis</b>"
    ],
    [
     "CAD",
     "because of <b>ischaemic scarring</b>"
    ],
    [
     "Mitral valve disease",
     "because of <b>LA dilation</b>"
    ],
    [
     "HF/cardiomyopathy",
     "because of <b>high filling pressures stretching the atria</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-arrhythmia/k18.jpg"
   ]
  },
  {
   "id": "ak3153510-c1",
   "type": "cloze",
   "k": 1,
   "front": "AF increases stroke risk about {{c1::5}}-fold; clots form in the {{c2::left atrial appendage}}",
   "extra": "Atria don't contract → <b>blood stagnates in the blind-ended left atrial appendage</b> → clots → brain emboli",
   "img": [
    "files/slides/semio-cv-arrhythmia/k20.jpg"
   ]
  },
  {
   "id": "ak3153510-c2",
   "type": "cloze",
   "k": 2,
   "front": "AF increases stroke risk about {{c1::5}}-fold; clots form in the {{c2::left atrial appendage}}",
   "extra": "Atria don't contract → <b>blood stagnates in the blind-ended left atrial appendage</b> → clots → brain emboli",
   "img": [
    "files/slides/semio-cv-arrhythmia/k20.jpg"
   ]
  },
  {
   "id": "ak3153513",
   "type": "text",
   "front": "Virchow's triad?",
   "back": "Endothelial injury, ==abnormal blood flow (stasis/turbulence)==, hypercoagulability",
   "extra": [
    [
     "Endothelial injury",
     "because a <b>damaged wall</b> exposes pro-coagulant surfaces"
    ],
    [
     "Abnormal flow",
     "because <b>stasis/turbulence</b> lets clotting factors accumulate (AF)"
    ],
    [
     "Hypercoagulability",
     "because <b>blood itself clots more easily</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-arrhythmia/k23.jpg"
   ]
  },
  {
   "id": "ak3153515",
   "type": "text",
   "front": "Is atrial flutter benign compared with AF?",
   "back": "No — AF has higher thromboembolic risk, but ==flutter still raises stroke risk== and must not be considered benign",
   "extra": "AF carries more embolic risk, but flutter <b>also has poor atrial contraction</b> and often <b>converts to AF</b> → anticoagulate both"
  },
  {
   "id": "ak3153517-c1",
   "type": "cloze",
   "k": 1,
   "front": "AF : flutter prevalence ≈ {{c1::9 : 1}}",
   "extra": "AF is about <b>nine times more common</b> than flutter. Other estimates put flutter at about a tenth as common as AF",
   "img": [
    "files/slides/semio-cv-arrhythmia/k30.jpg"
   ]
  },
  {
   "id": "ak3153519",
   "type": "text",
   "front": "Symptoms of arrhythmia?",
   "back": "Palpitations/flutter, tachycardia, chest pain, dyspnoea, fatigue, dizziness/syncope, confusion — ==or none==",
   "extra": [
    [
     "Palpitations, tachycardia",
     "because of <b>irregular/fast beats</b>"
    ],
    [
     "Fatigue, dizziness, confusion, chest pain",
     "because of <b>low cardiac output</b>"
    ],
    [
     "Leg swelling",
     "because of <b>right-sided congestion</b>"
    ],
    [
     "No symptoms",
     "especially in the <b>elderly</b>"
    ]
   ]
  },
  {
   "id": "ak3153569",
   "type": "text",
   "front": "Arrhythmia vs fibrillation — definitions?",
   "back": "Arrhythmia: uncoordinated atrial/ventricular contractions from a conduction-system defect<br>Fibrillation: rapid, irregular, out-of-phase contraction where the ==SA node no== longer controls rate",
   "extra": [
    [
     "",
     "Arrhythmia = any rhythm disorder from a <b>conduction-system defect</b>"
    ],
    [
     "",
     "Fibrillation = the extreme form where <b>chaos replaces the SA node</b>"
    ]
   ],
   "pp": true
  },
  {
   "id": "ak3153571",
   "type": "text",
   "front": "True/false: AF never causes clotting in the atrium; VF is life-threatening; AV-node damage → heart block?",
   "back": "==False== (AF causes atrial clots → stroke); True; True",
   "extra": [
    [
     "AF never clots — FALSE",
     "because <b>atrial stasis forms clots</b>"
    ],
    [
     "VF life-threatening — TRUE",
     "because there is <b>no cardiac output</b>"
    ],
    [
     "AV-node damage → block — TRUE",
     "because it is the <b>only atria→ventricle path</b>"
    ]
   ],
   "pp": true
  }
 ],
 "semio-cv-revision": [
  {
   "id": "ak3153521-c1",
   "type": "cloze",
   "k": 1,
   "front": "Flow equation: {{c1::Q = ΔP / R}} — ↑ resistance → {{c2::↓ flow}} at constant pressure",
   "extra": "Like <b>Ohm's law</b>: flow is driven by the pressure difference and opposed by resistance",
   "img": [
    "files/slides/semio-cv-onsite/k05.jpg"
   ]
  },
  {
   "id": "ak3153521-c2",
   "type": "cloze",
   "k": 2,
   "front": "Flow equation: {{c1::Q = ΔP / R}} — ↑ resistance → {{c2::↓ flow}} at constant pressure",
   "extra": "Like <b>Ohm's law</b>: flow is driven by the pressure difference and opposed by resistance",
   "img": [
    "files/slides/semio-cv-onsite/k05.jpg"
   ]
  },
  {
   "id": "ak3153524-c1",
   "type": "cloze",
   "k": 1,
   "front": "Poiseuille: R = {{c1::8ηL / πr⁴}}",
   "extra": "Resistance rises with <b>viscosity and length</b>, falls with <b>radius⁴</b> → halving the radius ↑ R × 16",
   "img": [
    "files/slides/semio-cv-onsite/06.jpg"
   ]
  },
  {
   "id": "ak3153526",
   "type": "text",
   "front": "3 determinants of vascular resistance?",
   "back": "Blood viscosity, vessel length, ==vessel radius==",
   "extra": [
    [
     "Viscosity",
     "because <b>more cells = thicker blood</b>"
    ],
    [
     "Length",
     "because <b>longer tubing = more friction</b>"
    ],
    [
     "Radius",
     "because R ∝ <b>1/r⁴</b>"
    ]
   ]
  },
  {
   "id": "ak3153528",
   "type": "text",
   "front": "Main minute-to-minute regulator of resistance?",
   "back": "==Vessel diameter== (vasoconstriction/vasodilation)",
   "extra": "Because R ∝ <b>1/r⁴</b>, tiny diameter changes from vasomotor tone produce <b>large resistance changes</b>",
   "img": [
    "files/slides/semio-cv-onsite/08.jpg"
   ]
  },
  {
   "id": "ak3153530",
   "type": "text",
   "front": "Which vessels have the highest resistance?",
   "back": "==Arterioles== (small diameter)",
   "extra": "Arterioles are <b>small and muscular</b> → they control resistance and <b>most of the pressure drop</b> occurs there"
  },
  {
   "id": "ak3153532",
   "type": "text",
   "front": "Endothelium-dependent vasodilation pathway?",
   "back": "ACh → endothelial Ca²⁺ → NO synthase → ==NO (EDRF)== → smooth muscle relaxation",
   "extra": "ACh → <b>endothelial Ca²⁺ ↑ → eNOS → NO</b> → diffuses to smooth muscle → cGMP → relaxation",
   "img": [
    "files/slides/semio-cv-onsite/09.jpg"
   ]
  },
  {
   "id": "ak3153534",
   "type": "text",
   "front": "When is coronary (left) flow maximal?",
   "back": "Diastole",
   "extra": "In systole the contracting LV <b>squeezes intramural coronaries shut</b> → LV perfusion mainly in diastole (tachycardia ↓ coronary flow)",
   "img": [
    "files/slides/semio-cv-revision/15.jpg"
   ]
  },
  {
   "id": "ak3153536",
   "type": "text",
   "front": "Leaky (regurgitant) valve murmurs: mitral and aortic — systolic or diastolic?",
   "back": "==Mitral regurgitation: systolic==<br>Aortic regurgitation: diastolic",
   "extra": [
    [
     "Mitral regurgitation — systolic",
     "because in systole the <b>LV pushes blood back into the LA</b>"
    ],
    [
     "Aortic regurgitation — diastolic",
     "because in diastole <b>blood leaks back from the aorta</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-onsite/k25.jpg"
   ]
  },
  {
   "id": "ak3153538",
   "type": "text",
   "front": "Stenotic valve murmurs: aortic and mitral — systolic or diastolic?",
   "back": "Aortic stenosis: systolic<br>==Mitral stenosis: diastolic==",
   "extra": [
    [
     "Aortic stenosis — systolic",
     "because blood is <b>ejected through the narrow valve</b> in systole"
    ],
    [
     "Mitral stenosis — diastolic",
     "because the LV <b>fills through the narrow valve</b> in diastole"
    ]
   ],
   "img": [
    "files/slides/semio-cv-onsite/k25.jpg"
   ]
  },
  {
   "id": "ak3153540",
   "type": "text",
   "front": "S1 and S2 correspond to?",
   "back": "==S1: closure of mitral & tricuspid== (start of systole)<br>S2: closure of aortic & pulmonary (start of diastole)",
   "extra": [
    [
     "S1 'lub'",
     "because the <b>AV valves close</b> as ventricles contract"
    ],
    [
     "S2 'dub'",
     "because the <b>semilunar valves close</b> as ventricles relax"
    ]
   ],
   "img": [
    "files/slides/semio-cv-onsite/k13.jpg"
   ]
  },
  {
   "id": "ak3153542",
   "type": "text",
   "front": "4 auscultation foci?",
   "back": "Aortic, pulmonary, tricuspid, mitral",
   "extra": "Each valve is heard best <b>where its blood flow projects</b> on the chest wall, not over the valve itself",
   "img": [
    "files/slides/semio-cv-onsite/k19.jpg"
   ]
  },
  {
   "id": "ak3153544",
   "type": "text",
   "front": "Leading cause of death worldwide — and exception?",
   "back": "Cardiovascular disease (≈17.7 million deaths); in high-income countries ==cancer causes twice as many deaths==",
   "extra": "CVD kills most worldwide, but as <b>CV care improves in rich countries</b>, cancer has overtaken it there",
   "img": [
    "files/slides/semio-cv-revision/k29.jpg"
   ]
  },
  {
   "id": "ak3153546-c1",
   "type": "cloze",
   "k": 1,
   "front": "Over {{c1::70%}} of CVD worldwide is attributable to {{c2::modifiable}} risk factors",
   "extra": "Most CVD comes from risks we <b>can change</b> (BP, glucose, lipids, obesity, smoking) → <b>prevention works</b>"
  },
  {
   "id": "ak3153546-c2",
   "type": "cloze",
   "k": 2,
   "front": "Over {{c1::70%}} of CVD worldwide is attributable to {{c2::modifiable}} risk factors",
   "extra": "Most CVD comes from risks we <b>can change</b> (BP, glucose, lipids, obesity, smoking) → <b>prevention works</b>"
  },
  {
   "id": "ak3153549",
   "type": "text",
   "front": "Main modifiable CV risk factors?",
   "back": "==Hypertension==, diabetes, cholesterol, waist-to-hip ratio, tobacco, alcohol, poor diet, low physical activity, air pollution, depression",
   "extra": [
    [
     "Hypertension",
     "because of <b>pressure injury</b> to vessels and heart"
    ],
    [
     "Diabetes",
     "because of <b>glycation/endothelial damage</b>"
    ],
    [
     "Cholesterol",
     "because it <b>builds plaque</b>"
    ],
    [
     "Central obesity",
     "because of <b>metabolic syndrome</b>"
    ],
    [
     "Smoking",
     "because of <b>oxidative endothelial damage</b>"
    ],
    [
     "Diet, inactivity, alcohol, pollution, depression",
     "<b>behavioural/environmental</b> drivers"
    ]
   ]
  },
  {
   "id": "ak3153573",
   "type": "text",
   "front": "Why are heart murmurs heard?",
   "back": "Smooth (laminar) flow is silent; flow hitting an obstruction becomes ==turbulent== and makes sound. Most murmurs are from valve problems (adults and children)",
   "extra": "<b>Laminar flow is silent</b>; obstruction or backflow creates <b>turbulence</b>, heard as a murmur",
   "pp": true
  },
  {
   "id": "ak3153575",
   "type": "text",
   "front": "<b>Incompetent</b> (leaky) vs <b>stenotic</b> valve — definitions? (exam swaps them as a trap)",
   "back": "==Incompetent: doesn't close fully== → blood flows backward<br>Stenotic: narrowed, doesn't open fully → impedes forward flow",
   "extra": [
    [
     "",
     "Stenotic = <b>narrow, opens poorly</b> → forward flow blocked"
    ],
    [
     "",
     "Incompetent = <b>leaks, closes poorly</b> → backward flow"
    ],
    [
     "Trap",
     "the exam <b>swaps the two definitions</b>"
    ]
   ],
   "img": [
    "files/slides/semio-cv-onsite/k15.jpg",
    "files/slides/semio-cv-onsite/k17.jpg"
   ],
   "pp": true
  },
  {
   "id": "ak3153577",
   "type": "text",
   "front": "Mitral insufficiency — direction of flow and murmur timing?",
   "back": "LV → LA regurgitation; ==systolic murmur==",
   "extra": "In systole <b>LV pressure peaks</b> and the leaky mitral valve lets blood flow <b>back into the LA</b>",
   "img": [
    "files/slides/semio-cv-onsite/k20.jpg"
   ],
   "pp": true
  },
  {
   "id": "ak3153579",
   "type": "text",
   "front": "Risk factors for essential (primary) hypertension?",
   "back": "Old age, obesity, ==salt-heavy diet==, sedentary lifestyle",
   "extra": [
    [
     "Old age",
     "because <b>arteries stiffen</b>"
    ],
    [
     "Obesity",
     "because of <b>↑ volume and sympathetic tone</b>"
    ],
    [
     "Salt",
     "because it <b>expands blood volume</b>"
    ],
    [
     "Sedentary lifestyle",
     "because it worsens <b>weight and vascular function</b>"
    ]
   ],
   "pp": true
  }
 ]
};
  Object.keys(D).forEach(function (id) {
    var L = SINA.lectures[id]; if (!L) return;
    L.cards = (L.cards || []).filter(function (c) { return c && c.type === "image"; }).concat(D[id]);
  });
})();

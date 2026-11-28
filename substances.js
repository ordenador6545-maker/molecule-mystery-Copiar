const SUBSTANCES = [
  {
    id:'caffeine', name:'Cafeína', aliases:['cafeina','caffeine','1,3,7-trimetilxantina'], formula:'C₈H₁₀N₄O₂', cid:2519,
    family:'Alcaloide · Metilxantina', short:'Metilxantina',
    clues:[
      'Aparece de forma natural en granos de café, hojas de té y guaraná.',
      'Puede aumentar el estado de alerta y reducir temporalmente la sensación de somnolencia.',
      'Es un alcaloide del grupo de las metilxantinas.',
      'Antagoniza los receptores de adenosina A₁ y A₂A, modulando señales relacionadas con la somnolencia.',
      'Su fórmula molecular es C₈H₁₀N₄O₂.'
    ],
    mechanism:'Antagonista de los receptores de adenosina A₁ y A₂A.',
    explain:'Al bloquear receptores de adenosina, reduce parte de la señalización que favorece la somnolencia. La adenosina y sus receptores participan en la regulación del sueño y la actividad neuronal.',
    effect:'Mayor alerta y menor percepción de somnolencia; también puede producir nerviosismo o alteraciones del sueño.'
  },
  {
    id:'nicotine', name:'Nicotina', aliases:['nicotina','nicotine'], formula:'C₁₀H₁₄N₂', cid:89594,
    family:'Alcaloide · Piridínico', short:'Alcaloide',
    clues:[
      'Es un alcaloide que se encuentra de forma natural en la planta del tabaco.',
      'Puede generar dependencia y activar circuitos cerebrales relacionados con la recompensa.',
      'Pertenece al grupo de los alcaloides; su estructura contiene anillos de piridina y pirrolidina.',
      'Activa receptores nicotínicos de acetilcolina (nAChR), lo que puede facilitar la liberación de dopamina.',
      'Su fórmula molecular es C₁₀H₁₄N₂.'
    ],
    mechanism:'Agonista de los receptores nicotínicos de acetilcolina (nAChR).',
    explain:'La nicotina se une a receptores que normalmente responden a la acetilcolina. Su activación modifica la actividad de circuitos neuronales y puede aumentar la señal dopaminérgica asociada al refuerzo.',
    effect:'Estimulación y activación de circuitos de recompensa; tiene un elevado potencial de dependencia.'
  },
  {
    id:'thc', name:'Δ⁹-THC', aliases:['thc','delta9-thc','delta 9 thc','tetrahidrocannabinol','tetrahidrocanabinol','dronabinol'], formula:'C₂₁H₃₀O₂', cid:16078,
    family:'Fitocannabinoide · Cannabinoide', short:'Fitocannabinoide',
    clues:[
      'Es uno de los principales compuestos psicoactivos de la planta Cannabis sativa.',
      'Puede alterar la memoria a corto plazo, la percepción y la coordinación.',
      'Pertenece al grupo de los fitocannabinoides.',
      'Actúa como agonista parcial de los receptores cannabinoides CB₁ y CB₂; CB₁ es abundante en el sistema nervioso central.',
      'Su fórmula molecular es C₂₁H₃₀O₂.'
    ],
    mechanism:'Agonista parcial de los receptores cannabinoides CB₁ y CB₂.',
    explain:'El receptor CB₁ es especialmente abundante en el sistema nervioso central. La activación de los receptores cannabinoides modula la liberación presináptica de neurotransmisores y contribuye a sus efectos cognitivos y perceptivos.',
    effect:'Puede modificar memoria, percepción, coordinación, apetito y estado de ánimo.'
  },
  {
    id:'cocaine', name:'Cocaína', aliases:['cocaina','cocaine','benzoilmetilecgonina'], formula:'C₁₇H₂₁NO₄', cid:446220,
    family:'Alcaloide · Tropano', short:'Alcaloide tropánico',
    clues:[
      'Es un alcaloide obtenido de las hojas de un arbusto originario de Sudamérica.',
      'Es un potente estimulante del sistema nervioso central y también tiene propiedades anestésicas locales.',
      'Pertenece al grupo de los alcaloides tropánicos.',
      'Bloquea los transportadores de dopamina, noradrenalina y serotonina (DAT, NET y SERT), reduciendo su recaptación.',
      'Su fórmula molecular es C₁₇H₂₁NO₄.'
    ],
    mechanism:'Inhibidor de los transportadores de monoaminas DAT, NET y SERT.',
    explain:'Al bloquear la recaptación de dopamina, noradrenalina y serotonina, aumenta la disponibilidad extracelular de estas monoaminas. También bloquea canales de sodio, lo que explica su acción anestésica local.',
    effect:'Estimulación intensa; puede aumentar la frecuencia cardiaca y la presión arterial y conlleva riesgos cardiovasculares y neurológicos.'
  },
  {
    id:'mdma', name:'MDMA', aliases:['mdma','extasis','éxtasis','3,4-metilendioximetanfetamina','3,4-methylenedioxymethamphetamine'], formula:'C₁₁H₁₅NO₂', cid:1615,
    family:'Fenetilamina sustituida · Entactógeno', short:'Fenetilamina',
    clues:[
      'También se conoce popularmente con el nombre de éxtasis.',
      'Se asocia a cambios en el estado de ánimo, la percepción social y la temperatura corporal.',
      'Es una fenetilamina sustituida, relacionada estructuralmente con las anfetaminas.',
      'Actúa como sustrato del transportador de serotonina (SERT) y favorece el transporte inverso, elevando la serotonina extracelular.',
      'Su fórmula molecular es C₁₁H₁₅NO₂.'
    ],
    mechanism:'Sustrato de transportadores de monoaminas; destaca su acción sobre SERT y la liberación de serotonina.',
    explain:'La MDMA interactúa con transportadores de serotonina, noradrenalina y dopamina. Su acción sobre SERT favorece un aumento marcado de serotonina extracelular; también puede alterar la termorregulación.',
    effect:'Cambios en el estado de ánimo y la sociabilidad; puede producir hipertermia y otros efectos adversos graves.'
  },
  {
    id:'amphetamine', name:'Anfetamina', aliases:['anfetamina','amphetamine','amfetamina'], formula:'C₉H₁₃N', cid:3007,
    family:'Fenetilamina · Estimulante', short:'Fenetilamina',
    clues:[
      'Algunos medicamentos prescritos para el TDAH contienen esta molécula o sus sales.',
      'Es un estimulante del sistema nervioso central.',
      'Pertenece a la familia de las fenetilaminas.',
      'Aumenta la señalización de dopamina y noradrenalina al interactuar con DAT/NET y favorecer la liberación de monoaminas.',
      'Su fórmula molecular es C₉H₁₃N.'
    ],
    mechanism:'Favorece la liberación de monoaminas e interactúa con transportadores como DAT y NET.',
    explain:'La anfetamina puede actuar como sustrato de transportadores de monoaminas y alterar el almacenamiento vesicular, aumentando la disponibilidad de dopamina y noradrenalina. Existen usos médicos regulados para determinadas formulaciones.',
    effect:'Aumento de alerta y actividad; puede afectar al sueño, apetito y función cardiovascular.'
  },
  {
    id:'ketamine', name:'Ketamina', aliases:['ketamina','ketamine','cetamina'], formula:'C₁₃H₁₆ClNO', cid:3821,
    family:'Arilciclohexilamina · Disociativo', short:'Arilciclohexilamina',
    clues:[
      'Se desarrolló como anestésico y todavía se utiliza en medicina bajo supervisión profesional.',
      'Puede producir analgesia y un estado disociativo, con cambios en la percepción del entorno.',
      'Pertenece a la familia de las arilciclohexilaminas.',
      'Es un antagonista no competitivo de los receptores NMDA del glutamato.',
      'Su fórmula molecular es C₁₃H₁₆ClNO.'
    ],
    mechanism:'Antagonista no competitivo de los receptores NMDA del glutamato.',
    explain:'Al reducir la actividad de receptores NMDA, modula la neurotransmisión glutamatérgica. Su farmacología es compleja y sus efectos dependen de la dosis, el contexto clínico y otros factores.',
    effect:'Anestesia y analgesia en contextos médicos; puede causar disociación y alteraciones perceptivas.'
  },
  {
    id:'morphine', name:'Morfina', aliases:['morfina','morphine'], formula:'C₁₇H₁₉NO₃', cid:5288826,
    family:'Alcaloide · Opiáceo', short:'Alcaloide opiáceo',
    clues:[
      'Es un alcaloide natural presente en el opio de la adormidera (Papaver somniferum).',
      'Se emplea en medicina para tratar determinados casos de dolor intenso.',
      'Pertenece al grupo de los alcaloides opiáceos.',
      'Actúa principalmente como agonista de los receptores opioides μ (mu).',
      'Su fórmula molecular es C₁₇H₁₉NO₃.'
    ],
    mechanism:'Agonista principalmente de los receptores opioides μ (mu).',
    explain:'La activación de receptores μ reduce la transmisión nociceptiva y modifica la percepción del dolor. También puede deprimir centros respiratorios y producir tolerancia y dependencia.',
    effect:'Analgesia; entre sus riesgos importantes se encuentran la sedación y la depresión respiratoria.'
  },
  {
    id:'psilocybin', name:'Psilocibina', aliases:['psilocibina','psilocybin','psilocibine'], formula:'C₁₂H₁₇N₂O₄P', cid:10624,
    family:'Triptamina · Alcaloide indólico', short:'Triptamina',
    clues:[
      'Se encuentra de forma natural en determinadas especies de hongos.',
      'En el organismo se transforma en otra molécula que participa directamente en sus efectos perceptivos.',
      'Pertenece al grupo de las triptaminas.',
      'Su metabolito activo, la psilocina, actúa principalmente sobre receptores serotoninérgicos 5-HT₂A.',
      'Su fórmula molecular es C₁₂H₁₇N₂O₄P.'
    ],
    mechanism:'Profármaco convertido en psilocina, agonista principalmente de receptores 5-HT₂A.',
    explain:'La psilocibina se desfosforila en el organismo y da lugar a psilocina. Esta molécula interactúa con receptores serotoninérgicos, especialmente 5-HT₂A, relacionados con sus efectos perceptivos.',
    effect:'Alteraciones de la percepción, el pensamiento y la experiencia sensorial.'
  },
  {
    id:'lsd', name:'LSD', aliases:['lsd','dietilamida del acido lisergico','dietilamida del ácido lisérgico','lysergic acid diethylamide','lsd-25'], formula:'C₂₀H₂₅N₃O', cid:5761,
    family:'Ergolina · Psicodélico clásico', short:'Ergolina',
    clues:[
      'Su historia química está relacionada con compuestos derivados del cornezuelo del centeno.',
      'Puede producir alteraciones intensas de la percepción y de la experiencia sensorial.',
      'Pertenece a la familia de las ergolinas.',
      'Sus efectos psicodélicos se relacionan principalmente con la activación de receptores serotoninérgicos 5-HT₂A.',
      'Su fórmula molecular es C₂₀H₂₅N₃O.'
    ],
    mechanism:'Agonista/agonista parcial de receptores serotoninérgicos; destaca 5-HT₂A.',
    explain:'El LSD interactúa con varios receptores serotoninérgicos y otros sistemas; la señalización 5-HT₂A tiene un papel central en sus efectos psicodélicos. Su acción no se limita a una única diana molecular.',
    effect:'Cambios marcados en percepción, pensamiento y procesamiento sensorial.'
  }
];

module.exports = { SUBSTANCES };

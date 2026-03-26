-- MedQuiz Seed Data — ~70 muscles with anatomically correct Latin terms

INSERT INTO muscles (id, name_en, origo_la, insertio_la, functio, region) VALUES

-- ARM / SHOULDER
(1,  'Biceps brachii',        'Tuberculum supraglenoidale scapulae, processus coracoideus scapulae', 'Tuberositas radii, aponeurosis musculi bicipitis brachii',           'Flexio antebrachii, supinatio antebrachii',               'arm'),
(2,  'Triceps brachii',       'Tuberculum infraglenoidale scapulae, facies posterior humeri',        'Olecranon ulnae',                                                    'Extensio antebrachii',                                   'arm'),
(3,  'Brachialis',            'Facies anterior humeri (pars inferior)',                              'Tuberositas ulnae, processus coronoideus ulnae',                      'Flexio antebrachii',                                     'arm'),
(4,  'Brachioradialis',       'Crista supracondylaris lateralis humeri',                             'Processus styloideus radii',                                          'Flexio antebrachii',                                     'arm'),
(5,  'Coracobrachialis',      'Processus coracoideus scapulae',                                     'Facies medialis humeri (margo medialis)',                              'Flexio et adductio brachii',                             'arm'),
(6,  'Deltoideus',            'Spina scapulae, acromion, clavicula (pars lateralis)',                'Tuberositas deltoidea humeri',                                        'Abductio, flexio et extensio brachii',                   'arm'),
(7,  'Subscapularis',         'Fossa subscapularis scapulae',                                       'Tuberculum minus humeri',                                             'Rotatio interna brachii, adductio brachii',              'arm'),
(8,  'Supraspinatus',         'Fossa supraspinata scapulae',                                        'Tuberculum majus humeri (facies superior)',                            'Abductio brachii (initiation)',                          'arm'),
(9,  'Infraspinatus',         'Fossa infraspinata scapulae',                                        'Tuberculum majus humeri (facies media)',                               'Rotatio externa brachii',                                'arm'),
(10, 'Teres minor',           'Margo lateralis scapulae (facies posterior)',                         'Tuberculum majus humeri (facies inferior)',                            'Rotatio externa brachii, adductio brachii',              'arm'),
(11, 'Teres major',           'Angulus inferior scapulae',                                          'Crista tuberculi minoris humeri',                                     'Adductio et rotatio interna brachii',                    'arm'),

-- CHEST
(12, 'Pectoralis major',      'Clavicula (pars medialis), sternum, cartilagines costales I–VI',      'Crista tuberculi majoris humeri',                                     'Adductio, rotatio interna et flexio brachii',            'chest'),
(13, 'Pectoralis minor',      'Costa III–V (facies anterior)',                                       'Processus coracoideus scapulae',                                      'Depressio et protractio scapulae',                       'chest'),
(14, 'Serratus anterior',     'Costa I–IX (facies lateralis)',                                       'Margo medialis scapulae (facies costalis)',                            'Protractio et rotatio scapulae',                         'chest'),
(15, 'Subclavius',            'Costa I (cartilago costae primae)',                                   'Sulcus subclavius claviculae',                                        'Depressio claviculae, stabilisatio articulationis sternoclavicularis', 'chest'),

-- BACK
(16, 'Trapezius',             'Protuberantia occipitalis externa, ligamentum nuchae, processus spinosi C7–T12', 'Spina scapulae, acromion, clavicula (pars lateralis)',   'Retractio, elevatio et depressio scapulae',              'back'),
(17, 'Latissimus dorsi',      'Processus spinosi T7–L5, crista iliaca, costa IX–XII',                'Crista tuberculi minoris humeri',                                     'Adductio, extensio et rotatio interna brachii',          'back'),
(18, 'Rhomboideus major',     'Processus spinosi T2–T5',                                             'Margo medialis scapulae (inferior angulus)',                          'Retractio et elevatio scapulae',                         'back'),
(19, 'Rhomboideus minor',     'Processus spinosi C7–T1, ligamentum nuchae',                          'Margo medialis scapulae (spina scapulae)',                            'Retractio scapulae',                                     'back'),
(20, 'Levator scapulae',      'Processus transversi C1–C4',                                         'Angulus superior scapulae',                                           'Elevatio scapulae, inclinatio lateralis cervicis',       'back'),
(21, 'Erector spinae',        'Crista sacralis mediana, crista iliaca, processus spinosi lumbales',  'Costae, processus transversi et spinosi vertebrarum, os occipitale',  'Extensio et inclinatio lateralis columnae vertebralis',   'back'),
(22, 'Multifidus',            'Sacrum, processus mammillares lumbales, processus transversi thoracici', 'Processus spinosi vertebrae supra (2–4 segmenta)',               'Stabilisatio et extensio columnae vertebralis',          'back'),
(23, 'Quadratus lumborum',    'Crista iliaca (labium internum)',                                     'Costa XII, processus costales vertebrarum L1–L4',                     'Inclinatio lateralis trunci, depressio costae XII',       'back'),

-- NECK
(24, 'Sternocleidomastoideus', 'Manubrium sterni, clavicula (pars medialis)',                        'Processus mastoideus ossis temporalis, linea nuchalis superior',      'Rotatio et flexio lateralis capitis, flexio cervicis',   'neck'),
(25, 'Scalenus anterior',     'Tubercula anteriora processuum transversorum C3–C6',                  'Tuberculum musculi scaleni anterioris costae I',                      'Elevatio costae I, flexio lateralis cervicis',           'neck'),
(26, 'Scalenus medius',       'Tubercula posteriora processuum transversorum C2–C7',                 'Costa I (posterior sulcum arteriae subclaviae)',                      'Elevatio costae I, flexio lateralis cervicis',           'neck'),
(27, 'Scalenus posterior',    'Tubercula posteriora processuum transversorum C5–C7',                 'Costa II (facies externa)',                                           'Elevatio costae II, flexio lateralis cervicis',          'neck'),
(28, 'Splenius capitis',      'Ligamentum nuchae, processus spinosi C7–T3',                         'Processus mastoideus, linea nuchalis superior (pars lateralis)',      'Extensio et rotatio ipsilateralis capitis',              'neck'),
(29, 'Semispinalis capitis',  'Processus transversi C7–T6',                                         'Os occipitale (inter lineae nuchales)',                               'Extensio et rotatio contralateralis capitis',            'neck'),

-- CORE / ABDOMEN
(30, 'Rectus abdominis',      'Crista pubica, symphysis pubica',                                    'Processus xiphoideus, cartilagines costales V–VII',                   'Flexio trunci, compressio abdominis',                    'core'),
(31, 'Obliquus externus abdominis', 'Facies externa costarum V–XII',                                'Crista iliaca (labium externum), ligamentum inguinale, linea alba',   'Rotatio contralateralis trunci, flexio trunci',          'core'),
(32, 'Obliquus internus abdominis', 'Fascia thoracolumbalis, crista iliaca, ligamentum inguinale',  'Cartilagines costales X–XII, linea alba',                             'Rotatio ipsilateralis trunci, flexio trunci',            'core'),
(33, 'Transversus abdominis', 'Fascia thoracolumbalis, crista iliaca, cartilagines costales VII–XII', 'Linea alba, crista pubica',                                        'Compressio abdominis, stabilisatio trunci',              'core'),
(34, 'Diaphragma',            'Processus xiphoideus, cartilagines costales VI–XII, vertebrae L1–L3', 'Centrum tendineum diaphragmatis',                                    'Inspiratio (musculus principalis respirationis)',         'core'),

-- GLUTEAL / HIP
(35, 'Gluteus maximus',       'Facies glutea ossis ilii, os sacrum, os coccygis, ligamentum sacrotuberale', 'Tuberositas glutea femoris, tractus iliotibialis',            'Extensio et rotatio externa coxae',                      'leg'),
(36, 'Gluteus medius',        'Facies glutea ossis ilii (inter lineas gluteas anteriorem et posteriorem)', 'Trochanter major femoris (facies lateralis)',                 'Abductio et rotatio interna coxae',                      'leg'),
(37, 'Gluteus minimus',       'Facies glutea ossis ilii (inter lineas gluteas anteriorem et inferiorem)', 'Trochanter major femoris (facies anterior)',                  'Abductio et rotatio interna coxae',                      'leg'),
(38, 'Piriformis',            'Facies pelvica ossis sacri',                                          'Trochanter major femoris (apex)',                                     'Rotatio externa et abductio coxae',                      'leg'),
(39, 'Iliopsoas',             'Fossa iliaca, processus costales L1–L5, corpus vertebrae T12–L4',     'Trochanter minor femoris',                                           'Flexio coxae, rotatio externa femoris',                  'leg'),
(40, 'Tensor fasciae latae',  'Spina iliaca anterior superior, crista iliaca (pars anterior)',        'Tractus iliotibialis tibiae',                                         'Abductio, flexio et rotatio interna coxae',              'leg'),

-- THIGH — QUADRICEPS
(41, 'Rectus femoris',        'Spina iliaca anterior inferior, sulcus supraacetabularis',             'Tuberositas tibiae (via ligamentum patellae)',                         'Extensio genus, flexio coxae',                           'leg'),
(42, 'Vastus lateralis',      'Trochanter major femoris, linea aspera femoris (labium laterale)',     'Tuberositas tibiae (via patella et ligamentum patellae)',              'Extensio genus',                                         'leg'),
(43, 'Vastus medialis',       'Linea intertrochanterica, linea aspera femoris (labium mediale)',      'Tuberositas tibiae (via patella et ligamentum patellae)',              'Extensio genus',                                         'leg'),
(44, 'Vastus intermedius',    'Facies anterior et lateralis corporis femoris',                        'Tuberositas tibiae (via patella et ligamentum patellae)',              'Extensio genus',                                         'leg'),

-- THIGH — HAMSTRINGS
(45, 'Biceps femoris',        'Tuber ischiadicum, linea aspera femoris (caput breve)',                'Caput fibulae, condylus lateralis tibiae',                            'Flexio genus, extensio coxae, rotatio externa cruris',   'leg'),
(46, 'Semitendinosus',        'Tuber ischiadicum',                                                   'Facies medialis tibiae (pes anserinus)',                               'Flexio genus, extensio coxae, rotatio interna cruris',   'leg'),
(47, 'Semimembranosus',       'Tuber ischiadicum',                                                   'Condylus medialis tibiae (facies posterior)',                          'Flexio genus, extensio coxae, rotatio interna cruris',   'leg'),

-- THIGH — ADDUCTORS
(48, 'Adductor longus',       'Corpus ossis pubis (anterior, inter tuberculum pubicum et symphysim)', 'Linea aspera femoris (labium mediale, pars media)',                   'Adductio et flexio coxae',                               'leg'),
(49, 'Adductor brevis',       'Corpus et ramus inferior ossis pubis',                                'Linea aspera femoris (labium mediale, pars proximal)',                 'Adductio et flexio coxae',                               'leg'),
(50, 'Adductor magnus',       'Ramus inferior ossis pubis, ramus ossis ischii, tuber ischiadicum',   'Linea aspera femoris, tuberculum adductorium femoris',                'Adductio coxae, extensio coxae (pars posterior)',         'leg'),
(51, 'Gracilis',              'Ramus inferior ossis pubis, ramus ossis ischii',                      'Facies medialis tibiae (pes anserinus)',                               'Adductio coxae, flexio et rotatio interna genus',         'leg'),
(52, 'Pectineus',             'Pecten ossis pubis, ramus superior ossis pubis',                      'Linea pectinea femoris',                                              'Adductio et flexio coxae',                               'leg'),

-- LEG — CALF
(53, 'Gastrocnemius',         'Condylus medialis et lateralis femoris (facies posterior)',             'Calcaneus (tuber calcanei) via tendo calcaneus (Achillis)',            'Plantarflexio pedis, flexio genus',                      'leg'),
(54, 'Soleus',                'Caput fibulae, linea musculi solei tibiae',                            'Calcaneus (tuber calcanei) via tendo calcaneus (Achillis)',            'Plantarflexio pedis',                                    'leg'),
(55, 'Plantaris',             'Linea supracondylaris lateralis femoris',                              'Calcaneus (medial aspect, via tendo calcaneus)',                       'Plantarflexio pedis, flexio genus (weak)',               'leg'),
(56, 'Tibialis anterior',     'Condylus lateralis tibiae, facies lateralis tibiae (superior 2/3)',    'Os cuneiforme mediale, metatarsale I (basis)',                         'Dorsiflexio et supinatio pedis',                         'leg'),
(57, 'Tibialis posterior',    'Membrana interossea, facies posterior tibiae et fibulae',              'Tuberositas ossis navicularis, ossa cuneiformia, metatarsale II–IV',   'Plantarflexio et supinatio pedis',                       'leg'),
(58, 'Peroneus longus',       'Caput fibulae, facies lateralis fibulae (superior 2/3)',               'Os cuneiforme mediale, metatarsale I (plantare)',                      'Plantarflexio et pronatio pedis',                        'leg'),
(59, 'Peroneus brevis',       'Facies lateralis fibulae (inferior 2/3)',                              'Tuberositas ossis metatarsalis V',                                     'Plantarflexio et pronatio pedis',                        'leg'),
(60, 'Extensor digitorum longus', 'Condylus lateralis tibiae, facies anterior fibulae',              'Dorsum digitorum II–V pedis (via expansiones dorsales)',               'Dorsiflexio pedis, extensio digitorum II–V',             'leg'),
(61, 'Flexor digitorum longus', 'Facies posterior tibiae (medial, below linea musculi solei)',        'Bases phalangium distalium digitorum II–V pedis',                     'Plantarflexio pedis, flexio digitorum II–V',             'leg'),
(62, 'Extensor hallucis longus', 'Facies anterior fibulae (pars media), membrana interossea',        'Basis phalangis distalis hallucis',                                   'Extensio hallucis, dorsiflexio pedis',                   'leg'),
(63, 'Flexor hallucis longus',   'Facies posterior fibulae (inferior 2/3)',                          'Basis phalangis distalis hallucis',                                   'Flexio hallucis, plantarflexio pedis',                   'leg'),

-- FOREARM
(64, 'Pronator teres',        'Epicondylus medialis humeri, processus coronoideus ulnae',             'Facies lateralis radii (tuberositas pronatoria)',                      'Pronatio et flexio antebrachii',                         'arm'),
(65, 'Flexor carpi radialis', 'Epicondylus medialis humeri',                                         'Basis ossis metacarpalis II et III',                                  'Flexio et abductio manus',                               'arm'),
(66, 'Flexor carpi ulnaris',  'Epicondylus medialis humeri, olecranon et margo posterior ulnae',      'Os pisiforme, hamulus ossis hamati, basis metacarpalis V',             'Flexio et adductio manus',                               'arm'),
(67, 'Extensor carpi radialis longus', 'Crista supracondylaris lateralis humeri',                    'Basis ossis metacarpalis II',                                         'Extensio et abductio manus',                             'arm'),
(68, 'Extensor carpi ulnaris', 'Epicondylus lateralis humeri, margo posterior ulnae',                'Basis ossis metacarpalis V',                                          'Extensio et adductio manus',                             'arm'),
(69, 'Supinator',             'Epicondylus lateralis humeri, crista musculi supinatoris ulnae',       'Facies anterior et lateralis radii (proximal third)',                  'Supinatio antebrachii',                                  'arm'),
(70, 'Pronator quadratus',    'Facies anterior ulnae (pars distalis)',                               'Facies anterior radii (pars distalis)',                                'Pronatio antebrachii',                                   'arm');

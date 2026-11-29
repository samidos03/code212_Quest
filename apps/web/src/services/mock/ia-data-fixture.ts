/**
 * Contenu du parcours IA & Data Science pour le mode mock.
 *
 * Mêmes textes, ordre et QCM que apps/api/database/seeders/IaDataPathContent.php.
 * Les identifiants suivent ceux du parcours Full-Stack (modules 4 à 6,
 * chapitres et QCM 9 à 17, quêtes finales 14 à 16) pour rester uniques.
 */
import type { MockModule } from './fullstack-fixture'

export const IA_DATA_PATH_ID = 2

/** Quêtes finales des modules, ajoutées au catalogue de quêtes du mock. */
export const iaDataFinalQuests = [
  {
    "id": 14,
    "code": "Q-IA-001",
    "title": "Quête finale : Bibliothèque de prompts évaluée",
    "difficulty": "intermediaire",
    "xp": 160,
    "minutes": 75,
    "description": "Quête finale du Module 1 : Construisez 5 prompts réutilisables pour un cas d’usage du centre, testez-les et notez chaque réponse avec une grille d’évaluation.",
    "stepTitle": "Livrable final : 5 prompts testés et leur grille",
    "stepDescription": "Critères de réussite explicites : 1. Chaque prompt précise rôle, contexte, consigne et format de sortie. 2. Au moins un prompt utilise des exemples (few-shot). 3. Une grille note chaque réponse (exactitude, format, sources) et montre une itération d’amélioration. Livrable attendu : Document ou dépôt avec les prompts, les réponses obtenues et la grille remplie."
  },
  {
    "id": 15,
    "code": "Q-IA-002",
    "title": "Quête finale : Analyse exploratoire d’un jeu de données",
    "difficulty": "intermediaire",
    "xp": 180,
    "minutes": 90,
    "description": "Quête finale du Module 2 : Nettoyez un jeu de données réel avec Pandas, décrivez-le avec des statistiques adaptées et défendez une recommandation avec un graphique honnête.",
    "stepTitle": "Livrable final : Notebook d’analyse exploratoire",
    "stepDescription": "Critères de réussite explicites : 1. Valeurs manquantes, doublons et types traités et justifiés. 2. Statistiques descriptives choisies selon la distribution (moyenne ou médiane). 3. Un graphique lisible (axes nommés, échelle honnête) qui soutient une recommandation, sans confondre corrélation et causalité. Livrable attendu : Notebook Jupyter ou script Python et sa synthèse en 10 lignes."
  },
  {
    "id": 16,
    "code": "Q-IA-003",
    "title": "Quête finale : Modèle évalué et fiche modèle",
    "difficulty": "avance",
    "xp": 200,
    "minutes": 120,
    "description": "Quête finale du Module 3 : Entraînez un modèle de classification, évaluez-le sur des données de test et rédigez la fiche qui encadre son usage.",
    "stepTitle": "Livrable final : Modèle, métriques et fiche modèle",
    "stepDescription": "Critères de réussite explicites : 1. Séparation entraînement/test faite avant tout réglage. 2. Matrice de confusion, précision et rappel commentés au regard du cas d’usage. 3. Fiche modèle : données utilisées, limites, biais vérifiés, données personnelles et plan de suivi. Livrable attendu : Code d’entraînement, résultats et fiche modèle en Markdown."
  }
]

export const iaDataModules: MockModule[] = [
  {
    "id": 4,
    "order": 1,
    "title": "Module 1 : Prompting & Modèles de langage",
    "description": "Comprendre comment un LLM produit ses réponses, écrire des prompts structurés et les évaluer avec méthode.",
    "finalQuest": {
      "id": 14,
      "code": "Q-IA-001",
      "title": "Quête finale : Bibliothèque de prompts évaluée",
      "description": "Quête finale du Module 1 : Construisez 5 prompts réutilisables pour un cas d’usage du centre, testez-les et notez chaque réponse avec une grille d’évaluation.",
      "stepId": 1,
      "xp": 160,
      "germs": 32
    },
    "lessons": [
      {
        "id": 9,
        "title": "Comprendre un modèle de langage (LLM)",
        "summary": "Savoir ce qu’un LLM fait vraiment pour anticiper ses forces et ses erreurs.",
        "keyPoints": [
          "Un LLM prédit le jeton (token) suivant le plus probable à partir du texte déjà fourni.",
          "La fenêtre de contexte limite la quantité de texte que le modèle peut prendre en compte en une fois.",
          "Une hallucination est une réponse plausible mais fausse : le modèle ne vérifie pas les faits.",
          "La température règle la part d’aléatoire : basse pour des réponses stables, haute pour varier."
        ],
        "content": "Un modèle de langage ne consulte pas une base de faits : il génère du texte jeton par jeton en choisissant des suites probables. C’est pour cela qu’il rédige très bien, mais peut inventer une référence ou un chiffre avec assurance. Tout ce qu’il « sait » d’une conversation tient dans sa fenêtre de contexte.",
        "exampleCode": "# Pseudo-code : chaque fournisseur d’API a son SDK, les réglages sont les mêmes.\nreponse = llm.generer(\n    prompt=\"Explique la régression linéaire en 3 phrases.\",\n    max_tokens=300,    # longueur maximale de la réponse\n    temperature=0.2,   # réponses plus stables\n)\nprint(reponse.texte)\n\n# La clé d’API est lue dans une variable d’environnement, jamais écrite dans le code.",
        "exampleExplanation": "max_tokens borne la longueur de la réponse et une température basse limite les variations d’un appel à l’autre. La clé d’API reste dans l’environnement, jamais dans le code.",
        "order": 1,
        "durationMinutes": 15,
        "exercises": [
          {
            "id": 9,
            "title": "Quiz : Fonctionnement d’un LLM",
            "order": 1,
            "pool": [
              {
                "id": "q1",
                "question": "Que fait un modèle de langage quand il génère une réponse ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Il cherche la réponse exacte dans une base de données"
                  },
                  {
                    "id": "b",
                    "label": "Il prédit le jeton suivant le plus probable, puis recommence"
                  },
                  {
                    "id": "c",
                    "label": "Il exécute un programme écrit à l’avance pour chaque question"
                  },
                  {
                    "id": "d",
                    "label": "Il copie la page web la plus proche"
                  }
                ],
                "correct": "b",
                "explanation": "Un LLM génère son texte jeton par jeton à partir de probabilités."
              },
              {
                "id": "q2",
                "question": "Un LLM cite un article scientifique qui n’existe pas. Comment appelle-t-on ce phénomène ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Un surapprentissage"
                  },
                  {
                    "id": "b",
                    "label": "Une hallucination"
                  },
                  {
                    "id": "c",
                    "label": "Une fuite de données"
                  },
                  {
                    "id": "d",
                    "label": "Une injection SQL"
                  }
                ],
                "correct": "b",
                "explanation": "Une hallucination est une réponse plausible mais fausse : il faut vérifier les faits."
              },
              {
                "id": "q3",
                "question": "Vous voulez des réponses stables et répétables pour un même prompt. Quel réglage choisir ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Une température basse"
                  },
                  {
                    "id": "b",
                    "label": "Une température très haute"
                  },
                  {
                    "id": "c",
                    "label": "Un max_tokens à 1"
                  },
                  {
                    "id": "d",
                    "label": "Retirer le message utilisateur"
                  }
                ],
                "correct": "a",
                "explanation": "Une température basse réduit l’aléatoire dans le choix des jetons."
              }
            ]
          }
        ]
      },
      {
        "id": 10,
        "title": "Anatomie d’un prompt efficace",
        "summary": "Structurer une demande pour obtenir une réponse précise et au bon format.",
        "keyPoints": [
          "Le rôle cadre le point de vue attendu (ex : « tu es formateur en data »).",
          "Le contexte donne les informations que le modèle ne peut pas deviner.",
          "La consigne dit précisément quoi faire, avec des contraintes vérifiables.",
          "Le format de sortie (liste, JSON, tableau) rend la réponse exploitable directement.",
          "Des exemples (few-shot) montrent le résultat attendu mieux qu’une longue explication."
        ],
        "content": "Un bon prompt ressemble à une consigne donnée à un collègue qui ne connaît pas votre projet. Plus le contexte, la tâche et le format sont explicites, moins le modèle doit deviner, et plus la réponse est fiable et facile à vérifier.",
        "exampleCode": "Rôle : tu es formateur au Centre CODE212.\nContexte : des apprenants débutants en Python préparent un quiz sur Pandas.\nConsigne : propose 3 questions à choix multiple sur dropna() et fillna().\nContraintes : 4 options par question, une seule bonne réponse, niveau débutant.\nFormat : JSON { \"questions\": [ { \"question\", \"options\", \"correct\" } ] }\n\nExemple attendu :\n{ \"question\": \"Que fait df.dropna() ?\", \"options\": [\"...\"], \"correct\": \"b\" }",
        "exampleExplanation": "Chaque bloc répond à une question que le modèle se poserait : qui suis-je, pour qui, quoi produire, avec quelles limites et sous quelle forme.",
        "order": 2,
        "durationMinutes": 20,
        "exercises": [
          {
            "id": 10,
            "title": "Quiz : Structure d’un prompt",
            "order": 1,
            "pool": [
              {
                "id": "q1",
                "question": "Quel élément du prompt rend la réponse directement exploitable par un programme ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Le rôle"
                  },
                  {
                    "id": "b",
                    "label": "Le format de sortie (ex : JSON)"
                  },
                  {
                    "id": "c",
                    "label": "La politesse"
                  },
                  {
                    "id": "d",
                    "label": "La longueur du prompt"
                  }
                ],
                "correct": "b",
                "explanation": "Imposer un format de sortie permet de lire la réponse sans retouche."
              },
              {
                "id": "q2",
                "question": "Comment s’appelle la technique qui consiste à donner un ou plusieurs exemples de réponse attendue dans le prompt ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Le fine-tuning"
                  },
                  {
                    "id": "b",
                    "label": "Le few-shot prompting"
                  },
                  {
                    "id": "c",
                    "label": "Le web scraping"
                  },
                  {
                    "id": "d",
                    "label": "La tokenisation"
                  }
                ],
                "correct": "b",
                "explanation": "Le few-shot montre le résultat attendu par l’exemple."
              },
              {
                "id": "q3",
                "question": "Le modèle répond hors sujet car il ignore le public visé. Que faut-il ajouter au prompt ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Du contexte sur le public et l’usage"
                  },
                  {
                    "id": "b",
                    "label": "Des majuscules"
                  },
                  {
                    "id": "c",
                    "label": "Une température plus haute"
                  },
                  {
                    "id": "d",
                    "label": "Rien, il faut relancer la même question"
                  }
                ],
                "correct": "a",
                "explanation": "Le contexte fournit au modèle ce qu’il ne peut pas deviner."
              }
            ]
          }
        ]
      },
      {
        "id": 11,
        "title": "Évaluer et itérer sur ses prompts",
        "summary": "Mesurer la qualité des réponses et améliorer un prompt avec méthode plutôt qu’au hasard.",
        "keyPoints": [
          "Une grille d’évaluation fixe les critères avant de lire les réponses (exactitude, format, ton).",
          "On teste un prompt sur plusieurs cas, pas sur un seul exemple réussi.",
          "On change un seul élément à la fois pour savoir ce qui améliore le résultat.",
          "Les faits, chiffres et sources produits par le modèle se vérifient toujours."
        ],
        "content": "Un prompt n’est jamais bon « par impression ». On prépare quelques cas de test représentatifs, on note chaque réponse avec la même grille, puis on modifie le prompt une variable à la fois. On garde une trace des versions pour pouvoir revenir en arrière.",
        "exampleCode": "cas_de_test = [\n    \"Explique un dataframe à un lycéen\",\n    \"Explique un dataframe à un développeur Java\",\n    \"Explique un dataframe en arabe darija\",\n]\n\ngrille = {\"exactitude\": 0, \"format\": 0, \"adaptation_public\": 0}  # notes de 0 à 2\n\nfor cas in cas_de_test:\n    reponse = appeler_modele(prompt_v2, cas)\n    print(cas, \"->\", reponse[:80])\n    # noter chaque critère, puis comparer avec prompt_v1",
        "exampleExplanation": "Les mêmes cas et la même grille servent pour la version 1 et la version 2 du prompt : la comparaison devient objective.",
        "order": 3,
        "durationMinutes": 20,
        "exercises": [
          {
            "id": 11,
            "title": "Quiz : Évaluation des prompts",
            "order": 1,
            "pool": [
              {
                "id": "q1",
                "question": "Vous voulez savoir si une modification du prompt améliore les réponses. Quelle méthode est la plus fiable ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Tester une seule fois et garder si c’est bien"
                  },
                  {
                    "id": "b",
                    "label": "Changer plusieurs éléments en même temps"
                  },
                  {
                    "id": "c",
                    "label": "Comparer les versions sur les mêmes cas avec la même grille"
                  },
                  {
                    "id": "d",
                    "label": "Demander au modèle s’il préfère la nouvelle version"
                  }
                ],
                "correct": "c",
                "explanation": "Mêmes cas et même grille : la comparaison est objective."
              },
              {
                "id": "q2",
                "question": "Le modèle donne un chiffre précis sur le marché de l’emploi au Maroc. Que faire avant de l’utiliser ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Le vérifier dans une source fiable"
                  },
                  {
                    "id": "b",
                    "label": "L’utiliser tel quel, le modèle est entraîné sur Internet"
                  },
                  {
                    "id": "c",
                    "label": "Augmenter la température"
                  },
                  {
                    "id": "d",
                    "label": "Le reformuler pour qu’il paraisse plus sûr"
                  }
                ],
                "correct": "a",
                "explanation": "Les faits produits par un LLM se vérifient toujours dans une source."
              },
              {
                "id": "q3",
                "question": "Pourquoi changer un seul élément du prompt à la fois ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Pour économiser des jetons"
                  },
                  {
                    "id": "b",
                    "label": "Pour savoir quel changement a produit l’effet observé"
                  },
                  {
                    "id": "c",
                    "label": "Parce que les modèles refusent les gros changements"
                  },
                  {
                    "id": "d",
                    "label": "Pour éviter les erreurs de syntaxe"
                  }
                ],
                "correct": "b",
                "explanation": "Une variable à la fois permet d’attribuer l’amélioration à sa cause."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "order": 2,
    "title": "Module 2 : Analyse de données (Pandas & Statistiques)",
    "description": "Charger, nettoyer et décrire un jeu de données avec Pandas, puis le visualiser honnêtement. Verrouillé jusqu à validation du Module 1.",
    "finalQuest": {
      "id": 15,
      "code": "Q-IA-002",
      "title": "Quête finale : Analyse exploratoire d’un jeu de données",
      "description": "Quête finale du Module 2 : Nettoyez un jeu de données réel avec Pandas, décrivez-le avec des statistiques adaptées et défendez une recommandation avec un graphique honnête.",
      "stepId": 1,
      "xp": 180,
      "germs": 36
    },
    "lessons": [
      {
        "id": 12,
        "title": "Charger et nettoyer des données avec Pandas",
        "summary": "Transformer un fichier brut en tableau fiable avant toute analyse.",
        "keyPoints": [
          "pd.read_csv() charge un fichier CSV dans un DataFrame.",
          "df.info() et df.isna().sum() révèlent les types et les valeurs manquantes.",
          "drop_duplicates() supprime les lignes en double.",
          "fillna() remplace les valeurs manquantes ; dropna() supprime les lignes incomplètes.",
          "astype() et pd.to_datetime() corrigent les types mal détectés."
        ],
        "content": "La plupart du temps d’un projet data passe dans le nettoyage. Un jeu de données réel contient des doublons, des cellules vides et des dates lues comme du texte. Chaque choix de nettoyage (supprimer, remplacer, convertir) change les résultats : il doit être justifié et écrit dans le code.",
        "exampleCode": "import pandas as pd\n\ndf = pd.read_csv(\"inscriptions_code212.csv\")\n\nprint(df.info())            # types et nombre de valeurs non nulles\nprint(df.isna().sum())      # valeurs manquantes par colonne\n\ndf = df.drop_duplicates()\ndf[\"date_inscription\"] = pd.to_datetime(df[\"date_inscription\"])\ndf[\"age\"] = df[\"age\"].fillna(df[\"age\"].median())",
        "exampleExplanation": "On inspecte d’abord, puis on supprime les doublons, on convertit la date en vrai type date et on complète les âges manquants par la médiane, peu sensible aux valeurs extrêmes.",
        "order": 1,
        "durationMinutes": 25,
        "exercises": [
          {
            "id": 12,
            "title": "Quiz : Nettoyage avec Pandas",
            "order": 1,
            "pool": [
              {
                "id": "q1",
                "question": "Quelle instruction compte les valeurs manquantes de chaque colonne d’un DataFrame df ?",
                "options": [
                  {
                    "id": "a",
                    "label": "df.count_null()"
                  },
                  {
                    "id": "b",
                    "label": "df.isna().sum()"
                  },
                  {
                    "id": "c",
                    "label": "df.missing()"
                  },
                  {
                    "id": "d",
                    "label": "df.dropna().sum()"
                  }
                ],
                "correct": "b",
                "explanation": "isna() marque les cellules vides et sum() les compte par colonne."
              },
              {
                "id": "q2",
                "question": "Une colonne de dates est lue comme du texte. Quelle fonction la convertit ?",
                "options": [
                  {
                    "id": "a",
                    "label": "pd.to_datetime()"
                  },
                  {
                    "id": "b",
                    "label": "df.astype(\"text\")"
                  },
                  {
                    "id": "c",
                    "label": "pd.read_date()"
                  },
                  {
                    "id": "d",
                    "label": "df.fillna()"
                  }
                ],
                "correct": "a",
                "explanation": "pd.to_datetime() convertit le texte en vrai type date."
              },
              {
                "id": "q3",
                "question": "Le fichier contient deux fois la même inscription. Quelle méthode retire ces lignes ?",
                "options": [
                  {
                    "id": "a",
                    "label": "df.dropna()"
                  },
                  {
                    "id": "b",
                    "label": "df.unique()"
                  },
                  {
                    "id": "c",
                    "label": "df.drop_duplicates()"
                  },
                  {
                    "id": "d",
                    "label": "df.remove()"
                  }
                ],
                "correct": "c",
                "explanation": "drop_duplicates() supprime les lignes identiques."
              }
            ]
          }
        ]
      },
      {
        "id": 13,
        "title": "Statistiques descriptives et lecture critique",
        "summary": "Résumer une distribution avec les bons indicateurs et éviter les conclusions hâtives.",
        "keyPoints": [
          "La moyenne est sensible aux valeurs extrêmes ; la médiane l’est beaucoup moins.",
          "L’écart-type mesure la dispersion des valeurs autour de la moyenne.",
          "df.describe() donne en une ligne les principaux indicateurs d’une colonne.",
          "Une corrélation entre deux variables ne prouve pas que l’une cause l’autre."
        ],
        "content": "Avant de conclure, on regarde la forme des données : une moyenne peut être tirée vers le haut par quelques valeurs extrêmes, et deux variables peuvent évoluer ensemble sans lien de cause à effet. Les statistiques descriptives servent à poser les bonnes questions, pas à y répondre seules.",
        "exampleCode": "print(df[\"xp_total\"].describe())\n# count, mean, std, min, 25%, 50% (médiane), 75%, max\n\nprint(df[\"xp_total\"].mean(), df[\"xp_total\"].median())\n\nprint(df[[\"heures_presence\", \"xp_total\"]].corr())\n# corrélation forte ≠ causalité : d’autres facteurs peuvent jouer",
        "exampleExplanation": "Si la moyenne est très au-dessus de la médiane, quelques apprenants très actifs tirent l’indicateur : la médiane décrit mieux l’apprenant typique.",
        "order": 2,
        "durationMinutes": 20,
        "exercises": [
          {
            "id": 13,
            "title": "Quiz : Statistiques descriptives",
            "order": 1,
            "pool": [
              {
                "id": "q1",
                "question": "Les salaires d’un groupe incluent deux valeurs très élevées. Quel indicateur décrit le mieux le salaire typique ?",
                "options": [
                  {
                    "id": "a",
                    "label": "La moyenne"
                  },
                  {
                    "id": "b",
                    "label": "La médiane"
                  },
                  {
                    "id": "c",
                    "label": "Le maximum"
                  },
                  {
                    "id": "d",
                    "label": "La somme"
                  }
                ],
                "correct": "b",
                "explanation": "La médiane est peu sensible aux valeurs extrêmes."
              },
              {
                "id": "q2",
                "question": "Les heures de présence et l’XP sont fortement corrélées. Que peut-on conclure ?",
                "options": [
                  {
                    "id": "a",
                    "label": "La présence cause forcément plus d’XP"
                  },
                  {
                    "id": "b",
                    "label": "Les deux variables évoluent ensemble, sans preuve de cause à effet"
                  },
                  {
                    "id": "c",
                    "label": "L’XP cause la présence"
                  },
                  {
                    "id": "d",
                    "label": "Les données sont fausses"
                  }
                ],
                "correct": "b",
                "explanation": "Une corrélation ne prouve pas la causalité : d’autres facteurs peuvent jouer."
              },
              {
                "id": "q3",
                "question": "Quel indicateur mesure la dispersion des valeurs autour de la moyenne ?",
                "options": [
                  {
                    "id": "a",
                    "label": "La médiane"
                  },
                  {
                    "id": "b",
                    "label": "Le mode"
                  },
                  {
                    "id": "c",
                    "label": "L’écart-type"
                  },
                  {
                    "id": "d",
                    "label": "Le nombre de lignes"
                  }
                ],
                "correct": "c",
                "explanation": "L’écart-type mesure à quel point les valeurs s’éloignent de la moyenne."
              }
            ]
          }
        ]
      },
      {
        "id": 14,
        "title": "Regrouper et visualiser honnêtement",
        "summary": "Agréger les données par groupe et choisir un graphique qui dit la vérité.",
        "keyPoints": [
          "groupby() puis une agrégation (mean, count, sum) compare des groupes.",
          "Un diagramme en barres compare des catégories ; une courbe montre une évolution dans le temps.",
          "Un axe vertical qui ne part pas de zéro peut exagérer une différence en barres.",
          "Un bon graphique a un titre, des axes nommés et des unités."
        ],
        "content": "Une visualisation est un argument : elle doit aider à décider sans tromper. On agrège d’abord les données au bon niveau, puis on choisit le type de graphique selon la question posée, et on vérifie que l’échelle ne déforme pas le message.",
        "exampleCode": "import matplotlib.pyplot as plt\n\nmoyennes = df.groupby(\"voie\")[\"xp_total\"].median().sort_values()\n\nax = moyennes.plot(kind=\"barh\")\nax.set_title(\"XP médiane par voie (semestre 1)\")\nax.set_xlabel(\"XP médiane\")\nax.set_xlim(left=0)  # l’axe part de zéro\nplt.tight_layout()\nplt.savefig(\"xp_par_voie.png\")",
        "exampleExplanation": "Le regroupement par voie donne une valeur par catégorie, les barres horizontales les comparent et l’axe qui part de zéro garde des proportions honnêtes.",
        "order": 3,
        "durationMinutes": 20,
        "exercises": [
          {
            "id": 14,
            "title": "Quiz : Agrégation et visualisation",
            "order": 1,
            "pool": [
              {
                "id": "q1",
                "question": "Quelle instruction calcule l’XP moyenne par voie ?",
                "options": [
                  {
                    "id": "a",
                    "label": "df.mean(\"voie\")"
                  },
                  {
                    "id": "b",
                    "label": "df.groupby(\"voie\")[\"xp_total\"].mean()"
                  },
                  {
                    "id": "c",
                    "label": "df[\"voie\"].sum()"
                  },
                  {
                    "id": "d",
                    "label": "df.sort_values(\"voie\")"
                  }
                ],
                "correct": "b",
                "explanation": "groupby() regroupe par voie, puis mean() agrège chaque groupe."
              },
              {
                "id": "q2",
                "question": "Vous voulez montrer l’évolution des inscriptions mois par mois. Quel graphique choisir ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Un camembert"
                  },
                  {
                    "id": "b",
                    "label": "Une courbe (line chart)"
                  },
                  {
                    "id": "c",
                    "label": "Un nuage de mots"
                  },
                  {
                    "id": "d",
                    "label": "Un tableau de 500 lignes"
                  }
                ],
                "correct": "b",
                "explanation": "Une courbe montre naturellement une évolution dans le temps."
              },
              {
                "id": "q3",
                "question": "Dans un diagramme en barres, l’axe vertical commence à 95 au lieu de 0. Quel est le risque ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Aucun risque"
                  },
                  {
                    "id": "b",
                    "label": "Exagérer visuellement de petites différences"
                  },
                  {
                    "id": "c",
                    "label": "Le graphique ne s’affiche pas"
                  },
                  {
                    "id": "d",
                    "label": "Les données sont modifiées"
                  }
                ],
                "correct": "b",
                "explanation": "Un axe tronqué grossit les écarts et peut tromper le lecteur."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 6,
    "order": 3,
    "title": "Module 3 : Modèles & Mise en production raisonnée",
    "description": "Entraîner et évaluer un premier modèle avec scikit-learn, puis encadrer son usage : biais, données personnelles et suivi. Verrouillé jusqu à validation du Module 2.",
    "finalQuest": {
      "id": 16,
      "code": "Q-IA-003",
      "title": "Quête finale : Modèle évalué et fiche modèle",
      "description": "Quête finale du Module 3 : Entraînez un modèle de classification, évaluez-le sur des données de test et rédigez la fiche qui encadre son usage.",
      "stepId": 1,
      "xp": 200,
      "germs": 40
    },
    "lessons": [
      {
        "id": 15,
        "title": "Entraîner un premier modèle avec scikit-learn",
        "summary": "Séparer les données, entraîner un modèle et repérer le surapprentissage.",
        "keyPoints": [
          "On sépare les données en entraînement et test avant tout réglage (train_test_split).",
          "fit() entraîne le modèle ; predict() produit des prédictions sur de nouvelles données.",
          "Le surapprentissage : excellent score en entraînement, mauvais score en test.",
          "Le jeu de test ne sert qu’à l’évaluation finale, jamais à l’entraînement."
        ],
        "content": "Un modèle apprend des régularités sur des exemples passés. Pour savoir s’il généralise, on garde de côté des données qu’il n’a jamais vues. Si le score s’effondre entre l’entraînement et le test, le modèle a mémorisé les exemples au lieu d’apprendre.",
        "exampleCode": "from sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX = df[[\"heures_presence\", \"quetes_validees\", \"xp_total\"]]\ny = df[\"a_abandonne\"]\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42, stratify=y\n)\n\nmodele = DecisionTreeClassifier(max_depth=4, random_state=42)\nmodele.fit(X_train, y_train)\n\nprint(\"train :\", modele.score(X_train, y_train))\nprint(\"test  :\", modele.score(X_test, y_test))",
        "exampleExplanation": "20 % des données sont réservées au test. max_depth limite la complexité de l’arbre ; un grand écart entre les deux scores signalerait un surapprentissage.",
        "order": 1,
        "durationMinutes": 25,
        "exercises": [
          {
            "id": 15,
            "title": "Quiz : Entraînement d’un modèle",
            "order": 1,
            "pool": [
              {
                "id": "q1",
                "question": "Pourquoi séparer les données en jeu d’entraînement et jeu de test ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Pour entraîner deux fois plus vite"
                  },
                  {
                    "id": "b",
                    "label": "Pour mesurer la performance sur des données que le modèle n’a jamais vues"
                  },
                  {
                    "id": "c",
                    "label": "Parce que scikit-learn l’exige pour fit()"
                  },
                  {
                    "id": "d",
                    "label": "Pour supprimer les valeurs manquantes"
                  }
                ],
                "correct": "b",
                "explanation": "Le jeu de test mesure la capacité du modèle à généraliser."
              },
              {
                "id": "q2",
                "question": "Un modèle obtient 99 % en entraînement et 62 % en test. Que se passe-t-il probablement ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Un surapprentissage"
                  },
                  {
                    "id": "b",
                    "label": "Un sous-échantillonnage du test"
                  },
                  {
                    "id": "c",
                    "label": "Une fuite de clé d’API"
                  },
                  {
                    "id": "d",
                    "label": "Le modèle est parfait"
                  }
                ],
                "correct": "a",
                "explanation": "Le modèle a mémorisé l’entraînement au lieu d’apprendre des règles générales."
              },
              {
                "id": "q3",
                "question": "Quelle méthode entraîne un modèle scikit-learn sur les données X_train et y_train ?",
                "options": [
                  {
                    "id": "a",
                    "label": "modele.predict(X_train)"
                  },
                  {
                    "id": "b",
                    "label": "modele.fit(X_train, y_train)"
                  },
                  {
                    "id": "c",
                    "label": "modele.score(X_train)"
                  },
                  {
                    "id": "d",
                    "label": "modele.train_test_split()"
                  }
                ],
                "correct": "b",
                "explanation": "fit() ajuste le modèle aux données d’entraînement."
              }
            ]
          }
        ]
      },
      {
        "id": 16,
        "title": "Évaluer un modèle : au-delà de l’exactitude",
        "summary": "Choisir les métriques qui comptent pour le cas d’usage, surtout quand les classes sont déséquilibrées.",
        "keyPoints": [
          "L’exactitude (accuracy) trompe quand une classe est rare.",
          "La précision : parmi les cas prédits positifs, combien le sont vraiment.",
          "Le rappel : parmi les vrais positifs, combien le modèle en retrouve.",
          "La matrice de confusion montre où le modèle se trompe, classe par classe."
        ],
        "content": "Si seulement 5 % des apprenants abandonnent, un modèle qui répond toujours « n’abandonne pas » a 95 % d’exactitude et ne sert à rien. On regarde donc la précision, le rappel et la matrice de confusion, et on choisit selon le coût de chaque erreur.",
        "exampleCode": "from sklearn.metrics import classification_report, confusion_matrix\n\ny_pred = modele.predict(X_test)\n\nprint(confusion_matrix(y_test, y_pred))\n# [[vrais négatifs, faux positifs],\n#  [faux négatifs,  vrais positifs]]\n\nprint(classification_report(y_test, y_pred))\n# précision, rappel et f1 pour chaque classe",
        "exampleExplanation": "Pour repérer les apprenants à accompagner, un faux négatif (abandon non détecté) coûte plus cher qu’une fausse alerte : on surveille d’abord le rappel.",
        "order": 2,
        "durationMinutes": 25,
        "exercises": [
          {
            "id": 16,
            "title": "Quiz : Métriques d’évaluation",
            "order": 1,
            "pool": [
              {
                "id": "q1",
                "question": "5 % des apprenants abandonnent. Un modèle prédit toujours « pas d’abandon ». Quelle est son exactitude ?",
                "options": [
                  {
                    "id": "a",
                    "label": "5 %"
                  },
                  {
                    "id": "b",
                    "label": "50 %"
                  },
                  {
                    "id": "c",
                    "label": "95 %"
                  },
                  {
                    "id": "d",
                    "label": "100 %"
                  }
                ],
                "correct": "c",
                "explanation": "Il a raison pour les 95 % qui n’abandonnent pas, mais ne détecte aucun abandon."
              },
              {
                "id": "q2",
                "question": "Quelle métrique répond à : « parmi les apprenants qui abandonnent vraiment, combien le modèle en détecte » ?",
                "options": [
                  {
                    "id": "a",
                    "label": "La précision"
                  },
                  {
                    "id": "b",
                    "label": "Le rappel"
                  },
                  {
                    "id": "c",
                    "label": "L’exactitude"
                  },
                  {
                    "id": "d",
                    "label": "Le temps d’entraînement"
                  }
                ],
                "correct": "b",
                "explanation": "Le rappel mesure la part des vrais positifs retrouvés."
              },
              {
                "id": "q3",
                "question": "Quel outil montre, classe par classe, les bonnes prédictions et les erreurs du modèle ?",
                "options": [
                  {
                    "id": "a",
                    "label": "La matrice de confusion"
                  },
                  {
                    "id": "b",
                    "label": "df.describe()"
                  },
                  {
                    "id": "c",
                    "label": "Le learning rate"
                  },
                  {
                    "id": "d",
                    "label": "Un histogramme des âges"
                  }
                ],
                "correct": "a",
                "explanation": "La matrice de confusion croise classes réelles et classes prédites."
              }
            ]
          }
        ]
      },
      {
        "id": 17,
        "title": "Mise en production raisonnée et éthique",
        "summary": "Déployer un modèle de façon responsable : biais, données personnelles, transparence et suivi.",
        "keyPoints": [
          "Un modèle reproduit les biais présents dans ses données d’entraînement.",
          "On vérifie les performances par sous-groupe (genre, filière, établissement) avant de déployer.",
          "Les données personnelles se minimisent et se protègent (loi 09-08 au Maroc, encadrée par la CNDP).",
          "Une fiche modèle documente données, usages prévus, limites et métriques.",
          "Après déploiement, on surveille la dérive des données et des performances."
        ],
        "content": "Mettre un modèle en production, c’est accepter qu’il prenne part à des décisions sur des personnes. On vérifie qu’il ne désavantage pas un groupe, on limite les données personnelles au strict nécessaire, on documente ce qu’il sait et ne sait pas faire, et un humain garde la décision finale quand l’enjeu est important.",
        "exampleCode": "# Performances par sous-groupe avant déploiement\nresultats = X_test.assign(reel=y_test, predit=modele.predict(X_test))\n\nfor filiere, groupe in resultats.groupby(df.loc[X_test.index, \"filiere\"]):\n    rappel = ((groupe.reel == 1) & (groupe.predit == 1)).sum() / max((groupe.reel == 1).sum(), 1)\n    print(f\"{filiere:<20} rappel = {rappel:.2f}\")\n\n# Fiche modèle (extrait)\n# Usage prévu : signaler aux formateurs les apprenants à accompagner.\n# Hors usage : toute sanction automatique.\n# Données : présence, quêtes, XP. Aucune donnée de santé ni d’origine.",
        "exampleExplanation": "Un rappel très différent d’une filière à l’autre montre que le modèle sert mal certains apprenants. La fiche modèle fixe noir sur blanc ce que le modèle a le droit de faire.",
        "order": 3,
        "durationMinutes": 25,
        "exercises": [
          {
            "id": 17,
            "title": "Quiz : Production et éthique",
            "order": 1,
            "pool": [
              {
                "id": "q1",
                "question": "Le modèle détecte 80 % des abandons dans une filière mais 30 % dans une autre. Que faut-il faire ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Déployer, la moyenne est correcte"
                  },
                  {
                    "id": "b",
                    "label": "Analyser ce biais et corriger avant de déployer"
                  },
                  {
                    "id": "c",
                    "label": "Supprimer la filière des données de test"
                  },
                  {
                    "id": "d",
                    "label": "Augmenter le nombre d’arbres sans vérifier"
                  }
                ],
                "correct": "b",
                "explanation": "Un écart par sous-groupe est un biais à corriger avant tout déploiement."
              },
              {
                "id": "q2",
                "question": "Quelle pratique respecte le mieux la protection des données personnelles des apprenants ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Collecter le plus de données possible au cas où"
                  },
                  {
                    "id": "b",
                    "label": "Ne garder que les données nécessaires à l’usage prévu"
                  },
                  {
                    "id": "c",
                    "label": "Publier le jeu de données pour la transparence"
                  },
                  {
                    "id": "d",
                    "label": "Stocker les données sur une clé USB personnelle"
                  }
                ],
                "correct": "b",
                "explanation": "La minimisation des données est un principe clé de la loi 09-08."
              },
              {
                "id": "q3",
                "question": "Trois mois après le déploiement, les performances du modèle baissent. Quelle est la cause la plus probable ?",
                "options": [
                  {
                    "id": "a",
                    "label": "Une dérive : les données réelles ont changé"
                  },
                  {
                    "id": "b",
                    "label": "Le modèle s’use comme un disque dur"
                  },
                  {
                    "id": "c",
                    "label": "La fiche modèle est trop longue"
                  },
                  {
                    "id": "d",
                    "label": "La température est trop basse"
                  }
                ],
                "correct": "a",
                "explanation": "Quand les données évoluent, le modèle doit être surveillé et réentraîné."
              }
            ]
          }
        ]
      }
    ]
  }
]

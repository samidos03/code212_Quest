<?php

declare(strict_types=1);

namespace Database\Seeders;

/**
 * Contenu du parcours IA & Data Science : 3 modules ordonnés, 9 chapitres,
 * chaque QCM tiré d'un pool de 3 questions, et une quête finale par module.
 *
 * Source unique du contenu : le mock frontend
 * (apps/web/src/services/mock/ia-data-fixture.ts) reprend les mêmes textes.
 */
final class IaDataPathContent
{
    public const PATH_CODE = 'P-IA-DATA';

    /**
     * Quêtes finales, au format attendu par QuestSeeder.
     *
     * @var list<array<string, mixed>>
     */
    public const QUESTS = [
        [
            'code' => 'Q-IA-001', 'title' => 'Quête finale : Bibliothèque de prompts évaluée', 'track' => 'codeur',
            'difficulty' => 'intermediaire', 'xp' => 160, 'minutes' => 75,
            'description' => 'Quête finale du Module 1 : Construisez 5 prompts réutilisables pour un cas d’usage du centre, testez-les et notez chaque réponse avec une grille d’évaluation.',
            'steps' => [
                [
                    'Livrable final : 5 prompts testés et leur grille',
                    'preuve',
                    'manuelle',
                    160,
                    'Critères de réussite explicites : 1. Chaque prompt précise rôle, contexte, consigne et format de sortie. 2. Au moins un prompt utilise des exemples (few-shot). 3. Une grille note chaque réponse (exactitude, format, sources) et montre une itération d’amélioration. Livrable attendu : Document ou dépôt avec les prompts, les réponses obtenues et la grille remplie.',
                ],
            ],
        ],
        [
            'code' => 'Q-IA-002', 'title' => 'Quête finale : Analyse exploratoire d’un jeu de données', 'track' => 'codeur',
            'difficulty' => 'intermediaire', 'xp' => 180, 'minutes' => 90,
            'description' => 'Quête finale du Module 2 : Nettoyez un jeu de données réel avec Pandas, décrivez-le avec des statistiques adaptées et défendez une recommandation avec un graphique honnête.',
            'steps' => [
                [
                    'Livrable final : Notebook d’analyse exploratoire',
                    'preuve',
                    'manuelle',
                    180,
                    'Critères de réussite explicites : 1. Valeurs manquantes, doublons et types traités et justifiés. 2. Statistiques descriptives choisies selon la distribution (moyenne ou médiane). 3. Un graphique lisible (axes nommés, échelle honnête) qui soutient une recommandation, sans confondre corrélation et causalité. Livrable attendu : Notebook Jupyter ou script Python et sa synthèse en 10 lignes.',
                ],
            ],
        ],
        [
            'code' => 'Q-IA-003', 'title' => 'Quête finale : Modèle évalué et fiche modèle', 'track' => 'codeur',
            'difficulty' => 'avance', 'xp' => 200, 'minutes' => 120,
            'description' => 'Quête finale du Module 3 : Entraînez un modèle de classification, évaluez-le sur des données de test et rédigez la fiche qui encadre son usage.',
            'steps' => [
                [
                    'Livrable final : Modèle, métriques et fiche modèle',
                    'preuve',
                    'manuelle',
                    200,
                    'Critères de réussite explicites : 1. Séparation entraînement/test faite avant tout réglage. 2. Matrice de confusion, précision et rappel commentés au regard du cas d’usage. 3. Fiche modèle : données utilisées, limites, biais vérifiés, données personnelles et plan de suivi. Livrable attendu : Code d’entraînement, résultats et fiche modèle en Markdown.',
                ],
            ],
        ],
    ];

    /**
     * Modules : [titre, type, code de la quête finale, XP, description] et leurs chapitres.
     * Chaque question : [question, [a, b, c, d], bonne option, explication].
     *
     * @var list<array<string, mixed>>
     */
    public const MODULES = [
        [
            'step' => ['Module 1 : Prompting & Modèles de langage', 'module', 'Q-IA-001', 160, 'Comprendre comment un LLM produit ses réponses, écrire des prompts structurés et les évaluer avec méthode.'],
            'lessons' => [
                [
                    'title' => 'Comprendre un modèle de langage (LLM)',
                    'summary' => 'Savoir ce qu’un LLM fait vraiment pour anticiper ses forces et ses erreurs.',
                    'key_points' => [
                        'Un LLM prédit le jeton (token) suivant le plus probable à partir du texte déjà fourni.',
                        'La fenêtre de contexte limite la quantité de texte que le modèle peut prendre en compte en une fois.',
                        'Une hallucination est une réponse plausible mais fausse : le modèle ne vérifie pas les faits.',
                        'La température règle la part d’aléatoire : basse pour des réponses stables, haute pour varier.',
                    ],
                    'content' => 'Un modèle de langage ne consulte pas une base de faits : il génère du texte jeton par jeton en choisissant des suites probables. C’est pour cela qu’il rédige très bien, mais peut inventer une référence ou un chiffre avec assurance. Tout ce qu’il « sait » d’une conversation tient dans sa fenêtre de contexte.',
                    'example_code' => "# Pseudo-code : chaque fournisseur d’API a son SDK, les réglages sont les mêmes.\nreponse = llm.generer(\n    prompt=\"Explique la régression linéaire en 3 phrases.\",\n    max_tokens=300,    # longueur maximale de la réponse\n    temperature=0.2,   # réponses plus stables\n)\nprint(reponse.texte)\n\n# La clé d’API est lue dans une variable d’environnement, jamais écrite dans le code.",
                    'example_explanation' => 'max_tokens borne la longueur de la réponse et une température basse limite les variations d’un appel à l’autre. La clé d’API reste dans l’environnement, jamais dans le code.',
                    'estimated_minutes' => 15,
                    'quiz' => 'Quiz : Fonctionnement d’un LLM',
                    'pool' => [
                        ['Que fait un modèle de langage quand il génère une réponse ?', ['Il cherche la réponse exacte dans une base de données', 'Il prédit le jeton suivant le plus probable, puis recommence', 'Il exécute un programme écrit à l’avance pour chaque question', 'Il copie la page web la plus proche'], 'b', 'Un LLM génère son texte jeton par jeton à partir de probabilités.'],
                        ['Un LLM cite un article scientifique qui n’existe pas. Comment appelle-t-on ce phénomène ?', ['Un surapprentissage', 'Une hallucination', 'Une fuite de données', 'Une injection SQL'], 'b', 'Une hallucination est une réponse plausible mais fausse : il faut vérifier les faits.'],
                        ['Vous voulez des réponses stables et répétables pour un même prompt. Quel réglage choisir ?', ['Une température basse', 'Une température très haute', 'Un max_tokens à 1', 'Retirer le message utilisateur'], 'a', 'Une température basse réduit l’aléatoire dans le choix des jetons.'],
                    ],
                ],
                [
                    'title' => 'Anatomie d’un prompt efficace',
                    'summary' => 'Structurer une demande pour obtenir une réponse précise et au bon format.',
                    'key_points' => [
                        'Le rôle cadre le point de vue attendu (ex : « tu es formateur en data »).',
                        'Le contexte donne les informations que le modèle ne peut pas deviner.',
                        'La consigne dit précisément quoi faire, avec des contraintes vérifiables.',
                        'Le format de sortie (liste, JSON, tableau) rend la réponse exploitable directement.',
                        'Des exemples (few-shot) montrent le résultat attendu mieux qu’une longue explication.',
                    ],
                    'content' => 'Un bon prompt ressemble à une consigne donnée à un collègue qui ne connaît pas votre projet. Plus le contexte, la tâche et le format sont explicites, moins le modèle doit deviner, et plus la réponse est fiable et facile à vérifier.',
                    'example_code' => "Rôle : tu es formateur au Centre CODE212.\nContexte : des apprenants débutants en Python préparent un quiz sur Pandas.\nConsigne : propose 3 questions à choix multiple sur dropna() et fillna().\nContraintes : 4 options par question, une seule bonne réponse, niveau débutant.\nFormat : JSON { \"questions\": [ { \"question\", \"options\", \"correct\" } ] }\n\nExemple attendu :\n{ \"question\": \"Que fait df.dropna() ?\", \"options\": [\"...\"], \"correct\": \"b\" }",
                    'example_explanation' => 'Chaque bloc répond à une question que le modèle se poserait : qui suis-je, pour qui, quoi produire, avec quelles limites et sous quelle forme.',
                    'estimated_minutes' => 20,
                    'quiz' => 'Quiz : Structure d’un prompt',
                    'pool' => [
                        ['Quel élément du prompt rend la réponse directement exploitable par un programme ?', ['Le rôle', 'Le format de sortie (ex : JSON)', 'La politesse', 'La longueur du prompt'], 'b', 'Imposer un format de sortie permet de lire la réponse sans retouche.'],
                        ['Comment s’appelle la technique qui consiste à donner un ou plusieurs exemples de réponse attendue dans le prompt ?', ['Le fine-tuning', 'Le few-shot prompting', 'Le web scraping', 'La tokenisation'], 'b', 'Le few-shot montre le résultat attendu par l’exemple.'],
                        ['Le modèle répond hors sujet car il ignore le public visé. Que faut-il ajouter au prompt ?', ['Du contexte sur le public et l’usage', 'Des majuscules', 'Une température plus haute', 'Rien, il faut relancer la même question'], 'a', 'Le contexte fournit au modèle ce qu’il ne peut pas deviner.'],
                    ],
                ],
                [
                    'title' => 'Évaluer et itérer sur ses prompts',
                    'summary' => 'Mesurer la qualité des réponses et améliorer un prompt avec méthode plutôt qu’au hasard.',
                    'key_points' => [
                        'Une grille d’évaluation fixe les critères avant de lire les réponses (exactitude, format, ton).',
                        'On teste un prompt sur plusieurs cas, pas sur un seul exemple réussi.',
                        'On change un seul élément à la fois pour savoir ce qui améliore le résultat.',
                        'Les faits, chiffres et sources produits par le modèle se vérifient toujours.',
                    ],
                    'content' => 'Un prompt n’est jamais bon « par impression ». On prépare quelques cas de test représentatifs, on note chaque réponse avec la même grille, puis on modifie le prompt une variable à la fois. On garde une trace des versions pour pouvoir revenir en arrière.',
                    'example_code' => "cas_de_test = [\n    \"Explique un dataframe à un lycéen\",\n    \"Explique un dataframe à un développeur Java\",\n    \"Explique un dataframe en arabe darija\",\n]\n\ngrille = {\"exactitude\": 0, \"format\": 0, \"adaptation_public\": 0}  # notes de 0 à 2\n\nfor cas in cas_de_test:\n    reponse = appeler_modele(prompt_v2, cas)\n    print(cas, \"->\", reponse[:80])\n    # noter chaque critère, puis comparer avec prompt_v1",
                    'example_explanation' => 'Les mêmes cas et la même grille servent pour la version 1 et la version 2 du prompt : la comparaison devient objective.',
                    'estimated_minutes' => 20,
                    'quiz' => 'Quiz : Évaluation des prompts',
                    'pool' => [
                        ['Vous voulez savoir si une modification du prompt améliore les réponses. Quelle méthode est la plus fiable ?', ['Tester une seule fois et garder si c’est bien', 'Changer plusieurs éléments en même temps', 'Comparer les versions sur les mêmes cas avec la même grille', 'Demander au modèle s’il préfère la nouvelle version'], 'c', 'Mêmes cas et même grille : la comparaison est objective.'],
                        ['Le modèle donne un chiffre précis sur le marché de l’emploi au Maroc. Que faire avant de l’utiliser ?', ['Le vérifier dans une source fiable', 'L’utiliser tel quel, le modèle est entraîné sur Internet', 'Augmenter la température', 'Le reformuler pour qu’il paraisse plus sûr'], 'a', 'Les faits produits par un LLM se vérifient toujours dans une source.'],
                        ['Pourquoi changer un seul élément du prompt à la fois ?', ['Pour économiser des jetons', 'Pour savoir quel changement a produit l’effet observé', 'Parce que les modèles refusent les gros changements', 'Pour éviter les erreurs de syntaxe'], 'b', 'Une variable à la fois permet d’attribuer l’amélioration à sa cause.'],
                    ],
                ],
            ],
        ],
        [
            'step' => ['Module 2 : Analyse de données (Pandas & Statistiques)', 'module', 'Q-IA-002', 180, 'Charger, nettoyer et décrire un jeu de données avec Pandas, puis le visualiser honnêtement. Verrouillé jusqu à validation du Module 1.'],
            'lessons' => [
                [
                    'title' => 'Charger et nettoyer des données avec Pandas',
                    'summary' => 'Transformer un fichier brut en tableau fiable avant toute analyse.',
                    'key_points' => [
                        'pd.read_csv() charge un fichier CSV dans un DataFrame.',
                        'df.info() et df.isna().sum() révèlent les types et les valeurs manquantes.',
                        'drop_duplicates() supprime les lignes en double.',
                        'fillna() remplace les valeurs manquantes ; dropna() supprime les lignes incomplètes.',
                        'astype() et pd.to_datetime() corrigent les types mal détectés.',
                    ],
                    'content' => 'La plupart du temps d’un projet data passe dans le nettoyage. Un jeu de données réel contient des doublons, des cellules vides et des dates lues comme du texte. Chaque choix de nettoyage (supprimer, remplacer, convertir) change les résultats : il doit être justifié et écrit dans le code.',
                    'example_code' => "import pandas as pd\n\ndf = pd.read_csv(\"inscriptions_code212.csv\")\n\nprint(df.info())            # types et nombre de valeurs non nulles\nprint(df.isna().sum())      # valeurs manquantes par colonne\n\ndf = df.drop_duplicates()\ndf[\"date_inscription\"] = pd.to_datetime(df[\"date_inscription\"])\ndf[\"age\"] = df[\"age\"].fillna(df[\"age\"].median())",
                    'example_explanation' => 'On inspecte d’abord, puis on supprime les doublons, on convertit la date en vrai type date et on complète les âges manquants par la médiane, peu sensible aux valeurs extrêmes.',
                    'estimated_minutes' => 25,
                    'quiz' => 'Quiz : Nettoyage avec Pandas',
                    'pool' => [
                        ['Quelle instruction compte les valeurs manquantes de chaque colonne d’un DataFrame df ?', ['df.count_null()', 'df.isna().sum()', 'df.missing()', 'df.dropna().sum()'], 'b', 'isna() marque les cellules vides et sum() les compte par colonne.'],
                        ['Une colonne de dates est lue comme du texte. Quelle fonction la convertit ?', ['pd.to_datetime()', 'df.astype("text")', 'pd.read_date()', 'df.fillna()'], 'a', 'pd.to_datetime() convertit le texte en vrai type date.'],
                        ['Le fichier contient deux fois la même inscription. Quelle méthode retire ces lignes ?', ['df.dropna()', 'df.unique()', 'df.drop_duplicates()', 'df.remove()'], 'c', 'drop_duplicates() supprime les lignes identiques.'],
                    ],
                ],
                [
                    'title' => 'Statistiques descriptives et lecture critique',
                    'summary' => 'Résumer une distribution avec les bons indicateurs et éviter les conclusions hâtives.',
                    'key_points' => [
                        'La moyenne est sensible aux valeurs extrêmes ; la médiane l’est beaucoup moins.',
                        'L’écart-type mesure la dispersion des valeurs autour de la moyenne.',
                        'df.describe() donne en une ligne les principaux indicateurs d’une colonne.',
                        'Une corrélation entre deux variables ne prouve pas que l’une cause l’autre.',
                    ],
                    'content' => 'Avant de conclure, on regarde la forme des données : une moyenne peut être tirée vers le haut par quelques valeurs extrêmes, et deux variables peuvent évoluer ensemble sans lien de cause à effet. Les statistiques descriptives servent à poser les bonnes questions, pas à y répondre seules.',
                    'example_code' => "print(df[\"xp_total\"].describe())\n# count, mean, std, min, 25%, 50% (médiane), 75%, max\n\nprint(df[\"xp_total\"].mean(), df[\"xp_total\"].median())\n\nprint(df[[\"heures_presence\", \"xp_total\"]].corr())\n# corrélation forte ≠ causalité : d’autres facteurs peuvent jouer",
                    'example_explanation' => 'Si la moyenne est très au-dessus de la médiane, quelques apprenants très actifs tirent l’indicateur : la médiane décrit mieux l’apprenant typique.',
                    'estimated_minutes' => 20,
                    'quiz' => 'Quiz : Statistiques descriptives',
                    'pool' => [
                        ['Les salaires d’un groupe incluent deux valeurs très élevées. Quel indicateur décrit le mieux le salaire typique ?', ['La moyenne', 'La médiane', 'Le maximum', 'La somme'], 'b', 'La médiane est peu sensible aux valeurs extrêmes.'],
                        ['Les heures de présence et l’XP sont fortement corrélées. Que peut-on conclure ?', ['La présence cause forcément plus d’XP', 'Les deux variables évoluent ensemble, sans preuve de cause à effet', 'L’XP cause la présence', 'Les données sont fausses'], 'b', 'Une corrélation ne prouve pas la causalité : d’autres facteurs peuvent jouer.'],
                        ['Quel indicateur mesure la dispersion des valeurs autour de la moyenne ?', ['La médiane', 'Le mode', 'L’écart-type', 'Le nombre de lignes'], 'c', 'L’écart-type mesure à quel point les valeurs s’éloignent de la moyenne.'],
                    ],
                ],
                [
                    'title' => 'Regrouper et visualiser honnêtement',
                    'summary' => 'Agréger les données par groupe et choisir un graphique qui dit la vérité.',
                    'key_points' => [
                        'groupby() puis une agrégation (mean, count, sum) compare des groupes.',
                        'Un diagramme en barres compare des catégories ; une courbe montre une évolution dans le temps.',
                        'Un axe vertical qui ne part pas de zéro peut exagérer une différence en barres.',
                        'Un bon graphique a un titre, des axes nommés et des unités.',
                    ],
                    'content' => 'Une visualisation est un argument : elle doit aider à décider sans tromper. On agrège d’abord les données au bon niveau, puis on choisit le type de graphique selon la question posée, et on vérifie que l’échelle ne déforme pas le message.',
                    'example_code' => "import matplotlib.pyplot as plt\n\nmoyennes = df.groupby(\"voie\")[\"xp_total\"].median().sort_values()\n\nax = moyennes.plot(kind=\"barh\")\nax.set_title(\"XP médiane par voie (semestre 1)\")\nax.set_xlabel(\"XP médiane\")\nax.set_xlim(left=0)  # l’axe part de zéro\nplt.tight_layout()\nplt.savefig(\"xp_par_voie.png\")",
                    'example_explanation' => 'Le regroupement par voie donne une valeur par catégorie, les barres horizontales les comparent et l’axe qui part de zéro garde des proportions honnêtes.',
                    'estimated_minutes' => 20,
                    'quiz' => 'Quiz : Agrégation et visualisation',
                    'pool' => [
                        ['Quelle instruction calcule l’XP moyenne par voie ?', ['df.mean("voie")', 'df.groupby("voie")["xp_total"].mean()', 'df["voie"].sum()', 'df.sort_values("voie")'], 'b', 'groupby() regroupe par voie, puis mean() agrège chaque groupe.'],
                        ['Vous voulez montrer l’évolution des inscriptions mois par mois. Quel graphique choisir ?', ['Un camembert', 'Une courbe (line chart)', 'Un nuage de mots', 'Un tableau de 500 lignes'], 'b', 'Une courbe montre naturellement une évolution dans le temps.'],
                        ['Dans un diagramme en barres, l’axe vertical commence à 95 au lieu de 0. Quel est le risque ?', ['Aucun risque', 'Exagérer visuellement de petites différences', 'Le graphique ne s’affiche pas', 'Les données sont modifiées'], 'b', 'Un axe tronqué grossit les écarts et peut tromper le lecteur.'],
                    ],
                ],
            ],
        ],
        [
            'step' => ['Module 3 : Modèles & Mise en production raisonnée', 'module', 'Q-IA-003', 200, 'Entraîner et évaluer un premier modèle avec scikit-learn, puis encadrer son usage : biais, données personnelles et suivi. Verrouillé jusqu à validation du Module 2.'],
            'lessons' => [
                [
                    'title' => 'Entraîner un premier modèle avec scikit-learn',
                    'summary' => 'Séparer les données, entraîner un modèle et repérer le surapprentissage.',
                    'key_points' => [
                        'On sépare les données en entraînement et test avant tout réglage (train_test_split).',
                        'fit() entraîne le modèle ; predict() produit des prédictions sur de nouvelles données.',
                        'Le surapprentissage : excellent score en entraînement, mauvais score en test.',
                        'Le jeu de test ne sert qu’à l’évaluation finale, jamais à l’entraînement.',
                    ],
                    'content' => 'Un modèle apprend des régularités sur des exemples passés. Pour savoir s’il généralise, on garde de côté des données qu’il n’a jamais vues. Si le score s’effondre entre l’entraînement et le test, le modèle a mémorisé les exemples au lieu d’apprendre.',
                    'example_code' => "from sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX = df[[\"heures_presence\", \"quetes_validees\", \"xp_total\"]]\ny = df[\"a_abandonne\"]\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42, stratify=y\n)\n\nmodele = DecisionTreeClassifier(max_depth=4, random_state=42)\nmodele.fit(X_train, y_train)\n\nprint(\"train :\", modele.score(X_train, y_train))\nprint(\"test  :\", modele.score(X_test, y_test))",
                    'example_explanation' => '20 % des données sont réservées au test. max_depth limite la complexité de l’arbre ; un grand écart entre les deux scores signalerait un surapprentissage.',
                    'estimated_minutes' => 25,
                    'quiz' => 'Quiz : Entraînement d’un modèle',
                    'pool' => [
                        ['Pourquoi séparer les données en jeu d’entraînement et jeu de test ?', ['Pour entraîner deux fois plus vite', 'Pour mesurer la performance sur des données que le modèle n’a jamais vues', 'Parce que scikit-learn l’exige pour fit()', 'Pour supprimer les valeurs manquantes'], 'b', 'Le jeu de test mesure la capacité du modèle à généraliser.'],
                        ['Un modèle obtient 99 % en entraînement et 62 % en test. Que se passe-t-il probablement ?', ['Un surapprentissage', 'Un sous-échantillonnage du test', 'Une fuite de clé d’API', 'Le modèle est parfait'], 'a', 'Le modèle a mémorisé l’entraînement au lieu d’apprendre des règles générales.'],
                        ['Quelle méthode entraîne un modèle scikit-learn sur les données X_train et y_train ?', ['modele.predict(X_train)', 'modele.fit(X_train, y_train)', 'modele.score(X_train)', 'modele.train_test_split()'], 'b', 'fit() ajuste le modèle aux données d’entraînement.'],
                    ],
                ],
                [
                    'title' => 'Évaluer un modèle : au-delà de l’exactitude',
                    'summary' => 'Choisir les métriques qui comptent pour le cas d’usage, surtout quand les classes sont déséquilibrées.',
                    'key_points' => [
                        'L’exactitude (accuracy) trompe quand une classe est rare.',
                        'La précision : parmi les cas prédits positifs, combien le sont vraiment.',
                        'Le rappel : parmi les vrais positifs, combien le modèle en retrouve.',
                        'La matrice de confusion montre où le modèle se trompe, classe par classe.',
                    ],
                    'content' => 'Si seulement 5 % des apprenants abandonnent, un modèle qui répond toujours « n’abandonne pas » a 95 % d’exactitude et ne sert à rien. On regarde donc la précision, le rappel et la matrice de confusion, et on choisit selon le coût de chaque erreur.',
                    'example_code' => "from sklearn.metrics import classification_report, confusion_matrix\n\ny_pred = modele.predict(X_test)\n\nprint(confusion_matrix(y_test, y_pred))\n# [[vrais négatifs, faux positifs],\n#  [faux négatifs,  vrais positifs]]\n\nprint(classification_report(y_test, y_pred))\n# précision, rappel et f1 pour chaque classe",
                    'example_explanation' => 'Pour repérer les apprenants à accompagner, un faux négatif (abandon non détecté) coûte plus cher qu’une fausse alerte : on surveille d’abord le rappel.',
                    'estimated_minutes' => 25,
                    'quiz' => 'Quiz : Métriques d’évaluation',
                    'pool' => [
                        ['5 % des apprenants abandonnent. Un modèle prédit toujours « pas d’abandon ». Quelle est son exactitude ?', ['5 %', '50 %', '95 %', '100 %'], 'c', 'Il a raison pour les 95 % qui n’abandonnent pas, mais ne détecte aucun abandon.'],
                        ['Quelle métrique répond à : « parmi les apprenants qui abandonnent vraiment, combien le modèle en détecte » ?', ['La précision', 'Le rappel', 'L’exactitude', 'Le temps d’entraînement'], 'b', 'Le rappel mesure la part des vrais positifs retrouvés.'],
                        ['Quel outil montre, classe par classe, les bonnes prédictions et les erreurs du modèle ?', ['La matrice de confusion', 'df.describe()', 'Le learning rate', 'Un histogramme des âges'], 'a', 'La matrice de confusion croise classes réelles et classes prédites.'],
                    ],
                ],
                [
                    'title' => 'Mise en production raisonnée et éthique',
                    'summary' => 'Déployer un modèle de façon responsable : biais, données personnelles, transparence et suivi.',
                    'key_points' => [
                        'Un modèle reproduit les biais présents dans ses données d’entraînement.',
                        'On vérifie les performances par sous-groupe (genre, filière, établissement) avant de déployer.',
                        'Les données personnelles se minimisent et se protègent (loi 09-08 au Maroc, encadrée par la CNDP).',
                        'Une fiche modèle documente données, usages prévus, limites et métriques.',
                        'Après déploiement, on surveille la dérive des données et des performances.',
                    ],
                    'content' => 'Mettre un modèle en production, c’est accepter qu’il prenne part à des décisions sur des personnes. On vérifie qu’il ne désavantage pas un groupe, on limite les données personnelles au strict nécessaire, on documente ce qu’il sait et ne sait pas faire, et un humain garde la décision finale quand l’enjeu est important.',
                    'example_code' => "# Performances par sous-groupe avant déploiement\nresultats = X_test.assign(reel=y_test, predit=modele.predict(X_test))\n\nfor filiere, groupe in resultats.groupby(df.loc[X_test.index, \"filiere\"]):\n    rappel = ((groupe.reel == 1) & (groupe.predit == 1)).sum() / max((groupe.reel == 1).sum(), 1)\n    print(f\"{filiere:<20} rappel = {rappel:.2f}\")\n\n# Fiche modèle (extrait)\n# Usage prévu : signaler aux formateurs les apprenants à accompagner.\n# Hors usage : toute sanction automatique.\n# Données : présence, quêtes, XP. Aucune donnée de santé ni d’origine.",
                    'example_explanation' => 'Un rappel très différent d’une filière à l’autre montre que le modèle sert mal certains apprenants. La fiche modèle fixe noir sur blanc ce que le modèle a le droit de faire.',
                    'estimated_minutes' => 25,
                    'quiz' => 'Quiz : Production et éthique',
                    'pool' => [
                        ['Le modèle détecte 80 % des abandons dans une filière mais 30 % dans une autre. Que faut-il faire ?', ['Déployer, la moyenne est correcte', 'Analyser ce biais et corriger avant de déployer', 'Supprimer la filière des données de test', 'Augmenter le nombre d’arbres sans vérifier'], 'b', 'Un écart par sous-groupe est un biais à corriger avant tout déploiement.'],
                        ['Quelle pratique respecte le mieux la protection des données personnelles des apprenants ?', ['Collecter le plus de données possible au cas où', 'Ne garder que les données nécessaires à l’usage prévu', 'Publier le jeu de données pour la transparence', 'Stocker les données sur une clé USB personnelle'], 'b', 'La minimisation des données est un principe clé de la loi 09-08.'],
                        ['Trois mois après le déploiement, les performances du modèle baissent. Quelle est la cause la plus probable ?', ['Une dérive : les données réelles ont changé', 'Le modèle s’use comme un disque dur', 'La fiche modèle est trop longue', 'La température est trop basse'], 'a', 'Quand les données évoluent, le modèle doit être surveillé et réentraîné.'],
                    ],
                ],
            ],
        ],
    ];
}

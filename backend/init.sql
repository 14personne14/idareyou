-- Database initialization file
-- This file is automatically executed when the PostgreSQL container is created

CREATE TABLE
    IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        is_active BOOLEAN NOT NULL DEFAULT TRUE, -- Whether the user account is active
        is_admin BOOLEAN NOT NULL DEFAULT FALSE, -- Whether the user has admin privileges
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

CREATE TABLE
    IF NOT EXISTS challenges (
        id SERIAL PRIMARY KEY,
        description TEXT NOT NULL, -- Description of the challenge (what to do)
        category VARCHAR(100) NOT NULL DEFAULT 'Catégorie Inconnue', -- Challenge category
        rarity INTEGER NOT NULL DEFAULT 1 CHECK (rarity BETWEEN 1 AND 5), -- Rarity level from 1 (common) to 5 (rare)
        repetition INTEGER NOT NULL DEFAULT 1, -- Number of times a challenge will be assigned (can be assigned to the same user multiple times)
        special_action VARCHAR(100) DEFAULT NULL, -- Special action associated with the challenge (for the server code)
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

CREATE TABLE
    IF NOT EXISTS challenge_attempts (
        id SERIAL PRIMARY KEY,
        challenge_id INTEGER NOT NULL REFERENCES challenges (id) ON DELETE CASCADE,
        user_id INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
        erased_description TEXT DEFAULT NULL, -- If the user modified the challenge description (for example by adding people name)
        state INTEGER NOT NULL DEFAULT 0, -- Whether the challenge attempt holding (0), completed (1), failed (2), or skipped (3)
        attempted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

CREATE TABLE
    IF NOT EXISTS scores (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
        challenge_id INTEGER NOT NULL REFERENCES challenges (id) ON DELETE CASCADE,
        score INTEGER NOT NULL,
        malus INTEGER NOT NULL DEFAULT 0,
        completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

CREATE TABLE
    IF NOT EXISTS test_health (
        id SERIAL PRIMARY KEY,
        message VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ); 

-- ===========================================================================
-- =============================== INSERT DATA ===============================
-- ===========================================================================

-- Insert test users with bcrypt hashed passwords
INSERT INTO
    users (username, password_hash, is_active, is_admin)
VALUES
    (
        'Jean',
        '$2a$12$0Bk0GhHFwdbXaFCK8eQ5DOkCyNI3nLP0FVEceZiGcHWziBaXnaGkK',
        TRUE,
        TRUE
    ),
    (
        'Michel',
        '$2a$12$0Bk0GhHFwdbXaFCK8eQ5DOkCyNI3nLP0FVEceZiGcHWziBaXnaGkK',
        TRUE,
        FALSE
    ),
    (
        'Pouloute',
        '$2a$12$0Bk0GhHFwdbXaFCK8eQ5DOkCyNI3nLP0FVEceZiGcHWziBaXnaGkK',
        TRUE,
        FALSE
    ),
    (
        'Pierre',
        '$2a$12$0Bk0GhHFwdbXaFCK8eQ5DOkCyNI3nLP0FVEceZiGcHWziBaXnaGkK',
        TRUE,
        FALSE
    ),
    (
        'Claude',
        '$2a$12$0Bk0GhHFwdbXaFCK8eQ5DOkCyNI3nLP0FVEceZiGcHWziBaXnaGkK',
        TRUE,
        FALSE
    ),
    (
        'Rene',
        '$2a$12$0Bk0GhHFwdbXaFCK8eQ5DOkCyNI3nLP0FVEceZiGcHWziBaXnaGkK',
        TRUE,
        FALSE
    ),
    (
        'Ilana',
        '$2a$12$0Bk0GhHFwdbXaFCK8eQ5DOkCyNI3nLP0FVEceZiGcHWziBaXnaGkK',
        TRUE,
        FALSE
    ) ON CONFLICT DO NOTHING;

-- Insert test challenges with varied rarity
INSERT INTO challenges (description, category, rarity, repetition) VALUES
('Tu dois chanter une chanson en mode karaoké. Mais attention : [people] choisit une contrainte (ex: chante comme un chanteur d''opéra, avec un accent étranger, ou en faisant du air-guitar).', 'Action', 1, 1),
('Fait un mime : ##Mime [people] faisant son activité la plus typique (ex: sa façon de râler, de draguer, ou de manger).##', 'Action', 1, 1),
('Tu dois mettre [1-10] coups de coussin à la personne de ton choix (Immunité totale pour les femmes).', 'Action', 3, 1),
('Tu dois mettre [1-10] coups de coussin à la personne de ton choix (Immunité totale pour les hommes).', 'Action', 3, 1),
('[people] et [people] prennent le contrôle de ton téléphone. Ils ont 30 secondes pour écrire le début d''un message (sans l''envoyer, ou peut etre que si !) à la dernière personne avec qui tu as discuté sur Instagram.', 'Action', 3, 1),
('Tu deviens un mime professionnel pendant [2-7] minutes. Si tu décroches un seul mot (même un AH), perdra 1000 points. (En gros tu la fermes)', 'Action', 2, 1),
('Twerke pendant 10 secondes en regardant [people] droit dans les yeux avec un air extrêmement sérieux. Si l''un de vous deux rigole, on recommence à zéro.', 'Action', 1, 1),
('Tu as de la chance : ton prochain défi sera automatiquement transféré à [people].', 'Action', 4, 1),
('L''ordinateur t''a pris en grippe : tu devras effectuer les deux prochains défis.', 'Action', 5, 1),
('[people] est ton Dieu. Jusqu''à ton prochain tour, tu dois t''incliner avant de lui parler et commencer chaque phrase par : Ô Grand(e) et Magnifique (là tu me le nom de la personne)...', 'Action', 2, 1),
('Écris un message de rupture (ou une déclaration d''amour) ultra mignonne et respectueuse à [people]. Tu dois lui lire à voix haute en tenant ses mains.', 'Action', 1, 1),
('Chaque fois que tu finis une phrase, tu dois ajouter un OK aigu et peu viril pendant [4-10] minutes (Si tu oublies, tu perds 100 points a chaque fois)', 'Action', 1, 1),
('Désigne un esclave sportif. Il doit faire [1-10] pompes. (Attention : [people] et [people] sont protégés par la ligue de protection des muscles).', 'Action', 2, 1),
('Désigne un esclave sportif. Il doit faire [1-10] squats. (Attention : [people] et [people] sont protégés par la ligue de protection des muscles).', 'Action', 2, 1),
('Toi et [people] êtes fusionnés pour les [1-5] prochains tours. Vous devez rester épaule contre épaule. Si l''un reçoit un défi, l''autre doit le faire aussi (même les defis donnés par d''autres personnes) (les variables aléatoires des defis sont aussi partagées, si il y a impossibilité pour l''un des deux joueurs de faire le défi, les deux joueurs sont exempts)', 'Action', 5, 1),
('Tu n''existes plus pendant [2-6] minutes. Personne ne doit te parler, te regarder ou répondre à tes provocations. Si tu arrives à faire craquer quelqu''un et qu''il te parle, c''est lui qui prend ta place de fantôme.', 'Action', 2, 1),
('Tu viens de trouver le TOTEM D''IMMUNITÉ : Tu peux annuler n''importe quel défi (le tien ou celui d''un autre). Attention cependant, il n''est utilisable qu''une seule fois et tu peut le perdre a tout moment !', 'Action', 5, 1),
('Tu viens de trouver le TOTEM D''IMMUNITÉ : Tu peux annuler n''importe quel défi (le tien ou celui d''un autre). Attention cependant, il n''est utilisable qu''une seule fois et tu peut le perdre a tout moment !', 'Action', 5, 1),
('Tu viens de trouver le TOTEM D''IMMUNITÉ : Tu peux annuler n''importe quel défi (le tien ou celui d''un autre). Attention cependant, il n''est utilisable qu''une seule fois et tu peut le perdre a tout moment !', 'Action', 5, 1),
('Le TOTEM D''IMMUNITÉ viens de disparaître du jeu. La personne qui le possédait le perd immédiatement.', 'Action', 4, 1),
('Le TOTEM D''IMMUNITÉ viens de disparaître du jeu. La personne qui le possédait le perd immédiatement.', 'Action', 4, 1),
('Tu deviens le commentateur officiel de la vie de [people]. Tu dois décrire ses moindres faits et gestes (boire, bouger, respirer) avec l''énergie d''une finale de Coupe du Monde pendant [4-10] minutes', 'Action', 1, 1),
('Mise à jour système : Ta langue ne fonctionne plus qu''avec l''accent marseillais le plus cliché possible pendant [3-7] minutes', 'Action', 1, 1),
('L''ordinateur a choisi ton/ta partenaire de danse : [people]. Vous devez danser un slow collé-serré pendant 1 minute complète. Tout le groupe doit vous fixer en silence et juger votre alchimie.', 'Action', 2, 1),
('Raconte une blague. Si personne ne rit (ou si c''est un bide total), [people] a le droit de te punir avec [1-5] coups de coussin bien placés.', 'Action', 1, 1),
('Le chrono est lancé ! Tu as 15 minutes pour composer et interpréter un freestyle rap de 20 secondes sur le thème de ton choix.', 'Action', 2, 1),
('Tu dois refaire exactement le dernier défi qui a été accompli. Si c''est impossible, tu devras doubler les récompenses (ou les punitions) de ton prochain défi.', 'Action', 3, 1),
('Tu dois refaire exactement le dernier défi qui a été accompli. Si c''est impossible, tu devras doubler les récompenses (ou les punitions) de ton prochain défi.', 'Action', 3, 1),
('Prends le téléphone de [people] et change son fond d''écran par l''image de ton choix (Image sur internet ou photo de sa galerie). Il devra garder ce fond d''écran jusqu''à la fin des vacances.', 'Action', 2, 1),
('[people] et [people] prennent ton téléphone et te choisissent un compte Instagram malaise (fan club d''aspirateurs, compte de fan d''une émission nulle, etc.). Tu dois t''abonner et rester ainsi pendant 2 semaines.', 'Action', 2, 1),
('Choisis une conversation active au hasard. Tu dois envoyer un seul emoji totalement hors contexte (ex: 🍆, 🤡 ou 💍). Interdiction formelle d''expliquer pourquoi pendant les 20 prochaines minutes.', 'Action', 2, 1),
('Tu es désormais l''ombre sonore de [people]. Tu dois répéter tout ce qu''il/elle dit, avec la même intonation, jusqu''à ton prochain tour.', 'Action', 2, 1),
('Le groupe choisit un mot (ex: Choucroute, Zizi ou Quoicoubeh). Tu dois l''insérer de manière fluide dans CHAQUE phrase que tu prononces jusqu''à ton prochain tour.', 'Action', 1, 1),
('Pendant [5-15] minutes, tu es l''esclave personnel de [people]. S''il/elle a soif, faim, ou veut que tu lui grattes le dos, tu t''exécutes avec le sourire. Bonus : Si tu es un serviteur parfait, tu gagnes 300 points à la fin.', 'Action', 2, 1),
('Une faille temporelle te touche ! Tu dois agir, bouger et parler en Slow Motion (ralenti extrême) pendant [1-5] minutes', 'Action', 1, 1),
('Mets un coussin sur ta tête. Tu dois le garder en équilibre pendant [2-5] minutes, même quand tu bouges ou parles.', 'Action', 1, 1),
('Embrasse [people] sur la joue (ou ailleurs avec consentement). Si vous refusez tous les deux : vous perdez chacun 500 points.', 'Action', 2, 1),
('Tu dois tenir la main de [people] sans jamais la lâcher jusqu''au tour de l''un de vous deux.', 'Action', 2, 1),
('Toi et [people] ne pouvez plus parler qu''en anglais (avec l''accent le plus snob possible) jusqu''au tour de l''un de vous deux. No French allowed!', 'Action', 2, 1),
('C''est l''heure du spectacle ! Choisis 2 complices pour danser une Macarena endiablée avec toi. (Les deux complices sont bien evidemment obligés de participer)', 'Action', 2, 1),
('Ouvre ta galerie photo. Fais défiler très vite et laisse [people] dire STOP. Tu dois montrer la photo sur laquelle il s''est arrêté à tout le monde. Pas de triche !', 'Action', 3, 1),
('Le sort s''acharne... Tu perds 1000 points immédiatement.', 'Action', 4, 1),
('Bravo ! Tu es le chouchou de l''ordinateur. Tu gagnes 500 points sans rien faire. Profite, ça ne durera pas !', 'Action', 4, 1),
('Choisis une victime. Vous jouez au ''Chifoumi'' en une manche. Si tu gagnes, tu lui voles 500 points. Si tu perds, c''est lui qui te les prend.', 'Action', 2, 1),
('Tu es le plus fort ? ou le plus nul ?. Tous les joueurs doivent te donner 100 points, ou tu dois distribuer 100 points à chaque joueur.', 'Action', 3, 1),
('Le prochain défi que tu tireras vaudra le double de points (en gain ou en perte). Tu peux choisir de donner ce bonus/malus à [people] si tu as peur ! (Si le prochain défi n''utilise pas de points, cela s''appliquera au défi suivant jusqu''à ce qu''un défi avec points soit tiré)', 'Action', 4, 1),
('Garde un visage de marbre pendant 60 secondes. Tout le monde va essayer de te faire rire (sans te toucher). Si tu tiens, tu gagnes 600 points. Si tu ris, tu en perds 400.', 'Action', 2, 1),
('Simule une rupture amoureuse déchue avec [people] pendant 2 minutes. On veut des larmes et des reproches sur des détails nuls (ex: la façon dont il/elle mange ses yaourts).', 'Action', 1, 1),
('Choisis un objet dans la pièce (une chaussure, une télécommande, un chips). Tu as 2 minutes pour convaincre le reste du groupe que cet objet est une relique sacrée valant 1 million d''euros.', 'Action', 1, 1),
('[people] et [people] vont te choisir un nouveau prénom. C''est ton nouveau prénom jusqu''a la fin de la soirée. (tu devras répondre UNIQUEMENT si on t''appelle par ce prénom)', 'Action', 2, 1),
('Tu peut choisir de voler 300 points au joueur qui a le plus haut score ou de donner 300 points à [people]', 'Action', 3, 1),
('Pendant les 3 prochains tours, tous les gains et pertes de points sont multipliés par 4. C''est le moment de prendre des risques !', 'Action', 5, 1),
('Une erreur système survient... Le prochain défi tiré par l''ordinateur sera une Boucle Temporelle. La personne qui le reçoit devra l''accomplir deux fois de suite (si c''est impossible, rien ne se passe)', 'Action', 4, 1),
('BRAQUAGE ! Tu échange tous tes points avec [people] ! Pour fêter ça, le nouveau plus riche des deux doit payer un compliment sincère au nouveau plus pauvre.', 'Action', 3, 1),
('Félicitations ! Tu viens d''accomplir le défi invisible. Tu gagnes 1 point (oui, un seul).', 'Action', 5, 1),
('Tu deviens le cobaye capillaire de [people]. Il/elle a carte blanche pour te créer une coiffure digne des pires podiums (pinces, élastiques, objets détournés). Condition : Tu dois arborer ce chef-d''œuvre avec fierté pendant [10-20] minutes', 'Action', 2, 1),
('Fusion de style immédiate ! [people] et [people] doivent échanger un vêtement visible (t-shirt, veste, pull, ou même chaussures) et le porter jusqu''à la fin de la soirée', 'Action', 2, 1),
('MISSION SECRÈTE : ##Tu as 45 minutes pour subtiliser un objet personnel à [people] (téléphone, briquet, chaussure) et le cacher dans la cuisine. Si tu n''es pas démasqué avant la fin du chrono, tu pourras choisir pour qui sera le prochain defis tiré (on ne prendra pas en compte le tirage de l''ordinateur) et tu gagnera 500 points##', 'Mission secrète', 4, 1),
('MISSION SECRÈTE : ##Tu as 45 minutes pour réussir à boire dans le verre de quelqu''un d''autre (avec son consentement, mais sans expliquer pourquoi !). Si tu réussis avant la fin du chrono, tu pourras choisir pour qui sera le prochain defis tiré (on ne prendra pas en compte le tirage de l''ordinateur) et tu gagnera 500 points##', 'Mission secrète', 4, 1),
('MISSION SECRÈTE : ##Tu as 45 minutes pour réussir à faire dire le mot ''Ananas'' à [people] sans qu''il se doute de rien (il ne doit pas t''accuser de faire ta mission secrète) (Attention, pour lui faire deviner le mot, tu ne doit pas prononcer ce mot !). Si tu y parviens avant la fin du chrono, tu pourras choisir pour qui sera le prochain defis tiré (on ne prendra pas en compte le tirage de l''ordinateur) et tu gagnera 500 points##', 'Mission secrète', 5, 1),
('MISSON SECRÈTE : ##Ceci n''est pas vraiment une mission secrète mais la prochaine personne qui prononce ton prénon perd 1000 points. Tu as le droit de prévenir qui tu veux et tu peut mentir sur les conséquences.##', 'Mission secrète', 4, 1),
('ALERTE GÉNÉRALE : Tout le monde doit toucher un mur. Le dernier perd 200 points. (En cas de litige: ##c''est [people] qui décide qui a touché le mur en dernier##)', 'Alerte générale', 2, 1),
('ALERTE GÉNÉRALE : Tout le monde doit lever les pieds du sol (sur une chaise, le canapé, etc.). Le dernier perd 200 points. (En cas de litige: ##c''est [people] qui décide qui a levé les pieds en dernier##)', 'Alerte générale', 2, 1),
('ALERTE GÉNÉRALE : Tout le monde doit changer de place. Interdiction de se rasseoir à côté des deux mêmes personnes qu''avant. Les deux derniers installés perdent 200 points chacun. (En cas de litige: ##c''est [people] qui décide qui s''est assis en dernier##)', 'Alerte générale', 2, 1),
('Quel est le moment où tu t''es dit pour la première fois : ''Ok, ce groupe est vraiment composé de gogoles'' ? Raconte l''anecdote avec émotion.', 'Vérité', 1, 1),
('Classe tout le monde du plus ''génie incompris'' au plus ''cerveau en mode économie d''énergie''. Justifie ton top 3 et ton dernier. (Après : ##Donne un calcul mental complexe (exemple: [11-100]x[11-100]) à la personne que tu as classée dernière. Si elle échoue, il/elle perd 200 points.##)', 'Vérité', 2, 1),
('C''est quoi ton record de ''flemme d''hygiène'' ? (Jours sans douche, même caleçon, brossage de dents oublié...). On veut les détails croustillants.', 'Vérité', 1, 1),
('Si tes parents avaient accès à tes messages groupés ou à ta galerie photo là maintenant, quelle serait la première chose pour laquelle ils te renieraient ?', 'Vérité', 2, 1),
('Pose une question à [people] qui pourrait potentiellement briser son couple ou sa réputation. S''il/elle refuse de répondre, il/elle reçoit [5-10] coups de coussin par tout le monde.', 'Vérité', 4, 1),
('Si tu pouvais voler une qualité (physique ou mentale) à [people] pour l''avoir à sa place, ce serait quoi ? Et quelle qualité lui donnerais-tu en échange pour compenser ?', 'Vérité', 1, 1),
('Quelle est la chose la plus proche d''un passage en prison que tu as faite ? (Même si c''était juste voler un bonbon à 4 ans, on veut du drama).', 'Vérité', 2, 1),
('Donne-toi une note de 1 à 10. En meme temps, [people] et [people] doivent se mettre d''accord pour te donner une note ''honnête''. Si l''écart est de plus de 2 points, tu perds 100 points.', 'Vérité', 2, 1),
('Vous venez de gagner un voyage tous frais payés n''importe où dans le monde, mais vous ne pouvez y aller que si vous emmenez avec vous trois des personnes que vous détestez le plus. Qui sont-ils et où allez-vous ?', 'Vérité', 2, 1),
('Un génie t''offre 3 vœux, mais 2 d''entre eux doivent être pour les autres joueurs. Qui choisis-tu et que leur donnes-tu (en bien ou en mal) ?', 'Vérité', 1, 1),
('On est les derniers humains sur Terre. Tu dois choisir une personne ici pour repeupler la planète (hors ton/ta partenaire actuel/le). Argumente ton choix.', 'Vérité', 3, 1),
('Raconte ton dernier ''gros fail'' (amour, étude, ou vie quotidienne).', 'Vérité', 1, 1),
('Quelle est la plus grande idée fausse que les gens ont sur toi quand ils ne te connaissent pas ? À l''inverse, demande à [people] de dire quelle a été sa première impression (négative) de toi quand vous vous êtes rencontrés.', 'Vérité', 1, 1),
('Chaque joueur doit citer un de tes ''Red Flags'' (un défaut qui fait fuir). Tu dois choisir celui qui est le plus vrai selon toi. La personne qui l''a cité gagne 200 points.', 'Vérité', 2, 1),
('Choisis [people]. Tu dois raconter sa vie pendant 1 minute comme si tu étais lui/elle, en insistant sur ses travers.', 'Vérité', 1, 1),
('Tu lances une entreprise illégale. Quel est le business et quels rôles donnes-tu à chaque personne autour de la table pour que vous ne finissiez pas en prison ?', 'Vérité', 2, 1),
('Tu dois abandonner soit la possibilité de verrouiller ton téléphone (il reste ouvert à tous), soit la possibilité d''effacer ton historique internet. Lequel abandonnes-tu ?', 'Vérité', 2, 1),
('Tu dois abandonner soit le droit de porter des vêtements à ta taille (toujours trop petits ou trop grands), soit le droit de te coiffer. Tu choisiras quel look pour le restant de tes jours ?', 'Vérité', 1, 1),
('Tu dois abandonner soit le goût salé, soit le goût sucré. Lequel abandonnes-tu ?', 'Vérité', 1, 1),
('Tu préfères avoir 80 ans ou 5 ans d''âge mental ? (Si 80 ans : ##Marche avec une canne imaginaire et plains-toi de ton dos dès que tu te déplaces pendant [5-10] minutes.##) (Si 5 ans : ##Tu dois t''asseoir par terre et demander la permission à [people] pour chaque action (boire, parler, bouger) pendant [5-10] minutes.##)', 'Vérité', 2, 1),
('Tu préfères ne plus jamais pouvoir courir ou ne plus jamais pouvoir t''asseoir ? (Si courir : ##Tu dois faire ton prochain déplacement dans la pièce au ralenti extrême.##) (Si s''asseoir : ##Tu restes debout pendant les [2-10] prochaines minutes, même si tout le monde est assis.##)', 'Vérité', 2, 1),
('Tu préfères que tes parents voient tes likes Instagram ou que [people] voie ta galerie photo ?', 'Vérité', 2, 1),
('Tu préfères ne pouvoir parler qu''en chantant ou ne pouvoir parler qu''en criant ? Applique ton choix pour répondre à la question !', 'Vérité', 1, 1),
('Tu préfères être le majordome de [people] ou que [people] soit ton garde du corps ? (Si majordome : ##Tu dois lui servir son prochain verre avec une révérence.##) (Si garde du corps : ##la personne doit rester debout derrière toi et te fixer intensément sans sourire pendant 3 minutes.##)', 'Vérité', 1, 1),
('Tu préfères être immensément riche mais détesté de tous ou pauvre mais adoré ? (Si riche/détesté : ##Tout le monde peut te lancer un petit objet mou (coussin?) en t''insultant gentiment.##) (Si pauvre/adoré : ##Tu dois faire un câlin à [people] et [people] en les remerciant d''exister.##)', 'Vérité', 2, 1),
('Tu préfères recevoir [1-10] coups de coussin de la part de [people] ou donner [1-10] coups de coussin à [people] ? (Attention, la vengeance est un plat qui se mange froid). (Applique ton choix immédiatement)', 'Vérité', 1, 1),
('Tu préfères être invisible aux yeux des autres ou que tout le monde lise dans tes pensées ? (Si invisible : ##Personne ne doit t''adresser la parole ou te regarder pendant [2-5] minutes. Si quelqu''un craque, il prend un malus de 100 points.##) (Si lecture de pensée : ##Tu dois révéler la dernière pensée honteuse que tu as eue à propos d''une personne dans cette pièce.##)', 'Vérité', 3, 1),
('Tu préfères confier les clés de ta maison à [people] ou ton historique de recherche Google à [people] ?', 'Vérité', 2, 1),
('On est sur un canot de sauvetage, mais il manque une place. Tu préfères te sacrifier ou désigner la personne qui doit sauter ? (Si tu choisis de désigner quelqu''un, dit qui ça serait et pourquoi)', 'Vérité', 3, 1),
('Si on était dans un film d''horreur, qui ici mourrait en premier à cause de sa stupidité ? Justifie.', 'Vérité', 1, 1),
('Si on devait tous survivre sur une île déserte, quelle est la compétence de [people] qui nous ferait tous mourir en moins de deux jours ? Argumente.', 'Vérité', 1, 1),
('Écris un secret inavouable sur un papier et deux mensonges crédibles. [people] doit lire les trois à voix haute. Le groupe doit voter pour le vrai secret. Si la majorité trouve, tu prends [1-5] coups de coussin. Si tu les as bernés, ils en prennent tous un !', 'Vérité', 3, 1),
('Si tu devais commettre un crime parfait, quelle personne ici choisirais-tu comme complice pour être sûr qu''elle ne te balancera jamais ?', 'Vérité', 2, 1),
('Si tu pouvais effacer une personne de ce groupe de ta mémoire (juste pour redécouvrir sa rencontre), qui serait-ce et pourquoi ?', 'Vérité', 1, 1),
('Si tu pouvais revenir en arrière et changer une seule décision que tu as prise ces 3 dernières années, laquelle serait-ce ?', 'Vérité', 1, 1),
('Si ce groupe devait se transformer en émission de survie et que tu devais éliminer UNE personne pour sauver les autres, qui partirait en premier ? Justifie ton choix.', 'Vérité', 3, 1),
('Montre à tout le monde l''application sur ton téléphone dont tu as le plus honte (ou ton temps d''écran honteux sur une app).', 'Vérité', 3, 1);

-- ============================ INDEXES FOR PERFORMANCE OPTIMIZATION ============================

-- Scores table
CREATE INDEX IF NOT EXISTS idx_scores_user_id ON scores (user_id);

-- Challenges table
CREATE INDEX IF NOT EXISTS idx_challenges_category ON challenges (category);
CREATE INDEX IF NOT EXISTS idx_challenges_rarity ON challenges (rarity);

-- Challenge attempts table
CREATE INDEX IF NOT EXISTS idx_challenge_attempts_challenge_id ON challenge_attempts (challenge_id);
CREATE INDEX IF NOT EXISTS idx_challenge_attempts_user_id ON challenge_attempts (user_id);

-- ============================ ADD TEST HEALTH ============================

INSERT INTO test_health (message) VALUES ('Database initialized successfully');

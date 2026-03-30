Devoir technique – Développeur Web Junior

Projet : Version lite du site vitrine vireel.umdeny.com


Questions de compréhension 

1. Qu'est-ce que Wemoni ? Différence entre porteur de projet et investisseur ?  
   Wemonii est une plateforme de crowdfunding qui met en relation des porteurs de projet (cherchant des financements) et des investisseurs (souhaitant placer des fonds). 
   Le porteur de projet propose son idée, l'investisseur évalue le projet et apporte des capitaux en échange d'une participation ou d'un retour financier.

2. Différence entre Cherryz WiFi Zone et Cherryz Internet B2B ?  
   Cherryz WiFi Zone est un service de hotspots wifi publics destiné aux particuliers, cafés, lieux publics. 
   Cherryz Internet B2B est une solution pour entreprises, offrant des connexions dédiées, sécurisées et adaptées aux besoins professionnels (bande passante garantie, SLAs).

3. Qu'est-ce que Badawa ? À qui s'adresse ce service ?  
   Badawa est un service de micro-crédit solidaire, destiné principalement aux petits commerçants et entrepreneurs informels, leur permettant d'obtenir rapidement des financements à taux réduit pour développer leur activité.

4. Prix de la formation P2P complète ? Module gratuit ?  
   La formation P2P complète est à 50 000 XAF et comporte 12 modules. 
   Un module gratuit « Introduction au trading P2P » est accessible via inscription sur le site, sans frais.

5. Tarifs coworking Vireel (normaux et promo) :  
   


Outils utilisés

- Langages : HTML, CSS, JavaScript 
- Icônes : Font Awesome (CDN)
- Police : Google Fonts (Inter)
- IA : ChatGPT (pour la génération de contenu textuel), DeepSeek (en ce qui concerne la programmation, et les corrections du codes) 


Processus de développement 

1. Analyse du brief : lecture complète des exigences, listage des sections obligatoires, compréhension des questions.
2. Architecture : découpage en sections logiques (hero, about, projets, formation, coworking, quiz, rdv, footer).
3. Design responsive : écriture du CSS avec approche mobile puis media queries pour desktop.
4. Intégration HTML : structure , ajout des données nécessaires (tarifs, liens cal.com, bio, etc.).
5. Remplissage des contenus : rédaction des textes (bio, formation, tarifs).
6. JavaScript :
   - Compteurs animés 
   - Validation du formulaire coworking.
   - Quiz interactif (5 questions = recommandation).
   - Menu mobile toggle.
7. Tests : validation responsive, fonctionnement des compteurs, du quiz et du formulaire, vérification des liens.
8. Documentation : rédaction du README.


Utilisation de l’IA

J’ai utilisé ChatGPT pour :
- Générer du contenu textuel (bio de Yvan TADIE, descriptions des projets) de manière fluide et professionnelle.
- Générer des prix et des promos pour les services de location d'espaces de Coworking (je n'ai pas pu trouver les tarifs réels pour le service de Coworking Vireel)

J’ai utilisé DeepSeek pour :
- Corriger rapidement quelques erreurs de syntaxe CSS (notamment les dégradés et l’animation des compteurs).
- Aider à structurer la logique du quiz (recommandations basées sur les réponses).
- Générer le competeur animé (fonction JavaScript pour animer le compteur de chiffres en haut de page).


Difficultés rencontrées et résolutions

- Quiz : le résultat devait être personnalisé. J’ai conçu une logique simple basée sur les valeurs des réponses pour essayer de couvrir toutes les combinaisons.

---

Améliorations possibles avec plus de temps

- Enregistrer les réservations de coworking dans une base de données et envoyer un email de confirmation.
- Ajouter des transitions plus fluides entre les sections, un loader pour le quiz.
- Vérifier le rendu sur différents navigateurs et appareils plus poussés.
- Proposer une version anglaise.

---
title: Le time-sharing, ou temps partagé
annee: 1969
periode: 3
type_machine: Time-sharing
constructeurs:
- Bull
image: time-shr.jpg
intitule_original: Le Time-Sharing (1969) ou Temps Partagé
reference: 4,4
droits: G. Natan
aliases:
- /Histoire/+infos2/chr4inf4.htm
---

![](time-shr.jpg)

**A)** **Le poste de travail**

**I**l comportait une télé imprimante (TTY 35), ici équipée d'un lecteur perforateur de bande perforée.\
La ligne téléphonique ,dont le numéro d'appel était formé via le téléphone à cadran, était reliée au modem dès que la liaison était établie.\
Le modem généralement utilisé travaillait à la vitesse maximum autorisée en réseau commuté à cette époque : 120 bauds. (En Belgique, du moins)

Ce poste de travail, efficace pour l'époque, donnait accès aux larges possibilités de calcul d'un ordinateur central :\
Chez Bull-GE ce fut d'abord le système GE265 (1968), ensuite la série des GE600 puis HB6000.

Le poste TTY était très bruyant, comme vous pouvez vous en rendre compte si vous êtes équipés en multimédia.\
On a reproduit ici un dialogue entre ordinateur et utilisateur.\
Le TTY fut remplacé par les [Terminet 300 et 1200](/machines/terminet-1200/)

Une grande variété de terminaux furent acceptés au fur et à mesure. Voir le chapitre B.

Visible à FEBB\
-------------------\
*Sonorisé en .mp3*

**B) Note historique sur le Time-Sharing**

Le concept de "Temps partagé" sur un ordinateur remonte à **1957**.\
Il sera poursuivi activement au MIT, avec la collaboration de son concepteur, John Mac Carthy.\
Dès 1959, IBM et DEC y furent intéressés;\
C'est ainsi que naquit

**CTSS**, qui signifie ***C**ompatible **T**ime-**S**haring **S**ystem* (en français, « système accomplissant du temps partagé »), l'un des premiers systèmes d'exploitation à temps partagé. Il fut développé au MIT. La première publication de CTSS, ainsi que sa première utilisation dans un environnement à temps partagé, date de 1961 ; c'était en outre le premier système à posséder un utilitaire de formatage de texte informatisé, et l'un des premiers à proposer un Courriel entre utilisateurs.

Bien que CTSS n'ait pas eu une grande influence du point de vue des détails techniques, il eut du moins l'importance capitale de montrer que le système du temps partagé était viable, et d'avoir pour successeur [Multics](/machines/multics/), dont tous les systèmes d'exploitation modernes sont issus, au moins dans l'esprit (à commencer par UNIX et toute sa descendance).

CTSS utilisait un ordinateur central IBM 7094 modifié (pour permettre la segmentation de la mémoire) qui contenait deux bancs de 32 768 mots de mémoire centrale, au lieu d'un seul. L'un des deux bancs était réservée au programme de surveillance du temps partagé, l'autre aux programmes utilisateur

(*cette note sur CTSS est basée sur l'article lui consacré dans Wikipédia*)

**C) Origine et évolution du service Time Sharing (Temps Partagé) chez GE, repris ensuite par Honeywell**.

De son côté, General Electric produisait aux USA, entre 1962 et 1965, une série d'ordinateurs GE 200. (voir  [http://www.dartmouth.edu/comp/about/archive/history/timeline/1960s.html](http://www.dartmouth.edu/comp/about/archive/history/timeline/1960s.html) et aussi\
 [http://www.smecc.org/g\_e\_\_200\_series\_computers.htm](http://www.smecc.org/g_e__200_series_computers.htm) )

Parallèlement, GE avait construit un ordinateur de télécommunication : le [Datanet 30](/machines/ge-265/).\
Un ensemble fut mis à l'université de Dartmouth dans le cadre d'un projet commun.\
Ce projet donna naissance à l'un des premiers services de Time-sharing, le MARK I de GE. Les autres étant celui d'IBM et DEC.

Des traces de ce projet existent encore, dont ci-dessous la liste de documents présents dans nos collections grâce à l'amabilité de Michel Lubelsky, un ancien du service Time Sharing à Bull Bruxelles.\
La mise à disposition du service GE Time-sharing pour les premiers clients eut lieu en 1968, aux US et peu après en Europe, presque simultanément avec celui d'IBM. En Europe, GE Information System avait fusionné avec Bull pour former Bull-GE qui diffusa naturellement ce service.

C'est aussi au fameux MIT que fut créé le système dédié Time-sharing "[MULTI](/machines/multics/)[CS](/machines/multics/)", tournant sur un GE 635.\
Les atouts de ce système constituèrent un avantage considérable pour le succès du Time-sharing "MARK III" de GE à partir de 1966.\
Le premier langage disponible avec compilateur interactif fut le BASIC. Ensuite d'autres langages furent disponibles, voir la liste.

Assez curieusement, John Mc Carthy, qui œuvra aussi au MIT, semble avoir tout ignoré du T.S. de GE. Il se concentrait en 1962 sur le Time-sharing avec un DEC PDP-1.

Signalons encore que le MARK I de GE fut suivi du MARK II en 1972, lequel permettait d'étendre les services via des réseau privés intercontinentaux.\
MARK III , 1975, marqua encore une évolution, avec un service de messagerie. MARK III a été arrêté en 2009, rendu obsolète par les services de "cloud computing".

Project GE-3864

![](time-sharing-miii-1-.jpg)

![](time-sharing-miii-2-.jpg)

Le réseau Mark III représenté en Europe en 1973 par Honeywell-Bull .\
Il comprenait trois centres interconnectés : à Cleveland, à Rockville et à Amsterdam.\
Les liaisons intercontinentales passaient ou par satellite ou par câble sous-marin, question de sécurité.\
\
*référence : Brochure de présentation MARK III*

Rosace (déposée par GE) qui figurait la structure informatique du réseau.\
Au centre, la mémoire de stockage des données. (Images exclues en ce temps là). Elle était gér'ée par des Honeywell 6080 ou des IBM /158 en background. En " foreground", H 6080 gèrent le temps partagé.\
Les plots jaunes représentent les concentrateurs centraux, type datanet. Les plots mauves représentent les concentrateurs haute vitesse (terminaux "lourds" avec procédure IBM 2780 ou 3780 ou G115 ou quelqu'autre encore). Haute vitesse s'entendait 2.400 à 4.800 bits/sec.\
Les plots verts représentent les concentrateurs de terminaux basse vitesse : 110 à 300 bits/sec ou moyenne vitesse (1.200 bits/sec pour le terminet 1200 par ex.)

| **Littérature disponible concernant le TIME-SHARING de l’époque GE et Honeywell Bull** |  |  |  |  |
| --- | --- | --- | --- | --- |
|  | **Origine** | **références** | **Titre** | **Année** |
| 1 | Dartmouth Computing | Project GE-3864 | Use of the Computer in a course in Number Theory | 1965 |
| 2 | id | id | Comp. Programs of use in element. Statistics | 1966 |
| 3 | id | id | Comp. Programs for use in the analysis of variance | 1966 |
| 4 | id | id | Use of the Computer in a Course in Logic | 1966 |
| 5 | id | id | Using the Comp. in the Constructive Linear Algebra | 1966 |
|  | id | id |  |  |
| 6 | GE Time Share Bruxelles |  | Introduction to MARK III | 1975 |
| 7 | GE MARK III service |  | Order Service System | 1976 |
| 8 | GE Inform Serv | 804218 | Linear Programming sample application | 1968 |
| 9 | GE MARK III | 5820.11 | Commercial overview | 1975 |
| 10 | HB MARK III |  | Présentation système et services | 1972 ? |
| 11 | GE Information Business Div | 5610.01B | DMS : Data Management System | 1975 |
| 12 | GE Information Services | 0900.45(3M) | Application Profiles | 1974 |
| 13 | GE Information Business Div | 5001.03A | Guide to Application Programs for Industry | 1976 |
| 14 | HB Network Inform Services |  | Présentation Directeurs et Services | 1972 ? |
| 15 | GE Information Services |  | TABOL MARK III Reference Manual | 1979 |
| 16 | Honeywell MARK III | 5604.81 rev2 | TABOL MARK III Reference Manual Foreground | 1975 |
| 17 | id | 5604.81-1 | Id, Supplement | 1976 |
| 18 | id | 5604.81-2 | Id, Supplement | 1977 |

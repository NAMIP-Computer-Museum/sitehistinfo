---
title: 'DPX/2 : les configurations'
annee: 1992
periode: 5
type_machine: Ordinateurs
constructeurs:
- Bull
generation: 4
generation_note: Processeurs RISC RS6000 dans le tableau de la fiche.
generation_source: fiche
image: dpx2-320.jpg
intitule_original: Bull Série DPX/2 de 1992 Détails Techniques
reference: 5,k
droits: G.Natan
visible: DPX/2 320 visible à FEBB
aliases:
- /Histoire/+infos2/chr5infk.htm
---

**LES CONFIGURATIONS MATERIELLES** :

| **Série DPX (1992)** | Stations de Travail | Serveurs |  |  |  |
| --- | --- | --- | --- | --- | --- |
|  | **PROSTATION 25** | **OPEN PC** | **DPX 2000** | **DPX/2 200** | **DPX/2 300** |
| Technologie | RISC RS6000 | RISC RS6000 | RISC RS6000 | RISC RS6000 | RISC RS6000 |
| Nombre de modèles | 2 | 5 | 2 | 3 | 3 |
| Unité Centrale : nombre Type ( I = Intel, MC = Motorola) | 1 I 486 25 Mhz | 1 de I 386sx à 20 Mhz au I 486 à 33 Mhz | 1 à 4 MC 68030 à 25 Mhz | 1 MC 68030 à 25 Mhz ou MC 68040 à 25 Mhz ou MC 6840 à 33 Mhz | 1 à 4 MC 68030 à 25 Mhz ou MC 68040 à 25 Mhz ou MC 6840 à 33 Mhz |
| Mémoire : Mini Maxi | 8 64 Mb | 2 64 Mb | 4 48 Mb | 4 52 Mb | 8 576 Mb |
| Disques capacité mini : capacité maxi : | 0,213 Gb 6,213 Gb | 0,080 Gb 2,760 Gb | 0,155 Gb 4,600 Gb | 0,150 Gb 3,075 Gb | 0,150 Gb 23,575 Gb |
| Système Opératoire | SCO UNIX | SCO UNIX | SPIX | B.O.S./68 K | B.O.S./68 K |
|  |  |  |  |  | image |

**LES LOGICIELS**

**Le Système d'exploitation**.

*SCO UNIX* ou *SPIX* dans les configurations de type stations de travail, sinon\
*B.O.S*. (Bull Open Software), un dérivé d'Unix System V Release 3.1 d'AT&T.\
Il intègre de plus des extensions issues de Berkeley et de SUN, ainsi que des extensions développées par Bull.

*EASYX* sert à réaliser une interface conviviale avec le système d'exploitation.

DPFX (Distributed Printing System) permet la gestion des états à imprimer dans un environnement multi-utilisateurs.

![](dpx2-320.jpg)

X-Windows et MOTIF/OSF pour la gestion graphique sur écran.

**Langages de Programmation disponibles**.

Le "*C*", basé sur celui de GREEN HILLS, conforme aux normes ANSI X3J11.\
Le "*C++*" de AT&T. C'est un pré-processeur qui génère du langage "C". Egalement conforme aux normes ANSI X3J11.\
Le *Fortran* de GREEN HILLS, conforme aux normes ANSI X3.9 1978.\
Le *Pascal* de GREEN HILLS\
Le Cobol/2 de Microfocus, conforme aux normes ANSI 74 et 85. Ce Cobol fut spécifiquement développé pour les architectures 16/32 bits.\
Le *RM COBOL 75*, développé par Ryan Mc Farland Inc.\
En plus des propriétés du Cobol/2, celui-ci est plus performant, gère les minuscules, les écrans couleur, une sécurité lors de la fermeture des fichiers, et diverses autres améliorations qui justifient aussi un prix plus élevé.

**Bases de Données**.

*ORACLE V6*.\
avec toutes ses fonctions SQL

*INFORMIX* plus rarement diffusé.

**Télécommunications**.

Le *BOS/TP* (Bull Open Software for Teleprocessing)\
Produit dérivé de USL TUXEDO, système puissant destiné au développement d'applications transactionnelles dans un environnement distribué.

Destiné à être serveur de télécommunications, le DPX disposait d'un nombre très important de logiciels spécifiques pour gérer les divers protocoles de télécommunication.\
Je ne vois pas l'utilité de les lister ici. Un lecteur intéressé peut toujours me contacter à ce sujet.

**Intelligence Artificielle**.

Générateur de systèmes experts : KOOL\
Outil de programmation pour définition des contraintes : *CHARME*.\
De très intéressantes applications furent réalisées grâce à ces outils, mais le succès de l'I.A. ne fut pas celui espéré.

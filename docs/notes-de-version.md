## Ce qui change en 0.2.6

Le classement se recalcule à chaque score saisi, mais rien ne disait s'il était
acquis ou s'il allait encore bouger. Il le dit maintenant, aux trois endroits
qui l'affichent — l'onglet Classement, l'écran de saisie des scores et l'écran
public sur la télé :

- **« Classement provisoire »** tant que des parties ne sont pas terminées, avec
  le nombre de parties qui manquent.
- Une fois tous les scores saisis, le classement annonce qu'il **ne bougera plus
  jusqu'au prochain tirage**.
- **« Classement final »** quand le concours est allé à son terme.

Le **bilan imprimé** porte un encadré quand on l'imprime en cours de concours :
une feuille punaisée au club montre un podium qui a l'air d'un résultat, et rien
ne permettait de savoir qu'il restait des parties à jouer.

Pour mettre à jour, remplacez seulement l'exécutable : le dossier `donnees` posé
à côté de lui garde le concours en cours.

---

**Version portable** : décompressez le dossier, posez-le où vous voulez, et
double-cliquez sur « Concours de petanque.exe ». Il n'y a rien à installer.
Gardez le dossier `donnees` à côté de l'exécutable : c'est lui qui fait que le
concours suit la clé USB.

**L'installeur** ne sert que sur un poste ancien auquel il manque Microsoft Edge
WebView2 : lui seul sait le récupérer. Le **MSI** est réservé au déploiement sur
un poste géré.

Windows affiche un avertissement au premier lancement, l'exécutable n'étant pas
signé. La notice d'installation explique quoi faire — et pourquoi apporter le
fichier sur une clé USB évite complètement cet écran :
<https://wicaonith.github.io/petbou/>

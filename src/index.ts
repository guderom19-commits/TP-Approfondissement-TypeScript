// Exercice 1 : Enums
enum StatutCommande {
  EnAttente,
  Expediee,
  Livree,
}

interface Commande {
  id: number;
  statut: StatutCommande;
}

function afficherEtat(commande: Commande): void {
  if (commande.statut === StatutCommande.Livree) {
    console.log("Colis reçu !");
  } else {
    console.log("En cours d'acheminement");
  }     
}

// Test Ex 1
const commande1: Commande = { id: 1, statut: StatutCommande.EnAttente };
const commande2: Commande = { id: 2, statut: StatutCommande.Livree };

afficherEtat(commande1);
afficherEtat(commande2);

// Exercice 2 : Classes et Encapsulation
interface Livre {
  titre: string;
  auteur: string;
}

class Bibliotheque {
  private catalogue: Livre[] = [];

  public ajouterLivre(nouveauLivre: Livre): void {
    this.catalogue.push(nouveauLivre);
  }

  public obtenirNombreLivres(): number {
    return this.catalogue.length;
  }
}

// Test Ex 2
const maBibliotheque = new Bibliotheque();

maBibliotheque.ajouterLivre({ titre: "1984", auteur: "George Orwell" });
maBibliotheque.ajouterLivre({ titre: "Le Petit Prince", auteur: "Antoine de Saint-Exupéry" });

console.log("Nombre de livres :", maBibliotheque.obtenirNombreLivres());

// console.log(maBibliotheque.catalogue);

// Exercice 3 : Génériques
class Boite<T> {
  contenu: T;

  constructor(valeur: T) {
    this.contenu = valeur;
  }

  regarder(): T {
    return this.contenu;
  }
}

// Test Ex 3
const boiteAString = new Boite<string>("Bonjour");
const boiteANumber = new Boite<number>(42);

const resultatString = boiteAString.regarder(); // TypeScript sait que c'est string
const resultatNumber = boiteANumber.regarder(); // TypeScript sait que c'est number

console.log("Boite string :", resultatString.toUpperCase());
console.log("Boite number :", resultatNumber.toFixed(2));

// Exercice 4 : Utility Types (Partial) - Bonus
function mettreAJourLivre(livreOriginal: Livre, modifications: Partial<Livre>): Livre {
  return { ...livreOriginal, ...modifications };
}

// Test Ex 4
const livreOriginal: Livre = { titre: "Dune", auteur: "Frank Herbert" };
const livreMaj = mettreAJourLivre(livreOriginal, { titre: "Dune (édition révisée)" });

console.log("Livre original :", livreOriginal);
console.log("Livre mis à jour :", livreMaj);

// CLASSE HORLOGE
class Horloge {
    constructor() {
        this.heureActuelle = new Date();
        this.fuseauHoraire = "UTC";
        this.modeAffichage = true;
    }

    synchroniser() {
        this.heureActuelle = new Date();
    }

    getHeureActuelle() {
        return this.heureActuelle.toLocaleTimeString();
    }
}

// AFFICHAGE
let horloge = new Horloge();
horloge.synchroniser();

document.getElementById("horloge").innerHTML = 
    "<h2>🕐 Classe Horloge</h2>" +
    "<p>Heure actuelle : " + horloge.getHeureActuelle() + "</p>" +
    "<p>Fuseau horaire : " + horloge.fuseauHoraire + "</p>" +
    "<p>Mode affichage : " + horloge.modeAffichage + "</p>";

    // CLASSE UTILISATEUR
class Utilisateur {
    constructor() {
        this.id = 1;
        this.nom = "COGNI Akouvi Roda";
        this.preferences = ["programmation", "cuisine"];
        this.heuresActives = ["08h00", "17h30"];
    }

    definirPref(pref) {
        this.preferences.push(pref);
    }

    consulterPlanning() {
        return "Consultation du planning de " + this.nom;
    }

    demanderSuggestion() {
        return "Suggestion demandée par " + this.nom;
    }
}

// AFFICHAGE
let utilisateur = new Utilisateur();

document.getElementById("horloge").innerHTML +=
    "<h2>👤 Classe Utilisateur</h2>" +
    "<p>ID : " + utilisateur.id + "</p>" +
    "<p>Nom : " + utilisateur.nom + "</p>" +
    "<p>Préférences : " + utilisateur.preferences + "</p>" +
    "<p>Heures actives : " + utilisateur.heuresActives + "</p>" +
    "<p>" + utilisateur.consulterPlanning() + "</p>" +
    "<p>" + utilisateur.demanderSuggestion() + "</p>";

// CLASSE PLANNING
class Planning {
    constructor() {
        this.id = 1;
        this.date = new Date();
        this.taches = [];
        this.scoreOptimisation = 0.0;
    }

    ajouterTache(tache) {
        this.taches.push(tache);
    }

    genererResume() {
        return "Planning du " + this.date.toLocaleDateString();
    }

    detecterConflits() {
        return "Aucun conflit détecté !";
    }
}

// CLASSE TACHE
class Tache {
    constructor() {
        this.id = 1;
        this.titre = "Finir exercice HTML";
        this.heureDebut = "08h00";
        this.duree = 60;
        this.statut = "En cours";
    }

    demarrer() {
        this.statut = "Démarrée ✅";
    }

    terminer() {
        this.statut = "Terminée 🎉";
    }

    estEnRetard() {
        return false;
    }
}

// CLASSE RAPPEL
class Rappel {
    constructor() {
        this.id = 1;
        this.message = "Ne pas oublier l'exercice !";
        this.dateEcheance = new Date();
        this.type = "Urgent";
        this.genrePeEn = true;
    }

    declencher() {
        return "🔔 Rappel : " + this.message;
    }

    annuler() {
        return "Rappel annulé !";
    }
}

// AFFICHAGE PLANNING
let planning = new Planning();
document.getElementById("horloge").innerHTML +=
    "<h2>  Planning</h2>" +
    "<p>ID : " + planning.id + "</p>" +
    "<p>" + planning.genererResume() + "</p>" +
    "<p>" + planning.detecterConflits() + "</p>";

// AFFICHAGE TACHE
let tache = new Tache();
tache.demarrer();
document.getElementById("horloge").innerHTML +=
    "<h2>  Tache</h2>" +
    "<p>ID : " + tache.id + "</p>" +
    "<p>Titre : " + tache.titre + "</p>" +
    "<p>Statut : " + tache.statut + "</p>" +
    "<p>En retard : " + tache.estEnRetard() + "</p>";

// AFFICHAGE RAPPEL
let rappel = new Rappel();
document.getElementById("horloge").innerHTML +=
    "<h2> Classe Rappel</h2>" +
    "<p>ID : " + rappel.id + "</p>" +
    "<p>" + rappel.declencher() + "</p>" +
    "<p>Type : " + rappel.type + "</p>";
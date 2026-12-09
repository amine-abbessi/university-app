import { useContext, useState } from "react";
import "./Etudiants.css";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentContext";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const { etudiants, setEtudiants } = useContext(StudentContext);

  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  function ouvrirFormulaire() {
    setEtudiantAModifier(null);
    setAfficherFormulaire(true);
  }

  function fermerFormulaire() {
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };

    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
    fermerFormulaire();
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id),
    );
  }

  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? { ...etudiantModifie, id: etudiant.id }
          : etudiant,
      ),
    );

    fermerFormulaire();
  }

  const texteRecherche = recherche.toLowerCase();

  const etudiantsFiltres = etudiants.filter(
    (etudiant) =>
      etudiant.nom.toLowerCase().includes(texteRecherche) ||
      etudiant.prenom.toLowerCase().includes(texteRecherche) ||
      etudiant.filiere.toLowerCase().includes(texteRecherche),
  );

  return (
    <section className="etudiants">
      <h1>Gestion des étudiants</h1>

      <div className="actions">
        <button
          type="button"
          onClick={afficherFormulaire ? fermerFormulaire : ouvrirFormulaire}
        >
          {afficherFormulaire ? "Fermer le formulaire" : "Ajouter un étudiant"}
        </button>
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
        />
      )}

      <div className="recherche">
        <input
          type="text"
          placeholder="Rechercher par filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      <div className="liste-etudiants">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onModifier={modifierEtudiant}
            onSupprimer={supprimerEtudiant}
          />
        ))}
      </div>
    </section>
  );
}

export default Etudiants;

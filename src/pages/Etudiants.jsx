import { useContext, useState } from "react";
import "./Etudiants.css";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentContext";

function Etudiants() {
  const [recherche, setRecherche] = useState("");
  const {
    etudiants,
    loading,
    error,
    ajouterEtudiant,
    modifierEtudiant,
    supprimerEtudiant,
  } = useContext(StudentContext);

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

  function preparerModification(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }

  async function handleAjouter(nouvelEtudiant) {
    try {
      await ajouterEtudiant(nouvelEtudiant);
      fermerFormulaire();
    } catch (err) {
      console.error(err.message);
    }
  }

  async function handleModifier(etudiantModifie) {
    try {
      await modifierEtudiant(etudiantAModifier.id, etudiantModifie);
      fermerFormulaire();
    } catch (err) {
      console.error(err.message);
    }
  }

  const texteRecherche = recherche.toLowerCase();

  const etudiantsFiltres = etudiants.filter(
    (etudiant) =>
      etudiant.nom.toLowerCase().includes(texteRecherche) ||
      etudiant.prenom.toLowerCase().includes(texteRecherche) ||
      etudiant.filiere.toLowerCase().includes(texteRecherche),
  );

  if (loading) {
    return <p className="message">Chargement des étudiants...</p>;
  }

  if (error) {
    return <p className="message">Erreur : {error}</p>;
  }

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
          onAjouterEtudiant={handleAjouter}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={handleModifier}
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
            onModifier={preparerModification}
            onSupprimer={supprimerEtudiant}
          />
        ))}
      </div>
    </section>
  );
}

export default Etudiants;

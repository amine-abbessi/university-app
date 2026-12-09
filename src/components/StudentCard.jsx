import { useState } from "react";
import { Link } from "react-router-dom";
import "./StudentCard.css";

function StudentCard(props) {
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);
  const etudiant = props.etudiant;
  const ville = etudiant.ville || "Non renseignée";

  function basculerInformations() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <div className="card">
      {etudiant.image && <img src={etudiant.image} alt="Photo de l'étudiant" />}

      <h2>Fiche étudiant</h2>

      <p>
        <strong>Nom & Prénom :</strong> {etudiant.prenom} {etudiant.nom}
      </p>

      {coordonneesVisibles && (
        <>
          <p>
            <strong>Email :</strong> {etudiant.email}
          </p>
          <p>
            <strong>Téléphone :</strong> {etudiant.telephone}
          </p>
        </>
      )}

      <p>
        <strong>Filière :</strong> {etudiant.filiere}
      </p>
      <p>
        <strong>Année :</strong> {etudiant.anneeEtude}
      </p>
      <p>
        <strong>Groupe :</strong> {etudiant.groupe}
      </p>
      <p>
        <strong>Ville :</strong> {ville}
      </p>

      <div className="card-actions">
        <button type="button" onClick={basculerInformations}>
          {coordonneesVisibles
            ? "Masquer les coordonnées"
            : "Afficher les coordonnées"}
        </button>
        <a className="btn-contact" href={`mailto:${etudiant.email}`}>
          Contacter
        </a>
        <Link className="btn-detail" to={`/etudiants/${etudiant.id}`}>
          Détails
        </Link>
        <button type="button" onClick={() => props.onModifier(etudiant)}>
          Modifier
        </button>
        <button type="button" onClick={() => props.onSupprimer(etudiant.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default StudentCard;

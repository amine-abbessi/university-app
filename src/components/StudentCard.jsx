import { useState } from "react";
import "./StudentCard.css";

function StudentCard(props) {
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);
  const ville = props.ville || "Non renseignée";

  function basculerInformations() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <div className="card">
      <img src={props.image} alt="Photo de l'étudiant" />

      <h2>Fiche étudiant</h2>

      <p>
        <strong>Nom & Prénom :</strong> {props.prenom} {props.nom}
      </p>

      {coordonneesVisibles && (
        <>
          <p>
            <strong>Email :</strong> {props.email}
          </p>
          <p>
            <strong>Téléphone :</strong> {props.telephone}
          </p>
        </>
      )}

      <p>
        <strong>Filière :</strong> {props.filiere}
      </p>
      <p>
        <strong>Année :</strong> {props.anneeEtude}
      </p>
      <p>
        <strong>Groupe :</strong> {props.groupe}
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
        <a className="btn-contact" href={`mailto:${props.email}`}>
          Contacter
        </a>
        <button type="button" onClick={() => props.onModifier(props.id)}>
          Modifier
        </button>
        <button type="button" onClick={() => props.onSupprimer(props.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default StudentCard;

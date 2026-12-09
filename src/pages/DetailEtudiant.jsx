import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import "./DetailEtudiant.css";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants, loading } = useContext(StudentContext);

  const etudiant = etudiants.find((etudiant) => String(etudiant.id) === id);

  if (loading) {
    return <p className="chargement">Chargement de l'étudiant...</p>;
  }

  if (!etudiant) {
    return (
      <section className="detail-etudiant">
        <h2>Étudiant introuvable !</h2>
        <Link className="retour-link" to="/etudiants">
          ← Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-etudiant">
      <Link className="retour-link" to="/etudiants">
        ← Retour à la liste
      </Link>

      <h2>Détails de l'étudiant</h2>

      {etudiant.image && (
        <img src={etudiant.image} alt="Photo de l'étudiant" />
      )}

      <div className="detail-info">
        <p>
          <strong>Nom :</strong> {etudiant.nom}
        </p>
        <p>
          <strong>Prénom :</strong> {etudiant.prenom}
        </p>
        <p>
          <strong>Email :</strong> {etudiant.email}
        </p>
        <p>
          <strong>Téléphone :</strong> {etudiant.telephone}
        </p>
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
          <strong>Ville :</strong> {etudiant.ville || "Non renseignée"}
        </p>
      </div>
    </section>
  );
}

export default DetailEtudiant;

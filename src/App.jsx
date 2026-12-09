import { useState } from "react";
import "./App.css";
import { Header } from "./components/Header";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import StudentCard from "./components/StudentCard";
import studentImage from "./assets/student.jpg";
import SarraImage from "./assets/sarra-pic.png";
import MariemImage from "./assets/mariem-pic.png";
import YassineImage from "./assets/yassine-pic.jpg";

function App() {
  const [recherche, setRecherche] = useState("");
  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      prenom: "Slim",
      nom: "Boubaker",
      email: "slimboubaker@gmail.com",
      telephone: "+216 99 999 999",
      filiere: "Génie Logiciel et Systèmes d’Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 2",
      ville: "Mahdia",
      image: studentImage,
    },
    {
      id: 2,
      prenom: "Sarra",
      nom: "Trabelsi",
      email: "sarra.trabelsi@gmail.com",
      telephone: "+216 11 111 111",
      filiere: "Licence Computer Science",
      anneeEtude: "1ère année",
      groupe: "LCS 1",
      image: SarraImage,
    },
    {
      id: 3,
      prenom: "Mariem",
      nom: "Khalfallah",
      email: "mariem.khalfallah@gmail.com",
      telephone: "+216 33 333 333",
      filiere: "Licence Business Computing",
      anneeEtude: "2ème année",
      groupe: "LBC 2",
      image: MariemImage,
    },
  ]);

  function ajouterEtudiant() {
    const nouvelEtudiant = {
      id: Date.now(),
      nom: "Ben Salem",
      prenom: "Yassine",
      email: "yassine.bensalem@gmail.com",
      telephone: "+216 44 444 444",
      filiere: "Génie Logiciel et Systèmes d’Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 1",
      ville: "Kairouan",
      image: YassineImage,
    };

    setEtudiants([...etudiants, nouvelEtudiant]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id),
    );
  }

  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Saisir le nouveau prénom : ");

    if (nouveauPrenom !== null && nouveauPrenom.trim() !== "") {
      setEtudiants((anciensEtudiants) =>
        anciensEtudiants.map((etudiant) =>
          etudiant.id === id
            ? { ...etudiant, prenom: nouveauPrenom.trim() }
            : etudiant,
        ),
      );
    }
  }

  const texteRecherche = recherche.toLowerCase();

  const etudiantsFiltres = etudiants.filter(
    (etudiant) =>
      etudiant.nom.toLowerCase().includes(texteRecherche) ||
      etudiant.prenom.toLowerCase().includes(texteRecherche) ||
      etudiant.filiere.toLowerCase().includes(texteRecherche),
  );

  return (
    <div className="app">
      <Header />
      <Navbar />

      <div className="actions">
        <button type="button" onClick={ajouterEtudiant}>
          + Ajouter un étudiant
        </button>
      </div>

      <div className="recherche">
        <input
          type="text"
          placeholder="Rechercher par filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      <main className="liste-etudiants">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            id={etudiant.id}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
      </main>

      <Footer />
    </div>
  );
}

export default App;

import "./App.css";
import { Header } from "./components/Header";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import StudentCard from "./components/StudentCard";
import studentImage from "./assets/student.jpg";
import SarraImage from "./assets/sarra-pic.png";
import MariemImage from "./assets/mariem-pic.png";

const etudiants = [
  {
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
    prenom: "Mariem",
    nom: "Khalfallah",
    email: "mariem.khalfallah@gmail.com",
    telephone: "+216 33 333 333",
    filiere: "Licence Business Computing",
    anneeEtude: "2ème année",
    groupe: "LBC 2",
    image: MariemImage,
  },
];

function App() {
  return (
    <div className="app">
      <Header />
      <Navbar />

      <main className="liste-etudiants">
        {etudiants.map((etudiant) => (
          <StudentCard
            key={etudiant.email}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
          />
        ))}
      </main>

      <Footer />
    </div>
  );
}

export default App;

import { useState, useEffect } from "react";
import { StudentContext } from "./StudentContext";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentService";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function chargerEtudiants() {
      try {
        const data = await getStudents();
        setEtudiants(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    chargerEtudiants();
  }, []);

  async function ajouterEtudiant(nouvelEtudiant) {
    try {
      setError(null);

      const data = await addStudent(nouvelEtudiant);

      setEtudiants((anciens) => [...anciens, data]);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function modifierEtudiant(id, etudiantModifie) {
    try {
      setError(null);

      const data = await updateStudent(id, etudiantModifie);

      setEtudiants((anciens) => anciens.map((e) => (e.id === id ? data : e)));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function supprimerEtudiant(id) {
    try {
      setError(null);

      await deleteStudent(id);

      setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        loading,
        error,
        ajouterEtudiant,
        modifierEtudiant,
        supprimerEtudiant,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const PostulerOffre = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    offreId: id || null,
  });

  const [cvFile, setCvFile] = useState(null);
  const [lettreFile, setLettreFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const data = new FormData();
    data.append("nom", formData.nom);
    data.append("email", formData.email);
    data.append("telephone", formData.telephone);
    data.append("offreId", formData.offreId);
    if (cvFile) data.append("cv", cvFile);
    if (lettreFile) data.append("lettreMotivation", lettreFile);

    try {
      const res = await fetch("http://localhost:3000/candidatures", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });

      if (res.ok) {
        const result = await res.json();
        console.log("Candidature ajoutée :", result);
        navigate("/offres-postulee");
      } else {
        console.error("Erreur serveur");
      }
    } catch (error) {
      console.error("Erreur réseau :", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-lg shadow-md space-y-6"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-700">
          Postuler à l'offre
        </h2>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-600">Nom</label>
          <input
            type="text"
            name="nom"
            placeholder="Votre nom"
            onChange={handleChange}
            required
            className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-600">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Votre email"
            onChange={handleChange}
            required
            className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-600">Téléphone</label>
          <input
            type="text"
            name="telephone"
            placeholder="Votre téléphone"
            onChange={handleChange}
            required
            className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-600">CV (PDF)</label>
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setCvFile(e.target.files[0])}
            required
            className="border border-gray-300 rounded p-2"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-medium text-gray-600">Lettre de motivation (PDF)</label>
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setLettreFile(e.target.files[0])}
            required
            className="border border-gray-300 rounded p-2"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-300"
        >
          Soumettre
        </button>
      </form>
    </div>
  );
};

export default PostulerOffre;

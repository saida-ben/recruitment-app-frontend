
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

const AddPermission = () =>{

    const [formData, setFormData] = useState({
        nom: "",
        description: ""
    });

    const navigate = useNavigate();


  const handleChange = (e) => {
    const { name, value } = e.target;

      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };
  

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Formulaire envoyé :", formData);

        try {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:3000/permissions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                const data = await res.json();
                console.log("Réponse du serveur :", data);
                navigate('/permissions');
            }
        } catch (error) {
            console.error("Erreur réseau :", error);
        }
    };

    return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-4">
        <h2 className="text-2xl font-semibold text-center mb-4">Ajout d'un Role</h2>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={formData.nom}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          name="description"
          placeholder="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
        >
          Ajouter
        </button>
      </form>
    </div>
    )
}
export default AddPermission;

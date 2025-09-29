import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EditPermission = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [permission, setPermission] = useState({
    nom: "",
    description: ""
  });


  useEffect(() => {
    const token = localStorage.getItem('token');
    
    const fetchPermission = async () => {
        try {
            const res = await fetch(`http://localhost:3000/permissions/${id}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        if (!res.ok) {
            throw new Error('Failed to fetch permission');
        }

        const data = await res.json();
        setPermission(prev => ({
          ...prev,
          nom: data.nom,
          description: data.description,
        }));

      } catch (error) {
        console.error('Erreur lors du chargement de l\'utilisateur :', error);
      }
    };

    fetchPermission();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPermission(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');


    try {
      const payload = {
        nom: permission.nom,
        description: permission.description,
      };

      const res = await fetch(`http://localhost:3000/permissions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert('Permission modifié avec succès');
        navigate('/permissions');
      } else {
        alert('Échec de la modification');
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour :', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-4">
        <h2 className="text-2xl font-semibold text-center mb-4">Modifier permission</h2>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={permission.nom}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          name="description"
          placeholder="description"
          value={permission.description}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
        >
          Modifier la permission
        </button>
      </form>
    </div>
  );
};

export default EditPermission;
 
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EditOffre = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [role, setRole] = useState({
    nom: "",
    permissions: [],
  });

  const [permissions, setPermissions] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');

    const fetchRole = async () => {
      try {
        const res = await fetch(`http://localhost:3000/roles/${id}`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setRole({
          nom: data.nom,
          permissions: data.permissions.map(p => p.id), // ✅ on garde uniquement les IDs
        });
      } catch (error) {
        console.error('Erreur lors du chargement du rôle :', error);
      }
    };

    const fetchPermissions = async () => {
      try {
        const res = await fetch(`http://localhost:3000/permissions`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setPermissions(data);
      } catch (error) {
        console.error('Erreur lors du chargement des permissions :', error);
      }
    };

    fetchPermissions();
    fetchRole();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, multiple, options } = e.target;

    if (multiple) {
      const selectedValues = Array.from(options)
        .filter(option => option.selected)
        .map(option => parseInt(option.value));
      setRole(prev => ({
        ...prev,
        [name]: selectedValues,
      }));
    } else {
      setRole(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      const payload = {
        nom: role.nom,
        permissions: role.permissions,
      };

      const res = await fetch(`http://localhost:3000/roles/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert('Rôle modifié avec succès');
        navigate('/roles');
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
        <h2 className="text-2xl font-semibold text-center mb-4">Modifier un rôle</h2>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={role.nom}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          name="permissions"
          multiple
          value={role.permissions}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {permissions.map(p => (
            <option key={p.id} value={p.id}>
              {p.nom}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
        >
          Modifier le rôle
        </button>
      </form>
    </div>
  );
};

export default EditOffre;

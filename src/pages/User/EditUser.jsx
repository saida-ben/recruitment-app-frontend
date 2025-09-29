import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    nom: "",
    email: "",
    roleId: "",
    password: "",
    confirmPassword: ""
  });

  const [roles, setRoles] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');

    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:3000/users/${id}`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setUser(prev => ({
          ...prev,
          nom: data.nom,
          email: data.email,
          roleId: data.roleId,
        }));
      } catch (error) {
        console.error('Erreur lors du chargement de l\'utilisateur :', error);
      }
    };

    const fetchRoles = async () => {
      try {
        const res = await fetch(`http://localhost:3000/roles`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setRoles(data);
      } catch (error) {
        console.error('Erreur lors du chargement des rôles :', error);
      }
    };

    fetchUser();
    fetchRoles();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    // Optionnel : vérifier que les mots de passe correspondent
    if (user.password && user.password !== user.confirmPassword) {
      return alert("Les mots de passe ne correspondent pas.");
    }

    try {
      const payload = {
        nom: user.nom,
        email: user.email,
        roleId: user.roleId,
      };

      // Inclure le mot de passe seulement s’il est fourni
      if (user.password) {
        payload.password = user.password;
      }

      const res = await fetch(`http://localhost:3000/users/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert('Utilisateur modifié avec succès');
        navigate('/users');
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
        <h2 className="text-2xl font-semibold text-center mb-4">Modifier l'utilisateur</h2>

        <input
          type="text"
          name="nom"
          placeholder="Nom"
          value={user.nom}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          name="roleId"
          value={user.roleId}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">-- Sélectionner un rôle --</option>
          {roles.map(r => (
            <option key={r.id} value={r.id}>{r.nom}</option>
          ))}
        </select>

        <input
          type="password"
          name="password"
          placeholder="Mot de passe (laisser vide si inchangé)"
          value={user.password}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirmer mot de passe"
          value={user.confirmPassword}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
        >
          Modifier l'utilisateur
        </button>
      </form>
    </div>
  );
};

export default EditUser;
 
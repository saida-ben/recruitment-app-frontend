
import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { BsThreeDots } from "react-icons/bs";

const DetailsMenu = ({ userId }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const toggleMenu = () => setOpen(!open);

  const handleEdit = () => {
    navigate(`/edit-user/${userId}`);
  };

  const handleDelete = () => {
    console.log("Supprimer l'utilisateur avec ID:", userId);
    // Tu peux appeler ici une API DELETE si tu veux
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        className="text-gray-600 hover:text-gray-900 focus:outline-none"
        onClick={toggleMenu}
      >
        <BsThreeDots className="text-xl" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-10">
          <button
            onClick={handleEdit}
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Modifier
          </button>
          <button
            onClick={handleDelete}
            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-100"
          >
            Supprimer
          </button>
        </div>
      )}
    </div>
  );
};

export default DetailsMenu;
import React, { useEffect, useState } from 'react';
import { GridComponent, Inject, ColumnsDirective, ColumnDirective, Search, Page } from '@syncfusion/ej2-react-grids';
import { useStateContext } from '../../contexts/ContextProvider';
import { useNavigate } from 'react-router-dom';
import { Header, Button } from '../../components';
import { RiDeleteBinLine } from "react-icons/ri";

const CandidaturesList = () => {
  const toolbarOptions = ['Search'];
  const editing = { allowDeleting: true }; 
  const [candidatures, setCandidatures] = useState([]);
  const { currentColor } = useStateContext();
  const navigate = useNavigate();

  // 🌍 URL backend
  const API_URL = "http://localhost:3000";

  useEffect(() => {
    const fetchCandidatures = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_URL}/candidatures`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setCandidatures(data);
        } else {
          console.error('Failed to fetch candidatures');
        }
      } catch (error) {
        console.error('Error fetching candidatures:', error);
      }
    };
    fetchCandidatures();
  }, []);

  const columns = [
    { field: 'id', headerText: 'ID', textAlign: 'Center', width: 100 },
    { field: 'nom', headerText: 'Nom', textAlign: 'Center', width: 150 },
    { field: 'email', headerText: 'Email', textAlign: 'Center', width: 200 },
    { field: 'telephone', headerText: 'Téléphone', textAlign: 'Center', width: 150 },

    // ✅ Correction ici : lien complet avec API_URL
    { 
      field: 'cvUrl', 
      headerText: 'CV', 
      textAlign: 'Center', 
      width: 150, 
      template: (props) => (
        props.cvUrl 
          ? <a href={`${API_URL}/uploads/${props.cvUrl}`} target="_blank" rel="noreferrer">Voir CV</a> 
          : 'N/A'
      )
    },

    { 
      field: 'lettreMotivation', 
      headerText: 'Lettre', 
      textAlign: 'Center', 
      width: 150, 
      template: (props) => (
        props.lettreMotivation 
          ? <a href={`${API_URL}/uploads/${props.lettreMotivation}`} target="_blank" rel="noreferrer">Voir Lettre</a> 
          : 'N/A'
      )
    },

    { field: 'score', headerText: 'Score', textAlign: 'Center', width: 100 },
    { field: 'offreId', headerText: 'Offre ID', textAlign: 'Center', width: 100 },
  ];

  const actionTemplate = (props) => (
    <div className="flex justify-center items-center">
      <Button
        onClick={() => console.log('Supprimer candidature', props.id)}
        icon={<RiDeleteBinLine size={20} />}
        color="red"
      >
        <RiDeleteBinLine size={20} />
      </Button>
    </div>
  );

  return (
    <div className="m-2 md:m-10 mt-24 p-2 md:p-10 bg-white rounded-3xl">
      <div className="flex justify-between items-center mb-4">
        <Header category="" title="Candidatures" />
      </div>      
      <GridComponent
        dataSource={candidatures}
        width="auto"
        allowPaging
        allowSorting
        pageSettings={{ pageCount: 5 }}
        editSettings={editing}
        toolbar={toolbarOptions}
      >
        <ColumnsDirective>
          {columns.map((item, index) => <ColumnDirective key={index} {...item} />)}
          <ColumnDirective
            field="actions"
            headerText="Actions"
            width="150"
            textAlign="Center"
            template={actionTemplate}
          />
        </ColumnsDirective>
        <Inject services={[Search, Page]} />
      </GridComponent>
    </div>
  );
};

export default CandidaturesList;

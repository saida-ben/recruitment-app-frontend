import React, { useEffect, useState } from 'react';
import { GridComponent, Inject, ColumnsDirective, ColumnDirective, Search, Page } from '@syncfusion/ej2-react-grids';
import { useStateContext } from '../../contexts/ContextProvider';
import { useNavigate } from 'react-router-dom';
import { Header, Button } from '../../components';
import { RiDeleteBinLine } from "react-icons/ri";
import { BiSolidEdit } from "react-icons/bi";

const Offres = () => {
  const toolbarOptions = ['Search'];
  const editing = { allowDeleting: true, allowEditing: true };

  const [offres, setOffres] = useState([]);

  useEffect(() => {
    
    const fetchOffres = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:3000/offres', {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setOffres(data);
        } else {
          console.error('Failed to fetch offres');
        }
      } catch (error) {
        console.error('Error fetching offres:', error);
      }
  };
  fetchOffres();
}, []);

const rolesColumns = [
  { field: 'id', headerText: 'ID', textAlign: 'Center', width: 100 },
  { field: 'titre', headerText: 'titre', textAlign: 'Center', width: 150 },
  { field: 'description', headerText: 'description', textAlign: 'Center', width: 150 },
  { field: 'competences', headerText: 'competences', textAlign: 'Center', width: 150 },
]
  const { currentColor, currentMode } = useStateContext();

  const actionTemplate = (props) => {
  
  
  
    return (
    <div className="flex justify-center items-center">
      <Button
        onClick={() => handleDelete(props.id)}
        icon={<RiDeleteBinLine size={20} />}
        color= "red"
      >
        <RiDeleteBinLine size={20} />
      </Button>
      <Button
        onClick={() => handleEdit(props.id)}
        icon={<BiSolidEdit size={20} />}
        color="green"
      >
        <BiSolidEdit size={20} />
      </Button>
    </div>
    );
  };

  const navigate = useNavigate();
  return (
    <div className="m-2 md:m-10 mt-24 p-2 md:p-10 bg-white rounded-3xl">
      <div className="flex justify-between items-center mb-4">
        <Header category="" title="Roles" />
        <Button
          color="white"
          bgColor={currentColor}
          text="add offres"
          borderRadius="10px"
          onClick={() => navigate('/add-offre')}
        />
      </div>      
      <GridComponent
        dataSource={offres}
        width="auto"
        allowPaging
        allowSorting
        pageSettings={{ pageCount: 5 }}
        editSettings={editing}
        toolbar={toolbarOptions}
      >
        <ColumnsDirective>
          {/* eslint-disable-next-line react/jsx-props-no-spreading */}
          {rolesColumns.map((item, index) => <ColumnDirective key={index} {...item} />)}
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
export default Offres;

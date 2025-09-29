import React, { useEffect, useState } from 'react';
import { GridComponent, Inject, ColumnsDirective, ColumnDirective, Search, Page } from '@syncfusion/ej2-react-grids';
import { useStateContext } from '../../contexts/ContextProvider';
const { useNavigate } = require('react-router-dom');
import { Header, Button } from '../../components';
import { RiDeleteBinLine } from "react-icons/ri";
import { BiSolidEdit } from "react-icons/bi";

const Permissions = () => {
 
  const toolbarOptions = ['Search'];
  const editing = { allowDeleting: true, allowEditing: true };

  const [permissions, setPermissions] = useState([]);

  useEffect(() => {
    
    const fetchPermissions = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:3000/permissions', {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setPermissions(data);
        } else {
          console.error('Failed to fetch permissions');
        }
      } catch (error) {
        console.error('Error fetching permissions:', error);
      }
    };
    fetchPermissions();
  }, []);

  const permissionsColumns = [
    { field: 'id', headerText: 'ID', textAlign: 'Center', width: 100 },
    { field: 'nom', headerText: 'Name', textAlign: 'Center', width: 150 },
    { field: 'description', headerText: 'Description', textAlign: 'Center', width: 150 },
  ]

  const { currentColor, currentMode } = useStateContext();


  const actionTemplate = (props) => {
    
      const handleDelete = async (id) => {
        const token = localStorage.getItem('token');
        try{
          const res = await fetch(`http://localhost:3000/permissions/${id}`, {
            method: `DELETE`,
            headers: {
              'content-type': 'application/json',
              'authorization': `Bearer ${token}`,
            },
          });
            if (res.ok){
              setPermissions(prev => prev.filter(permissions => permissions.id !== id));
              alert("Permission deleted successfully");
            }else {
              console.error('Failed to delete permission');
              alert("Failed to delete permission");
            }
        }catch (error){
          console.error('Error deleting permission:', error);
          alert("Error deleting permission");
        }
      }
    
      const handleEdit = (id) => {
        navigate(`/edit-permission/${id}`);
      };

      return (
        <div className="flex justify-center items-center">
            <Button
              onClick={() => handleDelete(props.id)}
              icon={<RiDeleteBinLine size={20} />}
              color="red"
            >
            </Button>
            <Button
              onClick={() => handleEdit(props.id)}
              icon={<BiSolidEdit size={20} />}
              color="green"
            >
              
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
          text="add permission"
          borderRadius="10px"
          onClick={() => navigate('/add-permission')}
        />
      </div>      
      <GridComponent
        dataSource={permissions}
        width="auto"
        allowPaging
        allowSorting
        pageSettings={{ pageCount: 5 }}
        editSettings={editing}
        toolbar={toolbarOptions}
      >
        <ColumnsDirective>
          {/* eslint-disable-next-line react/jsx-props-no-spreading */}
          {permissionsColumns.map((item, index) => <ColumnDirective key={index} {...item} />)}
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


export default Permissions;

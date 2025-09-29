import React, { useEffect, useState } from 'react';
import { GridComponent, Inject, ColumnsDirective, ColumnDirective, Search, Page } from '@syncfusion/ej2-react-grids';
import { useStateContext } from '../../contexts/ContextProvider';
import { useNavigate } from 'react-router-dom';
import { Header, Button } from '../../components';
import { RiDeleteBinLine } from "react-icons/ri";
import { BiSolidEdit } from "react-icons/bi";

const Roles = () => {
  const toolbarOptions = ['Search'];
  const editing = { allowDeleting: true, allowEditing: true };

  const [roles, setRoles] = useState([]);

  useEffect(() => {
    
    const fetchRoles = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:3000/roles', {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setRoles(data);
        } else {
          console.error('Failed to fetch roles');
        }
      } catch (error) {
        console.error('Error fetching roles:', error);
      }
  };
  fetchRoles();
}, []);

const rolesColumns = [
  { field: 'id', headerText: 'ID', textAlign: 'Center', width: 100 },
  { field: 'nom', headerText: 'Name', textAlign: 'Center', width: 150 },
  { field: 'permissions', headerText: 'permission', textAlign: 'Center', width: 150 },
]
  const { currentColor, currentMode } = useStateContext();

  const actionTemplate = (props) => {
  
    const handleDelete = async (id) => {
      const token = localStorage.getItem('token');
      try{
        const res = await fetch(`http://localhost:3000/roles/${id}`, {
          method: `DELETE`,
          headers: {
            'content-type': 'application/json',
            'authorization': `Bearer ${token}`,
          },
        });

        if (res.ok) {
          setRoles(prev => prev.filter(role => role.id !== id));
          alert("Role deleted successfully");
        } else {
          console.error('Failed to delete role');
        }
      } catch (error) {
        console.error('Error deleting role:', error);
      }
    }
  
    const handleEdit = (id) => {
      navigate(`/edit-role/${id}`);
    };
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
          text="add role"
          borderRadius="10px"
          onClick={() => navigate('/add-role')}
        />
      </div>      
      <GridComponent
        dataSource={roles}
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
export default Roles;

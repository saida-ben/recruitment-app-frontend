import React, { useEffect, useState, useRef } from 'react';
import { GridComponent, Inject, ColumnsDirective, ColumnDirective, Search, Page } from '@syncfusion/ej2-react-grids';
import { useStateContext } from '../../contexts/ContextProvider';
import { useNavigate } from 'react-router-dom';
import { BsThreeDots } from "react-icons/bs";
import { BiSolidEdit } from "react-icons/bi";

import DetailsMenu from './DetailsMenu';
import { Header, Button } from '../../components';
import { RiDeleteBinLine } from "react-icons/ri";

const Users = () => {
  const toolbarOptions = ['Search'];
  const editing = { allowDeleting: true, allowEditing: true };

  const [users, setUsers] = useState([]);

  useEffect(() => {
    
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:3000/users', {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setUsers(data);
        } else {
          console.error('Failed to fetch users');
        }
      } catch (error) {
        console.error('Error fetching users:', error);
      }
  };
  fetchUsers();
}, []);

const usersColumns = [
  { field: 'id', headerText: 'ID', textAlign: 'Center', width: 100 },
  { field: 'nom', headerText: 'Name', textAlign: 'Center', width: 150 },
  { field: 'email', headerText: 'Email', textAlign: 'Center', width: 200 },
  { field: 'roleName', headerText: 'Role', textAlign: 'Center', width: 150 },
]
  const { currentColor, currentMode } = useStateContext();

  const navigate = useNavigate();
  const hundleAddUser = () => {
    navigate('/register');
  }




const actionTemplate = (props) => {

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if(!confirmed) return;

    try {
    const token = localStorage.getItem('token');
    const res = await fetch(`http://localhost:3000/users/${id}`, {
      method: `DELETE`,
      headers: {
        'content-type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    
    if (res.ok) {
      setUsers(prev => prev.filter(user => user.id !== id));
      alert('User deleted successfully');
    
    }else {
      console.error('echec');
    }

  }catch (error) {
    console.error('Error deleting user:', error);
    alert('Failed to delete user');
  }
};

  const handleEdit = (id) => {
    navigate(`/edit-user/${id}`);
  };
  return (
  <div className="flex justify-center items-center">
    <Button
      type="button"
      onClick={() => handleDelete(props.id)}
      icon= {<RiDeleteBinLine size={20} />}
      color="red"
    />
      
    <Button
      onClick={() => handleEdit(props.id)}
      icon= {<BiSolidEdit size={20} />}
      color="green"
    />
  </div>
  );
};
  return (
    <div className="m-2 md:m-10 mt-24 p-2 md:p-10 bg-white rounded-3xl">
      <div className="flex justify-between items-center mb-4">
        <Header category="" title="Users" />
        <Button
          color="white"
          bgColor={currentColor}
          text="add user"
          borderRadius="10px"
          onClick={hundleAddUser}
        />
      </div>

      
      <GridComponent
        dataSource={users}
        width="auto"
        allowPaging
        allowSorting
        pageSettings={{ pageCount: 5 }}
        editSettings={editing}
        toolbar={toolbarOptions}
      >
        <ColumnsDirective>
          {/* eslint-disable-next-line react/jsx-props-no-spreading */}
          {usersColumns.map((item, index) => <ColumnDirective key={index} {...item} />)}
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
export default Users;

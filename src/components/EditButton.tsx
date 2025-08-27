import { Button } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminContext } from '../contexts/AdminContext';
import './EditButton.css';

interface EditButtonProps {
  section: string;
}

const EditButton: React.FC<EditButtonProps> = ({ section }) => {
  const adminContext = useContext(AdminContext);
  const navigate = useNavigate();
  
  if (!adminContext) {
    return null;
  }
  
  const { isAdmin, isEditor } = adminContext;
  
  // Only show the edit button for admins and editors
  if (!(isAdmin || isEditor)) {
    return null;
  }
  
  const handleEditClick = () => {
    // Redirect to the admin panel for this section
    navigate(`/admin/${section}`);
  };
  
  return (
    <Button 
      type="primary" 
      icon={<EditOutlined />} 
      onClick={handleEditClick}
      className="edit-button"
      size="small"
    >
      Edit
    </Button>
  );
};

export default EditButton;
import { useContext } from 'react';
import { AdminContext } from '../contexts/AdminContext';
import PageLayout from '../components/public/PageLayout';
import UserProfile from '../components/public/UserProfile';
import './Page.css';

const ProfilePage = () => {
  const adminContext = useContext(AdminContext);
  
  if (!adminContext) {
    return <div>Loading...</div>;
  }
  
  const { isLoading } = adminContext;
  
  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }
  
  return (
    <PageLayout>
      <div className="page profile-page">
        <div className="page-content">
          <UserProfile />
        </div>
      </div>
    </PageLayout>
  );
};

export default ProfilePage;
import {  useEffect, useState } from 'react'
import UserSwitcher from './UserSwitcher';
export const UserProfile = ({ userId }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  useEffect(() => {
    setError(null)
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('User not found');
        }
        return res.json();
      })
      .then(item => {
        setUser(item);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <p>Loading user...</p>;
  if (error) return <p className='error'>Error: {error}</p>;
  if (!user) return null;

  return (
    <div >
      <h2>  User name:{user.name} --- Email: {user.email}</h2>
    </div>
  );
};


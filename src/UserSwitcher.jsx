
import {  useState } from 'react'
import { UserProfile } from './UserProfile';
export const UserSwitcher = () => {
  const [userId, setUserId] = useState(1);

  const goPrev = () => {
    setUserId(prev => (prev < 1000000? prev - 1 : prev));
  };

  const goNext = () => {
    setUserId(prev => (prev > -1000 ? prev + 1 : prev));
  };
      
  return (
   <>
      < div>
        <button onClick={goPrev} >Prev</button>
        <span style={{ margin: '0 10px' }}>User ID: {userId}</span>
        <button onClick={goNext} >Next</button>
      </div>
      <UserProfile userId={userId} />
  </>
  );
};
  
export default UserSwitcher;
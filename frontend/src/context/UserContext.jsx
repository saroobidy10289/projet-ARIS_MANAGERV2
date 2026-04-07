import { createContext, useContext, useState, useEffect } from 'react';
import api, { photoAPI } from '../services/api';

const UserContext = createContext();

export const UserProvider = ({ children, initialUser }) => {
  const [user, setUser] = useState(initialUser);
  const [profilePhoto, setProfilePhoto] = useState(null);

  useEffect(() => {
    if (initialUser) {
      setUser(initialUser);
      const savedPhoto = localStorage.getItem(`profilePhoto_${initialUser.id}`);
      if (savedPhoto) {
        setProfilePhoto(savedPhoto);
      } else {
        const photoUrl = photoAPI.getPhotoUrl(initialUser.id);
        setProfilePhoto(photoUrl);
      }
    }
  }, [initialUser]);

  const updateProfilePhoto = (photo) => {
    setProfilePhoto(photo);
    if (user) {
      localStorage.setItem(`profilePhoto_${user.id}`, photo);
    }
  };

  return (
    <UserContext.Provider value={{ user, setUser, profilePhoto, updateProfilePhoto }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);

import React from 'react';

const ProfilePage: React.FC = () => {
  return (
    <div>
      <h1>Профиль пользователя</h1>
      <p>Это защищенная страница. Если вы ее видите, значит вы успешно авторизовались!</p>
      <p>Добро пожаловать, Admin.</p>
    </div>
  );
};

export default ProfilePage;

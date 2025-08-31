import { useState } from "react"

const FavoriteCard = ({ fav, removeFavorite, editFavorite }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(fav.name);
  const [newEmail, setNewEmail] = useState(fav.email);

  const handleSave = () => {
    editFavorite(fav.id, newName, newEmail);
    setIsEditing(false);
  };

  return (
    <div
    >
      {isEditing ? (
        <>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <input
            type="email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
          />
          <button onClick={handleSave}>Guardar</button>
        </>
      ) : (
        <>
          <h3>{fav.name}</h3>
          <p>{fav.email}</p>
          <button onClick={() => setIsEditing(true)}>Editar</button>
        </>
      )}
      <button onClick={() => removeFavorite(fav.id)}>Eliminar</button>
    </div>
  );
};

export default FavoriteCard
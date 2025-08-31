import { useState, useEffect } from 'react'
import FavoriteCard from './components/FavoriteCard'
import './App.css'

function App() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  
  const [users, setUsers] = useState([])
  const [favorites, setFavorites] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const getUsers = async () => {
      try {
        const data = await fetch('https://jsonplaceholder.typicode.com/users')
        .then((res) => res.json())
        setUsers(data)
      } catch (error) {
        setError(error)
      } finally {
        setLoading(false)
      }
    }
    getUsers()
  }, [])

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const addFavorite = (user) => {
    if (!favorites.some((fav) => fav.id === user.id)) {
      setFavorites([...favorites, user]);
    }
  };

  const removeFavorite = (id) => {
    setFavorites(favorites.filter((fav) => fav.id !== id));
  };

  const editFavorite = (id, newName, newEmail) => {
    setFavorites(
      favorites.map((fav) =>
        fav.id === id ? { ...fav, name: newName, email: newEmail } : fav
      )
    );
  };

  if (error) return <p>There is an error: {error.message}</p>;
  if (loading) return <p>Loading...</p>;

  return (
    <>
      <section>

        <input type="text"
        placeholder='Search users...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />

        <h1>User List:</h1>
        {filteredUsers.map((user) => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <button onClick={() => addFavorite(user)}>Favorite</button>
          </div>
        ))}

        <h1>Favorites:</h1>
        {favorites.map((fav) => (
          <FavoriteCard
            key={fav.id}
            fav={fav}
            editFavorite={editFavorite}
            removeFavorite={removeFavorite}
          />
        ))}
      </section>
    </>
  );
}

export default App;

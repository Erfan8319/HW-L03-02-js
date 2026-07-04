import React, { useEffect, useState } from 'react'
import "./user.css"

const UserApp = () => {

    const[users, setUsers] = useState([]);
    const [newUser, setNewUser ] = useState({name:"",email:""});
  

const AddUser=(e) =>{ 
e.preventDefault();
if(!newUser.name && !newUser.email) alert("Please enter all fields.");

const UserObj ={
    id:Date.now(),
    name:newUser.name,
    email:newUser.email,
}
setUsers([...users,UserObj]);
localStorage.setItem("users", JSON.stringify(UserObj));
setNewUser({name: "",email:""});

}


    useEffect( () => {

        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setUsers(data.slice(0,5)))
    },[])

    const deleteUser = (id) => {
        const filteredUsers = users.filter(user => user.id !== id);
        setUsers (filteredUsers);
        localStorage.setItem("users", JSON.stringify(filteredUsers));
    }
  
    return (
    <div>
<h1>User Managment</h1>

<form onSubmit={AddUser} className="form">

    <input 
    type="text"
    placeholder="name"
    value={newUser.name}
    onChange={e =>setNewUser({...newUser,name: e.target.value}) }
    />
    <input
    type="email"
    placeholder="email"
    value={newUser.email}
    onChange={e => setNewUser({...newUser,email:e.target.value})}
    />

<button type="submit">add user</button>

</form>


<ul className="users-list">

{users.map(user=>(
<li key={user.id}>
    {user.name}: {user.email}
    <button onClick={() => deleteUser(user.id)}>
        Delete
    </button>

</li>
))}

</ul>
         
    </div>
  );
};

export default UserApp;
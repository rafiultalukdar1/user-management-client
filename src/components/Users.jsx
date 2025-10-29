import React, { use, useState } from 'react';

const Users = ({usersPromise}) => {
    const initialUsers = use(usersPromise);
    const [users, setUsers] = useState(initialUsers);

    const handleAddUsers = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;

        const newUsers = {name, email}

        // send to server
        fetch('http://localhost:3000/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUsers)
        })
            .then(res => res.json())
            .then(data => {
                console.log('after post:', data);
                const notunUser = [...users, data];
                setUsers(notunUser);
            })
    }
    
    return (
        <div>
            <div>
                <form onSubmit={handleAddUsers}>
                    <input name='name' type="text" placeholder='Name' /><br />
                    <input name='email' type="email" placeholder='Email' /><br />
                    <button>Add User</button>
                </form>
            </div>
            <div>
                {
                   users.map(user => <><h2 key={user.id}>{user.name}</h2><p key={user.id}>{user.email}</p></>)
                }
            </div>
        </div>
    );
};

export default Users;
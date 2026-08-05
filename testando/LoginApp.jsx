import React, {useState} from 'react';

function LoginApp() {
    const [tela, setTela] = useState('login');

    const handleLogin = () => {
        setTela('home');
    };

    const handleLogout = () => {
        setTela('login');
    };

    return (
        <div className='container'>
            {/*... UI renderizado com base em tela ...*/}
        </div>
    )
}
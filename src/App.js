import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from './slices/counterSlice';
import { login, logout } from './slices/authSlice';
import { toggleTheme } from './slices/themeSlice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'; // optional external styling

function App() {
  const count = useSelector(state => state.counter.value);
  const isLoggedIn = useSelector(state => state.auth.isLoggedIn);
  const user = useSelector(state => state.auth.user);
  const theme = useSelector(state => state.theme.mode);
  const dispatch = useDispatch();
  const [username, setUsername] = useState('');

  // Apply theme class to body
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const notify = msg => toast(msg);
  const buttonClass = `btn ${theme}`;

  return (
    <div className="container">
      <h1>🌗 Current Theme: {theme}</h1>
      <button className={buttonClass} onClick={() => {
        dispatch(toggleTheme());
        notify(`Switched to ${theme === 'light' ? 'dark' : 'light'} mode`);
      }}>
        Toggle Theme
      </button>

      <h2>🔢 Counter: {count}</h2>
      <div>
        <button className={buttonClass} onClick={() => {
          dispatch(increment());
          notify('Incremented!');
        }}>➕</button>
        <button className={buttonClass} onClick={() => {
          dispatch(decrement());
          notify('Decremented!');
        }}>➖</button>
        <button className={buttonClass} onClick={() => {
          dispatch(reset());
          notify('Counter reset!');
        }}>🔄</button>
      </div>

      <h2>{isLoggedIn ? `👋 Welcome, ${user}` : '🔒 Not Logged In'}</h2>
      {!isLoggedIn && (
        <div>
          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={e => setUsername(e.target.value)}
            className="input"
          />
          <button className={buttonClass} onClick={() => {
            if (username.trim()) {
              dispatch(login(username));
              notify(`Logged in as ${username}`);
              setUsername('');
            } else {
              notify('Please enter a name');
            }
          }}>
            Login
          </button>
        </div>
      )}
      {isLoggedIn && (
        <button className={buttonClass} onClick={() => {
          dispatch(logout());
          notify('Logged out');
        }}>
          Logout
        </button>
      )}

      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default App;

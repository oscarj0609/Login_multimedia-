// 1. REFERENCIAS A ELEMENTOS DE LA INTERFAZ
const loginSection = document.getElementById('login-section');
const registerSection = document.getElementById('register-section');
const messageElement = document.getElementById('mensaje');

// Formas de envío
const registerForm = document.getElementById('formulario-registro');
const loginForm = document.getElementById('formulario-login');

// Botones para alternar entre formularios
const goToRegister = document.getElementById('go-to-register');
const goToLogin = document.getElementById('go-to-login');

const API_URL = 'http://localhost:3000';

// 2. LÓGICA DE INTERCAMBIO DE VISTA (Toggle)
goToRegister.addEventListener('click', () => {
    loginSection.style.display = 'none';
    registerSection.style.display = 'block';
    messageElement.textContent = '';
    messageElement.style.color = 'white';
});

goToLogin.addEventListener('click', () => {
    registerSection.style.display = 'none';
    loginSection.style.display = 'block';
    messageElement.textContent = '';
    messageElement.style.color = 'white';
});

// 3. MANEJAR EL ENVÍO DEL FORMULARIO DE REGISTRO
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;

    try {
        const res = await fetch(`${API_URL}/registrar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();
        
        if (res.ok) {
            messageElement.style.color = '#2ecc71'; // Verde éxito
            messageElement.textContent = data.message;
            registerForm.reset();
            // Opcional: Volver al login tras 2 segundos de éxito
            setTimeout(() => goToLogin.click(), 2000);
        } else {
            messageElement.style.color = '#ff4d4d'; // Rojo error
            messageElement.textContent = data.error;
        }
    } catch (error) {
        messageElement.textContent = "Error de conexión con el servidor";
    }
});

// 4. MANEJAR EL ENVÍO DEL FORMULARIO DE LOGIN
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('log-username').value;
    const password = document.getElementById('log-password').value;

    try {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();

        if (res.ok) {
            messageElement.style.color = '#2ecc71';
            messageElement.textContent = data.message;
            
            // Guardar el token para futuras peticiones
            localStorage.setItem('token', data.token);
            loginForm.reset();
            
            alert('¡Login exitoso!');
            // Aquí podrías redireccionar: window.location.href = '/dashboard.html';
        } else {
            messageElement.style.color = '#ff4d4d';
            messageElement.textContent = data.error;
        }
    } catch (error) {
        messageElement.textContent = "Error de conexión con el servidor";
    }
});
const jwt = require('jsonwebtoken');

/**
 * Middleware para verificar la validez del token JWT en las solicitudes protegidas.
 * Se encarga de extraer el token del header, validarlo y permitir o denegar el acceso.
 */
const authenticateToken = (req, res, next) => {
    // Se obtiene el token del HTTP header 'Authorization'
    // Los tokens se envían usualmente en el formato "Bearer <TOKEN_JWT>"
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Extrae solo la parte del token (el string después de 'Bearer')

    // Si no hay token, el usuario no está autenticado
    if (token == null) {
        return res.status(401).json({ 
            error: 'Acceso denegado. Token de autenticación requerido.' 
        });
    }

    // Verificación del token usando la clave secreta del archivo .env
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        // Si el token es inválido, ha expirado o la firma no coincide
        if (err) {
            console.error('JWT error de verificación:', err.message);
            return res.status(403).json({ 
                error: 'Token inválido o expirado. Por favor, inicie sesión nuevamente.' 
            });
        }

        // Si el token es válido, guardamos la información del usuario en el objeto 'req'
        // Esto permite que las rutas que usen este middleware sepan quién está haciendo la petición
        req.user = user;
        
        // 'next()' da paso a la siguiente función o al controlador de la ruta
        next(); 
    });
};

// EXPORTACIÓN OBLIGATORIA: 
// Sin esta línea, require('./middleware/autenticacion_middleware') en servidor.js devolverá undefined.
module.exports = authenticateToken;
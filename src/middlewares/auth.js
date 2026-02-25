const jwt = require('jsonwebtoken');

const isAuthenticated = (req, res, next) => {
    const { authorization } = req.headers;

    if (!authorization) {
        return res.status(401).send({ message: 'Bearer token is missing' });
    }

    const [tokenType, token, ...rest] = authorization.split(' ');

    if (tokenType !== 'Bearer') {
        return res.status(400).send({ message: 'Token should be Bearer' });
    }
    if (!token) {
        return res.status(400).send({ message: 'Auth Token is missing' });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;
        next();
    } catch (error) {
        return res.status(401).send({ message: 'Invalid token' });
    }

}

const isAdmin = (req, res) => {
    if (req.user.role === "admin") {
        return next();
    }
    return res.status(403).send({ message: 'Access Forbidden' });
}

module.exports = { isAuthenticated, isAdmin };
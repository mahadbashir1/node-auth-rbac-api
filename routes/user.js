const express = require('express');
const router = express.Router();

const {login, signup} = require('../Controllers/auth');
const {auth, isStudent, isAdmin} = require('../Middlewares/auth');

router.post("/login", login);
router.post("/signup", signup);

router.get("/test", auth, (req, res) => {
    res.json({
        success:true,
        message:"Welcome to protected route for test"
    });
});

router.get("/student", auth, isStudent, (req, res) => {
    res.json({
        success:true,
        message:"Welcome to protected route for students"
    });
});

router.get("/admin", auth, isAdmin, (req, res) => {
    res.json({
        success:true,
        message:"Welcome to protected route for admin"
    });
});

module.exports = router; 
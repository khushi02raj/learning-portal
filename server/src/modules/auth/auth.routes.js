const express = require("express");
const { registerStudentHandler, loginHandler } = require("./auth.controller");

const router = express.Router();

router.post("/register/student", registerStudentHandler);
router.post("/login", loginHandler);

module.exports = router;

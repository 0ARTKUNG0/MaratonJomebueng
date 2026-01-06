const express = require("express");
const router = express.Router();
const RunnerController = require("../controllers/runner.controller");

//loaclhost:5000/api/v1/runner/register
router.post("/register", RunnerController.registerRunner);
//loaclhost:5000/api/v1/runner/login
router.post("/login", RunnerController.loginRunner);

module.exports = router;

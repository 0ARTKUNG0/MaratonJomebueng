const express = require("express");
const router = express.Router();
const RunnerController = require("../controllers/runner.controller");

//loaclhost:5000/api/v1/runner/register
router.post("/register", RunnerController.registerRunner);

module.exports = router;

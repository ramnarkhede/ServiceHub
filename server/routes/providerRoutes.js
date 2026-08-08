const express = require("express");

const router = express.Router();

const {
    createProvider,
    getProviders,
    getProvider,
    updateProvider
} = require("../controllers/providerController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

router.get("/", getProviders);

router.get("/:id", getProvider);

router.post(
    "/",
    protect,
    authorize("provider"),
    createProvider
);

router.put(
    "/",
    protect,
    authorize("provider"),
    updateProvider
);

module.exports = router;
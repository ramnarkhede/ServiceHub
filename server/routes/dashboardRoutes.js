const express = require("express");

const router = express.Router();

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

router.get(
    "/customer",
    protect,
    authorize("customer"),
    (req, res) => {

        res.json({
            message: "Customer Dashboard"
        });

    }
);

router.get(
    "/provider",
    protect,
    authorize("provider"),
    (req, res) => {

        res.json({
            message: "Provider Dashboard"
        });

    }
);

router.get(
    "/admin",
    protect,
    authorize("admin"),
    (req, res) => {

        res.json({
            message: "Admin Dashboard"
        });

    }
);

module.exports = router;
const Provider = require("../models/Provider");

exports.createProvider = async (req, res, next) => {

    try {

        const exists = await Provider.findOne({
            user: req.user._id
        });

        if (exists) {

            return res.status(400).json({
                success: false,
                message: "Provider profile already exists"
            });

        }

        const provider = await Provider.create({

            user: req.user._id,

            category: req.body.category,

            experience: req.body.experience,

            hourlyRate: req.body.hourlyRate,

            city: req.body.city,

            about: req.body.about,

            address: req.body.address,

            skills: req.body.skills

        });

        res.status(201).json({
            success: true,
            provider
        });

    } catch (err) {

        next(err);

    }

};
exports.getProviders = async (req, res, next) => {

    try {

        const providers = await Provider.find()
            .populate(
                "user",
                "name avatar email"
            );

        res.json({
            success: true,
            count: providers.length,
            providers
        });

    } catch (err) {

        next(err);

    }

};
exports.getProvider = async (req, res, next) => {

    try {

        const provider = await Provider.findById(
            req.params.id
        ).populate(
            "user",
            "name avatar email phone"
        );

        if (!provider) {

            return res.status(404).json({
                success: false,
                message: "Provider not found"
            });

        }

        res.json({
            success: true,
            provider
        });

    } catch (err) {

        next(err);

    }

};

exports.updateProvider = async (req, res, next) => {

    try {

        const provider = await Provider.findOne({
            user: req.user._id
        });

        if (!provider) {

            return res.status(404).json({
                success: false,
                message: "Provider profile not found"
            });

        }

        Object.assign(provider, req.body);

        await provider.save();

        res.json({
            success: true,
            provider
        });

    } catch (err) {

        next(err);

    }

};
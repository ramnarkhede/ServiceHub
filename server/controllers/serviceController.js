const Service = require("../models/Service");
const Provider = require("../models/Provider");

exports.createService = async (req, res, next) => {
  try {

    const provider = await Provider.findOne({
      user: req.user._id,
    });

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider profile not found",
      });
    }

    const service = await Service.create({
      provider: provider._id,
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      price: req.body.price,
      duration: req.body.duration,
    });

    res.status(201).json({
      success: true,
      service,
    });

  } catch (error) {
    next(error);
  }
};

exports.getServices = async (req, res, next) => {

    try {

        const page = Number(req.query.page) || 1;

        const limit = 10;

        const skip = (page - 1) * limit;

        const filter = {};

        if (req.query.category) {
            filter.category = req.query.category;
        }

        if (req.query.minPrice || req.query.maxPrice) {

            filter.price = {};

            if (req.query.minPrice)
                filter.price.$gte = Number(req.query.minPrice);

            if (req.query.maxPrice)
                filter.price.$lte = Number(req.query.maxPrice);
        }

        const services = await Service.find(filter)
            .populate({
                path: "provider",
                populate: {
                    path: "user",
                    select: "name avatar"
                }
            })
            .skip(skip)
            .limit(limit)
            .sort({
                createdAt: -1
            });

        const total = await Service.countDocuments(filter);

        res.json({
            success: true,
            page,
            totalPages: Math.ceil(total / limit),
            totalServices: total,
            services
        });

    } catch (err) {

        next(err);

    }

};

exports.getService = async (req, res, next) => {

    try {

        const service = await Service.findById(req.params.id)
            .populate({
                path: "provider",
                populate: {
                    path: "user",
                    select: "name email avatar phone"
                }
            });

        if (!service) {

            return res.status(404).json({
                success: false,
                message: "Service not found"
            });

        }

        res.json({
            success: true,
            service
        });

    } catch (err) {

        next(err);

    }

};

exports.updateService = async (req, res, next) => {

    try {

        const provider = await Provider.findOne({
            user: req.user._id
        });

        const service = await Service.findOne({
            _id: req.params.id,
            provider: provider._id
        });

        if (!service) {

            return res.status(404).json({
                success: false,
                message: "Service not found"
            });

        }

        Object.assign(service, req.body);

        await service.save();

        res.json({
            success: true,
            service
        });

    } catch (err) {

        next(err);

    }

};

exports.deleteService = async (req, res, next) => {

    try {

        const provider = await Provider.findOne({
            user: req.user._id
        });

        const service = await Service.findOne({
            _id: req.params.id,
            provider: provider._id
        });

        if (!service) {

            return res.status(404).json({
                success: false,
                message: "Service not found"
            });

        }

        await service.deleteOne();

        res.json({
            success: true,
            message: "Service deleted successfully"
        });

    } catch (err) {

        next(err);

    }

};

exports.getMyServices = async (req, res, next) => {

    try {

        const provider = await Provider.findOne({
            user: req.user._id
        });

        const services = await Service.find({
            provider: provider._id
        });

        res.json({
            success: true,
            services
        });

    } catch (err) {

        next(err);

    }

};
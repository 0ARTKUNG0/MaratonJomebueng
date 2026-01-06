const price_rateModel = require("../models/price_rate");

// get ตัวของ price_rate มี category_id และ runner_type
exports.getPriceRate = async (req, res) => {
    try {
        const { category_id, runner_type } = req.query;
        const priceRate = await price_rateModel.findOne({
             category_id,
              runner_type 
            });

        if (!priceRate) {
            return res.status(404).json({
                sucess: false,
                message: 'Price rate not found'
            });
        }
         res.json({
            sucess: true,
            data: priceRate
         });
    } catch (error) {
        res.status(500).json({
            sucess: false,
            message: error.message || 'Error fetching price rate'
        });
    }
};

// post ตัวของ price_rate
exports.createPriceRate = async (req, res) => {
    try {
        const priceRate = await PriceRate.create(req.body);

        res.status(201).json({
            sucess: true,
            data: priceRate
        });
    } catch (error) {
        res.status(400).json({
            sucess: false,
            message: error.message || 'Error creating price rate'
        });
    }
};
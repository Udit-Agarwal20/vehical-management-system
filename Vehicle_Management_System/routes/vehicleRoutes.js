const express = require("express");
const router = express.Router();

const Vehicle = require("../models/vehicle");

// Show All Vehicles
router.get("/", async (req, res) => {

    const search = req.query.search || "";
    const sort = req.query.sort || "";

    let sortOption = {};

    if (sort === "low") {
        sortOption.price = 1;
    }

    if (sort === "high") {
        sortOption.price = -1;
    }

    const vehicles = await Vehicle.find({
        vehicleName: {
            $regex: search,
            $options: "i"
        }
    }).sort(sortOption);

    res.render("index", {
        vehicles
    });
});


// Add Vehicle Form
router.get("/add", (req, res) => {

    res.render("add");

});


// Insert Vehicle
router.post("/add", async (req, res) => {

    await Vehicle.create(req.body);

    res.redirect("/");

});


// Edit Form
router.get("/edit/:id", async (req, res) => {

    const vehicle = await Vehicle.findById(
        req.params.id
    );

    res.render("edit", {
        vehicle
    });

});


// Update Vehicle
router.post("/edit/:id", async (req, res) => {

    await Vehicle.findByIdAndUpdate(
        req.params.id,
        req.body
    );

    res.redirect("/");

});


// Delete Vehicle
router.get("/delete/:id", async (req, res) => {

    await Vehicle.findByIdAndDelete(
        req.params.id
    );

    res.redirect("/");

});

module.exports = router;
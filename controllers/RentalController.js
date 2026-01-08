import Rental from "../models/RentalModel.js";
import Customer from "../models/CustomerModel.js";
import Car from "../models/CarModel.js";

export const getRentals = async (req, res) => {
  try {
    const response = await Rental.findAll({
      include: [Customer, Car],
    });
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const createRental = async (req, res) => {
  try {
    await Rental.create(req.body);
    res.status(201).json({ msg: "Rental created" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const deleteRental = async (req, res) => {
  try {
    await Rental.destroy({ where: { id: req.params.id } });
    res.status(200).json({ msg: "Rental deleted" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

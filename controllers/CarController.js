import Car from "../models/CarModel.js";

export const getCars = async (req, res) => {
  try {
    const response = await Car.findAll();
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const getCarById = async (req, res) => {
  try {
    const response = await Car.findOne({
      where: { id: req.params.id },
    });
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const createCar = async (req, res) => {
  try {
    await Car.create(req.body);
    res.status(201).json({ msg: "Car created" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const updateCar = async (req, res) => {
  try {
    await Car.update(req.body, {
      where: { id: req.params.id },
    });
    res.status(200).json({ msg: "Car updated" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const deleteCar = async (req, res) => {
  try {
    await Car.destroy({
      where: { id: req.params.id },
    });
    res.status(200).json({ msg: "Car deleted" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

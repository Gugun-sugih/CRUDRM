import { Sequelize } from "sequelize";
import db from "../config/database.js";
import Customer from "./CustomerModel.js";
import Car from "./CarModel.js";

const { DataTypes } = Sequelize;

const Rental = db.define("rentals", {
  startDate: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  endDate: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  totalPrice: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  customerId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  carId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  freezeTableName: true
});

// ✅ Relasi
Customer.hasMany(Rental, { foreignKey: "customerId" });
Car.hasMany(Rental, { foreignKey: "carId" });

Rental.belongsTo(Customer, { foreignKey: "customerId" });
Rental.belongsTo(Car, { foreignKey: "carId" });

export default Rental;

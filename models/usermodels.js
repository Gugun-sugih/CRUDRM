import db from "../config/database.js";
import Customer from "./CustomerModel.js";
import Car from "./CarModel.js";
import Rental from "./RentalModel.js";

(async () => {
  await db.sync();
  console.log("All tables synced...");
})();

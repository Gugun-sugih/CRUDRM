import User from "./usermodels.js";

// GET ALL USERS
export const getUsers = async (req, res) => {
    try {
        const response = await User.findAll();
        res.status(200).json(response);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ msg: "Server Error" });
    }
};

// GET USER BY ID
export const getUserById = async (req, res) => {
    try {
        const response = await User.findOne({
            where: {
                id: req.params.id
            }
        });
        res.status(200).json(response);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ msg: "Server Error" });
    }
};

// CREATE USER
export const createUser = async (req, res) => {
    try {
        await User.create(req.body);
        res.status(201).json({ msg: "User created" });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ msg: "Server Error" });
    }
};

// UPDATE USER (PUT)
export const updateUser = async(req, res) =>{
    try {
        await User.update(req.body, {
            where:{
                id: req.params.id
            }
        });
        res.status(200).json({msg: "user updated"});
    } catch (error){
        console.log(error.message);
        res.status(500).json({ msg: "Server Error" });
    }
};


// DELETE USER
export const deleteUser = async(req, res) =>{
    try {
        await User.destroy({
            where:{
                id: req.params.id
            }
        });
        res.status(200).json({msg: "user deleted"});
    } catch (error){
        console.log(error.message);
    }
}

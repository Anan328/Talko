import User from "../model/user.js";

export const addUser = async (req, res) => {
    console.log("User data", req.body);
    
  try {
    let exist = await User.findOne({ sub: req.body.sub });
    if (exist) {
      res.status(200).json({ message: "User already exists" });
      return;
    }
    const newUser = new User(req.body);
    await newUser.save();
    return res.status(200).json({ message: "User added successfully" });
  } catch (error) {
    console.log("Error while adding user", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await User.find({});
    return res.status(200).json(users);
  } catch (error) {
    console.log("Error while getting users", error.message);
    res.status(500).json({ message: error.message });
  }
}
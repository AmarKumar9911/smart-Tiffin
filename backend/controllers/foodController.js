 import foodModel from "../models/foodModel.js";
import fs from "fs"


// add food item
const addFood = async (req, res) => {
  try {
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);

    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image file is required" });
    }

    const { name, description, price, category } = req.body;

    if (!name || !description || !price || !category) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const food = new foodModel({
      name,
      description,
      price: Number(price),
      category,
      image: req.file.filename
    });

    await food.save();
    res.status(201).json({ success: true, message: "Food Added", data: food });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// const addFood = async (req, res) => {

//  let image_filename= `${req.file.filename}`;

//  const food= new foodModel({
//     name: req.body.name,
//     description:req.body.description,
//     price: req.body.price,
//     category: req.body.category,
//     image:image_filename
//  })

  
// //  try {
// //       await food.save();
// //       res.json({success: true,message:"Food Added"})
// //  }catch (err) {
// //   console.error('Upload error:', err.message);
// //   res.status(500).json({ success: false, message: err.message });
// // }
// try {
//   await food.save();
//   res.json({ success: true, message: "Food Added" });
// } catch (err) {
//   // Console me exact error print hoga
//   console.error("Upload error:", err.message);

//   // Client ko bhi error ka message bhej do
//   res.status(500).json({ success: false, message: err.message });
// }

// }
export { addFood };

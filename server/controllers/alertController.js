// import Alert from "../models/AlertModel.js";

// export const submitAlert = async (req, res) => {
//   try {
//     const data = await Alert.create(req.body);
//     res.json({ success: true, message: "Alert created", data });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// export const getAlerts = async (req, res) => {
//   try {
//     const data = await Alert.findAll({ order: [["id", "DESC"]] });
//     res.json({ success: true, data });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

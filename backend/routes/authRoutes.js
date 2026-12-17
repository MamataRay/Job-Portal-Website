const express = require ("express");
const {register , login, getMe} = require("../controllers/authController");
const {protect} = require("../middlewares/authMiddleware");
const upload = require('../middlewares/uploadMiddleware')
const router = express.Router();

router.post("/register", register);
router.post("/login",login);
router.get("/me",protect,getMe);

router.post(
    "/upload-image",
    upload.single("image"),
    (req, res) => {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }
        let imageUrl;
        if (req.file.buffer) {
            const base64 = req.file.buffer.toString("base64");
            imageUrl = `data:${req.file.mimetype};base64,${base64}`;
        } else {
            imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
        }
        res.status(200).json({ imageUrl });
    },
    (err, req, res, next) => {
        if (err) {
            return res.status(400).json({ message: err.message });
        }
        next();
    }
);

module.exports = router;
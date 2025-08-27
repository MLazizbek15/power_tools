const express = require("express");
const router = express.Router();
const shopToolController = require("../controllers/shop_tool.controller");

router.get("/", shopToolController.getAllShopTools);

router.get("/:id", shopToolController.getShopToolById);

router.post("/", shopToolController.createShopTool);

router.put("/:id", shopToolController.updateShopTool);

router.delete("/:id", shopToolController.deleteShopTool);

module.exports = router;

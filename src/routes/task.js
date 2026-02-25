let express = require("express");
let taskRouter = express.Router();

let controllers = require("../controllers/task");

taskRouter.get("/", controllers.getAllTasks);
taskRouter.get("/:taskId", controllers.fetchTask);

taskRouter.post("/", controllers.createTask);
taskRouter.put("/:taskId", controllers.editTask);
taskRouter.delete("/:taskId", controllers.deleteTask);

module.exports = taskRouter;

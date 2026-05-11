const config = require("./utils/config");
const usersRouter = require("./controllers/users");
const express = require("express");
const app = express();
const cors = require("cors");
const middleware = require("./utils/middleware");
const logger = require("./utils/logger");
const morgan = require("morgan");
const mongoose = require("mongoose");
const loginRouter = require("./controllers/login");
const AlumnosRouter = require("./controllers/alumnos");
mongoose.set("strictQuery", false);
logger.info("connecting to", config.MONGODB_URI);

mongoose
  .connect(config.MONGODB_URI)
  .then(() => {
    logger.info("connected to MongoDB");
  })
  .catch((error) => {
    logger.error("error connecting to MongoDB:", error.message);
  });

app.use(cors());
app.use(express.static("dist"));
app.use(express.json());
app.use(middleware.requestLogger);
app.use("/api/login", loginRouter);
app.use("/api/people", AlumnosRouter);
app.use("/api/users", usersRouter);
app.use(middleware.unknownEndpoint);
app.use(middleware.errorHandler);
morgan.token("date", () => {
  return new Date().toLocaleString();
});
app.use(
  morgan(
    ":method :url :status :res[content-length] - :response-time ms [:date]",
  ),
);

module.exports = app;

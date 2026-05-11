const alumnosRouter = require("express").Router();
const Alumnos = require("../models/alumno");
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const getTokenFrom = (request) => {
  const authorization = request.get("authorization");
  if (authorization && authorization.startsWith("Bearer ")) {
    return authorization.replace("Bearer ", "");
  }
  return null;
};
alumnosRouter.get("", (req, res, next) => {
  Alumnos.find({}).then((alum) => {
    res.json(alum);
  });
});
alumnosRouter.post("", async (req, res, next) => {
  const { name, number } = req.body;
  const decodedToken = jwt.verify(getTokenFrom(req), process.env.SECRET);
  if (!decodedToken.id) {
    return res.status(401).json({ error: "token invalid" });
  }
  const user = await User.findById(decodedToken.id);
  const newStudent = new Alumnos({
    name: name,
    number: number,
    user: user._id,
  });
  const savedStudent = await newStudent.save();
  user.alumnos = user.alumnos.concat(savedStudent._id);
  await user.save();
  res.status(201).json(savedStudent);
});
alumnosRouter.delete("/:id", (req, res, next) => {
  const id = req.params.id;
  Alumnos.findByIdAndDelete(id)
    .then((result) => {
      if (result) {
        res.status(204).end();
      } else {
        res.status(404).json({ error: "No existe ese ID" });
      }
    })
    .catch((error) => next(error));
});
alumnosRouter.put("/:id", (req, res, next) => {
  const id = req.params.id;
  const { name, number } = req.body;
  const updateData = { name, number };
  Alumnos.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
    context: "query",
  })
    .then((updatedPerson) => {
      if (updatedPerson) {
        res.json(updatedPerson);
      } else {
        res
          .status(404)
          .json({ error: "No se encontró la persona para actualizar" });
      }
    })
    .catch((error) => next(error));
});

module.exports = alumnosRouter;

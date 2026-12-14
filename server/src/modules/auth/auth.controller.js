const { registerStudent, loginByPortal } = require("./auth.service");

const registerStudentHandler = async (req, res, next) => {
  try {
    const result = await registerStudent(req.body);
    res.status(201).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const loginHandler = async (req, res, next) => {
  try {
    const result = await loginByPortal(req.body);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

module.exports = { registerStudentHandler, loginHandler };

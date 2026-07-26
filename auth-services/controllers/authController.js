const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

exports.register = async (req, res) => {

  try {

    const {
      name,
      email,
      password
    } = req.body;

    const existingUser =
      await User.findOne({
        where: { email }
      });

    if (existingUser) {

      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });

    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user =
      await User.create({

        name,
        email,
        password: hashedPassword

      });

    res.status(201).json({

      success: true,
      message: "User registered successfully",
      data: user

    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};



exports.login = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    const user =
      await User.findOne({
        where: { email }
      });

    if (!user) {

      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });

    }

    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!validPassword) {

      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });

    }

    const token =
      jwt.sign(

        {
          id: user.id,
          email: user.email
        },

        process.env.JWT_SECRET,

        {
          expiresIn: "1d"
        }

      );

    res.json({

      success: true,

      token,

      user: {

        id: user.id,
        name: user.name,
        email: user.email

      }

    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};



exports.profile = async (req, res) => {

  try {

    const user =
      await User.findByPk(
        req.user.id,
        {
          attributes: {
            exclude: ["password"]
          }
        }
      );

    res.json({

      success: true,
      data: user

    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};
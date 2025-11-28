const { validationResult } = require("express-validator");
const axios = require("axios");

exports.signup = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password, profile, phone_number } = req.body;

    const response = await axios.post(
      "https://api.eddflix.com/api/v1/auth/signup",
      {
        username,
        password,
        profile,
        phone_number,
        client_id: "6f6htqkc14lprqh8mkdlirbvi4",
        pool_id: "us-west-2_LIK54oRgx",
      }
    );
    console.log(response);

    return res.status(response.status).json(response.data);
  } catch (error) {
    // error handling
    console.error(error);
    return res.status(500).json({ message: "Error in making signup request" });
  }
};

exports.confirmSignup = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, emailOTP } = req.body;

    const response = await axios.post(
      "https://api.eddflix.com/api/v1/auth/confirm_signup",
      {
        username,
        emailOTP,
        client_id: "6f6htqkc14lprqh8mkdlirbvi4",
        pool_id: "us-west-2_LIK54oRgx",
      }
    );
    console.log(response);

    return res.status(response.status).json(response.data);
  } catch (error) {
    // error handling
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error in making confirm_signup request" });
  }
};

exports.resendConfirmationCode = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username } = req.body;

    const response = await axios.post(
      "https://api.eddflix.com/api/v1/auth/resend_confirmation_code",
      {
        username,
        client_id: "6f6htqkc14lprqh8mkdlirbvi4",
        pool_id: "us-west-2_LIK54oRgx",
      }
    );
    console.log(response);

    return res.status(response.status).json(response.data);
  } catch (error) {
    // error handling
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error in making resend_confirmation_code request" });
  }
};

exports.signin = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    const response = await axios.post(
      "https://api.eddflix.com/api/v1/auth/signin",
      {
        username,
        password,
        client_id: "6f6htqkc14lprqh8mkdlirbvi4",
        pool_id: "us-west-2_LIK54oRgx",
      }
    );
    console.log(response);

    return res.status(response.status).json(response.data);
  } catch (error) {
    // error handling
    console.error(error);
    return res.status(500).json({ message: "Error in making signin request" });
  }
};

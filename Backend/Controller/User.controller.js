import User from "../models/user.js"
import { errorHandler } from "../utils/error.js"
import bcrypt from 'bcryptjs'
import jwt from "jsonwebtoken";

export const TestApi=(req, resp)=>{
resp.send("Hello This is Text Api Just for Check Up")
}


export const Jokes=(req, resp)=>{
    const data=
    [{
    "id": 1,
    "name": "Programmer Joke",
    "description": "Why do programmers always mix up Christmas and Halloween? Because Oct 31 == Dec 25."
  },
  {
    "id": 2,
    "name": "Database Joke",
    "description": "I would tell you a joke about SQL... but I don’t have the right *join*."
  },
  {
    "id": 3,
    "name": "Frontend Joke",
    "description": "Why did the frontend developer break up with the backend developer? Because they didn’t get a proper response."
  },
  {
    "id": 4,
    "name": "Java Joke",
    "description": "Why was the Java developer so broke? Because he used up all his cache."
  },
  {
    "id": 5,
    "name": "React Joke",
    "description": "Why did the React developer stay calm? Because he kept his state under control."
  },
  {
    "id": 6,
    "name": "Bug Joke",
    "description": "Why do programmers prefer dark mode? Because light attracts bugs!"
  },
  {
    "id": 7,
    "name": "AI Joke",
    "description": "Why did the AI go to therapy? It had too many layers."
  },
  {
    "id": 8,
    "name": "Password Joke",
    "description": "I changed my password to 'incorrect', so whenever I forget it, the computer says 'Your password is incorrect'."
  },
  {
    "id": 9,
    "name": "Binary Joke",
    "description": "There are 10 kinds of people in the world: those who understand binary and those who don’t."
  },
  {
    "id": 10,
    "name": "Git Joke",
    "description": "Why did the developer go broke? Because he kept working on a branch that nobody paid for."}]
resp.send(data)
}


export const SignUp = async (req, resp, next) => {
  try {
    const { username, email, password } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 10);

    const NewUser = new User({
      username,
      email,
      password: hashedPassword
    });

    await NewUser.save();
    resp.status(201).json({ message: "User registered successfully!" });
  } catch (error) {
    next(errorHandler(500, "Something went wrong during signup")); 
  }
};




export const SignIn = async (req, resp, next) => {
  try {
    const { email, password } = req.body;

    // check user exist krta hai ya nahi
    const validUser = await User.findOne({ email });
    if (!validUser) {
      return next(errorHandler(404, "User not found"));
    }

    // password verify kro
    const validPassword = bcrypt.compareSync(password, validUser.password);
    if (!validPassword) {
      return next(errorHandler(401, "Invalid credentials"));
    }

    // jwt token generate kro
    const token = jwt.sign(
      { id: validUser._id }, // payload
      process.env.JWT_SECRET, // secret key
      { expiresIn: "1d" } // expiry
    );

    // password hide kr k user bhejo
    const { password: pass, ...rest } = validUser._doc;

    // response me cookie ke sath bhejna
    resp
      .cookie("access_token", token, {
        httpOnly: true, // frontend access nai kr skta
      })
      .status(200)
      .json({ message: "Login successful",
        token,
        user: rest });

  } catch (error) {
    next(errorHandler(500, "Something went wrong during signin"));
  }
};
import React from "react";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      {/* Header Section */}
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        🔐 Middleware & JWT Authentication
      </h1>

      {/* Card Section */}
      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-3xl w-full space-y-6">
        {/* Middleware Explanation */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            ⚙️ Middleware Kya Hai?
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Middleware ek function hota hai jo **request (req)** aur **response (res)** ke
            beech me chalta hai. Ye har request ko process karta hai aur decide
            karta hai ke aage bhejna hai ya rokna hai.
          </p>
          <ul className="list-disc pl-6 text-gray-600 mt-2">
            <li>Authentication check karne ke liye use hota hai ✅</li>
            <li>Logs maintain karne ke liye 📝</li>
            <li>Error handling ke liye ⚠️</li>
          </ul>
        </div>

        {/* JWT Explanation */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            🔑 JWT Token Kya Hai?
          </h2>
          <p className="text-gray-600 leading-relaxed">
            JWT (JSON Web Token) ek **secure token** hota hai jo user ko login
            karne ke baad diya jata hai. Ye user ki identity confirm karta hai
            bina database me bar bar query kiye.
          </p>
          <ul className="list-disc pl-6 text-gray-600 mt-2">
            <li>Login ke baad server JWT generate karta hai.</li>
            <li>Client (React App) ke paas JWT localStorage me save hota hai.</li>
            <li>Next request me JWT bhejna hota hai taake server verify kare.</li>
            <li>Agar valid hai → Access milta hai, warna Unauthorized.</li>
          </ul>
        </div>

        {/* Steps Section */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            🚀 Steps Middleware & JWT Use Karne Ke:
          </h2>
          <ol className="list-decimal pl-6 text-gray-600 space-y-1">
            <li>User SignUp / SignIn karta hai.</li>
            <li>Server JWT token generate karke client ko send karta hai.</li>
            <li>Client JWT token ko save karta hai (localStorage/sessionStorage).</li>
            <li>Har request ke header me token bhejna hota hai.</li>
            <li>Middleware token verify karke access allow karta hai.</li>
          </ol>
        </div>

        {/* Example Code Section */}
        <div className="bg-gray-50 border-l-4 border-blue-500 p-4 rounded">
          <h3 className="text-lg font-semibold text-gray-700">Example Middleware Code:</h3>
          <pre className="text-sm text-gray-800 bg-gray-100 p-3 rounded mt-2 overflow-x-auto">
{`// verifyToken.js (Middleware)
import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Access Denied" });

  try {
    const verified = jwt.verify(token, "yourSecretKey");
    req.user = verified;
    next(); // request ko aage bhejna
  } catch (error) {
    res.status(400).json({ message: "Invalid Token" });
  }
};`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default Home;

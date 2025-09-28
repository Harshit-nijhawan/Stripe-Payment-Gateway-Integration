import React from "react";

const Success = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-green-100">
      <h1 className="text-3xl font-bold text-green-700">Payment Successful ✅</h1>
      <p className="mt-4 text-gray-700">Thank you for your purchase! 🎉</p>
    </div>
  );
};

export default Success;

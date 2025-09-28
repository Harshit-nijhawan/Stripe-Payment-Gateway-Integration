// src/pages/Cancel.jsx
import React from "react";

const Cancel = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-red-100">
      <h1 className="text-3xl font-bold text-red-700">Payment Cancelled ❌</h1>
      <p className="mt-4 text-gray-700">You have cancelled the payment. You can try again.</p>
    </div>
  );
};

export default Cancel;

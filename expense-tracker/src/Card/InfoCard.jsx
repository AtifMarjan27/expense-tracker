import React from 'react';

function InfoCard({ icon, name, value, color }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
      <div className={`flex items-center justify-center ${color} h-10 w-10 rounded-full`}>
        <div className="text-xl text-white">
          {icon}
        </div>
      </div>
      <div>
        <h3 className="text-gray-700 text-sm">{name}</h3>
        <p className="text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}

export default InfoCard;

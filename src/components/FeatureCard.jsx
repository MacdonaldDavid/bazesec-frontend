import React from 'react'
import { Link } from "react-router-dom";

function FeatureCard({ icon, title, desc, to }) {
    return (
        <Link to={to}>
            <div className="bg-gray-900 cursor-pointer p-6 rounded-lg shadow hover:bg-gray-700 transition-all">
                <div className="flex items-center gap-3 mb-3 text-gray-200">
                    {icon}
                    <h2 className="text-xl font-bold text-gray-200">{title}</h2>
                </div>
                <p className="text-sm text-gray-300">{desc}</p>
            </div>
        </Link>
    );
}

export default FeatureCard
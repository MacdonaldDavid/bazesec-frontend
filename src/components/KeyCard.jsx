import React from "react";

const KeyCard = ({ keyItem, onClick }) => {
    const isOut = keyItem.status === "CheckedOut";

    return (
        <div
            onClick={onClick}
            className={`p-5 rounded-xl border cursor-pointer transition shadow
        ${isOut
                    ? "bg-red-700 border-red-500 text-white"
                    : "bg-gray-900 border-gray-800 hover:border-indigo-500 text-gray-200"
                }
      `}
        >
            <h2 className="text-xl font-semibold">{keyItem.name}</h2>

            <p className="mt-2 text-sm opacity-80">
                Status:{" "}
                <span className="font-medium">
                    {isOut ? "Checked Out" : "Available"}
                </span>
            </p>

            {isOut && (
                <p className="mt-1 text-xs opacity-80">
                    Borrowed by: {keyItem.borrowerName}
                </p>
            )}
        </div>
    );
};

export default KeyCard;
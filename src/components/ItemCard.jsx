import React from "react";

const ItemCard = ({ item, onOpen, role }) => {
    const statusColors = {
        Reported: "bg-red-700 text-red-100",
        Claimed: "bg-yellow-600 text-yellow-100",
        Returned: "bg-green-700 text-green-100",
    };

    const imageSrc =
        item.images?.[0]
            ? item.images[0].startsWith("http")
                ? item.images[0]
                : `${import.meta.env.VITE_API_URL}/${item.images[0].replace(/\\/g, "/")}`
            : "/placeholder.png";

    return (
        <div
            onClick={() => onOpen(item)}
            className="
        bg-gray-900 
        border border-gray-800 
        rounded-xl 
        overflow-hidden 
        hover:border-indigo-500 
        hover:shadow-xl 
        transition 
        cursor-pointer 
        flex flex-col
      "
        >
            {/* Image */}
            <img
                src={imageSrc}
                alt={item.title || "Lost Item"}
                className="h-48 w-full object-cover bg-gray-800"
            />

            {/* Content */}
            <div className="p-4 text-left flex flex-col flex-grow">
                {/* Title */}
                <h3 className="font-semibold text-lg text-white truncate">
                    {item.title}
                </h3>

                {/* Category */}
                <p className="text-sm text-gray-400">
                    {item.category || "Uncategorized"}
                </p>

                {/* Status + Button */}
                <div className="flex items-center justify-between mt-4">
                    <span
                        className={`
              px-3 py-1 rounded-full text-xs font-medium 
              ${statusColors[item.status] || "bg-gray-700 text-gray-300"}
            `}
                    >
                        {item.status}
                    </span>

                    {(role === "Security" ||
                        role === "Admin" ||
                        role === "Student" ||
                        role === "Staff") && (
                            <button
                                className="text-indigo-400 text-sm hover:text-indigo-300 transition font-medium"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onOpen(item);
                                }}
                            >
                                View Details
                            </button>
                        )}
                </div>
            </div>
        </div>
    );
};

export default ItemCard;
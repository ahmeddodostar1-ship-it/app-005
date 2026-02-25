

export default function Alert({ variant = "default", title, msg }) {

    let alertClasses = "";
    let titleClasses = "";
    let textClasses = "";

    switch (variant) {
        case "success":
            alertClasses = "bg-green-400 border-green-600";
            titleClasses = "text-green-900";
            textClasses = "text-green-800";
            break;

        case "danger":
            alertClasses = "bg-red-300 border-red-700";
            titleClasses = "text-red-900";
            textClasses = "text-red-800";
            break;

        default:
            alertClasses = "bg-gray-200 border-gray-500";
            titleClasses = "text-gray-800";
            textClasses = "text-gray-700";
    }

    return (
        <div className={`border-4 p-5 mb-5 rounded ${alertClasses}`}>
            {title && (
                <h3 className={`text-lg font-semibold ${titleClasses}`}>
                    {title}
                </h3>
            )}
            <p className={`mt-2 ${textClasses}`}>
                {msg}
            </p>
        </div>
    );
}




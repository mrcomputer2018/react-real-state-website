import { Loader } from "lucide-react";

interface ButtonProps {
    title?: string;
    className?: string;
    loading?: boolean;
    [key: string]: unknown;
}

export default function Button({ title, className, loading, ...rest }: ButtonProps) {
    return (
        <button
            className={`bg-green-600 px-8 py-3 text-white rounded hover:opacity-50 elevation-2
            shadow-md transition-all duration-300 ease-in-out w-[200px] flex justify-center ${className}`}
            {...rest}
        >
            {loading ? <Loader className="animate-spin" /> : title}
        </button>
    )
}
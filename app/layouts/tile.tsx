import { useNavigate } from "react-router";
import { useAppSelector } from "~/hooks";

export default function Tile({id, children}: {id: string, children: React.ReactNode}) {
    const navigate = useNavigate();
    const handleClick = () => {
        console.log("Tile clicked:", id);
        navigate(`/medicines/${id}`);
    }
    return (
        <button id={id} className="w-full sm:w-80 md:w-96 lg:w-full xl:w-3/" onClick={handleClick}>
            {children}
        </button>
    )
}
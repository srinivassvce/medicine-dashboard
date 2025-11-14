import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import { useAppSelector, useAppDispatch } from "~/hooks"
import { fetchMedicines } from "~/features/medicineSlice";
import Tile from "~/layouts/tile";

export default function Medicines() {
    const dispatch = useAppDispatch();
    const { items, loading, error } = useAppSelector((state) => state.medicine);
    const { id: userId } = useAppSelector((state) => state.user);
    const navigate = useNavigate();
    const [medicineId, setMedicineId] = useState<string | null>(null);

    // Fetch medicines on component mount
    useEffect(() => {
        if (userId) {
            dispatch(fetchMedicines(userId.toString()));
        }
    }, [dispatch, userId]);

    const handleClick = () => {
        console.log("Navigating to add medicine page");
        navigate("/medicines/add");
    }

    if (loading) {
        return (
            <div className="medicines-container w-full h-full flex flex-col items-center justify-center">
                <p className="text-gray-600">Loading medicines...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="medicines-container w-full h-full flex flex-col items-center">
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                    Failed to load medicines: {error}
                </div>
                <button 
                    onClick={() => userId && dispatch(fetchMedicines(userId.toString()))}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="medicines-container w-full h-full flex flex-col items-center">
             <Outlet />
            <div>
                <h2 className="text-2xl font-bold mb-4">Your Medicines</h2>
                <button 
                    onClick={handleClick}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Add Medicine
                </button>
            </div>
            {items.length === 0 ? (
                <p className="text-gray-600">No medicines added yet.</p>
            ) : (
                <div>
                    <div className="mt-4 w-full px-4 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 justify-items-center">
                        {renderMedicinesList(items)}
                    </div>
                    
                </div>
                
            )}
        </div>
    )
}

function renderMedicinesList(medicines: any[]) {
    return (
        medicines.map((med) => (
            <Tile key={med.id} id={med.id}>
                <div className="medicine-tile border p-4 rounded-lg shadow-md w-full max-w-xs bg-cyan-50">
                    <h3 className="text-xl font-semibold mb-2">{med.name}</h3>
                    <p className="text-gray-700 mb-1">Dosage: {med.dosage} mg</p>
                    <p className="text-gray-700">Frequency: {med.frequency.timesPerDay} times per day</p>
                </div>
            </Tile>
        ))
    )   
}
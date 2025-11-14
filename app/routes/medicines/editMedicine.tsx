import type { Route } from "./+types/editMedicine";
import { useParams } from "react-router";
import { selectMedicineById } from "~/features/medicineSlice";
import { useAppSelector } from "~/hooks";

export async function loader({ params }: Route.LoaderArgs) {
  //                           ^? { teamId: string }
}

export default function EditMedicine({
  params,
}: Route.ComponentProps) {
    console.log("Editing medicine with ID:", params.id);
    const medicine = useAppSelector(state => selectMedicineById(state, params.id!));
    if (medicine == null) {
        return null;
    }
    else {
        return (
            <div>
                <h2 className="text-2xl font-bold mb-4">Edit Medicine: {medicine.name}</h2>
                {/* Add form fields and logic to edit the medicine here */}
            </div>
        )
    }
    

}
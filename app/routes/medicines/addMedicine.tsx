import { useState } from "react";
import { Form, useNavigate } from "react-router";
import type { MedicineState } from "~/features/medicineSlice";
import { useAppSelector, useAppDispatch } from "~/hooks";
import { addMedicine as addMedicineThunk } from "~/features/medicineSlice";
import LabelInput from "~/layouts/labelInput";

export default function AddMedicine() {
    const navigator = useNavigate();
    const [shouldGoBack, setShouldGoBack] = useState(false);
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.user);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    
    const initialState: MedicineState = {
        name: "",
        description: "",
        dosage: 0,
        frequency: {
            before: {
                breakfast: false,
                lunch: false,
                dinner: false,
            },
            after: {
                breakfast: false,
                lunch: false,
                dinner: false,
            },
        },
    } as MedicineState;
    const [medicine, setMedicine] = useState(initialState)
    
    const goBack = () => {
        navigator(-1);
    }
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        
        console.log("Submitting medicine:", medicine);
        
        try {
            // Dispatch the async thunk to add medicine
            const result = await dispatch(
                addMedicineThunk({ ...medicine, user_id: user.id })
            ).unwrap();
            
            console.log("Medicine added successfully:", result);
            
            // Reset form and navigate back
            setMedicine(initialState);
            if (shouldGoBack) {
                goBack();
            }
        } catch (err) {
            const errorMsg = typeof err === "string" ? err : "Failed to add medicine. Please try again.";
            console.error("Failed to add medicine:", errorMsg);
            setError(errorMsg);
        } finally {
            setLoading(false);
        }
    }
    
    return (
        <div>
            <h1>Add Medicine</h1>
            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                </div>
            )}
            <Form onSubmit={handleSubmit}>
                <LabelInput 
                    id="name"
                    value={medicine.name}
                    onChange={(e) => setMedicine({...medicine, name: e.target.value})}
                    type="text"
                    displayName="Medicine Name"
                    />
                <LabelInput
                    id="description"
                    value={medicine.description}
                    onChange={(e) => setMedicine({...medicine, description: e.target.value})}
                    type="text"
                    displayName="Description"
                />
                <LabelInput
                    id="dosage"
                    value={medicine.dosage.toString()}
                    onChange={(e) => setMedicine({...medicine, dosage: Number(e.target.value)})}
                    type="number"
                    displayName="Dosage (mg)"
                    />
                    {/* Render the frequency checkboxes in the center */}
                <div className="mb-4 flex flex-col items-center justify-center" id="frequency">
                    <div className="before flex flex-row mb-2 gap-10">
                        <LabelInput id="before-breakfast" type="checkbox" displayName="Before Breakfast" value={medicine.frequency.before.breakfast ? "true" : "false"} onChange={(e) => setMedicine({
                            ...medicine, 
                            frequency: {
                                ...medicine.frequency,
                                before: {
                                    ...medicine.frequency.before,
                                    breakfast: e.target.checked
                                }
                            }
                        })} />
                        <LabelInput id="before-lunch" type="checkbox" displayName="Before Lunch" value={medicine.frequency.before.lunch ? "true" : "false"} onChange={(e) => setMedicine({
                            ...medicine,
                            frequency: {
                                ...medicine.frequency,
                                before: {
                                    ...medicine.frequency.before,
                                    lunch: e.target.checked
                                }
                            }
                        })} />
                        <LabelInput id="before-dinner" type="checkbox" displayName="Before Dinner" value={medicine.frequency.before.dinner ? "true" : "false"} onChange={(e) => setMedicine({
                            ...medicine,
                            frequency: {
                                ...medicine.frequency,
                                before: {
                                    ...medicine.frequency.before,
                                    dinner: e.target.checked
                                }
                            }
                        })} />
                        
                    </div>
                    <div className="after flex flex-row mb-2 gap-10">
                            <LabelInput id="after-breakfast" type="checkbox" displayName="After Breakfast" value={medicine.frequency.after.breakfast ? "true" : "false"} onChange={(e) => setMedicine({
                                ...medicine,
                                frequency: {
                                    ...medicine.frequency,
                                    after: {
                                        ...medicine.frequency.after,
                                        breakfast: e.target.checked
                                    }
                                }
                            })} />
                            <LabelInput id="after-lunch" type="checkbox" displayName="After Lunch" value={medicine.frequency.after.lunch ? "true" : "false"} onChange={(e) => setMedicine({
                                ...medicine,
                                frequency: {
                                    ...medicine.frequency,
                                    after: {
                                        ...medicine.frequency.after,
                                        lunch: e.target.checked
                                    }
                                }
                            })} />
                            <LabelInput id="after-dinner" type="checkbox" displayName="After Dinner" value={medicine.frequency.after.dinner ? "true" : "false"} onChange={(e) => setMedicine({
                                ...medicine,
                                frequency: {
                                    ...medicine.frequency,
                                    after: {
                                        ...medicine.frequency.after,
                                        dinner: e.target.checked
                                    }
                                }
                            })} />
                        </div>
                </div>
                <div className="flex gap-4 items-center justify-center">
                    <button 
                        id="done" 
                        type="submit"
                        onClick={() => setShouldGoBack(true)} 
                        disabled={loading}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
                    >
                        {loading ? "Adding..." : "Done"}
                    </button>

                    <button 
                        id="addMore" 
                        type="submit"
                        disabled={loading}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
                    >
                        {loading ? "Adding..." : "Add More"}
                    </button>
                
                    <button 
                        id="back" 
                        type="button"
                        disabled={loading}
                        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-grey-600 disabled:bg-gray-400" 
                        onClick={goBack}
                    >
                        Back
                    </button>
                </div>
            </Form>
        </div>
    ); 

}
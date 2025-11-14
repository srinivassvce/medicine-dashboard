interface ILabelInputProps {
    id: string;
    value: string;
    displayName: string;
    type: "text" | "radio" | "checkbox" | "number";
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function LabelInput({id, value, displayName, type, onChange}: ILabelInputProps) {
    return (
       <div className="mb-4" id={id}>
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={id}>{displayName}</ label>
                    <input 
                        id={id}
                        type={type}
                        value={value}
                        onChange={onChange}
                    />
                </div>
    )
}
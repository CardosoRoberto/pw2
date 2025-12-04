import { TextInput as FBTextInput, HelperText, Label } from "flowbite-react";
interface NumberInputProps {
  name: string;
  value: number;
  onChange: (s: number) => void;
  label: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
}



function NumberInput({name, value, label, onChange, placeholder, required, error}: NumberInputProps) {
  return (
  <div>
    <div className="mb-2 block">
        <Label htmlFor={name} color={error ? 'failure': 'default'}>{label}</Label>
    </div>
    <FBTextInput 
    id={name}
    type="number"
    color={error ? 'failure': 'default'}
    onChange={(e) => onChange(parseInt(e.target.value))}
    value={value} 
    placeholder={placeholder ?? ''}
    required={required ?? false}
    shadow
    />
    {error  && <HelperText color="failure">{error}</HelperText>} 
  </div>
  )
}

export default NumberInput;
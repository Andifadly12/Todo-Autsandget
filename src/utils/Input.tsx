interface PropsInput {
  name: string;
  type: string;
  value: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input = ({ name, type, placeholder, value, onChange }: PropsInput) => {
  return (
    <div>
      <label
        htmlFor={name}
        className="block mb-2 text-sm font-medium text-slate-700"
      >
        {name}
      </label>

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Input;

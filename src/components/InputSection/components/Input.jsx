
function Input({
    type,
    placeholder,
    value,
    onChange
}) {

    const setValue = (event)=>{
        onChange(event.target.value);
    }


    return (
        <input
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-4"
            type={type}
            placeholder={placeholder}
            value={value} 
            onChange={setValue} 
        />
    )
}

export default Input;
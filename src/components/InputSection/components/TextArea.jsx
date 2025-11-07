
function TextArea({
    type,
    placeholder,
    value,
    onChange
}) {

    const setValue = (event)=>{
        onChange(event.target.value);
    }


    return (
        <textarea
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-4 resize-none"
            placeholder={placeholder}
            value={value} 
            onChange={setValue}
            rows="6"
        />
    )
}

export default TextArea;
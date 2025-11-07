import { useState } from "react"
import Layout from "./Layout"
import Input from "./Input"

function Achievements({ achievements, onChange }){
    const [items, setItems] = useState(achievements)

    const updateItem = (index, value)=>{
        const next = items.map((it,i)=> i===index ? value : it)
        setItems(next)
        onChange(next)
    }

    const addItem = ()=>{
        const next = [...items, ""]
        setItems(next)
        onChange(next)
    }

    const removeItem = (index)=>{
        const next = items.filter((_,i)=>i!==index)
        setItems(next)
        onChange(next)
    }

    return (
        <Layout heading="Achievements">
            <ul className="mt-2">
                {items.map((ach, idx)=> (
                    <li key={"ach"+idx} className="mb-2 flex gap-2 items-center">
                        <Input type="text" placeholder="Achievement" value={ach} onChange={(v)=>updateItem(idx, v)} />
                        <button type="button" onClick={()=>removeItem(idx)} className="text-sm text-red-600">Remove</button>
                    </li>
                ))}
            </ul>

            <div className="flex justify-end">
                <button type="button" onClick={addItem} className="text-sm text-indigo-600">Add Achievement</button>
            </div>
        </Layout>
    )
}

export default Achievements

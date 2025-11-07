import { useState } from "react"
import Layout from "./Layout"
import Input from "./Input"

function Educations({ educations, onChange }){
    const [items, setItems] = useState(educations)

    const updateItem = (index, field, value)=>{
        const next = items.map((it,i)=> i===index ? {...it,[field]: value} : it)
        setItems(next)
        onChange(next)
    }

    const addItem = ()=>{
        const next = [...items, { degree: "", institution: "", startDate: "", endDate: "", grade: "" }]
        setItems(next)
        onChange(next)
    }

    const removeItem = (index)=>{
        const next = items.filter((_,i)=>i!==index)
        setItems(next)
        onChange(next)
    }

    return (
        <Layout heading="Education">
            {items.map((edu, idx)=> (
                <div key={"edu"+idx} className="mb-4">
                    <div className="flex gap-2">
                        <Input type="text" placeholder="Degree" value={edu.degree} onChange={(v)=>updateItem(idx, 'degree', v)} />
                        <Input type="text" placeholder="Institution" value={edu.institution} onChange={(v)=>updateItem(idx, 'institution', v)} />
                    </div>
                    <div className="flex gap-2 mt-2">
                        <Input type="text" placeholder="Start Date" value={edu.startDate} onChange={(v)=>updateItem(idx, 'startDate', v)} />
                        <Input type="text" placeholder="End Date" value={edu.endDate} onChange={(v)=>updateItem(idx, 'endDate', v)} />
                        <Input type="text" placeholder="Grade" value={edu.grade} onChange={(v)=>updateItem(idx, 'grade', v)} />
                    </div>
                    <div className="flex justify-end mt-2">
                        <button type="button" onClick={()=>removeItem(idx)} className="text-sm text-red-600">Remove</button>
                    </div>
                </div>
            ))}

            <div className="flex justify-end">
                <button type="button" onClick={addItem} className="text-sm text-indigo-600">Add Education</button>
            </div>
        </Layout>
    )
}

export default Educations

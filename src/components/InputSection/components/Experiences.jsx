import { useState } from "react"
import Layout from "./Layout"
import Input from "./Input"
import TextArea from "./TextArea"

function Experiences({ experiences, onChange }){
    const [items, setItems] = useState(experiences)

    const updateItem = (index, field, value)=>{
        const next = items.map((it,i)=> i===index ? {...it,[field]: value} : it)
        setItems(next)
        onChange(next)
    }

    const addItem = ()=>{
        const next = [...items, { jobTitle: "", company: "", startDate: "", endDate: "", description: "" }]
        setItems(next)
        onChange(next)
    }

    const removeItem = (index)=>{
        const next = items.filter((_,i)=>i!==index)
        setItems(next)
        onChange(next)
    }

    return (
        <Layout heading="Experience">
            {items.map((exp, idx)=> (
                <div key={"exp"+idx} className="mb-4">
                    <div className="flex gap-2">
                        <Input type="text" placeholder="Job Title" value={exp.jobTitle} onChange={(v)=>updateItem(idx, 'jobTitle', v)} />
                        <Input type="text" placeholder="Company" value={exp.company} onChange={(v)=>updateItem(idx, 'company', v)} />
                    </div>
                    <div className="flex gap-2 mt-2">
                        <Input type="text" placeholder="Start Date" value={exp.startDate} onChange={(v)=>updateItem(idx, 'startDate', v)} />
                        <Input type="text" placeholder="End Date" value={exp.endDate} onChange={(v)=>updateItem(idx, 'endDate', v)} />
                    </div>
                    <TextArea placeholder="Description" value={exp.description} onChange={(v)=>updateItem(idx, 'description', v)} />
                    <div className="flex justify-end mt-2">
                        <button type="button" onClick={()=>removeItem(idx)} className="text-sm text-red-600">Remove</button>
                    </div>
                </div>
            ))}

            <div className="flex justify-end">
                <button type="button" onClick={addItem} className="text-sm text-indigo-600">Add Experience</button>
            </div>
        </Layout>
    )
}

export default Experiences

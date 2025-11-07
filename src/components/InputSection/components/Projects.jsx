import { useState } from "react"
import Layout from "./Layout"
import Input from "./Input"
import TextArea from "./TextArea"

function Projects({ projects, onChange }){
    const [items, setItems] = useState(projects)

    const updateItem = (index, field, value)=>{
        const next = items.map((it,i)=> i===index ? {...it,[field]: value} : it)
        setItems(next)
        onChange(next)
    }

    const addItem = ()=>{
        const next = [...items, { title: "", description: "", link: "" }]
        setItems(next)
        onChange(next)
    }

    const removeItem = (index)=>{
        const next = items.filter((_,i)=>i!==index)
        setItems(next)
        onChange(next)
    }

    return (
        <Layout heading="Projects">
            {items.map((proj, idx)=> (
                <div key={"proj"+idx} className="mb-4">
                    <Input type="text" placeholder="Title" value={proj.title} onChange={(v)=>updateItem(idx, 'title', v)} />
                    <TextArea placeholder="Description" value={proj.description} onChange={(v)=>updateItem(idx, 'description', v)} />
                    <Input type="text" placeholder="Link" value={proj.link} onChange={(v)=>updateItem(idx, 'link', v)} />
                    <div className="flex justify-end mt-2">
                        <button type="button" onClick={()=>removeItem(idx)} className="text-sm text-red-600">Remove</button>
                    </div>
                </div>
            ))}

            <div className="flex justify-end">
                <button type="button" onClick={addItem} className="text-sm text-indigo-600">Add Project</button>
            </div>
        </Layout>
    )
}

export default Projects

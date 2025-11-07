import { useState } from "react";
import Layout from "./Layout"
import Input from "./Input"
import TextArea from "./TextArea";

function PersonalInformation(props) {

    const [data, setData] = useState(props.data)

    const setName = (name) => {
        setData(prev => (
            {
                ...prev,
                name
            }
        ))
        props.onChange({...data, name})
    }

    const setProfession = (prof) => {
        setData(prev => ({
            ...prev,
            profession: prof
        }))

        props.onChange({...data, profession: prof})
    }

    const setTagline = (line) => {
        setData(prev => ({
            ...prev,
            tagline: line
        }))

        props.onChange({...data, tagline: line})
    }

    const setEmail = (email) => {
        setData(prev => ({
            ...prev,
            email
        }))

        props.onChange({...data, email})
    }

    const setPhone = (phone) => {
        setData(prev => ({
            ...prev,
            phone
        }))

        props.onChange({...data, phone})
    }

    const setAddress = (address) => {
        setData(prev => ({
            ...prev,
            address
        }))

        props.onChange({...data, address})
    }

    const setSite = (site) => {
        setData(prev => ({
            ...prev,
            site
        }))

        props.onChange({...data, site})
    }

    return (
        <Layout heading="Personal Details">
            <Input type="text" placeholder="Enter your name" value={data.name} onChange={setName}/>
            <Input type="text" placeholder="Enter you profession" value={data.profession} onChange={setProfession} />
            <TextArea placeholder="Enter a tagline" value={data.tagline} onChange={setTagline} />
            <Input type="email" placeholder="Enter your email" value={data.email} onChange={setEmail} />
            <Input type="text" placeholder="Enter your phone number" value={data.phone} onChange={setPhone} />
            <Input type="text" placeholder="Enter your address" value={data.address} onChange={setAddress} />
            <Input type="text" placeholder="Enter your website" value={data.site} onChange={setSite} />
        </Layout>
    )
}

export default PersonalInformation;
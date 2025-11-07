function Skills({skills}){
    return (
        <div className=" bg-gray-200 px-2 py-4">
            <h3 className="text-lg font-semibold">Skills</h3>
            <ul className="list-disc list-inside mt-2 ml-2">
                {skills.map((skill, index) => (
                    <li key={"skill"+index} className="text-gray-700">{skill}</li>
                ))}
            </ul>
        </div>
    )
}

export default Skills;

function Educations({ educations }) {
    return (
        <div> 
            <h3 className="text-2xl font-bold pb-1 border-b border-gray-300">Education</h3>
            <ul className="mt-2">
                {educations.map((education, index) => (
                    <li key={"education"+index} className="text-gray-700 [&:not(:last-child)]:mb-1">
                        <h4 className="text-lg font-semibold">{education.degree} - {education.institution}</h4>
                        <p className="italic">{education.startDate} - {education.endDate}</p>
                        <p>Grade: {education.grade}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Educations;
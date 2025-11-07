function Experiences({ experiences }) {
    return (
        <div>
            <h3 className="text-2xl font-bold pb-1 border-b border-gray-300">Experience</h3>
            <ul className="mt-2">
                {experiences.map((experience, index) => (
                    <li key={"experience" + index} className="text-gray-700 [&:not(:last-child)]:mb-1">
                        <h4 className="text-lg font-semibold">{experience.jobTitle} - {experience.company}</h4>
                        <p className="italic">{experience.startDate} - {experience.endDate}</p>
                        <p>{experience.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Experiences
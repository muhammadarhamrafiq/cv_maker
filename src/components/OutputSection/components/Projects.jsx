function Projects({ projects }) {
    return (
        <div>
            <div>
                <h3 className="text-2xl font-bold pb-1 border-b border-gray-300">Projects</h3>
                <ul className="mt-2">
                    {projects.map((project, index) => (
                        <li key={"project" + index} className="text-gray-700 [&:not(:last-child)]:mb-1">
                            <h4 className="text-lg font-semibold">{project.title}</h4>
                            <p>{project.description}</p>
                            <p className="italic">{project.link}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Projects;
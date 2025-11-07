function Achievements({ achievements }) {
    return (
        <div className=" bg-gray-200 px-2 py-4 mt-4">
            <h3 className="text-lg font-semibold">Achievements</h3>
            <ul className="list-inside mt-2">
                {achievements.map((achieved, index) => (
                    <li key={"achieve"+index} className="text-gray-700 [&:not(:last-child)]:border-b [&:not(:last-child)]:border-b-gray-500">{achieved}</li>
                ))}
            </ul>
        </div>
    )
}

export default Achievements;

function PersonalInfo({personal}){
    return (
        <div className="flex justify-between items-center border-b-2 border-gray-300 pb-4 gap-8">
            {/* 
                * Personal Overview
            */}
            <div>
                <h1 className="text-6xl tracking-wide font-bold">{personal.name}</h1>
                <h2 className="text-3xl font-light">{personal.profession}</h2>
                <p className="mt-4">{personal.tagline}</p>
            </div>
            {/* 
                * Contact Info
            */}
            <div>
                <p className="flex justify-end items-center gap-2">{personal.email}
                    <span className="inline-block w-6">
                        <img className="w-full h-full object-cover" src="/email.svg" alt="" />
                    </span>
                </p>
                <p className="flex justify-end items-center gap-2 mt-2">{personal.phone}
                    <span className="inline-block w-6">
                        <img className="w-full h-full object-cover" src="/phone.svg" alt="" />
                    </span>
                </p>
                <p className="flex justify-end items-center gap-2 mt-2">{personal.address}
                    <span className="inline-block w-6">
                        <img className="w-full h-full object-cover" src="/map-marker.svg" alt="" />
                    </span>
                </p>
                <p className="flex justify-end items-center gap-2 mt-2">{personal.site}
                    <span className="inline-block w-6">
                        <img className="w-full h-full object-cover" src="/web.svg" alt="" />
                    </span>
                </p>
            </div>
        </div>
    )
}

export default PersonalInfo;
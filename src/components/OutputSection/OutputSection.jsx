import PersonalInfo from "./components/PersonalInfo"
import Educations from "./components/Educations"
import Experiences from "./components/Experiences"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Achievements from "./components/Achievements"

function OutputSection({infos}) {
    
    return (
        <section className="w-3/4 h-full bg-white px-12 py-8">
            <PersonalInfo personal={infos.personaldetails} />
            <div className="flex items-start justify-stretch mt-4 gap-4">
                <div className="w-2/7">
                    <Skills skills={infos.skills} />
                    <Achievements achievements={infos.achievements} />
                </div>
                <div className="w-5/7">
                    <Educations educations={infos.educations} />
                    <Experiences experiences={infos.experiences} />
                    <Projects projects={infos.projects} />  
                </div>
            </div>
        </section>
    )
}

export default OutputSection;   
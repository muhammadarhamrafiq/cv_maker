import PersonalInformation from "./components/PersonalInformation"
import Educations from "./components/Educations"
import Experiences from "./components/Experiences"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import Achievements from "./components/Achievements"

function InputSection({info, updateFunctions}){
    return(
        <div className="w-full lg:w-2/8 space-y-6 px-4">
            <PersonalInformation data={info.personaldetails} onChange={updateFunctions.updatePersonalDetails} />
            <Educations educations={info.educations} onChange={updateFunctions.updateEducations} />
            <Experiences experiences={info.experiences} onChange={updateFunctions.updateExperiences} />
            <Projects projects={info.projects} onChange={updateFunctions.updateProjects} />
            <Skills skills={info.skills} onChange={updateFunctions.updateSkills} />
            <Achievements achievements={info.achievements} onChange={updateFunctions.updateAchievements} />
        </div>
    )
}

export default InputSection;
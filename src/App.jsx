import { useState } from "react"
import InputSection from "./components/InputSection/InputSection";
import OutputSection from "./components/OutputSection/OutputSection";

function App() {
  const [info, setInfo] = useState(
    {
      personaldetails: {
        name: "John Doe",
        profession: "Web Developer",
        tagline: "Creating stunning and responsive web applications",
        email: "johndoe@sample.com",
        phone: "+1234567890",
        address: "123, Sample Street, Sample City, Country",
        site: "johndoe.com"
      },
      educations: [
        {
          degree: "Bachelor of Science in Computer Science",
          institution: "Sample University",
          startDate: "2018",
          endDate: "2022",
          grade: "3.8 GPA"
        },
        {
          degree: "High School Diploma",
          institution: "Sample High School",
          startDate: "2016",
          endDate: "2018",
          grade: "4.0 GPA"
        }
      ],
      experiences: [
        {
          jobTitle: "Frontend Developer",
          company: "Tech Solutions Inc.",
          startDate: "2022",
          endDate: "Present",
          description: "Developing and maintaining the front end of the company's main product using React.js and Redux. Collaborating with designers and backend developers to create a seamless user experience."
        },
        {
          jobTitle: "Intern",
          company: "Web Innovations",
          startDate: "2021",
          endDate: "2022",
          description: "Assisted in the development of web applications using HTML, CSS, and JavaScript. Participated in code reviews and contributed to team meetings. Learned about responsive design and front-end frameworks."
        }
      ],
      projects: [
        {
          title: "Portfolio Website",
          description: "A personal portfolio website to showcase my projects and skills.",
          link: "https://johndoe.com"
        },
        {
          title: "E-commerce Platform",
          description: "Developed a full-stack e-commerce platform with user authentication and payment integration.",
          link: "https://johndoe.com/e-commerce"
        }
      ],
      skills: [
        "HTML", "CSS", "JavaScript", "React.js", "Redux", "Git", "Responsive Design"
      ],
      achievements: [
        "Dean's List for Academic Excellence (2020, 2021)",
        "Winner of Hackathon 2021 at Sample University",
        "Certified JavaScript Developer by XYZ Institute"
      ]
    }
  )

  const updatePersonalDetails = (newDetails)=>{
    setInfo((prevInfo)=>({
      ...prevInfo,
      personaldetails: newDetails
    }))
  }

  const updateEducations = (newEducations)=>{
    setInfo((prevInfo)=>({
      ...prevInfo,
      educations: newEducations
    }))
  }

  const updateExperiences = (newExperiences)=>{
    setInfo((prevInfo)=>({
      ...prevInfo,
      experiences: newExperiences
    }))
  }

  const updateProjects = (newProjects)=>{
    setInfo((prevInfo)=>({
      ...prevInfo,
      projects: newProjects
    }))
  }

  const updateSkills = (newSkills)=>{
    setInfo((prevInfo)=>({
      ...prevInfo,
      skills: newSkills
    }))
  }

  const updateAchievements = (newAchievements)=>{
    setInfo((prevInfo)=>({
      ...prevInfo,
      achievements: newAchievements
    }))
  }

  return (
    <main className="flex py-8 justify-between w-full lg:max-w-285 mx-auto">
      <InputSection info={info} updateFunctions={
        {
          updatePersonalDetails,
          updateEducations,
          updateExperiences,
          updateProjects,
          updateSkills,
          updateAchievements
        }
      } />
      <OutputSection infos={info} />
    </main>
  )
}

export default App;
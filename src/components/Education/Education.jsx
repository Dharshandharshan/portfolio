import "./Education.css"
import useScrollReveal from "../../hooks/useScrollReveal"

const educationData=[
   
   
    {
        category:"SSLC",
        course:"Grade-10",
        place_name:"Neelan Matriculation School",
        year:"2020",
        location:"Chennai, Tamilnadu"
    },
     {
        category:"Higher Secondary",
        course:"Grade - 11 & 12",
        place_name:"Valluvar  Gurukulam Matric  Higher Sec School",
        year:"2020-2022",
        location:"Chennai, Tamilnadu"
    },
    {
        category:"Bachelor Degree",
        course:"B Tech CSE Specialization in Cyber Security",
        place_name:"Bharath institute of science and technology",
        year:"2022-2026",
        location:"Chennai, Tamilnadu"
    },
]

function Education() {
    const [ref,visible] =useScrollReveal()
  return (
    <section id="education" ref={ref} 
    className={`education-section reveal reveal-scale ${visible?"active":""}`}>
        <h2 className="education-title">Education</h2>
        <div className="education-grid">
            {educationData.map((details,index)=>
                <div className="education-card" key={index}>
                    <h3 className="education-category ">{details.category}</h3>
                    <p className="education-course">{details.course}</p>
                    <p className="esucation-place">{details.place_name}, {details.location}</p>
                    {/* <p className="education-location"><small>{details.location}</small></p> */}
                    <p>{details.year}</p>
                    
                   
                </div>
            )}



        </div>
    </section>
  )
}

export default Education
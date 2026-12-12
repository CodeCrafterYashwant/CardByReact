import React from 'react'
import Card from './components/Card';

const App = () => {
  const jobData = [
  {
    logo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    company: "Amazon",
    posted: "5 days ago",
    designation: "Senior UI/UX Designer",
    jobType: "Part-Time",
    experience: "Senior Level",
    salary: 80,
    location: "Mumbai, India"
  },
  {
    logo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    company: "Google",
    posted: "2 days ago",
    designation: "Frontend Developer",
    jobType: "Full-Time",
    experience: "Mid Level",
    salary: 95,
    location: "Bangalore, India"
  },
  {
    logo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    company: "Microsoft",
    posted: "10 days ago",
    designation: "Software Engineer",
    jobType: "Full-Time",
    experience: "Senior Level",
    salary: 100,
    location: "Hyderabad, India"
  },
  {
    logo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
    company: "Netflix",
    posted: "1 day ago",
    designation: "UI Designer",
    jobType: "Remote",
    experience: "Junior Level",
    salary: 75,
    location: "Remote, India"
  },
  {
    logo: "https://www.google.com/s2/favicons?domain=spotify.com&sz=128",
    company: "Spotify",
    posted: "7 days ago",
    designation: "React Developer",
    jobType: "Full-Time",
    experience: "Mid Level",
    salary: 85,
    location: "Pune, India"
  },
  {
    logo: "https://www.google.com/s2/favicons?domain=airbnb.com&sz=128",
    company: "Airbnb",
    posted: "3 days ago",
    designation: "Product Designer",
    jobType: "Part-Time",
    experience: "Senior Level",
    salary: 90,
    location: "Delhi, India"
  },
  {
    logo: "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    company: "Adobe",
    posted: "4 days ago",
    designation: "Backend Developer",
    jobType: "Full-Time",
    experience: "Mid Level",
    salary: 88,
    location: "Noida, India"
  },
  {
    logo: "https://www.google.com/s2/favicons?domain=uber.com&sz=128",
    company: "Uber",
    posted: "6 days ago",
    designation: "Full Stack Developer",
    jobType: "Remote",
    experience: "Senior Level",
    salary: 110,
    location: "Bangalore, India"
  },
  {
    logo: "https://www.google.com/s2/favicons?domain=flipkart.com&sz=128",
    company: "Flipkart",
    posted: "8 days ago",
    designation: "Mobile App Developer",
    jobType: "Full-Time",
    experience: "Junior Level",
    salary: 65,
    location: "Mumbai, India"
  },
  {
    logo: "https://www.google.com/s2/favicons?domain=infosys.com&sz=128",
    company: "Infosys",
    posted: "12 days ago",
    designation: "Software Developer",
    jobType: "Part-Time",
    experience: "Fresher",
    salary: 45,
    location: "Indore, India"
  }
  ];
  return (
    <div className='parent'>
      {jobData.map((elem,idx)=>{
        return <div key={idx}>
            <Card logo={elem.logo} company={elem.company} posted={elem.posted} designation={elem.designation} jobtype={elem.jobType} experience={elem.experience} salary={elem.salary} location={elem.location}/>
          </div>
      })}
    </div>
  )
}

export default App

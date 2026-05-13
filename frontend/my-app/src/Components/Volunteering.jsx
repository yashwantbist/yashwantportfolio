

export default function Volunteer(){

    return (
      <>
        <h1>Volunteering & Hackathons</h1>
        <div className="hackathon">
          
          <h1>AGI  Hackathon (Participant | 2025)</h1>
           <img
          src="./Images/agi.jpg"
          alt="AGI  Hackathon"
          className="project-img"
        />
          <li>
            Collaborated in a cross-functional team to develop a real-time
            cybersecurity threat intelligence dashboard that visualized CVE
            vulnerabilities and exploit feeds using React, Node.js, and
            Elasticsearch.
          </li>
          <li>
            Integrated APIs for NVD and ExploitDB to automate vulnerability
            tracking and scoring, improving detection efficiency by 30%.
          </li>
          <li>
            Presented a working prototype to judges within 24 hours, showcasing
            skills in data visualization, backend integration, and teamwork
            under time constraints.
          </li>
        </div>

        <div className="Volunteer">
          <h1>Google DevFest (Volunteer | 2026)</h1>
           <img
          src="./Images/devfest.jpg"
          alt="AGI  Hackathon"
          className="project-img"
        />
          <li>
            Supported event logistics and attendee engagement for over 300+
            participants, ensuring smooth operations during speaker sessions and
            workshops.
          </li>
          <li>
            Assisted technical teams with setting up demo environments for
            Google Cloud, Firebase, and TensorFlow sessions, enhancing
            participant learning experiences.
          </li>
          <li>
            Networked with developers and Google community leads, gaining
            hands-on exposure to developer relations, community building, and
            event coordination.
          </li>
        </div>
      </>
    );
}
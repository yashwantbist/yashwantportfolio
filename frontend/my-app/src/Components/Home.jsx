
export default function Home() {
  return (
    <div>
      <section className="home">
      
        
        <div className="app"></div>
        <img src="./Images/yashwant-pic-linkidin.JPG" alt="Yashwant Bist" className="profile-pic" />
        <h1>Yashwant Bist</h1>
        <p className="subtitle">Full-Stack Software Engineer | AI/ML Developer | React, Node.js, Python, SQL,No-SQL | AWS/GCP, REST APIs, Automation, CI/CD, Docker, Jenkins, Kubernetes</p>
        <div className="buttons">
          <a href="#projects" className="btn">View My Work</a>
          <a href="./Images/yashwantresume.pdf" download className="btn btn-outline">Download Resume</a>
        </div>
        
      </section>
    </div>
  );
}
const Projects = () => {
  return (
    <section id="projects">
      <h1>Projects</h1>

      {/* LanglyAI */}
      <div className="project">
        <img
          src="./Images/LanglyAI.png"
          alt="LanglyAI – AI-Powered Language Learning Platform"
          className="project-img"
        />
        <h2>LanglyAI – AI-Powered Language Learning Platform</h2>
        <ul>
          <li>
            Developed a full-stack language learning app with structured
            lessons, user authentication, and progress tracking.
          </li>
          <li>
            Integrated AI + voice features: OpenAI lesson generation, ElevenLabs
            Text-to-Speech (TTS) and Speech-to-Text (STT), plus Google Translate
            for instant translations.
          </li>
          <li>
            Implemented subscription payments using Stripe and built scalable
            backend APIs with Node.js + MongoDB.
          </li>
        </ul>
        <div className="project-links">
         
          <a href="https://github.com/yashwantbist/LanglyAI" target="_blank" rel="noreferrer">
          Github 
          </a>
            <a
    href="https://your-demo-link.com"
    target="_blank"
    rel="noopener noreferrer"
  >
       Live Demo
  </a>

        </div>
      </div>
 {/* HackRadar */}
      <div className="project">
        <img
          src="./Images/logo.svg"
          alt="HackRadar – Real-Time Hackathon Evaluation System"
          className="project-img"
        />
        <h2>HackRadar – Real-Time Hackathon Evaluation System</h2>
        <ul>
          <li>
            Built an AI-powered evaluation and feedback platform for hackathon
            teams, supporting multi-format inputs (PDF, DOC, web links,
            screenshots).
          </li>
          <li>
            Implemented real-time scoring, leaderboards, and automated feedback
            generation to help teams iterate and improve continuously.
          </li>
          <li>
            Visualized team progress with dynamic graphs and ensured continuous
            updates as projects evolve.
          </li>
        </ul>
        <div className="project-links">
         
          <a href="https://github.com/yashwantbist/HackRadar" target="_blank" rel="noreferrer">
           GitHub 
          </a>
            <a
    href="https://your-demo-link.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    Live Demo
  </a>

        </div>
      </div>
      
      {/* RoosterRentals */}
      <div className="project">
        <img
          src="./Images/roosterrentals.png"
          alt="RoosterRentals – MERN Rental Platform"
          className="project-img"
        />
        <h2>RoosterRentals – MERN Full-Stack Rental Platform</h2>
        <ul>
          <li>
            Built a property rental platform with secure authentication,
            listings, booking workflows, and rental management features.
          </li>
          <li>
            Added real-time chat using Socket.IO, PDF rental agreement
            downloads, and a user dashboard for owners and renters.
          </li>
          <li>
            Integrated Stripe payments and optimized MongoDB schema for scalable
            performance.
          </li>
        </ul>
        <div className="project-links">
         
          <a href="https://github.com/yashwantbist/RoosterRentals" target="_blank" rel="noreferrer">
            Github 
          </a>
            <a
    href="https://your-demo-link.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    Live Demo
  </a>

        </div>
      </div>

       {/* AI AudioVideo Summarizer */}
    <div className="project">
  <img
    src="./Images/AI-Audio-Video-Summarizer.png"
    alt="AI AudioVideo Summarizer"
    className="project-img"
  />

  <h2>AI AudioVideo Summarizer</h2>

  <ul>
    <li>
     Built an AI-powered audio transcription and summarization tool capable of converting speech from uploaded audio files into accurate English text.
    </li>

    <li>
      Integrated OpenAI Whisper ASR and Hugging Face Transformers to deliver high-quality transcription performance for .mp3, .wav, and multiple audio formats.
    </li>

    <li>
      Developed an interactive browser-based UI using Gradio to simplify file uploads and real-time transcription workflows.
    </li>
     <li>
Optimized model inference and preprocessing pipelines to improve transcription accuracy and reduce processing latency.    </li>
     <li>
Designed the application to support scalable AI workflows for media analysis, meeting transcription, and educational content summarization.    </li>
  </ul>

  <div className="project-links">
    <a
      href="https://github.com/yashwantbist/AI_Audio_Summerizer"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub
    </a>
      <a
    href="https://your-demo-link.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    Live Demo
  </a>

  </div>
</div>
          {/* Interview AI Assistant*/}
          {/*  <div className="project">
        <img src="./Images/image.png" alt="" className="project-img" />
        <h2>Interview AI Assistant</h2>
        <ul>
          <li>
            Voice-focused AI product: text-to-speech (TTS), voice cloning, and
            real-time voice assistant for apps (IVR, accessibility, in-app
            agents).
          </li>
          <li>
            consent verification for voice cloning; voice usage audit log;
            rate-limits & watermarking for generated audio.
          </li>
          <li>
            gRPC/WebRTC streaming, containerized inference (Kubernetes),
            optional edge models (ONNX/TensorRT). Latency: 250 ms for streaming
            TTS; throughput: scale with autoscaling GPU pool.
          </li>
        </ul>
      </div>*/}

    
          {/* Resume Optimizer*/}
     {/* <div className="project">
        <img
          src="./Images/image.png"
          alt="Resume Optimizer"
          className="project-img"
        />
        <h2>Resume Optimizer</h2>
        <ul>
          <li>
            Tool to automatically analyze and optimize resumes for ATS and
            recruiter readability — gives keyword suggestions, formatting fixes,
            and score breakdowns.
          </li>
          <li>
            ATS compatibility score, unique keyword recommendations per job
            posting, readability & formatting suggestions, export-ready ATS
            templates.
          </li>
          <li>
            90% correct skill extraction on standard resumes, reduce ATS
            rejection risk by X% (empirical A/B testing), produce 3 template
            variants (chronological/combination/functional).
          </li>
        </ul>
      </div>*/} 

{/* RentMyCar🚗*/}
      <div className="project">
        <img
          src="./Images/rentalcar.png"
          alt="AllInOneAI"
          className="project-img"
        />

        <h2>RentMyCar🚗</h2>
        <ul>
          <li>
            Developed a secure full-stack car rental platform that allows users to browse vehicles, manage bookings, and 
            complete online rentals through a responsive web interface.

          </li>
          <li>
           Implemented JWT-based authentication, role-based access control, and 
           secure payment workflows to enhance user security and platform reliability.
          </li>
          <li>
            Designed scalable RESTful APIs with optimized MySQL queries 
            to improve booking performance and reduce response time.
          </li>
          <li>
            Integrated real-time car listings, 
            rental management, and insurance-related workflows for a seamless customer experience.
          </li>
          <li>
            Deployed the application using CI/CD practices
             to ensure reliable updates, scalability, and maintainability.
          </li>
        </ul>
        <div className="project-links">
    <a
      href="https://github.com/yashwantbist/car-rental"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub
    </a>
      <a
    href="https://your-demo-link.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    Live Demo
  </a>

  </div>
      </div>
    {/* AIChatbot – Full-Stack Conversational AI Application*/}
      <div className="project">
        <img
          src="./Images/AIChatbot.png"
          alt="AllInOneAI"
          className="project-img"
        />

        <h2>AIChatbot – Full-Stack Conversational AI Application</h2>
        <ul>
          <li>
            Developed a full-stack AI chatbot application powered by Hugging Face BlenderBot for real-time conversational interactions.
          </li>
          <li>
           Built a responsive React.js frontend with dynamic chat interfaces and integrated Flask backend APIs for seamless communication.
          </li>
          <li>
            Implemented REST API communication using Axios and Flask-CORS to enable secure frontend-backend data exchange.
          </li>
          <li>
            Designed scalable conversational workflows with intelligent response generation and session-based interaction handling.
          </li>
          <li>
            Improved user engagement through responsive UI/UX design and optimized backend request handling.
          </li>
        </ul>
        <div className="project-links">
    <a
      href="https://github.com/yashwantbist/aichatbot?utm_source=chatgpt.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub
    </a>
      <a
    href="https://your-demo-link.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    Live Demo
  </a>

  </div>
      </div>
    </section>
  );
};

export default Projects;

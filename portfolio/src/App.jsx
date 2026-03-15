import { useEffect } from "react"
import './App.css'

function App() {
    useEffect(() => {

    const reveals = document.querySelectorAll(".reveal")

    const revealOnScroll = () => {
      reveals.forEach((el) => {

        const windowHeight = window.innerHeight
        const revealTop = el.getBoundingClientRect().top
        const revealPoint = 100

        if (revealTop < windowHeight - revealPoint) {
          el.classList.add("active")
        }

      })
    }

    window.addEventListener("scroll", revealOnScroll)
    revealOnScroll()

  }, [])
  return (
    <div>

      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">Yash Srivastava</h1>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#resume">CV/Resume</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* About Section */}
      <section id="about" className="section reveal">
        <h2>About</h2>

        <div className="card">
          <h3>Hello! Who Am I?</h3>
          <p>
            I am a Computer Science student passionate about Full Stack
            Development and Generative AI. I enjoy building scalable
            applications and intelligent systems. I have experience working with technologies such as React, Python, and modern AI frameworks, 
            and I enjoy exploring areas like Generative AI, machine learning, and intelligent automation. 
            Through my projects, I aim to create practical systems that are both efficient and user-friendly.</p>
          <p> I am always eager to learn new technologies, collaborate on challenging projects, and continuously improve my skills as a developer.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section reveal">
        <h2>Projects</h2>

        <div className="card">
          <h3>Multimodal Biometric Authentication</h3>
          <p>Developed a biometric authentication system that combines face recognition and fingerprint recognition using fusion techniques to improve authentication accuracy and security. 
            The system processes biometric inputs, extracts features, and compares them with stored templates to verify user identity.</p>
          <p>Tech Stack: Python, TensorFlow/PyTorch, OpenCV, NumPy, Kaggle Datasets</p>
        </div>

        <div className="card">
          <h3>Appliance Manual RAG Assistant</h3>
          <p>Built an AI-powered assistant that converts appliance manuals into an interactive troubleshooting system. 
            Users can upload appliance manuals and ask questions about errors, maintenance, or features, and the system 
            retrieves relevant sections and generates accurate answers.</p>
            <p>Tech Stack: Python, LangChain, RAG, Vector Database, LLM APIs</p>
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="section reveal">
         <h2>CV / Resume</h2>

        <div className="resume-card">
          <iframe
            src="/resume.pdf"
            title="Resume"
            width="100%"
            height="600px"
          ></iframe>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section reveal">
       <h2>Contact</h2>

      <div className="card">

       <p>
        Email: 
        <a href="mailto:yashsrivastava198@gmail.com">
         yashsrivastava198@gmail.com
        </a>
       </p>

       <p>
        GitHub: 
        <a href="https://github.com/YashS198" target="_blank">
         github.com/YashS198
        </a>
       </p>

       <p>
        LinkedIn: 
        <a 
        href="https://www.linkedin.com/in/yash-srivastava-092527320" 
        target="_blank"
        >
        linkedin.com/in/yash-srivastava
        </a>
       </p>

  </div>
</section>

    </div>
  )
}

export default App
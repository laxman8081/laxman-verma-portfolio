document.querySelector("#root").innerHTML = `
<style>
*{box-sizing:border-box}
body{margin:0;background:#070b16;color:#e8f0ff;font-family:Arial,sans-serif}
html{scroll-behavior:smooth}
nav{position:sticky;top:0;background:#101a2c;padding:20px 7%;display:flex;justify-content:space-between;z-index:5}
a{color:#71baff;text-decoration:none;margin-right:14px}
section{padding:85px 9%;min-height:65vh}
h1{font-size:clamp(42px,8vw,85px);line-height:1.1}
h1 span,h2 span{color:#55aaff}
p{color:#b4c3d9;line-height:1.8;max-width:650px}
.card{background:#111d32;border:1px solid #263d5e;padding:25px;border-radius:16px;margin:15px 0}
button{background:#1674df;color:white;border:0;padding:14px 22px;border-radius:8px}
footer{text-align:center;padding:35px;background:#101a2c}
</style>
<nav><b>LV. LAXMAN VERMA</b>
<div><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div></nav>
<section>
<p>HELLO, I'M LAXMAN VERMA</p>
<h1>Building a safer<br><span>Digital World.</span></h1>
<p>BCA Cyber Security & Forensic Science Student | Aspiring SOC Analyst | Developer</p>
<a href="#projects"><button>Explore My Projects</button></a>
</section>
<section id="about">
<h2>About <span>Me</span></h2>
<p>I am Laxman Verma, pursuing BCA in Cyber Security and Forensic Science at Babu Banarasi Das University, Lucknow.</p>
<p>Central Media Head – NSS BBDU.</p>
</section>
<section id="skills">
<h2>My <span>Skills</span></h2>
<div class="card">Cybersecurity Fundamentals</div>
<div class="card">Python Programming</div>
<div class="card">Linux & Networking</div>
<div class="card">Digital Forensics</div>
</section>
<section id="projects">
<h2>My <span>Projects</span></h2>
<div class="card"><h3>CyberShield – SOC Analyzer</h3><p>Security log analysis learning project.</p><a href="https://github.com/laxman8081/CyberShield-SOC-Analyzer">GitHub ↗</a></div>
<div class="card"><h3>Smart Radar System</h3><p>Arduino UNO and sensor-based IoT project.</p></div>
<div class="card"><h3>Smart LPG Gas Leakage System</h3><p>IoT-based safety monitoring project.</p></div>
</section>
<section id="contact">
<h2>Let's <span>Connect</span></h2>
<p>Email: officiallaxman8081@gmail.com</p>
<a href="mailto:officiallaxman8081@gmail.com">Send Email ↗</a>
<a href="https://www.linkedin.com/in/laxman-verma-383a0233a">LinkedIn ↗</a>
<a href="https://github.com/laxman8081">GitHub ↗</a>
</section>
<footer>© 2026 Laxman Verma | Cybersecurity Portfolio</footer>
`;

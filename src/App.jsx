import React from "react";

export default function Portfolio() {
  return (
    <main className="p-6 max-w-4xl mx-auto space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Bereket Mekonnen</h1>
        <p className="text-xl">Penetration Tester | CTF Player | Cybersecurity Instructor</p>
        <p className="text-lg">From Ethiopia | Available for Remote Roles</p>
      </section>

      {/* About Section */}
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">About Me</h2>
        <p>
          I am a passionate cybersecurity researcher, penetration tester, and CTF competitor based in Ethiopia. I’ve worked as a university instructor and developer, but my core drive lies in offensive security and solving real-world challenges. My journey is self-built — I’ve tackled CTFs, written reports, taught others, and survived on $100/month with a single mission: to break into and secure systems with integrity.
        </p>
      </section>

      {/* CTF Writeups */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">CTF Writeups</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <a className="text-blue-600 underline" href="#">Linux PrivEsc Arena – Root via multiple weak configs</a>
          </li>
          <li>
            <a className="text-blue-600 underline" href="#">HTB Lame – Anonymous FTP + SMB Buffer Overflow Shell</a>
          </li>
          <li>
            <a className="text-blue-600 underline" href="#">Custom VM – Malware Monitoring with System Hooks</a>
          </li>
        </ul>
      </section>

      {/* Pentest Report */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Pentest Report Sample</h2>
        <p>
          Read my sample report from a Linux Privilege Escalation lab that demonstrates enumeration, exploitation, and persistence techniques.
        </p>
        <a className="text-blue-600 underline" href="#">📄 Read Full Report</a>
      </section>

      {/* Skills List */}
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">Skills & Tools</h2>
        <ul className="list-disc list-inside columns-2 gap-4">
          <li>Nmap</li>
          <li>Burp Suite</li>
          <li>Metasploit</li>
          <li>LinPEAS / WinPEAS</li>
          <li>Enum4linux</li>
          <li>Hydra</li>
          <li>Wireshark</li>
          <li>Gobuster</li>
          <li>Python / Bash Scripting</li>
          <li>Netcat</li>
          <li>TryHackMe / Hack The Box</li>
          <li>Report Writing</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">Contact</h2>
        <p>Email: <a className="text-blue-600 underline" href="mailto:Bmekonnen22@gmail.com">Bmekonnen22@gmail.com</a></p>
        <p>GitHub: <a className="text-blue-600 underline" href="https://github.com/">github.com/YourGitHub</a></p>
        <p>LinkedIn: <a className="text-blue-600 underline" href="https://linkedin.com/in/">linkedin.com/in/YourLinkedIn</a></p>
      </section>
    </main>
  );
}

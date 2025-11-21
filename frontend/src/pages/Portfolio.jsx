import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Terminal, Code, Container, GitBranch, ExternalLink, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { personalInfo, skills, projects } from '../mock';

const Portfolio = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getSkillIcon = (iconName) => {
    const icons = {
      container: Container,
      layers: Container,
      box: Container,
      workflow: GitBranch,
      'git-branch': GitBranch,
      zap: Terminal,
      code: Code,
      activity: Terminal,
      cloud: Terminal
    };
    const Icon = icons[iconName] || Code;
    return <Icon className="w-8 h-8" />;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-slate-950/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Terminal className="w-6 h-6 text-blue-500" />
              <span className="font-mono text-lg font-bold">RG</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection('about')}
                className="hover:text-blue-400 transition-colors font-mono text-sm"
              >
                $ about
              </button>
              <button
                onClick={() => scrollToSection('skills')}
                className="hover:text-blue-400 transition-colors font-mono text-sm"
              >
                $ skills
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="hover:text-blue-400 transition-colors font-mono text-sm"
              >
                $ projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="hover:text-blue-400 transition-colors font-mono text-sm"
              >
                $ contact
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-2 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]">
              <div className="inline-block mb-4">
                <span className="font-mono text-blue-500 text-sm">$ whoami</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                {personalInfo.name}
              </h1>
              <div className="flex items-center justify-center space-x-3 mt-4">
                <div className="h-px w-12 bg-blue-500"></div>
                <p className="text-xl md:text-2xl text-blue-400 font-mono">
                  {personalInfo.title}
                </p>
                <div className="h-px w-12 bg-blue-500"></div>
              </div>
            </div>
            
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto opacity-0 animate-[fadeInUp_0.6s_ease-out_0.2s_forwards]">
              {personalInfo.tagline}
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 opacity-0 animate-[fadeInUp_0.6s_ease-out_0.4s_forwards]">
              <Button
                onClick={() => scrollToSection('projects')}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white font-mono transition-all duration-300 hover:scale-105"
              >
                View Projects
              </Button>
              <Button
                onClick={() => scrollToSection('contact')}
                variant="outline"
                size="lg"
                className="border-slate-700 text-slate-100 hover:bg-slate-800 font-mono transition-all duration-300 hover:scale-105"
              >
                Get in Touch
              </Button>
            </div>
            
            <div className="flex items-center justify-center space-x-6 pt-8 opacity-0 animate-[fadeInUp_0.6s_ease-out_0.6s_forwards]">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-all duration-300 hover:scale-110"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-slate-400 hover:text-blue-400 transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        
        <button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-slate-400 hover:text-blue-400 transition-colors"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <span className="font-mono text-blue-500 text-sm">$ cat about.txt</span>
              <h2 className="text-4xl font-bold mt-2">About Me</h2>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-8">
              <p className="text-lg text-slate-300 leading-relaxed">
                {personalInfo.bio}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <span className="font-mono text-blue-500 text-sm">$ ls skills/</span>
              <h2 className="text-4xl font-bold mt-2">Technical Skills</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((category, idx) => (
                <Card key={idx} className="bg-slate-900 border-slate-800 hover:border-blue-500/50 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-xl font-mono text-blue-400">
                      {category.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.technologies.map((tech, techIdx) => (
                        <div
                          key={techIdx}
                          className="flex items-center space-x-4 p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
                        >
                          <div className="text-blue-500">
                            {getSkillIcon(tech.icon)}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium">{tech.name}</div>
                            <div className="text-sm text-slate-400">{tech.level}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <span className="font-mono text-blue-500 text-sm">$ git log --projects</span>
              <h2 className="text-4xl font-bold mt-2">Featured Projects</h2>
            </div>
            <div className="space-y-8">
              {projects.map((project) => (
                <Card key={project.id} className="bg-slate-900 border-slate-800 hover:border-blue-500/50 transition-all duration-300 overflow-hidden group">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl mb-2 group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="text-slate-400 text-base">
                          {project.description}
                        </CardDescription>
                      </div>
                      <Badge className="bg-blue-600/20 text-blue-400 border-blue-500/50">
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-mono text-sm text-blue-500 mb-3">Key Highlights:</h4>
                        <ul className="grid md:grid-cols-2 gap-2">
                          {project.highlights.map((highlight, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-slate-300">
                              <span className="text-blue-500 mt-1">→</span>
                              <span className="text-sm">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="border-slate-700 text-slate-300">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      
                      <div>
                        <Button
                          onClick={() => window.open(project.github, '_blank')}
                          className="bg-slate-800 hover:bg-slate-700 text-slate-100 font-mono transition-all duration-300 hover:scale-105"
                        >
                          <Github className="w-4 h-4 mr-2" />
                          View Repository
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-12">
              <span className="font-mono text-blue-500 text-sm">$ echo "Let's connect"</span>
              <h2 className="text-4xl font-bold mt-2">Get in Touch</h2>
            </div>
            <p className="text-lg text-slate-300 mb-12">
              Interested in collaborating or have a project in mind? Feel free to reach out!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button
                onClick={() => window.open(`mailto:${personalInfo.email}`)}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white font-mono transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              >
                <Mail className="w-5 h-5 mr-2" />
                Send Email
              </Button>
              <Button
                onClick={() => window.open(personalInfo.linkedin, '_blank')}
                variant="outline"
                size="lg"
                className="border-slate-700 text-slate-100 hover:bg-slate-800 font-mono transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              >
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn Profile
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Terminal className="w-5 h-5 text-blue-500" />
              <span className="font-mono text-slate-400">© 2025 Rafael Gavarron</span>
            </div>
            <div className="flex items-center space-x-6">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-slate-400 hover:text-blue-400 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
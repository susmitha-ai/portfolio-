import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Code, 
  Brain, 
  Database, 
  Smartphone,
  Award,
  Calendar,
  Building2,
  GraduationCap,
  Briefcase,
  Send,
  ChevronRight,
  Star,
  Target,
  Zap
} from "lucide-react";
import { mockData } from "../data/mock";

const Portfolio = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('[data-section]');
      const newVisible = {};
      
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight * 0.8;
        newVisible[section.dataset.section] = isInView;
      });
      
      setIsVisible(newVisible);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: "", email: "", message: "" });
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-blue-100 shadow-sm">
        <nav className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-light tracking-tight">SS</div>
            <div className="hidden md:flex items-center space-x-8">
              {mockData.navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-gray-600 hover:text-black transition-colors duration-200 text-sm font-normal"
                >
                  {item.label}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-all duration-200"
              >
                Contact
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-24 px-6 bg-gradient-to-br from-blue-50 via-white to-blue-100" data-section="hero">
        <div className="max-w-6xl mx-auto">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            {/* Text Content */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-black mb-8">
                Susmitha Sulige
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 font-light leading-relaxed">
                {mockData.hero.tagline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => scrollToSection('projects')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md transition-all duration-200 group"
                >
                  View My Work
                  <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => scrollToSection('contact')}
                  className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-md transition-all duration-200"
                >
                  Get In Touch
                </Button>
              </div>
            </div>
            
            {/* Professional Photo */}
            <div className="flex justify-center md:justify-end">
              <div className="relative">
                <div className="w-80 h-96 bg-gray-100 rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_susmitha-tech/artifacts/wcppocty_susmitha1.jpg"
                    alt="Susmitha Sulige - AI/ML Engineering Student"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-100 rounded-full opacity-60"></div>
                <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-gray-200 rounded-full opacity-40"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-gradient-to-r from-gray-50 via-blue-50 to-gray-50" data-section="about">
        <div className="max-w-6xl mx-auto">
          <div className={`transition-all duration-1000 delay-200 ${isVisible.about ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-16 text-center">About Me</h2>
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className="text-left">
                <p className="text-lg text-gray-600 mb-6 leading-relaxed text-justify">
                  {mockData.about.description}
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed text-justify">
                  {mockData.about.passion}
                </p>
                <div className="flex flex-wrap gap-3">
                  {mockData.about.highlights.map((highlight, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1 bg-blue-100 text-blue-700">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <Card className="p-6 border-0 shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <GraduationCap className="h-6 w-6 text-blue-600" />
                    <h3 className="font-medium text-left">Education</h3>
                  </div>
                  <p className="text-gray-600 text-left">B.Tech in Computer Science (AI & ML)</p>
                  <p className="text-sm text-gray-500 text-left">Vaagdevi College of Engineering • 83.6%</p>
                </Card>
                <Card className="p-6 border-0 shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                    <MapPin className="h-6 w-6 text-blue-600" />
                    <h3 className="font-medium text-left">Location</h3>
                  </div>
                  <p className="text-gray-600 text-left">Warangal, Telangana</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-gradient-to-br from-white via-blue-25 to-teal-50" data-section="skills">
        <div className="max-w-6xl mx-auto">
          <div className={`transition-all duration-1000 delay-300 ${isVisible.skills ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <h2 className="text-5xl font-light tracking-tight mb-16 text-center">Technical Skills</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {mockData.skills.categories.map((category, index) => (
                <Card key={index} className="p-6 border-0 shadow-sm hover:shadow-md transition-all duration-300 group">
                  <CardHeader className="p-0 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                        {category.icon === 'code' && <Code className="h-5 w-5 text-blue-600" />}
                        {category.icon === 'brain' && <Brain className="h-5 w-5 text-blue-600" />}
                        {category.icon === 'database' && <Database className="h-5 w-5 text-blue-600" />}
                        {category.icon === 'smartphone' && <Smartphone className="h-5 w-5 text-blue-600" />}
                      </div>
                      <CardTitle className="text-lg font-medium">{category.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-gradient-to-bl from-slate-50 via-blue-50 to-indigo-100" data-section="experience">
        <div className="max-w-6xl mx-auto">
          <div className={`transition-all duration-1000 delay-400 ${isVisible.experience ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <h2 className="text-5xl font-light tracking-tight mb-16 text-center">Experience</h2>
            <div className="space-y-8">
              {mockData.experience.map((exp, index) => (
                <Card key={index} className="p-8 border-0 shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="md:w-1/4">
                      <div className="flex items-center gap-2 mb-2">
                        <Building2 className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-600">{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Calendar className="h-4 w-4" />
                        {exp.duration}
                      </div>
                    </div>
                    <div className="md:w-3/4">
                      <h3 className="text-xl font-medium mb-3">{exp.position}</h3>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start gap-2 text-gray-600">
                            <div className="w-1 h-1 bg-blue-600 rounded-full mt-3 flex-shrink-0"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-gradient-to-r from-white via-gray-50 to-blue-50" data-section="projects">
        <div className="max-w-6xl mx-auto">
          <div className={`transition-all duration-1000 delay-500 ${isVisible.projects ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <h2 className="text-5xl font-light tracking-tight mb-4 text-center">Featured Projects</h2>
            <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
              A selection of my most impactful work showcasing AI/ML capabilities and full-stack development expertise.
            </p>
            
            {/* Hero Projects */}
            <div className="space-y-16 mb-16">
              {mockData.projects.hero.map((project, index) => (
                <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-500 group">
                  <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}>
                    <div className={`bg-gray-100 p-8 flex items-center justify-center ${index % 2 === 1 ? 'md:col-start-2' : ''}`}>
                      <div className="w-full max-w-md">
                        <div className="bg-white rounded-lg shadow-md overflow-hidden transform group-hover:scale-105 transition-transform duration-300">
                          <div className="flex items-center justify-between p-3 bg-gray-50">
                            <div className="flex space-x-2">
                              <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                            </div>
                          </div>
                          <div className="h-48 overflow-hidden">
                            <img 
                              src={
                                index === 0 ? "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86" :
                                index === 1 ? "https://images.unsplash.com/photo-1460925895917-afdab827c52f" :
                                "https://images.unsplash.com/photo-1658297063569-162817482fb6"
                              }
                              alt={`${project.title} Preview`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      <Badge className="w-fit mb-4 bg-blue-100 text-blue-700">{project.category}</Badge>
                      <h3 className="text-2xl font-medium mb-4">{project.title}</h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-4">
                        {project.demo && (
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            Live Demo
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <Github className="mr-2 h-4 w-4" />
                          Code
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Other Projects */}
            <div>
              <h3 className="text-2xl font-light mb-8 text-center">Other Projects</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockData.projects.other.map((project, index) => (
                  <Card key={index} className="p-6 border-0 shadow-sm hover:shadow-md transition-all duration-300 group">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-blue-100 transition-colors">
                        <Code className="h-4 w-4 text-gray-600 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <h4 className="font-medium">{project.title}</h4>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" className="p-2">
                        <Github className="h-4 w-4" />
                      </Button>
                      {project.demo && (
                        <Button size="sm" variant="ghost" className="p-2">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-br from-blue-100 via-teal-50 to-blue-50" data-section="contact">
        <div className="max-w-4xl mx-auto">
          <div className={`transition-all duration-1000 delay-600 ${isVisible.contact ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="text-center mb-16">
              <h2 className="text-5xl font-light tracking-tight mb-6">Let's Work Together</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                I'm always interested in new opportunities and meaningful projects. Let's discuss how we can create something amazing together.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h3 className="text-2xl font-medium mb-6">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="border-gray-200"
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="border-gray-200"
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Tell me about your project or opportunity..."
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      className="border-gray-200 resize-none"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-medium mb-6">Get In Touch</h3>
                  <div className="space-y-4">
                    <a href={`mailto:${mockData.contact.email}`} className="flex items-center gap-4 text-gray-600 hover:text-black transition-colors group">
                      <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-blue-100 transition-colors">
                        <Mail className="h-4 w-4 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <span>{mockData.contact.email}</span>
                    </a>
                    <a href={`tel:${mockData.contact.phone}`} className="flex items-center gap-4 text-gray-600 hover:text-black transition-colors group">
                      <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-blue-100 transition-colors">
                        <Phone className="h-4 w-4 group-hover:text-blue-600 transition-colors" />
                      </div>
                      <span>{mockData.contact.phone}</span>
                    </a>
                    <div className="flex items-center gap-4 text-gray-600">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <span>{mockData.contact.location}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-4">Follow Me</h4>
                  <div className="flex gap-4">
                    <a href={mockData.contact.social.linkedin} className="p-3 bg-gray-100 rounded-lg hover:bg-blue-100 transition-colors group">
                      <Linkedin className="h-5 w-5 text-gray-600 group-hover:text-blue-600 transition-colors" />
                    </a>
                    <a href={mockData.contact.social.github} className="p-3 bg-gray-100 rounded-lg hover:bg-blue-100 transition-colors group">
                      <Github className="h-5 w-5 text-gray-600 group-hover:text-blue-600 transition-colors" />
                    </a>
                  </div>
                </div>

                <div className="p-6 bg-blue-50 rounded-lg">
                  <h4 className="font-medium mb-2 text-blue-900">Quick Response</h4>
                  <p className="text-blue-700 text-sm">
                    I typically respond to emails within 24 hours. For urgent matters, feel free to call directly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 border-t border-blue-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-300 text-sm mb-4 md:mb-0">
              © 2025 Susmitha Sulige. Built with React & Tailwind CSS.
            </div>
            <div className="flex gap-6">
              <a href={mockData.contact.social.linkedin} className="text-gray-400 hover:text-blue-300 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href={mockData.contact.social.github} className="text-gray-400 hover:text-blue-300 transition-colors">
                <Github className="h-4 w-4" />
              </a>
              <a href={`mailto:${mockData.contact.email}`} className="text-gray-400 hover:text-blue-300 transition-colors">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
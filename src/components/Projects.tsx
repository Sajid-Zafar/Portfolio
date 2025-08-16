import { ExternalLink, Github, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with payment integration, inventory management, and admin dashboard. Built with React, Node.js, and PostgreSQL.',
      image: '🛒',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
      liveUrl: '#',
      githubUrl: '#',
      date: 'Jan 2024',
      featured: true
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with real-time data visualization and automated reporting features.',
      image: '📊',
      technologies: ['Vue.js', 'Express', 'MongoDB', 'Chart.js', 'Socket.io'],
      liveUrl: '#',
      githubUrl: '#',
      date: 'Nov 2023',
      featured: true
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with team features, real-time updates, and project tracking capabilities.',
      image: '✅',
      technologies: ['React Native', 'Firebase', 'Redux', 'TypeScript'],
      liveUrl: '#',
      githubUrl: '#',
      date: 'Sep 2023',
      featured: false
    },
    {
      title: 'Weather Forecast API',
      description: 'RESTful API service providing accurate weather forecasts with caching, rate limiting, and comprehensive documentation.',
      image: '🌤️',
      technologies: ['Python', 'FastAPI', 'Redis', 'Docker', 'AWS'],
      liveUrl: '#',
      githubUrl: '#',
      date: 'Jul 2023',
      featured: false
    },
    {
      title: 'Portfolio Website',
      description: 'Responsive portfolio website with modern design, smooth animations, and optimized performance.',
      image: '💼',
      technologies: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Vercel'],
      liveUrl: '#',
      githubUrl: '#',
      date: 'May 2023',
      featured: false
    },
    {
      title: 'Chat Application',
      description: 'Real-time chat application with file sharing, emoji support, and group messaging capabilities.',
      image: '💬',
      technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB', 'AWS S3'],
      liveUrl: '#',
      githubUrl: '#',
      date: 'Mar 2023',
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and the technologies I'm passionate about
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <Card 
              key={index} 
              className="overflow-hidden card-gradient shadow-soft hover:shadow-strong transition-smooth group"
            >
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-6xl">
                {project.image}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar size={16} />
                    <span className="text-sm">{project.date}</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="secondary"
                      className="bg-background hover:bg-primary hover:text-primary-foreground transition-smooth"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    variant="default"
                    className="hero-gradient text-white shadow-glow hover:shadow-strong transition-smooth flex-1"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    Live Demo
                  </Button>
                  <Button 
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-white transition-smooth"
                  >
                    <Github size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12">Other Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card 
                key={index} 
                className="p-6 card-gradient shadow-soft hover:shadow-medium transition-smooth group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-3xl">{project.image}</div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar size={14} />
                    <span className="text-sm">{project.date}</span>
                  </div>
                </div>
                
                <h4 className="text-xl font-semibold mb-3">{project.title}</h4>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="secondary"
                      className="text-xs bg-background hover:bg-primary hover:text-primary-foreground transition-smooth"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="secondary" className="text-xs bg-background">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 text-xs">
                    <ExternalLink size={14} className="mr-1" />
                    Demo
                  </Button>
                  <Button size="sm" variant="outline" className="aspect-square p-0">
                    <Github size={14} />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

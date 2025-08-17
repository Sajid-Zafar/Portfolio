import { ExternalLink, Github, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Projects = () => {
  const projects = [
    {
      title: 'Bill Quotation App',
      description: 'A quotation management app that allows users to create quotations efficiently. Integrated with REST APIs, it enables real-time products handling and lets users generate downloadable PDF each quotation',
      image: '📄',
      technologies: ['React Native', 'NativeWind', 'Rest API', 'Expo'],
      liveUrl: '#',
      githubUrl: '#',
      date: 'Jan 2025',
      featured: true
    },
    {
      title: 'School Management App ',
      description: ' A mobile application for managing student data, attendance, classes, and reports, built to help school organize and streamline daily operations.',
      image: '🏫',
      technologies: ['React Native', 'Expo', 'NativeWind', 'Rest API', 'Firebase','Axios','Redux'],
      liveUrl: '#',
      githubUrl: '#',
      date: 'June 2025',
      featured: true
    },
    {
      title: 'Sales Dashboard App ',
      description: 'Visualizes sales data and trends in a clean, interactive interface, helping businesses track and analyze performance.',
      
      technologies: ['Android Studio', 'Rest API', 'XML', 'JAVA','Glide'],  
      featured: false
    },
    {
      title: 'Sabre Flight Search App',
      description: 'Provides real-time flight data using Sabre APIs, allowing users to search & compare flight price.',
          technologies: ['Android Studio', 'Rest API', 'XML', 'JAVA','Glide'],
      featured: false
    },
    {
      title: 'Quiz App',
      description: 'An Android quiz application with Room database support, enabling users to attempt quizzes, track scores, and store progress locally.',
      technologies: ['Android Studio', 'Room DB', 'SQL', 'JAVA'],
      featured: false
    },
    {
      title: 'Prayer App',
      description: 'Displays prayer times and reminders with a clean and user-friendly interface.',    
      technologies: ['React Native', 'Rest API', 'Expo'],
      featured: false
    },
    {
      title: 'Chatbot',
      description: 'Conversational AI chatbot built using Llama API and LangChain for context-aware responses.',    
      technologies: ['React Native', 'Llama API', 'Langchain','Fast API'],
      featured: false
    },
    {
      title: 'Banking App',
      description: 'A secure banking simulation app with account management and SQL-based data handling.',    
      technologies: ['Android Studio', 'SQL', 'JAVA'],
      featured: false
    },
    , {
      title: 'Final Year Project Coding Assistant',
      description: 'Web & Mobile App that iteratively generates and improves code using LangChain, automating problem-solving and learning.',    
      technologies: ['Python', 'Streamlit', 'Langchain','Fast API'],
      featured: false
    },
     {
      title: 'Hotel Booking EDA',
      description: 'Performed exploratory data analysis on hotel booking datasets using Python and Pandas.',    
      technologies: ['Python', 'Pandas', 'Numpy','Matplotlib'],
      featured: false
    },
     {
      title: 'Netflix Dashboard',
      description: 'Interactive dashboard visualizing Netflix content trends, genres, and categories.',    
      technologies: ['Tableau'],
      featured: false
    },
     {
      title: 'House Sales Dashboard',
      description: 'Interactive dashboard of housing sales data to highlight pricing trends and market patterns..',    
      technologies: ['Tableau'],
      featured: false
    },
     {
      title: 'Sales Dashboard',
      description: 'Designed an interactive Excel dashboard for tracking and analyzing sales performance.',    
      technologies: ['Excel','Pivot Tables', 'Charts'],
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
            A showcase of my recent work and technologies I've been exploring.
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
                
                
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

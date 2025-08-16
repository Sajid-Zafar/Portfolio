import { Code, Database, Globe, Smartphone, Server, Palette } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code size={24} />,
      title: 'Mobile App Development',
      skills: ['React Native', 'Android Studio', 'Expo'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Server size={24} />,
      title: 'Data & Databases',
      skills: ['SQL', 'Firebase', 'Pandas', 'NumPy', 'Matplotlib', 'Excel'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Database size={24} />,
      title: 'Programming Languages',
      skills: ['Python', 'Java', 'JavaScript', 'HTML/CSS', 'XML','Tailwind CSS'],
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: <Smartphone size={24} />,
      title: 'Web & APIs',
      skills: ['REST APIs', 'Glide', 'Fetch', 'Axios', 'JSON'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: <Palette size={24} />,
      title: 'Tools & Visualization',
      skills: ['VS Code', 'PyCharm', 'Jupyter Notebook', 'MS Office', 'Tableau', 'Power BI'],
      color: 'from-orange-500 to-amber-500'
    },
  
  
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit with hands-on experience in mobile app development and data analysis, combined with continuous learning of modern technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className="p-6 card-gradient shadow-soft hover:shadow-medium transition-smooth group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex}
                    variant="secondary"
                    className="bg-background hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12">Experience Timeline</h3>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  year: 'July 2024 - Feb 2025',
                  title: 'App Developer',
                  company: 'Ultimabyte Software House',
                  description: 'Leading development of scalable android applications using React Native and Android Studio'
                },
                {
                  year: 'May 2025 - Present',
                  title: 'Software Developer' ,
                  company: 'Self-Employed',
                  description: 'Developing innovative mobile applications focusing on user experience and performance optimization.'
                },
                
              ].map((job, index) => (
                <Card key={index} className="p-6 card-gradient shadow-soft hover:shadow-medium transition-smooth">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="md:w-48 flex-shrink-0">
                      <span className="text-primary font-semibold">{job.year}</span>
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-xl font-semibold mb-1">{job.title}</h4>
                      <p className="text-accent font-medium mb-2">{job.company}</p>
                      <p className="text-muted-foreground">{job.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
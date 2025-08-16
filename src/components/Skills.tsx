import { Code, Database, Globe, Smartphone, Server, Palette } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code size={24} />,
      title: 'Frontend Development',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vue.js', 'Angular'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Server size={24} />,
      title: 'Backend Development',
      skills: ['Node.js', 'Express', 'Python', 'Django', 'PHP', 'Laravel'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Database size={24} />,
      title: 'Database & Cloud',
      skills: ['PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Firebase', 'Supabase'],
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: <Smartphone size={24} />,
      title: 'Mobile Development',
      skills: ['React Native', 'Flutter', 'iOS', 'Android', 'Expo', 'Ionic'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: <Palette size={24} />,
      title: 'Design & Tools',
      skills: ['Figma', 'Adobe XD', 'Photoshop', 'Git', 'Webpack', 'Vite'],
      color: 'from-orange-500 to-amber-500'
    },
    {
      icon: <Globe size={24} />,
      title: 'Web Technologies',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'GraphQL', 'WebSockets'],
      color: 'from-indigo-500 to-blue-500'
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit built through years of hands-on experience and continuous learning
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
                  year: '2024 - Present',
                  title: 'Senior Full-Stack Developer',
                  company: 'Tech Innovation Inc.',
                  description: 'Leading development of scalable web applications using React and Node.js'
                },
                {
                  year: '2022 - 2024',
                  title: 'Full-Stack Developer',
                  company: 'Digital Solutions Co.',
                  description: 'Built and maintained multiple client projects with focus on performance optimization'
                },
                {
                  year: '2020 - 2022',
                  title: 'Frontend Developer',
                  company: 'StartUp Studios',
                  description: 'Developed responsive user interfaces and improved user experience metrics by 40%'
                }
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
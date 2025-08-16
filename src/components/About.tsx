import { Download, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
             Creating innovative mobile applications and turning ideas into digital experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
             Experienced Software Developer & Data Analyst with expertise in Java and React Native, developing 
user-friendly mobile applications. Proficient in Python and data analytics tools, with a strong ability to translate 
complex data into actionable insights, highly motivated to push my skills to be challenged more.
            </p>
            
            <p className="text-lg leading-relaxed">
              I specialize in React Native & Android Studio with a strong 
              focus on user experience and performance optimization.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <Card className="p-4 card-gradient shadow-soft">
                <div className="flex items-center gap-3">
                  <MapPin className="text-primary" size={20} />
                  <span>Sargodha, Pakistan</span>
                </div>
              </Card>
              
              <Card className="p-4 card-gradient shadow-soft">
                <div className="flex items-center gap-3">
                  <Calendar className="text-primary" size={20} />
                  <span>1.5+ Years Experience</span>
                </div>
              </Card>
            </div>

            {/* <Button className="hero-gradient text-white shadow-glow hover:shadow-strong transition-smooth">
              <Download size={20} className="mr-2" />
              Download Resume
            </Button> */}
          </div>

          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-strong">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-8xl">👨‍💻</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 hero-gradient rounded-full opacity-20 blur-xl"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-accent/30 rounded-full opacity-50 blur-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
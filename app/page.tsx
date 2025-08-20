"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Mail,
  Instagram,
  DribbbleIcon as Behance,
  Dribbble,
  Star,
  Users,
  Award,
  Palette,
} from "lucide-react"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const projects = [
    {
      title: "Digital Portrait Series",
      category: "Digital Art",
      image: "https://images.pexels.com/photos/4850291/pexels-photo-4850291.jpeg?cs=srgb&dl=pexels-anntarazevich-4850291.jpg&fm=jpg",
      description: "Vibrant character illustrations with unique color palettes",
    },
    {
      title: "Brand Identity Design",
      category: "Branding",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuRGozoSuqyYV6jjlJ-Cae29ICMHaWPcf8zQ&s",
      description: "Complete visual identity for creative agencies",
    },
    {
      title: "Fantasy Illustrations",
      category: "Illustration",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScjqWyHT_rraq699Vpd9ZsHcajqirR9Zt99A&s",
      description: "Mystical characters and environments",
    },
    {
      title: "UI/UX Concepts",
      category: "Design",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRelZVclmaCktk_mvsMel9Nzm6s3FZMbRLn7A&s",
      description: "Modern interface designs for mobile applications",
    },
  ]

  const skills = [
    "Digital Painting",
    "Character Design",
    "Brand Identity",
    "UI/UX Design",
    "Illustration",
    "Color Theory",
    "Adobe Creative Suite",
    "Procreate",
  ]

  const stats = [
    { icon: Star, value: "50+", label: "Projects Completed" },
    { icon: Users, value: "30+", label: "Happy Clients" },
    { icon: Award, value: "5+", label: "Years Experience" },
    { icon: Palette, value: "100+", label: "Artworks Created" },
  ]

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Research",
      description:
        "Understanding your vision, target audience, and project requirements through detailed consultation.",
    },
    {
      step: "02",
      title: "Concept Development",
      description: "Creating initial sketches and concepts that align with your brand and creative direction.",
    },
    {
      step: "03",
      title: "Design & Refinement",
      description: "Bringing concepts to life with detailed artwork and iterative refinements based on feedback.",
    },
    {
      step: "04",
      title: "Final Delivery",
      description: "Delivering high-quality final assets in all required formats with complete documentation.",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold">Logo</div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="hover:text-gray-300 transition-colors">
                Home
              </a>
              <a href="#about" className="hover:text-gray-300 transition-colors">
                About
              </a>
              <a href="#projects" className="hover:text-gray-300 transition-colors">
                Projects
              </a>
              <a href="#services" className="hover:text-gray-300 transition-colors">
                Services
              </a>
              <a href="#contact" className="hover:text-gray-300 transition-colors">
                Contact
              </a>
            </div>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-black bg-transparent"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <div
              className={`space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <div className="space-y-2">
                <p className="text-gray-400 text-lg">✨ Digital Artist & Designer</p>
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  Sami{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
                    Ullah
                  </span>
                </h1>
                <p className="text-xl text-gray-300 max-w-lg">
                  I'm a versatile designer specializing in digital art, brand identity, and creative solutions that
                  bring your vision to life.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-white text-black hover:bg-gray-200">
                  See All Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                >
                  Contact Now
                </Button>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <Instagram className="h-6 w-6 hover:text-gray-300 cursor-pointer transition-colors" />
                <Behance className="h-6 w-6 hover:text-gray-300 cursor-pointer transition-colors" />
                <Dribbble className="h-6 w-6 hover:text-gray-300 cursor-pointer transition-colors" />
                <Mail className="h-6 w-6 hover:text-gray-300 cursor-pointer transition-colors" />
              </div>
            </div>

            <div
              className={`relative transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
            >
              <div className="relative">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3LOt8XeW4whKIkXKc6k3i9794c8y8xtBPvg&s"
                  alt="Sami Ullah - Digital Artist"
                  className="w-full max-w-md mx-auto rounded-full border-4 border-gray-800 shadow-2xl"
                />
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full p-3 animate-pulse">
                  <Palette className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center space-y-2 group hover:scale-105 transition-transform duration-300"
              >
                <stat.icon className="h-8 w-8 mx-auto text-blue-400 group-hover:text-purple-400 transition-colors" />
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Featured Projects</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A showcase of my latest work in digital art, branding, and creative design solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-gray-900 border-gray-800 overflow-hidden group hover:scale-105 transition-all duration-300 hover:border-blue-500"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <Badge variant="secondary" className="mb-3">
                    {project.category}
                  </Badge>
                  <h3 className="text-xl font-semibold mb-2 text-white">{project.title}</h3>
                  <p className="text-gray-400">{project.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Sami Ullah, <span className="text-blue-400">Your Designer</span>
              </h2>
              <p className="text-gray-300 text-lg mb-6">
                With creative excellence at my core and my previous experience.
              </p>
              <p className="text-gray-400 mb-8">
                I'm Sami Ullah, a dedicated Web Designer & Developer based in the vibrant city of Berlin, Germany. I
                specialize in creative design with seamless technical execution to craft exceptional digital
                experiences.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Digital Art</span>
                  <span className="text-blue-400">95%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-400 to-purple-600 h-2 rounded-full w-[95%] animate-pulse"></div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-300">UI Design</span>
                  <span className="text-blue-400">90%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-400 to-purple-600 h-2 rounded-full w-[90%] animate-pulse"></div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Branding</span>
                  <span className="text-blue-400">85%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-400 to-purple-600 h-2 rounded-full w-[85%] animate-pulse"></div>
                </div>
              </div>

              <Button className="bg-white text-black hover:bg-gray-200">Connect with me</Button>
            </div>

            <div className="space-y-6">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7fA5cpggwFNIEGGRwYjPaL6xQ9Y_Asd15sZAOvBpaAnkTYlCRmxHpndBexC1oezhLUsc&usqp=CAU"
                alt="Designer workspace"
                className="w-full rounded-lg shadow-2xl"
              />

              <div className="grid grid-cols-2 gap-4">
                {skills.slice(0, 4).map((skill, index) => (
                  <Badge key={index} variant="outline" className="border-gray-600 text-gray-300 justify-center py-2">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Process Is Everything</h2>
            <p className="text-gray-400 text-lg">Simple, streamlined process is what gets you results.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg group-hover:shadow-blue-500/25 transition-shadow">
                  <span className="text-xl font-bold text-white">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-white">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Design Services</h2>
          <p className="text-gray-400 text-lg mb-16">
            Explore a world of design services tailored to elevate your brand.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-gray-900 border-gray-800 p-8 hover:border-blue-500 transition-colors group">
              <Palette className="h-12 w-12 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-4 text-white">Digital Art</h3>
              <p className="text-gray-400">
                Custom digital illustrations and character designs that bring your ideas to life.
              </p>
            </Card>

            <Card className="bg-gray-900 border-gray-800 p-8 hover:border-blue-500 transition-colors group">
              <Award className="h-12 w-12 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-4 text-white">Brand Identity</h3>
              <p className="text-gray-400">
                Complete visual identity solutions including logos, color schemes, and brand guidelines.
              </p>
            </Card>

            <Card className="bg-gray-900 border-gray-800 p-8 hover:border-blue-500 transition-colors group">
              <Users className="h-12 w-12 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-4 text-white">UI/UX Design</h3>
              <p className="text-gray-400">User-centered design solutions for web and mobile applications.</p>
            </Card>
          </div>

          <Button size="lg" className="bg-white text-black hover:bg-gray-200">
            Contact Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-xl font-bold mb-4 md:mb-0">Logo</div>
            <div className="flex items-center space-x-6">
              <Instagram className="h-5 w-5 hover:text-gray-300 cursor-pointer transition-colors" />
              <Behance className="h-5 w-5 hover:text-gray-300 cursor-pointer transition-colors" />
              <Dribbble className="h-5 w-5 hover:text-gray-300 cursor-pointer transition-colors" />
              <Mail className="h-5 w-5 hover:text-gray-300 cursor-pointer transition-colors" />
            </div>
          </div>
          <div className="text-center text-gray-400 text-sm mt-8">© 2024 Sami Ullah. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Section } from "@/components/section";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
// import { AISummaryGenerator } from "@/components/ai-summary-generator";
import {
  profileData,
  skillsData,
  projectsData,
  educationData,
  contactData,
} from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const [summary, setSummary] = useState(profileData.summary);
  const profilePic = PlaceHolderImages.find(
    (p) => p.id === profileData.profilePictureId
  );

  // Extract common icons safely
  const GitHubIcon = contactData.socials.find((s) => s.name === "GitHub")?.icon;
  const EmailIcon = contactData.socials.find((s) => s.name === "Email")?.icon;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Profile Summary Section */}
        <section id="home" className="py-20 md:py-32 bg-secondary/50">
          <div className="container grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
            <div className="flex justify-center md:justify-start">
              {profilePic && (
                <Image
                  src={profilePic.imageUrl}
                  alt={profileData.name}
                  width={250}
                  height={250}
                  data-ai-hint={profilePic.imageHint}
                  className="rounded-full border-4 border-background shadow-lg object-cover aspect-square"
                  priority
                />
              )}
            </div>
            <div className="md:col-span-2 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline">
                {profileData.name}
              </h1>
              <p className="mt-2 text-lg md:text-xl text-primary font-semibold">
                {profileData.title}
              </p>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto md:mx-0">
                {summary}
              </p>
              {/* <div className="mt-6 flex justify-center md:justify-start">
                <AISummaryGenerator onSummaryGenerated={setSummary} />
              </div> */}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <Section id="skills" title="My Skillset">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillsData.map((category) => (
              <Card
                key={category.category}
                className="flex flex-col hover:shadow-xl transition-shadow duration-300"
              >
                <CardHeader className="flex flex-row items-center gap-4 pb-4">
                  <category.icon className="h-8 w-8 text-accent" />
                  <CardTitle className="font-headline text-2xl">
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow space-y-6">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-end mb-1">
                        <h4 className="font-semibold">{skill.name}</h4>
                        {/* <span className="text-sm text-muted-foreground">
                          {skill.level}%
                        </span> */}
                      </div>
                      <Progress
                        // value={skill.level}
                        value={100}
                        className="h-2 [&>div]:bg-accent"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* Projects Section */}
        <Section id="projects" title="Project Highlights" className="bg-secondary/50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project) => {
              const projectImage = PlaceHolderImages.find((p) => p.id === project.id);
              return (
                <Card
                  key={project.title}
                  className="flex flex-col overflow-hidden group hover:shadow-xl transition-shadow duration-300"
                >
                  {projectImage && (
                    <div className="overflow-hidden">
                      <Image
                        src={projectImage.imageUrl}
                        alt={project.title}
                        width={600}
                        height={400}
                        data-ai-hint={projectImage.imageHint}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-auto flex justify-end gap-2">
                    {project.github && GitHubIcon && (
                      <Button asChild variant="ghost">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <GitHubIcon className="mr-2 h-4 w-4" /> GitHub
                        </a>
                      </Button>
                    )}
                    {project.link && (
                      <Button asChild>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                        </a>
                      </Button>
                    )}
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </Section>

        {/* Education Section */}
        <Section id="education" title="Education">
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
            {educationData.map((edu, index) => (
              <div
                key={edu.institution}
                className={`relative mb-8 flex items-center w-full ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`relative w-1/2 ${
                    index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                  }`}
                >
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 bg-background p-1 rounded-full border-2 border-accent ${
                      index % 2 === 0 ? "right-[-22px]" : "left-[-22px]"
                    }`}
                  >
                    <div className="h-3 w-3 rounded-full bg-accent"></div>
                  </div>
                  <p className="font-bold font-headline text-xl">
                    {edu.institution}
                  </p>
                  <p className="text-muted-foreground">{edu.degree}</p>
                  <p className="text-sm text-muted-foreground">{edu.years}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact Section */}
        <Section id="contact" title="Get in Touch" className="bg-secondary/50">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-lg text-muted-foreground mb-8">
              I'm always open to discussing new projects, creative ideas, or opportunities
              to be part of an amazing team. Feel free to reach out.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg">
                <a href={`mailto:${contactData.email}`}>
                  {EmailIcon && <EmailIcon className="mr-2 h-5 w-5" />} Email Me
                </a>
              </Button>
              <div className="flex gap-4">
                {contactData.socials
                  .filter((s) => s.name !== "Email")
                  .map((social) => {
                    const Icon = social.icon;
                    return (
                      <Button
                        asChild
                        key={social.name}
                        variant="outline"
                        size="icon"
                        className="w-12 h-12 rounded-full"
                      >
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.name}
                        >
                          <Icon className="h-6 w-6" />
                        </a>
                      </Button>
                    );
                  })}
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

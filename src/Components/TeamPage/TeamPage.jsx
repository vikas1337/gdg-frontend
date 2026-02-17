import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import UserProfileCard from "../UserProfileCard/UserProfileCard";
import TemplatePage from "../TemplatePage/TemplatePage";
import styles from './TeamPage.module.css';

function TeamPage() {
  const [teamsData, setTeamsData] = useState(null);
  const [error, setError] = useState(null);
  const [activeTeam, setActiveTeam] = useState(null);
  const containerRef = useRef(null);

  const teamTextColors = [
    "text-[#DB4437]",
    "text-[#4285F4]",
    "text-[#0F9D58]",
    "text-[#F4B400]",
    "text-[#DB4437]",
    "text-[#4285F4]",
    "text-[#0F9D58]",
  ];

  const teamColors = [
    "bg-[#DB4437]",
    "bg-[#4285F4]",
    "bg-[#0F9D58]",
    "bg-[#F4B400]",
    "bg-[#DB4437]",
    "bg-[#4285F4]",
    "bg-[#0F9D58]",
  ];

  useEffect(() => {
    const fetchTeamsData = async () => {
      try {
        const response = await import('../../api/all_teams.json');
        // Only keep the Core Team (president + leads) for this page
        setTeamsData({ "Core Team": response.teams["Core Team"] });
      } catch (err) {
        setError(err);
        console.error("Error fetching team data:", err);
      }
    };
    fetchTeamsData();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!teamsData) return;

      const teamElements = Object.keys(teamsData)
        .map(team => document.getElementById(team))
        .filter(Boolean);

      teamElements.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.3 && rect.bottom >= window.innerHeight * 0.7) {
          setActiveTeam(section.id);
        }
      });
    };

    const container = containerRef.current;
    container?.addEventListener("scroll", handleScroll);
    return () => container?.removeEventListener("scroll", handleScroll);
  }, [teamsData]);

  const scrollToTeam = (teamName) => {
    const section = document.getElementById(teamName);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <TemplatePage>
      <div
        ref={containerRef}
        className={`w-full h-screen flex flex-wrap px-2 overflow-y-auto snap-y snap-mandatory ${styles.containerScrollbar}`}
      >
        {teamsData && Object.entries(teamsData).map(([teamName, members]) => {
          const president = members.find((m) => m.title.toLowerCase().includes("president"));
          const techLead = members.find((m) => m.title.toLowerCase().includes("tech"));
          const others = members.filter((m) => m !== president && m !== techLead);

          return (
            <section
              key={teamName}
              id={teamName}
              className="snap-start min-h-screen w-full bg-black px-4 pt-16"
            >
              <div className="w-full flex flex-col items-center text-white gap-10">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="mt-4 text-3xl md:text-4xl font-bold text-center"
                >
                  Core Team Leads
                </motion.h1>

                {/* Top: President */}
                {president && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex justify-center"
                  >
                    <UserProfileCard
                      name={president.name}
                      surname={president.surname}
                      title={president.title}
                      image={president.profileImage}
                      github={president.links.github}
                      linkedin={president.links.linkedin}
                      website={president.links.portfolio}
                    />
                  </motion.div>
                )}

                {/* Second row: Tech lead slightly higher, others around – pyramid feel */}
                <div className="flex flex-wrap justify-center gap-6 max-w-5xl">
                  {techLead && (
                    <motion.div
                      key={`${teamName}-tech`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="mt-0"
                    >
                      <UserProfileCard
                        name={techLead.name}
                        surname={techLead.surname}
                        title={techLead.title}
                        image={techLead.profileImage}
                        github={techLead.links.github}
                        linkedin={techLead.links.linkedin}
                        website={techLead.links.portfolio}
                      />
                    </motion.div>
                  )}

                  {others.map((member, idx) => (
                    <motion.div
                      key={`${teamName}-other-${idx}`}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.05 * (idx + 1) }}
                      className="mt-6"
                    >
                      <UserProfileCard
                        name={member.name}
                        surname={member.surname}
                        title={member.title}
                        image={member.profileImage}
                        github={member.links.github}
                        linkedin={member.links.linkedin}
                        website={member.links.portfolio}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </TemplatePage>
  );
}

export default TeamPage;

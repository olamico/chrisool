import React, { useEffect } from "react";

const Profile = () => {
  // Ensures the page starts at the top when navigating from another page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const team = [
    {
      name: "Kayode Christian",
      img: "christian.PNG",
      role: "Senior Architect & Tech Lead",
      bio: "Seasoned Tech Consultant. With an extensive portfolio of successful projects and a reputation for deep technical insight, Kayode is a respected voice in the software engineering space both at home and abroad.",
    },
    {
      name: "Olaleye Oluwasola",
      img: "olaleye.jpg",
      role: "Lead Full-Stack Developer",
      bio: "For years, Olaleye Oluwasola has been at the forefront of full-stack innovation. His journey as a developer is marked by a vast library of completed projects that showcase his mastery of the craft globally.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Simplified Elegant Header */}
        <header className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-[0.4em] text-blue-500 uppercase mb-4">
            Technical Leadership
          </h2>
          <div className="h-px w-20 bg-slate-700 mx-auto"></div>
          <p className="mt-8 text-slate-400 text-lg">
            Meet the visionaries driving innovation at Chrisool Tech.
          </p>
        </header>

        <div className="space-y-16">
          {team.map((member, index) => (
            <div
              key={index}
              className="group flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-14"
            >
              {/* Profile Image - Prioritizing the head with object-top */}
              <div className="shrink-0 relative">
                <div className="absolute -inset-2 bg-gradient-to-b from-blue-500/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <img
                  src={member.img}
                  alt={member.name}
                  className="relative w-48 h-48 md:w-56 md:h-64 object-cover object-top rounded-2xl border border-slate-800 transition-all duration-500 group-hover:border-slate-600 shadow-2xl bg-slate-900"
                />
              </div>

              {/* Content Section */}
              <div className="flex-1 text-center md:text-left pt-2">
                <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">
                  {member.name}
                </h3>
                <p className="text-emerald-400 font-mono text-sm mb-6 tracking-wide">
                  {member.role}
                </p>

                {/* Decorative Quote Mark */}
                <div className="text-5xl text-blue-500/20 font-serif leading-none mb-[-20px] select-none">
                  “
                </div>

                <p className="text-slate-300 text-lg leading-relaxed font-light italic pl-4 border-l border-slate-800 group-hover:border-blue-500 transition-colors duration-500">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;

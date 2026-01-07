import React from "react";
import { ArrowUpRight } from "lucide-react";

const Services = () => {
  const courses = [
    {
      title: "Front-end Web Development",
      stack: "HTML • CSS • JavaScript • React",
      description:
        "Master the art of building fast, interactive, and responsive websites. From basic structure to complex state management, we turn you into a production-ready developer.",
      // Reliable Code/Development Image
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1000",
      accent: "from-blue-600/30",
    },
    {
      title: "Data Analytics",
      stack: "Python • Pandas • SQL • Viz",
      description:
        "Unlock the power of data. Learn how to scrape, clean, and analyze complex datasets to reveal trends and make informed business decisions using industry-leading tools.",
      // Reliable Data/Dashboard Image
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
      accent: "from-orange-600/30",
    },
    {
      title: "UI/UX Design",
      stack: "Figma • Prototyping • User Research",
      description:
        "Design with purpose. Learn the psychological principles behind great interfaces and master Figma to create high-fidelity prototypes that users love.",
      // FIXED: New highly reliable Design/Figma Image
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1000",
      accent: "from-emerald-600/30",
    },
  ];

  return (
    <section id="services" className="bg-[#020617] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <span className="text-blue-500 font-mono text-xs uppercase tracking-[0.5em] mb-4 block">
            Our Curriculum
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            Popular{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Courses
            </span>
          </h2>
        </div>

        <div className="flex flex-col gap-16 md:gap-24">
          {courses.map((course, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-12 items-center group`}
            >
              {/* Image Frame */}
              <div className="w-full lg:w-3/5 relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900 shadow-2xl">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${course.accent} to-transparent z-10 opacity-40`}
                ></div>
                <img
                  src={course.image}
                  alt={course.title}
                  loading="lazy"
                  className="w-full h-[300px] md:h-[450px] object-cover transition-transform duration-1000 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback if image fails again
                    e.target.src =
                      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop";
                  }}
                />
              </div>

              {/* Text Side */}
              <div className="w-full lg:w-2/5 px-2">
                <p className="text-blue-500 font-mono text-sm mb-4 font-bold tracking-widest uppercase">
                  {course.stack}
                </p>
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                  {course.title}
                </h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-8 font-light italic">
                  "{course.description}"
                </p>

                <div className="flex items-center gap-6">
                  <a
                    href="#enroll"
                    className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-500 transition-all duration-300"
                  >
                    Enroll Now
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-white font-semibold hover:text-blue-400 transition-colors"
                  >
                    Curriculum <ArrowUpRight size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

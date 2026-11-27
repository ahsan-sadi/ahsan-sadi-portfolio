import {
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineCalendar,
  HiOutlineLocationMarker,
  HiOutlineBadgeCheck,
} from "react-icons/hi";
import { FaGraduationCap, FaCertificate } from "react-icons/fa";
import Reveal from "./Reveal";

const educationHistory = [
  {
    degree: "Diploma in Computer Science & Engineering",
    institution: "Creative IT Institute",
    location: "Dhaka, Bangladesh",
    period: "2022 – 2024",
    grade: "Completed",
    description:
      "Gained comprehensive theoretical and practical knowledge in computational thinking, software engineering, and web technologies.",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java/C++)",
      "Database Management Systems (DBMS)",
      "Web Technologies & Engineering",
      "Operating Systems & Computer Networks",
      "Software Design Patterns",
    ],
  },
  {
    degree: "Higher Secondary Certificate (HSC) – Science",
    institution: "Moulvibazar Govt. College",
    location: "Sylhet, Bangladesh",
    period: "2018 – 2020",
    grade: "GPA: 4.50 / 5.00",
    description:
      "Completed higher secondary education with a major in Science, developing strong analytical thinking and mathematical problem-solving skills.",
    coursework: [
      "Physics",
      "Chemistry",
      "Higher Mathematics",
      "Information & Communication Tech (ICT)",
    ],
  },
  {
    degree: "Secondary School Certificate (SSC) – Science",
    institution: "Naya Bazar K.C High School and College",
    location: "Sylhet, Bangladesh",
    period: "2014",
    grade: "GPA: 5.00 / 5.00 (A+)",
    description:
      "Graduated secondary school with distinction in Science, establishing foundational curiosity for science and computing.",
    coursework: ["General Science", "Advanced Mathematics", "Computer Studies"],
  },
];

const certifications = [
  {
    title: "Complete Web Development Bootcamp (MERN)",
    issuer: "Programming Hero",
    year: "2026",
    desc: "Built 10+ real-world applications covering React, Tailwind CSS, Node.js, Express, and MongoDB.",
  },
  {
    title: "Complete Web Development Bootcamp (MERN)",
    issuer: "Creative IT Institute",
    year: "2024",
    desc: "Built 10+ real-world applications covering React, Tailwind CSS, Node.js, Express, and MongoDB.",
  },
  {
    title: "Responsive Web Design Certification",
    issuer: "Creative IT Institute",
    year: "2021",
    desc: "Verified competency in semantic HTML5, modern CSS Grid/Flexbox, and accessible web standards.",
  },
  {
    title: "JavaScript Algorithms & Data Structures",
    issuer: "freeCodeCamp",
    year: "2020",
    desc: "Mastery of ES6+, functional programming, OOP in JS, and algorithmic problem-solving.",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
          <HiOutlineAcademicCap className="text-sm" />
          <span>Academic Background</span>
        </span>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-50">
          My <span className="text-gradient-brand">Education</span>
        </h2>

        <p className="text-base sm:text-lg text-zinc-400">
          My educational journey and professional credentials that built my
          foundational computer science and engineering mindset.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Formal Degrees Timeline (8 cols) */}
        <div className="lg:col-span-8">
          <Reveal className="mb-6">
            <h3 className="font-display text-xl font-bold text-zinc-50 flex items-center gap-2">
              <FaGraduationCap className="text-gold" />
              <span>Academic Qualifications</span>
            </h3>
          </Reveal>

          <div className="space-y-6">
            {educationHistory.map((edu, index) => (
              <Reveal
                key={edu.degree}
                delay={(index % 3) * 80}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-card p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_16px_50px_-20px_rgba(245,165,36,0.45)]"
              >
                {/* Decorative left accent border */}
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-brand"></div>

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-zinc-50">
                      {edu.degree}
                    </h4>
                    <p className="text-sm font-semibold text-gold mt-0.5">
                      {edu.institution}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-zinc-500 mt-1">
                      <span className="flex items-center gap-1">
                        <HiOutlineCalendar className="text-zinc-500" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <HiOutlineLocationMarker className="text-zinc-500" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-block rounded-full border border-gold/25 bg-gold/10 text-xs font-bold text-gold px-3 py-1 shrink-0">
                    {edu.grade}
                  </span>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  {edu.description}
                </p>

                {/* Coursework list */}
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2.5 flex items-center gap-1.5">
                    <HiOutlineBookOpen className="text-gold text-sm" />
                    Key Courses Studied
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/10"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right Column: Certifications & Continuous Learning (4 cols) */}
        <div className="lg:col-span-4">
          <Reveal className="mb-6">
            <h3 className="font-display text-xl font-bold text-zinc-50 flex items-center gap-2">
              <FaCertificate className="text-gold" />
              <span>Certifications &amp; Courses</span>
            </h3>
          </Reveal>

          <div className="space-y-4">
            {certifications.map((cert, index) => (
              <Reveal
                key={cert.title}
                delay={index * 80}
                className="rounded-2xl border border-white/10 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_16px_50px_-20px_rgba(245,165,36,0.45)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 text-gold flex items-center justify-center shrink-0 mt-0.5">
                    <HiOutlineBadgeCheck className="text-lg" />
                  </div>
                  <span className="text-xs font-bold text-gold bg-gold/10 border border-gold/25 px-2 py-0.5 rounded">
                    {cert.year}
                  </span>
                </div>

                <h4 className="font-bold text-zinc-50 text-sm mt-3">
                  {cert.title}
                </h4>
                <p className="text-xs font-semibold text-gold mt-0.5">
                  {cert.issuer}
                </p>
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  {cert.desc}
                </p>
              </Reveal>
            ))}

            {/* Quick Note Card */}
            <Reveal
              delay={240}
              className="rounded-2xl bg-gradient-brand p-5 text-ink shadow-lg shadow-gold/25"
            >
              <h4 className="font-display font-bold text-base mb-1">
                Continuous Learner
              </h4>
              <p className="text-xs text-ink/80 leading-relaxed mb-3">
                Always sharpening my problem-solving abilities and keeping
                updated with modern web standards and React 19 innovations.
              </p>
              <span className="inline-block bg-ink/15 text-ink text-xs font-bold px-3 py-1 rounded-full">
                Active Code Contributor
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

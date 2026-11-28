
import Link from "next/link";

export default function Projects() {
  const projects = [
    {
      title: "Student Directory",
      description: "A website that displays student information and profiles using Next.js.",
      tech: "Next.js, JavaScript, Tailwind CSS",
    },
    {
      title: "Task Tracker",
      description: "A simple application for adding, tracking, and completing tasks.",
      tech: "React JS, JavaScript, Tailwind CSS",
    },
    
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-20">

      <p className="text-[#B56BD0] font-semibold mb-3">
        MY WORK
      </p>

      <h1 className="text-4xl font-bold mb-4">
        My Projects
      </h1>

      <p className="text-[#66536F] dark:text-slate-300 mb-10">
        Here are some of the projects I have created
        and explored during my learning journey.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white dark:bg-[#211927] border border-[#E9B3FB] rounded-2xl p-7 hover:shadow-lg hover:border-[#B56BD0] transition"
          >

            <div className="w-12 h-12 bg-[#F3DDFB] dark:bg-[#30203A] text-[#B56BD0] rounded-xl flex items-center justify-center text-2xl mb-5">
              💻
            </div>

            <h2 className="text-2xl font-bold mb-3">
              {project.title}
            </h2>

            <p className="text-[#66536F] dark:text-slate-300 leading-7 mb-5">
              {project.description}
            </p>

            <p className="text-sm text-[#B56BD0] font-medium">
              {project.tech}
            </p>

          </div>
        ))}

      </div>

      <Link href="/education" className="inline-block mt-8 text-[#B56BD0] font-semibold hover:underline">
        Next: My Education →
      </Link>

    </section>
  );
}

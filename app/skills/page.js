
import Link from "next/link";

export default function Skills() {
  const skills = [
    { name: "HTML", level: "Learning" },
    { name: "CSS", level: "Learning" },
    { name: "JavaScript", level: "Learning" },
    { name: "React JS", level: "Learning" },
    { name: "Next.js", level: "Learning" },
    { name: "Java Programming", level: "Learning" },
    { name: "Tailwind CSS", level: "Learning" },
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-20">

      <p className="text-[#B56BD0] font-semibold mb-3">
        WHAT I CAN DO
      </p>

      <h1 className="text-4xl font-bold mb-4">
        My Skills
      </h1>

      <p className="text-[#66536F] dark:text-slate-300 mb-10">
        These are some of the technologies and programming
        languages I have studied and explored.
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">

        {skills.map((skill) => (
          <div
            key={skill.name}
            className="bg-white dark:bg-[#211927] border border-[#E9B3FB] rounded-xl p-6 hover:border-[#B56BD0] hover:-translate-y-1 transition"
          >

            <h2 className="text-xl font-bold mb-3">
              {skill.name}
            </h2>

            <span className="inline-block bg-[#F3DDFB] dark:bg-[#30203A] text-[#9B55B6] dark:text-[#E9B3FB] px-3 py-1 rounded-full text-sm">
              {skill.level}
            </span>

          </div>
        ))}

      </div>

      <Link href="/projects" className="inline-block mt-8 text-[#B56BD0] font-semibold hover:underline">
        Next: My Projects →
      </Link>

    </section>
  );
}

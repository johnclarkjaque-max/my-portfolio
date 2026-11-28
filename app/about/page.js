
import Link from "next/link";

export default function About() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">

      <p className="text-[#B56BD0] font-semibold mb-3">
        GET TO KNOW ME
      </p>

      <h1 className="text-4xl font-bold mb-8">
        About Me
      </h1>

      <div className="bg-white dark:bg-[#211927] rounded-2xl shadow-sm border border-[#E9B3FB] p-8">

        <h2 className="text-2xl font-bold mb-4">
          Who Am I?
        </h2>

        <p className="text-[#66536F] dark:text-slate-300 leading-8">
          Hello! I am an Information Technology student who
          enjoys exploring technology and discovering how
          applications and websites work.

          I am currently developing my knowledge in programming,
          web development, and software development.
          My goal is to improve my skills and become a
          successful IT professional.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mt-8">

          <div className="bg-[#F8ECFC] dark:bg-[#30203A] p-5 rounded-xl">
            <h3 className="font-bold text-[#B56BD0] mb-2">
              My Interest
            </h3>
            <p>Programming, Technology, and Web Development</p>
          </div>

          <div className="bg-[#F8ECFC] dark:bg-[#30203A] p-5 rounded-xl">
            <h3 className="font-bold text-[#B56BD0] mb-2">
              My Goal
            </h3>
            <p>Become a skilled and responsible IT professional</p>
          </div>

        </div>
      </div>

      <Link href="/skills" className="inline-block mt-8 text-[#B56BD0] font-semibold hover:underline">
        Next: My Skills →
      </Link>

    </section>
  );
}

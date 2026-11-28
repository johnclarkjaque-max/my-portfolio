
import Link from "next/link";

export default function Home() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">

      <div className="grid md:grid-cols-2 gap-12 items-center">

        <div>

          <p className="text-[#B56BD0] font-semibold mb-4">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Hello, I'm{" "}
            <span className="text-[#B56BD0]">
              John Clark Jaque
            </span>
          </h1>

          <h2 className="text-2xl font-semibold mb-4">
            BS Information Technology Student
          </h2>

          <p className="text-[#66536F] dark:text-slate-300 leading-7 mb-8">
            Welcome to my personal portfolio. I am an IT student
            passionate about technology, programming, and
            learning new things. Explore my journey, skills,
            and projects through this website.
          </p>

          <div className="flex flex-wrap gap-4">

            <Link
              href="/about"
              className="bg-[#E9B3FB] text-[#30203A] px-6 py-3 rounded-lg hover:bg-[#D79BEA] transition"
            >
              Explore My Portfolio
            </Link>

            <Link
              href="/contact"
              className="border-2 border-[#E9B3FB] text-[#9B55B6] dark:text-[#E9B3FB] px-6 py-3 rounded-lg hover:bg-[#F8ECFC] dark:hover:bg-[#30203A] transition"
            >
              Contact Me
            </Link>

          </div>

        </div>

        <div className="bg-[#F3DDFB] dark:bg-[#30203A] rounded-3xl p-12 text-center">

          <img
            src="/profile.png"
            alt="John Clark Jaque Profile Photo"
            className="w-48 h-48 mx-auto rounded-full object-cover object-center border-4 border-[#E9B3FB] shadow-lg"
          />

          <h2 className="text-2xl font-bold mt-6">
            John Clark Jaque
          </h2>

          <p className="text-[#806D88] dark:text-slate-300 mt-2">
            Information Technology Student
          </p>

        </div>

      </div>

    </section>
  );
}

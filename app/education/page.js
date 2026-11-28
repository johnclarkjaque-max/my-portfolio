
import Link from "next/link";

export default function Education() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">

      <p className="text-[#B56BD0] font-semibold mb-3">
        MY ACADEMIC JOURNEY
      </p>

      <h1 className="text-4xl font-bold mb-10">
        Education
      </h1>

      <div className="border-l-4 border-[#E9B3FB] pl-6 py-3">

        <span className="text-[#B56BD0] font-semibold">
          Current Education
        </span>

        <h2 className="text-2xl font-bold mt-3">
          Bachelor of Science in Information Technology
        </h2>

        <p className="text-[#66536F] dark:text-slate-300 mt-3">
          Second Year College
        </p>

        <p className="text-[#66536F] dark:text-slate-300 mt-4 leading-7">
          I am currently studying Information Technology,
          where I continue to develop my knowledge in
          programming, computer systems, database
          management, and web development.
        </p>

      </div>

      <div className="bg-[#F8ECFC] dark:bg-[#211927] rounded-2xl p-7 mt-10">

        <h2 className="text-xl font-bold mb-3">
          My Learning Goals
        </h2>

        <ul className="list-disc pl-6 space-y-2 text-[#66536F] dark:text-slate-300">
          <li>Improve my programming skills.</li>
          <li>Learn more about web development.</li>
          <li>Build useful applications.</li>
          <li>Gain more experience in technology.</li>
        </ul>

      </div>

      <Link href="/contact" className="inline-block mt-8 text-[#B56BD0] font-semibold hover:underline">
        Next: Contact Me →
      </Link>

    </section>
  );
}

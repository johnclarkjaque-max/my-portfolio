
export default function Contact() {
  const contacts = [
    {
      name: "Email",
      value: "johnclark.jaque@hcdc.edu.ph",
      icon: "📧",
      link: "mailto:johnclark.jaque@hcdc.edu.ph",
    },
    {
      name: "Facebook",
      value: "facebook.com/johnclark.jaque.9",
      icon: "👤",
      link: "https://www.facebook.com/johnclark.jaque.9",
    },
    {
      name: "GitHub",
      value: "github.com/johnclarkjaque-max",
      icon: "💻",
      link: "https://github.com/johnclarkjaque-max",
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-20">

      <p className="text-[#B56BD0] font-semibold mb-3">
        LET'S CONNECT
      </p>

      <h1 className="text-4xl font-bold mb-5">
        Contact Me
      </h1>

      <p className="text-[#66536F] dark:text-slate-300 leading-7 mb-10">
        Thank you for visiting my portfolio!
        If you want to connect or learn more about my work,
        you can find my contact information below.
      </p>

      <div className="grid md:grid-cols-3 gap-5">

        {contacts.map((contact) => (
          <div
            key={contact.name}
            className="bg-white dark:bg-[#211927] border border-[#E9B3FB] rounded-xl p-6 hover:border-[#B56BD0] hover:shadow-lg transition"
          >

            <div className="text-3xl mb-4">
              {contact.icon}
            </div>

            <h2 className="text-xl font-bold mb-3">
              {contact.name}
            </h2>

            <a
              href={contact.link}
              target={contact.name === "Email" ? undefined : "_blank"}
              rel={contact.name === "Email" ? undefined : "noopener noreferrer"}
              className="text-[#B56BD0] hover:text-[#9B55B6] hover:underline text-sm break-all"
            >
              {contact.value}
            </a>

          </div>
        ))}

      </div>

      <div className="mt-12 bg-[#E9B3FB] text-[#30203A] rounded-2xl p-8 text-center">

        <h2 className="text-2xl font-bold mb-3">
          Thank You for Visiting!
        </h2>

        <p>
          This is my personal portfolio and a reflection
          of my learning journey in Information Technology.
        </p>

      </div>

    </section>
  );
}

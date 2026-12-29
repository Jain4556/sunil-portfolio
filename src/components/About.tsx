const focusAreas = [
  ["Frontend", "React, Next.js, TypeScript"],
  ["Mobile", "React Native, JavaScript"],
  ["Backend", "Node.js, Express, REST APIs, Socket.IO"],
  ["Databases", "MongoDB, SQL"],
];

export default function About({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className={standalone ? "page-section" : "section"}>
      <Heading className={standalone ? "page-title" : "section-title"}>
        {standalone ? "About me" : "About"}
      </Heading>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.14fr_1fr] lg:gap-16">
        <div className="body-copy max-w-prose space-y-3">
          <p>
            I’m {standalone && "Sunil Jain, "}a final-year Computer Science and Engineering student at Uka
            Tarsadia University. At Digitattava Technolabs, I worked with backend developers to connect React
            Native screens to REST APIs.
          </p>
          <p>
            My favorite backend challenge is keeping messages in sync across devices. I’m also exploring how
            local AI models can help developers understand unfamiliar code.
          </p>
        </div>
        <ul className="focus-list">
          {focusAreas.map(([label, detail]) => (
            <li key={label}>
              <strong>{label}</strong>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

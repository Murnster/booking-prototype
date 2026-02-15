export default function HeroSection() {
  return (
    <section className="bg-slate-900 text-white py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Secure Storage,{" "}
          <span className="text-indigo-400">When You Need It</span>
        </h1>
        <p className="text-lg text-slate-300 mb-8 max-w-xl mx-auto">
          Flexible, affordable storage containers available daily or weekly.
          Book online in minutes — no long-term commitment required.
        </p>
        <a
          href="#booking"
          className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-8 py-3.5 font-medium transition text-lg"
        >
          Check Availability
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <section className="bg-theme2 px-4 py-10 md:px-8 lg:px-12">
      <div className="container">
        <div className="mx-auto max-w-7xl">
          <h1 className="font-poppins-sb text-theme4 text-font48">
            Elevate Your <span className="text-theme3">Business</span>
          </h1>

          <p className="mt-4 max-w-xl font-poppins-r text-theme1 text-font16">Build your diamond retail expertise with INDRA.</p>

          <button type="button" className="mt-6 rounded-md bg-theme3 px-6 py-3 font-poppins-sb text-font16 text-theme1 transition-colors hover:bg-theme4 hover:text-theme2">
            Start Free Trial
          </button>
        </div>
      </div>
    </section>
  );
}

export interface PressArticle {
  publisher: string;
  title: string;
  date: string;
}

const pressArticles: PressArticle[] = [
  {
    publisher: "The Hindu",
    title: "OPED TITLE",
    date: "Mar 2020",
  },
  {
    publisher: "The Hindu",
    title: "OPED TITLE",
    date: "Mar 2020",
  },
  {
    publisher: "The Hindu",
    title: "OPED TITLE",
    date: "Mar 2020",
  },
  {
    publisher: "The Hindu",
    title: "OPED TITLE",
    date: "Mar 2020",
  },
];

export default function InThePress() {
  return (
    <section className="mt-16 md:mt-10">
      <h2 className="mb-7 text-xs font-medium uppercase tracking-[0.2em] text-blue-700">
        IN THE PRESS
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {pressArticles.map((article, index) => (
          <article
            key={`${article.publisher}-${index}`}
            className="border border-blue-200 bg-white px-5 py-5 transition-colors duration-200 hover:border-blue-700 md:px-6 md:py-6"
          >
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-blue-700">
              {article.publisher}
            </p>

            <h3 className="mt-3 text-[16px] font-medium leading-6 tracking-tight text-slate-900">
              {article.title}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {article.date}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

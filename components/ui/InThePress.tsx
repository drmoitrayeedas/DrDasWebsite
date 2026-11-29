export interface PressArticle {
  publisher: string;
  title: string;
  date: string;
  url?: string;
}

const pressArticles: PressArticle[] = [
  {
    publisher: "The Hindu",
    title: "The silent cost of India’s research boom on classrooms",
    date: "Nov 14, 2026",
    url: "https://www.thehindu.com/education/the-silent-cost-of-indias-research-boom-on-classrooms/article71681561.ece",
  },
  {
    publisher: "News18",
    title: "Can pain lead to strength? Psychologists explain the surprising power of post-traumatic growth",
    date: "Mar 16, 2026",
    url: "https://www.news18.com/lifestyle/health-and-fitness/can-pain-lead-to-strength-psychologists-explain-the-surprising-power-of-post-traumatic-growth-ksh-ws-el-9961833.html",
  },
  {
    publisher: "ETHRWorld",
    title: "Walking into the void: When even a penguin appears to withdraw",
    date: "Feb 28, 2026",
    url: "https://hr.economictimes.indiatimes.com/news/workplace-4-0/workplace-ikigai/walking-into-the-void-when-even-a-penguin-appears-to-withdraw/128871354",
  },
  {
    publisher: "India Today",
    title: "Quitting life at 9: What does it say about our mental health?",
    date: "Nov 24, 2025",
    url: "https://www.indiatoday.in/health/story/quitting-life-at-9-what-does-mental-health-student-suicide-india-2825051-2025-11-24",
  },
  {
    publisher: "The Hindu",
    title: "Impact of implicit bias on classroom dynamics and educational equity",
    date: "Nov 8, 2023",
    url: "https://www.thehindu.com/education/impact-of-implicit-bias-on-classroom-dynamics-and-educational-equity/article67506079.ece",
  },
  {
    publisher: "Deccan Herald",
    title: "Psychological approach to cancer pain",
    date: "Aug 8, 2023",
    url: "https://www.deccanherald.com/opinion/psychological-approach-to-cancer-pain-2637988",
  },
  {
    publisher: "Telangana Today",
    title: "HEIs and student suicides",
    date: "Mar 28, 2023",
    url: "https://telanganatoday.com/opinion-heis-and-student-suicides",
  },
  {
    publisher: "Outlook India",
    title: "Trouble sleeping? Here’s why you should worry",
    date: "2021",
    url: "https://poshan.outlookindia.com/story/poshan-news-trouble-sleeping-heres-why-you-should-worry/380065",
  },
  {
    publisher: "Feminism in India",
    title: "Why do we need the menstrual leave policy in India?",
    date: "Sep 20, 2019",
    url: "https://feminisminindia.com/2019/09/20/need-menstrual-leave-policy-india/",
  },
];

export default function InThePress() {
  return (
    <section className="mt-16 md:mt-10">
      <h2 className="mb-7 text-xs font-medium uppercase tracking-[0.2em] text-blue-700">
        IN THE PRESS
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {pressArticles.map((article, index) => {
          const cardContent = (
            <>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-blue-700">
                {article.publisher}
              </p>

              <h3 className="mt-3 text-[16px] font-medium leading-6 tracking-tight text-slate-900">
                {article.title}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {article.date}
              </p>
            </>
          );

          const cardClassName =
            "block border border-blue-200 bg-white px-5 py-5 transition-colors duration-200 md:px-6 md:py-6";

          return article.url ? (
            <a
              key={`${article.publisher}-${index}`}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read ${article.title} on ${article.publisher}`}
              className={`${cardClassName} hover:border-blue-700`}
            >
              {cardContent}
            </a>
          ) : (
            <article
              key={`${article.publisher}-${index}`}
              className={cardClassName}
            >
              {cardContent}
            </article>
          );
        })}
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import LongFormBlogLayout, {
  type FaqItem,
  type TocItem,
} from "@/components/blog/LongFormBlogLayout";

const PAGE_SLUG = "hiragana-and-katakana-two-week-plan-for-beginners";
const PAGE_TITLE = "Hiragana and Katakana: A Two-Week Plan for Beginners";
const PAGE_DESCRIPTION =
  "Learn Hiragana and Katakana in 14 days with our day-by-day plan, charts, and tips for beginners. Start learning Japanese online in India today.";

export const metadata: Metadata = {
  title: {
    absolute: "Hiragana & Katakana: 2-Week Plan for Beginners | URJA",
  },
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: "Hiragana & Katakana: 2-Week Plan for Beginners | URJA",
    description: PAGE_DESCRIPTION,
    type: "article",
    url: `/blog/${PAGE_SLUG}`,
    images: [
      {
        url: "/images/watercolor-bg.jpg",
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hiragana & Katakana: 2-Week Plan for Beginners | URJA",
    description: PAGE_DESCRIPTION,
  },
  alternates: {
    canonical: `/blog/${PAGE_SLUG}`,
  },
};

const tocItems: TocItem[] = [
  {
    id: "japanese-alphabet",
    label: "What Is the Japanese Alphabet for Beginners? (Hiragana vs. Katakana)",
  },
  {
    id: "week-1-hiragana",
    label: "Week 1: Mastering the Hiragana Chart (Days 1–7)",
  },
  {
    id: "week-2-katakana",
    label: "Week 2: Mastering the Katakana Chart (Days 8–14)",
  },
  {
    id: "common-look-alikes",
    label: "Common Look-Alike Characters (And How to Stop Mixing Them Up)",
  },
  {
    id: "daily-study-habits",
    label: "Proven Daily Study Habits to Remember Both Scripts",
  },
  {
    id: "next-steps-jlpt-n5",
    label: "Next Steps: Moving From Scripts to JLPT N5",
  },
  {
    id: "faqs",
    label: "Frequently Asked Questions (FAQs)",
  },
];

type ScheduleRow = {
  day: string;
  characters: string;
  plan: string;
};

const week1Rows: ScheduleRow[] = [
  {
    day: "Day 1",
    characters: "Vowels (あ い う え お) + K-row (か き く け こ)",
    plan: "Write each 10 times; read simple words like あい (love) & いえ (house).",
  },
  {
    day: "Day 2",
    characters: "S-row (さ し す せ そ) + T-row (た ち つ て と)",
    plan: "Notice irregular sounds: shi, chi, tsu. Practice flashcards.",
  },
  {
    day: "Day 3",
    characters: "N-row (な に ぬ ね の) + H-row (は ひ ふ へ ほ)",
    plan: "Drill Day 1–2 recall before adding N/H rows.",
  },
  {
    day: "Day 4",
    characters: "M-row (ま み む め も) + Y-row (や ゆ よ)",
    plan: "Read short everyday words without Romaji.",
  },
  {
    day: "Day 5",
    characters: "R-row (ら り る れ ろ) + W-row (わ を) + ん",
    plan: "Practice the soft Japanese 'r' sound (between r and l).",
  },
  {
    day: "Day 6",
    characters: "Dakuten, Handakuten & Small ya/yu/yo",
    plan: "Learn how ゛ and ゜ change sounds (ka→ga, ha→ba/pa).",
  },
  {
    day: "Day 7",
    characters: "Full Hiragana Chart Review",
    plan: "Write the entire chart from memory; read 20 short sentences.",
  },
];

const week2Rows: ScheduleRow[] = [
  {
    day: "Day 8",
    characters: "Vowels (ア イ ウ エ オ) + K-row (カ キ ク ケ コ)",
    plan: "Compare each shape directly with its Hiragana twin.",
  },
  {
    day: "Day 9",
    characters: "S-row (サ シ ス セ ソ) + T-row (タ チ ツ テ ト)",
    plan: "Pay extra attention to stroke direction on シ (shi) & ツ (tsu).",
  },
  {
    day: "Day 10",
    characters: "N-row (ナ ニ ヌ ネ ノ) + H-row (ハ ヒ フ ヘ ホ)",
    plan: "Decode loanwords like ナイフ (knife) & コーヒー (coffee).",
  },
  {
    day: "Day 11",
    characters: "M-row (マ ミ ム メ モ) + Y-row (ヤ ユ ヨ)",
    plan: "Practice reading menu items and city names.",
  },
  {
    day: "Day 12",
    characters: "R-row (ラ リ ル レ ロ) + W-row (ワ ヲ) + ン",
    plan: "Practice distinguishing ン (n) from ソ (so).",
  },
  {
    day: "Day 13",
    characters: "Long Vowels (ー) & Double Consonants (ッ)",
    plan: "Read foreign loanwords like カレー (curry) & ベッド (bed).",
  },
  {
    day: "Day 14",
    characters: "Mixed Kana Mastery Test",
    plan: "Write the full katakana chart; read mixed Hiragana + Katakana lines.",
  },
];

const faqs: FaqItem[] = [
  {
    q: "1. Can I really learn hiragana and katakana in two weeks?",
    a: "Yes. With 30–40 minutes of focused daily writing and flashcard practice, most beginners can read and write both scripts within 14 days.",
  },
  {
    q: "2. Should I learn Hiragana or Katakana first?",
    a: "Always learn Hiragana first during Week 1 because it forms the foundation of native Japanese grammar and vocabulary, then add Katakana in Week 2.",
  },
  {
    q: "3. How many characters are in the basic hiragana chart and katakana chart?",
    a: "Each chart contains 46 basic characters representing the exact same phonetic sounds.",
  },
  {
    q: "4. Is it okay to keep using Romaji while learning?",
    a: "No. Drop Romaji as soon as you begin learning the kana rows so you develop real reading speed.",
  },
  {
    q: "5. Why does Japanese have both Hiragana and Katakana?",
    a: "Hiragana handles native words and grammar; Katakana highlights foreign loanwords, names, scientific terms, and emphasis.",
  },
  {
    q: "6. Do Hiragana and Katakana have capital and lowercase letters?",
    a: "No, there are no upper/lowercase letters, though small versions of ya, yu, yo, and tsu modify sounds.",
  },
  {
    q: "7. What is the hardest part of learning Katakana?",
    a: "Katakana appears less often than Hiragana in beginner texts and has several look-alike pairs like シ/ツ and ソ/ン.",
  },
  {
    q: "8. Should I learn stroke order for the Japanese alphabet for beginners?",
    a: "Yes. Correct stroke order makes your handwriting balanced and helps you distinguish similar characters faster.",
  },
  {
    q: "9. How long should I practice each day?",
    a: "Aim for 30 to 40 minutes daily rather than cramming for hours once a week.",
  },
  {
    q: "10. When should I start learning Kanji?",
    a: "Begin basic JLPT N5 kanji right after you can read Hiragana and Katakana comfortably without Romaji.",
  },
  {
    q: "11. Are there good apps to supplement my practice?",
    a: "Yes flashcard and spaced-repetition apps work well alongside handwriting practice and live reading drills.",
  },
  {
    q: "12. Is handwriting still necessary if I mostly type in Japanese?",
    a: "Yes, writing by hand speeds up visual recognition dramatically during the first two weeks.",
  },
  {
    q: "13. What comes right after finishing this two-week plan?",
    a: "Start a structured JLPT N5 curriculum covering basic greetings, particles (wa, ga, o, ni, de), verbs, and listening practice.",
  },
  {
    q: "14. Can I join live classes to learn Japanese online in India after Week 2?",
    a: "Yes. Beginner batches at URJA Japanese Learning welcome learners right at the script or post-script stage with live trainer support.",
  },
];

function ScheduleTable({ rows }: { rows: ScheduleRow[] }) {
  return (
    <div className="overflow-x-auto bg-card rounded-xl border border-border">
      <table className="w-full text-left border-collapse min-w-[620px]">
        <thead>
          <tr className="border-b border-border bg-foreground text-background">
            <th className="py-4 px-5 text-sm font-bold w-24">Day</th>
            <th className="py-4 px-5 text-sm font-bold w-5/12">
              Characters to Learn
            </th>
            <th className="py-4 px-5 text-sm font-bold">30-Min Action Plan</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-sm">
          {rows.map((row, idx) => (
            <tr
              key={row.day}
              className={idx % 2 === 0 ? "bg-card" : "bg-secondary/20"}
            >
              <td className="py-4 px-5 font-bold text-primary align-top whitespace-nowrap">
                {row.day}
              </td>
              <td className="py-4 px-5 font-semibold text-foreground align-top">
                {row.characters}
              </td>
              <td className="py-4 px-5 text-muted-foreground align-top">
                {row.plan}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function HiraganaKatakanaPlanPage() {
  return (
    <LongFormBlogLayout
      slug={PAGE_SLUG}
      keyword="Scripts & Study Plan"
      readTime="7 min read"
      title={PAGE_TITLE}
      breadcrumbTitle={PAGE_TITLE}
      subtitle={PAGE_DESCRIPTION}
      publishedDate="27 Dec 2026"
      publishedIso="2026-12-27"
      featuredImage="/images/watercolor-bg.jpg"
      featuredImageAlt="Mount Fuji and cherry blossoms Japanese watercolor illustration for URJA Japanese Learning"
      tocItems={tocItems}
      faqs={faqs}
      faqHeading="Frequently Asked Questions (FAQs)"
    >
      {/* Opening */}
      <div className="space-y-5">
        <p className="text-muted-foreground leading-relaxed">
          You can learn hiragana and katakana in just 14 days by dedicating 30 to 40 minutes a day to one small row of characters at a time, spending Week 1 on the 46 core Hiragana characters and Week 2 on the 46 matching Katakana characters. Dropping Romaji early and reading real words daily is the fastest way to lock both scripts into long-term memory.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          If you are starting out with Japanese, whether for JLPT N5, engineering placements, or personal curiosity, learning hiragana and katakana for beginners is your essential first milestone. Many learners procrastinate because they imagine memorizing hundreds of complex symbols. The good news is that these two phonetic scripts follow a clean, logical sound system that feels remarkably familiar to Indian learners.
        </p>
      </div>

      {/* Section 1 */}
      <section id="japanese-alphabet" className="scroll-mt-28 space-y-5 pt-2">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          What Is the Japanese Alphabet for Beginners? (Hiragana vs. Katakana)
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Unlike English, Japanese uses three writing systems together: Hiragana, Katakana, and Kanji. Together, Hiragana and Katakana make up the phonetic Japanese alphabet for beginners (known collectively as kana).
        </p>
        <ul className="space-y-4">
          <li className="bg-secondary/20 border border-border rounded-xl p-5">
            <h3 className="text-lg font-bold text-foreground mb-1.5">
              Hiragana (46 basic characters)
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Smooth, curved strokes used for native Japanese words, verb endings, and grammatical particles. Think of it as the backbone of every sentence.
            </p>
          </li>
          <li className="bg-secondary/20 border border-border rounded-xl p-5">
            <h3 className="text-lg font-bold text-foreground mb-1.5">
              Katakana (46 basic characters)
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Sharper, angular strokes that represent the exact same 46 sounds as Hiragana. It is mainly used for foreign loanwords (like coffee, computer, or India), brand names, and emphasis.
            </p>
          </li>
          <li className="bg-secondary/20 border border-border rounded-xl p-5">
            <h3 className="text-lg font-bold text-foreground mb-1.5">
              Bonus for Indian Learners
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Japanese uses five pure vowel sounds a, i, u, e, o - almost identical to vowels in Hindi, Kannada, Tamil, Marathi, Telugu, and Bengali. That makes accurate pronunciation much easier from day one.
            </p>
          </li>
        </ul>
      </section>

      {/* Section 2: Week 1 Table */}
      <section id="week-1-hiragana" className="scroll-mt-28 space-y-5 pt-2">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          Week 1: Mastering the Hiragana Chart (Days 1–7)
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Your Week 1 goal is to recognize and write all 46 basic characters on the hiragana chart, plus understand voiced sounds (dakuten/handakuten) like ga, za, da, ba, and pa. Follow this daily cadence:
        </p>
        <ScheduleTable rows={week1Rows} />
      </section>

      {/* Section 3: Week 2 Table */}
      <section id="week-2-katakana" className="scroll-mt-28 space-y-5 pt-2">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          Week 2: Mastering the Katakana Chart (Days 8–14)
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Now that you already know every sound, Week 2 focuses purely on recognizing the angular shapes on the katakana chart. Keep reading Hiragana for 5 minutes a day so nothing fades.
        </p>
        <ScheduleTable rows={week2Rows} />
      </section>

      {/* Section 4 */}
      <section id="common-look-alikes" className="scroll-mt-28 space-y-5 pt-2">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          Common Look-Alike Characters (And How to Stop Mixing Them Up)
        </h2>
        <ul className="space-y-4">
          <li className="bg-card border border-border rounded-xl p-5">
            <h3 className="text-lg font-bold text-foreground mb-1.5">
              Katakana シ (shi) vs. ツ (tsu)
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              In シ (shi), the two short strokes stack vertically and the bottom stroke sweeps upward. In ツ (tsu), the two short strokes sit side-by-side and the long stroke sweeps downward.
            </p>
          </li>
          <li className="bg-card border border-border rounded-xl p-5">
            <h3 className="text-lg font-bold text-foreground mb-1.5">
              Katakana ソ (so) vs. ン (n)
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Look at the tick angle -ソ drops downward from the top, while ン flicks upward from the left like a gentle smile.
            </p>
          </li>
          <li className="bg-card border border-border rounded-xl p-5">
            <h3 className="text-lg font-bold text-foreground mb-1.5">
              Hiragana ぬ (nu) vs. め (me)
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Remember: ぬ (nu) has a little loop like a &apos;noodle&apos; at the end; め (me) is open.
            </p>
          </li>
        </ul>
      </section>

      {/* Section 5 */}
      <section id="daily-study-habits" className="scroll-mt-28 space-y-5 pt-2">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          Proven Daily Study Habits to Remember Both Scripts
        </h2>
        <ol className="space-y-4">
          <li className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <div>
                <h3 className="text-lg font-bold text-foreground mb-1.5">
                  Ditch Romaji Immediately
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Once a row is introduced, read only kana. Romaji trains your brain to skip visual recognition.
                </p>
              </div>
            </div>
          </li>
          <li className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <div>
                <h3 className="text-lg font-bold text-foreground mb-1.5">
                  Use Stroke Order &amp; Speak Aloud
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Writing by hand while pronouncing each syllable activates visual, motor, and audio memory together.
                </p>
              </div>
            </div>
          </li>
          <li className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <div>
                <h3 className="text-lg font-bold text-foreground mb-1.5">
                  Spaced Repetition (SRS)
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Spend the first 5 minutes of every session testing yesterday&apos;s weakest 5 characters.
                </p>
              </div>
            </div>
          </li>
        </ol>
      </section>

      {/* Section 6 */}
      <section id="next-steps-jlpt-n5" className="scroll-mt-28 space-y-5 pt-2">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          Next Steps: Moving From Scripts to JLPT N5
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          After you learn hiragana and katakana, you are ready to build core vocabulary, particles, grammar patterns, and your first 100 kanji. If you want live feedback on pronunciation, structured accountability, and mock tests while you learn Japanese online in India, explore URJA Japanese Learning’s beginner JLPT N5 live online batches led by JLPT N1-certified instruction.
        </p>
      </section>
    </LongFormBlogLayout>
  );
}

export type BlogSection =
  | {
      type: "paragraphs";
      heading?: string;
      paragraphs: string[];
    }
  | {
      type: "numbered";
      heading?: string;
      items: { title: string; body: string }[];
    }
  | {
      type: "bullets";
      heading?: string;
      items: { title: string; body: string }[];
    };

export type BlogPost = {
  slug: string;
  title: string;
  keyword: string;
  readTime: string;
  excerpt: string;
  sections: BlogSection[];
  notes?: string[];
  customPage?: boolean;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "5-best-ways-to-remember-kanji",
    title: "5 Best Ways to Remember Kanji: Ditch the Flashcards, Grab a Pen!",
    keyword: "Kanji & Study Tips",
    readTime: "4 min read",
    excerpt:
      "Putting pen to paper may seem old-fashioned, but writing kanji down builds muscle memory, sharpens eye for detail, and helps you truly understand how characters connect.",
    sections: [
      {
        type: "paragraphs",
        paragraphs: [
          "Learning Japanese? You've probably encountered those beautiful, complex characters called kanji. They can feel overwhelming at first, like mountains of squiggles blocking your path to fluency. But fear not, language learners! There's a simple, powerful tool that unlocks the secrets of kanji: writing them down.",
          "Yes, putting pen to paper may seem old-fashioned, but it's the most effective way to master these characters. Why? Here are 5 reasons:",
        ],
      },
      {
        type: "numbered",
        items: [
          {
            title: "Build Muscle Memory",
            body: "It's like learning a dance. As you write each stroke, your hand remembers the rhythm, the flow. This muscle memory becomes your secret weapon, helping you recall the kanji even when your mind goes blank.",
          },
          {
            title: "Spot the Sneaky Similarities",
            body: "Kanji can be tricky characters, sometimes masquerading as twins with tiny differences. Those slight twists in a stroke, the addition or absence of a dot, can change everything. But writing comes to the rescue again! As you carefully recreate each stroke, your eye sharpens, noticing the nuances that set these imposters apart. Soon, you'll see through their disguises, recognizing those subtle details that make each kanji unique.",
          },
          {
            title: "Go Beyond Memorizing",
            body: "Writing isn't just about cramming characters into your brain. It's about understanding them. As you trace the lines, you see the smaller parts, the building blocks that make up the kanji. This gives you a deeper understanding of its meaning and how it connects to other characters.",
          },
          {
            title: "Make it Fun!",
            body: "Learning doesn't have to be boring. Turn kanji practice into an art project! Decorate your notes, write poems using kanji, even try calligraphy. The more you enjoy the process, the more your brain will engage, making those kanji stick like glue.",
          },
          {
            title: "Embrace the Journey",
            body: "Learning kanji is a marathon, not a sprint. There will be stumbles, forgotten meanings, and moments of frustration. But with every stroke you write, you're building a bridge to fluency. So, celebrate every new kanji you conquer, and remember, the power of that simple pen in your hand is a powerful tool in your journey.",
          },
        ],
      },
      {
        type: "paragraphs",
        paragraphs: [
          "Forget the flashcards, grab a pen, and let's write our way to kanji mastery! Remember, every stroke is a step closer to unlocking the beauty and depth of the Japanese language. Now go forth, language warriors, and conquer those kanji!",
        ],
      },
    ],
    notes: [
      "P.S. Don't forget to check out the awesome kanji I wrote today!",
      "P.P.S. And if you need a friendly sensei to guide you on your kanji journey, well, you know where to find me!",
    ],
  },
  {
    slug: "top-5-studio-ghibli-movies-to-boost-japanese-skills",
    title: "Top 5 Studio Ghibli Movies to Boost Your Japanese Skills",
    keyword: "Japanese Immersion",
    readTime: "5 min read",
    excerpt:
      "From Spirited Away to Kiki's Delivery Service, explore 5 Studio Ghibli classics and how watching them helps build listening skills, vocabulary, and cultural context.",
    sections: [
      {
        type: "paragraphs",
        paragraphs: [
          'As a devoted Studio Ghibli fan, I was thrilled to watch the latest release, "The Boy and the Heron," which recently hit theaters in India. True to Ghibli\'s essence, the movie enchanted me with its stunning visuals and heartwarming storyline. This got me thinking about my all-time favorite Ghibli films and how these masterpieces have not only entertained me but also played a significant role in enhancing my Japanese language skills.',
          "If you're a Ghibli fan or a Japanese learner (or both!), here's a list of my top 5 Ghibli movies that you shouldn't miss. Plus, I'll share how these films can be a fun and effective way to learn Japanese.",
        ],
      },
      {
        type: "numbered",
        items: [
          {
            title: "Spirited Away (2001)",
            body: "A magical tale of a young girl, Chihiro, who finds herself in a mystical world of spirits. Spirited Away is not just a visual delight; it's also rich in cultural nuances and everyday language. Watching this movie with Japanese subtitles can help you pick up common expressions and vocabulary used in various contexts.",
          },
          {
            title: "My Neighbour Totoro (1988)",
            body: "This heartwarming story of two sisters who discover forest spirits in rural Japan is a must-watch. The dialogues are simple and easy to understand, making it perfect for beginners. The movie's gentle pace allows you to catch and repeat phrases, helping with retention and pronunciation.",
          },
          {
            title: "Princess Mononoke (1997)",
            body: "A gripping story set in Japan's Muromachi period, it tackles themes of environmentalism and humanity. The language in Princess Mononoke is a bit more complex, but it introduces you to historical and formal speech, broadening your understanding of Japanese.",
          },
          {
            title: "Howl's Moving Castle (2004)",
            body: "Follow Sophie as she is transformed into an old woman and meets the mysterious wizard Howl. The fantasy elements are balanced with everyday conversation, providing a mix of casual and polite language. This film is great for intermediate learners looking to expand their vocabulary.",
          },
          {
            title: "Kiki's Delivery Service (1989)",
            body: "This charming story of a young witch finding her way in a new town is full of daily life interactions. The straightforward dialogues and context make it easier for language learners to follow along and practice listening skills.",
          },
        ],
      },
      {
        type: "bullets",
        heading: "How Ghibli Movies Can Help You Learn Japanese",
        items: [
          {
            title: "Immersive Learning",
            body: "Watching movies in their original language immerses you in the sound and rhythm of Japanese. You get to hear how words and phrases are naturally used in conversation.",
          },
          {
            title: "Cultural Context",
            body: "Ghibli films are rich in Japanese culture, customs, and traditions. Understanding these elements can significantly enhance your language learning experience by providing context to the words and phrases you hear.",
          },
          {
            title: "Listening Skills",
            body: "Regularly watching these films improves your listening skills. You'll start to recognize sentence structures, common expressions, and even pick up on nuances in tone and emotion.",
          },
          {
            title: "Vocabulary Expansion",
            body: "Each movie exposes you to a variety of vocabulary, from everyday words to more specialized terms, helping you build a robust Japanese lexicon.",
          },
        ],
      },
      {
        type: "paragraphs",
        paragraphs: [
          "Motivation and Enjoyment: Learning a language through something you love makes the process enjoyable and motivating. The enchanting stories and characters of Ghibli keep you engaged and eager to learn more.",
        ],
      },
      {
        type: "paragraphs",
        heading: "Final Thoughts",
        paragraphs: [
          "Whether you're a seasoned Ghibli enthusiast or new to these magical films, I highly recommend diving into these movies not just for their beauty and storytelling but also as a delightful way to enhance your Japanese skills. So grab some popcorn, sit back, and let the world of Studio Ghibli transport you to a place where learning is as enchanting as the stories themselves.",
        ],
      },
    ],
  },
  {
    slug: "learn-japanese-online-in-india-beginners-guide",
    title: "Learn Japanese Online in India: A Complete Beginner’s Guide",
    keyword: "Beginner's Guide",
    readTime: "8 min read",
    excerpt:
      "Ready to learn Japanese online in India? Explore our beginner’s guide to scripts, JLPT N5 online courses, study plans, and career scope in India.",
    sections: [],
    customPage: true,
  },
  {
    slug: "jlpt-n5-to-n1-which-level-should-you-aim-for",
    title: "JLPT N5 to N1: Which Level Should You Aim For?",
    keyword: "JLPT Guide",
    readTime: "7 min read",
    excerpt:
      "The Japanese-Language Proficiency Test (JLPT) is the global benchmark for certifying Japanese ability. Understanding Japanese language levels N5 to N1 saves you years of detours especially if you are balancing engineering exams, a full-time job, or relocation plans.",
    sections: [],
    customPage: true,
  },
  {
    slug: "hiragana-and-katakana-two-week-plan-for-beginners",
    title: "Hiragana and Katakana: A Two-Week Plan for Beginners",
    keyword: "Scripts & Study Plan",
    readTime: "7 min read",
    excerpt:
      "Learn Hiragana and Katakana in 14 days with our day-by-day plan, charts, and tips for beginners. Start learning Japanese online in India today.",
    sections: [],
    customPage: true,
  },
];

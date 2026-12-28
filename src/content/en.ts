import { hosts, site } from "@/site";
import type { Content } from "./types";

const shanghaiHost = hosts.shanghai?.en ?? "a university in Shanghai";
const hangzhouHost = hosts.hangzhou?.en ?? "a host university in Hangzhou";

export const en: Content = {
  htmlLang: "en",
  ui: {
    skip: "Skip to content",
    homeLabel: "Serica home page",
    menu: "Menu",
    mainNav: "Main",
    nav: [
      { slug: "program", label: "Program" },
      { slug: "yes-visa", label: "YES and visas" },
      { slug: "safety", label: "Safety" },
      { slug: "faq", label: "FAQ" },
      { slug: "about", label: "About" },
      { slug: "contact", label: "Contact" },
    ],
    legalNav: [
      { slug: "privacy", label: "Privacy" },
      { slug: "terms", label: "Terms" },
      { slug: "refunds", label: "Refunds" },
    ],
    otherLanguage: "中文",
    register: "Register interest",
    registerNote: "Free, and it doesn’t commit you to anything. The form is on Google Forms.",
    onThisPage: "On this page",
    newTab: "opens in a new tab",
  },
  footer: {
    company: "Serica LLC is a limited liability company registered in the United States.",
    independence:
      "We are a private company. We are not part of the US or Chinese government, and we do not run the YES program.",
    emailLabel: "Email",
  },
  notFound: {
    title: "This page doesn’t exist",
    body: "The address may have changed, or it was typed incorrectly.",
    home: "Go to the home page",
  },

  days: [
    {
      city: "shanghai",
      title: "Arrive in Shanghai",
      body: "We meet you at Pudong Airport, check in at the hotel and have dinner together. The leaders go over safety and how the first days will work.",
    },
    {
      city: "shanghai",
      title: "Meet the host university",
      body: `Opening ceremony and a campus tour at ${hosts.shanghai?.en ?? "our host university"}. You get to know the Chinese students, then join them for a welcome dinner.`,
    },
    {
      city: "shanghai",
      title: "Board games day",
      body: "Learn Go and Chinese chess from the basics, then teach international chess to the Chinese students. Mixed teams play each other to finish the day.",
    },
    {
      city: "shanghai",
      title: "The science of scent",
      body: "Visit the university’s perfume and cosmetics department, watch an AI scent-blending demo and mix a perfume of your own. After lunch in the student cafeteria, learn about traditional Chinese incense and make a scented sachet.",
    },
    {
      city: "shanghai",
      title: "Chinese, calligraphy and opera",
      body: "Chinese language and calligraphy classes, then Peking opera and Sichuan face-changing with student clubs. In the evening we move to a hotel in the city.",
    },
    {
      city: "shanghai",
      title: "Shanghai’s history on foot",
      body: "Shanghai Museum East, the Sihang Warehouse memorial, and a walk along Suzhou Creek to Waibaidu Bridge. We see the Bund and Yu Garden after dark.",
    },
    {
      city: "hangzhou",
      title: "Train to Hangzhou",
      body: "About an hour by high-speed train. We visit the chess and card games museum at the Hangzhou Chess Academy, in the building that hosted board games at the Asian Games.",
    },
    {
      city: "hangzhou",
      title: "West Lake, silk and tea",
      body: "Walk the Su Causeway on West Lake and visit the China National Silk Museum. Then the China National Tea Museum and the Longjing tea fields.",
    },
    {
      city: "hangzhou",
      title: "Host university, first day",
      body: "A talk on the culture of board games, then both sides teach each other. You also tour the campus, meet student clubs and play some friendly games.",
    },
    {
      city: "hangzhou",
      title: "Host university, second day",
      body: "The history and culture of Zhejiang province, a visit to an AI lab, a technology talk and small-group discussions.",
    },
    {
      city: "chengdu",
      title: "Fly to Chengdu",
      body: "About three hours by air. We drink covered-bowl tea at Heming Teahouse in People’s Park, which has been open since 1923.",
    },
    {
      city: "chengdu",
      title: "Pandas and the Three Kingdoms",
      body: "A morning at the panda base, watching the pandas and learning how they live and how they’re protected. Visitors can’t touch or hold the animals. Later, Three Kingdoms history at Wuhou Shrine.",
    },
    {
      city: "chengdu",
      title: "Mahjong and a farewell",
      body: "A class on mahjong and its place in Chinese social life, a visit to Chengdu Museum, then the closing ceremony, where you get your certificate, and dinner.",
    },
    {
      city: "chengdu",
      title: "Fly home",
      body: "We take the group to the airport in Chengdu for the flight home. Flights to the US usually connect through another city.",
    },
  ],

  cities: {
    shanghai: {
      name: "Shanghai",
      otherName: "上海",
      nights: "6 nights",
      host: hosts.shanghai ? `Hosted by ${shanghaiHost}` : "To be hosted by a university in Shanghai",
      summary:
        "A full day of board games, a perfume lab, calligraphy and opera on campus. Then the city: Shanghai Museum East, Suzhou Creek and the Bund.",
    },
    hangzhou: {
      name: "Hangzhou",
      otherName: "杭州",
      nights: "4 nights",
      host: `Two days with ${hangzhouHost}`,
      arrive: "About 1 hour by train from Shanghai",
      summary:
        "Two days on campus with a visit to an AI lab. West Lake, the silk museum, Longjing tea fields and a museum of chess and card games.",
    },
    chengdu: {
      name: "Chengdu",
      otherName: "成都",
      nights: "3 nights",
      arrive: "About 3 hours by air from Hangzhou",
      summary:
        "A teahouse open since 1923, a morning watching giant pandas, Three Kingdoms history at Wuhou Shrine and a mahjong class.",
    },
  },

  home: {
    metaTitle: "Serica | US–China youth exchange, spring 2027",
    description:
      "A 14-day exchange in Shanghai, Hangzhou and Chengdu for US college students and young people aged 16 and up. Learn Go from Chinese students and teach them chess.",
    title: ["See China", "through its students"],
    lead: "A 14-day exchange in Shanghai, Hangzhou and Chengdu for US college students and other young people aged 16 and up.",
    intro:
      "Learn Go from Chinese students, and teach them chess. In between come calligraphy, opera, tea fields, a century-old teahouse and a morning with giant pandas.",
    itineraryLink: "See all 14 days",
    facts: [
      { label: "When", value: "Early April or early May 2027" },
      { label: "Group", value: "About 30 people" },
      { label: "Ages", value: "16 and up" },
    ],
    board: {
      title: "Fourteen days, one stone at a time",
      label: "Draft itinerary, one stone for each day",
      hint: "Each stone is one day of the trip. Pick one to see the plan.",
      day: (n, city) => `Day ${n}, ${city}`,
      previous: "Previous day",
      next: "Next day",
    },
    games: {
      title: "Three board games, taught in both directions",
      lead: "Lessons in Go and Chinese chess start from the basics. Then you trade places, and the American side teaches international chess. The games are friendly, and mixed teams play together.",
      items: [
        {
          kind: "go",
          name: "Go",
          body: "Called weiqi in China. Two players take turns placing black and white stones to surround territory.",
          alt: "The corner of a Go board after five moves",
        },
        {
          kind: "xiangqi",
          name: "Chinese chess",
          body: "Called xiangqi in China. The pieces stand on the points where lines cross, and a river separates the two sides.",
          alt: "The red side of a Chinese chess board after the central cannon opening",
        },
        {
          kind: "chess",
          name: "International chess",
          body: "This one is yours to teach. Chinese students learn it from the American participants.",
          alt: "The middle of a chessboard after each side has moved its king’s pawn two squares",
        },
      ],
    },
    citiesTitle: "Three cities in 14 days",
    parents: {
      title: "For parents",
      items: [
        {
          title: "Two leaders for the whole trip",
          body: "One leader from the US and one from China stay with the group from arrival to departure.",
        },
        {
          title: "Insurance in China",
          body: "We plan to insure every participant for accidents, medical care and emergency evacuation while in China. The final policy sets the exact cover.",
        },
        {
          title: "Participants aged 16 and 17",
          body: "A parent or guardian must agree in writing. Under-18s will room separately from adults, and won’t go out without a leader or an accompanying teacher.",
        },
        {
          title: "The US travel advisory",
          body: "The State Department rates mainland China Level 2 and warns of a risk of wrongful detention. [Read what it says and what we do about it](/safety#advisory).",
        },
      ],
      more: "Read the full safety plan",
    },
    status: {
      title: "Where the plan stands",
      lead: "Spring 2027 is still being prepared. We’ll update this list as things are confirmed.",
      groups: [
        {
          title: "The plan so far",
          rows: [
            { label: "Route", value: "Shanghai, Hangzhou and Chengdu, 14 days and 13 nights" },
            { label: "Group", value: "About 30 people, aged 16 and up" },
            ...(hosts.shanghai ? [{ label: "Shanghai host", value: hosts.shanghai.en }] : []),
          ],
        },
        {
          title: "Still open",
          rows: [
            { label: "Dates", value: "Early April or early May 2027, to be agreed with the host universities" },
            { label: "Price", value: "To be published in writing before anyone is asked to pay" },
            ...(hosts.shanghai && hosts.hangzhou
              ? []
              : [
                  {
                    label: hosts.shanghai ? "Hangzhou host" : "Host universities",
                    value: "We’ll name each university once it’s confirmed",
                  },
                ]),
            { label: "Invitation letters", value: "Our hosts in China apply for these through [YES](/yes-visa)" },
          ],
        },
      ],
    },
    closing: {
      title: "Hear from us when dates are set",
      body: "Leave your email and we’ll send you the dates, the price and an invitation to the information session as soon as we have them.",
      email: "Prefer email? Write to",
    },
  },

  program: {
    metaTitle: "Program and itinerary | Serica",
    description:
      "The draft day-by-day itinerary for Serica’s spring 2027 exchange: 6 nights in Shanghai, 4 in Hangzhou and 3 in Chengdu.",
    title: "14 days in Shanghai, Hangzhou and Chengdu",
    lead: "Six nights in Shanghai, four in Hangzhou and three in Chengdu, with classes and activities alongside Chinese students in the first two cities.",
    draft:
      "This is a draft. We’re still agreeing dates and visits with our hosts, so the order or a particular visit may change. Everyone who applies will get the final itinerary in writing.",
    dayLabel: (n) => `Day ${n}`,
    pace: {
      id: "pace",
      title: "How the days are paced",
      blocks: [
        {
          list: [
            "Each day is planned around no more than two main blocks of activity, with time to rest. Most evenings are free. Under-18s go out only with a leader or an accompanying teacher.",
            "No shopping stops and no commercial shows.",
            "Two people to a room, with rooms assigned by gender.",
            "A private coach for travel inside each city.",
          ],
        },
      ],
    },
    cost: {
      id: "cost",
      title: "What it costs",
      blocks: [
        "We haven’t set the price yet. We’re still confirming which costs in China will be covered by the YES program and our hosts.",
        "You will pay for your own international flights, and we recommend booking them together with the group. Before anyone is asked to pay us, we’ll publish the price with a written list of what it includes and what it doesn’t.",
        "Registering interest is free.",
      ],
    },
  },

  pages: {
    "yes-visa": {
      metaTitle: "YES and visas | Serica",
      description:
        "What the Young Envoys Scholarship (YES) is, how our exchange fits into it, who can apply and how the visa works.",
      title: "YES and visas",
      lead: "We’re preparing an exchange connected with YES, a program supported by the Chinese government. Here is what YES is, who can apply and how the visa works.",
      sections: [
        {
          id: "what-is-yes",
          title: "What YES is",
          blocks: [
            "YES stands for Young Envoys Scholarship. It grew out of an invitation China made in November 2023 for 50,000 young Americans to visit on exchange and study programs. It now also welcomes young people from Europe and Australia. In September 2026 China announced a further invitation, to 100,000 young Americans over the next five years.",
            "The China Education Association for International Exchange (CEAIE) runs YES, with support from the Chinese government.",
            "“Scholarship” is part of the name. It doesn’t mean that each participant is given scholarship money.",
          ],
        },
        {
          id: "our-exchange",
          title: "How our exchange fits in",
          blocks: [
            "Our host universities in China plan to apply to YES for the group’s invitation letters, which CEAIE issues. Approval isn’t guaranteed. We’ll tell everyone who has applied as soon as we have an answer.",
            "Serica is a separate, private company. We don’t run YES, and we can’t approve an invitation letter or a visa.",
          ],
        },
        {
          id: "who-can-apply",
          title: "Who can apply",
          blocks: [
            {
              list: [
                "You’re 16 or older. Applicants aged 16 and 17 need written consent from a parent or guardian.",
                "You’re a citizen of the United States, a European country or Australia.",
                "YES generally accepts people aged 13 to 45. If you’re over 45, write to us first, because you may not be able to get an invitation letter.",
                "YES requires an accompanying guardian for participants under 18. We’ll explain the arrangements for this group in writing before you apply.",
              ],
            },
            "Chinese citizens can’t take part through YES, even if they study in the US. If you hold more than one nationality or aren’t sure where you stand, [write to us](/contact) before you apply.",
          ],
        },
        {
          id: "visa",
          title: "The visa",
          blocks: [
            "Whether you need a visa depends on your passport:",
            {
              list: [
                "US citizens need a Chinese visa. For this exchange it’s an F visa, the type China issues for exchanges, visits and study tours.",
                "Citizens of Australia and most European countries can visit China for an exchange of up to 30 days without a visa, on an ordinary passport, until December 31, 2028. [Check the embassy’s list of countries](https://us.china-embassy.gov.cn/eng/lsfw/zj/notice/202412/t20241224_11516392.htm). Bring your invitation letter, flight and hotel bookings to show at the border.",
              ],
            },
            "Under a [notice from the Chinese consulates in the US](https://chicago.china-consulate.gov.cn/eng/lsfw/tz/202605/t20260506_11904871.htm), applicants who hold an exclusive YES invitation letter issued by CEAIE can apply for a five-year, multiple-entry F visa, with the visa fee and the expedite fee waived.",
            "The embassy or consulate decides each application, and the rules can change. We’ll check the current rules before you apply and help you prepare the paperwork.",
            "If you need a visa, check your passport now. [The embassy asks for](https://us.china-embassy.gov.cn/eng/lsfw/zj/qz2021/202509/t20250920_11712385.htm) more than six months of validity and at least two blank visa pages. If you used to be a Chinese citizen and this is your first Chinese visa, you’ll also need your last Chinese passport and your naturalization certificate. Separate rules apply to children of Chinese origin born in the US.",
          ],
        },
        {
          id: "steps",
          title: "From registering to departure",
          blocks: [
            {
              steps: [
                {
                  title: "Register interest",
                  body: "Fill in the form. We’ll send you the dates, the price and an invitation to the information session.",
                },
                {
                  title: "Apply and confirm your place",
                  body: "You’ll get the itinerary, the price and the participation agreement in writing before you decide.",
                },
                {
                  title: "Invitation letter",
                  body: "Our host university in China applies for your YES invitation letter.",
                },
                {
                  title: "Visa",
                  body: "If you need a visa, you apply for it with the letter. We help with the paperwork.",
                },
                {
                  title: "Briefing and departure",
                  body: "Participants and parents join a briefing before the trip, and then the group travels to China.",
                },
              ],
            },
          ],
        },
        {
          id: "sources",
          title: "Official information",
          blocks: [
            {
              list: [
                "[The YES program’s own website](https://www.youthlink.cn/)",
                "[YES introduction on the Chinese Embassy’s website](https://us.china-embassy.gov.cn/eng/lxfw/studyinchina/youngenvoys/202501/t20250104_11527008.htm)",
                "[YES visa notice from the Chinese Consulate General in Chicago](https://chicago.china-consulate.gov.cn/eng/lsfw/tz/202605/t20260506_11904871.htm)",
                "[Visa-free entry: questions and answers from the Chinese Embassy](https://us.china-embassy.gov.cn/eng/lsfw/zj/notice/202412/t20241224_11516392.htm)",
                "[Visa documents, from the Chinese Embassy](https://us.china-embassy.gov.cn/eng/lsfw/zj/qz2021/202509/t20250920_11712385.htm)",
                "[Xinhua on the invitation to 100,000 young Americans](https://english.news.cn/20260924/7943c9a7f4014961aa08dccba3a12d84/c.html)",
              ],
            },
          ],
        },
      ],
    },

    safety: {
      metaTitle: "Safety and support | Serica",
      description:
        "Leaders, rooms, insurance, emergencies and the current US travel advisory for China: the safety plan for Serica’s spring 2027 exchange.",
      title: "Safety and support",
      lead: "This is our plan for the spring 2027 group. Families will get the final version, with names and phone numbers, before departure.",
      sections: [
        {
          id: "leaders",
          title: "Who travels with the group",
          blocks: [
            {
              list: [
                "One leader from the US and one from China stay with the group for the whole trip.",
                "Leaders will pass a background check and complete training before departure.",
                "Leaders will take a roll call every day.",
                "Families will have an emergency number that is answered 24 hours a day.",
              ],
            },
          ],
        },
        {
          id: "under-18",
          title: "Participants under 18",
          blocks: [
            "Participants aged 16 and 17 need written consent from a parent or guardian. They will room separately from adults, and rooms are assigned by gender.",
            "Participants under 18 may not go out on their own in China. In free time, a leader or an accompanying teacher goes with them.",
            "YES requires an accompanying guardian for participants under 18. We’ll explain the arrangements for this group in writing before you apply.",
          ],
        },
        {
          id: "health",
          title: "Insurance and health",
          blocks: [
            "We plan to insure every participant for accidents, medical care and emergency evacuation for the full stay in China. The final policy sets the exact cover, limits and exclusions.",
            "Before the trip we’ll ask about medical conditions, medication, allergies and diet, so that leaders and hosts can plan for them. Some medicines that are legal in the US are restricted in China. Check with your doctor, and with us, before you pack them.",
          ],
        },
        {
          id: "emergencies",
          title: "If something goes wrong",
          blocks: [
            {
              steps: [
                {
                  title: "A leader stays with the participant",
                  body: "The other leader looks after the rest of the group.",
                },
                {
                  title: "We get help",
                  body: "In China the emergency numbers are 120 for an ambulance, 110 for the police and 119 for the fire service.",
                },
                {
                  title: "We call the family",
                  body: "We contact the parents or the emergency contact you gave us, and keep them informed.",
                },
                {
                  title: "We bring in the insurer and the embassy",
                  body: "We contact the insurer about care or evacuation. When consular help is needed, we help you reach your own country’s embassy or consulate in China.",
                },
              ],
            },
          ],
        },
        {
          id: "phones",
          title: "Phones and internet",
          blocks: [
            "Many apps that Americans use every day, including Google, Instagram and WhatsApp, are blocked on ordinary Chinese networks. Ask your phone company how your plan works in China. Set up WeChat before you leave, so that your family and the leaders can reach you.",
          ],
        },
        {
          id: "advisory",
          title: "The US travel advisory for China",
          blocks: [
            "The US Department of State rates mainland China Level 2, “Exercise increased caution.” On October 19, 2026 it added an indicator for the risk of wrongful detention. It warns that local laws may be enforced arbitrarily, and that people may be stopped from leaving China without a fair and transparent legal process.",
            "The State Department says some people may face a higher risk. They include Americans of Chinese descent, people involved in business disputes, and people with current or past ties to the US government, military, intelligence agencies or law enforcement. If this describes you or your child, please weigh it before you apply.",
            "We wrote this summary in December 2026. [Read the current advisory on travel.state.gov](https://travel.state.gov/en/international-travel/travel-advisories/china.html) before you decide.",
            "What we’ll do:",
            {
              list: [
                "Follow the advisory in the months before the trip and tell every family if it changes.",
                "Ask US citizens to enroll in the State Department’s free [Smart Traveler Enrollment Program](https://mytravel.state.gov/s/step), and help them do it.",
                "Explain Chinese laws that visitors can break without meaning to. The briefing covers photographing military or police sites, flying drones, joining protests and posting online.",
                "If a change affects the trip, explain to families what we plan to do and what their options are.",
              ],
            },
          ],
        },
      ],
    },

    faq: {
      metaTitle: "Questions and answers | Serica",
      description:
        "Age, nationality, cost, passports, food, phones and payments: common questions about Serica’s 14-day exchange in China.",
      title: "Questions and answers",
      lead: "If your question isn’t here, [write to us](/contact).",
      sections: [
        {
          id: "who",
          title: "Who is it for?",
          blocks: [
            "Mainly US college students and other young people, aged 16 and up. High school students who are 16 or 17 can apply with written consent from a parent or guardian.",
          ],
        },
        {
          id: "nationality",
          title: "Do I have to be a US citizen?",
          blocks: [
            "No, but nationality matters. YES is open to citizens of the United States, European countries and Australia. Chinese citizens can’t take part through YES, even if they study in the US.",
          ],
        },
        {
          id: "games",
          title: "Do I need to know Go or chess?",
          blocks: [
            "The Go and Chinese chess lessons start from the basics. If you already play chess, you can help teach it.",
          ],
        },
        {
          id: "language",
          title: "Do I need to speak Chinese?",
          blocks: [
            "No. Chinese classes are part of the program, and a leader from China travels with the group the whole time. Classes, talks and visits will be in English or interpreted into English.",
          ],
        },
        {
          id: "cost",
          title: "How much does it cost?",
          blocks: [
            "We haven’t set the price yet. We’ll publish it in writing, with a list of what’s included, before anyone is asked to pay. You will pay for your own international flights.",
          ],
        },
        {
          id: "scholarship",
          title: "Will I receive a scholarship?",
          blocks: [
            "Please don’t count on one. “Scholarship” is part of the YES program’s name, and we can’t promise money to individual participants.",
          ],
        },
        {
          id: "dates",
          title: "When does it start?",
          blocks: [
            "Early April or early May 2027. The exact dates depend on our host universities. [Register interest](form) and we’ll write to you when they’re set.",
          ],
        },
        {
          id: "summer",
          title: "Is there a summer program?",
          blocks: [
            "We’re looking at one for summer 2027. Choose it on the form, and we’ll write to you if it goes ahead.",
          ],
        },
        {
          id: "passport",
          title: "What about my passport and visa?",
          blocks: [
            "US citizens need a valid passport and a Chinese visa. To apply, your passport must have more than six months of validity left and at least two blank visa pages. Citizens of Australia and most European countries can currently visit for up to 30 days without a visa. See [YES and visas](/yes-visa#visa).",
          ],
        },
        {
          id: "flights",
          title: "How do I book my flights?",
          blocks: [
            "You pay for your own international flights. We recommend booking together, into Shanghai and home from Chengdu, so that everyone travels as one group. We’ll send the flight details once the dates are set. Please don’t buy a ticket before we confirm the dates in writing.",
          ],
        },
        {
          id: "going-out",
          title: "Can participants under 18 go out on their own?",
          blocks: ["No. A leader or an accompanying teacher goes with them, including in free time."],
        },
        {
          id: "food",
          title: "What if I have allergies or a special diet?",
          blocks: [
            "Tell us before the trip and we’ll pass it on to the hosts and restaurants. Sichuan dishes in Chengdu can be made less spicy.",
          ],
        },
        {
          id: "phone",
          title: "Will my phone work?",
          blocks: [
            "Usually yes, if your plan includes roaming in China, but many US apps are blocked on local networks. See [Phones and internet](/safety#phones).",
          ],
        },
        {
          id: "payments",
          title: "How do people pay for things in China?",
          blocks: [
            "Mostly with Alipay or WeChat Pay on their phones. Install one, and link a bank card, before you leave home. We’ll go through it at the briefing.",
          ],
        },
        {
          id: "stay",
          title: "Can I stay in China after the program?",
          blocks: [
            "No. The program is planned as a round trip, and everyone flies back to the US with the group. The program ends when the group is back in the US.",
          ],
        },
        {
          id: "certificate",
          title: "Do I get a certificate?",
          blocks: [
            "Yes. Participants who complete the program receive a certificate at the closing ceremony. It isn’t college credit.",
          ],
        },
        {
          id: "credit",
          title: "Do I get college credit?",
          blocks: [
            "We don’t offer credit. If you think your school might, ask your academic adviser before the trip.",
          ],
        },
      ],
    },

    about: {
      metaTitle: "About us | Serica",
      description:
        "Serica LLC is an American company that organizes exchanges between young people in the United States and China.",
      title: "About Serica",
      lead: "Serica LLC is an American company that organizes exchanges between young people in the United States and China. We took our name from a Roman word for the land that silk came from.",
      sections: [
        {
          id: "what-we-do",
          title: "What we do",
          blocks: [
            "We run the American side of the exchange. We hold information sessions, select participants, prepare them and their families, and send a US leader with the group. Our hosts in China arrange the classes, campus visits and local activities.",
          ],
        },
        {
          id: "hosts",
          title: "Our hosts in China",
          blocks: [
            `${hosts.shanghai?.en ?? "A university in Shanghai"} ${hosts.shanghai ? "hosts" : "is expected to host"} the Shanghai part of the program. The plan includes a board games day, scent workshops and calligraphy classes with its students.`,
            hosts.hangzhou
              ? `${hosts.hangzhou.en} hosts two days in Hangzhou.`
              : "In Hangzhou the group will spend two days with a host university. We name a host here only once it’s confirmed.",
          ],
        },
        {
          id: "independence",
          title: "Our relationship to YES",
          blocks: [
            "Serica is a private company. We are not part of the US or Chinese government, and we don’t run YES. Our host universities in China plan to apply to YES for this exchange. [Read more about YES](/yes-visa).",
          ],
        },
      ],
    },

    contact: {
      metaTitle: "Information session and contact | Serica",
      description: "How to hear about Serica’s information session for students and parents, and how to reach us.",
      title: "Information session and contact",
      lead: "Register interest to get an invitation to the information session, or write to us with a question.",
      sections: [
        {
          id: "session",
          title: "Information session",
          blocks: [
            "We’ll hold a session for students and parents before applications open. We’ll go through the itinerary, the price, YES and visas, and safety, and leave time for questions.",
            "We haven’t set the date yet. [Fill in the interest form](form) and we’ll email you an invitation. If you’re under 18, please add a parent’s email address.",
          ],
        },
        {
          id: "email",
          title: "Email",
          blocks: [
            `Write to [${site.email}](mailto:${site.email}) in English or Chinese. Please don’t send passport scans or medical details by email.`,
          ],
        },
        {
          id: "schools",
          title: "Teachers and schools",
          blocks: [
            "If you’d like us to talk to your students or your school, write to us with the school’s name, the age of the students and a few dates that suit you.",
          ],
        },
      ],
    },

    privacy: {
      metaTitle: "Privacy | Serica",
      description: "What information Serica collects through this website and the interest form, and what we do with it.",
      title: "Privacy",
      lead: "Last updated December 27, 2026.",
      sections: [
        {
          id: "website",
          title: "This website",
          blocks: [
            "This website doesn’t set cookies, run analytics or ask you to create an account. Like most websites, the service that hosts it may keep short technical logs, such as IP addresses, to keep the site running and secure.",
          ],
        },
        {
          id: "form",
          title: "The interest form",
          blocks: [
            "The form runs on Google Forms. It asks for your name, your email address, whether you’re a student, parent or teacher, and which program interests you. You can also give a phone number or WeChat ID, your school, a parent’s email address, the activities that interest you most and a question.",
            "We use this to send you information about the program and to answer you. We don’t sell it. Google also handles the data under [its own privacy policy](https://policies.google.com/privacy).",
          ],
        },
        {
          id: "minors",
          title: "Under 18",
          blocks: [
            "If you’re under 18, please ask a parent to read this page and add their email address to the form. The form isn’t meant for children under 13.",
          ],
        },
        {
          id: "sensitive",
          title: "Passport and health information",
          blocks: [
            "We don’t ask for passport or health information on this website or in the interest form. If you apply later, we’ll tell you in writing what we need, why we need it and who will see it.",
          ],
        },
        {
          id: "choices",
          title: "Your choices",
          blocks: [
            `You can ask to see, correct or delete your information, or to stop hearing from us, at any time. Write to [${site.email}](mailto:${site.email}).`,
          ],
        },
      ],
    },

    terms: {
      metaTitle: "Website terms | Serica",
      description: "The terms that apply to using sericausa.com.",
      title: "Website terms",
      lead: "Last updated December 27, 2026. These terms cover this website. They are not the agreement for joining a trip.",
      sections: [
        {
          id: "information",
          title: "Information on this site",
          blocks: [
            "This site describes a program that is still being prepared. Dates, visits, hosts and prices may change. Nothing here is an offer or a promise of a place, an invitation letter or a visa.",
          ],
        },
        {
          id: "joining",
          title: "Joining a program",
          blocks: [
            "Registering interest doesn’t reserve a place and doesn’t commit you or us. If you’re accepted, you’ll receive a separate written participation agreement. That agreement, and not this website, will set out the terms of the trip.",
          ],
        },
        {
          id: "links",
          title: "Links to other sites",
          blocks: [
            "We link to government sites, Google Forms and other pages that we don’t control. Their owners are responsible for what they say.",
          ],
        },
        {
          id: "content",
          title: "Our content",
          blocks: [
            "You’re welcome to share links to this site. Please ask before you copy our text, drawings or logo for other uses.",
          ],
        },
        {
          id: "contact",
          title: "Questions",
          blocks: [`Write to [${site.email}](mailto:${site.email}).`],
        },
      ],
    },

    refunds: {
      metaTitle: "Refunds | Serica",
      description: "Serica isn’t taking payments yet. How refund terms will work for the spring 2027 exchange.",
      title: "Refunds",
      lead: "Last updated December 27, 2026. We aren’t taking any payments yet, and registering interest is free.",
      sections: [
        {
          id: "before-you-pay",
          title: "Before you pay",
          blocks: [
            "You’ll receive a written participation agreement before any payment. It will set out the price, the payment dates and the refund terms, including what happens if:",
            {
              list: [
                "you withdraw",
                "your invitation letter or visa isn’t approved",
                "we change the dates or cancel the program",
              ],
            },
            "Read it with your family before you sign. We’ll publish the refund terms on this page when applications open.",
          ],
        },
        {
          id: "flights",
          title: "International flights",
          blocks: [
            "The rules of the airline or ticket seller apply to changes and refunds. We recommend booking a round trip together with the group. Please wait to book until we’ve confirmed the dates in writing.",
          ],
        },
        {
          id: "scams",
          title: "If someone asks you for money",
          blocks: [
            `Nobody should be asking you to pay for this program now. If someone does, don’t pay, and tell us at [${site.email}](mailto:${site.email}).`,
          ],
        },
      ],
    },
  },
};

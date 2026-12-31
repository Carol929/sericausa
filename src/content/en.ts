import { hosts, site } from "@/site";
import type { Content } from "./types";

const shanghaiHost = hosts.shanghai?.en ?? "a university in Shanghai";
const chengduHost = hosts.chengdu?.en ?? "a university in Chengdu";
const hangzhouHost = hosts.hangzhou?.en ?? "a university in Hangzhou";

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
    tagline: "Young people from the US and China, learning side by side.",
    independence:
      "Serica LLC is a private company registered in the United States. We are not part of the US or Chinese government, and we do not run the YES program.",
    emailLabel: "Questions?",
    columns: [
      {
        title: "The exchange",
        links: [
          { label: "Program", href: "/program" },
          { label: "YES and visas", href: "/yes-visa" },
          { label: "Safety", href: "/safety" },
          { label: "FAQ", href: "/faq" },
        ],
      },
      {
        title: "Serica",
        links: [
          { label: "About us", href: "/about" },
          { label: "Contact", href: "/contact#email" },
          { label: "Teachers and schools", href: "/contact#schools" },
          { label: "Information session", href: "/contact#session" },
        ],
      },
    ],
    rights: "© 2026 Serica LLC. All rights reserved.",
  },
  notFound: {
    title: "This page doesn’t exist",
    body: "The address may have changed, or it was typed incorrectly.",
    home: "Go to the home page",
  },

  kinds: {
    campus: "Campus",
    youth: "Student exchange",
    culture: "Hands-on culture",
    science: "Science and technology",
    city: "City life",
  },

  days: [
    {
      city: "shanghai",
      title: "Arrive in Shanghai",
      body: "We meet you at the airport and check in together. Over your first dinner in China you get to know the group, and the leaders go over safety and the two weeks ahead.",
      plan: [
        { time: "Afternoon", what: "Land at Shanghai Pudong, where we meet you and take a private coach to the hotel." },
        { time: "Evening", what: "Your first dinner together. The leaders go over safety and the two weeks ahead, then it’s an early night to get over the flight." },
      ],
    },
    {
      city: "shanghai",
      title: "Meet the host university",
      kinds: ["campus", "youth"],
      body: `Opening ceremony at ${hosts.shanghai?.en ?? "our host university"}, then a look around campus. You and the Chinese students tell each other about yourselves and your hometowns, and the day ends with a welcome dinner.`,
      plan: [
        { time: "Morning", what: `Opening ceremony at ${hosts.shanghai?.en ?? "our host university"}, then a look around campus.` },
        { time: "Afternoon", what: "Get to know the Chinese students you’ll spend the week with. Everyone talks about themselves and their hometown." },
        { time: "Evening", what: "Welcome dinner." },
      ],
    },
    {
      city: "shanghai",
      title: "Sharing traditions",
      kinds: ["youth", "culture"],
      body: "Chinese students teach you something of theirs, and you teach them something of yours. You might try on hanfu, traditional Chinese dress, learn Go or Chinese chess, then show them how you play chess at home. The university will settle the exact activities.",
      plan: [
        { time: "Morning", what: "Chinese students lead the way. You might try on hanfu, traditional Chinese dress, and find out what the collar, sash and patterns mean, or learn Go or Chinese chess. The university will settle the exact activities." },
        { time: "Afternoon", what: "Your turn to teach. Show them how you play chess at home, or share a hobby or a tradition of your own." },
        { time: "Evening", what: "Free time." },
      ],
      art: "hanfu",
    },
    {
      city: "shanghai",
      title: "Make a scented sachet",
      kinds: ["culture", "science"],
      body: "In the morning, see AI help design a perfume, then mix a bottle of your own. In the afternoon, learn about China’s long incense tradition, smell your way through the spices and herbs, and make a sachet to take home.",
      plan: [
        { time: "Morning", what: "A day about scent at the university’s own fragrance and cosmetics department. Find out how a modern perfume is put together, see a demonstration of AI perfume design, and mix a bottle of your own." },
        { time: "Afternoon", what: "Lunch with Chinese students in the campus dining hall. Then learn about China’s incense tradition, get to know the spices and herbs, and make a scented sachet to take home." },
        { time: "Evening", what: "Free time." },
      ],
      art: "sachet",
    },
    {
      city: "shanghai",
      title: "Calligraphy and the pipa",
      kinds: ["culture", "youth"],
      body: "Pick up some everyday Chinese and write characters with a brush. Then hear the pipa, a four-stringed lute, played up close and try it yourself. You’ll also meet student clubs that practice traditional arts.",
      plan: [
        { time: "Morning", what: "A Chinese lesson and a calligraphy lesson. Pick up some everyday phrases, then write characters with a brush." },
        { time: "Afternoon", what: "Hear the pipa, a four-stringed lute, played up close, learn the basic finger movements and try it yourself. Student clubs show you Peking opera and other traditional arts, and you can join in." },
        { time: "Evening", what: "Move to a hotel in central Shanghai." },
      ],
      art: "pipa",
    },
    {
      city: "shanghai",
      title: "Exploring Shanghai",
      kinds: ["city"],
      body: "Ancient Chinese art at Shanghai Museum East, then the Sihang Warehouse memorial and a walk along Suzhou Creek. In the evening, see the lights on the Bund and around Yu Garden.",
      plan: [
        { time: "Morning", what: "Shanghai Museum East, for ancient bronzes, ceramics, painting and calligraphy." },
        { time: "Afternoon", what: "The Sihang Warehouse memorial, on the site of a famous stand in the 1937 battle for the city, then a walk along Suzhou Creek to Waibaidu Bridge." },
        { time: "Evening", what: "The Bund, where century-old buildings face the towers across the river, then the old town around Yu Garden, lit up for the night." },
      ],
    },
    {
      city: "hangzhou",
      title: "High-speed rail to Hangzhou",
      kinds: ["science", "city"],
      body: "Find your way around a huge station, hear how China built its high-speed network, and be in Hangzhou in about an hour. In the afternoon we plan to visit the board games museum at the Hangzhou Go and chess center, where the Asian Games held its Go, Chinese chess and chess events.",
      plan: [
        { time: "Morning", what: "See how a huge station works, then take a high-speed train to Hangzhou. On the way, hear how the network was built and how it changed the way people live and travel. It takes about an hour." },
        { time: "Afternoon", what: "We plan to visit the board games museum at the Hangzhou Go and chess center, where the Hangzhou Asian Games held its Go, Chinese chess and chess events." },
        { time: "Evening", what: "Free time." },
      ],
    },
    {
      city: "hangzhou",
      title: "West Lake, silk and tea",
      kinds: ["culture", "city"],
      body: "Walk the Su Causeway across West Lake, then see how silk is made at the China National Silk Museum. In the afternoon, visit the China National Tea Museum and a Longjing tea garden, and sit down for a cup.",
      plan: [
        { time: "Morning", what: "Walk the Su Causeway across West Lake, past arched bridges with hills behind them. Then see how silk goes from cocoon to cloth at the China National Silk Museum." },
        { time: "Afternoon", what: "The China National Tea Museum and a Longjing tea garden. Learn how the leaves are picked and pan-dried, then sit down for a cup." },
        { time: "Evening", what: "Free time." },
      ],
      art: "lake",
    },
    {
      city: "hangzhou",
      title: "A slow morning and a campus visit",
      kinds: ["campus"],
      body: "Sleep in, or spend the morning as you like. In the afternoon we plan to visit a university campus in Hangzhou and see where Chinese students study and live.",
      plan: [
        { time: "Morning", what: "Nothing planned. Sleep in, or take it easy." },
        { time: "Afternoon", what: "We plan to visit a university campus in Hangzhou and see where Chinese students study and live." },
        { time: "Evening", what: "Free time." },
      ],
    },
    {
      city: "chengdu",
      title: "Teahouses and Sichuan opera",
      kinds: ["culture", "city"],
      body: "Fly to Chengdu, about three hours, and settle into the Heming Teahouse, which opened in 1923. Learn to drink from a lidded bowl, the way locals do. In the evening we plan to see Sichuan opera and its face changing.",
      plan: [
        { time: "Morning", what: "Fly to Chengdu, about three hours." },
        { time: "Afternoon", what: "The Heming Teahouse in People’s Park has been open since 1923. Learn to drink tea from a lidded bowl and see how people in Chengdu spend an afternoon." },
        { time: "Evening", what: "We plan to see Sichuan opera and its face changing, where a performer’s painted mask switches in a blink. It may move to another night in Chengdu." },
      ],
      art: "opera",
    },
    {
      city: "chengdu",
      title: "A day with giant pandas",
      kinds: ["science"],
      body: "Start early at the Chengdu Research Base of Giant Panda Breeding, watching the pandas eat bamboo, climb and play. In the afternoon, visit the panda museum, learn how they live and are protected, and help make their food.",
      plan: [
        { time: "Morning", what: "Reach the Chengdu Research Base of Giant Panda Breeding as it opens, when the pandas are most active, and watch them eat bamboo, climb and play." },
        { time: "Afternoon", what: "Visit the panda museum with a guide to learn how pandas live, what they eat, and how they’re bred and protected. You can even look at panda droppings to see how they digest bamboo. Then help make panda food." },
        { time: "Evening", what: "Free time." },
        { time: "Note", what: "Everyone follows the base’s rules and stays at a safe distance, so there’s no touching or holding the pandas. The base will confirm the final activities." },
      ],
      art: "panda",
    },
    {
      city: "chengdu",
      title: "Chinese medicine at a university",
      kinds: ["campus", "culture"],
      body: `We plan to visit ${chengduHost}, with its campus and museum. Get to know common herbs, find out how Chinese medicine turns up in everyday life, and try an activity with the students.`,
      plan: [
        { time: "Morning", what: `We plan to visit ${chengduHost}, with its campus and museum, and get to know common herbs and the ideas behind Chinese medicine.` },
        { time: "Afternoon", what: "A hands-on Chinese medicine activity with the students, chosen by the university." },
        { time: "Evening", what: "Free time." },
      ],
    },
    {
      city: "chengdu",
      title: "Mahjong and a farewell",
      kinds: ["culture", "youth"],
      body: "Learn where mahjong comes from and how it’s played in Sichuan, then sit down for a few games, with no money involved. If you know American mahjong, show us the difference. The closing ceremony and dinner are in the evening, and you get your certificate.",
      plan: [
        { time: "Morning", what: "A mahjong class. Learn where the game comes from and what the tiles mean, then play Sichuan mahjong, which uses just 108 tiles, four to a table. If you know American mahjong, show us how the two differ. No money is involved." },
        { time: "Afternoon", what: "Chengdu Museum, for the story of the city, or a look around Chunxi Road and Taikoo Li, its busiest shopping streets." },
        { time: "Evening", what: "Closing ceremony and farewell dinner, where you get your certificate." },
      ],
      art: "tea",
    },
    {
      city: "chengdu",
      title: "Fly home",
      body: "We take the group to the airport in Chengdu for the flight home. Flights to the US usually connect through another city.",
      plan: [
        { time: "Morning", what: "We take the group to the airport for the flight home. Flights to the US usually connect through another city." },
      ],
    },
  ],

  cities: {
    shanghai: {
      name: "Shanghai",
      otherName: "上海",
      nights: "6 nights",
      host: `Host university: ${shanghaiHost}`,
      summary:
        "Make a scented sachet, write with a brush and try the pipa alongside Chinese students, then see the museums, the Bund and the old town.",
    },
    hangzhou: {
      name: "Hangzhou",
      otherName: "杭州",
      nights: "3 nights",
      host: `Planned visit: ${hangzhouHost}`,
      arrive: "About 1 hour by train from Shanghai",
      summary:
        "Arrive by high-speed train, walk along West Lake, see how silk is made, drink Longjing tea in a tea garden, and visit a university campus.",
    },
    chengdu: {
      name: "Chengdu",
      otherName: "成都",
      nights: "4 nights",
      host: `Planned visit: ${chengduHost}`,
      arrive: "About 3 hours by air from Hangzhou",
      summary:
        "Lidded bowls of tea, Sichuan opera, mahjong and giant pandas, and a visit to a university to learn about Chinese medicine.",
    },
  },

  home: {
    metaTitle: "Serica | US–China youth exchange, spring 2027",
    description:
      "A 14-day exchange in Shanghai, Hangzhou and Chengdu for US college students and young people aged 16 and up. Make a scented sachet, try the pipa, see Sichuan opera and spend a day with giant pandas.",
    title: ["See China", "through its students"],
    lead: "A 14-day exchange in Shanghai, Hangzhou and Chengdu for US college students and other young people aged 16 and up.",
    price: { amount: "$2,399", unit: "/ person", label: "Spring 2027", note: "International flights extra" },
    itineraryLink: "Days and price",
    facts: [
      { label: "Length", value: "14 days, 13 nights" },
      { label: "When", value: "Early April or early May 2027" },
      { label: "Group", value: "About 30 people" },
      { label: "Who it’s for", value: "US college students and other eligible young people, 16 and up" },
    ],
    why: {
      title: "Why Serica",
      items: [
        {
          title: "Real time with Chinese students",
          body: "Take classes, eat lunch and spend whole days on campus together, and see what student life is like on the other side.",
        },
        {
          title: "Learn by doing",
          body: "Make a sachet, mix a perfume, write with a brush and taste Longjing tea where it grows.",
        },
        {
          title: "It goes both ways",
          body: "You’ll learn about China, and you’ll share your own hobbies, traditions and hometown in return.",
        },
        {
          title: "Organized with care",
          body: "One leader from the US and one from China stay with the group in China. We plan to insure every participant there, and families get a briefing before departure.",
        },
      ],
    },
    board: {
      title: "Fourteen days, one at a time",
      label: "Draft itinerary, one marker for each day",
      hint: "Each number is one day of the trip. Pick one to see the plan.",
      day: (n, city) => `Day ${n}, ${city}`,
      previous: "Previous day",
      next: "Next day",
      note: "This is a draft. The final itinerary will be confirmed after you sign up.",
    },
    experiences: {
      title: "Things you’ll get to try",
      lead: "Many of these are hands-on. They’re the plan so far, and the final itinerary will be confirmed after you sign up.",
      previous: "Scroll left",
      next: "Scroll right",
      items: [
        {
          art: "sachet",
          city: "shanghai",
          name: "Make a scented sachet",
          body: "Smell your way through traditional spices and herbs, pick the ones you like, and make a sachet to take home.",
          alt: "A red embroidered sachet hanging from a knotted cord, with star anise and cinnamon beside it",
        },
        {
          art: "perfume",
          city: "shanghai",
          name: "Mix your own perfume",
          body: "See AI help design a scent, find out how a modern perfume is put together, then blend a bottle of your own.",
          alt: "A glass bottle of amber perfume, with a formula of dots and fine lines rising above it",
        },
        {
          art: "pipa",
          city: "shanghai",
          name: "Try the pipa",
          body: "Hear this four-stringed lute played up close, then pluck a few notes yourself.",
          alt: "A pipa leaning to one side, its strings still moving",
        },
        {
          art: "hanfu",
          city: "shanghai",
          name: "Put on hanfu",
          body: "Try traditional Chinese dress, find out what the collar, sash and patterns mean, and take photos with Chinese students.",
          alt: "A pale green hanfu robe with a red sash, hanging from a wooden rod",
        },
        {
          art: "go",
          city: "shanghai",
          name: "Trade skills with students",
          body: "Learn Go or Chinese chess from Chinese students, and teach them something you love.",
          alt: "The corner of a Go board after five moves",
        },
        {
          art: "lake",
          city: "hangzhou",
          name: "West Lake, silk and tea",
          body: "Walk by the lake, see how silk is woven, and drink Longjing tea in a tea garden.",
          alt: "A round silk fan painted with West Lake, a bridge and a pagoda, next to a cup of green tea",
        },
        {
          art: "opera",
          city: "chengdu",
          name: "Sichuan opera",
          body: "Watch performers switch from one painted face to another in the turn of a head.",
          alt: "A red and white Sichuan opera face under a headdress with colored pompoms",
        },
        {
          art: "tea",
          city: "chengdu",
          name: "Teahouses and mahjong",
          body: "Settle into an old teahouse, learn to drink from a lidded bowl, and join a table for mahjong.",
          alt: "A covered tea bowl on a teahouse table, next to two mahjong tiles",
        },
        {
          art: "panda",
          city: "chengdu",
          name: "Giant pandas",
          body: "Watch them eat and climb, learn how they live, and help make their food.",
          alt: "A giant panda sitting in a bamboo grove, eating bamboo",
        },
      ],
    },
    citiesTitle: "Three cities in 14 days",
    money: {
      title: "Price and creator scholarships",
      lead: "This is what we plan to cover. We’ll publish the final list and the refund terms in writing before applications open.",
      included: {
        title: "Planned to be included",
        list: [
          "13 nights in shared hotel rooms",
          "Meals in the itinerary",
          "High-speed train, flight and airport transfers in China",
          "Classes, tickets and workshops",
          "Medical and accident insurance in China",
          "Two leaders and help before you go",
        ],
        not: "Not included: international flights, your passport and any visa costs, personal spending and phone roaming.",
        more: "See what the price covers",
      },
      awards: {
        title: "Serica creator scholarships",
        body: "Film the exchange as you see it. There are eight scholarships for making videos, and each gives back 10% of the price.",
        items: [
          { amount: "$239.90", name: "Exchange vlog, 5 available" },
          { amount: "$239.90", name: "Most-watched videos, 3 available" },
          { amount: "$479.80", name: "Most you can get, with one of each" },
        ],
        note: "Conditions apply, and not everyone will get one.",
        more: "Read the rules",
      },
    },
    campus: {
      title: "Time on campus, and a certificate",
      lead: "Universities in China host or plan to receive the group. They’ll confirm the dates and activities.",
      items: [
        {
          tag: "Shanghai, host university",
          title: hosts.shanghai?.en ?? "A university in Shanghai",
          body: "Take classes with Chinese students, visit the fragrance and cosmetics department, and try hanfu, calligraphy and the pipa.",
        },
        {
          tag: "Chengdu, planned visit",
          title: hosts.chengdu?.en ?? "A university in Chengdu",
          body: "See the campus and its museum, get to know common herbs, and talk with students about Chinese medicine.",
        },
        {
          tag: "When you finish",
          title: "University certificate",
          body: `Participants who complete the program receive a certificate from ${shanghaiHost}. It shows that you took part. It isn’t a degree or college credit.`,
        },
      ],
      more: "About our hosts",
    },
    parents: {
      title: "For parents",
      items: [
        {
          title: "Two leaders for the whole trip",
          body: "One leader from the US and one from China stay with the group from arrival in Shanghai until the program in China ends. They look after daily life, activities and safety.",
        },
        {
          title: "Insurance in China",
          body: "We plan to insure every participant for accidents, medical care and emergency evacuation while in China. The final policy sets the exact cover.",
        },
        {
          title: "Participants aged 16 and 17",
          body: "A parent or guardian must agree in writing. Under-18s will room separately from adults, and go out only with a leader or an accompanying teacher. We’ll give parents the guardianship plan in writing before applications open.",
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
          title: "Being arranged",
          rows: [
            { label: "Campus activities", value: "Dates and classes with the host universities" },
            ...(hosts.hangzhou ? [] : [{ label: "Hangzhou campus visit", value: "We’ll name the university once the visit is confirmed" }]),
            { label: "Museums and workshops", value: "Bookings and times" },
            { label: "Hotels and travel", value: "Hotels, trains, flights and city transport in China" },
            { label: "Participants under 18", value: "Who the accompanying guardians are and what they do" },
          ],
        },
        {
          title: "To be announced",
          rows: [
            { label: "Dates", value: "Early April or early May 2027, to be agreed with the host universities" },
            { label: "Full price list and refund terms", value: "Published before applications open" },
            { label: "When applications open", value: "We’ll email everyone who has registered" },
            { label: "Invitation letters", value: "Our hosts in China apply for these through [YES](/yes-visa), and approval isn’t guaranteed" },
          ],
        },
      ],
    },
    closing: {
      title: "Hear from us when dates are set",
      body: "Leave your email and we’ll send you the dates, news of when applications open and an invitation to the information session.",
      email: "Prefer email? Write to",
      more: "For parents and schools",
    },
  },

  program: {
    metaTitle: "Program and itinerary | Serica",
    description:
      "The draft day-by-day itinerary for Serica’s spring 2027 exchange: sachet making and pipa in Shanghai, West Lake and tea in Hangzhou, Sichuan opera and pandas in Chengdu.",
    title: "14 days in Shanghai, Hangzhou and Chengdu",
    lead: "Six nights in Shanghai, three in Hangzhou and four in Chengdu, from sachet making and pipa with Chinese students to Sichuan opera and giant pandas.",
    draft:
      "This is a draft. The final itinerary will be confirmed after you sign up, and you’ll get it in writing before departure. We’re still agreeing dates and visits with our hosts, so the order or a particular visit may change.",
    dayLabel: (n) => `Day ${n}`,
    jump: {
      label: "On this page",
      links: [
        { label: "14 days", href: "/program#itinerary" },
        { label: "Pace, rooms and meals", href: "/program#pace" },
        { label: "What the price covers", href: "/program#included" },
        { label: "Creator scholarships", href: "/program#scholarship" },
        { label: "Safety", href: "/safety" },
      ],
    },
    pace: {
      id: "pace",
      title: "How the days are paced",
      blocks: [
        {
          list: [
            "The 14 days and 13 nights are the time in China. Flights from the US to Shanghai usually land the next day, so allow for travel time when you ask for time off. We’ll confirm it once the flights are set.",
            "Each day is planned around no more than two main blocks of activity, with time to rest. Most evenings are free. Under-18s go out only with a leader or an accompanying teacher.",
            "No required shopping stops.",
            "The plan is to stay near the host university for the first four nights in Shanghai and in the city center for the last two, then near West Lake in Hangzhou and in the center of Chengdu.",
            "Most meals are shared with the group. Sichuan food is spicy, so we’ll ask restaurants in Chengdu to go easy on the chili.",
            "Two people to a room, with rooms assigned by gender.",
            "We arrange group travel inside each city, by private coach or metro.",
          ],
        },
      ],
    },
    cost: {
      id: "cost",
      title: "What it costs",
      blocks: [
        {
          rows: [
            {
              label: "Price",
              value: "$2,399 per person for spring 2027. International flights aren’t included.",
            },
            {
              label: "International flights",
              value: "The whole group plans to take the same flights, seated together where possible. We expect you to pay the airline or ticket agent directly.",
            },
            { label: "Registering interest", value: "Free, and it doesn’t commit you to anything." },
          ],
        },
        "Nobody will be asked to pay before applications open. See [what the price covers](/program#included).",
      ],
    },
    included: {
      id: "included",
      title: "What the price covers",
      blocks: [
        { price: { amount: "$2,399", unit: "/ person", label: "Spring 2027", note: "International flights extra" } },
        {
          panels: [
            {
              title: "Planned to be included",
              rows: [
                { label: "Hotels", value: "13 nights in shared rooms, with 6 in Shanghai, 3 in Hangzhou and 4 in Chengdu" },
                { label: "Meals", value: "The ones in the itinerary, with a welcome dinner and a farewell dinner" },
                { label: "Travel in China", value: "The high-speed train to Hangzhou, the flight to Chengdu, group travel in each city and airport transfers" },
                { label: "Activities", value: "Planned classes, visits, tickets and workshops, such as the panda day, Sichuan opera and mahjong" },
                { label: "Insurance", value: "Planned cover for accidents, medical care and emergency evacuation while in China" },
                { label: "Support", value: "Two leaders, a briefing before you go, help with your visa documents and a certificate" },
              ],
            },
            {
              title: "Not included",
              list: [
                "International flights, which you pay for directly with the airline or ticket agent.",
                "Your passport, and any visa costs.",
                "Personal spending, such as shopping, snacks and anything you arrange yourself.",
                "Phone costs, such as roaming.",
              ],
            },
          ],
        },
        "The participation agreement will set out exactly what’s covered, and we’ll publish it before applications open. It will also say which meals are included each day, the baggage allowance on the flight inside China, what a single room costs, when payments and any deposit are due, and the minimum group size.",
      ],
    },
    scholarship: {
      id: "scholarship",
      title: "Creator scholarships: film the exchange as you see it",
      blocks: [
        "We’re offering eight creator scholarships for spring 2027. Each one gives you back 10% of the price, which is $239.90. They reward making videos, and they aren’t based on grades or financial need. You can get one of each kind, for up to $479.80 back, and we pay it within 30 days after the program ends. Conditions apply, and not everyone will get one.",
        {
          panels: [
            {
              tag: "5 available",
              title: "Exchange vlog",
              amount: "$239.90",
              list: [
                "For the first five participants to pay.",
                "Film a vlog about the exchange during the trip, and post it on your own TikTok or Instagram.",
                "Give Serica permission to show it on this website.",
              ],
            },
            {
              tag: "3 available",
              title: "Most-watched videos",
              amount: "$239.90",
              list: [
                "Open to everyone in the group.",
                "We count the views 15 days after the program ends. Every trip video you’ve posted by then counts, so you can also post after you get home.",
                "The three participants with the most views get one each.",
              ],
            },
          ],
        },
        "Tell it honestly, in your own way. You don’t have to say anything positive to qualify. The US Federal Trade Commission expects you to say clearly in the video that Serica is giving you money back, or might.",
        "Ask people before you film them, and don’t share your live location. Participants under 18 need a parent’s or guardian’s written consent to film, to post and to let us use the video.",
        "TikTok, Instagram and similar apps may not work on local networks in mainland China. Check whether [roaming](/safety#phones) works for you, or post when you’re back in the US.",
        "Before applications open we’ll publish the detailed rules: how we decide who paid first, what happens if someone drops out, how views are checked, how ties are settled, how long videos stay up and how we may use them.",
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
            "“Scholarship” is part of the name. It doesn’t mean that each participant is given scholarship money. We’re applying to YES for invitation letters only. Serica’s own creator scholarships are separate, and you can [read the rules here](/program#scholarship).",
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
                "YES generally accepts people aged 13 to 45, mainly students, young scholars and young professionals. If you’re over 45, write to us first, because you may not be able to get an invitation letter.",
                "YES requires accompanying guardians for participants under 18, one for every five to ten of them. A guardian can hold any nationality and must be no older than 65. We plan for our leaders or accompanying staff to take this role, and we’ll give parents the details and the consent forms in writing before applications open. [Parents don’t travel with the group](/faq#parents).",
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
                  title: "Information session and application",
                  body: "Come to the [information session](/contact#session), read the itinerary, the price and the participation agreement, and then decide whether to apply. See [what you’ll need](/yes-visa#documents).",
                },
                {
                  title: "We review your application",
                  body: "We check it against the requirements and write to you with the result.",
                },
                {
                  title: "Sign the agreement and pay",
                  body: "Sign once you’ve read it and are happy with it. If you’re under 18, read it with a parent or guardian. Payments follow the schedule in the agreement.",
                },
                {
                  title: "Invitation letter and visa",
                  body: "Our host university in China applies for your YES invitation letter, and CEAIE decides. If you need a visa, you apply for it with the letter, and we help with the paperwork.",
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
          id: "documents",
          title: "What you’ll need when you apply",
          blocks: [
            "Our host university uses these details to apply to YES for your invitation letter. We’ll ask for them only when you apply. The [interest form](form) doesn’t ask for passport details, so for now this list is just to help you prepare.",
            {
              rows: [
                { label: "About you", value: "Your name as it appears in your passport, your Chinese name if you have one, gender, date of birth, nationality, the country and state you live in, and your email address" },
                { label: "School or work", value: "What you do now, such as high school student or undergraduate, the full name of your school or employer, whether it’s public or private, what type of school it is, and your field of study" },
                { label: "Passport and visa", value: "Your passport number and its expiration date, the type of visa you plan to apply for, and the Chinese embassy or consulate where you’ll apply" },
                { label: "Visiting China", value: "Whether this is your first visit" },
              ],
            },
            "YES asks the host university to enter complete details for everyone in the group at least 30 days before the group arrives in China. Our own deadline will be earlier, and we’ll announce it when applications open, so please get your passport ready in good time.",
            "We fill in the arrival date and the length of stay for the whole group.",
            "Please don’t send passport details through the interest form or by ordinary email. Before we collect any of this, we’ll tell you in writing what it’s for, how to send it and who will receive it.",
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
                "One leader from the US and one from China stay with the group from arrival in Shanghai until the program in China ends. They look after daily life, activities and safety.",
                "The whole group plans to take the same flights. The program ends when everyone is back in the US.",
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
            "YES requires accompanying guardians for participants under 18, one for every five to ten of them, and no guardian may be older than 65. We plan for our leaders or accompanying staff to take this role and will keep to that ratio. Before applications open, we’ll tell parents in writing who the guardians are, what they’re responsible for and who is with participants on the international flights, and we’ll send the consent forms. [Parents don’t travel with the group](/faq#parents).",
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
                  title: "The leaders step in",
                  body: "They see what the participant needs, make sure someone stays with them, and arrange care for them and activities for the rest of the group.",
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
            "Many apps that Americans use every day, including Google, Instagram and WhatsApp, may not work on local networks in mainland China. Ask your phone company how your plan works in China. Set up WeChat before you leave, so that your family and the leaders can reach you.",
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
          id: "experience",
          title: "Do I need experience for the cultural activities?",
          blocks: [
            "No. Sachet making, calligraphy, the pipa, mahjong and the rest all start from the basics. If you have a skill or hobby of your own, you’re welcome to share it.",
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
            "$2,399 per person for spring 2027. International flights aren’t included.",
            "The price is planned to include hotels, meals in the itinerary, group travel inside China, planned tickets and activities, and insurance for the stay in China. Personal spending, and passport or visa costs, are extra. See [what the price covers](/program#included).",
          ],
        },
        {
          id: "scholarship",
          title: "Are there scholarships?",
          blocks: [
            "Yes. For spring 2027 we’re offering eight creator scholarships. Each one gives you back 10% of the price, which is $239.90:",
            {
              list: [
                "Exchange vlog: five go to the first five participants to pay, who film a vlog during the trip and post it on their own TikTok or Instagram.",
                "Most-watched videos: three go to the participants whose trip videos have the most views 15 days after the program ends. Videos you post after you get home count too.",
              ],
            },
            "You can get one of each, for up to $479.80 back, paid within 30 days after the program ends. They reward making videos, and they aren’t based on grades or financial need. [Read the full rules](/program#scholarship).",
            "The money comes from Serica, not from YES. “Scholarship” is part of the YES program’s name, and it doesn’t mean that each participant is given money.",
          ],
        },
        {
          id: "dates",
          title: "When does it start?",
          blocks: [
            "Early April or early May 2027. The exact dates depend on our host universities. The 14 days are the time in China, so allow extra for the flights. [Register interest](form) and we’ll write to you when they’re set.",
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
            "US citizens need a valid passport and a Chinese visa. To apply, your passport must have more than six months of validity left and at least two blank visa pages. Citizens of Australia and most European countries can currently visit for up to 30 days without a visa. See [YES and visas](/yes-visa#visa), and [what you’ll need when you apply](/yes-visa#documents).",
          ],
        },
        {
          id: "flights",
          title: "How do I book my flights?",
          blocks: [
            "The whole group plans to take the same flights, into Shanghai and home from Chengdu, seated together where possible. You pay for your own ticket, and we expect that payment to go straight to the airline or ticket agent. We’ll send the flights, the fare and how to pay once the dates are set. Please don’t buy a ticket before we confirm the dates in writing.",
          ],
        },
        {
          id: "going-out",
          title: "Can participants under 18 go out on their own?",
          blocks: ["No. A leader or an accompanying teacher goes with them, including in free time."],
        },
        {
          id: "parents",
          title: "Can a parent come along?",
          blocks: [
            "Places are for participants only, and parents don’t travel with the group. If a parent wants to be in China at the same time, they arrange their own visa, flights, hotel and plans. We can’t help with their visa or book rooms for them, and we aren’t responsible for their trip.",
          ],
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
            "Usually yes, if your plan includes roaming in China, but many US apps may not work on local networks. See [Phones and internet](/safety#phones).",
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
          title: "Can I stay longer instead of flying home with the group?",
          blocks: [
            "No. The program is planned as a round trip, and everyone flies back to the US with the group. You can’t leave partway through or change your return flight.",
          ],
        },
        {
          id: "certificate",
          title: "Do I get a certificate?",
          blocks: [
            `Yes. Participants who complete the program receive a certificate from ${shanghaiHost} at the closing ceremony. It isn’t a degree or college credit.`,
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
            {
              panels: [
                {
                  tag: "In the US",
                  title: "The Serica team",
                  list: [
                    "Plans the program, holds information sessions and selects participants",
                    "Prepares participants and their families, and helps with visa documents",
                    "Sends a US leader with the group and keeps in touch with parents",
                  ],
                },
                {
                  tag: "In China",
                  title: "Our host universities",
                  list: [
                    "Run the classes, campus visits and time with Chinese students",
                    "Apply for the YES invitation letters",
                    "Issue the certificate at the end",
                  ],
                },
              ],
            },
            "Participants and parents will get the leaders’ names and emergency numbers before departure.",
          ],
        },
        {
          id: "hosts",
          title: "Our hosts in China",
          blocks: [
            {
              panels: [
                {
                  tag: "Shanghai, host university",
                  title: hosts.shanghai?.en ?? "A university in Shanghai",
                  list: [
                    "A look around campus, with Chinese and calligraphy lessons",
                    "Perfume, AI scent design and sachet making",
                    "Hanfu, Go and chess, the pipa and student clubs",
                  ],
                },
                {
                  tag: "Chengdu, planned visit",
                  title: hosts.chengdu?.en ?? "A university in Chengdu",
                  list: ["The campus and its museum", "Common herbs and a hands-on Chinese medicine activity", "Time with local students"],
                },
              ],
            },
            hosts.hangzhou
              ? `In Hangzhou we plan to visit ${hosts.hangzhou.en}.`
              : "In Hangzhou we plan to tour a university campus. We’ll name the university once the visit is confirmed.",
            "The universities will confirm the dates and activities.",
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
      lead: "Last updated December 30, 2026.",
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
            "The form runs on Google Forms. It asks for your name, your email address, whether you’re a student, parent or teacher, the participant’s age range, and which program interests you. If the participant is under 18, it also asks for a parent’s or guardian’s email address. You can also give a phone number or WeChat ID, your school, the participant’s nationality, when you’d like to travel, the activities that interest you most and a question.",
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
            "We don’t ask for passport numbers, passport scans or health information on this website or in the interest form. If you apply later, we’ll tell you in writing what we need, why we need it and who will see it.",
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
      lead: "Last updated December 30, 2026. These terms cover this website. They are not the agreement for joining a trip.",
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
            "Registering interest doesn’t reserve a place and doesn’t commit you or us. If you’re accepted, you’ll receive a separate written participation agreement. We’ll publish the text before applications open. The agreement you sign, and not this website, will set out the terms of the trip.",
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
      lead: "Last updated December 30, 2026. We aren’t taking any payments yet, and registering interest is free.",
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
            "The rules of the airline or ticket seller apply to changes and refunds. The whole group plans to take the same flights, and we expect you to pay the airline or ticket agent directly. Please wait to book until we’ve confirmed the dates in writing.",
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

export interface Testimonial {
  id: number;
  project: string;
  sqft: string;
  author?: string;
  quote: string;
  strengths?: { title: string; desc: string }[];
}

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    project: "Raheja Artesia, Worli", //[cite: 1]
    sqft: "3300 Sft", //[cite: 1]
    quote: "We are delighted to recommend the consultancy services of Tejas Mehta, whose expertise in the construction sector proved invaluable in building my new home. Following a referral from my cousin, we engaged Tejas's services, and he promptly demonstrated his ability to secure cost-effective deals and provide innovative solutions. His team's efficiency and commitment ensured the project's timely completion within budget. We highly recommend Tejas Mehta's consultancy services to anyone seeking professional guidance in their construction projects.", //[cite: 1]
  },
  {
    id: 2,
    project: "India Bulls Blu, Worli", //[cite: 1]
    sqft: "5500 Sft", //[cite: 1]
    author: "Aniruddha Dange",
    quote: "Having Tejas was very useful during the planning and execution of our house interior work. Tejas comes with the relevant experience and that helped in cutting down the cost, time and hassle in such a large project. Prashant who is part of his team was very efficient in sorting things at the ground level with the developers' team. Highly recommend him and his team.", //[cite: 1]
  },
  {
    id: 3,
    project: "Ahuja Tower, Prabhadevi", //[cite: 1]
    sqft: "4000 Sft", //[cite: 1]
    quote: "I recently had the pleasure of working with AnalytIQ for our Ahuja Tower Residence. Experience with their team was exceptional, and I would highly recommend their services to anyone seeking reliable and efficient auditing solutions while building homes, offices, or doing up interiors.", //[cite: 1]
    strengths: [
      { title: "Professionalism", desc: "The audit team demonstrated exceptional professionalism, expertise, and courtesy throughout." },
      { title: "Timeliness", desc: "Completed the audit ahead of schedule despite complex multi-team engagement." },
      { title: "Attention to Detail", desc: "Identified key areas for improvement, enabling us to strengthen internal controls." },
      { title: "Communication", desc: "Regular updates and clear explanations facilitated seamless collaboration." }, //[cite: 1]
    ],
  },
  {
    id: 4,
    project: "India Bulls Blu, Worli", //[cite: 1]
    sqft: "5000 Sft", //[cite: 1]
    author: "Proud Homeowner", //[cite: 1]
    quote: "Working with AnalytIQ has been an absolute pleasure! We engaged them to manage the interior design project for our new residence, and the results were beyond our expectations. From the very first meeting, their team showcased professionalism, attention to detail, and a clear understanding of our vision. They managed every aspect seamlessly, keeping the process stress-free with transparent communication.", //[cite: 1]
  },
  {
    id: 5,
    project: "Beaumonte Tower, Prabhadevi", //[cite: 1]
    sqft: "2800 Sft", //[cite: 1]
    quote: "We appointed AnalytIQ for our home renovation project in August 2023. We’ve been very happy with their service and would highly recommend them to anyone. For a layman like me, it was very helpful to have AnalytIQ on our side to guide and protect us against unscrupulous contractors. They worked in a nice non-confrontational manner based on data and records.", //[cite: 1]
    strengths: [
      { title: "Integrity", desc: "Protected client interests and guided decisions against unscrupulous vendors." },
      { title: "PMC Expertise", desc: "Thorough management of timeliness, costs, and quality alongside architects." },
      { title: "Amiable Approach", desc: "Data-driven, non-confrontational, and completely transparent collaboration." }, //[cite: 1]
    ],
  },
  {
    id: 6,
    project: "Viraj Tower", //[cite: 1]
    sqft: "3500 Sft", //[cite: 1]
    quote: "I personally believe getting home interiors done is one of the most painful experiences in life. However, we were lucky enough that a colleague suggested AnalytIQ. Tejas bhai and team helped visualising and mapping every stage prior to hitting ground, bringing certainty to an unorganised process. Absolute expert support on value engineering and vendor management—handed over a plug and play house.", //[cite: 1]
  },
  {
    id: 7,
    project: "Crystal, Malabar Hill", //[cite: 1]
    sqft: "6000 Sft", //[cite: 1]
    quote: "I would like to express my deepest appreciation to Mr. Tejas Mehta and his team at AnalytIQ PMC Services for their exemplary project management services in my recent home project. Their professionalism was unparalleled; they provided a systematic approach, reducing financial risks, and optimizing my time by coordinating seamlessly between all parties as a crucial link.", //[cite: 1]
  },
];
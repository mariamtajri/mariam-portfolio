import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Calendar, MapPin } from 'lucide-react';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { useThemeColors } from '../../hooks/useThemeColors';

const Experience = () => {
  const { isDarkMode } = useDarkMode();
  const themeColors = useThemeColors();
  const experiences = [
    {
      title: "Deal Sourcing & Startup Analysis Extern",
      company: "HP",
      location: "Remote",
      period: "April 2026 - August 2026",
      description: [
        "Screened 2 early-stage startups for partnership and investment, and wrote 4 briefs synthesizing market research and competitive analysis for internal stakeholders",
        "Presented findings and translated complex financial and technical data for non-specialist audiences",
        "Used AI tools to turn complex financial and technical data into clear takeaways for non-specialist audiences",
      ]
    },
    {
      title: "Legislative Director",
      company: "Office of Senator Saba Rahimi (ASUCD Senate)",
      location: "Davis, CA",
      period: "November 2026 - Present",
      description: [
        "Research and draft 4 pieces of legislation on student basic needs, transparency, and affordability, and recommend each to the Senate",
        "Track the Senate agenda in Excel across weekly meetings and brief the senator on each item's impact",
        "Coordinate with student groups to gather input that shapes each bill",
      ]
    },
    {
      title: "Junior Consultant",
      company: "Davis Consulting Group",
      location: "Davis, CA",
      period: "September 2026 - Present",
      description: [
        "Partnered with four teammates on a VeChain client case, analyzing market size and financials in Excel",
        "Co-created the slide deck and delivered a mock client presentation",
      ]
    },
    {
      title: "Externship",
      company: "PwC Foundation with Bridge Homes",
      location: "Remote",
      period: "June 2026 - August 2026",
      description: [
        "Analyzed investment groups and competitors in the single-family rental market to identify trends",
        "Developed recommendations to improve marketing onboarding and resident experience",
        "Presented findings to PwC professionals",
      ]
    },
    {
      title: "Marketing & Social Board",
      company: "Davis Women in Business",
      location: "Davis, CA",
      period: "March 2026 - Present",
      description: [
        "Run marketing and social for a club with 100+ person meetings, managing a 2,000+ follower Instagram account and the website",
        "Organize guest speakers and Davis alumni for professional development workshops and help run the OWN IT conference",
      ]
    },
    {
      title: "Analyst",
      company: "Finance & Investment Club",
      location: "Davis, CA",
      period: "March 2026 - Present",
      description: [
        "Completed analyst training in financial modeling and valuation",
        "Helped fundraise $10k+ to launch the Franklin Templeton Bloomberg Lab at the UC Davis library",
        "Attended workshops and coffee chats with finance professionals and networked with UC Davis alumni",
      ]
    },
    {
      title: "Policy Advocate",
      company: "CAIR CA",
      location: "Sacramento, CA",
      period: "April 2026",
      description: [
        "Led a meeting with legislative staff at Muslim Day at the Capitol, making the case for AB 2017 (Eid state holidays) and SB 998 (Disability Discrimination Prevention Coordinator); both became law in 2026",
        "Handled sensitive constituent and organizational matters with discretion and wrote correspondence and briefs",
      ]
    },
    {
      title: "AI Model Trainer",
      company: "Handshake",
      location: "Remote",
      period: "March 2026 - Present",
      description: [
        "Evaluate and annotate 10+ AI-generated responses per week for accuracy, tone, and quality",
        "Identify patterns in model behavior and write structured feedback that guides iterative training improvements",
        "Aligned every evaluation with project guidelines to keep feedback consistent and precise",
      ]
    },
    {
      title: "E-Commerce Associate & Website Manager",
      company: "Asma & Shumaila - Ethnic Clothing Brand",
      location: "Fremont, CA",
      period: "March 2021 - June 2024",
      description: [
        "Helped launch and manage an online store contributing to 20,000+ global sales",
        "Analyzed customer engagement data to guide content strategy and grew the Instagram audience to 110,000+ followers",
      ]
    },
    {
      title: "Research Intern",
      company: "Stanford Medicine",
      location: "Palo Alto, CA",
      period: "April 2024 - June 2025",
      description: [
        "Collected and analyzed experimental data in Excel to uncover trends and validate hypotheses",
        "Delivered 2 presentations of quantitative findings to cardiovascular research specialists",
        "Reviewed literature on emerging technologies to recommend promising research approaches",
      ]
    },
    {
      title: "Project Intern",
      company: "Girls Who Code",
      location: "Davis, CA",
      period: "October 2024 - January 2025",
      description: [
        "Collaborated on an AI-driven fashion recommendation system, applying programming to turn user data into personalized suggestions",
        "Analyzed user preferences and built trend-based recommendation logic to improve how the system matched products to users",
      ]
    },
    {
      title: "VP of Digital Marketing",
      company: "ReKompile",
      location: "San Jose, CA",
      period: "August 2023 - June 2024",
      description: [
        "Developed and executed digital marketing strategies to increase brand visibility and customer engagement",
        "Analyzed performance metrics to refine content strategy and maximize audience reach",
        "Collaborated with creative leadership to align branding with market trends and customer preferences",
      ]
    },
    {
      title: "Private Tutor",
      company: "Math Ahead",
      location: "Fremont, CA",
      period: "July 2020 - May 2024",
      description: [
        "Delivered one-on-one and small-group tutoring in mathematics tailored to individual learning needs",
        "Developed strong communication, leadership, and instructional skills",
      ]
    },
  ];

  return (
    <section id="experience" className="py-8 relative" style={{
      background: themeColors.background.sections?.experience || themeColors.background.gradient,
      transition: 'background 0.3s ease-in-out'
    }}>
      {/* Subtle gradient overlay for top edge blending */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: '60px',
          background: isDarkMode
            ? `linear-gradient(180deg, ${themeColors.background.gradientEnd} 0%, transparent 100%)`
            : `linear-gradient(180deg, ${themeColors.colors.pink[25]} 0%, transparent 100%)`,
          zIndex: 1
        }}
      />
      {/* Subtle gradient overlay for bottom edge blending to white divider */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: '60px',
          background: isDarkMode
            ? `linear-gradient(180deg, transparent 0%, ${themeColors.background.gradientEnd} 100%)`
            : `linear-gradient(180deg, transparent 0%, ${themeColors.colors.white} 100%)`,
          zIndex: 1
        }}
      />
      <div className="container mx-auto px-6 relative" style={{ zIndex: 2 }}>
        <h2 className="text-4xl font-bold text-center mb-6" style={{ color: isDarkMode ? themeColors.colors.white : themeColors.colors.pink[500] }}>Experience</h2>

        <div className="max-w-4xl mx-auto space-y-4">
          {experiences.map((exp, index) => (
            <Card key={index} className="border-2 border-pink-100 dark:border-gray-700 hover:border-pink-200 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-lg bg-white/95 dark:bg-gray-800/95">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl" style={{ color: isDarkMode ? themeColors.colors.pink[300] : themeColors.colors.pink[400] }}>{exp.title}</CardTitle>
                    <p className="text-lg font-semibold text-gray-700 dark:text-gray-400 mt-1">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-1">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{exp.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-2">
                <ul className="space-y-1">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-2" style={{ color: themeColors.primary }}>•</span>
                      <span className="text-sm" style={{ color: isDarkMode ? themeColors.colors.dark[200] : themeColors.colors.dark[600] }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

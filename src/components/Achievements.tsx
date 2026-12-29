import { Section } from "@/components/Section"

const achievements = [
  "I have successfully held and completed over 5 Cohorts of the 100 Days LinkedIn Consistency and Strategy Challenge.",
  "I have held the hands of about 85 people to build a personal brand on LinkedIn.",
  "I am currently on a 1000-Day Consistency Challenge on LinkedIn.",
]

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <div className="editorial-group">
        <ul>
          {achievements.map((achievement) => (
            <li key={achievement}>{achievement}</li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

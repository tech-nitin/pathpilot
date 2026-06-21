import { Brain, Target, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: Brain,
    number: "01",
    title: "Enter Internship Details",
    description:
      "Provide information like stipend, company type, work mode and learning opportunities.",
  },

  {
    icon: Target,
    number: "02",
    title: "Smart Evaluation",
    description:
      "PathPilot analyzes the internship using weighted scoring algorithms.",
  },

  {
    icon: TrendingUp,
    number: "03",
    title: "Actionable Recommendations",
    description:
      "Receive clear suggestions instead of confusing static outputs.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-6 pb-10">
      <div className="mb-16 text-center">
        <p className="mb-3 text-sm font-semibold tracking-widest text-violet-400">
          HOW IT WORKS
        </p>

        <h2
className="
relative
text-5xl
font-bold
"
>

<span
className="
absolute
left-1/2
top-1/2
-translate-x-1/2
-translate-y-1/2
h-20
w-60
rounded-full
bg-violet-600/20
blur-3xl
"
/>

<span className="relative">
Three Simple Steps
</span>

</h2>
        <p className="mx-auto mt-4 max-w-2xl text-gray-400">
          Make better internship decisions in less than a minute.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <Card key={step.title} className="group relative p-8">
              <span className="absolute right-8 top-8 text-5xl font-bold text-white/10">
                {step.number}
              </span>

              <div className="mb-6 w-fit rounded-2xl bg-violet-500/10 p-4 transition duration-300 group-hover:scale-110">
                <Icon className="h-6 w-6 text-violet-400" />
              </div>

              <h3 className="mb-4 text-2xl font-semibold">{step.title}</h3>

              <p className="text-gray-400">{step.description}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

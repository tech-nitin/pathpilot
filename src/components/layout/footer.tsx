import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="mt-32 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          {/* Left */}

          <div>
            <h3 className="text-3xl font-bold">PathPilot</h3>

            <p className="mt-3 max-w-md text-gray-400">
              A career decision-support tool that helps students evaluate
              internships using actionable recommendations instead of guesswork.
            </p>
          </div>

          {/* Right */}

          <div className="space-y-3">
            <p className="font-semibold">Nitin Rathore</p>

            <div className="flex items-center gap-2 text-gray-400">

              <a
  href="mailto:nitinrathore56654@gmail.com"
  className="
  inline-flex

  items-center

  gap-2

  rounded-xl

  border

  border-white/10

  px-4

  py-2

  transition-all

  duration-300

  hover:border-violet-500

  hover:bg-white/5
  "
>

  <Mail size={18} />

  <span>nitinrathore56654@gmail.com</span>

</a>

{/* <a
  href="mailto:nitinrathore56654@gmail.com"
  target="_blank"
>
  Email Me
</a> */}

<a
  href="https://github.com/tech-nitin"
  target="_blank"
>
  GitHub
</a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            className="text-violet-400 transition hover:text-violet-300"
          >
            Built for Digital Heroes
          </a>
        </div>
      </div>
    </footer>
  );
}

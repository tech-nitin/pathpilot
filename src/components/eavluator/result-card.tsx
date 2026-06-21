"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

type Props = {
  result: {
    score: number;
    verdict: string;
    pros: string[];
    cons: string[];
    action: string;
  };
};

export default function ResultCard({ result }: Props) {
  return (
    <div className="mt-10 grid gap-6 grid-cols-1 lg:grid-cols-2">

      {/* Score */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >

        <Card className="h-full p-8">

          <div className="flex flex-col gap-8 sm:flex-row">

            {/* Score Circle */}

            <div
              className="
              flex
              h-36
              w-36
              items-center
              justify-center
              rounded-full
              bg-gradient-to-br
              from-violet-500
              to-blue-500
              p-2
              "
            >

              <div
                className="
                flex
                h-full
                w-full
                flex-col
                items-center
                justify-center
                rounded-full
                bg-[#050816]
                "
              >

                <h2 className="text-5xl font-bold">

                  {result.score}

                </h2>

                <p className="text-gray-400">

                  /100

                </p>

              </div>

            </div>

            <div>

              <p className="mb-2 text-sm text-gray-400">

                Overall Verdict

              </p>

              <h3
                className="
                text-3xl
                font-bold
                text-violet-400
                "
              >

                {result.verdict}

              </h3>

            </div>

          </div>

        </Card>

      </motion.div>

      {/* Strengths */}

      <Card className="p-8">

        <h3 className="mb-6 text-2xl font-bold">

          ✅ Strengths

        </h3>

        <div className="space-y-4">

          {result.pros.map((item) => (

            <div
              key={item}
              className="
              rounded-xl
              border
              border-green-500/20
              bg-green-500/10
              px-4
              py-3
              "
            >

              {item}

            </div>

          ))}

        </div>

      </Card>

      {/* Considerations */}

      <Card className="p-8">

        <h3 className="mb-6 text-2xl font-bold">

          ⚠️ Things To Consider

        </h3>

        <div className="space-y-4">

          {result.cons.map((item) => (

            <div
              key={item}
              className="
              rounded-xl
              border
              border-yellow-500/20
              bg-yellow-500/10
              px-4
              py-3
              "
            >

              {item}

            </div>

          ))}

        </div>

      </Card>

      {/* Action */}

      <Card className="p-8">

        <h3 className="mb-6 text-2xl font-bold">

          🎯 Suggested Action

        </h3>

        <div
          className="
          rounded-2xl
          border
          border-violet-500/20
          bg-violet-500/10
          p-6
          "
        >

          <p className="text-lg text-violet-300">

            {result.action}

          </p>

        </div>

      </Card>

    </div>
  );
}
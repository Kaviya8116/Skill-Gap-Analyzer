import { PieChart, Pie, Cell, ResponsiveContainer, Label } from "recharts";

interface SkillGaugeProps {
  score: number;
}

export function SkillGauge({ score }: SkillGaugeProps) {
  const data = [
    { name: "Score", value: score },
    { name: "Remaining", value: 100 - score },
  ];

  let color = "hsl(var(--primary))";
  if (score >= 80) color = "hsl(142, 71%, 45%)"; // Green
  else if (score >= 60) color = "hsl(43, 96%, 56%)"; // Yellow
  else color = "hsl(0, 84%, 60%)"; // Red

  return (
    <div className="w-full h-[250px] relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={200}
            endAngle={-20}
            innerRadius={80}
            outerRadius={100}
            paddingAngle={0}
            dataKey="value"
            stroke="none"
            cornerRadius={10}
          >
            <Cell fill={color} style={{ filter: `drop-shadow(0px 4px 8px ${color}40)` }} />
            <Cell fill="hsl(var(--secondary))" />
            <Label
              content={({ viewBox: { cx, cy } }: any) => {
                return (
                  <g>
                    <text
                      x={cx}
                      y={cy - 5}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-display font-bold text-5xl fill-foreground"
                    >
                      {score}
                    </text>
                    <text
                      x={cx}
                      y={cy + 25}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="font-sans font-medium text-sm fill-muted-foreground uppercase tracking-widest"
                    >
                      Readiness
                    </text>
                  </g>
                );
              }}
            />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

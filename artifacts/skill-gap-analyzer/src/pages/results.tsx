import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { useGetAnalysis } from "@workspace/api-client-react";
import { ArrowLeft, CheckCircle2, XCircle, AlertTriangle, BookOpen, Clock, ExternalLink, Trophy, ShieldAlert, Sparkles, ChevronRight, Download, FileText, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { SkillGauge } from "@/components/skill-gauge";
import { cn } from "@/lib/utils";

export default function Results() {
  const params = useParams();
  const id = parseInt(params.id || "0");
  
  const { data, isLoading, error } = useGetAnalysis(id);

  if (isLoading) {
    return (
      <div className="container max-w-6xl mx-auto px-4 py-12 space-y-8">
        <div className="flex items-center gap-4 mb-8">
          <Skeleton className="w-10 h-10 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="w-48 h-8" />
            <Skeleton className="w-32 h-4" />
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <Skeleton className="h-[300px] rounded-3xl" />
          <Skeleton className="md:col-span-2 h-[300px] rounded-3xl" />
        </div>
        <Skeleton className="h-[400px] rounded-3xl" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container max-w-md mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-10 h-10 text-destructive" />
        </div>
        <h2 className="text-2xl font-bold mb-4">Analysis Not Found</h2>
        <p className="text-muted-foreground mb-8">We couldn't load this analysis report. It may have been deleted or the ID is incorrect.</p>
        <Link href="/">
          <Button className="w-full">Return Home</Button>
        </Link>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="flex-1 w-full bg-slate-50/50 dark:bg-background pb-24">
      {/* Header Bar */}
      <div className="bg-card border-b border-border sticky top-16 z-40">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="icon" className="rounded-full w-10 h-10 shrink-0 border-border/50">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl md:text-2xl font-bold font-display text-foreground tracking-tight flex items-center gap-2">
                Gap Analysis: <span className="text-primary">{data.jobRole}</span>
              </h1>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <FileText className="w-4 h-4" /> {data.fileName} • {new Date(data.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
          <Button variant="outline" className="rounded-full hidden md:flex">
            <Download className="w-4 h-4 mr-2" /> Export PDF
          </Button>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="container max-w-7xl mx-auto px-4 py-8 space-y-8"
      >
        {/* Top Row: Scores */}
        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <Card className="h-full rounded-3xl border-border/60 shadow-sm overflow-hidden bg-gradient-to-b from-card to-secondary/20">
              <CardHeader className="pb-0 text-center">
                <CardTitle className="font-display font-bold">Career Readiness</CardTitle>
                <CardDescription>Overall alignment with {data.jobRole}</CardDescription>
              </CardHeader>
              <CardContent className="pt-4 flex flex-col items-center justify-center">
                <SkillGauge score={data.careerReadinessScore} />
                <p className="text-center text-sm text-muted-foreground mt-2 max-w-[250px]">
                  {data.careerReadinessScore >= 80 ? "You're a strong candidate! Focus on minor gaps." : 
                   data.careerReadinessScore >= 50 ? "You have a solid foundation but need targeted upskilling." : 
                   "Significant gaps found. A dedicated learning plan is recommended."}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            <Card className="rounded-3xl border-border/60 shadow-sm flex flex-col">
              <CardHeader>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-2">
                  <Target className="w-5 h-5 text-blue-500" />
                </div>
                <CardTitle className="text-lg">Skill Match</CardTitle>
                <CardDescription>Hard & soft skills overlap</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-2xl">{data.matchPercentage}%</span>
                  <span className="text-muted-foreground self-end text-sm">Target: 80%+</span>
                </div>
                <Progress value={data.matchPercentage} className="h-3 bg-secondary" />
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-border/60 shadow-sm flex flex-col">
              <CardHeader>
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-2">
                  <ShieldAlert className="w-5 h-5 text-purple-500" />
                </div>
                <CardTitle className="text-lg">ATS Compatibility</CardTitle>
                <CardDescription>Format & Keyword score</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-2xl">{data.atsFeedback.score}/100</span>
                  <Badge variant={data.atsFeedback.score > 75 ? "default" : "destructive"} className="self-center">
                    {data.atsFeedback.score > 75 ? "Good" : "Needs Work"}
                  </Badge>
                </div>
                <Progress value={data.atsFeedback.score} className="h-3 bg-secondary" />
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Second Row: Skills Breakdown */}
        <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6">
          <Card className="rounded-3xl border-border/60 shadow-sm">
            <CardHeader className="bg-green-500/5 rounded-t-3xl border-b border-border/50">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <CardTitle className="text-lg">Matched Skills</CardTitle>
                <Badge variant="secondary" className="ml-auto">{data.matchedSkills.length}</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {data.matchedSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {data.matchedSkills.map(skill => (
                    <Badge key={skill} variant="outline" className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20 px-3 py-1 text-sm rounded-lg">
                      {skill}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground italic text-sm">No exact skill matches found.</p>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-border/60 shadow-sm">
            <CardHeader className="bg-destructive/5 rounded-t-3xl border-b border-border/50">
              <div className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-destructive" />
                <CardTitle className="text-lg">Missing Keywords</CardTitle>
                <Badge variant="secondary" className="ml-auto">{data.missingSkills.length}</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {data.missingSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {data.missingSkills.map(skill => (
                    <Badge key={skill} variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 px-3 py-1 text-sm rounded-lg">
                      {skill}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground italic text-sm">Great job! No major keywords missing.</p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Third Row: Skill Gaps Detail */}
        {data.skillGaps.length > 0 && (
          <motion.div variants={itemVariants}>
            <Card className="rounded-3xl border-border/60 shadow-sm overflow-hidden">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  Detailed Skill Gaps
                </CardTitle>
                <CardDescription>Areas to focus your learning on, prioritized by importance.</CardDescription>
              </CardHeader>
              <div className="divide-y divide-border/50">
                {data.skillGaps.map((gap, i) => (
                  <div key={i} className="p-6 flex flex-col md:flex-row md:items-center gap-4 hover:bg-muted/30 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="font-bold text-foreground text-lg">{gap.skill}</h4>
                        <Badge 
                          variant="outline" 
                          className={cn(
                            "rounded-full uppercase text-xs tracking-wider",
                            gap.priority === 'high' ? "bg-red-500/10 text-red-600 border-red-500/20" :
                            gap.priority === 'medium' ? "bg-orange-500/10 text-orange-600 border-orange-500/20" :
                            "bg-blue-500/10 text-blue-600 border-blue-500/20"
                          )}
                        >
                          {gap.priority} Priority
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-sm">{gap.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Fourth Row: AI Feedback & Action Verbs */}
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div variants={itemVariants} className="flex flex-col h-full">
            <Card className="rounded-3xl border-border/60 shadow-sm h-full flex flex-col bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2 text-primary">
                  <Sparkles className="w-5 h-5" />
                  AI Resume Feedback
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  {data.aiResumeFeedback.split('\n').map((paragraph, idx) => (
                    <p key={idx} className="text-foreground leading-relaxed">{paragraph}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col gap-6">
            <Card className="rounded-3xl border-border/60 shadow-sm flex-1">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-accent" />
                  Power Up Your Phrasing
                </CardTitle>
                <CardDescription>Replace weak verbs with these action-oriented alternatives.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {data.actionVerbSuggestions.map(verb => (
                    <Badge key={verb} variant="secondary" className="px-3 py-1.5 text-sm font-medium hover:bg-primary/20 transition-colors cursor-default rounded-lg border border-border">
                      {verb}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-border/60 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">ATS Issues</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {data.atsFeedback.issues.map((issue, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                      <span className="text-muted-foreground">{issue}</span>
                    </li>
                  ))}
                  {data.atsFeedback.issues.length === 0 && (
                    <p className="text-sm text-muted-foreground italic">No formatting issues detected.</p>
                  )}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Fifth Row: Learning Roadmap */}
        {data.learningRoadmap.length > 0 && (
          <motion.div variants={itemVariants}>
            <div className="mb-6 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/20">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold font-display">Personalized Learning Roadmap</h2>
                <p className="text-muted-foreground">Curated resources to close your skill gaps</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.learningRoadmap.map((course, idx) => (
                <Card 
                  key={idx} 
                  className="rounded-3xl border-border/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
                >
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <Badge variant="outline" className="bg-background rounded-full">
                        {course.level}
                      </Badge>
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-none rounded-full">
                        {course.skill}
                      </Badge>
                    </div>
                    
                    <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm mb-6 font-medium">
                      by {course.provider}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
                      <div className="flex items-center text-xs text-muted-foreground font-medium">
                        <Clock className="w-3.5 h-3.5 mr-1" /> {course.duration}
                      </div>
                      <a 
                        href={course.url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                      >
                        View Course <ChevronRight className="w-4 h-4 ml-0.5" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

      </motion.div>
    </div>
  );
}

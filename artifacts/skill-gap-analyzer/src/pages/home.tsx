import { useState, useCallback } from "react";
import { useLocation } from "wouter";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Sparkles, Target, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useListJobRoles, useAnalyzeResume } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function Home() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [file, setFile] = useState<File | null>(null);
  const [jobRole, setJobRole] = useState<string>("");

  const { data: jobRoles, isLoading: isLoadingRoles } = useListJobRoles();
  const { mutate: analyze, isPending } = useAnalyzeResume();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc']
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024, // 5MB
  });

  const handleAnalyze = () => {
    if (!file) {
      toast({ title: "Missing File", description: "Please upload a resume first.", variant: "destructive" });
      return;
    }
    if (!jobRole) {
      toast({ title: "Missing Job Role", description: "Please select a target job role.", variant: "destructive" });
      return;
    }

    analyze(
      { data: { file, jobRole } },
      {
        onSuccess: (result) => {
          toast({ title: "Analysis Complete!", description: "Redirecting to your dashboard..." });
          setLocation(`/results/${result.id}`);
        },
        onError: (error) => {
          toast({ 
            title: "Analysis Failed", 
            description: error.message || "An error occurred during analysis. Please try again.",
            variant: "destructive"
          });
        }
      }
    );
  };

  return (
    <div className="flex-1 w-full pb-20">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden flex justify-center border-b border-border/50">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-60 mix-blend-overlay dark:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/60 to-background pointer-events-none" />
        </div>

        <div className="container relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20 backdrop-blur-md">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Resume Analysis</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-foreground mb-6 leading-tight">
              Bridge the gap to your <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">dream career</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Upload your resume and select a target role. Our AI instantly analyzes your profile, uncovers missing skills, and creates a personalized learning roadmap to land the job.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Action Section */}
      <section className="container max-w-4xl mx-auto px-4 -mt-20 relative z-20">
        <Card className="p-8 md:p-12 shadow-2xl shadow-primary/5 border-border/60 bg-card/95 backdrop-blur-xl rounded-3xl">
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Left Col: Upload */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold font-display flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">1</div>
                  Upload Resume
                </h3>
                <p className="text-muted-foreground text-sm pl-10">PDF, DOC, or DOCX (Max 5MB)</p>
              </div>

              <div 
                {...getRootProps()} 
                className={cn(
                  "border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 group",
                  isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-secondary/30",
                  isDragReject && "border-destructive bg-destructive/5",
                  file && "border-green-500/50 bg-green-500/5"
                )}
              >
                <input {...getInputProps()} />
                <AnimatePresence mode="wait">
                  {!file ? (
                    <motion.div 
                      key="empty"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex flex-col items-center gap-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-background shadow-sm border border-border flex items-center justify-center group-hover:scale-110 transition-transform">
                        <UploadCloud className={cn("w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors")} />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Drag & drop your file here</p>
                        <p className="text-sm text-muted-foreground mt-1">or click to browse from your computer</p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="filled"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center gap-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground truncate max-w-[200px] mx-auto">{file.name}</p>
                        <p className="text-sm text-muted-foreground mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="mt-2 rounded-full h-8"
                        onClick={(e) => { e.stopPropagation(); setFile(null); }}
                      >
                        Change File
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Col: Role & Action */}
            <div className="space-y-6 flex flex-col">
              <div>
                <h3 className="text-xl font-bold font-display flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">2</div>
                  Select Target Role
                </h3>
                <p className="text-muted-foreground text-sm pl-10">What job are you aiming for?</p>
              </div>

              <div className="pl-10">
                <Select value={jobRole} onValueChange={setJobRole} disabled={isLoadingRoles}>
                  <SelectTrigger className="w-full h-14 rounded-xl text-base border-border bg-background focus:ring-primary/20">
                    <SelectValue placeholder={isLoadingRoles ? "Loading roles..." : "Select a job role..."} />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {jobRoles?.map((role) => (
                      <SelectItem key={role.id} value={role.title} className="py-3 cursor-pointer">
                        <div className="flex flex-col">
                          <span className="font-semibold">{role.title}</span>
                          <span className="text-xs text-muted-foreground truncate max-w-[250px]">{role.description}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="pl-10 mt-auto pt-8">
                <Button 
                  onClick={handleAnalyze}
                  disabled={isPending || !file || !jobRole}
                  className={cn(
                    "w-full h-14 text-lg font-semibold rounded-xl transition-all duration-300 shadow-xl",
                    isPending 
                      ? "bg-muted text-muted-foreground shadow-none"
                      : "bg-gradient-to-r from-primary to-accent hover:shadow-primary/25 hover:-translate-y-1 hover:brightness-110"
                  )}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-3 w-6 h-6 animate-spin" />
                      Analyzing Resume...
                    </>
                  ) : (
                    <>
                      Generate Gap Report <ArrowRight className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
                
                {isPending && (
                  <p className="text-xs text-center text-muted-foreground mt-4 animate-pulse">
                    This might take a few moments. Our AI is parsing skills, checking ATS compatibility, and building your roadmap.
                  </p>
                )}
              </div>
            </div>

          </div>
        </Card>
      </section>

      {/* Features grid */}
      <section className="container max-w-6xl mx-auto px-4 mt-32">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Target, title: "Precision Matching", desc: "We map your extracted skills directly against industry-standard requirements for your chosen role." },
            { icon: Sparkles, title: "AI Resume Feedback", desc: "Get actionable, intelligent suggestions to improve your phrasing and action verbs." },
            { icon: FileText, title: "ATS Optimization", desc: "Ensure your resume passes automated filters with keyword gap detection and format analysis." }
          ].map((feat, i) => (
            <div key={i} className="bg-card p-8 rounded-3xl border border-border/50 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <feat.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-lg font-bold font-display mb-3">{feat.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

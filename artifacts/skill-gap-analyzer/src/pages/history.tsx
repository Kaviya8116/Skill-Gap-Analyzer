import { useState } from "react";
import { Link } from "wouter";
import { format } from "date-fns";
import { Trash2, ExternalLink, Search, BarChart2 } from "lucide-react";
import { useListAnalyses, useDeleteAnalysis } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListAnalysesQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

export default function History() {
  const { data: analyses, isLoading } = useListAnalyses();
  const { mutate: deleteAnalysis, isPending: isDeleting } = useDeleteAnalysis();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const filteredAnalyses = analyses?.filter(a => 
    a.jobRole.toLowerCase().includes(search.toLowerCase()) || 
    a.fileName.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = () => {
    if (deleteId === null) return;
    
    deleteAnalysis(
      { id: deleteId },
      {
        onSuccess: () => {
          toast({ title: "Analysis deleted successfully." });
          queryClient.invalidateQueries({ queryKey: getListAnalysesQueryKey() });
          setDeleteId(null);
        },
        onError: () => {
          toast({ title: "Failed to delete analysis.", variant: "destructive" });
          setDeleteId(null);
        }
      }
    );
  };

  return (
    <div className="flex-1 w-full bg-slate-50/50 dark:bg-background">
      <div className="bg-card border-b border-border">
        <div className="container max-w-6xl mx-auto px-4 py-10">
          <h1 className="text-3xl font-bold font-display text-foreground mb-2">Analysis History</h1>
          <p className="text-muted-foreground">Review your past resume evaluations and track your progress over time.</p>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-8">
        {isLoading ? (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-6">
              <Skeleton className="w-[300px] h-10 rounded-xl" />
            </div>
            {[1, 2, 3].map(i => <Skeleton key={i} className="w-full h-24 rounded-2xl" />)}
          </div>
        ) : (!analyses || analyses.length === 0) ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <img 
              src={`${import.meta.env.BASE_URL}images/empty-history.png`} 
              alt="Empty History" 
              className="w-48 h-48 mb-6 opacity-80"
            />
            <h3 className="text-xl font-bold font-display mb-2">No analyses yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md">Upload your first resume to generate a skill gap report and start building your career roadmap.</p>
            <Link href="/">
              <Button className="rounded-full px-8">Analyze Resume</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                placeholder="Search by role or file name..." 
                className="pl-10 h-12 rounded-xl bg-card border-border/60"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="grid gap-4">
              {filteredAnalyses?.map((analysis) => (
                <Card 
                  key={analysis.id} 
                  className="rounded-2xl border-border/60 shadow-sm overflow-hidden group hover:border-primary/30 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row items-center p-4 sm:p-6 gap-6">
                    
                    <div className="flex-1 flex flex-col md:flex-row md:items-center gap-4 w-full">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <BarChart2 className="w-6 h-6 text-primary" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-lg truncate text-foreground">{analysis.jobRole}</h3>
                          <Badge variant="outline" className="font-normal text-xs whitespace-nowrap bg-background">
                            {format(new Date(analysis.createdAt), "MMM d, yyyy")}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground text-sm truncate">{analysis.fileName}</p>
                      </div>

                      <div className="flex items-center gap-6 md:px-8">
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-semibold">Readiness</p>
                          <p className={cn(
                            "text-xl font-bold font-display",
                            analysis.careerReadinessScore >= 80 ? "text-green-600 dark:text-green-400" :
                            analysis.careerReadinessScore >= 50 ? "text-yellow-600 dark:text-yellow-400" : "text-red-600 dark:text-red-400"
                          )}>
                            {analysis.careerReadinessScore}
                          </p>
                        </div>
                        <div className="w-px h-10 bg-border/60 hidden md:block" />
                        <div className="text-center">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-semibold">Match</p>
                          <p className="text-xl font-bold font-display text-foreground">{analysis.matchPercentage}%</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end border-t sm:border-t-0 border-border/50 pt-4 sm:pt-0">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full"
                        onClick={() => setDeleteId(analysis.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      <Link href={`/results/${analysis.id}`}>
                        <Button className="rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                          View Report <ExternalLink className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </div>

                  </div>
                </Card>
              ))}

              {filteredAnalyses?.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  No results found for "{search}"
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <AlertDialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Analysis</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this resume analysis report? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-xl"
            >
              {isDeleting ? "Deleting..." : "Delete Report"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export function AiRecommendationCard() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState("");

  const handleGetRecommendation = () => {
    setIsOpen(true);
    setIsLoading(true);
    setRecommendation("");

    setTimeout(() => {
      setRecommendation(
        "Based on the temporal nature and multiple categories in your selected data, a **Time-Series Area Chart** is recommended to visualize trends effectively."
      );
      setIsLoading(false);
    }, 2500);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>AI Recommendations</CardTitle>
              <CardDescription>Let AI suggest the best chart</CardDescription>
            </div>
            <Bot className="h-8 w-8 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Stuck on how to visualize your data? Our AI can analyze your dataset and recommend the most impactful chart type.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={handleGetRecommendation} className="w-full" variant="outline">
            Get Recommendation
          </Button>
        </CardFooter>
      </Card>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bot /> AI Chart Recommendation
            </DialogTitle>
            <DialogDescription>
              Our AI is analyzing your data to find the optimal visualization.
            </DialogDescription>
          </DialogHeader>
          <div className="py-8 text-center">
            {isLoading ? (
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-muted-foreground">Analyzing data points...</p>
              </div>
            ) : (
              <p
                className="text-center text-lg"
                dangerouslySetInnerHTML={{ __html: recommendation }}
              />
            )}
          </div>
          <DialogFooter>
            <Button onClick={() => setIsOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

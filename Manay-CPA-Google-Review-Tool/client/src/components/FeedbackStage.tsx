import { useState, useEffect } from "react";
import StarRating from "./StarRating";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import logoUrl from "@assets/manay-yellow-gray-png_1761095130239.png";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertFeedback } from "@shared/schema";

type Stage = "rating" | "comment" | "thanks";

export default function FeedbackStage() {
  const [stage, setStage] = useState<Stage>("rating");
  const [rating, setRating] = useState(0);
  const [comments, setComments] = useState("");
  const [contactId, setContactId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("contactId");
    if (id) {
      setContactId(id);
      console.log("HubSpot Contact ID:", id);
    }
  }, []);

  const submitFeedbackMutation = useMutation({
    mutationFn: async (data: InsertFeedback) => {
      const response = await apiRequest("POST", "/api/feedback", data);
      return await response.json();
    },
    onSuccess: () => {
      setStage("thanks");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit feedback",
        variant: "destructive",
      });
    },
  });

  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
  };

  const handleSubmitRating = () => {
    if (rating === 5) {
      submitFeedbackMutation.mutate(
        {
          contactId,
          rating,
          comments: null,
          platform: "google",
        },
        {
          onSuccess: () => {
            window.location.href = "https://g.page/r/Ce_BT0bHJU_YEBM/review";
          },
        }
      );
    } else {
      setStage("comment");
    }
  };

  const handleSubmitFeedback = () => {
    submitFeedbackMutation.mutate({
      contactId,
      rating,
      comments: comments || null,
      platform: null,
    });
  };

  const handleGoBack = () => {
    setRating(0);
    setComments("");
    setStage("rating");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-6">
      <div className="w-full max-w-xl text-center">
        <div className="mb-12 flex justify-center">
          <img 
            src={logoUrl} 
            alt="Manay CPA Logo" 
            className="h-24 w-auto object-contain"
            data-testid="img-logo"
          />
        </div>
        
        {stage === "rating" && (
          <div className="space-y-8 animate-in fade-in duration-300" data-testid="stage-rating">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight" data-testid="text-heading">
                How Do We Rate?
              </h1>
              <p className="text-xl text-muted-foreground" data-testid="text-subheading">
                Please Rate Your Experience Now
              </p>
              <p className="text-base text-muted-foreground max-w-lg mx-auto">
                We care about your experience and want to hear about it. Please take a moment and rate how we're doing!
                <br />
                Click on the star to indicate your rating.
              </p>
            </div>

            <div className="flex justify-center py-6">
              <StarRating rating={rating} onRatingChange={handleRatingChange} />
            </div>

            {rating > 0 && (
              <Button
                onClick={handleSubmitRating}
                size="lg"
                className="px-8"
                data-testid="button-submit-rating"
                disabled={submitFeedbackMutation.isPending}
              >
                {submitFeedbackMutation.isPending ? "SUBMITTING..." : "SUBMIT"}
              </Button>
            )}
          </div>
        )}

        {stage === "comment" && (
          <div className="space-y-8 animate-in fade-in duration-300" data-testid="stage-comment">
            <div className="space-y-4">
              {rating === 4 ? (
                <>
                  <h2 className="text-3xl font-bold tracking-tight text-primary">
                    Thank You for Your Feedback!
                  </h2>
                  <p className="text-xl text-foreground" data-testid="text-comment-header">
                    We're sorry we couldn't deliver a perfect 5-star experience.
                  </p>
                  <p className="text-lg text-muted-foreground">
                    Your feedback helps us improve. Please share what we could do better.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-3xl font-bold tracking-tight text-destructive">
                    We're Sorry!
                  </h2>
                  <p className="text-xl text-foreground" data-testid="text-comment-header">
                    We're very sorry about the bad experience you had.
                  </p>
                  <p className="text-lg text-muted-foreground">
                    Please share the issue you experienced with us, and we'll get back to you as soon as possible.
                  </p>
                </>
              )}
            </div>

            <Textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Please describe the issue you experienced in detail..."
              className="min-h-32 text-base"
              data-testid="input-comments"
            />

            <div className="flex flex-col gap-4">
              <Button
                onClick={handleSubmitFeedback}
                size="lg"
                className="px-8"
                data-testid="button-submit-feedback"
                disabled={submitFeedbackMutation.isPending}
              >
                {submitFeedbackMutation.isPending ? "SUBMITTING..." : "SUBMIT"}
              </Button>
              
              <Button
                onClick={handleGoBack}
                variant="outline"
                size="lg"
                className="px-8"
                data-testid="button-go-back"
                disabled={submitFeedbackMutation.isPending}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                GO BACK
              </Button>
            </div>
          </div>
        )}

        {stage === "thanks" && (
          <div className="space-y-8 animate-in fade-in duration-500" data-testid="stage-thanks">
            <div className="flex justify-center">
              <CheckCircle2 className="w-24 h-24 text-chart-2" />
            </div>
            <p className="text-3xl font-semibold" data-testid="text-thanks">
              Thank you. Your feedback has been received.
            </p>
            <p className="text-lg text-muted-foreground">
              We will get back to you as soon as possible.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

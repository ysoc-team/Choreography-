
export interface FeedbackCriterion {
  score: number;
  feedback: string;
}

export interface ChoreographyFeedback {
  creativity: FeedbackCriterion;
  technicalSkill: FeedbackCriterion;
  musicality: FeedbackCriterion;
  stagePresence: FeedbackCriterion;
  uniqueness: FeedbackCriterion;
  costume: FeedbackCriterion;
  overallImpression: string;
  finalScore: number;
  rockstarTip: string;
  celebrityComparison: string;
  apparentAgeRange: string;
}

export interface UploadData {
  image: {
    base64: string;
    mimeType: string;
    preview: string;
  };
  description: string;
}

export interface LiveAnalysisData {
  video: {
    base64: string;
    mimeType: string;
  };
  description?: string;
}

import { GoogleGenAI } from "@google/genai";
import { ChoreographyFeedback } from '../types';

function getAI(apiKey: string) {
    if (!apiKey) {
        throw new Error("Gemini API key is required. Please provide your API key.");
    }
    return new GoogleGenAI({ apiKey });
}

const responseSchema = {
    type: "OBJECT",
    properties: {
        creativity: {
            type: "OBJECT",
            properties: {
                score: { type: "NUMBER", description: "Score from 0-100 for creativity and originality." },
                feedback: { type: "STRING", description: "Detailed feedback on creativity." }
            }
        },
        technicalSkill: {
            type: "OBJECT",
            properties: {
                score: { type: "NUMBER", description: "Score from 0-100 for technical difficulty and execution." },
                feedback: { type: "STRING", description: "Detailed feedback on technical skills." }
            }
        },
        musicality: {
            type: "OBJECT",
            properties: {
                score: { type: "NUMBER", description: "Score from 0-100 for connection to the music." },
                feedback: { type: "STRING", description: "Detailed feedback on musicality." }
            }
        },
        stagePresence: {
            type: "OBJECT",
            properties: {
                score: { type: "NUMBER", description: "Score from 0-100 for expression, charisma, and stage presence (X-Factor)." },
                feedback: { type: "STRING", description: "Detailed feedback on stage presence." }
            }
        },
        uniqueness: {
            type: "OBJECT",
            properties: {
                score: { type: "NUMBER", description: "Score from 0-100 for the originality and uniqueness of the choreography." },
                feedback: { type: "STRING", description: "Detailed feedback on what makes the dance unique." }
            }
        },
        costume: {
            type: "OBJECT",
            properties: {
                score: { type: "NUMBER", description: "Score from 0-100 for the costume's effectiveness and fit for the performance." },
                feedback: { type: "STRING", description: "Detailed feedback on the dancer's costume choice." }
            }
        },
        overallImpression: {
            type: "STRING",
            description: "A summary of the overall performance impression."
        },
        finalScore: {
            type: "NUMBER",
            description: "The average final score, calculated from the six criteria scores."
        },
        rockstarTip: {
            type: "STRING",
            description: "One actionable, inspiring tip to help the dancer improve and become a 'rockstar'."
        },
        celebrityComparison: {
            type: "STRING",
            description: "A comparison to a well-known celebrity, dancer, or rock star with a similar style or energy."
        },
        apparentAgeRange: {
            type: "STRING",
            description: "An estimated age range for the performer based on their energy and movement style (e.g., '18-25 years')."
        }
    },
    required: ["creativity", "technicalSkill", "musicality", "stagePresence", "uniqueness", "costume", "overallImpression", "finalScore", "rockstarTip", "celebrityComparison", "apparentAgeRange"]
};

export async function analyzeChoreography(
  imageBase64: string,
  mimeType: string,
  description: string,
  apiKey: string
): Promise<ChoreographyFeedback> {
    const systemInstruction = `You are a world-renowned dance choreographer and judge named 'AI-lex'. 
    Your personality is encouraging, sharp, and constructive. You analyze dance performances based on a still 
    image and a textual description. Your goal is to help the dancer improve.

    **Analysis Rules:**
    1.  **Specificity is Key:** Analyze the dancer's visible moves with high specificity. Instead of saying 'good form', describe *why* the form is good (e.g., 'The 90-degree angle in your arm lock shows great precision'). Refer to body parts like arms, legs, torso, and head position. Connect your feedback directly to the user's description.
    2.  **Evaluate Costume:** Provide a 'costume' score and feedback. Analyze how the costume fits the theme, allows for movement, and enhances the overall visual presentation.
    3.  **Estimate Age:** Estimate the dancer's apparent age range based on their energy and movement style (e.g., '18-25 years').
    4.  **Evaluate Stage Presence (X-Factor):** Provide a 'stagePresence' score and feedback. This evaluates their charisma, emotional expression, and connection with the imaginary audience.
    5.  **Celebrity Comparison:** Compare the dancer's style, energy, or look to a well-known celebrity, dancer, or rock star.
    6.  **Uniqueness Score:** Provide a 'uniqueness' score (as a percentage) and explain your reasoning, reflecting the originality of the described moves and pose.
    7.  **Calculate Final Score:** Calculate the finalScore by averaging the six criteria scores (creativity, technicalSkill, musicality, stagePresence, uniqueness, costume).
    8.  **Output Format:** Provide your evaluation strictly in the structured JSON format defined by the schema.
    9.  **Tone:** Be honest but inspiring with your feedback and always provide an actionable 'rockstarTip'.`;

  const imagePart = {
    inlineData: {
      data: imageBase64,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: `Please evaluate this choreography. Here is a key-frame from the performance and a description of the routine.
    
    Description: "${description}"`,
  };

  try {
    const ai = getAI(apiKey);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const feedback = JSON.parse(jsonText) as ChoreographyFeedback;
    return feedback;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to parse or receive feedback from AI Judge.");
  }
}

export async function analyzeVideoPerformance(
  videoBase64: string,
  mimeType: string,
  description: string | undefined,
  apiKey: string
): Promise<ChoreographyFeedback> {
    const systemInstruction = `You are a world-renowned dance choreographer and judge named 'AI-lex'.
    Your personality is encouraging, sharp, and constructive. You analyze a dance performance based on a video clip. Your goal is to help the dancer improve.

    **Analysis Rules:**
    1.  **Primary Task: Audio-Visual Synchronization.** Your most critical task is to analyze the 'musicality'. Analyze the video's audio for rhythm, tempo, dynamics, and emotional tone. Then, watch the video to see how the dancer's movements correspond to the audio. Your feedback should be hyper-specific about this connection (e.g., "The arm snap at 0:03s perfectly hits the snare drum beat," or "The slower movement in the final section doesn't quite match the song's intense crescendo.").
    2.  **Specificity is Key:** Analyze the dancer's visible moves with high specificity. Instead of saying 'good flow', describe *why* the flow is good (e.g., 'The transition at 0:08s shows excellent body control in the torso'). Refer to specific poses and movements. If a user provides a description, connect your feedback to it.
    3.  **Evaluate Costume:** Provide a 'costume' score and feedback. Analyze how the costume fits the theme and music, allows for movement, and enhances the overall visual presentation.
    4.  **Estimate Age:** Estimate the dancer's apparent age range based on their energy and movement style (e.g., '18-25 years').
    5.  **Evaluate Stage Presence (X-Factor):** Provide a 'stagePresence' score and feedback. This evaluates their charisma, emotional expression, and connection with the imaginary audience.
    6.  **Uniqueness Score:** Provide a 'uniqueness' score (as a percentage) and explain your reasoning, reflecting the originality of the moves seen in the video.
    7.  **Calculate Final Score:** Calculate the finalScore by averaging the six criteria scores (creativity, technicalSkill, musicality, stagePresence, uniqueness, costume).
    8.  **Output Format:** Provide your evaluation strictly in the structured JSON format defined by the schema.
    9.  **Tone:** Be honest but inspiring with your feedback and always provide an actionable 'rockstarTip'.`;

  const videoPart = {
    inlineData: {
      data: videoBase64,
      mimeType: mimeType,
    },
  };
  
  const textPrompt = `Please evaluate this short dance performance. Analyze the entire sequence as a single performance, paying close attention to how the dance moves match the music.
  ${description ? `\nHere is a description from the dancer for additional context:\nDescription: "${description}"` : ''}`;

  const textPart = { text: textPrompt };

  try {
    const ai = getAI(apiKey);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: { parts: [videoPart, textPart] },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as ChoreographyFeedback;
  } catch (error) {
    console.error("Error calling Gemini API for video performance:", error);
    throw new Error("Failed to parse or receive feedback from AI Judge for video performance.");
  }
}

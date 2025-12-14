import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export type AIAnalysisType = 
  | 'ip_analysis' 
  | 'agreement_analysis' 
  | 'royalty_optimization' 
  | 'cobranding_message' 
  | 'token_optimization' 
  | 'project_suggestions' 
  | 'general';

interface AIResponse {
  success: boolean;
  result?: string;
  error?: string;
  type?: string;
  timestamp?: string;
}

export function useAIAssistant() {
  const [isLoading, setIsLoading] = useState(false);
  const [lastResult, setLastResult] = useState<string | null>(null);

  const analyze = useCallback(async (
    type: AIAnalysisType, 
    data: Record<string, unknown>
  ): Promise<string | null> => {
    setIsLoading(true);
    setLastResult(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const response = await supabase.functions.invoke<AIResponse>('ai-assistant', {
        body: { 
          type, 
          data,
          userId: user?.id 
        }
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      if (!response.data?.success) {
        throw new Error(response.data?.error || 'AI analysis failed');
      }

      const result = response.data.result || null;
      setLastResult(result);

      // Cache the result in the database
      if (user && result) {
        await supabase.from('ai_analyses').insert({
          user_id: user.id,
          analysis_type: type,
          analysis_result: { content: result, timestamp: new Date().toISOString() }
        });
      }

      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'AI analysis failed';
      
      if (message.includes('Rate limit')) {
        toast.error('AI rate limit exceeded. Please wait a moment and try again.');
      } else if (message.includes('credits')) {
        toast.error('AI credits exhausted. Please contact support.');
      } else {
        toast.error(message);
      }
      
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const analyzeIP = useCallback((ipData: Record<string, unknown>) => {
    return analyze('ip_analysis', ipData);
  }, [analyze]);

  const analyzeAgreement = useCallback((agreementData: Record<string, unknown>) => {
    return analyze('agreement_analysis', agreementData);
  }, [analyze]);

  const optimizeRoyalties = useCallback((royaltyData: Record<string, unknown>) => {
    return analyze('royalty_optimization', royaltyData);
  }, [analyze]);

  const generateCobrandingMessage = useCallback((partnerData: Record<string, unknown>) => {
    return analyze('cobranding_message', partnerData);
  }, [analyze]);

  const optimizeTokens = useCallback((tokenData: Record<string, unknown>) => {
    return analyze('token_optimization', tokenData);
  }, [analyze]);

  const suggestProjectTasks = useCallback((projectData: Record<string, unknown>) => {
    return analyze('project_suggestions', projectData);
  }, [analyze]);

  const askGeneral = useCallback((question: string) => {
    return analyze('general', { question });
  }, [analyze]);

  return {
    isLoading,
    lastResult,
    analyze,
    analyzeIP,
    analyzeAgreement,
    optimizeRoyalties,
    generateCobrandingMessage,
    optimizeTokens,
    suggestProjectTasks,
    askGeneral
  };
}

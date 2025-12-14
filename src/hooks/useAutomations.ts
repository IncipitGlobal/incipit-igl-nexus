import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Json } from '@/integrations/supabase/types';

export interface AutomationRule {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  trigger_type: string;
  trigger_config: Json;
  action_type: string;
  action_config: Json;
  is_active: boolean;
  last_triggered_at?: string;
  created_at: string;
  updated_at: string;
}

export type TriggerType = 'royalty_due' | 'agreement_expiring' | 'scheduled' | 'ip_performance';
export type ActionType = 'create_notification' | 'queue_email' | 'update_status';

export function useAutomations() {
  const [automations, setAutomations] = useState<AutomationRule[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAutomations = useCallback(async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('automation_rules')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setAutomations((data || []) as AutomationRule[]);
    } catch (error) {
      console.error('Failed to fetch automations:', error);
      toast.error('Failed to load automation rules');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createAutomation = useCallback(async (automationData: {
    name: string;
    description?: string;
    trigger_type: string;
    trigger_config?: Json;
    action_type: string;
    action_config?: Json;
    is_active?: boolean;
  }) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('automation_rules')
        .insert({
          user_id: user.id,
          name: automationData.name,
          description: automationData.description,
          trigger_type: automationData.trigger_type,
          trigger_config: automationData.trigger_config || {},
          action_type: automationData.action_type,
          action_config: automationData.action_config || {},
          is_active: automationData.is_active ?? true
        })
        .select()
        .single();

      if (error) throw error;

      const newAutomation = data as AutomationRule;
      setAutomations(prev => [newAutomation, ...prev]);
      toast.success('Automation rule created');
      return newAutomation;
    } catch (error) {
      console.error('Failed to create automation:', error);
      toast.error('Failed to create automation rule');
      return null;
    }
  }, []);

  const updateAutomation = useCallback(async (automationId: string, updates: {
    name?: string;
    description?: string;
    trigger_type?: string;
    trigger_config?: Json;
    action_type?: string;
    action_config?: Json;
    is_active?: boolean;
  }) => {
    try {
      const { data, error } = await supabase
        .from('automation_rules')
        .update(updates)
        .eq('id', automationId)
        .select()
        .single();

      if (error) throw error;

      const updatedAutomation = data as AutomationRule;
      setAutomations(prev => prev.map(a => a.id === automationId ? updatedAutomation : a));
      toast.success('Automation updated');
      return updatedAutomation;
    } catch (error) {
      console.error('Failed to update automation:', error);
      toast.error('Failed to update automation');
      return null;
    }
  }, []);

  const toggleAutomation = useCallback(async (automationId: string) => {
    const automation = automations.find(a => a.id === automationId);
    if (!automation) return null;

    return updateAutomation(automationId, { is_active: !automation.is_active });
  }, [automations, updateAutomation]);

  const deleteAutomation = useCallback(async (automationId: string) => {
    try {
      const { error } = await supabase
        .from('automation_rules')
        .delete()
        .eq('id', automationId);

      if (error) throw error;

      setAutomations(prev => prev.filter(a => a.id !== automationId));
      toast.success('Automation rule deleted');
    } catch (error) {
      console.error('Failed to delete automation:', error);
      toast.error('Failed to delete automation');
    }
  }, []);

  const runAutomationsNow = useCallback(async () => {
    try {
      const { data, error } = await supabase.functions.invoke('process-automations');
      
      if (error) throw error;

      toast.success(`Processed ${data?.processed || 0} automation rules`);
      fetchAutomations(); // Refresh to get updated last_triggered_at
      return data;
    } catch (error) {
      console.error('Failed to run automations:', error);
      toast.error('Failed to process automations');
      return null;
    }
  }, [fetchAutomations]);

  useEffect(() => {
    fetchAutomations();
  }, [fetchAutomations]);

  return {
    automations,
    isLoading,
    fetchAutomations,
    createAutomation,
    updateAutomation,
    toggleAutomation,
    deleteAutomation,
    runAutomationsNow
  };
}

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Json } from '@/integrations/supabase/types';

export interface Agreement {
  id: string;
  user_id: string;
  title: string;
  agreement_type: string;
  status: string;
  counterparty_name?: string;
  counterparty_email?: string;
  start_date?: string;
  end_date?: string;
  total_value?: number;
  currency: string;
  terms?: Json;
  ip_asset_ids: string[];
  created_at: string;
  updated_at: string;
}

export interface RoyaltyPayment {
  id: string;
  agreement_id?: string;
  user_id: string;
  amount: number;
  currency: string;
  status: string;
  due_date?: string;
  paid_date?: string;
  payment_method?: string;
  reference_number?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export function useAgreements() {
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAgreements = useCallback(async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('agreements')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setAgreements((data || []) as Agreement[]);
    } catch (error) {
      console.error('Failed to fetch agreements:', error);
      toast.error('Failed to load agreements');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createAgreement = useCallback(async (agreementData: {
    title: string;
    agreement_type: string;
    status?: string;
    counterparty_name?: string;
    counterparty_email?: string;
    start_date?: string;
    end_date?: string;
    total_value?: number;
    currency?: string;
    terms?: Json;
    ip_asset_ids?: string[];
  }) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('agreements')
        .insert({
          user_id: user.id,
          title: agreementData.title,
          agreement_type: agreementData.agreement_type,
          status: agreementData.status || 'draft',
          counterparty_name: agreementData.counterparty_name,
          counterparty_email: agreementData.counterparty_email,
          start_date: agreementData.start_date,
          end_date: agreementData.end_date,
          total_value: agreementData.total_value,
          currency: agreementData.currency || 'USD',
          terms: agreementData.terms,
          ip_asset_ids: agreementData.ip_asset_ids || []
        })
        .select()
        .single();

      if (error) throw error;

      const newAgreement = data as Agreement;
      setAgreements(prev => [newAgreement, ...prev]);
      toast.success('Agreement created successfully');
      return newAgreement;
    } catch (error) {
      console.error('Failed to create agreement:', error);
      toast.error('Failed to create agreement');
      return null;
    }
  }, []);

  const updateAgreement = useCallback(async (agreementId: string, updates: {
    title?: string;
    agreement_type?: string;
    status?: string;
    counterparty_name?: string;
    counterparty_email?: string;
    start_date?: string;
    end_date?: string;
    total_value?: number;
    currency?: string;
    terms?: Json;
    ip_asset_ids?: string[];
  }) => {
    try {
      const { data, error } = await supabase
        .from('agreements')
        .update(updates)
        .eq('id', agreementId)
        .select()
        .single();

      if (error) throw error;

      const updatedAgreement = data as Agreement;
      setAgreements(prev => prev.map(a => a.id === agreementId ? updatedAgreement : a));
      toast.success('Agreement updated');
      return updatedAgreement;
    } catch (error) {
      console.error('Failed to update agreement:', error);
      toast.error('Failed to update agreement');
      return null;
    }
  }, []);

  const deleteAgreement = useCallback(async (agreementId: string) => {
    try {
      const { error } = await supabase
        .from('agreements')
        .delete()
        .eq('id', agreementId);

      if (error) throw error;

      setAgreements(prev => prev.filter(a => a.id !== agreementId));
      toast.success('Agreement deleted');
    } catch (error) {
      console.error('Failed to delete agreement:', error);
      toast.error('Failed to delete agreement');
    }
  }, []);

  useEffect(() => {
    fetchAgreements();
  }, [fetchAgreements]);

  return {
    agreements,
    isLoading,
    fetchAgreements,
    createAgreement,
    updateAgreement,
    deleteAgreement
  };
}

export function useRoyaltyPayments(agreementId?: string) {
  const [payments, setPayments] = useState<RoyaltyPayment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPayments = useCallback(async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      let query = supabase
        .from('royalty_payments')
        .select('*')
        .eq('user_id', user.id)
        .order('due_date', { ascending: true });

      if (agreementId) {
        query = query.eq('agreement_id', agreementId);
      }

      const { data, error } = await query;

      if (error) throw error;

      setPayments((data || []) as RoyaltyPayment[]);
    } catch (error) {
      console.error('Failed to fetch payments:', error);
    } finally {
      setIsLoading(false);
    }
  }, [agreementId]);

  const createPayment = useCallback(async (paymentData: {
    agreement_id?: string;
    amount: number;
    currency?: string;
    status?: string;
    due_date?: string;
    payment_method?: string;
    notes?: string;
  }) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('royalty_payments')
        .insert({
          user_id: user.id,
          agreement_id: paymentData.agreement_id,
          amount: paymentData.amount,
          currency: paymentData.currency || 'USD',
          status: paymentData.status || 'pending',
          due_date: paymentData.due_date,
          payment_method: paymentData.payment_method,
          notes: paymentData.notes
        })
        .select()
        .single();

      if (error) throw error;

      const newPayment = data as RoyaltyPayment;
      setPayments(prev => [newPayment, ...prev]);
      toast.success('Payment scheduled');
      return newPayment;
    } catch (error) {
      console.error('Failed to create payment:', error);
      toast.error('Failed to schedule payment');
      return null;
    }
  }, []);

  const updatePayment = useCallback(async (paymentId: string, updates: {
    amount?: number;
    currency?: string;
    status?: string;
    due_date?: string;
    paid_date?: string;
    payment_method?: string;
    notes?: string;
  }) => {
    try {
      const { data, error } = await supabase
        .from('royalty_payments')
        .update(updates)
        .eq('id', paymentId)
        .select()
        .single();

      if (error) throw error;

      const updatedPayment = data as RoyaltyPayment;
      setPayments(prev => prev.map(p => p.id === paymentId ? updatedPayment : p));
      return updatedPayment;
    } catch (error) {
      console.error('Failed to update payment:', error);
      toast.error('Failed to update payment');
      return null;
    }
  }, []);

  const markAsPaid = useCallback(async (paymentId: string) => {
    return updatePayment(paymentId, {
      status: 'paid',
      paid_date: new Date().toISOString().split('T')[0]
    });
  }, [updatePayment]);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  return {
    payments,
    isLoading,
    fetchPayments,
    createPayment,
    updatePayment,
    markAsPaid
  };
}

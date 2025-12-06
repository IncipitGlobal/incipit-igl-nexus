import { useState, useCallback, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { toast } from '@/hooks/use-toast';

interface WalletOperationResult {
  success: boolean;
  error?: string;
  new_balance?: number;
  transaction_id?: string;
}

export const useWallet = () => {
  const { user } = useMultiRoleAuth();
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState<number>(0);

  // Fetch current balance from database
  const fetchBalance = useCallback(async () => {
    if (!user?.id) return 0;
    
    try {
      const { data, error } = await supabase
        .from('wallets')
        .select('balance')
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (error) {
        console.error('Error fetching balance:', error);
        return 0;
      }
      
      const currentBalance = data?.balance || 0;
      setBalance(currentBalance);
      return currentBalance;
    } catch (err) {
      console.error('Error fetching balance:', err);
      return 0;
    }
  }, [user?.id]);

  // Auto-fetch balance when user changes
  useEffect(() => {
    if (user?.id) {
      fetchBalance();
    } else {
      setBalance(0);
    }
  }, [user?.id, fetchBalance]);

  // Credit tokens to wallet using secure backend function
  const creditWallet = useCallback(async (
    amount: number,
    transactionType: string,
    description?: string,
    referenceId?: string
  ): Promise<WalletOperationResult> => {
    if (!user?.id) {
      return { success: false, error: 'Not authenticated' };
    }

    if (amount <= 0) {
      return { success: false, error: 'Amount must be positive' };
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.rpc('credit_wallet', {
        p_user_id: user.id,
        p_amount: amount,
        p_transaction_type: transactionType,
        p_description: description || null,
        p_reference_id: referenceId || null,
      });

      if (error) {
        console.error('Credit wallet error:', error);
        toast({
          title: 'Transaction Failed',
          description: error.message || 'Failed to credit wallet',
          variant: 'destructive',
        });
        return { success: false, error: error.message };
      }

      const result = data as unknown as WalletOperationResult;
      
      if (!result.success) {
        toast({
          title: 'Transaction Failed',
          description: result.error || 'Failed to credit wallet',
          variant: 'destructive',
        });
        return result;
      }

      // Update local balance
      if (result.new_balance !== undefined) {
        setBalance(result.new_balance);
      }

      toast({
        title: 'Tokens Added',
        description: `Successfully added ${amount} IGL to your wallet`,
      });

      return result;
    } catch (err: any) {
      console.error('Credit wallet error:', err);
      toast({
        title: 'Transaction Failed',
        description: err.message || 'An unexpected error occurred',
        variant: 'destructive',
      });
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  // Debit tokens from wallet using secure backend function
  const debitWallet = useCallback(async (
    amount: number,
    transactionType: string,
    description?: string,
    referenceId?: string
  ): Promise<WalletOperationResult> => {
    if (!user?.id) {
      return { success: false, error: 'Not authenticated' };
    }

    if (amount <= 0) {
      return { success: false, error: 'Amount must be positive' };
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.rpc('debit_wallet', {
        p_user_id: user.id,
        p_amount: amount,
        p_transaction_type: transactionType,
        p_description: description || null,
        p_reference_id: referenceId || null,
      });

      if (error) {
        console.error('Debit wallet error:', error);
        toast({
          title: 'Transaction Failed',
          description: error.message || 'Failed to debit wallet',
          variant: 'destructive',
        });
        return { success: false, error: error.message };
      }

      const result = data as unknown as WalletOperationResult;
      
      if (!result.success) {
        toast({
          title: 'Transaction Failed',
          description: result.error || 'Failed to debit wallet',
          variant: 'destructive',
        });
        return result;
      }

      // Update local balance
      if (result.new_balance !== undefined) {
        setBalance(result.new_balance);
      }

      toast({
        title: 'Transaction Complete',
        description: `Successfully spent ${amount} IGL from your wallet`,
      });

      return result;
    } catch (err: any) {
      console.error('Debit wallet error:', err);
      toast({
        title: 'Transaction Failed',
        description: err.message || 'An unexpected error occurred',
        variant: 'destructive',
      });
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  return {
    balance,
    loading,
    fetchBalance,
    creditWallet,
    debitWallet,
  };
};

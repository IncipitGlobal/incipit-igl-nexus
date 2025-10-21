import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, Info, Coins, Clock, AlertTriangle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";
import { supabase } from "@/integrations/supabase/client";

interface UserStake {
  id: string;
  pool_id: string;
  amount: number;
  staked_at: string;
  lock_until?: string;
  total_rewards_earned: number;
  is_active: boolean;
  pool: {
    id: string;
    name: string;
    token_type: string;
    apy_rate: number;
    is_flexible: boolean;
    lock_period_days: number;
  };
}

interface UnstakeWithdrawProps {
  onBack: () => void;
}

const UnstakeWithdraw: React.FC<UnstakeWithdrawProps> = ({ onBack }) => {
  const { toast } = useToast();
  const { user } = useUser();
  const [userStakes, setUserStakes] = useState<UserStake[]>([]);
  const [selectedStake, setSelectedStake] = useState<UserStake | null>(null);
  const [unstakeAmount, setUnstakeAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [stakesLoading, setStakesLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadUserStakes();
    }
  }, [user]);

  const loadUserStakes = async () => {
    try {
      // Mock user stakes data
      const mockStakes: UserStake[] = [
        {
          id: 'stake-1',
          pool_id: 'pool-1',
          amount: 1500,
          staked_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
          total_rewards_earned: 25.5,
          is_active: true,
          pool: {
            id: 'pool-1',
            name: 'IGL Flexible Pool',
            token_type: 'IGL',
            apy_rate: 8.5,
            is_flexible: true,
            lock_period_days: 0
          }
        },
        {
          id: 'stake-2',
          pool_id: 'pool-3',
          amount: 3000,
          staked_at: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
          lock_until: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
          total_rewards_earned: 185.75,
          is_active: true,
          pool: {
            id: 'pool-3',
            name: 'IGL 90-Day Lock',
            token_type: 'IGL',
            apy_rate: 18.5,
            is_flexible: false,
            lock_period_days: 90
          }
        }
      ];
      
      setUserStakes(mockStakes);
    } catch (error: any) {
      toast({
        title: "Error loading stakes",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setStakesLoading(false);
    }
  };

  const getDaysUntilUnlock = (lockUntil?: string) => {
    if (!lockUntil) return 0;
    const now = new Date();
    const unlockDate = new Date(lockUntil);
    const diffTime = unlockDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  const canUnstake = (stake: UserStake) => {
    return stake.pool.is_flexible || getDaysUntilUnlock(stake.lock_until) === 0;
  };

  const getUnstakeableStakes = () => {
    return userStakes.filter(canUnstake);
  };

  const getLockedStakes = () => {
    return userStakes.filter(stake => !canUnstake(stake));
  };

  const handleSelectStake = (stake: UserStake) => {
    setSelectedStake(stake);
    setUnstakeAmount("");
  };

  const numericUnstakeAmount = parseFloat(unstakeAmount) || 0;

  const canProcessUnstake = () => {
    if (!selectedStake || !numericUnstakeAmount) return false;
    return numericUnstakeAmount > 0 && numericUnstakeAmount <= selectedStake.amount;
  };

  const getUnstakeError = () => {
    if (!selectedStake || !numericUnstakeAmount) return "";
    
    if (numericUnstakeAmount <= 0) {
      return "Amount must be greater than 0";
    }
    
    if (numericUnstakeAmount > selectedStake.amount) {
      return `Maximum unstake amount is ${selectedStake.amount} ${selectedStake.pool.token_type}`;
    }
    
    return "";
  };

  const handleUnstake = async () => {
    if (!canProcessUnstake() || !selectedStake || !user) return;

    try {
      setLoading(true);

      // Simulate unstaking with mock data
      if (numericUnstakeAmount === selectedStake.amount) {
        // Full unstake - remove from list
        setUserStakes(prev => prev.filter(s => s.id !== selectedStake.id));
      } else {
        // Partial unstake - reduce the amount
        setUserStakes(prev => prev.map(s => 
          s.id === selectedStake.id 
            ? { ...s, amount: s.amount - numericUnstakeAmount }
            : s
        ));
      }

      toast({
        title: "Unstaking Successful!",
        description: `Successfully unstaked ${numericUnstakeAmount} ${selectedStake.pool.token_type}`,
      });

      // Reset form
      setSelectedStake(null);
      setUnstakeAmount("");
      
    } catch (error: any) {
      toast({
        title: "Unstaking Failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const unstakeableStakes = getUnstakeableStakes();
  const lockedStakes = getLockedStakes();
  const unstakeError = getUnstakeError();

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h2 className="text-2xl font-semibold">Unstake & Withdraw</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          {/* Available to Unstake */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>Available to Unstake</span>
              </CardTitle>
              <CardDescription>
                Stakes that can be withdrawn immediately
              </CardDescription>
            </CardHeader>
            <CardContent>
              {unstakeableStakes.length === 0 ? (
                <div className="text-center py-6">
                  <Coins className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-muted-foreground">No stakes available for withdrawal</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {unstakeableStakes.map((stake) => (
                    <div
                      key={stake.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedStake?.id === stake.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => handleSelectStake(stake)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium">{stake.pool.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {stake.pool.token_type} • {stake.pool.apy_rate}% APY
                          </p>
                        </div>
                        <Badge variant={stake.pool.is_flexible ? "default" : "secondary"}>
                          {stake.pool.is_flexible ? "Flexible" : "Unlocked"}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Staked</p>
                          <p className="font-semibold">
                            {stake.amount} {stake.pool.token_type}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Rewards</p>
                          <p className="font-semibold text-green-500">
                            {stake.total_rewards_earned.toFixed(6)} {stake.pool.token_type}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Locked Stakes */}
          {lockedStakes.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <span>Locked Stakes</span>
                </CardTitle>
                <CardDescription>
                  Stakes with remaining lock periods
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {lockedStakes.map((stake) => (
                    <div key={stake.id} className="p-4 border rounded-lg bg-muted/50">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium">{stake.pool.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {stake.pool.token_type} • {stake.pool.apy_rate}% APY
                          </p>
                        </div>
                        <Badge variant="destructive">
                          {getDaysUntilUnlock(stake.lock_until)}d Locked
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Staked</p>
                          <p className="font-semibold">
                            {stake.amount} {stake.pool.token_type}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Unlock Date</p>
                          <p className="font-semibold">
                            {stake.lock_until ? new Date(stake.lock_until).toLocaleDateString() : "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Unstake Form */}
        <Card>
          <CardHeader>
            <CardTitle>Unstake Tokens</CardTitle>
            <CardDescription>
              {selectedStake ? `From ${selectedStake.pool.name}` : "Select a stake to withdraw"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {selectedStake ? (
              <>
                <div className="p-4 bg-muted rounded-lg">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Pool</p>
                      <p className="text-lg font-semibold">{selectedStake.pool.name}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Token</p>
                      <p className="text-lg font-semibold">{selectedStake.pool.token_type}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Available</p>
                      <p className="text-lg font-semibold">{selectedStake.amount}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Rewards</p>
                      <p className="text-lg font-semibold text-green-500">
                        {selectedStake.total_rewards_earned.toFixed(6)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unstakeAmount">Unstake Amount</Label>
                  <div className="relative">
                    <Input
                      id="unstakeAmount"
                      type="number"
                      placeholder="0.00"
                      value={unstakeAmount}
                      onChange={(e) => setUnstakeAmount(e.target.value)}
                      className="pr-20"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      {selectedStake.pool.token_type}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setUnstakeAmount(selectedStake.amount.toString())}
                    className="w-full"
                  >
                    Unstake All
                  </Button>
                </div>

                {unstakeError && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>{unstakeError}</AlertDescription>
                  </Alert>
                )}

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    You will receive {numericUnstakeAmount || 0} {selectedStake.pool.token_type} 
                    plus any unclaimed rewards ({selectedStake.total_rewards_earned.toFixed(6)} {selectedStake.pool.token_type}).
                  </AlertDescription>
                </Alert>

                <Button
                  onClick={handleUnstake}
                  className="w-full"
                  size="lg"
                  disabled={!canProcessUnstake() || loading}
                >
                  {loading ? "Processing..." : "Unstake Tokens"}
                </Button>
              </>
            ) : (
              <div className="text-center py-8">
                <Coins className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  Select a stake from the left to begin withdrawal
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UnstakeWithdraw;
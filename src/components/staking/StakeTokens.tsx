import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Info, Coins, Clock, TrendingUp, Calculator } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";
import { supabase } from "@/integrations/supabase/client";

interface StakingPool {
  id: string;
  name: string;
  token_type: string;
  apy_rate: number;
  min_stake_amount: number;
  max_stake_amount?: number;
  lock_period_days: number;
  is_flexible: boolean;
  total_staked: number;
  max_capacity?: number;
}

interface StakeTokensProps {
  onBack: () => void;
  iglBalance: number;
  brmTokens: any[];
}

const StakeTokens: React.FC<StakeTokensProps> = ({ onBack, iglBalance, brmTokens }) => {
  const { toast } = useToast();
  const { user } = useUser();
  const [stakingPools, setStakingPools] = useState<StakingPool[]>([]);
  const [selectedPool, setSelectedPool] = useState<string>("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [poolsLoading, setPoolsLoading] = useState(true);
  const [referralCode, setReferralCode] = useState("");

  useEffect(() => {
    loadStakingPools();
  }, []);

  const loadStakingPools = async () => {
    try {
      // Mock staking pools data
      const mockPools: StakingPool[] = [
        {
          id: 'pool-1',
          name: 'IGL Flexible Pool',
          token_type: 'IGL',
          apy_rate: 8.5,
          min_stake_amount: 100,
          lock_period_days: 0,
          is_flexible: true,
          total_staked: 50000,
          max_capacity: 100000
        },
        {
          id: 'pool-2',
          name: 'IGL 30-Day Lock',
          token_type: 'IGL',
          apy_rate: 12.0,
          min_stake_amount: 500,
          lock_period_days: 30,
          is_flexible: false,
          total_staked: 75000,
          max_capacity: 150000
        },
        {
          id: 'pool-3',
          name: 'IGL 90-Day Lock',
          token_type: 'IGL',
          apy_rate: 18.5,
          min_stake_amount: 1000,
          lock_period_days: 90,
          is_flexible: false,
          total_staked: 120000,
          max_capacity: 200000
        },
        {
          id: 'pool-4',
          name: 'AUTO Flexible Pool',
          token_type: 'AUTO',
          apy_rate: 10.0,
          min_stake_amount: 50,
          lock_period_days: 0,
          is_flexible: true,
          total_staked: 25000,
          max_capacity: 80000
        },
        {
          id: 'pool-5',
          name: 'AUTO 60-Day Lock',
          token_type: 'AUTO',
          apy_rate: 15.5,
          min_stake_amount: 200,
          lock_period_days: 60,
          is_flexible: false,
          total_staked: 45000,
          max_capacity: 100000
        }
      ];
      
      setStakingPools(mockPools);
    } catch (error: any) {
      toast({
        title: "Error loading staking pools",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setPoolsLoading(false);
    }
  };

  const selectedPoolData = stakingPools.find(p => p.id === selectedPool);
  const numericAmount = parseFloat(amount) || 0;

  const getAvailableBalance = () => {
    if (!selectedPoolData) return 0;
    
    if (selectedPoolData.token_type === 'IGL') {
      return iglBalance;
    }
    
    const brmToken = brmTokens.find(token => token.symbol === selectedPoolData.token_type);
    return brmToken?.balance || 0;
  };

  const calculateProjectedRewards = () => {
    if (!selectedPoolData || !numericAmount) return { daily: 0, monthly: 0, yearly: 0 };
    
    const yearlyReward = numericAmount * (selectedPoolData.apy_rate / 100);
    const dailyReward = yearlyReward / 365;
    const monthlyReward = yearlyReward / 12;
    
    return {
      daily: dailyReward,
      monthly: monthlyReward,
      yearly: yearlyReward
    };
  };

  const getPoolUtilization = (pool: StakingPool) => {
    if (!pool.max_capacity) return 0;
    return (pool.total_staked / pool.max_capacity) * 100;
  };

  const canStake = () => {
    if (!selectedPoolData || !numericAmount) return false;
    
    const availableBalance = getAvailableBalance();
    const utilization = getPoolUtilization(selectedPoolData);
    
    return (
      numericAmount >= selectedPoolData.min_stake_amount &&
      numericAmount <= availableBalance &&
      (!selectedPoolData.max_stake_amount || numericAmount <= selectedPoolData.max_stake_amount) &&
      utilization < 100
    );
  };

  const getErrorMessage = () => {
    if (!selectedPoolData || !numericAmount) return "";
    
    const availableBalance = getAvailableBalance();
    const utilization = getPoolUtilization(selectedPoolData);
    
    if (numericAmount < selectedPoolData.min_stake_amount) {
      return `Minimum stake amount is ${selectedPoolData.min_stake_amount} ${selectedPoolData.token_type}`;
    }
    
    if (numericAmount > availableBalance) {
      return `Insufficient ${selectedPoolData.token_type} balance. Available: ${availableBalance}`;
    }
    
    if (selectedPoolData.max_stake_amount && numericAmount > selectedPoolData.max_stake_amount) {
      return `Maximum stake amount is ${selectedPoolData.max_stake_amount} ${selectedPoolData.token_type}`;
    }
    
    if (utilization >= 100) {
      return "This pool has reached maximum capacity";
    }
    
    return "";
  };

  const handleStake = async () => {
    if (!canStake() || !user) return;

    try {
      setLoading(true);
      
      // Simulate staking with mock data
      const lockUntil = selectedPoolData?.is_flexible 
        ? null 
        : new Date(Date.now() + selectedPoolData.lock_period_days * 24 * 60 * 60 * 1000).toISOString();

      // In production, this would insert into database
      console.log('Staking:', {
        user_id: user.id,
        pool_id: selectedPool,
        amount: numericAmount,
        lock_until: lockUntil,
        referral_code: referralCode
      });

      toast({
        title: "Staking Successful!",
        description: `Successfully staked ${numericAmount} ${selectedPoolData?.token_type} in ${selectedPoolData?.name}`,
      });

      // Reset form
      setAmount("");
      setSelectedPool("");
      setReferralCode("");
      
      onBack();
    } catch (error: any) {
      toast({
        title: "Staking Failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const projectedRewards = calculateProjectedRewards();
  const errorMessage = getErrorMessage();

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h2 className="text-2xl font-semibold">Stake Tokens</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Stake Details</CardTitle>
            <CardDescription>Choose a pool and amount to stake</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="pool">Select Staking Pool</Label>
              <Select value={selectedPool} onValueChange={setSelectedPool}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a staking pool" />
                </SelectTrigger>
                <SelectContent>
                  {stakingPools.map((pool) => (
                    <SelectItem key={pool.id} value={pool.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{pool.name}</span>
                        <Badge variant="secondary" className="ml-2">
                          {pool.apy_rate}% APY
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedPoolData && (
              <>
                <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Token</p>
                    <p className="text-lg font-semibold">{selectedPoolData.token_type}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">APY</p>
                    <p className="text-lg font-semibold text-green-500">{selectedPoolData.apy_rate}%</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Lock Period</p>
                    <p className="text-lg font-semibold">
                      {selectedPoolData.is_flexible ? "Flexible" : `${selectedPoolData.lock_period_days} days`}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Available</p>
                    <p className="text-lg font-semibold">{getAvailableBalance()}</p>
                  </div>
                </div>

                {selectedPoolData.max_capacity && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Pool Capacity</span>
                      <span className="text-sm text-muted-foreground">
                        {getPoolUtilization(selectedPoolData).toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={getPoolUtilization(selectedPoolData)} className="h-2" />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="amount">Stake Amount</Label>
                  <div className="relative">
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pr-20"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      {selectedPoolData.token_type}
                    </div>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Min: {selectedPoolData.min_stake_amount}</span>
                    <span>Max: {selectedPoolData.max_stake_amount || "No limit"}</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setAmount(getAvailableBalance().toString())}
                    className="w-full"
                  >
                    Stake Max
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="referral">Referral Code (Optional)</Label>
                  <Input
                    id="referral"
                    placeholder="Enter referral code for bonus rewards"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value)}
                  />
                </div>
              </>
            )}

            {errorMessage && (
              <Alert variant="destructive">
                <Info className="h-4 w-4" />
                <AlertDescription>{errorMessage}</AlertDescription>
              </Alert>
            )}

            <Button
              onClick={handleStake}
              className="w-full"
              size="lg"
              disabled={!canStake() || loading}
            >
              {loading ? "Processing..." : "Stake Tokens"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calculator className="h-5 w-5" />
              <span>Projected Rewards</span>
            </CardTitle>
            <CardDescription>
              Estimated earnings based on current APY
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {selectedPoolData && numericAmount > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-4">
                  <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-600">Daily Rewards</span>
                    </div>
                    <p className="text-2xl font-bold text-green-600">
                      {projectedRewards.daily.toFixed(6)} {selectedPoolData.token_type}
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center space-x-2 mb-2">
                      <Coins className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-600">Monthly Rewards</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">
                      {projectedRewards.monthly.toFixed(4)} {selectedPoolData.token_type}
                    </p>
                  </div>

                  <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg border border-purple-200 dark:border-purple-800">
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="h-4 w-4 text-purple-600" />
                      <span className="text-sm font-medium text-purple-600">Yearly Rewards</span>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">
                      {projectedRewards.yearly.toFixed(2)} {selectedPoolData.token_type}
                    </p>
                  </div>
                </div>

                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    These are projected rewards based on current APY. Actual rewards may vary 
                    depending on market conditions and pool performance.
                  </AlertDescription>
                </Alert>

                {!selectedPoolData.is_flexible && (
                  <Alert>
                    <Clock className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Lock Period:</strong> Your tokens will be locked for {selectedPoolData.lock_period_days} days.
                      You cannot unstake during this period, but you'll earn higher rewards.
                    </AlertDescription>
                  </Alert>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <Calculator className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  Select a pool and enter an amount to see projected rewards
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StakeTokens;
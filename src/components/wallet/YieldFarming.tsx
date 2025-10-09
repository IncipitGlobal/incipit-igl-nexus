import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sprout, TrendingUp, Clock, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface YieldFarmingProps {
  iglBalance: number;
  onFarm: (poolId: string, amount: number) => void;
}

interface FarmPool {
  id: string;
  name: string;
  pair: string;
  apy: number;
  tvl: number;
  yourStake: number;
  earned: number;
  minStake: number;
  lockPeriod: string;
  risk: 'Low' | 'Medium' | 'High';
  icon: string;
}

const YieldFarming: React.FC<YieldFarmingProps> = ({ iglBalance, onFarm }) => {
  const { toast } = useToast();
  const [selectedPool, setSelectedPool] = useState<string | null>(null);
  const [stakeAmount, setStakeAmount] = useState<string>("");

  const farmPools: FarmPool[] = [
    {
      id: "pool-1",
      name: "IGL-USDT Farm",
      pair: "IGL/USDT",
      apy: 42.5,
      tvl: 1500000,
      yourStake: 500,
      earned: 21.25,
      minStake: 100,
      lockPeriod: "30 days",
      risk: 'Low',
      icon: "🌾"
    },
    {
      id: "pool-2",
      name: "BRM-IGL Farm",
      pair: "BRM/IGL",
      apy: 85.3,
      tvl: 850000,
      yourStake: 0,
      earned: 0,
      minStake: 200,
      lockPeriod: "60 days",
      risk: 'Medium',
      icon: "🌿"
    },
    {
      id: "pool-3",
      name: "High Yield Farm",
      pair: "IGL/ETH",
      apy: 156.8,
      tvl: 450000,
      yourStake: 1000,
      earned: 156.8,
      minStake: 500,
      lockPeriod: "90 days",
      risk: 'High',
      icon: "🚀"
    },
    {
      id: "pool-4",
      name: "AUTO-IGL Farm",
      pair: "AUTO/IGL",
      apy: 68.5,
      tvl: 720000,
      yourStake: 0,
      earned: 0,
      minStake: 150,
      lockPeriod: "45 days",
      risk: 'Medium',
      icon: "🚗"
    },
  ];

  const handleStake = (poolId: string) => {
    const amount = parseFloat(stakeAmount);
    const pool = farmPools.find(p => p.id === poolId);

    if (!pool) return;

    if (isNaN(amount) || amount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid stake amount.",
        variant: "destructive"
      });
      return;
    }

    if (amount < pool.minStake) {
      toast({
        title: "Below Minimum",
        description: `Minimum stake for this pool is ${pool.minStake} IGL.`,
        variant: "destructive"
      });
      return;
    }

    if (amount > iglBalance) {
      toast({
        title: "Insufficient Balance",
        description: "You don't have enough IGL tokens.",
        variant: "destructive"
      });
      return;
    }

    onFarm(poolId, amount);
    toast({
      title: "Farming Started!",
      description: `Successfully staked ${amount} IGL in ${pool.name}.`,
    });
    setStakeAmount("");
    setSelectedPool(null);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'bg-emerald-500';
      case 'Medium': return 'bg-yellow-500';
      case 'High': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-emerald-50 via-background to-background border-emerald-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sprout className="h-5 w-5 text-emerald-600" />
            Yield Farming
          </CardTitle>
          <CardDescription>
            Earn passive income by providing liquidity to farming pools
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-background rounded-lg">
              <div className="text-2xl font-bold text-emerald-600">
                ${farmPools.reduce((sum, p) => sum + p.yourStake * 0.05, 0).toFixed(2)}
              </div>
              <div className="text-sm text-muted-foreground">Total Staked</div>
            </div>
            <div className="text-center p-4 bg-background rounded-lg">
              <div className="text-2xl font-bold text-amber-600">
                {farmPools.reduce((sum, p) => sum + p.earned, 0).toFixed(2)} IGL
              </div>
              <div className="text-sm text-muted-foreground">Total Earned</div>
            </div>
            <div className="text-center p-4 bg-background rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {farmPools.reduce((sum, p) => p.yourStake > 0 ? sum + 1 : sum, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Active Farms</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {farmPools.map((pool) => (
          <Card key={pool.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{pool.icon}</div>
                  <div>
                    <CardTitle className="text-lg">{pool.name}</CardTitle>
                    <CardDescription>{pool.pair}</CardDescription>
                  </div>
                </div>
                <Badge className={getRiskColor(pool.risk)}>
                  {pool.risk} Risk
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">APY</div>
                  <div className="text-2xl font-bold text-emerald-600 flex items-center">
                    {pool.apy}%
                    <TrendingUp className="h-4 w-4 ml-1" />
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">TVL</div>
                  <div className="text-lg font-semibold">
                    ${(pool.tvl / 1000000).toFixed(2)}M
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Your Stake</div>
                  <div className="text-lg font-semibold">
                    {pool.yourStake} IGL
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Earned</div>
                  <div className="text-lg font-semibold text-amber-600">
                    {pool.earned.toFixed(2)} IGL
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Lock Period: {pool.lockPeriod}</span>
              </div>

              <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
                <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5" />
                <div className="text-xs text-amber-800 dark:text-amber-200">
                  Min. stake: {pool.minStake} IGL. Funds locked for {pool.lockPeriod}.
                </div>
              </div>

              {selectedPool === pool.id ? (
                <div className="space-y-3">
                  <div>
                    <Label htmlFor={`stake-${pool.id}`}>Amount to Stake (IGL)</Label>
                    <Input
                      id={`stake-${pool.id}`}
                      type="number"
                      placeholder={`Min: ${pool.minStake}`}
                      value={stakeAmount}
                      onChange={(e) => setStakeAmount(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleStake(pool.id)}
                      className="flex-1"
                    >
                      Confirm Stake
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedPool(null);
                        setStakeAmount("");
                      }}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Button
                    onClick={() => setSelectedPool(pool.id)}
                    className="flex-1"
                    variant={pool.yourStake > 0 ? "outline" : "default"}
                  >
                    {pool.yourStake > 0 ? "Add More" : "Start Farming"}
                  </Button>
                  {pool.earned > 0 && (
                    <Button
                      variant="secondary"
                      onClick={() => {
                        toast({
                          title: "Rewards Claimed!",
                          description: `${pool.earned.toFixed(2)} IGL added to your wallet.`,
                        });
                      }}
                    >
                      Claim {pool.earned.toFixed(2)} IGL
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default YieldFarming;

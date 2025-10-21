import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, Coins, Clock, Users, DollarSign, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";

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
  is_active: boolean;
}

interface UserStake {
  id: string;
  pool_id: string;
  amount: number;
  staked_at: string;
  lock_until?: string;
  total_rewards_earned: number;
  is_active: boolean;
  pool: StakingPool;
}

interface StakingDashboardProps {
  onNavigate: (screen: string) => void;
}

const StakingDashboard: React.FC<StakingDashboardProps> = ({ onNavigate }) => {
  const { toast } = useToast();
  const { user } = useUser();
  const [stakingPools, setStakingPools] = useState<StakingPool[]>([]);
  const [userStakes, setUserStakes] = useState<UserStake[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalStaked, setTotalStaked] = useState(0);
  const [totalRewards, setTotalRewards] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (user?.id) {
      loadStakingData();
    }
  }, [user]);

  const loadStakingData = async () => {
    try {
      setLoading(true);
      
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
          max_capacity: 100000,
          is_active: true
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
          max_capacity: 150000,
          is_active: true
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
          max_capacity: 200000,
          is_active: true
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
          max_capacity: 80000,
          is_active: true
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
          max_capacity: 100000,
          is_active: true
        }
      ];

      // Mock user stakes
      const mockStakes: UserStake[] = [
        {
          id: 'stake-1',
          pool_id: 'pool-1',
          amount: 1500,
          staked_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
          total_rewards_earned: 25.5,
          is_active: true,
          pool: mockPools[0]
        },
        {
          id: 'stake-2',
          pool_id: 'pool-3',
          amount: 3000,
          staked_at: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
          lock_until: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
          total_rewards_earned: 185.75,
          is_active: true,
          pool: mockPools[2]
        }
      ];

      setStakingPools(mockPools);
      setUserStakes(mockStakes);

      // Calculate totals
      const totalStakedAmount = mockStakes.reduce((sum, stake) => sum + stake.amount, 0);
      const totalRewardsAmount = mockStakes.reduce((sum, stake) => sum + stake.total_rewards_earned, 0);
      
      setTotalStaked(totalStakedAmount);
      setTotalRewards(totalRewardsAmount);

    } catch (error: any) {
      console.error('Staking data error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPoolUtilization = (pool: StakingPool) => {
    if (!pool.max_capacity) return 0;
    return (pool.total_staked / pool.max_capacity) * 100;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 8
    }).format(amount);
  };

  const getDaysUntilUnlock = (lockUntil?: string) => {
    if (!lockUntil) return 0;
    const now = new Date();
    const unlockDate = new Date(lockUntil);
    const diffTime = unlockDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-muted rounded w-1/2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Coins className="h-4 w-4 text-primary" />
              <div className="text-sm font-medium text-muted-foreground">Total Staked</div>
            </div>
            <div className="text-2xl font-bold">{formatCurrency(totalStaked)}</div>
            <p className="text-xs text-muted-foreground">
              {userStakes.length} active stake{userStakes.length !== 1 ? 's' : ''}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-green-500" />
              <div className="text-sm font-medium text-muted-foreground">Total Rewards</div>
            </div>
            <div className="text-2xl font-bold text-green-500">{formatCurrency(totalRewards)}</div>
            <p className="text-xs text-muted-foreground">
              All-time earnings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-blue-500" />
              <div className="text-sm font-medium text-muted-foreground">Avg APY</div>
            </div>
            <div className="text-2xl font-bold">
              {userStakes.length > 0 
                ? (userStakes.reduce((sum, stake) => sum + stake.pool.apy_rate, 0) / userStakes.length).toFixed(2)
                : '0.00'
              }%
            </div>
            <p className="text-xs text-muted-foreground">
              Weighted average
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-orange-500" />
              <div className="text-sm font-medium text-muted-foreground">Next Unlock</div>
            </div>
            <div className="text-2xl font-bold">
              {Math.min(...userStakes.filter(s => s.lock_until).map(s => getDaysUntilUnlock(s.lock_until))) || 0}d
            </div>
            <p className="text-xs text-muted-foreground">
              Days remaining
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-3 md:w-[400px]">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="stakes">My Stakes</TabsTrigger>
          <TabsTrigger value="pools">Available Pools</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your staking positions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={() => onNavigate('stake')} 
                  className="w-full"
                  size="lg"
                >
                  <Coins className="mr-2 h-4 w-4" />
                  Stake Tokens
                </Button>
                <Button 
                  onClick={() => onNavigate('unstake')} 
                  variant="outline" 
                  className="w-full"
                  size="lg"
                >
                  <TrendingDown className="mr-2 h-4 w-4" />
                  Unstake Tokens
                </Button>
                <Button 
                   onClick={() => onNavigate('rewards')} 
                   variant="outline" 
                   className="w-full"
                   size="lg"
                 >
                   <DollarSign className="mr-2 h-4 w-4" />
                   View Rewards
                 </Button>
                 <Button 
                   onClick={() => onNavigate('history')} 
                   variant="outline" 
                   className="w-full"
                   size="lg"
                 >
                   <Activity className="mr-2 h-4 w-4" />
                   Staking History
                 </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pool Utilization</CardTitle>
                <CardDescription>Current capacity usage across pools</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {stakingPools.slice(0, 3).map((pool) => (
                  <div key={pool.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{pool.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {getPoolUtilization(pool).toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={getPoolUtilization(pool)} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="stakes" className="space-y-4">
          {userStakes.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <Coins className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Active Stakes</h3>
                <p className="text-muted-foreground mb-4">
                  Start earning rewards by staking your tokens
                </p>
                <Button onClick={() => onNavigate('stake')}>
                  Start Staking
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userStakes.map((stake) => (
                <Card key={stake.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{stake.pool.name}</CardTitle>
                        <CardDescription>
                          {stake.pool.token_type} • {stake.pool.apy_rate}% APY
                        </CardDescription>
                      </div>
                      <Badge variant={stake.pool.is_flexible ? "default" : "secondary"}>
                        {stake.pool.is_flexible ? "Flexible" : `${stake.pool.lock_period_days}d Lock`}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Staked Amount</p>
                        <p className="text-lg font-semibold">
                          {formatCurrency(stake.amount)} {stake.pool.token_type}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Rewards Earned</p>
                        <p className="text-lg font-semibold text-green-500">
                          {formatCurrency(stake.total_rewards_earned)} {stake.pool.token_type}
                        </p>
                      </div>
                    </div>
                    
                    {stake.lock_until && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Unlock Date</p>
                        <p className="text-sm">
                          {new Date(stake.lock_until).toLocaleDateString()} 
                          ({getDaysUntilUnlock(stake.lock_until)} days remaining)
                        </p>
                      </div>
                    )}

                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => onNavigate('rewards')}
                        className="flex-1"
                      >
                        View Rewards
                      </Button>
                      {(stake.pool.is_flexible || getDaysUntilUnlock(stake.lock_until) === 0) && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => onNavigate('unstake')}
                          className="flex-1"
                        >
                          Unstake
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="pools" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stakingPools.map((pool) => (
              <Card key={pool.id} className="relative overflow-hidden">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{pool.name}</CardTitle>
                      <CardDescription>{pool.token_type} Staking</CardDescription>
                    </div>
                    <Badge variant={pool.is_flexible ? "default" : "secondary"}>
                      {pool.apy_rate}% APY
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Min Stake</p>
                      <p className="text-sm font-semibold">
                        {formatCurrency(pool.min_stake_amount)} {pool.token_type}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Lock Period</p>
                      <p className="text-sm font-semibold">
                        {pool.is_flexible ? "Flexible" : `${pool.lock_period_days} days`}
                      </p>
                    </div>
                  </div>

                  {pool.max_capacity && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-muted-foreground">Pool Capacity</span>
                        <span className="text-sm">
                          {getPoolUtilization(pool).toFixed(1)}%
                        </span>
                      </div>
                      <Progress value={getPoolUtilization(pool)} className="h-2" />
                    </div>
                  )}

                  <Button 
                    onClick={() => onNavigate('stake')} 
                    className="w-full"
                    disabled={pool.max_capacity ? getPoolUtilization(pool) >= 100 : false}
                  >
                    {pool.max_capacity && getPoolUtilization(pool) >= 100 ? "Pool Full" : "Stake Now"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StakingDashboard;
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ArrowLeft, TrendingUp, DollarSign, Calendar, Gift, Star, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";
import { supabase } from "@/integrations/supabase/client";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from "recharts";

interface RewardData {
  id: string;
  reward_amount: number;
  reward_date: string;
  is_claimed: boolean;
  pool: {
    name: string;
    token_type: string;
  };
}

interface LeaderboardEntry {
  user_id: string;
  total_staked: number;
  total_rewards: number;
  active_stakes: number;
  rank?: number;
}

interface RewardsPerformanceProps {
  onBack: () => void;
}

const RewardsPerformance: React.FC<RewardsPerformanceProps> = ({ onBack }) => {
  const { toast } = useToast();
  const { user } = useUser();
  const [rewards, setRewards] = useState<RewardData[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [claimingRewards, setClaimingRewards] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (user) {
      loadRewardsData();
      loadLeaderboard();
    }
  }, [user]);

  const loadRewardsData = async () => {
    try {
      // Mock rewards data
      const mockRewards: RewardData[] = [
        {
          id: 'reward-1',
          reward_amount: 12.5,
          reward_date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          is_claimed: false,
          pool: { name: 'IGL Flexible Pool', token_type: 'IGL' }
        },
        {
          id: 'reward-2',
          reward_amount: 8.3,
          reward_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          is_claimed: true,
          pool: { name: 'IGL 90-Day Lock', token_type: 'IGL' }
        },
        {
          id: 'reward-3',
          reward_amount: 15.7,
          reward_date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          is_claimed: true,
          pool: { name: 'AUTO Flexible Pool', token_type: 'AUTO' }
        }
      ];
      
      setRewards(mockRewards);
    } catch (error: any) {
      toast({
        title: "Error loading rewards",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const loadLeaderboard = async () => {
    try {
      // Mock leaderboard data
      const mockLeaderboard: LeaderboardEntry[] = [
        { user_id: user?.id || 'user-1', total_staked: 5000, total_rewards: 250, active_stakes: 2, rank: 1 },
        { user_id: 'user-2', total_staked: 4500, total_rewards: 220, active_stakes: 3, rank: 2 },
        { user_id: 'user-3', total_staked: 4000, total_rewards: 200, active_stakes: 2, rank: 3 },
        { user_id: 'user-4', total_staked: 3500, total_rewards: 180, active_stakes: 1, rank: 4 },
        { user_id: 'user-5', total_staked: 3000, total_rewards: 150, active_stakes: 2, rank: 5 }
      ];
      
      setLeaderboard(mockLeaderboard);
    } catch (error: any) {
      console.error("Error loading leaderboard:", error);
    }
  };

  const getUnclaimedRewards = () => {
    return rewards.filter(reward => !reward.is_claimed);
  };

  const getTotalRewards = () => {
    return rewards.reduce((sum, reward) => sum + reward.reward_amount, 0);
  };

  const getTotalUnclaimedRewards = () => {
    return getUnclaimedRewards().reduce((sum, reward) => sum + reward.reward_amount, 0);
  };

  const handleClaimReward = async (rewardId: string) => {
    try {
      setClaimingRewards(prev => [...prev, rewardId]);
      
      // Simulate claiming in mock data
      setRewards(prev => prev.map(reward => 
        reward.id === rewardId 
          ? { ...reward, is_claimed: true }
          : reward
      ));

      toast({
        title: "Reward Claimed!",
        description: "Your reward has been successfully claimed.",
      });
    } catch (error: any) {
      toast({
        title: "Claim Failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setClaimingRewards(prev => prev.filter(id => id !== rewardId));
    }
  };

  const handleClaimAllRewards = async () => {
    const unclaimedRewards = getUnclaimedRewards();
    if (unclaimedRewards.length === 0) return;

    try {
      setClaimingRewards(unclaimedRewards.map(r => r.id));
      
      // Simulate claiming all in mock data
      setRewards(prev => prev.map(reward => 
        unclaimedRewards.some(ur => ur.id === reward.id)
          ? { ...reward, is_claimed: true }
          : reward
      ));

      toast({
        title: "All Rewards Claimed!",
        description: `Successfully claimed ${unclaimedRewards.length} rewards.`,
      });
    } catch (error: any) {
      toast({
        title: "Claim Failed",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setClaimingRewards([]);
    }
  };

  // Generate chart data for rewards over time
  const getChartData = () => {
    const last30Days = [...Array(30)].map((_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    return last30Days.map(date => {
      const dayRewards = rewards
        .filter(reward => reward.reward_date === date)
        .reduce((sum, reward) => sum + reward.reward_amount, 0);
      
      return {
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        rewards: dayRewards,
        cumulative: rewards
          .filter(reward => reward.reward_date <= date)
          .reduce((sum, reward) => sum + reward.reward_amount, 0)
      };
    });
  };

  const getUserRank = () => {
    const userEntry = leaderboard.find(entry => entry.user_id === user?.id);
    return userEntry?.rank || null;
  };

  const chartData = getChartData();
  const unclaimedRewards = getUnclaimedRewards();
  const totalRewards = getTotalRewards();
  const totalUnclaimed = getTotalUnclaimedRewards();
  const userRank = getUserRank();

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h2 className="text-2xl font-semibold">Rewards & Performance</h2>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-green-500" />
              <div className="text-sm font-medium text-muted-foreground">Total Rewards</div>
            </div>
            <div className="text-2xl font-bold text-green-500">{totalRewards.toFixed(6)}</div>
            <p className="text-xs text-muted-foreground">All-time earnings</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Gift className="h-4 w-4 text-blue-500" />
              <div className="text-sm font-medium text-muted-foreground">Unclaimed</div>
            </div>
            <div className="text-2xl font-bold text-blue-500">{totalUnclaimed.toFixed(6)}</div>
            <p className="text-xs text-muted-foreground">{unclaimedRewards.length} pending</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-purple-500" />
              <div className="text-sm font-medium text-muted-foreground">This Month</div>
            </div>
            <div className="text-2xl font-bold text-purple-500">
              {rewards
                .filter(r => new Date(r.reward_date).getMonth() === new Date().getMonth())
                .reduce((sum, r) => sum + r.reward_amount, 0)
                .toFixed(6)
              }
            </div>
            <p className="text-xs text-muted-foreground">Monthly earnings</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4 text-orange-500" />
              <div className="text-sm font-medium text-muted-foreground">Leaderboard</div>
            </div>
            <div className="text-2xl font-bold text-orange-500">
              {userRank ? `#${userRank}` : 'Unranked'}
            </div>
            <p className="text-xs text-muted-foreground">Your ranking</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-4 md:w-[400px]">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Rewards Over Time</CardTitle>
                <CardDescription>Daily rewards for the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    rewards: {
                      label: "Daily Rewards",
                      color: "hsl(var(--primary))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <XAxis dataKey="date" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="rewards"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary))"
                        fillOpacity={0.2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your rewards</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {unclaimedRewards.length > 0 && (
                  <Button 
                    onClick={handleClaimAllRewards}
                    className="w-full"
                    size="lg"
                    disabled={claimingRewards.length > 0}
                  >
                    <Gift className="mr-2 h-4 w-4" />
                    Claim All Rewards ({totalUnclaimed.toFixed(6)})
                  </Button>
                )}
                
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Performance Summary</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Total Earned</p>
                      <p className="font-semibold">{totalRewards.toFixed(6)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Avg Daily</p>
                      <p className="font-semibold">
                        {(totalRewards / Math.max(1, chartData.length)).toFixed(6)}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="rewards" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Reward History</CardTitle>
                  <CardDescription>All your staking rewards</CardDescription>
                </div>
                {unclaimedRewards.length > 0 && (
                  <Button 
                    onClick={handleClaimAllRewards}
                    disabled={claimingRewards.length > 0}
                  >
                    Claim All ({unclaimedRewards.length})
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {rewards.map((reward) => (
                  <div
                    key={reward.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full ${
                        reward.is_claimed ? 'bg-green-100 dark:bg-green-900' : 'bg-blue-100 dark:bg-blue-900'
                      }`}>
                        {reward.is_claimed ? (
                          <DollarSign className="h-4 w-4 text-green-600" />
                        ) : (
                          <Gift className="h-4 w-4 text-blue-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">
                          {reward.reward_amount.toFixed(6)} {reward.pool.token_type}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {reward.pool.name} • {new Date(reward.reward_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={reward.is_claimed ? "default" : "secondary"}>
                        {reward.is_claimed ? "Claimed" : "Pending"}
                      </Badge>
                      {!reward.is_claimed && (
                        <Button
                          size="sm"
                          onClick={() => handleClaimReward(reward.id)}
                          disabled={claimingRewards.includes(reward.id)}
                        >
                          {claimingRewards.includes(reward.id) ? "Claiming..." : "Claim"}
                        </Button>
                      )}
                    </div>
                  </div>
                ))}

                {rewards.length === 0 && (
                  <div className="text-center py-8">
                    <Gift className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No rewards earned yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Analytics</CardTitle>
              <CardDescription>Detailed breakdown of your staking performance</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  cumulative: {
                    label: "Cumulative Rewards",
                    color: "hsl(var(--primary))",
                  },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <XAxis dataKey="date" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="cumulative"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Staking Leaderboard</span>
              </CardTitle>
              <CardDescription>Top stakers by total amount staked</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((entry, index) => (
                  <div
                    key={entry.user_id}
                    className={`flex items-center justify-between p-4 border rounded-lg ${
                      entry.user_id === user?.id ? 'border-primary bg-primary/5' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index === 0 ? 'bg-yellow-100 text-yellow-600' :
                        index === 1 ? 'bg-gray-100 text-gray-600' :
                        index === 2 ? 'bg-orange-100 text-orange-600' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {entry.rank}
                      </div>
                      <div>
                        <p className="font-medium">
                          {entry.user_id === user?.id ? 'You' : `User ${entry.user_id.slice(-8)}`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {entry.active_stakes} active stakes
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{entry.total_staked.toFixed(2)} Total Staked</p>
                      <p className="text-sm text-green-500">{entry.total_rewards.toFixed(6)} Rewards</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RewardsPerformance;
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Trophy, Medal, Award, Users, TrendingUp, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";
import { supabase } from "@/integrations/supabase/client";

interface LeaderboardEntry {
  user_id: string;
  total_staked: number;
  total_rewards: number;
  active_stakes: number;
  rank?: number;
}

interface StakingLeaderboardProps {
  onNavigateToStake?: () => void;
}

const StakingLeaderboard: React.FC<StakingLeaderboardProps> = ({ onNavigateToStake }) => {
  const { toast } = useToast();
  const { user } = useUser();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("staked");

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      // Mock leaderboard data
      const mockLeaderboard: LeaderboardEntry[] = [
        { user_id: user?.id || 'user-1', total_staked: 5000, total_rewards: 250, active_stakes: 2, rank: 1 },
        { user_id: 'user-2', total_staked: 4500, total_rewards: 220, active_stakes: 3, rank: 2 },
        { user_id: 'user-3', total_staked: 4000, total_rewards: 200, active_stakes: 2, rank: 3 },
        { user_id: 'user-4', total_staked: 3500, total_rewards: 180, active_stakes: 1, rank: 4 },
        { user_id: 'user-5', total_staked: 3000, total_rewards: 150, active_stakes: 2, rank: 5 },
        { user_id: 'user-6', total_staked: 2500, total_rewards: 125, active_stakes: 1, rank: 6 },
        { user_id: 'user-7', total_staked: 2000, total_rewards: 100, active_stakes: 3, rank: 7 },
        { user_id: 'user-8', total_staked: 1800, total_rewards: 90, active_stakes: 2, rank: 8 },
        { user_id: 'user-9', total_staked: 1500, total_rewards: 75, active_stakes: 1, rank: 9 },
        { user_id: 'user-10', total_staked: 1200, total_rewards: 60, active_stakes: 2, rank: 10 }
      ];
      
      setLeaderboard(mockLeaderboard);
    } catch (error: any) {
      toast({
        title: "Error loading leaderboard",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getUserRank = () => {
    const userEntry = leaderboard.find(entry => entry.user_id === user?.id);
    return userEntry?.rank || null;
  };

  const getUserStats = () => {
    return leaderboard.find(entry => entry.user_id === user?.id);
  };

  const getTopStakers = () => {
    return leaderboard.sort((a, b) => b.total_staked - a.total_staked).slice(0, 10);
  };

  const getTopEarners = () => {
    return leaderboard.sort((a, b) => b.total_rewards - a.total_rewards).slice(0, 10);
  };

  const getMostActiveStakers = () => {
    return leaderboard.sort((a, b) => b.active_stakes - a.active_stakes).slice(0, 10);
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-orange-500" />;
      default:
        return <Star className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getRankBadgeVariant = (rank: number) => {
    switch (rank) {
      case 1:
        return "default";
      case 2:
        return "secondary";
      case 3:
        return "outline";
      default:
        return "secondary";
    }
  };

  const formatNumber = (num: number, decimals: number = 2) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num);
  };

  const userRank = getUserRank();
  const userStats = getUserStats();

  if (loading) {
    return (
      <div className="space-y-6">
        <Card className="animate-pulse">
          <CardContent className="p-6">
            <div className="h-8 bg-muted rounded w-1/2 mb-4"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-4 bg-muted rounded"></div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Staking Leaderboard</h2>
        {onNavigateToStake && (
          <Button onClick={onNavigateToStake}>
            <TrendingUp className="mr-2 h-4 w-4" />
            Start Staking
          </Button>
        )}
      </div>

      {/* User Stats */}
      {userStats && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Your Ranking</span>
            </CardTitle>
            <CardDescription>Your current position on the leaderboard</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  {getRankIcon(userRank || 0)}
                  <span className="text-2xl font-bold">#{userRank}</span>
                </div>
                <p className="text-sm text-muted-foreground">Overall Rank</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-2xl font-bold">{formatNumber(userStats.total_staked)}</p>
                <p className="text-sm text-muted-foreground">Total Staked</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-2xl font-bold text-green-500">{formatNumber(userStats.total_rewards, 6)}</p>
                <p className="text-sm text-muted-foreground">Total Rewards</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-2xl font-bold">{userStats.active_stakes}</p>
                <p className="text-sm text-muted-foreground">Active Stakes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-3 md:w-[400px]">
          <TabsTrigger value="staked">Top Stakers</TabsTrigger>
          <TabsTrigger value="rewards">Top Earners</TabsTrigger>
          <TabsTrigger value="active">Most Active</TabsTrigger>
        </TabsList>

        <TabsContent value="staked" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Stakers</CardTitle>
              <CardDescription>Ranked by total amount staked</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {getTopStakers().map((entry, index) => (
                  <div
                    key={entry.user_id}
                    className={`flex items-center justify-between p-4 border rounded-lg transition-colors ${
                      entry.user_id === user?.id
                        ? 'border-primary bg-primary/5'
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getRankIcon(index + 1)}
                        <Badge variant={getRankBadgeVariant(index + 1)}>
                          #{index + 1}
                        </Badge>
                      </div>
                      <div>
                        <p className="font-medium">
                          {entry.user_id === user?.id ? 'You' : `Staker ${entry.user_id.slice(-8)}`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {entry.active_stakes} active positions
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold">{formatNumber(entry.total_staked)} Tokens</p>
                      <p className="text-sm text-green-500">
                        {formatNumber(entry.total_rewards, 6)} Rewards
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rewards" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Earners</CardTitle>
              <CardDescription>Ranked by total rewards earned</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {getTopEarners().map((entry, index) => (
                  <div
                    key={entry.user_id}
                    className={`flex items-center justify-between p-4 border rounded-lg transition-colors ${
                      entry.user_id === user?.id
                        ? 'border-primary bg-primary/5'
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getRankIcon(index + 1)}
                        <Badge variant={getRankBadgeVariant(index + 1)}>
                          #{index + 1}
                        </Badge>
                      </div>
                      <div>
                        <p className="font-medium">
                          {entry.user_id === user?.id ? 'You' : `Earner ${entry.user_id.slice(-8)}`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatNumber(entry.total_staked)} total staked
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-green-500">
                        {formatNumber(entry.total_rewards, 6)} Rewards
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {entry.active_stakes} positions
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Most Active Stakers</CardTitle>
              <CardDescription>Ranked by number of active staking positions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {getMostActiveStakers().map((entry, index) => (
                  <div
                    key={entry.user_id}
                    className={`flex items-center justify-between p-4 border rounded-lg transition-colors ${
                      entry.user_id === user?.id
                        ? 'border-primary bg-primary/5'
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getRankIcon(index + 1)}
                        <Badge variant={getRankBadgeVariant(index + 1)}>
                          #{index + 1}
                        </Badge>
                      </div>
                      <div>
                        <p className="font-medium">
                          {entry.user_id === user?.id ? 'You' : `Staker ${entry.user_id.slice(-8)}`}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatNumber(entry.total_staked)} total staked
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold">{entry.active_stakes} Positions</p>
                      <p className="text-sm text-green-500">
                        {formatNumber(entry.total_rewards, 6)} rewards
                      </p>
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

export default StakingLeaderboard;
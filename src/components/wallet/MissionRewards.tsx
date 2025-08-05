import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { 
  Gift, 
  Target, 
  Star, 
  Zap, 
  Trophy, 
  Clock, 
  Coins,
  Users,
  Heart,
  Play,
  CheckCircle,
  Lock
} from "lucide-react";

interface Mission {
  id: string;
  title: string;
  description: string;
  brand: string;
  brandIcon: string;
  reward: number;
  token: string;
  difficulty: "Easy" | "Medium" | "Hard";
  duration: string;
  progress: number;
  maxProgress: number;
  type: "daily" | "weekly" | "special";
  isCompleted: boolean;
  isLocked: boolean;
  category: "engagement" | "social" | "purchase" | "staking";
}

interface Brand {
  id: string;
  name: string;
  icon: string;
  totalRewards: number;
  completedMissions: number;
  totalMissions: number;
  tier: "Bronze" | "Silver" | "Gold" | "Diamond";
}

const MissionRewards = () => {
  const [activeTab, setActiveTab] = useState("missions");

  const missions: Mission[] = [
    {
      id: "1",
      title: "Follow Golden Dragon",
      description: "Follow the official Golden Dragon brand account and earn 25 GDR tokens",
      brand: "Golden Dragon",
      brandIcon: "🐉",
      reward: 25,
      token: "GDR",
      difficulty: "Easy",
      duration: "1 minute",
      progress: 0,
      maxProgress: 1,
      type: "daily",
      isCompleted: false,
      isLocked: false,
      category: "social"
    },
    {
      id: "2",
      title: "Stake 100 IGL Tokens",
      description: "Stake at least 100 IGL tokens in any staking pool to earn bonus rewards",
      brand: "Incipit Global",
      brandIcon: "💰",
      reward: 50,
      token: "IGL",
      difficulty: "Medium",
      duration: "5 minutes",
      progress: 0,
      maxProgress: 100,
      type: "weekly",
      isCompleted: false,
      isLocked: false,
      category: "staking"
    },
    {
      id: "3",
      title: "Share 3 Posts",
      description: "Share 3 brand posts on social media to earn Silver Phoenix tokens",
      brand: "Silver Phoenix",
      brandIcon: "🦅",
      reward: 40,
      token: "SPX",
      difficulty: "Easy",
      duration: "10 minutes",
      progress: 1,
      maxProgress: 3,
      type: "daily",
      isCompleted: false,
      isLocked: false,
      category: "social"
    },
    {
      id: "4",
      title: "Purchase Premium Content",
      description: "Purchase any premium content from Bronze Tiger collection",
      brand: "Bronze Tiger",
      brandIcon: "🐯",
      reward: 100,
      token: "BTG",
      difficulty: "Hard",
      duration: "Varies",
      progress: 0,
      maxProgress: 1,
      type: "special",
      isCompleted: false,
      isLocked: false,
      category: "purchase"
    },
    {
      id: "5",
      title: "Engage with Community",
      description: "Like and comment on 10 community posts from verified brands",
      brand: "Community",
      brandIcon: "👥",
      reward: 30,
      token: "IGL",
      difficulty: "Medium",
      duration: "20 minutes",
      progress: 3,
      maxProgress: 10,
      type: "daily",
      isCompleted: false,
      isLocked: false,
      category: "engagement"
    },
    {
      id: "6",
      title: "VIP Challenge",
      description: "Complete all weekly missions to unlock this exclusive reward",
      brand: "Incipit Global",
      brandIcon: "💎",
      reward: 500,
      token: "IGL",
      difficulty: "Hard",
      duration: "1 week",
      progress: 0,
      maxProgress: 5,
      type: "special",
      isCompleted: false,
      isLocked: true,
      category: "engagement"
    }
  ];

  const brands: Brand[] = [
    {
      id: "1",
      name: "Golden Dragon",
      icon: "🐉",
      totalRewards: 250,
      completedMissions: 3,
      totalMissions: 5,
      tier: "Gold"
    },
    {
      id: "2",
      name: "Silver Phoenix",
      icon: "🦅",
      totalRewards: 180,
      completedMissions: 2,
      totalMissions: 4,
      tier: "Silver"
    },
    {
      id: "3",
      name: "Bronze Tiger",
      icon: "🐯",
      totalRewards: 120,
      completedMissions: 1,
      totalMissions: 3,
      tier: "Bronze"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-green-100 text-green-700";
      case "Medium": return "bg-amber-100 text-amber-700";
      case "Hard": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "engagement": return <Heart className="h-4 w-4" />;
      case "social": return <Users className="h-4 w-4" />;
      case "purchase": return <Coins className="h-4 w-4" />;
      case "staking": return <Target className="h-4 w-4" />;
      default: return <Star className="h-4 w-4" />;
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Bronze": return "text-amber-600";
      case "Silver": return "text-gray-500";
      case "Gold": return "text-yellow-500";
      case "Diamond": return "text-blue-500";
      default: return "text-gray-400";
    }
  };

  const handleStartMission = (missionId: string) => {
    console.log("Starting mission:", missionId);
    // Here you would implement the mission start logic
  };

  const handleClaimReward = (missionId: string) => {
    console.log("Claiming reward for mission:", missionId);
    // Here you would implement the reward claiming logic
  };

  const activeMissions = missions.filter(m => !m.isCompleted && !m.isLocked);
  const completedMissions = missions.filter(m => m.isCompleted);
  const lockedMissions = missions.filter(m => m.isLocked);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Missions & Rewards</h2>
        <p className="text-muted-foreground">Complete missions to earn BRM tokens and unlock exclusive rewards</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-500/10 to-background">
          <CardContent className="p-4 text-center">
            <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold">{completedMissions.length}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-500/10 to-background">
          <CardContent className="p-4 text-center">
            <Play className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold">{activeMissions.length}</div>
            <div className="text-sm text-muted-foreground">Available</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-500/10 to-background">
          <CardContent className="p-4 text-center">
            <Coins className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl font-bold">1,250</div>
            <div className="text-sm text-muted-foreground">Total Earned</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-amber-500/10 to-background">
          <CardContent className="p-4 text-center">
            <Trophy className="h-8 w-8 text-amber-500 mx-auto mb-2" />
            <div className="text-2xl font-bold">15</div>
            <div className="text-sm text-muted-foreground">Achievements</div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full max-w-md mx-auto">
          <TabsTrigger value="missions">Missions</TabsTrigger>
          <TabsTrigger value="brands">Brands</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
        </TabsList>

        <TabsContent value="missions" className="space-y-6">
          {/* Active Missions */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Play className="h-5 w-5 text-blue-500" />
              Available Missions
            </h3>
            
            <div className="grid gap-4">
              {activeMissions.map(mission => (
                <Card key={mission.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4">
                        <div className="text-3xl">{mission.brandIcon}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">{mission.title}</h4>
                            <Badge className={getDifficultyColor(mission.difficulty)} variant="secondary">
                              {mission.difficulty}
                            </Badge>
                            <Badge variant="outline" className="flex items-center gap-1">
                              {getCategoryIcon(mission.category)}
                              {mission.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{mission.description}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {mission.duration}
                            </span>
                            <span>{mission.brand}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="flex items-center gap-1 font-semibold text-green-600">
                          <Coins className="h-4 w-4" />
                          +{mission.reward} {mission.token}
                        </div>
                      </div>
                    </div>
                    
                    {mission.progress > 0 && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{mission.progress}/{mission.maxProgress}</span>
                        </div>
                        <Progress value={(mission.progress / mission.maxProgress) * 100} className="h-2" />
                      </div>
                    )}
                    
                    <Button 
                      className="w-full"
                      onClick={() => handleStartMission(mission.id)}
                    >
                      Start Mission
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Locked Missions */}
          {lockedMissions.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Lock className="h-5 w-5 text-gray-400" />
                Locked Missions
              </h3>
              
              <div className="grid gap-4">
                {lockedMissions.map(mission => (
                  <Card key={mission.id} className="opacity-60">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="text-3xl grayscale">{mission.brandIcon}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold">{mission.title}</h4>
                              <Lock className="h-4 w-4 text-gray-400" />
                            </div>
                            <p className="text-sm text-muted-foreground">{mission.description}</p>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="flex items-center gap-1 font-semibold text-gray-400">
                            <Coins className="h-4 w-4" />
                            +{mission.reward} {mission.token}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="brands" className="space-y-6">
          <div className="grid gap-4">
            {brands.map(brand => (
              <Card key={brand.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{brand.icon}</div>
                      <div>
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                          {brand.name}
                          <Badge className={getTierColor(brand.tier)} variant="outline">
                            {brand.tier}
                          </Badge>
                        </h3>
                        <div className="text-sm text-muted-foreground">
                          {brand.completedMissions}/{brand.totalMissions} missions completed
                        </div>
                        <div className="text-sm font-medium text-green-600">
                          {brand.totalRewards} tokens earned
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <Progress 
                        value={(brand.completedMissions / brand.totalMissions) * 100} 
                        className="w-24 h-2 mb-2" 
                      />
                      <div className="text-xs text-muted-foreground">
                        {Math.round((brand.completedMissions / brand.totalMissions) * 100)}% complete
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rewards" className="space-y-6">
          <div className="grid gap-4">
            <Card className="bg-gradient-to-br from-green-500/10 to-background">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-green-500" />
                  Completed Missions
                </CardTitle>
                <CardDescription>Your achievement history and claimed rewards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-background">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <div>
                        <div className="font-medium">Daily Social Engagement</div>
                        <div className="text-sm text-muted-foreground">Completed 2 days ago</div>
                      </div>
                    </div>
                    <div className="text-green-600 font-semibold">+50 GDR</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg bg-background">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <div>
                        <div className="font-medium">First Time Staker</div>
                        <div className="text-sm text-muted-foreground">Completed 1 week ago</div>
                      </div>
                    </div>
                    <div className="text-green-600 font-semibold">+100 IGL</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 rounded-lg bg-background">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <div>
                        <div className="font-medium">Community Helper</div>
                        <div className="text-sm text-muted-foreground">Completed 2 weeks ago</div>
                      </div>
                    </div>
                    <div className="text-green-600 font-semibold">+75 SPX</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MissionRewards;
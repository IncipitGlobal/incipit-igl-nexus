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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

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
  const { toast } = useToast();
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
    },
    {
      id: "7",
      title: "Drive with AUTO",
      description: "Test drive the new AUTO token features and earn rewards",
      brand: "AUTO Network",
      brandIcon: "🚗",
      reward: 75,
      token: "AUTO",
      difficulty: "Easy",
      duration: "15 minutes",
      progress: 0,
      maxProgress: 1,
      type: "daily",
      isCompleted: false,
      isLocked: false,
      category: "engagement"
    },
    {
      id: "8",
      title: "Stake AUTO Tokens",
      description: "Stake at least 100 AUTO tokens in the AUTO-IGL farm",
      brand: "AUTO Network",
      brandIcon: "🚗",
      reward: 100,
      token: "AUTO",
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
      id: "9",
      title: "AUTO Referral Challenge",
      description: "Refer 3 friends to use AUTO tokens and earn bonus rewards",
      brand: "AUTO Network",
      brandIcon: "🚗",
      reward: 150,
      token: "AUTO",
      difficulty: "Hard",
      duration: "1 week",
      progress: 0,
      maxProgress: 3,
      type: "special",
      isCompleted: false,
      isLocked: false,
      category: "social"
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
    },
    {
      id: "4",
      name: "AUTO Network",
      icon: "🚗",
      totalRewards: 325,
      completedMissions: 0,
      totalMissions: 3,
      tier: "Silver"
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

  // Mission state management
  const [userMissions, setUserMissions] = useState<Mission[]>(missions);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [missionProgress, setMissionProgress] = useState<Record<string, { progress: number; startedAt: Date | null }>>({});

  const handleStartMission = (missionId: string) => {
    const mission = userMissions.find(m => m.id === missionId);
    if (!mission) return;

    // Set mission as started
    setMissionProgress(prev => ({
      ...prev,
      [missionId]: {
        progress: 0,
        startedAt: new Date()
      }
    }));

    // Update mission state
    setUserMissions(prev => prev.map(m => 
      m.id === missionId 
        ? { ...m, progress: 0 }
        : m
    ));

    // Open mission details modal
    setSelectedMission(mission);
    setIsModalOpen(true);

    // Simulate mission actions based on category
    simulateMissionProgress(mission);
  };

  const simulateMissionProgress = (mission: Mission) => {
    const progressUpdates = mission.maxProgress;
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += 1;
      
      setUserMissions(prev => prev.map(m => 
        m.id === mission.id 
          ? { ...m, progress: currentProgress }
          : m
      ));

      setMissionProgress(prev => ({
        ...prev,
        [mission.id]: {
          ...prev[mission.id],
          progress: currentProgress
        }
      }));

      if (currentProgress >= progressUpdates) {
        clearInterval(interval);
        completeMission(mission);
      }
    }, Math.random() * 2000 + 1000); // Random progress between 1-3 seconds
  };

  const completeMission = (mission: Mission) => {
    setUserMissions(prev => prev.map(m => 
      m.id === mission.id 
        ? { ...m, isCompleted: true, progress: mission.maxProgress }
        : m
    ));

    // Show completion notification
    setTimeout(() => {
      toast({
        title: "Mission Completed! 🎉",
        description: `You earned ${mission.reward} ${mission.token} tokens!`,
      });
    }, 500);
  };

  const handleClaimReward = (missionId: string) => {
    const mission = userMissions.find(m => m.id === missionId);
    if (!mission || !mission.isCompleted) return;
    
    // In a real app, this would update the user's token balance
    console.log(`Claiming ${mission.reward} ${mission.token} tokens`);
    
    toast({
      title: "Reward Claimed!",
      description: `${mission.reward} ${mission.token} tokens added to your wallet.`,
    });
  };

  const activeMissions = userMissions.filter(m => !m.isCompleted && !m.isLocked);
  const completedMissions = userMissions.filter(m => m.isCompleted);
  const lockedMissions = userMissions.filter(m => m.isLocked);
  const inProgressMissions = activeMissions.filter(m => missionProgress[m.id]?.startedAt);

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
                      disabled={missionProgress[mission.id]?.startedAt && !mission.isCompleted}
                    >
                      {missionProgress[mission.id]?.startedAt && !mission.isCompleted 
                        ? "In Progress..." 
                        : mission.isCompleted 
                        ? "Completed" 
                        : "Start Mission"
                      }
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

      {/* Mission Details Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedMission && <span className="text-2xl">{selectedMission.brandIcon}</span>}
              Mission Started
            </DialogTitle>
            <DialogDescription>
              Follow the instructions to complete your mission
            </DialogDescription>
          </DialogHeader>
          
          {selectedMission && (
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">{selectedMission.title}</h4>
                <p className="text-sm text-muted-foreground mb-3">{selectedMission.description}</p>
                
                <div className="flex justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span>{selectedMission.progress}/{selectedMission.maxProgress}</span>
                </div>
                <Progress value={(selectedMission.progress / selectedMission.maxProgress) * 100} className="h-2" />
                
                <div className="flex justify-between items-center mt-3">
                  <Badge className={getDifficultyColor(selectedMission.difficulty)} variant="secondary">
                    {selectedMission.difficulty}
                  </Badge>
                  <div className="text-right">
                    <div className="flex items-center gap-1 font-semibold text-green-600">
                      <Coins className="h-4 w-4" />
                      +{selectedMission.reward} {selectedMission.token}
                    </div>
                  </div>
                </div>
              </div>

              {selectedMission.category === 'social' && (
                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg">
                  <h5 className="font-semibold text-sm mb-2">Social Media Instructions:</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Visit the brand's official social media page</li>
                    <li>• Follow/Like the brand account</li>
                    <li>• Engage with recent posts (like, comment, share)</li>
                    <li>• Mission will auto-complete when actions are verified</li>
                  </ul>
                </div>
              )}

              {selectedMission.category === 'staking' && (
                <div className="bg-purple-50 dark:bg-purple-950/30 p-4 rounded-lg">
                  <h5 className="font-semibold text-sm mb-2">Staking Instructions:</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Navigate to the Staking tab</li>
                    <li>• Choose a staking pool</li>
                    <li>• Stake the required amount of tokens</li>
                    <li>• Mission completes once staking is confirmed</li>
                  </ul>
                </div>
              )}

              {selectedMission.category === 'purchase' && (
                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg">
                  <h5 className="font-semibold text-sm mb-2">Purchase Instructions:</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Browse the brand's premium content</li>
                    <li>• Select and purchase any premium item</li>
                    <li>• Complete the payment process</li>
                    <li>• Mission completes after successful purchase</li>
                  </ul>
                </div>
              )}

              {selectedMission.category === 'engagement' && (
                <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg">
                  <h5 className="font-semibold text-sm mb-2">Community Engagement:</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Visit the community feed</li>
                    <li>• Like and comment on posts from verified brands</li>
                    <li>• Share interesting content</li>
                    <li>• Progress tracked automatically</li>
                  </ul>
                </div>
              )}
              
              {selectedMission.isCompleted && (
                <Button 
                  className="w-full" 
                  onClick={() => handleClaimReward(selectedMission.id)}
                >
                  <Gift className="h-4 w-4 mr-2" />
                  Claim {selectedMission.reward} {selectedMission.token} Reward
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MissionRewards;
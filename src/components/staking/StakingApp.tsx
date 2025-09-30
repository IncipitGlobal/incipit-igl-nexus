import React, { useState } from "react";
import { useUser } from "@/contexts/UserContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Gift, ArrowDownLeft } from "lucide-react";
import StakingDashboard from "./StakingDashboard";
import StakeTokens from "./StakeTokens";
import UnstakeWithdraw from "./UnstakeWithdraw";
import RewardsPerformance from "./RewardsPerformance";

interface StakingAppProps {
  iglBalance: number;
  brmTokens: any[];
}

const StakingApp: React.FC<StakingAppProps> = ({ iglBalance, brmTokens }) => {
  const { user } = useUser();
  const [currentScreen, setCurrentScreen] = useState("dashboard");

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  const handleBack = () => {
    setCurrentScreen("dashboard");
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-semibold">Authentication Required</h2>
          <p className="text-muted-foreground">Please log in to access the staking platform.</p>
        </div>
      </div>
    );
  }

  switch (currentScreen) {
    case "stake":
      return (
        <StakeTokens
          onBack={handleBack}
          iglBalance={iglBalance}
          brmTokens={brmTokens}
        />
      );
    case "unstake":
      return <UnstakeWithdraw onBack={handleBack} />;
    case "rewards":
      return <RewardsPerformance onBack={handleBack} />;
    case "history":
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Staking History</h2>
            <Button variant="outline" onClick={handleBack}>Back to Dashboard</Button>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Staking Activity</CardTitle>
              <CardDescription>Track your staking transactions, rewards, and withdrawals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold">Staked 500 IGL</div>
                      <div className="text-sm text-muted-foreground">Flexible Pool - 8.5% APY</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">+500 IGL</div>
                    <div className="text-sm text-muted-foreground">2 days ago</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Gift className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold">Rewards Claimed</div>
                      <div className="text-sm text-muted-foreground">Daily rewards from staking</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-green-600">+2.35 IGL</div>
                    <div className="text-sm text-muted-foreground">1 day ago</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <ArrowDownLeft className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <div className="font-semibold">Unstaked 100 GDR</div>
                      <div className="text-sm text-muted-foreground">Premium Pool - Lock expired</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">-100 GDR</div>
                    <div className="text-sm text-muted-foreground">3 days ago</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    default:
      return <StakingDashboard onNavigate={handleNavigate} />;
  }
};

export default StakingApp;
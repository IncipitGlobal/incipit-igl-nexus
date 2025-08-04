import React, { useState } from "react";
import { useUser } from "@/contexts/UserContext";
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
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Authentication Required</h2>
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
    default:
      return <StakingDashboard onNavigate={handleNavigate} />;
  }
};

export default StakingApp;
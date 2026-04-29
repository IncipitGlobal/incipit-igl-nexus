
import React, { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useWallet } from "@/hooks/useWallet";
import WalletBalance from "@/components/wallet/WalletBalance";
import TokenTransfer from "@/components/wallet/TokenTransfer";
import ImprovedTransactionHistory from "@/components/wallet/ImprovedTransactionHistory";
import TopUpModal from "@/components/wallet/TopUpModal";
import TokenExchange from "@/components/wallet/TokenExchange";
import WalletGuide from "@/components/wallet/WalletGuide";
import TradingPlatform from "@/components/wallet/TradingPlatform";
import StakingApp from "@/components/staking/StakingApp";
import MissionRewards from "@/components/wallet/MissionRewards";
import PortfolioAnalytics from "@/components/wallet/PortfolioAnalytics";
import YieldFarming from "@/components/wallet/YieldFarming";
import SavingsAccount from "@/components/wallet/SavingsAccount";
import { WalletAIAssistant } from "@/components/wallet/WalletAIAssistant";
import ClaimIGLBonusCard from "@/components/wallet/ClaimIGLBonusCard";
import { useUser } from "@/contexts/UserContext";

const Wallet = () => {
  const { toast } = useToast();
  const { user } = useUser();
  const { balance, creditWallet, debitWallet, loading } = useWallet();
  const [activeTab, setActiveTab] = useState("balance");
  
  // Sync tab with URL hash (e.g., #history)
  useEffect(() => {
    const setTabFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) setActiveTab(hash);
    };
    setTabFromHash();
    window.addEventListener('hashchange', setTabFromHash);
    return () => window.removeEventListener('hashchange', setTabFromHash);
  }, []);

  // Listen for navigation events from other components
  useEffect(() => {
    const handleNavigateToStaking = () => setActiveTab("staking");
    const handleNavigateToTrading = () => setActiveTab("trading");
    const handleNavigateToHistory = () => setActiveTab("history");
    
    window.addEventListener('navigate-to-staking', handleNavigateToStaking);
    window.addEventListener('navigate-to-trading', handleNavigateToTrading);
    window.addEventListener('navigate-to-history', handleNavigateToHistory);
    
    return () => {
      window.removeEventListener('navigate-to-staking', handleNavigateToStaking);
      window.removeEventListener('navigate-to-trading', handleNavigateToTrading);
      window.removeEventListener('navigate-to-history', handleNavigateToHistory);
    };
  }, []);
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);
  const [brmTokens, setBrmTokens] = useState<any[]>([
    { 
      id: "brm-1", 
      name: "Golden Dragon", 
      symbol: "GDR", 
      balance: 250, 
      icon: "🐉",
      priceHistory: [
        { date: '1 week ago', value: 0.22 },
        { date: '6 days ago', value: 0.24 },
        { date: '5 days ago', value: 0.23 },
        { date: '4 days ago', value: 0.25 },
        { date: '3 days ago', value: 0.26 },
        { date: '2 days ago', value: 0.27 },
        { date: 'Yesterday', value: 0.25 },
        { date: 'Today', value: 0.25 }
      ]
    },
    { 
      id: "brm-2", 
      name: "Silver Phoenix", 
      symbol: "SPX", 
      balance: 500, 
      icon: "🦅",
      priceHistory: [
        { date: '1 week ago', value: 0.23 },
        { date: '6 days ago', value: 0.25 },
        { date: '5 days ago', value: 0.24 },
        { date: '4 days ago', value: 0.26 },
        { date: '3 days ago', value: 0.25 },
        { date: '2 days ago', value: 0.24 },
        { date: 'Yesterday', value: 0.25 },
        { date: 'Today', value: 0.25 }
      ]
    },
    { 
      id: "brm-3", 
      name: "Bronze Tiger", 
      symbol: "BTG", 
      balance: 100, 
      icon: "🐯",
      priceHistory: [
        { date: '1 week ago', value: 0.24 },
        { date: '6 days ago', value: 0.26 },
        { date: '5 days ago', value: 0.25 },
        { date: '4 days ago', value: 0.27 },
        { date: '3 days ago', value: 0.26 },
        { date: '2 days ago', value: 0.25 },
        { date: 'Yesterday', value: 0.24 },
        { date: 'Today', value: 0.25 }
      ]
    },
    { 
      id: "brm-4", 
      name: "Auto Token", 
      symbol: "AUTO", 
      balance: 300, 
      icon: "🚗",
      exchangeRate: 0.75, // 1 AUTO = 0.75 IGL
      priceHistory: [
        { date: '1 week ago', value: 0.72 },
        { date: '6 days ago', value: 0.74 },
        { date: '5 days ago', value: 0.73 },
        { date: '4 days ago', value: 0.75 },
        { date: '3 days ago', value: 0.76 },
        { date: '2 days ago', value: 0.74 },
        { date: 'Yesterday', value: 0.75 },
        { date: 'Today', value: 0.75 }
      ]
    }
  ]);
  
  const [transactions, setTransactions] = useState<any[]>([
    // Token Transactions
    { id: "tx-1", type: "receive", amount: 500, token: "IGL", from: "System", to: user?.name || "You", timestamp: new Date(Date.now() - 86400000).toISOString(), status: "completed" },
    { id: "tx-2", type: "send", amount: 150, token: "IGL", from: user?.name || "You", to: "Creative Studios", timestamp: new Date(Date.now() - 172800000).toISOString(), status: "completed" },
    { id: "tx-3", type: "exchange", amount: 50, token: "GDR", tokenAmount: 50, iglAmount: 250, timestamp: new Date(Date.now() - 259200000).toISOString(), status: "completed" },
    { id: "tx-4", type: "purchase", amount: 300, token: "IGL", timestamp: new Date(Date.now() - 3600 * 1000 * 24 * 4).toISOString(), status: "completed" },
    { id: "tx-5", type: "burn", amount: 20, token: "SPX", timestamp: new Date(Date.now() - 3600 * 1000 * 24 * 5).toISOString(), status: "completed" },
    { id: "tx-6", type: "transaction_fee", amount: 2, token: "IGL", timestamp: new Date(Date.now() - 3600 * 1000 * 24 * 6).toISOString(), status: "completed" },
    { id: "tx-7", type: "trading_fee", amount: 1.25, token: "IGL", timestamp: new Date(Date.now() - 3600 * 1000 * 24 * 7).toISOString(), status: "completed" },
    // Rewards & Incentives
    { id: "tx-8", type: "reward_earned", amount: 75, token: "IGL", timestamp: new Date(Date.now() - 3600 * 1000 * 12).toISOString(), status: "completed" },
    { id: "tx-9", type: "fan_challenge_win", amount: 120, token: "IGL", timestamp: new Date(Date.now() - 3600 * 1000 * 36).toISOString(), status: "completed" },
    { id: "tx-10", type: "referral_bonus", amount: 50, token: "IGL", timestamp: new Date(Date.now() - 3600 * 1000 * 60).toISOString(), status: "completed" },
    { id: "tx-11", type: "loyalty_milestone", amount: 40, token: "IGL", timestamp: new Date(Date.now() - 3600 * 1000 * 84).toISOString(), status: "completed" },
    // Royalty Events
    { id: "tx-12", type: "royalty_received", amount: 500, token: "IGL", timestamp: new Date(Date.now() - 3600 * 1000 * 100).toISOString(), status: "completed" },
    { id: "tx-13", type: "royalty_sent", amount: 200, token: "IGL", timestamp: new Date(Date.now() - 3600 * 1000 * 110).toISOString(), status: "completed" },
  ]);

  const handleTokenTransfer = async (data: any) => {
    if (data.token === "IGL") {
      if (data.amount <= balance) {
        const result = await debitWallet(data.amount, 'transfer', `Transfer to ${data.recipient}`);
        
        if (result.success) {
          const newTransaction = {
            id: `tx-${transactions.length + 1}`,
            type: data.type,
            amount: data.amount,
            token: "IGL",
            from: user?.name || "You",
            to: data.recipient,
            timestamp: new Date().toISOString(),
            status: "completed"
          };
          
          setTransactions([newTransaction, ...transactions]);
          
          toast({
            title: "Transfer Successful",
            description: `${data.amount} IGL has been ${data.type === 'send' ? 'sent to' : 'donated to'} ${data.recipient}.`,
          });
        } else {
          toast({
            title: "Transfer Failed",
            description: result.error || "Failed to complete transfer.",
            variant: "destructive"
          });
        }
      } else {
        toast({
          title: "Transfer Failed",
          description: "Insufficient IGL balance for this transfer.",
          variant: "destructive"
        });
      }
    } else {
      // Handle BRM token transfers
      const tokenIndex = brmTokens.findIndex(t => t.symbol === data.token);
      if (tokenIndex >= 0 && brmTokens[tokenIndex].balance >= data.amount) {
        const updatedTokens = [...brmTokens];
        updatedTokens[tokenIndex] = {
          ...updatedTokens[tokenIndex],
          balance: updatedTokens[tokenIndex].balance - data.amount
        };
        setBrmTokens(updatedTokens);
        
        const newTransaction = {
          id: `tx-${transactions.length + 1}`,
          type: data.type,
          amount: data.amount,
          token: data.token,
          from: user?.name || "You",
          to: data.recipient,
          timestamp: new Date().toISOString(),
          status: "completed"
        };
        
        setTransactions([newTransaction, ...transactions]);
        
        toast({
          title: "Transfer Successful",
          description: `${data.amount} ${data.token} has been ${data.type === 'send' ? 'sent to' : 'donated to'} ${data.recipient}.`,
        });
      } else {
        toast({
          title: "Transfer Failed",
          description: `Insufficient ${data.token} balance for this transfer.`,
          variant: "destructive"
        });
      }
    }
  };

  const handleExchangeTokens = async (data: any) => {
    const { fromToken, toToken, fromAmount, exchangeRate } = data;
    const toAmount = fromAmount * exchangeRate;
    
    if (fromToken !== "IGL") {
      const tokenIndex = brmTokens.findIndex(t => t.symbol === fromToken);
      if (tokenIndex >= 0 && brmTokens[tokenIndex].balance >= fromAmount) {
        const updatedTokens = [...brmTokens];
        updatedTokens[tokenIndex] = {
          ...updatedTokens[tokenIndex],
          balance: updatedTokens[tokenIndex].balance - fromAmount
        };
        setBrmTokens(updatedTokens);
        
        const result = await creditWallet(toAmount, 'exchange', `Exchange ${fromAmount} ${fromToken} to IGL`);
        
        if (result.success) {
          const newTransaction = {
            id: `tx-${transactions.length + 1}`,
            type: "exchange",
            amount: fromAmount,
            token: fromToken,
            tokenAmount: fromAmount,
            iglAmount: toAmount,
            timestamp: new Date().toISOString(),
            status: "completed"
          };
          
          setTransactions([newTransaction, ...transactions]);
          
          toast({
            title: "Exchange Successful",
            description: `${fromAmount} ${fromToken} has been exchanged for ${toAmount} IGL.`,
          });
        }
      } else {
        toast({
          title: "Exchange Failed",
          description: `Insufficient ${fromToken} balance for this exchange.`,
          variant: "destructive"
        });
      }
    } else {
      if (balance >= fromAmount) {
        const result = await debitWallet(fromAmount, 'exchange', `Exchange IGL to ${toToken}`);
        
        if (result.success) {
          const tokenIndex = brmTokens.findIndex(t => t.symbol === toToken);
          if (tokenIndex >= 0) {
            const updatedTokens = [...brmTokens];
            updatedTokens[tokenIndex] = {
              ...updatedTokens[tokenIndex],
              balance: updatedTokens[tokenIndex].balance + toAmount
            };
            setBrmTokens(updatedTokens);
            
            const newTransaction = {
              id: `tx-${transactions.length + 1}`,
              type: "exchange",
              amount: toAmount,
              token: toToken,
              tokenAmount: toAmount,
              iglAmount: fromAmount,
              timestamp: new Date().toISOString(),
              status: "completed"
            };
            
            setTransactions([newTransaction, ...transactions]);
            
            toast({
              title: "Exchange Successful",
              description: `${fromAmount} IGL has been exchanged for ${toAmount} ${toToken}.`,
            });
          }
        }
      } else {
        toast({
          title: "Exchange Failed",
          description: "Insufficient IGL balance for this exchange.",
          variant: "destructive"
        });
      }
    }
  };
  
  const handleTopUp = async (amount: number) => {
    const result = await creditWallet(amount, 'topup', 'Wallet top up via payment');
    
    if (result.success) {
      const newTransaction = {
        id: `tx-${transactions.length + 1}`,
        type: "topup",
        amount: amount,
        token: "IGL",
        from: "Payment System",
        to: user?.name || "You",
        timestamp: new Date().toISOString(),
        status: "completed"
      };
      
      setTransactions([newTransaction, ...transactions]);
      
      toast({
        title: "Top Up Successful",
        description: `${amount} IGL has been added to your wallet.`,
      });
      
      setIsTopUpModalOpen(false);
    } else {
      toast({
        title: "Top Up Failed",
        description: result.error || "Failed to top up wallet.",
        variant: "destructive"
      });
    }
  };

  const handleFarmDeposit = async (poolId: string, amount: number) => {
    const result = await debitWallet(amount, 'farming', `Stake in farming pool ${poolId}`);
    if (result.success) {
      toast({
        title: "Farming Started",
        description: `${amount} IGL staked in farming pool.`,
      });
    }
  };

  const handleSavingsDeposit = async (amount: number) => {
    const result = await debitWallet(amount, 'savings', 'Deposit to savings account');
    if (result.success) {
      toast({
        title: "Deposit Successful",
        description: `${amount} IGL deposited to savings.`,
      });
    }
  };

  const handleSavingsWithdraw = async (amount: number) => {
    const result = await creditWallet(amount, 'savings', 'Withdraw from savings account');
    if (result.success) {
      toast({
        title: "Withdrawal Successful",
        description: `${amount} IGL withdrawn from savings.`,
      });
    }
  };

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Digital Wallet</h1>
      </div>

      <ClaimIGLBonusCard onViewHistory={() => setActiveTab("history")} />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-4 md:grid-cols-12 md:w-full">
          <TabsTrigger value="balance">Balance</TabsTrigger>
          <TabsTrigger value="transfer">Transfer</TabsTrigger>
          <TabsTrigger value="exchange">Exchange</TabsTrigger>
          <TabsTrigger value="trading">Trading</TabsTrigger>
          <TabsTrigger value="staking">Staking</TabsTrigger>
          <TabsTrigger value="farming">Farming</TabsTrigger>
          <TabsTrigger value="savings">Savings</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="missions">Missions</TabsTrigger>
          <TabsTrigger value="ai-advisor">AI Advisor</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="guide">Guide</TabsTrigger>
        </TabsList>

        <TabsContent value="balance" className="space-y-4">
          <WalletBalance 
            iglBalance={balance} 
            brmTokens={brmTokens} 
            onTopUp={() => setIsTopUpModalOpen(true)} 
          />
        </TabsContent>

        <TabsContent value="transfer" className="space-y-4">
          <TokenTransfer 
            iglBalance={balance}
            brmTokens={brmTokens}
            onTransfer={handleTokenTransfer}
          />
        </TabsContent>
        
        <TabsContent value="exchange" className="space-y-4">
          <TokenExchange
            iglBalance={balance}
            brmTokens={brmTokens}
            onExchange={handleExchangeTokens}
          />
        </TabsContent>
        
        <TabsContent value="trading" className="space-y-4">
          <TradingPlatform
            iglBalance={balance}
            brmTokens={brmTokens}
            onTrade={handleTokenTransfer}
          />
        </TabsContent>
        
        <TabsContent value="staking" className="space-y-4">
          <StakingApp
            iglBalance={balance}
            brmTokens={brmTokens}
          />
        </TabsContent>

        <TabsContent value="farming" className="space-y-4">
          <YieldFarming 
            iglBalance={balance}
            onFarm={handleFarmDeposit}
          />
        </TabsContent>

        <TabsContent value="savings" className="space-y-4">
          <SavingsAccount 
            iglBalance={balance}
            onDeposit={handleSavingsDeposit}
            onWithdraw={handleSavingsWithdraw}
          />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <PortfolioAnalytics 
            iglBalance={balance}
            brmTokens={brmTokens}
          />
        </TabsContent>

        <TabsContent value="missions" className="space-y-4">
          <MissionRewards />
        </TabsContent>

        <TabsContent value="ai-advisor" className="space-y-4">
          <WalletAIAssistant 
            iglBalance={balance}
            brmTokens={brmTokens}
            stakingData={{ totalStaked: 0, rewards: 0, apy: 5.2 }}
            farmingData={{ totalFarmed: 0, pendingRewards: 0 }}
          />
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <ImprovedTransactionHistory transactions={transactions} />
        </TabsContent>

        <TabsContent value="guide" className="space-y-4">
          <WalletGuide />
        </TabsContent>
      </Tabs>
      
      <TopUpModal 
        isOpen={isTopUpModalOpen} 
        onClose={() => setIsTopUpModalOpen(false)} 
        onTopUp={handleTopUp}
      />
    </div>
  );
};

export default Wallet;

import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PiggyBank, TrendingUp, Calendar, Wallet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SavingsAccountProps {
  iglBalance: number;
  onDeposit: (amount: number, accountType: string) => void;
  onWithdraw: (amount: number, accountType: string) => void;
}

interface SavingsAccount {
  id: string;
  name: string;
  type: 'flexible' | 'fixed';
  balance: number;
  apy: number;
  interestEarned: number;
  minDeposit: number;
  lockPeriod?: string;
  daysRemaining?: number;
  icon: string;
}

const SavingsAccount: React.FC<SavingsAccountProps> = ({ iglBalance, onDeposit, onWithdraw }) => {
  const { toast } = useToast();
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const accounts: SavingsAccount[] = [
    {
      id: "flex-1",
      name: "Flexible Savings",
      type: "flexible",
      balance: 1000,
      apy: 5.5,
      interestEarned: 55,
      minDeposit: 50,
      icon: "💰"
    },
    {
      id: "fixed-30",
      name: "30-Day Fixed",
      type: "fixed",
      balance: 2000,
      apy: 8.0,
      interestEarned: 160,
      minDeposit: 100,
      lockPeriod: "30 days",
      daysRemaining: 15,
      icon: "🔒"
    },
    {
      id: "fixed-90",
      name: "90-Day Fixed",
      type: "fixed",
      balance: 5000,
      apy: 12.5,
      interestEarned: 625,
      minDeposit: 500,
      lockPeriod: "90 days",
      daysRemaining: 60,
      icon: "💎"
    },
    {
      id: "auto-flex",
      name: "AUTO Flexible Savings",
      type: "flexible",
      balance: 800,
      apy: 7.5,
      interestEarned: 60,
      minDeposit: 50,
      icon: "🚗"
    },
    {
      id: "auto-fixed",
      name: "AUTO 60-Day Boost",
      type: "fixed",
      balance: 1500,
      apy: 15.0,
      interestEarned: 225,
      minDeposit: 200,
      lockPeriod: "60 days",
      daysRemaining: 30,
      icon: "🚀"
    },
  ];

  const totalSavings = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const totalInterest = accounts.reduce((sum, acc) => sum + acc.interestEarned, 0);

  const handleDeposit = (accountId: string) => {
    const amount = parseFloat(depositAmount);
    const account = accounts.find(a => a.id === accountId);

    if (!account) return;

    if (isNaN(amount) || amount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid deposit amount.",
        variant: "destructive"
      });
      return;
    }

    if (amount < account.minDeposit) {
      toast({
        title: "Below Minimum",
        description: `Minimum deposit is ${account.minDeposit} IGL.`,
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

    onDeposit(amount, accountId);
    toast({
      title: "Deposit Successful!",
      description: `${amount} IGL deposited to ${account.name}.`,
    });
    setDepositAmount("");
  };

  const handleWithdraw = (accountId: string) => {
    const amount = parseFloat(withdrawAmount);
    const account = accounts.find(a => a.id === accountId);

    if (!account) return;

    if (isNaN(amount) || amount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid withdrawal amount.",
        variant: "destructive"
      });
      return;
    }

    if (amount > account.balance) {
      toast({
        title: "Insufficient Balance",
        description: "You don't have enough funds in this account.",
        variant: "destructive"
      });
      return;
    }

    if (account.type === 'fixed' && account.daysRemaining && account.daysRemaining > 0) {
      toast({
        title: "Early Withdrawal Penalty",
        description: `Withdrawing before ${account.lockPeriod} ends will incur a 5% penalty.`,
        variant: "destructive"
      });
      return;
    }

    onWithdraw(amount, accountId);
    toast({
      title: "Withdrawal Successful!",
      description: `${amount} IGL withdrawn from ${account.name}.`,
    });
    setWithdrawAmount("");
  };

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <Card className="bg-gradient-to-br from-purple-50 via-background to-background border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PiggyBank className="h-5 w-5 text-purple-600" />
            Savings Overview
          </CardTitle>
          <CardDescription>
            Earn interest on your IGL tokens with flexible or fixed-term accounts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-background rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {totalSavings.toLocaleString()} IGL
              </div>
              <div className="text-sm text-muted-foreground">Total Savings</div>
            </div>
            <div className="text-center p-4 bg-background rounded-lg">
              <div className="text-2xl font-bold text-emerald-600">
                +{totalInterest.toFixed(2)} IGL
              </div>
              <div className="text-sm text-muted-foreground">Interest Earned</div>
            </div>
            <div className="text-center p-4 bg-background rounded-lg">
              <div className="text-2xl font-bold text-amber-600">
                {iglBalance.toLocaleString()} IGL
              </div>
              <div className="text-sm text-muted-foreground">Available Balance</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Savings Accounts */}
      <Tabs defaultValue="flexible" className="space-y-4">
        <TabsList>
          <TabsTrigger value="flexible">Flexible Savings</TabsTrigger>
          <TabsTrigger value="fixed">Fixed-Term Savings</TabsTrigger>
        </TabsList>

        <TabsContent value="flexible" className="space-y-4">
          {accounts
            .filter(acc => acc.type === 'flexible')
            .map(account => (
              <Card key={account.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{account.icon}</div>
                      <div>
                        <CardTitle>{account.name}</CardTitle>
                        <CardDescription>Withdraw anytime</CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-emerald-600">{account.apy}% APY</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Balance</div>
                      <div className="text-xl font-semibold">{account.balance.toLocaleString()} IGL</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Interest Earned</div>
                      <div className="text-xl font-semibold text-emerald-600">
                        +{account.interestEarned.toFixed(2)} IGL
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Deposit Amount</Label>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          placeholder={`Min: ${account.minDeposit}`}
                          value={depositAmount}
                          onChange={(e) => setDepositAmount(e.target.value)}
                        />
                        <Button onClick={() => handleDeposit(account.id)}>
                          Deposit
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Withdraw Amount</Label>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          placeholder="Amount"
                          value={withdrawAmount}
                          onChange={(e) => setWithdrawAmount(e.target.value)}
                        />
                        <Button onClick={() => handleWithdraw(account.id)} variant="outline">
                          Withdraw
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="fixed" className="space-y-4">
          {accounts
            .filter(acc => acc.type === 'fixed')
            .map(account => (
              <Card key={account.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{account.icon}</div>
                      <div>
                        <CardTitle>{account.name}</CardTitle>
                        <CardDescription>Locked for {account.lockPeriod}</CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-600">{account.apy}% APY</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Balance</div>
                      <div className="text-xl font-semibold">{account.balance.toLocaleString()} IGL</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Interest Earned</div>
                      <div className="text-xl font-semibold text-emerald-600">
                        +{account.interestEarned.toFixed(2)} IGL
                      </div>
                    </div>
                  </div>

                  {account.daysRemaining !== undefined && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Lock Period Progress</span>
                        <span className="font-medium">{account.daysRemaining} days remaining</span>
                      </div>
                      <Progress 
                        value={((parseInt(account.lockPeriod!) - account.daysRemaining) / parseInt(account.lockPeriod!)) * 100} 
                        className="h-2"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label>Deposit Amount</Label>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        placeholder={`Min: ${account.minDeposit}`}
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                      />
                      <Button onClick={() => handleDeposit(account.id)}>
                        Deposit
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      New deposits will be locked for {account.lockPeriod}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SavingsAccount;

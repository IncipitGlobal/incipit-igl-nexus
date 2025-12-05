
import React, { useState } from "react";
import { 
  Wallet as WalletIcon, 
  ArrowRight,
  ArrowLeft,
  Clock,
  TrendingUp,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useWallet } from "@/hooks/useWallet";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import TopUpModal from "@/components/wallet/TopUpModal";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";

const ProfileWallet: React.FC = () => {
  const { balance, creditWallet } = useWallet();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [showTopUp, setShowTopUp] = useState(false);
  
  // Mock BRM tokens data - in real app this would come from API
  const brmTokens = [
    { 
      id: "brm-1", 
      name: "Golden Dragon", 
      symbol: "GDR", 
      balance: 250, 
      icon: "🐉",
      value: 62.5 // 250 * 0.25 USD
    },
    { 
      id: "brm-2", 
      name: "Silver Phoenix", 
      symbol: "SPX", 
      balance: 500, 
      icon: "🦅",
      value: 125 // 500 * 0.25 USD
    },
    { 
      id: "brm-3", 
      name: "Bronze Tiger", 
      symbol: "BTG", 
      balance: 100, 
      icon: "🐯",
      value: 25 // 100 * 0.25 USD
    }
  ];
  
  const totalBrmValue = brmTokens.reduce((sum, token) => sum + token.value, 0);
  const iglValue = balance * 1; // Assuming 1 IGL = 1 USD
  const totalPortfolioValue = iglValue + totalBrmValue;
  
  const handleTopUp = () => {
    setShowTopUp(true);
  };

  const handleConfirmTopUp = async (amount: number) => {
    const result = await creditWallet(amount, 'topup', 'Wallet top up');
    if (result.success) {
      toast({
        title: "Top up successful",
        description: `${amount} IGL added to your wallet`,
      });
    } else {
      toast({
        title: "Top up failed",
        description: result.error || "Failed to top up wallet",
        variant: "destructive"
      });
    }
    setShowTopUp(false);
  };
  const transactions = [
    { 
      id: 'tx-1',
      date: '2025-05-15',
      type: 'incoming', 
      amount: 500, 
      currency: 'IGL',
      description: 'IP License Royalty Payment',
      status: 'completed'
    },
    { 
      id: 'tx-2',
      date: '2025-05-10',
      type: 'outgoing', 
      amount: 250, 
      currency: 'IGL',
      description: 'Service Provider Payment',
      status: 'completed'
    },
    { 
      id: 'tx-3',
      date: '2025-05-01',
      type: 'incoming', 
      amount: 1000, 
      currency: 'IGL',
      description: 'Wallet Top Up',
      status: 'completed'
    },
    { 
      id: 'tx-4',
      date: '2025-04-28',
      type: 'outgoing', 
      amount: 350, 
      currency: 'IGL',
      description: 'IP Registration Fee',
      status: 'processing'
    },
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <WalletIcon className="size-5 text-primary" />
          My Wallet
        </h2>
        <Link to="/dashboard/wallet">
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Full Wallet
          </Button>
        </Link>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-3 w-full">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="assets">Assets</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Portfolio Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Portfolio Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">${totalPortfolioValue.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">Total Value</p>
                </div>
                <div className="text-center p-4 bg-accent/5 rounded-lg">
                  <p className="text-2xl font-bold text-accent">{balance.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">IGL Tokens</p>
                </div>
                <div className="text-center p-4 bg-secondary/5 rounded-lg">
                  <p className="text-2xl font-bold text-secondary-foreground">{brmTokens.length}</p>
                  <p className="text-sm text-muted-foreground">BRM Types</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">IGL Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col">
                  <p className="text-3xl font-semibold">{balance.toLocaleString()}</p>
                  <p className="text-sm mt-1 text-muted-foreground">≈ ${iglValue.toFixed(2)} USD</p>
                  
                  <div className="mt-4 flex gap-2">
                    <Button 
                      onClick={handleTopUp} 
                      variant="outline" 
                      size="sm"
                    >
                      Top Up
                    </Button>
                    <Link to="/dashboard/wallet">
                      <Button variant="outline" size="sm">
                        Transfer
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium">BRM Portfolio</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col">
                  <p className="text-3xl font-semibold">{brmTokens.reduce((sum, token) => sum + token.balance, 0).toLocaleString()}</p>
                  <p className="text-sm mt-1 text-muted-foreground">≈ ${totalBrmValue.toFixed(2)} USD</p>
                  
                  <div className="mt-4 flex gap-2">
                    <Link to="/dashboard/wallet">
                      <Button variant="outline" size="sm">
                        Exchange
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm">
                      View Rights
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="assets" className="space-y-4">
          <div className="grid gap-4">
            {brmTokens.map((token) => (
              <Card key={token.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{token.icon}</span>
                      <div>
                        <h3 className="font-medium">{token.name}</h3>
                        <p className="text-sm text-muted-foreground">{token.symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{token.balance.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">${token.value.toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.slice(0, 5).map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{transaction.date}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {transaction.type === 'incoming' ? (
                            <ArrowRight className="size-4 text-green-500" />
                          ) : (
                            <ArrowLeft className="size-4 text-amber-500" />
                          )}
                          {transaction.description}
                        </div>
                      </TableCell>
                      <TableCell className={transaction.type === 'incoming' ? 'text-green-600' : 'text-amber-600'}>
                        {transaction.type === 'incoming' ? '+' : '-'}{transaction.amount} {transaction.currency}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {transaction.status === 'processing' ? (
                            <>
                              <Clock className="size-3 text-amber-500" />
                              <span className="text-amber-500 text-sm">Processing</span>
                            </>
                          ) : (
                            <span className="text-green-600 text-sm">Completed</span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              <div className="mt-4 text-center">
                <Link to="/dashboard/wallet">
                  <Button variant="outline" size="sm">
                    View All Transactions
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <TopUpModal
        isOpen={showTopUp}
        onClose={() => setShowTopUp(false)}
        onTopUp={handleConfirmTopUp}
      />

    </div>
  );
};

export default ProfileWallet;

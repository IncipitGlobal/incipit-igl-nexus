
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownLeft, RefreshCcw, Plus, Eye, Calendar, Search, Filter, TrendingUp, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface Transaction {
  id: string;
  type: "send" | "receive" | "exchange" | "topup" | "donate" | "purchase" | "burn" | "trading_fee" | "transaction_fee" | "reward_earned" | "fan_challenge_win" | "referral_bonus" | "loyalty_milestone" | "royalty_received" | "royalty_sent" | "farming_stake" | "farming_unstake" | "farming_claim" | "savings_deposit" | "savings_withdraw" | "savings_interest";
  amount: number;
  token: string;
  from?: string;
  to?: string;
  tokenAmount?: number;
  iglAmount?: number;
  timestamp: string;
  status: "pending" | "completed" | "failed";
  category?: "token_transaction" | "rewards_incentives" | "royalty_events" | "farming" | "savings";
  poolName?: string;
  accountType?: string;
  apyRate?: number;
}

interface TransactionHistoryProps {
  transactions: Transaction[];
}

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions }) => {
  const [filter, setFilter] = useState("");
  const [tokenFilter, setTokenFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "analytics">("list");
  
  const filteredTransactions = transactions.filter(tx => {
    if (filter && filter !== "all-types" && !tx.type.includes(filter)) return false;
    if (tokenFilter && tokenFilter !== "all-tokens" && tx.token !== tokenFilter) return false;
    if (searchQuery && !getTransactionLabel(tx).toLowerCase().includes(searchQuery.toLowerCase()) && 
        !tx.token.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Analytics data
  const transactionsByType = transactions.reduce((acc, tx) => {
    acc[tx.type] = (acc[tx.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const transactionsByToken = transactions.reduce((acc, tx) => {
    acc[tx.token] = (acc[tx.token] || 0) + tx.amount;
    return acc;
  }, {} as Record<string, number>);

  const chartDataByType = Object.entries(transactionsByType).map(([type, count]) => ({
    type: type.charAt(0).toUpperCase() + type.slice(1),
    count
  }));

  const chartDataByToken = Object.entries(transactionsByToken).map(([token, amount]) => ({
    token,
    amount
  }));

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))', 'hsl(var(--muted))'];

  // Recent activity (last 7 days)
  const recentActivity = transactions.filter(tx => {
    const txDate = new Date(tx.timestamp);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return txDate >= sevenDaysAgo;
  }).length;
  
  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "send":
      case "donate":
      case "royalty_sent":
      case "farming_unstake":
      case "savings_withdraw":
        return <ArrowUpRight className="size-4 text-red-500" />;
      case "receive":
      case "royalty_received":
      case "reward_earned":
      case "fan_challenge_win":
      case "referral_bonus":
      case "loyalty_milestone":
      case "farming_claim":
      case "savings_interest":
        return <ArrowDownLeft className="size-4 text-green-500" />;
      case "exchange":
        return <RefreshCcw className="size-4 text-blue-500" />;
      case "topup":
      case "purchase":
      case "farming_stake":
      case "savings_deposit":
        return <Plus className="size-4 text-purple-500" />;
      case "burn":
        return <TrendingUp className="size-4 text-orange-500" />;
      case "trading_fee":
      case "transaction_fee":
        return <Activity className="size-4 text-yellow-500" />;
      default:
        return <Activity className="size-4 text-gray-500" />;
    }
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };
  
  const getTransactionLabel = (transaction: Transaction): string => {
    switch (transaction.type) {
      case "send":
        return `Sent ${transaction.amount} ${transaction.token} to ${transaction.to}`;
      case "receive":
        return `Received ${transaction.amount} ${transaction.token} from ${transaction.from}`;
      case "exchange":
        return `Exchanged ${transaction.tokenAmount} ${transaction.token} for ${transaction.iglAmount} IGL`;
      case "topup":
        return `Added ${transaction.amount} ${transaction.token} to wallet`;
      case "donate":
        return `Donated ${transaction.amount} ${transaction.token} to ${transaction.to}`;
      case "purchase":
        return `Purchased ${transaction.amount} ${transaction.token}`;
      case "burn":
        return `Burned ${transaction.amount} ${transaction.token}`;
      case "trading_fee":
        return `Trading fee: ${transaction.amount} ${transaction.token}`;
      case "transaction_fee":
        return `Transaction fee: ${transaction.amount} ${transaction.token}`;
      case "reward_earned":
        return `Earned ${transaction.amount} ${transaction.token} reward`;
      case "fan_challenge_win":
        return `Won ${transaction.amount} ${transaction.token} from fan challenge`;
      case "referral_bonus":
        return `Received ${transaction.amount} ${transaction.token} referral bonus`;
      case "loyalty_milestone":
        return `Earned ${transaction.amount} ${transaction.token} loyalty milestone reward`;
      case "royalty_received":
        return `Received ${transaction.amount} ${transaction.token} royalty payment`;
      case "royalty_sent":
        return `Sent ${transaction.amount} ${transaction.token} royalty payment`;
      case "farming_stake":
        return `Staked ${transaction.amount} ${transaction.token} in ${transaction.poolName}`;
      case "farming_unstake":
        return `Unstaked ${transaction.amount} ${transaction.token} from ${transaction.poolName}`;
      case "farming_claim":
        return `Claimed ${transaction.amount} ${transaction.token} farming rewards`;
      case "savings_deposit":
        return `Deposited ${transaction.amount} ${transaction.token} to ${transaction.accountType} savings`;
      case "savings_withdraw":
        return `Withdrew ${transaction.amount} ${transaction.token} from ${transaction.accountType} savings`;
      case "savings_interest":
        return `Earned ${transaction.amount} ${transaction.token} savings interest`;
      default:
        return `${transaction.type} ${transaction.amount} ${transaction.token}`;
    }
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-500";
      case "pending": return "bg-amber-500";
      case "failed": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };
  
  // Get unique tokens from transactions
  const uniqueTokens = Array.from(new Set(transactions.map(tx => tx.token)));

  return (
    <div className="space-y-6">
      {/* Transaction Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-background">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <div className="text-sm font-medium">Total Transactions</div>
            </div>
            <div className="text-2xl font-bold mt-2">{transactions.length}</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-emerald-500/10 to-background">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              <div className="text-sm font-medium">Recent Activity</div>
            </div>
            <div className="text-2xl font-bold mt-2">{recentActivity}</div>
            <div className="text-xs text-muted-foreground">Last 7 days</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-amber-500/10 to-background">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <RefreshCcw className="h-4 w-4 text-amber-600" />
              <div className="text-sm font-medium">Exchanges</div>
            </div>
            <div className="text-2xl font-bold mt-2">{transactionsByType.exchange || 0}</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-500/10 to-background">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Plus className="h-4 w-4 text-purple-600" />
              <div className="text-sm font-medium">Top-ups</div>
            </div>
            <div className="text-2xl font-bold mt-2">{transactionsByType.topup || 0}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Transaction History
              </CardTitle>
              <CardDescription>View and analyze your token transactions</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                List
              </Button>
              <Button
                variant={viewMode === "analytics" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("analytics")}
              >
                Analytics
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          {viewMode === "list" ? (
            <>
              <div className="flex flex-wrap gap-2 mb-4">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="flex-1 min-w-[120px]">
                  <Select value={filter} onValueChange={setFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-types">All types</SelectItem>
                      <SelectItem value="send">Sent</SelectItem>
                      <SelectItem value="receive">Received</SelectItem>
                      <SelectItem value="exchange">Exchange</SelectItem>
                      <SelectItem value="topup">Top up</SelectItem>
                      <SelectItem value="purchase">Purchase</SelectItem>
                      <SelectItem value="burn">Burn</SelectItem>
                      <SelectItem value="trading_fee">Trading Fee</SelectItem>
                      <SelectItem value="transaction_fee">Transaction Fee</SelectItem>
                      <SelectItem value="reward_earned">Reward Earned</SelectItem>
                      <SelectItem value="fan_challenge_win">Challenge Win</SelectItem>
                      <SelectItem value="referral_bonus">Referral Bonus</SelectItem>
                      <SelectItem value="loyalty_milestone">Loyalty Milestone</SelectItem>
                      <SelectItem value="royalty_received">Royalty Received</SelectItem>
                      <SelectItem value="royalty_sent">Royalty Sent</SelectItem>
                      <SelectItem value="donate">Donations</SelectItem>
                      <SelectItem value="farming_stake">Farming Stake</SelectItem>
                      <SelectItem value="farming_unstake">Farming Unstake</SelectItem>
                      <SelectItem value="farming_claim">Farming Claim</SelectItem>
                      <SelectItem value="savings_deposit">Savings Deposit</SelectItem>
                      <SelectItem value="savings_withdraw">Savings Withdraw</SelectItem>
                      <SelectItem value="savings_interest">Savings Interest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex-1 min-w-[120px]">
                  <Select value={tokenFilter} onValueChange={setTokenFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All tokens" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-tokens">All tokens</SelectItem>
                      {uniqueTokens.map(token => (
                        <SelectItem key={token} value={token}>{token}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map(tx => (
                    <div 
                      key={tx.id} 
                      className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedTransaction(tx)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-full bg-muted">
                          {getTransactionIcon(tx.type)}
                        </div>
                        <div>
                          <div className="font-medium">{getTransactionLabel(tx)}</div>
                          <div className="text-xs text-muted-foreground">{formatDate(tx.timestamp)}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="text-right">
                          <div className="font-semibold">{tx.amount} {tx.token}</div>
                          <div className="text-xs text-muted-foreground">
                            ~${(tx.amount * (tx.token === 'IGL' ? 0.05 : 0.25)).toFixed(2)}
                          </div>
                        </div>
                        <Badge variant="outline">{tx.token}</Badge>
                        <div className={`w-2 h-2 rounded-full ${getStatusColor(tx.status)}`}></div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">No transactions found</p>
                    <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="space-y-6">
              {/* Analytics Charts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Transactions by Type</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartDataByType}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ type, percent }) => `${type} (${(percent * 100).toFixed(0)}%)`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="count"
                          >
                            {chartDataByType.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Volume by Token</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartDataByToken}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis dataKey="token" />
                          <YAxis />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: 'hsl(var(--card))',
                              border: '1px solid hsl(var(--border))',
                              borderRadius: '6px'
                            }}
                          />
                          <Bar dataKey="amount" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      {/* Transaction Details Dialog */}
      <Dialog open={!!selectedTransaction} onOpenChange={() => setSelectedTransaction(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedTransaction && getTransactionIcon(selectedTransaction.type)}
              Transaction Details
            </DialogTitle>
            <DialogDescription>
              {selectedTransaction && formatDate(selectedTransaction.timestamp)}
            </DialogDescription>
          </DialogHeader>
          
          {selectedTransaction && (
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {selectedTransaction.amount} {selectedTransaction.token}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    ~${(selectedTransaction.amount * (selectedTransaction.token === 'IGL' ? 0.05 : 0.25)).toFixed(2)} USD
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-medium text-muted-foreground">Transaction ID</div>
                  <div className="truncate font-mono">{selectedTransaction.id}</div>
                </div>
                
                <div>
                  <div className="font-medium text-muted-foreground">Type</div>
                  <div className="capitalize">{selectedTransaction.type}</div>
                </div>
                
                <div>
                  <div className="font-medium text-muted-foreground">Status</div>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(selectedTransaction.status)}`}></div>
                    <span className="capitalize">{selectedTransaction.status}</span>
                  </div>
                </div>
                
                <div>
                  <div className="font-medium text-muted-foreground">Network Fee</div>
                  <div>$0.001</div>
                </div>
                
                {selectedTransaction.from && (
                  <div className="col-span-2">
                    <div className="font-medium text-muted-foreground">From</div>
                    <div className="truncate">{selectedTransaction.from}</div>
                  </div>
                )}
                
                {selectedTransaction.to && (
                  <div className="col-span-2">
                    <div className="font-medium text-muted-foreground">To</div>
                    <div className="truncate">{selectedTransaction.to}</div>
                  </div>
                )}
              </div>
              
              <div className="pt-4 border-t">
                <Button 
                  variant="outline"
                  className="w-full"
                  onClick={() => setSelectedTransaction(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TransactionHistory;

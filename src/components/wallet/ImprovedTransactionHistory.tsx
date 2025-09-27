import React, { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  RefreshCcw, 
  Plus, 
  Calendar, 
  Search, 
  Filter, 
  TrendingUp, 
  Activity,
  Download,
  Eye,
  Coins,
  ChevronDown,
  ChevronUp
} from "lucide-react";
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
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { format, startOfWeek, endOfWeek, isWithinInterval, subDays, subWeeks, subMonths } from "date-fns";

interface Transaction {
  id: string;
  type: "send" | "receive" | "exchange" | "topup" | "donate" | "purchase" | "burn" | "trading_fee" | "transaction_fee" | "reward_earned" | "fan_challenge_win" | "referral_bonus" | "loyalty_milestone" | "royalty_received" | "royalty_sent";
  amount: number;
  token: string;
  from?: string;
  to?: string;
  tokenAmount?: number;
  iglAmount?: number;
  timestamp: string;
  status: "pending" | "completed" | "failed";
  transactionHash?: string;
  description?: string;
}

interface TransactionHistoryProps {
  transactions: Transaction[];
}

const ImprovedTransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions }) => {
  const [filter, setFilter] = useState("");
  const [tokenFilter, setTokenFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "analytics">("list");
  const [dateFilter, setDateFilter] = useState<"all" | "today" | "week" | "month">("all");
  const [sortBy, setSortBy] = useState<"date" | "amount" | "type">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [expandedTransaction, setExpandedTransaction] = useState<string | null>(null);

  // Filter and sort transactions
  const filteredAndSortedTransactions = useMemo(() => {
    let filtered = transactions.filter(tx => {
      // Type filter
      if (filter && filter !== "all" && !tx.type.includes(filter)) return false;
      
      // Token filter
      if (tokenFilter && tokenFilter !== "all" && tx.token !== tokenFilter) return false;
      
      // Search filter
      if (searchQuery) {
        const searchLower = searchQuery.toLowerCase();
        const matchesSearch = (
          getTransactionLabel(tx).toLowerCase().includes(searchLower) ||
          tx.token.toLowerCase().includes(searchLower) ||
          tx.from?.toLowerCase().includes(searchLower) ||
          tx.to?.toLowerCase().includes(searchLower) ||
          tx.id.toLowerCase().includes(searchLower)
        );
        if (!matchesSearch) return false;
      }
      
      // Date filter
      const txDate = new Date(tx.timestamp);
      const now = new Date();
      
      switch (dateFilter) {
        case "today":
          return format(txDate, "yyyy-MM-dd") === format(now, "yyyy-MM-dd");
        case "week":
          return isWithinInterval(txDate, { start: startOfWeek(now), end: endOfWeek(now) });
        case "month":
          return isWithinInterval(txDate, { start: subMonths(now, 1), end: now });
        default:
          return true;
      }
    });

    // Sort transactions
    return filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortBy) {
        case "amount":
          aValue = a.amount;
          bValue = b.amount;
          break;
        case "type":
          aValue = a.type;
          bValue = b.type;
          break;
        default: // date
          aValue = new Date(a.timestamp);
          bValue = new Date(b.timestamp);
          break;
      }
      
      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }, [transactions, filter, tokenFilter, searchQuery, dateFilter, sortBy, sortOrder]);

  // Analytics calculations
  const analytics = useMemo(() => {
    const now = new Date();
    const last7Days = subDays(now, 7);
    const last30Days = subDays(now, 30);
    
    const recentTransactions = transactions.filter(tx => new Date(tx.timestamp) >= last7Days);
    const monthlyTransactions = transactions.filter(tx => new Date(tx.timestamp) >= last30Days);
    
    const totalVolume = transactions.reduce((sum, tx) => sum + tx.amount, 0);
    const weeklyVolume = recentTransactions.reduce((sum, tx) => sum + tx.amount, 0);
    
    const transactionsByType = transactions.reduce((acc, tx) => {
      acc[tx.type] = (acc[tx.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const volumeByToken = transactions.reduce((acc, tx) => {
      acc[tx.token] = (acc[tx.token] || 0) + tx.amount;
      return acc;
    }, {} as Record<string, number>);

    // Daily transaction volume for the chart
    const dailyVolume = Array.from({ length: 30 }, (_, i) => {
      const date = subDays(now, 29 - i);
      const dayTransactions = transactions.filter(tx => 
        format(new Date(tx.timestamp), "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
      );
      return {
        date: format(date, "MMM dd"),
        volume: dayTransactions.reduce((sum, tx) => sum + tx.amount, 0),
        count: dayTransactions.length
      };
    });

    return {
      totalTransactions: transactions.length,
      recentActivity: recentTransactions.length,
      totalVolume,
      weeklyVolume,
      monthlyTransactions: monthlyTransactions.length,
      transactionsByType,
      volumeByToken,
      dailyVolume,
      averageTransaction: totalVolume / transactions.length || 0
    };
  }, [transactions]);

  const chartDataByType = Object.entries(analytics.transactionsByType).map(([type, count]) => ({
    type: type.charAt(0).toUpperCase() + type.slice(1).replace(/_/g, ' '),
    count
  }));

  const chartDataByToken = Object.entries(analytics.volumeByToken).map(([token, amount]) => ({
    token,
    amount
  }));

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))', 'hsl(var(--muted-foreground))'];
  
  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "send":
      case "donate":
      case "royalty_sent":
        return <ArrowUpRight className="size-4 text-red-500" />;
      case "receive":
      case "royalty_received":
      case "reward_earned":
      case "fan_challenge_win":
      case "referral_bonus":
      case "loyalty_milestone":
        return <ArrowDownLeft className="size-4 text-green-500" />;
      case "exchange":
        return <RefreshCcw className="size-4 text-blue-500" />;
      case "topup":
      case "purchase":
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
    return format(date, "MMM dd, yyyy 'at' HH:mm");
  };
  
  const getTransactionLabel = (transaction: Transaction): string => {
    switch (transaction.type) {
      case "send":
        return `Sent to ${transaction.to || 'Unknown'}`;
      case "receive":
        return `Received from ${transaction.from || 'Unknown'}`;
      case "exchange":
        return `Token Exchange`;
      case "topup":
        return `Wallet Top-up`;
      case "donate":
        return `Donation to ${transaction.to || 'Unknown'}`;
      case "purchase":
        return `Purchase`;
      case "burn":
        return `Token Burn`;
      case "trading_fee":
        return `Trading Fee`;
      case "transaction_fee":
        return `Transaction Fee`;
      case "reward_earned":
        return `Reward Earned`;
      case "fan_challenge_win":
        return `Challenge Victory`;
      case "referral_bonus":
        return `Referral Bonus`;
      case "loyalty_milestone":
        return `Loyalty Milestone`;
      case "royalty_received":
        return `Royalty Payment Received`;
      case "royalty_sent":
        return `Royalty Payment Sent`;
      default:
        return (transaction.type as string).replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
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

  const getTransactionDescription = (transaction: Transaction): string => {
    switch (transaction.type) {
      case "send":
        return `Transfer of ${transaction.amount} ${transaction.token} to ${transaction.to}`;
      case "receive":
        return `Incoming transfer of ${transaction.amount} ${transaction.token} from ${transaction.from}`;
      case "exchange":
        return `Exchanged ${transaction.tokenAmount || transaction.amount} ${transaction.token} for ${transaction.iglAmount || 'tokens'}`;
      case "topup":
        return `Added ${transaction.amount} ${transaction.token} to your wallet balance`;
      default:
        return `${getTransactionLabel(transaction)} - ${transaction.amount} ${transaction.token}`;
    }
  };
  
  const uniqueTokens = Array.from(new Set(transactions.map(tx => tx.token)));

  const exportTransactions = () => {
    const csvContent = [
      ['Date', 'Type', 'Amount', 'Token', 'From', 'To', 'Status', 'Transaction ID'].join(','),
      ...filteredAndSortedTransactions.map(tx => [
        formatDate(tx.timestamp),
        getTransactionLabel(tx),
        tx.amount,
        tx.token,
        tx.from || '',
        tx.to || '',
        tx.status,
        tx.id
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `transaction-history-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-background border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Transactions</p>
                <p className="text-2xl font-bold">{analytics.totalTransactions}</p>
              </div>
              <Activity className="h-8 w-8 text-primary" />
            </div>
            <div className="mt-2 flex items-center text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 mr-1" />
              {analytics.recentActivity} in last 7 days
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-emerald-500/10 to-background border-emerald-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Volume</p>
                <p className="text-2xl font-bold">{analytics.totalVolume.toLocaleString()}</p>
              </div>
              <Coins className="h-8 w-8 text-emerald-600" />
            </div>
            <div className="mt-2 flex items-center text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 mr-1" />
              Avg: {analytics.averageTransaction.toFixed(2)} per transaction
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-amber-500/10 to-background border-amber-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Weekly Volume</p>
                <p className="text-2xl font-bold">{analytics.weeklyVolume.toLocaleString()}</p>
              </div>
              <RefreshCcw className="h-8 w-8 text-amber-600" />
            </div>
            <div className="mt-2 flex items-center text-xs text-muted-foreground">
              <Calendar className="h-3 w-3 mr-1" />
              Last 7 days activity
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-500/10 to-background border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Monthly Count</p>
                <p className="text-2xl font-bold">{analytics.monthlyTransactions}</p>
              </div>
              <Plus className="h-8 w-8 text-purple-600" />
            </div>
            <div className="mt-2 flex items-center text-xs text-muted-foreground">
              <Calendar className="h-3 w-3 mr-1" />
              Last 30 days
            </div>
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
              <CardDescription>Complete overview of your digital asset transactions</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={exportTransactions}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Export CSV
              </Button>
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
          <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as "list" | "analytics")}>
            <TabsContent value="list" className="space-y-4">
              {/* Enhanced Filters */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Transaction Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="send">Send</SelectItem>
                    <SelectItem value="receive">Receive</SelectItem>
                    <SelectItem value="exchange">Exchange</SelectItem>
                    <SelectItem value="topup">Top-up</SelectItem>
                    <SelectItem value="reward">Rewards</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={tokenFilter} onValueChange={setTokenFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Token" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Tokens</SelectItem>
                    {uniqueTokens.map(token => (
                      <SelectItem key={token} value={token}>{token}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select value={dateFilter} onValueChange={(value) => setDateFilter(value as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Time Period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button
                  variant="outline"
                  onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                  className="flex items-center gap-2"
                >
                  {sortOrder === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  Sort by {sortBy}
                </Button>
              </div>
              
              {/* Transaction List */}
              <div className="space-y-2">
                {filteredAndSortedTransactions.length > 0 ? (
                  filteredAndSortedTransactions.map(tx => (
                    <Card key={tx.id} className="transition-all hover:shadow-md">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 rounded-full bg-muted">
                              {getTransactionIcon(tx.type)}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium">{getTransactionLabel(tx)}</span>
                                <Badge variant="outline" className="text-xs">{tx.token}</Badge>
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {formatDate(tx.timestamp)}
                              </div>
                              {expandedTransaction === tx.id && (
                                <div className="mt-2 p-2 bg-muted/50 rounded text-xs">
                                  <p className="mb-1">{getTransactionDescription(tx)}</p>
                                  <p>Transaction ID: <span className="font-mono">{tx.id}</span></p>
                                  {tx.transactionHash && (
                                    <p>Hash: <span className="font-mono text-xs">{tx.transactionHash}</span></p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="text-right">
                              <div className="font-semibold">
                                {tx.type.includes('send') || tx.type.includes('fee') || tx.type === 'burn' ? '-' : '+'}
                                {tx.amount} {tx.token}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                ~${(tx.amount * (tx.token === 'IGL' ? 0.05 : 0.25)).toFixed(2)} USD
                              </div>
                            </div>
                            <div className={`w-2 h-2 rounded-full ${getStatusColor(tx.status)}`}></div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setExpandedTransaction(
                                expandedTransaction === tx.id ? null : tx.id
                              )}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg font-medium text-muted-foreground mb-2">No transactions found</p>
                    <p className="text-sm text-muted-foreground">Try adjusting your search criteria or filters</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              {/* Daily Volume Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Transaction Volume Trend</CardTitle>
                  <CardDescription>Daily transaction volume over the last 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={analytics.dailyVolume}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '6px'
                          }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="volume" 
                          stroke="hsl(var(--primary))" 
                          strokeWidth={2}
                          dot={{ fill: 'hsl(var(--primary))' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Existing Analytics Charts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Transactions by Type</CardTitle>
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
                    <CardTitle className="text-lg">Volume by Token</CardTitle>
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
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default ImprovedTransactionHistory;

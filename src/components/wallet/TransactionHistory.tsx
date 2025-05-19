
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownLeft, RefreshCcw, Plus, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Transaction {
  id: string;
  type: "send" | "receive" | "exchange" | "topup" | "donate";
  amount: number;
  token: string;
  from?: string;
  to?: string;
  tokenAmount?: number;
  iglAmount?: number;
  timestamp: string;
  status: "pending" | "completed" | "failed";
}

interface TransactionHistoryProps {
  transactions: Transaction[];
}

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions }) => {
  const [filter, setFilter] = useState("");
  const [tokenFilter, setTokenFilter] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  
  const filteredTransactions = transactions.filter(tx => {
    if (filter && !tx.type.includes(filter)) return false;
    if (tokenFilter && tx.token !== tokenFilter) return false;
    return true;
  });
  
  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "send": return <ArrowUpRight className="h-4 w-4 text-red-500" />;
      case "receive": return <ArrowDownLeft className="h-4 w-4 text-green-500" />;
      case "exchange": return <RefreshCcw className="h-4 w-4 text-blue-500" />;
      case "topup": return <Plus className="h-4 w-4 text-purple-500" />;
      case "donate": return <ArrowUpRight className="h-4 w-4 text-amber-500" />;
      default: return null;
    }
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };
  
  const getTransactionLabel = (tx: Transaction) => {
    switch (tx.type) {
      case "send": return `Sent ${tx.amount} ${tx.token} to ${tx.to}`;
      case "receive": return `Received ${tx.amount} ${tx.token} from ${tx.from}`;
      case "exchange": 
        if (tx.tokenAmount && tx.iglAmount) {
          return `Exchanged ${tx.tokenAmount} ${tx.token} for ${tx.iglAmount} IGL`;
        }
        return `Exchanged tokens`;
      case "topup": return `Topped up ${tx.amount} ${tx.token}`;
      case "donate": return `Donated ${tx.amount} ${tx.token} to ${tx.to}`;
      default: return "Unknown transaction";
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
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Transaction History</CardTitle>
        <CardDescription>View your recent token transactions</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="flex-1 min-w-[120px]">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All types</SelectItem>
                <SelectItem value="send">Sent</SelectItem>
                <SelectItem value="receive">Received</SelectItem>
                <SelectItem value="exchange">Exchange</SelectItem>
                <SelectItem value="topup">Top up</SelectItem>
                <SelectItem value="donate">Donations</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex-1 min-w-[120px]">
            <Select value={tokenFilter} onValueChange={setTokenFilter}>
              <SelectTrigger>
                <SelectValue placeholder="All tokens" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All tokens</SelectItem>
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
                className="flex items-center justify-between p-3 rounded-md border hover:bg-muted transition-colors cursor-pointer"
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
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">{tx.token}</Badge>
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(tx.status)}`}></div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6">
              <p className="text-muted-foreground">No transactions found with the selected filters</p>
            </div>
          )}
        </div>
      </CardContent>
      
      {/* Transaction Details Dialog */}
      <Dialog open={!!selectedTransaction} onOpenChange={() => setSelectedTransaction(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Transaction Details</DialogTitle>
            <DialogDescription>
              {selectedTransaction && formatDate(selectedTransaction.timestamp)}
            </DialogDescription>
          </DialogHeader>
          
          {selectedTransaction && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="font-medium">Transaction ID</div>
                <div className="truncate">{selectedTransaction.id}</div>
                
                <div className="font-medium">Type</div>
                <div className="capitalize">{selectedTransaction.type}</div>
                
                <div className="font-medium">Token</div>
                <div>{selectedTransaction.token}</div>
                
                <div className="font-medium">Amount</div>
                <div>{selectedTransaction.amount}</div>
                
                {selectedTransaction.from && (
                  <>
                    <div className="font-medium">From</div>
                    <div>{selectedTransaction.from}</div>
                  </>
                )}
                
                {selectedTransaction.to && (
                  <>
                    <div className="font-medium">To</div>
                    <div>{selectedTransaction.to}</div>
                  </>
                )}
                
                <div className="font-medium">Status</div>
                <div className="capitalize">{selectedTransaction.status}</div>
              </div>
              
              <div className="pt-4 border-t">
                <button 
                  className="w-full py-2 px-4 border border-gray-300 rounded-md text-sm font-medium"
                  onClick={() => setSelectedTransaction(null)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default TransactionHistory;

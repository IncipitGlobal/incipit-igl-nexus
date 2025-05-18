
import React from "react";
import { 
  Wallet, 
  ArrowRight,
  ArrowLeft,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useUser } from "@/contexts/UserContext";
import { useToast } from "@/hooks/use-toast";

const ProfileWallet: React.FC = () => {
  const { user, updateIglBalance } = useUser();
  const { toast } = useToast();
  
  const handleTopUp = () => {
    if (user) {
      // In a real app, this would open a payment modal
      updateIglBalance(user.iglBalance + 1000);
      
      toast({
        title: "Wallet topped up",
        description: "1,000 IGL has been added to your wallet.",
      });
    }
  };
  
  // Sample transaction data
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
      <div className="flex items-center">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Wallet className="size-5 text-purple-600" />
          My Wallet
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-[#9b87f5] to-[#7c4dff] text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium text-white/80">IGL Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col">
              <p className="text-4xl font-semibold">{user?.iglBalance?.toLocaleString() || 0}</p>
              <p className="text-sm mt-2 text-white/70">Incipit Global Liquidity</p>
              
              <div className="mt-6 flex gap-2">
                <Button 
                  onClick={handleTopUp} 
                  variant="outline" 
                  className="bg-white/20 border-white/40 hover:bg-white/30 text-white"
                >
                  Top Up
                </Button>
                <Button 
                  variant="outline" 
                  className="bg-white/20 border-white/40 hover:bg-white/30 text-white"
                >
                  Transfer
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-[#2dd4bf] to-[#0d9488] text-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium text-white/80">BRM Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col">
              <p className="text-4xl font-semibold">250</p>
              <p className="text-sm mt-2 text-white/70">Brand Rights Management</p>
              
              <div className="mt-6 flex gap-2">
                <Button 
                  variant="outline" 
                  className="bg-white/20 border-white/40 hover:bg-white/30 text-white"
                >
                  Convert
                </Button>
                <Button 
                  variant="outline" 
                  className="bg-white/20 border-white/40 hover:bg-white/30 text-white"
                >
                  View Rights
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="rounded-lg border">
        <div className="bg-gray-50 p-4">
          <h3 className="text-lg font-medium">Recent Transactions</h3>
        </div>
        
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
            {transactions.map((transaction) => (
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
                        <span className="text-amber-500">Processing</span>
                      </>
                    ) : (
                      <span className="text-green-600">Completed</span>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        <div className="p-4 border-t">
          <Button variant="outline" size="sm" className="ml-auto">View All Transactions</Button>
        </div>
      </div>
    </div>
  );
};

export default ProfileWallet;

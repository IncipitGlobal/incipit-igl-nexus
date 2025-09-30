import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Coins, Flame, TrendingUp, Users, DollarSign, Plus } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const AdminIGLManagement: React.FC = () => {
  const { toast } = useToast();
  const [mintAmount, setMintAmount] = useState('');
  const [mintRecipient, setMintRecipient] = useState('');
  const [burnAmount, setBurnAmount] = useState('');
  const [burnAddress, setBurnAddress] = useState('');
  const [poolName, setPoolName] = useState('');
  const [poolAPY, setPoolAPY] = useState('');
  const [poolMinStake, setPoolMinStake] = useState('');
  const [poolLockPeriod, setPoolLockPeriod] = useState('');

  // Mock data
  const iglStats = {
    totalSupply: 10000000,
    circulatingSupply: 7500000,
    totalBurned: 500000,
    totalMinted: 10500000,
    holders: 45678,
    averageHolding: 164.2
  };

  const recentTransactions = [
    { id: 1, type: 'Mint', amount: 100000, recipient: '0x1234...5678', timestamp: '2 hours ago' },
    { id: 2, type: 'Burn', amount: 50000, from: '0xabcd...efgh', timestamp: '5 hours ago' },
    { id: 3, type: 'Mint', amount: 250000, recipient: '0x9876...5432', timestamp: '1 day ago' },
    { id: 4, type: 'Burn', amount: 75000, from: '0xfedc...ba98', timestamp: '2 days ago' },
  ];

  const stakingPools = [
    { id: 1, name: 'Flexible Pool', apy: 8.5, totalStaked: 1250000, users: 3421, status: 'active' },
    { id: 2, name: '30-Day Lock', apy: 12.0, totalStaked: 2800000, users: 1876, status: 'active' },
    { id: 3, name: '90-Day Lock', apy: 18.5, totalStaked: 1950000, users: 987, status: 'active' },
    { id: 4, name: 'Premium Pool', apy: 25.0, totalStaked: 850000, users: 234, status: 'paused' },
  ];

  const handleMint = () => {
    if (!mintAmount || !mintRecipient) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "IGL Minted Successfully",
      description: `${mintAmount} IGL tokens minted to ${mintRecipient}`,
    });

    setMintAmount('');
    setMintRecipient('');
  };

  const handleBurn = () => {
    if (!burnAmount || !burnAddress) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "IGL Burned Successfully",
      description: `${burnAmount} IGL tokens burned from ${burnAddress}`,
    });

    setBurnAmount('');
    setBurnAddress('');
  };

  const handleCreatePool = () => {
    if (!poolName || !poolAPY || !poolMinStake || !poolLockPeriod) {
      toast({
        title: "Error",
        description: "Please fill in all pool details",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Staking Pool Created",
      description: `${poolName} created with ${poolAPY}% APY`,
    });

    setPoolName('');
    setPoolAPY('');
    setPoolMinStake('');
    setPoolLockPeriod('');
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">IGL Token Management</h1>
        <p className="text-lg text-gray-600 mt-2">Mint, burn, and manage IGL tokens and staking pools</p>
      </div>

      {/* Token Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Supply</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{iglStats.totalSupply.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">IGL</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Circulating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{iglStats.circulatingSupply.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">75% of supply</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Burned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{iglStats.totalBurned.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">IGL</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Minted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{iglStats.totalMinted.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">IGL</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Holders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{iglStats.holders.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+5.2% this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Holding</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{iglStats.averageHolding}</div>
            <p className="text-xs text-muted-foreground">IGL per wallet</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="mint" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="mint">
            <Coins className="w-4 h-4 mr-2" />
            Mint Tokens
          </TabsTrigger>
          <TabsTrigger value="burn">
            <Flame className="w-4 h-4 mr-2" />
            Burn Tokens
          </TabsTrigger>
          <TabsTrigger value="staking">
            <TrendingUp className="w-4 h-4 mr-2" />
            Staking Pools
          </TabsTrigger>
          <TabsTrigger value="history">
            <Users className="w-4 h-4 mr-2" />
            Transaction History
          </TabsTrigger>
        </TabsList>

        {/* Mint Tab */}
        <TabsContent value="mint">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Mint New IGL Tokens</CardTitle>
                <CardDescription>Create new IGL tokens and assign to wallet</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="mint-amount">Amount to Mint</Label>
                  <Input
                    id="mint-amount"
                    type="number"
                    placeholder="Enter amount"
                    value={mintAmount}
                    onChange={(e) => setMintAmount(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mint-recipient">Recipient Wallet Address</Label>
                  <Input
                    id="mint-recipient"
                    placeholder="0x..."
                    value={mintRecipient}
                    onChange={(e) => setMintRecipient(e.target.value)}
                  />
                </div>
                <Button onClick={handleMint} className="w-full">
                  <Coins className="w-4 h-4 mr-2" />
                  Mint Tokens
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Minting Guidelines</CardTitle>
                <CardDescription>Important information about minting</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800">
                    <strong>Security:</strong> All minting operations are logged and require admin approval
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-800">
                    <strong>Supply Impact:</strong> Minting increases total supply and may affect token value
                  </p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm text-green-800">
                    <strong>Use Cases:</strong> Rewards, partnerships, ecosystem development
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Burn Tab */}
        <TabsContent value="burn">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Burn IGL Tokens</CardTitle>
                <CardDescription>Permanently remove IGL tokens from circulation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="burn-amount">Amount to Burn</Label>
                  <Input
                    id="burn-amount"
                    type="number"
                    placeholder="Enter amount"
                    value={burnAmount}
                    onChange={(e) => setBurnAmount(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="burn-address">Source Wallet Address</Label>
                  <Input
                    id="burn-address"
                    placeholder="0x..."
                    value={burnAddress}
                    onChange={(e) => setBurnAddress(e.target.value)}
                  />
                </div>
                <Button onClick={handleBurn} variant="destructive" className="w-full">
                  <Flame className="w-4 h-4 mr-2" />
                  Burn Tokens
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Burning Guidelines</CardTitle>
                <CardDescription>Important information about burning</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm text-red-800">
                    <strong>Irreversible:</strong> Burned tokens cannot be recovered
                  </p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <p className="text-sm text-orange-800">
                    <strong>Supply Impact:</strong> Burning decreases supply and may increase token value
                  </p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <p className="text-sm text-purple-800">
                    <strong>Use Cases:</strong> Deflationary mechanism, penalties, token buybacks
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Staking Pools Tab */}
        <TabsContent value="staking" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Create New Staking Pool</CardTitle>
                <CardDescription>Add a new staking pool for users</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pool-name">Pool Name</Label>
                  <Input
                    id="pool-name"
                    placeholder="e.g., 60-Day Premium Pool"
                    value={poolName}
                    onChange={(e) => setPoolName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pool-apy">APY Rate (%)</Label>
                  <Input
                    id="pool-apy"
                    type="number"
                    placeholder="e.g., 15.5"
                    value={poolAPY}
                    onChange={(e) => setPoolAPY(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pool-min">Minimum Stake Amount</Label>
                  <Input
                    id="pool-min"
                    type="number"
                    placeholder="e.g., 1000"
                    value={poolMinStake}
                    onChange={(e) => setPoolMinStake(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pool-lock">Lock Period (Days)</Label>
                  <Input
                    id="pool-lock"
                    type="number"
                    placeholder="e.g., 30"
                    value={poolLockPeriod}
                    onChange={(e) => setPoolLockPeriod(e.target.value)}
                  />
                </div>
                <Button onClick={handleCreatePool} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Pool
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active Staking Pools</CardTitle>
                <CardDescription>Manage existing pools</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {stakingPools.map((pool) => (
                    <div key={pool.id} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-semibold">{pool.name}</h4>
                          <p className="text-sm text-muted-foreground">{pool.apy}% APY</p>
                        </div>
                        <Badge variant={pool.status === 'active' ? 'default' : 'secondary'}>
                          {pool.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Staked:</span>
                          <p className="font-medium">{pool.totalStaked.toLocaleString()} IGL</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Users:</span>
                          <p className="font-medium">{pool.users.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Recent Token Operations</CardTitle>
              <CardDescription>View all mint and burn transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead>Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentTransactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell>
                        <Badge variant={tx.type === 'Mint' ? 'default' : 'destructive'}>
                          {tx.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        {tx.amount.toLocaleString()} IGL
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {tx.type === 'Mint' ? tx.recipient : tx.from}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{tx.timestamp}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminIGLManagement;

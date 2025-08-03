import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  ArrowUpDown,
  Plus,
  Minus,
  Eye,
  Calendar
} from "lucide-react";

interface TradingPlatformProps {
  iglBalance: number;
  brmTokens: any[];
  onTrade: (tradeData: any) => void;
}

interface MarketOrder {
  id: string;
  type: 'buy' | 'sell';
  token: string;
  amount: number;
  price: number;
  total: number;
  user: string;
  timestamp: string;
  status: 'active' | 'partial' | 'completed';
}

const TradingPlatform: React.FC<TradingPlatformProps> = ({ iglBalance, brmTokens, onTrade }) => {
  const { toast } = useToast();
  const [selectedToken, setSelectedToken] = useState("GDR");
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [activeTab, setActiveTab] = useState("trade");

  // Mock market data
  const marketData = {
    GDR: { price: 0.25, change24h: 5.2, volume: 15420, high: 0.26, low: 0.24 },
    SPX: { price: 0.25, change24h: -2.1, volume: 12890, high: 0.26, low: 0.24 },
    BTG: { price: 0.25, change24h: 1.8, volume: 8750, high: 0.25, low: 0.24 }
  };

  // Mock order book
  const [orderBook, setOrderBook] = useState<MarketOrder[]>([
    {
      id: "order-1",
      type: "buy",
      token: "GDR",
      amount: 100,
      price: 0.24,
      total: 24,
      user: "User123",
      timestamp: new Date().toISOString(),
      status: "active"
    },
    {
      id: "order-2", 
      type: "sell",
      token: "GDR",
      amount: 250,
      price: 0.26,
      total: 65,
      user: "Trader456",
      timestamp: new Date().toISOString(),
      status: "active"
    },
    {
      id: "order-3",
      type: "buy",
      token: "SPX",
      amount: 150,
      price: 0.24,
      total: 36,
      user: "Investor789",
      timestamp: new Date().toISOString(),
      status: "active"
    }
  ]);

  const [myOrders, setMyOrders] = useState<MarketOrder[]>([]);

  const selectedTokenData = marketData[selectedToken as keyof typeof marketData];
  const selectedBrmToken = brmTokens.find(t => t.symbol === selectedToken);

  const handleTrade = () => {
    const amountNum = parseFloat(amount);
    const priceNum = orderType === 'market' ? selectedTokenData.price : parseFloat(price);
    const total = amountNum * priceNum;

    // Validation
    if (!amountNum || amountNum <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount to trade.",
        variant: "destructive"
      });
      return;
    }

    if (orderType === 'limit' && (!priceNum || priceNum <= 0)) {
      toast({
        title: "Invalid Price",
        description: "Please enter a valid price for limit orders.",
        variant: "destructive"
      });
      return;
    }

    // Check balance
    if (tradeType === 'buy') {
      if (total > iglBalance) {
        toast({
          title: "Insufficient IGL Balance",
          description: `You need ${total.toFixed(2)} IGL but only have ${iglBalance.toFixed(2)} IGL.`,
          variant: "destructive"
        });
        return;
      }
    } else {
      if (!selectedBrmToken || amountNum > selectedBrmToken.balance) {
        toast({
          title: "Insufficient Token Balance",
          description: `You need ${amountNum} ${selectedToken} but only have ${selectedBrmToken?.balance || 0} ${selectedToken}.`,
          variant: "destructive"
        });
        return;
      }
    }

    // Create order
    const newOrder: MarketOrder = {
      id: `order-${Date.now()}`,
      type: tradeType,
      token: selectedToken,
      amount: amountNum,
      price: priceNum,
      total: total,
      user: "You",
      timestamp: new Date().toISOString(),
      status: orderType === 'market' ? 'completed' : 'active'
    };

    if (orderType === 'market') {
      // Execute immediately
      onTrade({
        type: tradeType,
        token: selectedToken,
        amount: amountNum,
        price: priceNum,
        total: total
      });

      toast({
        title: "Trade Executed",
        description: `Successfully ${tradeType === 'buy' ? 'bought' : 'sold'} ${amountNum} ${selectedToken} at $${priceNum.toFixed(4)}.`,
      });
    } else {
      // Add to order book
      setOrderBook([newOrder, ...orderBook]);
      setMyOrders([newOrder, ...myOrders]);

      toast({
        title: "Order Placed",
        description: `Limit order to ${tradeType} ${amountNum} ${selectedToken} at $${priceNum.toFixed(4)} has been placed.`,
      });
    }

    // Clear form
    setAmount("");
    setPrice("");
  };

  const cancelOrder = (orderId: string) => {
    setOrderBook(orderBook.filter(order => order.id !== orderId));
    setMyOrders(myOrders.filter(order => order.id !== orderId));
    
    toast({
      title: "Order Cancelled",
      description: "Your order has been successfully cancelled.",
    });
  };

  const buyOrders = orderBook.filter(order => order.type === 'buy' && order.token === selectedToken).slice(0, 5);
  const sellOrders = orderBook.filter(order => order.type === 'sell' && order.token === selectedToken).slice(0, 5);

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-4 w-full max-w-md">
          <TabsTrigger value="trade">Trade</TabsTrigger>
          <TabsTrigger value="orderbook">Order Book</TabsTrigger>
          <TabsTrigger value="orders">My Orders</TabsTrigger>
          <TabsTrigger value="market">Market</TabsTrigger>
        </TabsList>

        <TabsContent value="trade" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Token Selection & Market Data */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Select Token</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select value={selectedToken} onValueChange={setSelectedToken}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {brmTokens.map(token => (
                      <SelectItem key={token.symbol} value={token.symbol}>
                        <div className="flex items-center gap-2">
                          <span>{token.icon}</span>
                          <span>{token.name} ({token.symbol})</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedTokenData && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Current Price</span>
                      <span className="font-semibold">${selectedTokenData.price.toFixed(4)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">24h Change</span>
                      <div className={`flex items-center gap-1 ${selectedTokenData.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {selectedTokenData.change24h >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                        <span className="text-sm font-medium">
                          {selectedTokenData.change24h >= 0 ? '+' : ''}{selectedTokenData.change24h}%
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">24h Volume</span>
                      <span className="text-sm">{selectedTokenData.volume.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">24h High/Low</span>
                      <span className="text-sm">${selectedTokenData.high.toFixed(4)} / ${selectedTokenData.low.toFixed(4)}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Trading Form */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowUpDown className="h-5 w-5" />
                  Place Order
                </CardTitle>
                <CardDescription>
                  Trade {selectedToken} tokens with other users
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant={tradeType === 'buy' ? 'default' : 'outline'}
                    onClick={() => setTradeType('buy')}
                    className="flex items-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Buy
                  </Button>
                  <Button
                    variant={tradeType === 'sell' ? 'default' : 'outline'}
                    onClick={() => setTradeType('sell')}
                    className="flex items-center gap-2"
                  >
                    <Minus className="h-4 w-4" />
                    Sell
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant={orderType === 'market' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setOrderType('market')}
                  >
                    Market Order
                  </Button>
                  <Button
                    variant={orderType === 'limit' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setOrderType('limit')}
                  >
                    Limit Order
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Amount ({selectedToken})</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                  <div className="text-xs text-muted-foreground">
                    Available: {tradeType === 'buy' 
                      ? `${iglBalance.toFixed(2)} IGL` 
                      : `${selectedBrmToken?.balance || 0} ${selectedToken}`
                    }
                  </div>
                </div>

                {orderType === 'limit' && (
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (IGL per {selectedToken})</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.0001"
                      placeholder="0.0000"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  </div>
                )}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Total Cost:</span>
                    <span className="font-medium">
                      {amount && (orderType === 'market' || price) 
                        ? `${(parseFloat(amount) * (orderType === 'market' ? selectedTokenData.price : parseFloat(price || '0'))).toFixed(2)} IGL`
                        : '0.00 IGL'
                      }
                    </span>
                  </div>
                  
                  {parseFloat(amount || '0') > 0 && (
                    <div className="text-xs text-muted-foreground">
                      Est. Network Fee: 0.1 IGL
                    </div>
                  )}
                </div>

                <Button 
                  onClick={handleTrade}
                  className={`w-full ${tradeType === 'buy' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
                  disabled={!amount || (orderType === 'limit' && !price)}
                >
                  {tradeType === 'buy' ? 'Buy' : 'Sell'} {selectedToken}
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="orderbook" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Order Book - {selectedToken}
              </CardTitle>
              <CardDescription>
                Live buy and sell orders from all users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Buy Orders */}
                <div>
                  <h4 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Buy Orders
                  </h4>
                  <div className="space-y-1">
                    <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground border-b pb-1">
                      <span>Price (IGL)</span>
                      <span>Amount</span>
                      <span>Total</span>
                    </div>
                    {buyOrders.map(order => (
                      <div key={order.id} className="grid grid-cols-3 gap-2 text-sm py-1 hover:bg-muted/50 rounded">
                        <span className="text-green-600 font-medium">{order.price.toFixed(4)}</span>
                        <span>{order.amount}</span>
                        <span>{order.total.toFixed(2)}</span>
                      </div>
                    ))}
                    {buyOrders.length === 0 && (
                      <div className="text-center text-muted-foreground py-4">
                        No buy orders
                      </div>
                    )}
                  </div>
                </div>

                {/* Sell Orders */}
                <div>
                  <h4 className="font-semibold text-red-600 mb-3 flex items-center gap-2">
                    <TrendingDown className="h-4 w-4" />
                    Sell Orders
                  </h4>
                  <div className="space-y-1">
                    <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground border-b pb-1">
                      <span>Price (IGL)</span>
                      <span>Amount</span>
                      <span>Total</span>
                    </div>
                    {sellOrders.map(order => (
                      <div key={order.id} className="grid grid-cols-3 gap-2 text-sm py-1 hover:bg-muted/50 rounded">
                        <span className="text-red-600 font-medium">{order.price.toFixed(4)}</span>
                        <span>{order.amount}</span>
                        <span>{order.total.toFixed(2)}</span>
                      </div>
                    ))}
                    {sellOrders.length === 0 && (
                      <div className="text-center text-muted-foreground py-4">
                        No sell orders
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                My Orders
              </CardTitle>
              <CardDescription>
                View and manage your active orders
              </CardDescription>
            </CardHeader>
            <CardContent>
              {myOrders.length > 0 ? (
                <div className="space-y-2">
                  {myOrders.map(order => (
                    <div key={order.id} className="flex items-center justify-between p-4 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <Badge variant={order.type === 'buy' ? 'default' : 'destructive'}>
                          {order.type.toUpperCase()}
                        </Badge>
                        <div>
                          <div className="font-medium">
                            {order.amount} {order.token} @ ${order.price.toFixed(4)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Total: {order.total.toFixed(2)} IGL
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{order.status}</Badge>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => cancelOrder(order.id)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">No active orders</p>
                  <p className="text-sm text-muted-foreground">Your orders will appear here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="market" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(marketData).map(([symbol, data]) => (
              <Card key={symbol} className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => setSelectedToken(symbol)}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{brmTokens.find(t => t.symbol === symbol)?.icon}</span>
                      <span className="font-semibold">{symbol}</span>
                    </div>
                    <Badge variant={selectedToken === symbol ? 'default' : 'outline'}>
                      {selectedToken === symbol ? 'Selected' : 'Select'}
                    </Badge>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="text-xl font-bold">${data.price.toFixed(4)}</div>
                    <div className={`flex items-center gap-1 text-sm ${data.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {data.change24h >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {data.change24h >= 0 ? '+' : ''}{data.change24h}%
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Vol: {data.volume.toLocaleString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TradingPlatform;
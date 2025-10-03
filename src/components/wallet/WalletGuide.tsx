import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Coins, Heart, ArrowRightLeft, TrendingUp, Gift, Zap, Shield, Star, Target, Lock, Percent, Sparkles } from "lucide-react";

const WalletGuide = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="h-5 w-5 text-primary" />
            Understanding IGL & BRM Tokens
          </CardTitle>
          <CardDescription>
            Learn about the token ecosystem and how to maximize your digital assets
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* IGL Token Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xl">💰</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">IGL Token (Incipit Global)</h3>
                <Badge variant="secondary">Primary Utility Token</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-13">
              <div className="space-y-2">
                <h4 className="font-medium text-primary">How to Earn IGL</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Register intellectual properties</li>
                  <li>• Complete verification processes</li>
                  <li>• Participate in co-creation projects</li>
                  <li>• Provide services on the platform</li>
                   <li>• Exchange BRM tokens</li>
                   <li>• Purchase through top-up</li>
                   <li>• Earn staking rewards</li>
                   <li>• Complete brand missions</li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium text-destructive">How to Spend IGL</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Access premium platform features</li>
                  <li>• Pay for IP registration services</li>
                  <li>• Purchase BRM tokens</li>
                   <li>• Transfer to other users</li>
                   <li>• Donate to organizations</li>
                   <li>• License intellectual properties</li>
                   <li>• Stake for passive income</li>
                   <li>• Trade on the marketplace</li>
                </ul>
              </div>
            </div>
          </div>

          <Separator />

          {/* BRM Token Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <span className="text-xl">🏆</span>
              </div>
              <div>
                <h3 className="font-semibold text-lg">BRM Tokens (Brand Rights Management)</h3>
                <Badge variant="outline">Asset-Backed Tokens</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-13">
              <div className="space-y-2">
                <h4 className="font-medium text-primary">How to Earn BRM</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Successfully register IP assets</li>
                  <li>• Complete IP verification milestones</li>
                  <li>• Exchange IGL tokens</li>
                  <li>• Receive from licensing agreements</li>
                  <li>• Earn through co-creation rewards</li>
                  <li>• Get awarded for platform contributions</li>
                </ul>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium text-destructive">How to Use BRM</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Vote on platform governance</li>
                  <li>• Access exclusive features</li>
                  <li>• Exchange for IGL tokens</li>
                  <li>• Transfer to other users</li>
                   <li>• Stake for additional rewards</li>
                   <li>• Trade in secondary markets</li>
                   <li>• Complete fan missions</li>
                   <li>• Access brand-exclusive features</li>
                </ul>
              </div>
            </div>
          </div>

          <Separator />

          {/* Features Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Zap className="h-5 w-5 text-accent" />
              Wallet Features
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <ArrowRightLeft className="h-5 w-5 text-primary" />
                  <h4 className="font-medium">Transfer & Donate</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Send tokens to other users or donate to organizations for causes you support.
                </p>
              </Card>
              
              <Card className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="h-5 w-5 text-accent" />
                  <h4 className="font-medium">Exchange</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Convert between IGL and BRM tokens based on current market rates.
                </p>
              </Card>
              
               <Card className="p-4">
                 <div className="flex items-center gap-3 mb-2">
                   <Shield className="h-5 w-5 text-green-600" />
                   <h4 className="font-medium">Secure Storage</h4>
                 </div>
                 <p className="text-sm text-muted-foreground">
                   Your tokens are secured with advanced encryption and blockchain technology.
                 </p>
               </Card>
               
               <Card className="p-4">
                 <div className="flex items-center gap-3 mb-2">
                   <Target className="h-5 w-5 text-orange-600" />
                   <h4 className="font-medium">Staking</h4>
                 </div>
                 <p className="text-sm text-muted-foreground">
                   Earn passive income by staking your IGL and BRM tokens.
                 </p>
               </Card>
               
               <Card className="p-4">
                 <div className="flex items-center gap-3 mb-2">
                   <Gift className="h-5 w-5 text-pink-600" />
                   <h4 className="font-medium">Missions</h4>
                 </div>
                 <p className="text-sm text-muted-foreground">
                   Complete brand missions to earn BRM tokens and rewards.
                 </p>
               </Card>
               
              <Card className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  <h4 className="font-medium">Trading</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Trade tokens with other users on our secure marketplace.
                </p>
              </Card>
              
              <Card className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                  <h4 className="font-medium">Yield Farming</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Stake tokens in liquidity pools to earn high APY rewards.
                </p>
              </Card>
              
              <Card className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Lock className="h-5 w-5 text-cyan-600" />
                  <h4 className="font-medium">Savings Accounts</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Deposit tokens in flexible or fixed-term savings to earn interest.
                </p>
              </Card>
              
              <Card className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="h-5 w-5 text-violet-600" />
                  <h4 className="font-medium">Portfolio Analytics</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Track your portfolio performance with detailed charts and insights.
                </p>
              </Card>
            </div>
          </div>

          <Separator />

          {/* Tips Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              Pro Tips
            </h3>
            
            <div className="space-y-3">
              <div className="flex gap-3 p-3 bg-primary/5 rounded-lg">
                <Gift className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Maximize Earnings</h4>
                  <p className="text-xs text-muted-foreground">
                    Register multiple IP assets and participate actively in co-creation projects to earn more tokens.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-3 p-3 bg-accent/5 rounded-lg">
                <TrendingUp className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-sm">Strategic Exchange</h4>
                  <p className="text-xs text-muted-foreground">
                    Monitor exchange rates and convert tokens when rates are favorable to maximize your portfolio value.
                  </p>
                </div>
              </div>
              
               <div className="flex gap-3 p-3 bg-green-50 rounded-lg">
                 <Shield className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                 <div>
                   <h4 className="font-medium text-sm">Security Best Practices</h4>
                   <p className="text-xs text-muted-foreground">
                     Always verify recipient addresses before transfers and keep your account credentials secure.
                   </p>
                 </div>
               </div>
               
               <div className="flex gap-3 p-3 bg-orange-50 rounded-lg">
                 <Target className="h-5 w-5 text-orange-600 mt-0.5 flex-shrink-0" />
                 <div>
                   <h4 className="font-medium text-sm">Staking Strategy</h4>
                   <p className="text-xs text-muted-foreground">
                     Consider staking 20-30% of your portfolio for consistent passive income while maintaining liquidity.
                   </p>
                 </div>
               </div>
               
               <div className="flex gap-3 p-3 bg-purple-50 rounded-lg">
                 <Gift className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                 <div>
                   <h4 className="font-medium text-sm">Mission Rewards</h4>
                   <p className="text-xs text-muted-foreground">
                     Complete daily and weekly brand missions to maximize your BRM token earnings and unlock exclusive content.
                   </p>
                 </div>
               </div>
               
               <div className="flex gap-3 p-3 bg-emerald-50 rounded-lg">
                 <TrendingUp className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                 <div>
                   <h4 className="font-medium text-sm">Farming Strategies</h4>
                   <p className="text-xs text-muted-foreground">
                     Diversify across multiple pools with different APY rates. Higher APY pools typically require longer lock periods.
                   </p>
                 </div>
               </div>
               
               <div className="flex gap-3 p-3 bg-cyan-50 rounded-lg">
                 <Lock className="h-5 w-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                 <div>
                   <h4 className="font-medium text-sm">Savings Plans</h4>
                   <p className="text-xs text-muted-foreground">
                     Choose flexible savings for easy access or fixed-term accounts (30/90/180 days) for higher interest rates.
                   </p>
                 </div>
               </div>
               
               <div className="flex gap-3 p-3 bg-violet-50 rounded-lg">
                 <Sparkles className="h-5 w-5 text-violet-600 mt-0.5 flex-shrink-0" />
                 <div>
                   <h4 className="font-medium text-sm">Track Performance</h4>
                   <p className="text-xs text-muted-foreground">
                     Use Portfolio Analytics to monitor your monthly growth, yearly returns, and token distribution across all investments.
                   </p>
                 </div>
               </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WalletGuide;
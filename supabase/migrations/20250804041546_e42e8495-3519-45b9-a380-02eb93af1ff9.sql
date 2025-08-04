-- Create staking pools table
CREATE TABLE public.staking_pools (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  token_type TEXT NOT NULL CHECK (token_type IN ('IGL', 'GDR', 'SPX', 'BTG')),
  apy_rate DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  min_stake_amount DECIMAL(18,8) NOT NULL DEFAULT 0,
  max_stake_amount DECIMAL(18,8),
  lock_period_days INTEGER NOT NULL DEFAULT 0,
  is_flexible BOOLEAN NOT NULL DEFAULT true,
  total_staked DECIMAL(18,8) NOT NULL DEFAULT 0,
  max_capacity DECIMAL(18,8),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create user stakes table
CREATE TABLE public.user_stakes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  pool_id UUID NOT NULL REFERENCES public.staking_pools(id),
  amount DECIMAL(18,8) NOT NULL,
  staked_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  lock_until TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  total_rewards_earned DECIMAL(18,8) NOT NULL DEFAULT 0,
  last_reward_calculated TIMESTAMP WITH TIME ZONE DEFAULT now(),
  unstaked_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create staking rewards table
CREATE TABLE public.staking_rewards (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  stake_id UUID NOT NULL REFERENCES public.user_stakes(id),
  user_id UUID NOT NULL,
  pool_id UUID NOT NULL REFERENCES public.staking_pools(id),
  reward_amount DECIMAL(18,8) NOT NULL,
  reward_date DATE NOT NULL DEFAULT CURRENT_DATE,
  is_claimed BOOLEAN NOT NULL DEFAULT false,
  claimed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create staking referrals table  
CREATE TABLE public.staking_referrals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  referrer_id UUID NOT NULL,
  referee_id UUID NOT NULL,
  stake_id UUID NOT NULL REFERENCES public.user_stakes(id),
  referral_reward DECIMAL(18,8) NOT NULL,
  is_claimed BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.staking_pools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_stakes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staking_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staking_referrals ENABLE ROW LEVEL SECURITY;

-- Create policies for staking_pools
CREATE POLICY "Anyone can view active staking pools" 
ON public.staking_pools 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Admins can manage staking pools" 
ON public.staking_pools 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::user_role));

-- Create policies for user_stakes
CREATE POLICY "Users can view their own stakes" 
ON public.user_stakes 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own stakes" 
ON public.user_stakes 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own stakes" 
ON public.user_stakes 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all stakes" 
ON public.user_stakes 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::user_role));

-- Create policies for staking_rewards
CREATE POLICY "Users can view their own rewards" 
ON public.staking_rewards 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "System can create rewards" 
ON public.staking_rewards 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Users can claim their own rewards" 
ON public.staking_rewards 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create policies for staking_referrals
CREATE POLICY "Users can view their own referrals" 
ON public.staking_referrals 
FOR SELECT 
USING (auth.uid() = referrer_id OR auth.uid() = referee_id);

-- Create indexes for better performance
CREATE INDEX idx_user_stakes_user_id ON public.user_stakes(user_id);
CREATE INDEX idx_user_stakes_pool_id ON public.user_stakes(pool_id);
CREATE INDEX idx_user_stakes_active ON public.user_stakes(is_active);
CREATE INDEX idx_staking_rewards_user_id ON public.staking_rewards(user_id);
CREATE INDEX idx_staking_rewards_stake_id ON public.staking_rewards(stake_id);
CREATE INDEX idx_staking_rewards_date ON public.staking_rewards(reward_date);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_staking_pools_updated_at
BEFORE UPDATE ON public.staking_pools
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_user_stakes_updated_at
BEFORE UPDATE ON public.user_stakes
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

-- Insert sample staking pools
INSERT INTO public.staking_pools (name, token_type, apy_rate, min_stake_amount, max_stake_amount, lock_period_days, is_flexible) VALUES
('IGL Flexible Pool', 'IGL', 8.50, 100, 50000, 0, true),
('IGL 30-Day Lock', 'IGL', 12.00, 500, 100000, 30, false),
('IGL 90-Day Lock', 'IGL', 18.00, 1000, 200000, 90, false),
('Golden Dragon Pool', 'GDR', 15.00, 50, 10000, 60, false),
('Silver Phoenix Flexible', 'SPX', 10.00, 100, 25000, 0, true),
('Bronze Tiger Lock', 'BTG', 20.00, 25, 5000, 45, false);

-- Create function to calculate daily rewards
CREATE OR REPLACE FUNCTION public.calculate_daily_rewards()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Insert daily rewards for all active stakes
  INSERT INTO public.staking_rewards (stake_id, user_id, pool_id, reward_amount, reward_date)
  SELECT 
    us.id,
    us.user_id,
    us.pool_id,
    (us.amount * sp.apy_rate / 100 / 365),
    CURRENT_DATE
  FROM public.user_stakes us
  JOIN public.staking_pools sp ON us.pool_id = sp.id
  WHERE us.is_active = true
    AND sp.is_active = true
    AND NOT EXISTS (
      SELECT 1 FROM public.staking_rewards sr 
      WHERE sr.stake_id = us.id 
      AND sr.reward_date = CURRENT_DATE
    );
    
  -- Update total rewards earned
  UPDATE public.user_stakes
  SET total_rewards_earned = (
    SELECT COALESCE(SUM(reward_amount), 0)
    FROM public.staking_rewards
    WHERE stake_id = user_stakes.id
  ),
  last_reward_calculated = now();
END;
$$;

-- Create function to get user staking leaderboard
CREATE OR REPLACE FUNCTION public.get_staking_leaderboard(limit_count INTEGER DEFAULT 10)
RETURNS TABLE (
  user_id UUID,
  total_staked DECIMAL(18,8),
  total_rewards DECIMAL(18,8),
  active_stakes INTEGER
)
LANGUAGE sql
STABLE
AS $$
  SELECT 
    us.user_id,
    SUM(us.amount) as total_staked,
    SUM(us.total_rewards_earned) as total_rewards,
    COUNT(*)::INTEGER as active_stakes
  FROM public.user_stakes us
  WHERE us.is_active = true
  GROUP BY us.user_id
  ORDER BY total_staked DESC, total_rewards DESC
  LIMIT limit_count;
$$;
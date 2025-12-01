-- IP Assets table for managing intellectual property
CREATE TABLE public.ip_assets (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  ip_type TEXT NOT NULL CHECK (ip_type IN ('trademark', 'patent', 'copyright', 'design', 'trade_secret', 'other')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'pending_verification', 'verified', 'rejected', 'archived')),
  registration_number TEXT,
  registration_date DATE,
  expiration_date DATE,
  jurisdiction TEXT,
  categories TEXT[] DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  metadata JSONB DEFAULT '{}',
  thumbnail_url TEXT,
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- IP Asset files storage
CREATE TABLE public.ip_asset_files (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  ip_asset_id UUID NOT NULL REFERENCES public.ip_assets(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  storage_path TEXT NOT NULL,
  uploaded_by UUID NOT NULL REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- IP verification requests
CREATE TABLE public.ip_verifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  ip_asset_id UUID NOT NULL REFERENCES public.ip_assets(id) ON DELETE CASCADE,
  requested_by UUID NOT NULL REFERENCES auth.users(id),
  verified_by UUID REFERENCES auth.users(id),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_review', 'approved', 'rejected')),
  notes TEXT,
  verification_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Rate limiting table for wallet operations
CREATE TABLE public.wallet_rate_limits (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  operation_type TEXT NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 1,
  window_start TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, operation_type)
);

-- Enable RLS on all new tables
ALTER TABLE public.ip_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ip_asset_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ip_verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallet_rate_limits ENABLE ROW LEVEL SECURITY;

-- IP Assets RLS policies
CREATE POLICY "Users can view their own IP assets"
ON public.ip_assets FOR SELECT
USING (auth.uid() = owner_id);

CREATE POLICY "Users can view public IP assets"
ON public.ip_assets FOR SELECT
USING (is_public = true);

CREATE POLICY "Users can insert their own IP assets"
ON public.ip_assets FOR INSERT
WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update their own IP assets"
ON public.ip_assets FOR UPDATE
USING (auth.uid() = owner_id);

CREATE POLICY "Users can delete their own IP assets"
ON public.ip_assets FOR DELETE
USING (auth.uid() = owner_id);

-- IP Asset Files RLS policies
CREATE POLICY "Users can view files for their IP assets"
ON public.ip_asset_files FOR SELECT
USING (EXISTS (
  SELECT 1 FROM public.ip_assets 
  WHERE ip_assets.id = ip_asset_files.ip_asset_id 
  AND ip_assets.owner_id = auth.uid()
));

CREATE POLICY "Users can view files for public IP assets"
ON public.ip_asset_files FOR SELECT
USING (EXISTS (
  SELECT 1 FROM public.ip_assets 
  WHERE ip_assets.id = ip_asset_files.ip_asset_id 
  AND ip_assets.is_public = true
));

CREATE POLICY "Users can insert files for their IP assets"
ON public.ip_asset_files FOR INSERT
WITH CHECK (
  auth.uid() = uploaded_by AND
  EXISTS (
    SELECT 1 FROM public.ip_assets 
    WHERE ip_assets.id = ip_asset_files.ip_asset_id 
    AND ip_assets.owner_id = auth.uid()
  )
);

CREATE POLICY "Users can delete files for their IP assets"
ON public.ip_asset_files FOR DELETE
USING (EXISTS (
  SELECT 1 FROM public.ip_assets 
  WHERE ip_assets.id = ip_asset_files.ip_asset_id 
  AND ip_assets.owner_id = auth.uid()
));

-- IP Verifications RLS policies
CREATE POLICY "Users can view their verification requests"
ON public.ip_verifications FOR SELECT
USING (auth.uid() = requested_by);

CREATE POLICY "Admins can view all verifications"
ON public.ip_verifications FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can request verification for their IPs"
ON public.ip_verifications FOR INSERT
WITH CHECK (
  auth.uid() = requested_by AND
  EXISTS (
    SELECT 1 FROM public.ip_assets 
    WHERE ip_assets.id = ip_verifications.ip_asset_id 
    AND ip_assets.owner_id = auth.uid()
  )
);

CREATE POLICY "Admins can update verifications"
ON public.ip_verifications FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- Rate limits policies (only backend can manage)
CREATE POLICY "Users can view their own rate limits"
ON public.wallet_rate_limits FOR SELECT
USING (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX idx_ip_assets_owner ON public.ip_assets(owner_id);
CREATE INDEX idx_ip_assets_status ON public.ip_assets(status);
CREATE INDEX idx_ip_assets_type ON public.ip_assets(ip_type);
CREATE INDEX idx_ip_assets_public ON public.ip_assets(is_public) WHERE is_public = true;
CREATE INDEX idx_ip_asset_files_asset ON public.ip_asset_files(ip_asset_id);
CREATE INDEX idx_ip_verifications_asset ON public.ip_verifications(ip_asset_id);
CREATE INDEX idx_ip_verifications_status ON public.ip_verifications(status);
CREATE INDEX idx_wallet_rate_limits_user ON public.wallet_rate_limits(user_id, operation_type);

-- Triggers for updated_at
CREATE TRIGGER update_ip_assets_updated_at
BEFORE UPDATE ON public.ip_assets
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_ip_verifications_updated_at
BEFORE UPDATE ON public.ip_verifications
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for IP assets
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'ip-assets', 
  'ip-assets', 
  false,
  52428800,
  ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
);

-- Storage policies for IP assets bucket
CREATE POLICY "Users can upload to their own folder"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'ip-assets' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can view their own files"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'ip-assets' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "Users can delete their own files"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'ip-assets' AND 
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Secure wallet functions with SECURITY DEFINER
CREATE OR REPLACE FUNCTION public.credit_wallet(
  p_user_id UUID,
  p_amount NUMERIC,
  p_transaction_type TEXT,
  p_description TEXT DEFAULT NULL,
  p_reference_id TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_new_balance NUMERIC;
  v_transaction_id UUID;
  v_rate_limit_count INTEGER;
  v_window_start TIMESTAMP WITH TIME ZONE;
BEGIN
  -- Validate input
  IF p_amount <= 0 THEN
    RETURN jsonb_build_object('success', false, 'error', 'Amount must be positive');
  END IF;
  
  IF p_amount > 10000 THEN
    RETURN jsonb_build_object('success', false, 'error', 'Amount exceeds maximum limit');
  END IF;
  
  -- Check rate limiting (max 100 credit operations per hour)
  SELECT request_count, window_start INTO v_rate_limit_count, v_window_start
  FROM public.wallet_rate_limits
  WHERE user_id = p_user_id AND operation_type = 'credit';
  
  IF v_rate_limit_count IS NOT NULL THEN
    IF v_window_start > now() - interval '1 hour' AND v_rate_limit_count >= 100 THEN
      RETURN jsonb_build_object('success', false, 'error', 'Rate limit exceeded. Try again later.');
    END IF;
    
    IF v_window_start <= now() - interval '1 hour' THEN
      UPDATE public.wallet_rate_limits 
      SET request_count = 1, window_start = now()
      WHERE user_id = p_user_id AND operation_type = 'credit';
    ELSE
      UPDATE public.wallet_rate_limits 
      SET request_count = request_count + 1
      WHERE user_id = p_user_id AND operation_type = 'credit';
    END IF;
  ELSE
    INSERT INTO public.wallet_rate_limits (user_id, operation_type, request_count, window_start)
    VALUES (p_user_id, 'credit', 1, now());
  END IF;
  
  -- Update wallet balance
  UPDATE public.wallets 
  SET balance = balance + p_amount, updated_at = now()
  WHERE user_id = p_user_id
  RETURNING balance INTO v_new_balance;
  
  IF v_new_balance IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Wallet not found');
  END IF;
  
  -- Log transaction
  INSERT INTO public.wallet_transactions (user_id, amount, transaction_type, description, reference_id)
  VALUES (p_user_id, p_amount, p_transaction_type, p_description, p_reference_id)
  RETURNING id INTO v_transaction_id;
  
  RETURN jsonb_build_object(
    'success', true, 
    'new_balance', v_new_balance,
    'transaction_id', v_transaction_id
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.debit_wallet(
  p_user_id UUID,
  p_amount NUMERIC,
  p_transaction_type TEXT,
  p_description TEXT DEFAULT NULL,
  p_reference_id TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_current_balance NUMERIC;
  v_new_balance NUMERIC;
  v_transaction_id UUID;
  v_rate_limit_count INTEGER;
  v_window_start TIMESTAMP WITH TIME ZONE;
BEGIN
  -- Validate input
  IF p_amount <= 0 THEN
    RETURN jsonb_build_object('success', false, 'error', 'Amount must be positive');
  END IF;
  
  -- Check rate limiting (max 50 debit operations per hour)
  SELECT request_count, window_start INTO v_rate_limit_count, v_window_start
  FROM public.wallet_rate_limits
  WHERE user_id = p_user_id AND operation_type = 'debit';
  
  IF v_rate_limit_count IS NOT NULL THEN
    IF v_window_start > now() - interval '1 hour' AND v_rate_limit_count >= 50 THEN
      RETURN jsonb_build_object('success', false, 'error', 'Rate limit exceeded. Try again later.');
    END IF;
    
    IF v_window_start <= now() - interval '1 hour' THEN
      UPDATE public.wallet_rate_limits 
      SET request_count = 1, window_start = now()
      WHERE user_id = p_user_id AND operation_type = 'debit';
    ELSE
      UPDATE public.wallet_rate_limits 
      SET request_count = request_count + 1
      WHERE user_id = p_user_id AND operation_type = 'debit';
    END IF;
  ELSE
    INSERT INTO public.wallet_rate_limits (user_id, operation_type, request_count, window_start)
    VALUES (p_user_id, 'debit', 1, now());
  END IF;
  
  -- Check current balance
  SELECT balance INTO v_current_balance
  FROM public.wallets
  WHERE user_id = p_user_id;
  
  IF v_current_balance IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'Wallet not found');
  END IF;
  
  IF v_current_balance < p_amount THEN
    RETURN jsonb_build_object('success', false, 'error', 'Insufficient balance');
  END IF;
  
  -- Update wallet balance
  UPDATE public.wallets 
  SET balance = balance - p_amount, updated_at = now()
  WHERE user_id = p_user_id
  RETURNING balance INTO v_new_balance;
  
  -- Log transaction (negative amount for debit)
  INSERT INTO public.wallet_transactions (user_id, amount, transaction_type, description, reference_id)
  VALUES (p_user_id, -p_amount, p_transaction_type, p_description, p_reference_id)
  RETURNING id INTO v_transaction_id;
  
  RETURN jsonb_build_object(
    'success', true, 
    'new_balance', v_new_balance,
    'transaction_id', v_transaction_id
  );
END;
$$;

-- Function to get wallet balance securely
CREATE OR REPLACE FUNCTION public.get_wallet_balance(p_user_id UUID)
RETURNS NUMERIC
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(balance, 0) FROM public.wallets WHERE user_id = p_user_id;
$$;
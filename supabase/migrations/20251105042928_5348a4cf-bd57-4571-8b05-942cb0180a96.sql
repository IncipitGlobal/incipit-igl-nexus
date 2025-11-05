-- Create app_role enum for different user types
CREATE TYPE public.app_role AS ENUM (
  'admin',
  'licensor',
  'licensee', 
  'service_provider',
  'factory',
  'consumer',
  'professional'
);

-- Create user_roles table (separate from profiles for security)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  UNIQUE(user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Create function to check if user has any role
CREATE OR REPLACE FUNCTION public.has_any_role(_user_id UUID, _roles app_role[])
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id AND role = ANY(_roles)
  )
$$;

-- Base profiles table (common info for all users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  first_name TEXT,
  last_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  language TEXT DEFAULT 'en',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Licensor profiles (for IP owners)
CREATE TABLE public.licensor_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  company_name TEXT NOT NULL,
  company_website TEXT,
  company_description TEXT,
  portfolio_description TEXT,
  tax_id TEXT,
  address TEXT,
  city TEXT,
  country TEXT,
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

ALTER TABLE public.licensor_profiles ENABLE ROW LEVEL SECURITY;

-- Licensee profiles (for those licensing IP)
CREATE TABLE public.licensee_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  company_name TEXT NOT NULL,
  company_website TEXT,
  business_type TEXT,
  industry TEXT,
  tax_id TEXT,
  address TEXT,
  city TEXT,
  country TEXT,
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

ALTER TABLE public.licensee_profiles ENABLE ROW LEVEL SECURITY;

-- Service provider profiles
CREATE TABLE public.service_provider_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  company_name TEXT NOT NULL,
  company_website TEXT,
  services_offered TEXT[],
  specialization TEXT,
  certifications TEXT[],
  tax_id TEXT,
  address TEXT,
  city TEXT,
  country TEXT,
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

ALTER TABLE public.service_provider_profiles ENABLE ROW LEVEL SECURITY;

-- Factory profiles (manufacturing entities)
CREATE TABLE public.factory_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  factory_name TEXT NOT NULL,
  factory_website TEXT,
  manufacturing_capabilities TEXT[],
  production_capacity TEXT,
  certifications TEXT[],
  tax_id TEXT,
  address TEXT,
  city TEXT,
  country TEXT,
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

ALTER TABLE public.factory_profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_roles
CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all roles"
  ON public.user_roles FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert roles"
  ON public.user_roles FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update roles"
  ON public.user_roles FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete roles"
  ON public.user_roles FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for profiles
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- RLS Policies for licensor_profiles
CREATE POLICY "Licensors can view their own profile"
  ON public.licensor_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "All authenticated users can view licensor profiles"
  ON public.licensor_profiles FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Licensors can update their own profile"
  ON public.licensor_profiles FOR UPDATE
  USING (auth.uid() = user_id AND public.has_role(auth.uid(), 'licensor'));

CREATE POLICY "Licensors can insert their own profile"
  ON public.licensor_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id AND public.has_role(auth.uid(), 'licensor'));

-- RLS Policies for licensee_profiles
CREATE POLICY "Licensees can view their own profile"
  ON public.licensee_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "All authenticated users can view licensee profiles"
  ON public.licensee_profiles FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Licensees can update their own profile"
  ON public.licensee_profiles FOR UPDATE
  USING (auth.uid() = user_id AND public.has_role(auth.uid(), 'licensee'));

CREATE POLICY "Licensees can insert their own profile"
  ON public.licensee_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id AND public.has_role(auth.uid(), 'licensee'));

-- RLS Policies for service_provider_profiles
CREATE POLICY "Service providers can view their own profile"
  ON public.service_provider_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "All authenticated users can view service provider profiles"
  ON public.service_provider_profiles FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Service providers can update their own profile"
  ON public.service_provider_profiles FOR UPDATE
  USING (auth.uid() = user_id AND public.has_role(auth.uid(), 'service_provider'));

CREATE POLICY "Service providers can insert their own profile"
  ON public.service_provider_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id AND public.has_role(auth.uid(), 'service_provider'));

-- RLS Policies for factory_profiles
CREATE POLICY "Factories can view their own profile"
  ON public.factory_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "All authenticated users can view factory profiles"
  ON public.factory_profiles FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Factories can update their own profile"
  ON public.factory_profiles FOR UPDATE
  USING (auth.uid() = user_id AND public.has_role(auth.uid(), 'factory'));

CREATE POLICY "Factories can insert their own profile"
  ON public.factory_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id AND public.has_role(auth.uid(), 'factory'));

-- Trigger function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at columns
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_licensor_profiles_updated_at
  BEFORE UPDATE ON public.licensor_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_licensee_profiles_updated_at
  BEFORE UPDATE ON public.licensee_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_service_provider_profiles_updated_at
  BEFORE UPDATE ON public.service_provider_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_factory_profiles_updated_at
  BEFORE UPDATE ON public.factory_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Trigger to create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, first_name, last_name)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'first_name',
    NEW.raw_user_meta_data->>'last_name'
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();